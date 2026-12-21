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
 * sends a batch and resolves when it's taken.
 */
export function inputSender(send) {
    let waiting = [];
    let sending = false;
    const flush = async () => {
        if (sending || !waiting.length) return;
        sending = true;
        const batch = waiting;
        waiting = [];
        try {
            await send(batch);
        } catch {
            // A screen gone is opened again by the frame loop
        }
        sending = false;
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
    const send = inputSender(batch => sendBatch(batch));
    const open = async () => {
        const { width, height, ppp } = size();
        const opened = await connection.request('remote_screen_open', { width, height, pixelsPerPoint: ppp });
        const problem = mismatch(opened, bindings.frameVersion());
        if (problem) {
            connection.request('remote_screen_close', { id: opened.id }).catch(() => { });
            throw new Mismatch(problem);
        }
        id = opened.id;
        seq = 0;
    };
    let keyboard = false;
    let touch = false;
    const acted = state => {
        screen.style.cursor = state.cursor;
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
    screen.addEventListener('pointermove', e => send({ t: 'move', ...point(e), m: mods(e) }));
    screen.addEventListener('pointerdown', e => {
        screen.setPointerCapture(e.pointerId);
        send({ t: 'button', b: e.button, down: true, ...point(e), m: mods(e) });
    });
    screen.addEventListener('pointerup', e => {
        send({ t: 'button', b: e.button, down: false, ...point(e), m: mods(e) });
        // Typing goes through the hidden field, which takes every way text comes (keys, input methods, dictation). On
        // a touch screen it has focus only while a text field does, so the phone's keyboard shows only then.
        touch = e.pointerType === 'touch';
        setTimeout(() => (keyboard || !touch) ? keys.focus({ preventScroll: true }) : screen.focus({ preventScroll: true }), 0);
    });
    screen.addEventListener('pointerleave', e => e.buttons || send({ t: 'leave' }));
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
            const answer = await connection.request('remote_screen_frame', { id, since: seq });
            if (answer.frame) acted(viewer.frame(base64ToBytes(answer.frame)));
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
