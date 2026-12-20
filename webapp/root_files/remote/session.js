// Remote Connections inside the site: connecting this browser to one of the account's computers, keeping that one
// connection while the site is open, and showing it in a frame. The site's own sign-in is the one used: api.myfi.ws
// knows this browser by the site's session cookie. The Account panel's list (wc/remote-computers.js) starts a
// connection and the /remote page (wc/remote.js) shows it, both through `session`, which the site's components load
// with import('/remote/session.js'). The protocol is the Remote Connections Protocol page in the Api repo.
import { api } from './api.js';
import { computers, identity } from './store.js';
import { isPublicKey } from './crypto.js';
import { ConnectError, connect } from './connection.js';
import { closeApp, openApp } from './frame.js';

/** The computer this tab is connected to, so reloading /remote connects again. */
export const CONNECTED_KEY = 'remote-connected';

/** What this browser calls itself, such as "Firefox on Android", where the computer lists the browsers that connected. */
export function browserName(agent = globalThis.navigator?.userAgent || '') {
    const browser = /Edg(e|A|iOS)?\//.test(agent) ? 'Edge'
        : /OPR\/|Opera/.test(agent) ? 'Opera'
        : /Firefox\/|FxiOS\//.test(agent) ? 'Firefox'
        : /Chrome\/|CriOS\//.test(agent) ? 'Chrome'
        : /Safari\//.test(agent) ? 'Safari'
        : 'Browser';
    const system = /Android/.test(agent) ? 'Android'
        : /iPhone|iPod/.test(agent) ? 'iPhone'
        : /iPad/.test(agent) ? 'iPad'
        : /Windows/.test(agent) ? 'Windows'
        : /CrOS/.test(agent) ? 'ChromeOS'
        : /Mac OS X|Macintosh/.test(agent) ? 'Mac'
        : /Linux/.test(agent) ? 'Linux'
        : '';
    return (system ? `${browser} on ${system}` : browser).substring(0, 60);
}

function reasonOf(error) {
    return `${error?.message || error || 'Something went wrong.'}`;
}

/** What to say for each way a connection isn't made: the message, then the detail. */
export function failureText(name, error) {
    switch (error instanceof ConnectError || typeof error?.kind === 'string' ? error.kind : '') {
        case 'off':
        case 'busy':
            return [`Couldn't connect to ${name}.`, reasonOf(error)];
        case 'no-answer':
            return [`${name} didn't answer.`, 'Check that Task Proxy is open on it and signed in, then try again.'];
        case 'unsigned':
            return [`${name} didn't answer.`, 'An answer came that wasn\'t signed with the key this browser remembers for that computer, so it was ignored.'];
        case 'refused':
            return [`${name} refused this browser.`, 'This browser was removed in Task Proxy on that computer in the last 10 minutes, or this device\'s clock is more than 2 minutes off. Check the clock, or let this browser connect again in Task Proxy\'s Remote Connections settings on that computer.'];
        case 'approval':
            return [`Couldn't connect to ${name}.`, 'Task Proxy on that computer is an older version, which waits for each browser to be approved. Update Task Proxy on that computer, then connect again.'];
        case 'unreachable':
            return [`This browser and ${name} couldn't reach each other.`, 'The computer answered, but no way through was found, directly or through Task Proxy\'s relay. Update Task Proxy on that computer, so it can use the relay too, then try again. If it still fails, this network may block the relay: try another, such as mobile data.'];
        case 'version':
            return [`Couldn't connect to ${name}.`, 'This page and Task Proxy on the computer are different versions. Update Task Proxy on the computer, or reload this page.'];
        case 'key-changed':
            return [`${name}'s key has changed.`, 'This happens when Task Proxy\'s data was removed from that computer and Remote Connections was turned on again. If that isn\'t what happened, something else may be answering in its place, so don\'t trust the new key.'];
        default:
            return [`Couldn't connect to ${name}.`, reasonOf(error)];
    }
}

const defaults = {
    api,
    connect,
    computers,
    identity,
    openApp,
    closeApp,
    isPublicKey,
    browserName: () => browserName(),
    storage: () => globalThis.sessionStorage,
};

/**
 * The one connection this site keeps, and what became of the last try. `status` is `idle`, `connecting` or
 * `connected`. `desktop` is the computer being connected to or connected, and `connection` the open connection.
 * `note` says more while connecting. `failure` is why the last try failed, `{desktopId, name, kind, message, detail}`,
 * until it's taken or another try starts. `ended` is why the last connection closed. `from` is the page a
 * connection was started from, which the /remote page goes back to when it fails. `on(handler)` hears every change.
 *
 * Everything it uses comes in `deps`, so the tests can give it their own computer.
 */
