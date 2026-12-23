import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { closeApp, openApp } from '../../webapp/root_files/remote/frame.js';
import { resolveSiteFile } from '../support/site-files.mjs';

// The frame the computer's screen shows in (webapp/root_files/remote/frame.js), in Node with a stand-in frame and
// service workers. The viewer in a real frame is in tests/browser/remote.spec.mjs.

/** A stand-in frame, which records each address it's given and stays empty until `load()`. */
function fakeFrame() {
    const opened = [];
    const frame = {
        hidden: true,
        opened,
        contentWindow: { location: { href: 'about:blank' } },
        set src(address) { opened.push(address); },
        load() { frame.contentWindow.location.href = 'https://www.taskproxy.com/remote/dist/index.html'; },
    };
    return frame;
}

const connection = { request: () => { }, listen: () => { } };
let registrations;

beforeEach(() => {
    vi.useFakeTimers();
    registrations = async () => [];
    vi.stubGlobal('window', {});
    vi.stubGlobal('navigator', { serviceWorker: { getRegistrations: () => registrations() } });
});

afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
});

test('the screen opens though the browser never says which service workers it has', async () => {
    registrations = () => new Promise(() => { });
    const frame = fakeFrame();
    openApp(frame, connection, {});
    await vi.advanceTimersByTimeAsync(0);
    expect(frame.hidden).toBe(false);
    expect(frame.opened).toEqual(['/remote/dist/index.html']);
});

test('the viewer is opened at a file the site has, not its folder, which the site serves its home page for', async () => {
    const frame = fakeFrame();
    await openApp(frame, connection, {});
    expect(resolveSiteFile(frame.opened[0])).toMatch(/remote.dist.index\.html$/);
});

test('the service worker the app\'s frame used before is removed, and the site\'s own is kept', async () => {
    const removed = [];
    registrations = async () => ['/', '/remote/app/'].map(path => ({
        scope: `https://www.taskproxy.com${path}`, unregister: async () => { removed.push(path); },
    }));
    await openApp(fakeFrame(), connection, {});
    await vi.advanceTimersByTimeAsync(0);
    expect(removed).toEqual(['/remote/app/']);
});

test('a frame that stays empty is opened again, until the viewer starts to load', async () => {
    const frame = fakeFrame();
    await openApp(frame, connection, {});
    expect(frame.opened).toHaveLength(1);
    await vi.advanceTimersByTimeAsync(5000);
    expect(frame.opened).toEqual(['/remote/dist/index.html', '/remote/dist/index.html']);
    frame.load();
    await vi.advanceTimersByTimeAsync(120000);
    expect(frame.opened).toHaveLength(2);
});

test('a frame whose viewer loads is opened once', async () => {
    const frame = fakeFrame();
    await openApp(frame, connection, {});
    frame.load();
    await vi.advanceTimersByTimeAsync(120000);
    expect(frame.opened).toEqual(['/remote/dist/index.html']);
});

test('a screen closed before it loads isn\'t opened again', async () => {
    const frame = fakeFrame();
    await openApp(frame, connection, {});
    closeApp(frame);
    await vi.advanceTimersByTimeAsync(120000);
    expect(frame.opened).toEqual(['/remote/dist/index.html', 'about:blank']);
    expect(frame.hidden).toBe(true);
});
