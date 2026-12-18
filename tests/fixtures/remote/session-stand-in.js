// A stand-in for the site's Remote Connection (webapp/root_files/remote/session.js) with the same shape, for the unit
// tests of the Account panel's list and the /remote page (tests/unit/remote.test.mjs), which run in jsdom, where the
// real one's modules and WebRTC can't. A try waits until the test says how it ends: `remoteStandIn.succeed()` or
// `remoteStandIn.fail({kind, message, detail})`. What the pages asked of it is in `remoteStandIn.calls`.
window.remoteStandIn = (() => {
    const listeners = new Set();
    const session = {
        status: 'idle',
        desktop: null,
        connection: null,
        note: '',
        failure: null,
        ended: '',
        from: null,
        calls: [],
        frame: null,
        /** What resume() finds: a computer to connect to again, as after a reload, or null. */
        resumes: null,
        on(handler) {
            listeners.add(handler);
            return () => listeners.delete(handler);
        },
        set(changes) {
            Object.assign(session, changes);
            for (const handler of [...listeners]) handler(session);
        },
        takeFailure() {
            const failure = session.failure;
            session.failure = null;
            return failure;
        },
        connect(desktop, options = {}) {
            session.calls.push(['connect', desktop.desktopId, options.trustNewKey === true]);
            session.set({ status: 'connecting', desktop, note: '', failure: null, ended: '' });
            return Promise.resolve();
        },
        cancel() {
            session.calls.push(['cancel']);
            if (session.status === 'connecting') session.set({ status: 'idle' });
        },
        disconnect(reason = 'Disconnected.') {
            session.calls.push(['disconnect']);
            if (session.status !== 'connected') return;
            session.hide();
            session.set({ status: 'idle', connection: null, ended: reason });
        },
        async resume() {
            session.calls.push(['resume']);
            if (!session.resumes) return false;
            session.connect(session.resumes);
            return true;
        },
        show(frame) {
            if (session.frame === frame) return;
            session.calls.push(['show', session.desktop?.name]);
            session.frame = frame;
            frame.hidden = false;
        },
        hide() {
            if (!session.frame) return;
            session.frame.hidden = true;
            session.frame = null;
        },
        // What the test does, as the computer would.
        succeed() {
            session.set({ status: 'connected', connection: {} });
        },
        fail(failure) {
            session.set({ status: 'idle', failure: { desktopId: session.desktop.desktopId, name: session.desktop.name, ...failure } });
        },
        /** The computer ends the connection. */
        drop(reason) {
            session.hide();
            session.set({ status: 'idle', connection: null, ended: reason });
        },
    };
    return session;
})();
window.taskProxyRemote = window.remoteStandIn;
