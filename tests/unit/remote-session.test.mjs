import { test, expect } from 'vitest';
import { CONNECTED_KEY, browserName, createSession, failureText } from '../../webapp/root_files/remote/session.js';
import { ConnectError } from '../../webapp/root_files/remote/connection.js';

// The site's one Remote Connection (webapp/root_files/remote/session.js), in Node with a stand-in for everything it
// uses: the API, the remembered keys, this browser's key, the connection itself and the frame. Connecting to a real
// computer over WebRTC is in tests/browser/remote.spec.mjs, and the pages that show it in tests/unit/remote.test.mjs.

const LISTED_KEY = `B${'a'.repeat(86)}`;
const NEW_KEY = `B${'b'.repeat(86)}`;
const laptop = { desktopId: 'd-1', name: 'Laptop', publicKey: LISTED_KEY, active: true, lastSeen: 1 };

/** A stand-in connection, closed with `close(reason)`. */
function fakeConnection() {
    const closers = [];
    return {
        closed: null,
        onClose(handler) { closers.push(handler); },
        close(reason = 'Disconnected.') {
            if (this.closed) return;
            this.closed = reason;
            for (const handler of closers) handler(reason);
        },
    };
}

/**
 * A session whose computer answers as `answer` says: `ok` (connected), `approval` (an older Task Proxy), a
 * ConnectError to throw, or `wait` to answer only once `release()` is called or the try is stopped.
 */
function sessionWith({ answer = 'ok', remembered = null, desktops = [laptop] } = {}) {
    const keys = new Map(remembered ? [[laptop.desktopId, remembered]] : []);
    const items = new Map();
    const asked = [];
    const connections = [];
    let release = null;
    const session = createSession({
        api: { desktops: async () => desktops },
        computers: { get: async id => keys.get(id) ?? null, remember: async (id, key) => { keys.set(id, key); } },
        identity: async () => ({ privateKey: 'private', publicKey: 'own' }),
        isPublicKey: key => /^B[a-z]{86}$/.test(`${key}`),
        browserName: () => 'Chrome on Linux',
        storage: () => ({ getItem: key => items.get(key) ?? null, setItem: (key, value) => items.set(key, `${value}`), removeItem: key => items.delete(key) }),
        openApp: async (frame, connection, remote) => { frame.showing = { connection, remote }; },
        closeApp: frame => { frame.showing = null; },
        async connect(desktop, key, own, _api, options) {
            asked.push({ desktopId: desktop.desktopId, key, own: own.publicKey, browserName: options.browserName });
            if (answer instanceof Error) throw answer;
            if (answer === 'wait') {
                await new Promise((resolve, reject) => {
                    release = resolve;
                    options.signal.addEventListener('abort', () => reject(options.signal.reason), { once: true });
                });
            }
            if (answer === 'approval') return { status: 'approval' };
            const connection = fakeConnection();
            connections.push(connection);
            return { status: 'ok', connection };
        },
    });
    return { session, keys, items, asked, connections, release: () => release?.() };
}

test('a browser connects at once, remembering the computer\'s key the first time and which computer, for a reload', async () => {
    const { session, keys, items, asked } = sessionWith();
    const seen = [];
    session.on(({ status }) => seen.push(status));
    await session.connect(laptop);
    expect(session.status).toBe('connected');
    expect(session.failure).toBeNull();
    expect(seen[0]).toBe('connecting');
    expect(asked).toEqual([{ desktopId: 'd-1', key: LISTED_KEY, own: 'own', browserName: 'Chrome on Linux' }]);
    expect(keys.get('d-1')).toBe(LISTED_KEY);
    expect(items.get(CONNECTED_KEY)).toBe('d-1');
});

test('a computer on an older Task Proxy, which asks for approval, fails with a reason that says to update it', async () => {
    const { session, items, connections } = sessionWith({ answer: 'approval' });
    await session.connect(laptop);
    expect(session.status).toBe('idle');
    expect(session.connection).toBeNull();
    expect(connections).toEqual([]);
    expect(session.failure).toMatchObject({ desktopId: 'd-1', name: 'Laptop', kind: 'approval', message: 'Couldn\'t connect to Laptop.' });
    expect(session.failure.detail).toContain('Update Task Proxy on that computer');
    expect(items.has(CONNECTED_KEY)).toBe(false);
});

test('a failure is said once, to whoever takes it, and a new try clears it', async () => {
    const { session } = sessionWith({ answer: new ConnectError('no-answer') });
    await session.connect(laptop);
    expect(session.takeFailure()).toMatchObject({ kind: 'no-answer', message: 'Laptop didn\'t answer.' });
    expect(session.takeFailure()).toBeNull();
    await session.connect(laptop);
    expect(session.failure).not.toBeNull();
    const again = session.connect(laptop);
    expect(session.failure).toBeNull();
    await again;
});

