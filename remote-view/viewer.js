// Task Proxy's remote viewer: shows the computer's own screen, which it draws for this browser, and sends back what's
// done here. The Remote Connections page opens it in its frame and gives it the connection to the computer as
// __taskProxyViewer.connection ({request(cmd, args)}) on the page (frame.js); the computer runs each command as this
// browser's, at its level. The commands are the Remote Connections Protocol page's Remote Screens (Api repo).
//
// - remote_screen_open opens a screen this size and says the version of the frames the computer sends, which must be
//   this viewer's (`mismatch`), and remote_screen_frame asks for each frame after the last one had, which the computer
//   answers when there's something new (or after a while with nothing).
// - remote_screen_input sends what's done, one request at a time so it arrives in order: pointer moves, buttons, the
//   wheel, keys, typed and pasted text, and the size.
// - A finger is sent as what it means (`touchGestures`): the computer's screen knows a mouse, not touches.
// - Links open and copied text goes on the clipboard here, in the browser.

const screen = globalThis.document?.getElementById('screen');
const keys = globalThis.document?.getElementById('keys');
const status = globalThis.document?.getElementById('status');

function say(text) {
    status.textContent = text;
    status.hidden = !text;
}

function base64ToBytes(text) {
    const binary = atob(text);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
    return bytes;
}

/** Whether this browser can open the frames a computer compresses, which it's asked to when it can. */
export const UNPACKS = 'DecompressionStream' in globalThis;

/** The bytes of the frame in the computer's answer, unpacked when it compressed them; null when it brought none. */
export async function frameBytes(answer) {
    if (!answer.frame) return null;
    const bytes = base64ToBytes(answer.frame);
    if (!answer.packed) return bytes;
    const opened = new Response(bytes).body.pipeThrough(new DecompressionStream('deflate'));
    return new Uint8Array(await new Response(opened).arrayBuffer());
}

/**
 * Why a computer's screen can't be shown here, or null when it can: the version of the frames it sends, which
 * `remote_screen_open` says (`frames`), against the one this viewer reads (`frameVersion`, from the wasm). The commands
 * themselves are the connection's protocol, whose version the page checks when it connects (connection.js).
 */
export function mismatch(opened, frameVersion) {
    const theirs = Number(opened?.frames) || 0;
    if (theirs === frameVersion) return null;
    return theirs < frameVersion
        ? 'Task Proxy on this computer is older than this page can show. Update it there, then connect again.'
        : 'Task Proxy on this computer is newer than this page. Reload the page to get the newest.';
}

/**
 * Whether the computer says the screen is gone (it closed after a minute unasked, or never opened), so the viewer
 * opens another. Anything else, such as the connection ending, isn't: opening again would only fail again at once.
 */
