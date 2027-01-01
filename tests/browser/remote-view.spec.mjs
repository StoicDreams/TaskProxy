import { test, expect } from '@playwright/test';
import { existsSync, readFileSync } from 'node:fs';
import { extname, join } from 'node:path';
import { screenFrame } from '../fixtures/remote/screen-frame.js';

// The remote viewer (remote-view/, built into webapp/root_files/remote/dist by its Trunk.toml): what a browser runs to
// show a computer's Task Proxy screens. A stand-in for the Remote Connections page gives it its connection and answers
// its commands as the computer would (the app's services/src/remote/screens.rs), with frames in FabricUI's remote frame
// format (fixtures/remote/screen-frame.js): a few plain quads, no text.
const DIST = join(import.meta.dirname, '..', '..', 'webapp', 'root_files', 'remote', 'dist');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.wasm': 'application/wasm' };
const frame = screenFrame;

// The screen the computer is asked for is the page's size
test.use({ viewport: { width: 1500, height: 1000 } });

/** Opens the viewer with the frames given, in turn, then none; returns what it sent. */
async function openViewer(page, frames, { frames: version = 1 } = {}) {
    if (!existsSync(join(DIST, 'index.html'))) throw new Error('No viewer to test: run trunk build --release in remote-view/ first.');
    await page.route('http://127.0.0.1:1426/**', route => {
        const path = new URL(route.request().url()).pathname.replace(/^\/remote\/dist\//, '/');
        const file = join(DIST, path === '/' ? 'index.html' : path);
        if (!existsSync(file)) return route.fulfill({ status: 404, body: 'no file' });
        return route.fulfill({ status: 200, contentType: TYPES[extname(file)] ?? 'application/octet-stream', body: readFileSync(file) });
    });
    await page.addInitScript(([frames, version]) => {
        window.__sent = [];
        window.__opened = [];
        window.__copied = [];
        window.open = (url, target, features) => { window.__opened.push([url, target, features]); return null; };
        Object.defineProperty(navigator, 'clipboard', { value: { writeText: async text => { window.__copied.push(text); } } });
        let at = 0;
        window.__taskProxyConnection = {
            async request(cmd, args) {
                window.__sent.push({ cmd, args });
                if (cmd === 'remote_screen_open') return { id: 7, frames: version };
                if (cmd === 'remote_screen_input' || cmd === 'remote_screen_close') return null;
                if (cmd === 'remote_screen_frame') {
                    if (at < frames.length) {
                        const next = frames[at++];
                        return { seq: at, frame: next.frame ?? null, asks: next.asks ?? [] };
                    }
                    return new Promise(() => { });
                }
                throw `no command ${cmd}`;
            },
            listen() { },
        };
    }, [frames, version]);
    await page.goto('http://127.0.0.1:1426/remote/dist/index.html');
}

const sent = page => page.evaluate(() => window.__sent);
const events = async page => (await sent(page)).filter(s => s.cmd === 'remote_screen_input').flatMap(s => s.args.input.events);

test('the viewer opens a screen its size, draws each frame, and asks for the next after the last it had', async ({ page }) => {
    await openViewer(page, [{ frame: frame({ cursor: 1 }) }, { frame: frame({ quads: 3, cursor: 2 }) }]);
    await expect.poll(async () => (await sent(page)).filter(s => s.cmd === 'remote_screen_frame').map(s => s.args)).toEqual([
        { id: 7, since: 0, packed: true }, { id: 7, since: 1, packed: true }, { id: 7, since: 2, packed: true },
    ]);
    const open = (await sent(page)).find(s => s.cmd === 'remote_screen_open').args;
    expect(open).toEqual({ width: 1500, height: 1000, pixelsPerPoint: 1 });
    // Drawn without a problem, with the last frame's cursor
    await expect(page.locator('#status')).toBeHidden();
    await expect.poll(() => page.locator('#screen').evaluate(c => c.style.cursor)).toBe('text');
});

test('text copied goes on the clipboard, and only web links open, in a new tab', async ({ page }) => {
    await openViewer(page, [
        { frame: frame({ copiedText: 'copied on the computer', openUrl: 'https://example.com/docs' }) },
        { asks: [{ openUrl: 'javascript:alert(1)' }, { copyText: 'from a command' }, { openUrl: 'https://example.com/b' }] },
    ]);
    await expect.poll(() => page.evaluate(() => window.__copied)).toEqual(['copied on the computer', 'from a command']);
    await expect.poll(() => page.evaluate(() => window.__opened)).toEqual([
        ['https://example.com/docs', '_blank', 'noopener'],
        ['https://example.com/b', '_blank', 'noopener'],
    ]);
});

test('what is done in the viewer reaches the computer in order, at its place in points', async ({ page }) => {
    await openViewer(page, [{ frame: frame() }]);
    await expect.poll(async () => (await sent(page)).filter(s => s.cmd === 'remote_screen_frame').length).toBe(2);
    await page.mouse.move(120, 80);
    await page.mouse.down();
    await page.mouse.up();
    await page.keyboard.press('Tab');
    await page.mouse.wheel(0, 100);
    await expect.poll(async () => (await events(page)).filter(e => e.t !== 'move').map(e => e.t)).toEqual(['button', 'button', 'key', 'wheel']);
    const [down, up, key, wheel] = (await events(page)).filter(e => e.t !== 'move');
    expect([down.b, down.down, down.x, down.y]).toEqual([0, true, 120, 80]);
    expect([up.down, key.key, wheel.dy]).toEqual([false, 'Tab', -100]);
    // Typed text comes from the hidden field, which has the focus after a click
    await page.keyboard.insertText('hé');
    await expect.poll(async () => (await events(page)).filter(e => e.t === 'text').map(e => e.text)).toEqual(['hé']);
    // Each batch says the screen's size
    expect((await sent(page)).filter(s => s.cmd === 'remote_screen_input').every(s => s.args.id === 7 && s.args.input.size[0] === 1500)).toBe(true);
});

test('a computer sending frames of another version is told apart, and its screen closed, with nothing drawn', async ({ page }) => {
    await openViewer(page, [{ frame: frame() }], { frames: 2 });
    await expect(page.locator('#status')).toHaveText('Task Proxy on this computer is newer than this page. Reload the page to get the newest.');
    await expect.poll(async () => (await sent(page)).map(s => s.cmd)).toEqual(['remote_screen_open', 'remote_screen_close']);
});

test('a computer from before frames had their version said is asked to update', async ({ page }) => {
    await openViewer(page, [{ frame: frame() }], { frames: 0 });
    await expect(page.locator('#status')).toHaveText('Task Proxy on this computer is older than this page can show. Update it there, then connect again.');
    expect((await sent(page)).some(s => s.cmd === 'remote_screen_frame')).toBe(false);
});

test.describe('on a touch screen', () => {
    test.use({ viewport: { width: 380, height: 700 }, hasTouch: true, isMobile: true });

    test('a finger dragged scrolls the computer\'s screen without pressing anything, and a tap clicks', async ({ page }) => {
        await openViewer(page, [{ frame: frame() }]);
        await expect.poll(async () => (await sent(page)).filter(s => s.cmd === 'remote_screen_frame').length).toBe(2);
        const client = await page.context().newCDPSession(page);
        const touch = (type, x, y) => client.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] });
        await touch('touchStart', 100, 400);
        for (let y = 380; y >= 200; y -= 20) await touch('touchMove', 100, y);
        await touch('touchEnd');
        // (Once a flick has run out, the last thing said is that nothing is pointed at)
        await expect.poll(async () => (await events(page)).at(-1)?.t).toBe('leave');
        const scrolled = await events(page);
        expect(scrolled.filter(e => e.t === 'wheel').reduce((sum, e) => sum + e.dy, 0)).toBeLessThan(-150);
        expect(scrolled.some(e => e.t === 'button')).toBe(false);
        await page.touchscreen.tap(120, 80);
        await expect.poll(async () => (await events(page)).filter(e => e.t === 'button').map(e => [e.b, e.down, Math.round(e.x), Math.round(e.y)])).toEqual([[0, true, 120, 80], [0, false, 120, 80]]);
    });
});