export function createSession(deps = {}) {
    const use = { ...defaults, ...deps };
    const listeners = new Set();
    const storage = () => {
        try {
            return use.storage() || null;
        } catch {
            return null;
        }
    };
    let attempt = null;
    let shown = null;
    const session = {
        status: 'idle',
        desktop: null,
        connection: null,
        note: '',
        failure: null,
        ended: '',
        from: null,
        on(handler) {
            listeners.add(handler);
            return () => listeners.delete(handler);
        },
        set(changes) {
            Object.assign(session, changes);
            for (const handler of [...listeners]) {
                try { handler(session); } catch (error) { console.error(error); }
            }
        },
        /** The failure of the last try, once: whoever shows it takes it. */
        takeFailure() {
            const failure = session.failure;
            session.failure = null;
            return failure;
        },
        /**
         * Connects to a computer from the list. The first time, its listed key is remembered. After that only the
         * remembered key is believed, and a listed key that differs fails as `key-changed`, until `trustNewKey`
         * says to replace it. Resolves once it's connected or has failed.
         */
        async connect(desktop, { trustNewKey = false } = {}) {
            session.cancel();
            if (session.connection) session.disconnect();
            const control = attempt = new AbortController();
            const name = desktop.name;
            session.set({ status: 'connecting', desktop, note: '', failure: null, ended: '' });
            try {
                let key = await use.computers.get(desktop.desktopId);
                if (key && key !== desktop.publicKey && !trustNewKey) throw new ConnectError('key-changed');
                if (key !== desktop.publicKey) {
                    if (!use.isPublicKey(desktop.publicKey)) {
                        throw new ConnectError('failed', `${name} is listed without a key this browser can check. Turn Remote Connections off and on again in Task Proxy on it.`);
                    }
                    key = desktop.publicKey;
                    await use.computers.remember(desktop.desktopId, key);
                }
                const own = await use.identity();
                control.signal.throwIfAborted();
                const result = await use.connect(desktop, key, own, use.api, {
                    browserName: use.browserName(),
                    signal: control.signal,
                    onAsked({ active }) {
                        if (!active && attempt === control) session.set({ note: 'Task Proxy on it hasn\'t checked in lately. Waiting for it to answer.' });
                    },
                });
                if (control.signal.aborted) {
                    result.connection?.close();
                    return;
                }
                // A computer on an older version keeps the request for someone to approve, which no one is asked to now.
                if (result.status !== 'ok') throw new ConnectError('approval');
                attempt = null;
                const connection = result.connection;
                storage()?.setItem(CONNECTED_KEY, `${desktop.desktopId}`);
                connection.onClose(reason => {
                    if (session.connection !== connection) return;
                    session.hide();
                    storage()?.removeItem(CONNECTED_KEY);
                    session.set({ status: 'idle', connection: null, note: '', ended: `${reason || 'Disconnected.'}` });
                });
                session.set({ status: 'connected', connection, note: '' });
            } catch (error) {
                // Stopped by Cancel or by another connection starting, which says what comes next.
                if (control.signal.aborted) return;
                attempt = null;
                storage()?.removeItem(CONNECTED_KEY);
                const [message, detail] = failureText(name, error);
                session.set({
                    status: 'idle', note: '',
                    failure: { desktopId: desktop.desktopId, name, kind: error?.kind || 'failed', message, detail },
                });
            }
        },
        /** Stops the connection being made, when there is one. */
        cancel() {
            if (!attempt) return;
            attempt.abort();
            attempt = null;
            if (session.status === 'connecting') session.set({ status: 'idle', note: '' });
        },
        /** Closes the connection, when there is one. */
        disconnect(reason = 'Disconnected.') {
            session.connection?.close(reason);
        },
        /**
         * Connects again to the computer this tab was connected to, as after a reload. Resolves to whether there
         * was one to connect to.
         */
        async resume() {
            if (session.status !== 'idle') return true;
            const id = storage()?.getItem(CONNECTED_KEY);
            if (!id) return false;
            const desktop = (await use.api.desktops().catch(() => [])).find(item => `${item.desktopId}` === id);
            if (!desktop) {
                storage()?.removeItem(CONNECTED_KEY);
                return false;
            }
            if (session.status !== 'idle') return true;
            session.connect(desktop);
            return true;
        },
        /** Shows the open connection's screen in `frame`. A screen that can't open ends the connection. */
        async show(frame) {
            const connection = session.connection;
            if (!connection || shown === frame) return;
            shown = frame;
            try {
                await use.openApp(frame, connection, { deviceName: use.browserName(), desktopName: session.desktop?.name || '' });
            } catch (error) {
                connection.close(`Task Proxy couldn't open in this browser: ${reasonOf(error)}`);
            }
        },
        /** Takes the screen out of its frame. */
        hide() {
            if (!shown) return;
            const frame = shown;
            shown = null;
            use.closeApp(frame);
        },
    };
    return session;
}

/** The site's connection. */
export const session = createSession();