export function screenGone(reason) {
    return /^That screen (isn't open|closed)\.$/.test(`${reason}`);
}

/** The connection to the computer: the Remote Connections page's, which opened this in its frame. */
export function connectionOf(view) {
    if (view.__taskProxyConnection) return view.__taskProxyConnection;
    try {
        return view.parent !== view ? view.parent.__taskProxyViewer?.connection ?? null : null;
    } catch {
        return null;
    }
}

/** The modifiers held, as the computer reads them: 1 Shift, 2 Ctrl, 4 Alt, 8 Meta. */
export function mods(e) {
    return (e.shiftKey ? 1 : 0) | (e.ctrlKey ? 2 : 0) | (e.altKey ? 4 : 0) | (e.metaKey ? 8 : 0);
}

/** Whether a link may open here: only web and mail links. */
export function openable(url) {
    try {
        return ['http:', 'https:', 'mailto:'].includes(new URL(url).protocol);
    } catch {
        return false;
    }
}

/** A wheel turn in points, as the computer's UI reads it: positive y moves content down (scrolls up). */
export function wheelDelta(e) {
    const scale = e.deltaMode === 1 ? 40 : e.deltaMode === 2 ? 800 : 1;
    return { dx: -e.deltaX * scale, dy: -e.deltaY * scale };
}

/** What a key press sends: the key, unless it's one the browser handles as copy, cut or paste text. */
export function keyEvent(e) {
    const shortcut = (e.ctrlKey || e.metaKey) && !e.altKey;
    // Paste comes as the paste event's text
    if (shortcut && e.key.toLowerCase() === 'v') return null;
    return { t: 'key', key: e.key, repeat: e.repeat, m: mods(e) };
}

/**
 * Sends events to the computer in order: one request at a time, with what waits sent together after it. `send`
 * sends a batch and resolves when it's taken. Once `ordered()` (the computer takes requests in the order they're sent),
 * a press or a key goes at once, without waiting for the answer before it, which can be behind a large frame on its way.
 */
export function inputSender(send, ordered = () => false) {
    let waiting = [];
    let sending = 0;
    const urgent = e => !['move', 'wheel', 'leave', 'size'].includes(e.t);
    const flush = async () => {
        if (!waiting.length) return;
        if (sending && !(sending < MOST_SENDING && ordered() && waiting.some(urgent))) return;
        sending++;
        const batch = waiting;
        waiting = [];
        try {
            await send(batch);
        } catch {
            // A screen gone is opened again by the frame loop
        }
        sending--;
        flush();
    };
    return event => {
        const last = waiting[waiting.length - 1];
        // Moves between other events only matter at their end
        if (event.t === 'move' && last?.t === 'move') waiting[waiting.length - 1] = event;
        else waiting.push(event);
        queueMicrotask(flush);
    };
}

/** The most requests of input on their way to the computer at once. */
const MOST_SENDING = 32;

/** How far a finger moves before it's scrolling rather than tapping, in points. */
const TAP_SLOP = 10;
/** How long a finger is held still before it's a hold, in ms. */
const HOLD_MS = 500;
/** A flick's speed left each ms, and the slowest that goes on, in points per ms. */
const FLICK_KEEPS = 0.996;
const FLICK_LEAST = 0.05;

/**
 * Fingers on the screen as the mouse the computer knows, sent through `send`: a tap clicks where it was, a drag scrolls
 * (going on after a flick), a finger held still then let go is a right click, and one held then dragged drags what's
 * under it, as a splitter, a slider or text to select. Only the first finger counts. `timers` is the clock, for tests:
 * `{now, after(fn, ms), cancel(id), frame(fn), unframe(id)}`.
 */
export function touchGestures(send, timers) {
    let finger = null;
    let coasting = null;
    const stop = () => {
        if (coasting !== null) timers.unframe(coasting);
        coasting = null;
    };
    const click = (at, b) => {
        send({ t: 'move', ...at, m: 0 });
        send({ t: 'button', b, down: true, ...at, m: 0 });
        send({ t: 'button', b, down: false, ...at, m: 0 });
    };
    const coast = (at, vx, vy) => {
        let last = timers.now();
        const step = () => {
            const now = timers.now();
            const ms = Math.min(now - last, 50);
            last = now;
            send({ t: 'wheel', dx: vx * ms, dy: vy * ms, ...at, m: 0 });
            const keeps = FLICK_KEEPS ** ms;
            vx *= keeps;
            vy *= keeps;
            if (Math.hypot(vx, vy) >= FLICK_LEAST) coasting = timers.frame(step);
            else end();
        };
        coasting = timers.frame(step);
    };
    // Nothing stays hovered once the finger is gone
    const end = () => {
        coasting = null;
        send({ t: 'leave' });
    };
    return {
        down(id, at) {
            if (finger) return;
            // A finger down stops a flick, and only that: it isn't also a tap
            const stopped = coasting !== null;
            stop();
            finger = { id, start: at, last: at, does: stopped ? 'stopped' : 'waits', at: timers.now(), vx: 0, vy: 0 };
            if (!stopped) {
                finger.hold = timers.after(() => { if (finger?.does === 'waits') finger.does = 'held'; }, HOLD_MS);
            }
        },
        move(id, at) {
            if (finger?.id !== id) return;
            const moved = Math.hypot(at.x - finger.start.x, at.y - finger.start.y) >= TAP_SLOP;
            if (moved && (finger.does === 'waits' || finger.does === 'stopped')) {
                timers.cancel(finger.hold);
                finger.does = 'scrolls';
                // Scrolled is what was under the finger when it came down
                send({ t: 'move', ...finger.start, m: 0 });
            } else if (moved && finger.does === 'held') {
                finger.does = 'drags';
                send({ t: 'move', ...finger.start, m: 0 });
                send({ t: 'button', b: 0, down: true, ...finger.start, m: 0 });
            }
            if (finger.does === 'scrolls') {
                const [dx, dy] = [at.x - finger.last.x, at.y - finger.last.y];
                const now = timers.now();
                const ms = Math.max(now - finger.at, 1);
                // The latest moves count most, so a finger slowed before it's lifted doesn't flick
                finger.vx = finger.vx * 0.4 + (dx / ms) * 0.6;
                finger.vy = finger.vy * 0.4 + (dy / ms) * 0.6;
                finger.at = now;
                finger.last = at;
                if (dx || dy) send({ t: 'wheel', dx, dy, ...finger.start, m: 0 });
            } else if (finger.does === 'drags') {
                send({ t: 'move', ...at, m: 0 });
            }
        },
        up(id, at) {
            if (finger?.id !== id) return;
            const { does, start, hold, vx, vy, at: moved } = finger;
            finger = null;
            timers.cancel(hold);
            if (does === 'waits') click(start, 0);
            else if (does === 'held') click(start, 2);
            else if (does === 'drags') send({ t: 'button', b: 0, down: false, ...at, m: 0 });
            else if (does === 'scrolls' && timers.now() - moved < 80 && Math.hypot(vx, vy) >= 0.3) return coast(start, vx, vy);
            // (A right click's menu stays under where the finger was. A tap leaves too: 2027-01-01, what was tapped
            // stayed hovered, its tooltip over the bar)
            if (does !== 'held' && does !== 'stopped') end();
        },
        /** The browser took the finger over (a call came in, the page lost it): nothing is clicked. */
        cancel(id, at) {
            if (finger?.id !== id) return;
            const { does, hold } = finger;
            finger = null;
            timers.cancel(hold);
            if (does === 'drags') send({ t: 'button', b: 0, down: false, ...at, m: 0 });
            end();
        },
    };
}

class Mismatch extends Error { }

async function start() {
    const connection = connectionOf(window);
    if (!connection) {
        say('Open Task Proxy from TaskProxy.com\'s Remote Connections.');
        return;
    }
    const bindings = window.wasmBindings || await new Promise(resolve =>
        addEventListener('TrunkApplicationStarted', () => resolve(window.wasmBindings), { once: true }));
    const size = () => ({ width: innerWidth, height: innerHeight, ppp: devicePixelRatio || 1 });
    const fitScreen = () => {
        const { width, height, ppp } = size();
        screen.width = Math.max(1, Math.round(width * ppp));
        screen.height = Math.max(1, Math.round(height * ppp));
    };
    fitScreen();
    let viewer;
    try {
        viewer = await bindings.Viewer.create(screen);
    } catch (error) {
        say(`${error}`);
        return;
    }
    let id = null;
    let seq = 0;
    const sendBatch = async events => {
        if (id === null) return;
        const { width, height, ppp } = size();
        await connection.request('remote_screen_input', { id, input: { size: [width, height], ppp, events } });
    };
    let ordered = false;
    const send = inputSender(batch => sendBatch(batch), () => ordered);
    const open = async () => {
        const { width, height, ppp } = size();
        const opened = await connection.request('remote_screen_open', { width, height, pixelsPerPoint: ppp });
        const problem = mismatch(opened, bindings.frameVersion());
        if (problem) {
            connection.request('remote_screen_close', { id: opened.id }).catch(() => { });
            throw new Mismatch(problem);
        }
        id = opened.id;
        ordered = opened.ordered === true;
        seq = 0;
    };
    let keyboard = false;
    let touch = false;
    const acted = state => {
        screen.style.cursor = state.cursor;
        // A text field tapped takes focus only once the computer has drawn it so: the keyboard comes up then
        if (touch && state.keyboard && !keyboard) keys.focus({ preventScroll: true });
        keyboard = state.keyboard;
        if (!keyboard && touch && document.activeElement === keys) keys.blur();
        if (state.ime) {
            keys.style.left = `${state.ime[0]}px`;
            keys.style.top = `${state.ime[3]}px`;
        }
        if (state.copiedText != null) navigator.clipboard?.writeText(state.copiedText).catch(() => { });
        if (state.openUrl && openable(state.openUrl)) window.open(state.openUrl, '_blank', 'noopener');
    };
    const point = e => {
        const r = screen.getBoundingClientRect();
        return { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    const gestures = touchGestures(send, {
        now: () => performance.now(),
        after: (fn, ms) => setTimeout(() => { fn(); navigator.vibrate?.(10); }, ms),
        cancel: clearTimeout.bind(window),
        frame: requestAnimationFrame.bind(window),
        unframe: cancelAnimationFrame.bind(window),
    });
    const finger = e => e.pointerType === 'touch';
    screen.addEventListener('pointermove', e => finger(e) ? gestures.move(e.pointerId, point(e)) : send({ t: 'move', ...point(e), m: mods(e) }));
    screen.addEventListener('pointercancel', e => finger(e) && gestures.cancel(e.pointerId, point(e)));
    screen.addEventListener('pointerdown', e => {
        screen.setPointerCapture(e.pointerId);
        if (finger(e)) return gestures.down(e.pointerId, point(e));
        send({ t: 'button', b: e.button, down: true, ...point(e), m: mods(e) });
    });
    screen.addEventListener('pointerup', e => {
        if (finger(e)) gestures.up(e.pointerId, point(e));
        else send({ t: 'button', b: e.button, down: false, ...point(e), m: mods(e) });
        // Typing goes through the hidden field, which takes every way text comes (keys, input methods, dictation). On
        // a touch screen it has focus only while a text field does, so the phone's keyboard shows only then.
        touch = finger(e);
        setTimeout(() => (keyboard || !touch) ? keys.focus({ preventScroll: true }) : screen.focus({ preventScroll: true }), 0);
    });
    screen.addEventListener('pointerleave', e => e.buttons || finger(e) || send({ t: 'leave' }));
    screen.addEventListener('contextmenu', e => e.preventDefault());
    screen.addEventListener('wheel', e => {
        e.preventDefault();
        send({ t: 'wheel', ...wheelDelta(e), ...point(e), m: mods(e) });
    }, { passive: false });
    const keydown = e => {
        if (e.isComposing) return;
        const event = keyEvent(e);
        if (!event) return;
        send(event);
        // Characters typed come as the field's input; everything else is the computer's alone
        const typed = e.key.length === 1 && !e.ctrlKey && !e.metaKey;
        const copy = (e.ctrlKey || e.metaKey) && ['c', 'x'].includes(e.key.toLowerCase());
        if (!typed && !copy) e.preventDefault();
    };
    for (const target of [keys, screen]) target.addEventListener('keydown', keydown);
    // What the field took is the text typed (some ways of typing give no event data)
    keys.addEventListener('input', e => {
        if (e.isComposing) return;
        if (keys.value) send({ t: 'text', text: keys.value });
        keys.value = '';
    });
    keys.addEventListener('compositionend', e => {
        if (e.data) send({ t: 'text', text: e.data });
        keys.value = '';
    });
    screen.addEventListener('keypress', e => {
        if (e.key.length === 1 && !e.ctrlKey && !e.metaKey) send({ t: 'text', text: e.key });
    });
    addEventListener('paste', e => {
        const text = e.clipboardData?.getData('text/plain');
        if (text) {
            e.preventDefault();
            send({ t: 'paste', text });
        }
    });
    addEventListener('blur', () => send({ t: 'blur' }));
    // The screen ends with the page, rather than waiting a minute for nobody
    addEventListener('pagehide', () => id !== null && connection.request('remote_screen_close', { id }).catch(() => { }));
    addEventListener('resize', () => {
        fitScreen();
        viewer.resize(screen.width, screen.height);
        send({ t: 'size' });
    });
    // Each frame after the last, for as long as the page is open
    for (;;) {
        try {
            if (id === null) await open();
            const answer = await connection.request('remote_screen_frame', { id, since: seq, packed: UNPACKS });
            const bytes = await frameBytes(answer);
            if (bytes) acted(viewer.frame(bytes));
            for (const ask of answer.asks || []) {
                if (ask.openUrl && openable(ask.openUrl)) window.open(ask.openUrl, '_blank', 'noopener');
                if (ask.copyText != null) navigator.clipboard?.writeText(ask.copyText).catch(() => { });
            }
            seq = answer.seq;
            say('');
        } catch (error) {
            // Nothing this page can do shows another version's screen
            if (error instanceof Mismatch) return say(error.message);
            const reason = `${error?.message || error}`;
            if (screenGone(reason)) {
                id = null;
            } else {
                say(reason);
                await new Promise(resolve => setTimeout(resolve, 2000));
            }
        }
    }
}

// What only imports the helpers (the tests) doesn't start it
if (typeof document !== 'undefined' && document.getElementById('screen')) start();
