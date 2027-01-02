import { describe, expect, test } from 'vitest';
import { deflateSync } from 'node:zlib';
import { connectionOf, frameBytes, inputSender, screenGone, keyEvent, mismatch, mods, openable, touchGestures, wheelDelta } from '../../../remote-view/viewer.js';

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

    /** Fingers with a clock the test turns: `pass(ms)` goes on that long, drawing a frame each 16 ms. */
    function fingers() {
        const sent = [];
        let now = 0;
        let ids = 0;
        const due = new Map();
        const after = (fn, ms) => { due.set(++ids, { fn, at: now + ms }); return ids; };
        const drop = id => due.delete(id);
        const touch = touchGestures(e => sent.push(e), { now: () => now, after, cancel: drop, frame: fn => after(fn, 16), unframe: drop });
        const pass = ms => {
            const end = now + ms;
            for (;;) {
                const next = [...due].filter(([, d]) => d.at <= end).sort((a, b) => a[1].at - b[1].at)[0];
                if (!next) break;
                due.delete(next[0]);
                now = next[1].at;
                next[1].fn();
            }
            now = end;
        };
        const said = () => sent.map(e => e.t === 'button' ? `${e.b === 2 ? 'right' : 'left'} ${e.down ? 'down' : 'up'} ${e.x},${e.y}` : e.t === 'move' ? `move ${e.x},${e.y}` : e.t);
        return { touch, sent, pass, said };
    }

    test('a tap clicks where the finger was, though it moved a little, and leaves nothing hovered', () => {
        const { touch, pass, said } = fingers();
        touch.down(1, { x: 50, y: 60 });
        expect(said()).toEqual([]);
        pass(80);
        touch.move(1, { x: 53, y: 62 });
        touch.up(1, { x: 53, y: 62 });
        pass(2000);
        expect(said()).toEqual(['move 50,60', 'left down 50,60', 'left up 50,60', 'leave']);
    });

    test('a drag scrolls what was under the finger with it, pressing nothing, and a flick goes on then stops', () => {
        const { touch, sent, pass, said } = fingers();
        touch.down(1, { x: 50, y: 300 });
        for (let y = 290; y >= 200; y -= 10) {
            pass(10);
            touch.move(1, { x: 50, y });
        }
        const total = () => sent.filter(e => e.t === 'wheel').reduce((sum, e) => sum + e.dy, 0);
        expect(total()).toBe(-100);
        expect(sent.filter(e => e.t === 'wheel').every(e => e.x === 50 && e.y === 300)).toBe(true);
        touch.up(1, { x: 50, y: 200 });
        pass(10000);
        expect(total()).toBeLessThan(-150);
        expect(said().at(-1)).toBe('leave');
        expect(said().some(e => e.includes('down'))).toBe(false);
        const settled = sent.length;
        pass(1000);
        expect(sent.length).toBe(settled);
    });

    test('a drag held still before it\'s let go doesn\'t go on, and a finger down stops a flick without a tap', () => {
        const { touch, sent, pass, said } = fingers();
        const drag = () => {
            touch.down(1, { x: 50, y: 300 });
            pass(10);
            touch.move(1, { x: 50, y: 250 });
            pass(10);
            touch.move(1, { x: 50, y: 200 });
        };
        drag();
        pass(300);
        touch.up(1, { x: 50, y: 200 });
        const still = sent.length;
        pass(1000);
        expect(sent.length).toBe(still);
        drag();
        touch.up(1, { x: 50, y: 200 });
        pass(50);
        touch.down(2, { x: 50, y: 300 });
        const stopped = sent.length;
        pass(100);
        touch.up(2, { x: 50, y: 300 });
        pass(1000);
        expect(sent.length).toBeLessThanOrEqual(stopped + 1);
        expect(said().some(e => e.includes('down'))).toBe(false);
    });

    test('a finger held still is a right click, and one held then moved drags', () => {
        const held = fingers();
        held.touch.down(1, { x: 50, y: 60 });
        held.pass(600);
        held.touch.up(1, { x: 50, y: 60 });
        expect(held.said()).toEqual(['move 50,60', 'right down 50,60', 'right up 50,60']);
        const dragged = fingers();
        dragged.touch.down(1, { x: 50, y: 60 });
        dragged.pass(600);
        dragged.touch.move(1, { x: 90, y: 60 });
        dragged.touch.up(1, { x: 95, y: 60 });
        expect(dragged.said()).toEqual(['move 50,60', 'left down 50,60', 'move 90,60', 'left up 95,60', 'leave']);
    });

    test('a second finger does nothing, and a touch the browser takes over clicks nothing and lets go of what it held', () => {
        const { touch, pass, said } = fingers();
        touch.down(1, { x: 50, y: 60 });
        touch.down(2, { x: 150, y: 60 });
        touch.up(2, { x: 150, y: 60 });
        touch.cancel(1, { x: 50, y: 60 });
        expect(said()).toEqual(['leave']);
        touch.down(3, { x: 50, y: 60 });
        pass(600);
        touch.move(3, { x: 90, y: 60 });
        touch.cancel(3, { x: 90, y: 60 });
        expect(said().slice(1)).toEqual(['move 50,60', 'left down 50,60', 'move 90,60', 'left up 90,60', 'leave']);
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

    test('a tap goes at once to a computer that takes input in order, and waits for the answer before it elsewhere', async () => {
        for (const ordered of [true, false]) {
            const batches = [];
            const send = inputSender(batch => { batches.push(batch); return new Promise(() => { }); }, () => ordered);
            const press = down => ({ t: 'button', b: 0, down, x: 1, y: 1 });
            send({ t: 'wheel', dx: 0, dy: 5 });
            await expect.poll(() => batches.length).toBe(1);
            // Scrolling waits for the answer before it either way, so it isn't sent move by move
            send({ t: 'wheel', dx: 0, dy: 6 });
            await Promise.resolve();
            expect(batches.length).toBe(1);
            send(press(true));
            send(press(false));
            await new Promise(resolve => setTimeout(resolve, 0));
            // In order: what waited goes before the tap
            expect(batches.slice(1).flat()).toEqual(ordered ? [{ t: 'wheel', dx: 0, dy: 6 }, press(true), press(false)] : []);
        }
    });

    test('a frame the computer compressed is opened, and one it didn\'t is read as it is', async () => {
        const bytes = Uint8Array.from({ length: 5000 }, (_, i) => i % 7);
        const text = b => Buffer.from(b).toString('base64');
        expect(await frameBytes({ frame: text(deflateSync(bytes)), packed: true })).toEqual(bytes);
        expect(await frameBytes({ frame: text(bytes), packed: false })).toEqual(bytes);
        expect(await frameBytes({ frame: text(bytes) })).toEqual(bytes);
        expect(await frameBytes({ frame: null })).toBeNull();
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
