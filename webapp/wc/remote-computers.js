/* Connect to Your Computers: the account's computers with Remote Connections on, in the Account panel. */
"use strict"
{
    /*
     * <app-remote-computers></app-remote-computers>
     *
     * Lists the signed-in account's computers (GET remote/desktops), each with a Connect button. Connect starts the
     * connection (/remote/session.js) and opens /remote in the site, which shows it. A connection that fails comes
     * back here, where the alert under that computer says why.
     */
    const REMOTE_PAGE = /^\/remote\/?$/i;

    /** The site's Remote Connections, loaded the first time it's needed. Resolves to null where it can't load. */
    function remoteSession() {
        window.taskProxyRemote ??= Promise.resolve()
            .then(() => import('/remote/session.js'))
            .then(module => module.session);
        return Promise.resolve(window.taskProxyRemote).catch(() => null);
    }

    function when(time) {
        const date = new Date(Number(time));
        return Number(time) > 0 && !Number.isNaN(date.getTime()) ? date.toLocaleString() : '';
    }

    async function listDesktops() {
        let response;
        try {
            response = await webui.fetchApi('remote/desktops', null, 'get');
        } catch {
            throw new Error('api.myfi.ws couldn\'t be reached. Check this device\'s connection, then try again.');
        }
        const text = await response.text();
        if (response.status === 401) throw new Error('You are signed out. Sign in again.');
        if (!response.ok) {
            const reason = text.trim() && text.length < 300 ? text.trim() : '';
            throw new Error(reason || `api.myfi.ws couldn't answer (${response.status}). Try again in a minute.`);
        }
        let list;
        try {
            list = JSON.parse(text)?.desktops;
        } catch {
            list = null;
        }
        return Array.isArray(list) ? list.filter(item => item && typeof item === 'object') : [];
    }

    webui.define('app-remote-computers', {
        preload: 'button alert icon',
        constructor() {
            const t = this;
            t._status = t.template.querySelector('.status');
            t._problem = t.template.querySelector('.problem');
            t._table = t.template.querySelector('table');
            t._rows = t.template.querySelector('tbody');
            t._retry = t.template.querySelector('.retry');
            t._desktops = [];
            t._failure = null;
            t._retry.addEventListener('click', () => t.load());
            t._problem.addEventListener('close', () => { t._failure = null; });
        },
        connected() {
            const t = this;
            t.watch();
            t.load();
        },
        reconnected() {
            this.watch();
        },
        disconnected() {
            const t = this;
            t._unwatch?.();
            t._unwatch = null;
        },
        /** Hears the connection, so a row says which computer is connecting or connected, and why one failed. */
        async watch() {
            const t = this;
            if (t._unwatch) return;
            const session = await remoteSession();
            if (!session || !t.isConnected || t._unwatch) return;
            t._session = session;
            t._unwatch = session.on(() => t.render());
            t.render();
        },
        async load() {
            const t = this;
            const turn = t._turn = (t._turn || 0) + 1;
            t._status.textContent = 'Loading your computers';
            t._status.hidden = false;
            t._retry.hidden = true;
            t._problem.removeAttribute('show');
            try {
                t._desktops = await listDesktops();
            } catch (error) {
                if (turn !== t._turn) return;
                t._desktops = [];
                t._status.hidden = true;
                t._table.hidden = true;
                t._problem.setValue({ text: `Your computers couldn't be listed. ${error.message}`, variant: 'danger' });
                t._retry.hidden = false;
                return;
            }
            if (turn !== t._turn) return;
            t._loaded = true;
            t.render();
        },
        render() {
            const t = this;
            // A list taken out of the panel, as when the panel opens again with a new one, hears nothing more.
            if (!t._loaded || !t.isConnected) return;
            const session = t._session;
            // The failure is taken from the connection once, and stays here until its alert is closed or another try.
            // Only a failure /remote handed back (once it went back to the page Connect was clicked on) is shown here.
            const failure = session?.failure?.returned ? session.takeFailure() : null;
            if (failure) t._failure = failure;
            if (session?.status === 'connecting') t._failure = null;
            const desktops = t._desktops;
            t._status.textContent = desktops.length ? '' : 'None of your computers have Remote Connections on.';
            t._status.hidden = desktops.length > 0;
            t._table.hidden = desktops.length === 0;
            const rows = [];
            for (const desktop of desktops) {
                rows.push(t.row(desktop, session));
                if (t._failure && `${t._failure.desktopId}` === `${desktop.desktopId}`) rows.push(t.failureRow(desktop, t._failure));
            }
            t._rows.replaceChildren(...rows);
            // A computer no longer listed, such as one just turned off, has no row to say it under.
            const listed = t._failure && desktops.some(desktop => `${desktop.desktopId}` === `${t._failure.desktopId}`);
            if (t._failure && !listed) {
                t._problem.setValue({ text: `${t._failure.message} ${t._failure.detail}`.trim(), variant: 'danger' });
            } else if (t._retry.hidden) {
                t._problem.removeAttribute('show');
            }
        },
        row(desktop, session) {
            const t = this;
            const isThis = session?.desktop && `${session.desktop.desktopId}` === `${desktop.desktopId}`;
            const seen = when(desktop.lastSeen);
            const state = isThis && session.status === 'connected' ? 'Connected'
                : isThis && session.status === 'connecting' ? 'Connecting'
                    : desktop.active ? 'Active' : `Not active${seen ? ` · last seen ${seen}` : ''}`;
            const name = webui.create('span', { class: 'name', text: `${desktop.name ?? ''}`, title: `${desktop.name ?? ''}` });
            const status = webui.create('span', { class: 'state', text: state });
            const about = webui.create('div', { class: 'computer' });
            about.append(name, status);
            const cell = webui.create('td');
            cell.append(about);
            const connect = webui.create('webui-button', { theme: 'primary', 'start-icon': 'plug', text: 'Connect' });
            connect.addEventListener('click', () => t.connectTo(desktop));
            const action = webui.create('td', { class: 'action' });
            action.append(connect);
            const row = webui.create('tr');
            row.dataset.desktopId = `${desktop.desktopId}`;
            row.append(cell, action);
            return row;
        },
        failureRow(desktop, failure) {
            const t = this;
            const alert = webui.create('webui-alert', { variant: failure.kind === 'key-changed' ? 'warning' : 'danger' });
            alert.setAttribute('role', 'alert');
            alert.append(webui.create('strong', { text: failure.message }), ' ', webui.create('span', { text: failure.detail }));
            alert.setAttribute('show', '');
            const cell = webui.create('td', { colspan: '2' });
            cell.append(alert);
            if (failure.kind === 'key-changed') {
                // Trusting the new key is a choice made knowingly, so it's offered here and nowhere else.
                const trust = webui.create('webui-button', { theme: 'warning', 'start-icon': 'key', text: 'Trust the New Key' });
                trust.addEventListener('click', () => t.connectTo(desktop, { trustNewKey: true }));
                const actions = webui.create('div', { class: 'actions' });
                actions.append(trust);
                cell.append(actions);
            }
            alert.addEventListener('close', () => {
                t._failure = null;
                row.remove();
            });
            const row = webui.create('tr', { class: 'failure' });
            row.append(cell);
            return row;
        },
        /** Starts connecting to `desktop` and opens /remote, which shows the connection. */
        async connectTo(desktop, options = {}) {
            const t = this;
            const session = await remoteSession();
            if (!session) {
                t._problem.setValue({ text: 'Remote Connections couldn\'t load in this browser. Reload the page, then try again.', variant: 'danger' });
                return;
            }
            t._failure = null;
            const onRemote = REMOTE_PAGE.test(location.pathname);
            const isThis = session.desktop && `${session.desktop.desktopId}` === `${desktop.desktopId}`;
            if (!(isThis && session.status !== 'idle' && !options.trustNewKey)) {
                // /remote goes back to this page when the connection fails, and only when it was opened from here.
                session.from = onRemote ? null : `${location.pathname}${location.search}${location.hash}`;
                session.connect(desktop, options);
            }
            webui.closeSharedDrawer();
            if (!onRemote) webui.navigateTo('/remote');
        },
        shadowTemplate: `
<p class="status" role="status">Loading your computers</p>
<webui-alert class="problem"></webui-alert>
<webui-button class="retry" theme="primary" start-icon="refresh" hidden>Try Again</webui-button>
<table hidden>
<thead><tr><th scope="col">Computer</th><th scope="col"><span class="hidden-label">Connect</span></th></tr></thead>
<tbody></tbody>
</table>
<p class="note">To add a computer, open Settings in Task Proxy on it and turn on Remote Connections, signed in to this account.</p>
<style type="text/css">
:host {
display:flex;
flex-direction:column;
gap:var(--padding, 1em);
}
[hidden] {
display:none !important;
}
p {
margin:0;
}
.note {
font-size:0.9em;
}
table {
width:100%;
border-collapse:collapse;
table-layout:fixed;
}
th {
text-align:left;
padding:0.25em 0.5em;
}
th:last-child {
width:8.5em;
}
td {
padding:0.5em;
vertical-align:middle;
border-top:1px solid currentColor;
}
tr.failure td {
border-top:none;
padding-top:0;
}
.computer {
display:flex;
flex-direction:column;
gap:0.25em;
min-width:0;
}
.name {
font-weight:bold;
overflow-wrap:anywhere;
}
.state {
font-size:0.9em;
overflow-wrap:anywhere;
}
td.action {
text-align:right;
}
.actions {
display:flex;
justify-content:flex-end;
flex-wrap:wrap;
gap:var(--padding, 1em);
margin-top:0.5em;
}
.hidden-label {
position:absolute;
width:1px;
height:1px;
overflow:hidden;
clip:rect(0 0 0 0);
white-space:nowrap;
}
</style>
`
    });
}