test('a listed key that differs from the remembered one fails without asking the computer, until the new key is trusted', async () => {
    const { session, keys, asked } = sessionWith({ remembered: NEW_KEY });
    await session.connect(laptop);
    expect(session.failure).toMatchObject({ kind: 'key-changed', message: 'Laptop\'s key has changed.' });
    expect(asked).toEqual([]);
    expect(keys.get('d-1')).toBe(NEW_KEY);
    await session.connect(laptop, { trustNewKey: true });
    expect(session.status).toBe('connected');
    expect(asked.map(item => item.key)).toEqual([LISTED_KEY]);
    expect(keys.get('d-1')).toBe(LISTED_KEY);
});

test('a computer listed without a key this browser can check fails, without asking it', async () => {
    const { session, asked } = sessionWith();
    await session.connect({ ...laptop, publicKey: 'not a key' });
    expect(session.failure.detail).toBe('Laptop is listed without a key this browser can check. Turn Remote Connections off and on again in Task Proxy on it.');
    expect(asked).toEqual([]);
});

test('Cancel stops a connection being made, with no failure, and one that opens after is closed', async () => {
    const { session, asked } = sessionWith({ answer: 'wait' });
    const made = session.connect(laptop);
    await expect.poll(() => asked.length).toBe(1);
    expect(session.status).toBe('connecting');
    session.cancel();
    await made;
    expect(session.status).toBe('idle');
    expect(session.failure).toBeNull();
});

test('the screen shows in the frame while connected, and a connection that closes says why and isn\'t reconnected on reload', async () => {
    const { session, items, connections } = sessionWith();
    await session.connect(laptop);
    const frame = {};
    await session.show(frame);
    expect(frame.showing.connection).toBe(connections[0]);
    expect(frame.showing.remote).toEqual({ deviceName: 'Chrome on Linux', desktopName: 'Laptop' });
    connections[0].close('The computer closed the connection.');
    expect(session.status).toBe('idle');
    expect(session.ended).toBe('The computer closed the connection.');
    expect(frame.showing).toBeNull();
    expect(items.has(CONNECTED_KEY)).toBe(false);
});

test('connecting to another computer closes the one connected', async () => {
    const desktop = { ...laptop, desktopId: 'd-2', name: 'Desktop' };
    const { session, connections } = sessionWith({ desktops: [laptop, desktop] });
    await session.connect(laptop);
    await session.connect(desktop);
    expect(connections[0].closed).toBe('Disconnected.');
    expect(session.status).toBe('connected');
    expect(session.desktop.name).toBe('Desktop');
});

test('resume connects again to the computer this tab was connected to, while it is still listed', async () => {
    const { session, items, asked } = sessionWith();
    expect(await session.resume()).toBe(false);
    items.set(CONNECTED_KEY, 'd-1');
    expect(await session.resume()).toBe(true);
    await expect.poll(() => session.status).toBe('connected');
    expect(asked.map(item => item.desktopId)).toEqual(['d-1']);
    const gone = sessionWith({ desktops: [] });
    gone.items.set(CONNECTED_KEY, 'd-1');
    expect(await gone.session.resume()).toBe(false);
    expect(gone.items.has(CONNECTED_KEY)).toBe(false);
});

test('each way a connection isn\'t made is said in words a person can act on', () => {
    expect(failureText('Laptop', new ConnectError('no-answer'))).toEqual(['Laptop didn\'t answer.', 'Check that Task Proxy is open on it and signed in, then try again.']);
    expect(failureText('Laptop', new ConnectError('off', 'Remote Connections is off on it.'))).toEqual(['Couldn\'t connect to Laptop.', 'Remote Connections is off on it.']);
    expect(failureText('Laptop', new ConnectError('refused'))[0]).toBe('Laptop refused this browser.');
    expect(failureText('Laptop', new ConnectError('refused'))[1]).not.toMatch(/approv/i);
    expect(failureText('Laptop', new ConnectError('unreachable'))[1]).toContain('Update Task Proxy on that computer, so it can use the relay');
    expect(failureText('Laptop', new ConnectError('version'))[1]).toBe('This page and Task Proxy on the computer are different versions. Update Task Proxy on the computer, or reload this page.');
    expect(failureText('Laptop', new Error('You are signed out. Sign in again.'))).toEqual(['Couldn\'t connect to Laptop.', 'You are signed out. Sign in again.']);
});

test('a browser names itself by its browser and system, as the computer lists it', () => {
    expect(browserName('Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36')).toBe('Chrome on Linux');
    expect(browserName('Mozilla/5.0 (Android 15; Mobile; rv:140.0) Gecko/140.0 Firefox/140.0')).toBe('Firefox on Android');
    expect(browserName('')).toBe('Browser');
});
