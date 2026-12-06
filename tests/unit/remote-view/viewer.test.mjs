import { describe, expect, test } from 'vitest';
import { connectionOf, inputSender, screenGone, keyEvent, mismatch, mods, openable, wheelDelta } from '../../../remote-view/viewer.js';

// The remote viewer (remote-view/): its input, as it sends it to the computer's screen (the app's
// native/src/remote_screens.rs reads it), and whether a computer's screen can be shown here.
describe('remote viewer', () => {
    test('modifiers and wheel turns are sent as the computer reads them', () => {
        expect(mods({ shiftKey: true, ctrlKey: false, altKey: true, metaKey: false })).toBe(5);
        expect(mods({ shiftKey: false, ctrlKey: true, altKey: false, metaKey: true })).toBe(10);
        // Scrolling down moves content up: a negative turn
        expect(wheelDelta({ deltaX: 0, deltaY: 3, deltaMode: 1 })).toEqual({ dx: -0, dy: -120 });
        expect(wheelDelta({ deltaX: 10, deltaY: 0, deltaMode: 0 })).toEqual({ dx: -10, dy: -0 });
    });

    test('keys are sent except paste, which comes as its text', () => {
        expect(keyEvent({ key: 'ArrowDown', repeat: true, shiftKey: true, ctrlKey: false, altKey: false, metaKey: false }))
            .toEqual({ t: 'key', key: 'ArrowDown', repeat: true, m: 1 });
        expect(keyEvent({ key: 'v', ctrlKey: true, metaKey: false, altKey: false, shiftKey: false })).toBeNull();
        expect(keyEvent({ key: 'V', metaKey: true, ctrlKey: false, altKey: false, shiftKey: true })).toBeNull();
        expect(keyEvent({ key: 'c', ctrlKey: true, metaKey: false, altKey: false, shiftKey: false })).toMatchObject({ key: 'c', m: 2 });
    });

    test('only web and mail links open in the browser', () => {
        expect(openable('https://example.com/a')).toBe(true);
        expect(openable('mailto:team@example.com')).toBe(true);
        expect(openable('javascript:alert(1)')).toBe(false);
        expect(openable('file:///etc/passwd')).toBe(false);
        expect(openable('not a link')).toBe(false);
    });

    test('input goes one request at a time, in order, with moves between other events kept only at their end', async () => {
        const batches = [];
        let release;
        const send = inputSender(batch => {
            batches.push(batch);
            return new Promise(resolve => { release = resolve; });
        });
        send({ t: 'move', x: 1, y: 1 });
        await expect.poll(() => batches.length).toBe(1);
        // While the first is sent, the rest wait, and moves in a row become their last
        send({ t: 'move', x: 2, y: 2 });
        send({ t: 'move', x: 3, y: 3 });
        send({ t: 'button', b: 0, down: true, x: 3, y: 3 });
        send({ t: 'move', x: 4, y: 4 });
        expect(batches.length).toBe(1);
        release();
        await expect.poll(() => batches.length).toBe(2);
        expect(batches[1]).toEqual([{ t: 'move', x: 3, y: 3 }, { t: 'button', b: 0, down: true, x: 3, y: 3 }, { t: 'move', x: 4, y: 4 }]);
        release();
    });

    test('a screen shows only when its frames are the version this viewer reads, and says which side to update', () => {
        expect(mismatch({ id: 1, frames: 2 }, 2)).toBeNull();
        expect(mismatch({ id: 1, frames: 1 }, 2)).toBe('Task Proxy on this computer is older than this page can show. Update it there, then connect again.');
        // A computer from before the version was said is older
        expect(mismatch({ id: 1 }, 2)).toMatch(/older/);
        expect(mismatch({ id: 1, frames: 3 }, 2)).toBe('Task Proxy on this computer is newer than this page. Reload the page to get the newest.');
    });

    test('the connection is the Remote Connections page\'s, which opened the viewer in its frame', () => {
        const connection = { request() { } };
        const page = { __taskProxyViewer: { connection } };
        const frame = { parent: page };
        expect(connectionOf(frame)).toBe(connection);
        // Opened on its own, there is none; one given to the viewer itself wins
        const alone = {};
        alone.parent = alone;
        expect(connectionOf(alone)).toBeNull();
        expect(connectionOf({ parent: {} })).toBeNull();
        const own = { request() { } };
        expect(connectionOf({ __taskProxyConnection: own, parent: page })).toBe(own);
        // A parent from another site can't be read
        const foreign = { get __taskProxyViewer() { throw new Error('blocked'); } };
        expect(connectionOf({ parent: foreign })).toBeNull();
    });

    test('only the computer saying the screen is gone opens another, never the connection ending', () => {
        expect(screenGone("That screen isn't open.")).toBe(true);
        expect(screenGone('That screen closed.')).toBe(true);
        expect(screenGone('The computer closed the connection.')).toBe(false);
        expect(screenGone('Disconnected.')).toBe(false);
    });
});
