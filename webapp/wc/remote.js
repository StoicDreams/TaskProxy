/* The /remote page: the computer's Task Proxy screen, from the connection made in the Account panel. */
"use strict"
{
    /*
     * <app-remote></app-remote>
     *
     * Shows the site's one Remote Connection (/remote/session.js): its screen in a frame filling the page while
     * connected, Connecting while one is being made for more than a moment, and Not Connected otherwise. When a
     * connection fails, it goes back to the page Connect was clicked on and opens the Account panel, whose list says
     * why. Reloading connects again to the computer this tab was connected to. Leaving the page disconnects.
     */
    /** How long a connection is given before Connecting shows, so a quick one goes straight to the screen. */
    const CONNECTING_DELAY_MS = 300;

    /** The site's Remote Connections, loaded the first time it's needed. Resolves to null where it can't load. */
    function remoteSession() {
        window.taskProxyRemote ??= Promise.resolve()
            .then(() => import('/remote/session.js'))
            .then(module => module.session);
        return Promise.resolve(window.taskProxyRemote).catch(() => null);
    }

    /** The header's Account button, which opens the Account panel when signed in and signs in otherwise. */
    const accountButton = () => document.querySelector('webui-myfi-info');

    /** Whether the Account panel is open with the list of computers in it. */
    function computersShown() {
        const drawer = document.querySelector('webui-drawer.shared');
        return !!drawer?.classList.contains('open') && !!drawer.querySelector('app-remote-computers');
    }

    webui.define('app-remote', {
        preload: 'button alert icon',
        constructor() {
            const t = this;
            t._views = {
                connecting: t.template.querySelector('.connecting'),
                connected: t.template.querySelector('.connected'),
                idle: t.template.querySelector('.not-connected'),
            };
            t._connectingTo = t.template.querySelector('.connecting-to');
            t._note = t.template.querySelector('.note');
            t._connectedTo = t.template.querySelector('.connected-to');
            t._frame = t.template.querySelector('iframe');
            t._ended = t.template.querySelector('.ended');
            t._hint = t.template.querySelector('.hint');
            t._again = t.template.querySelector('.again');
            t._computers = t.template.querySelector('.computers');
            t._computersLabel = t._computers.querySelector('span');
            t.template.querySelector('.cancel').addEventListener('click', () => t._session?.cancel());
            t.template.querySelector('.disconnect').addEventListener('click', () => t._session?.disconnect('Disconnected.'));
            t._again.addEventListener('click', () => {
                const desktop = t._session?.desktop;
                if (!desktop) return;
                t._session.from = null;
                t._session.connect(desktop);
            });
            t._computers.addEventListener('click', () => accountButton()?.click());
            t._ended.addEventListener('close', () => { t._notice = ''; });
        },
        connected() {
            const t = this;
            t._phone ??= window.matchMedia?.('(max-width: 600px), (max-height: 480px)');
            t._fill = () => t.fill();
            t._phone?.addEventListener('change', t._fill);
            window.visualViewport?.addEventListener('resize', t._fill);
            window.visualViewport?.addEventListener('scroll', t._fill);
            t.addDataset('subscribe', 'session-user-role:render');
            t.start();
        },
        reconnected() {
            this.start();
        },
        disconnected() {
            const t = this;
            // Moving the element fires this too, and then reconnected: only leaving the page ends the connection, and
            // only one going when it was left. A failed one returns to the page it came from, which takes this page's
            // place only once it loads: by then a try started from the Account panel (Trust the New Key) is the
            // panel's, and ending it would cancel it.
            const ending = t._session && t._session.status !== 'idle';
            setTimeout(() => {
                if (t.isConnected) return;
                t._phone?.removeEventListener('change', t._fill);
                window.visualViewport?.removeEventListener('resize', t._fill);
                window.visualViewport?.removeEventListener('scroll', t._fill);
                t._unwatch?.();
                t._unwatch = null;
                clearTimeout(t._delay);
                const session = t._session;
                if (!session) return;
                session.hide();
                if (!ending) return;
                session.cancel();
                session.disconnect('Disconnected.');
            });
        },
        async start() {
            const t = this;
            if (t._unwatch) return;
            const session = await remoteSession();
            if (!t.isConnected || t._unwatch) return;
            if (!session) {
                t._loaded = true;
                t._notice = 'Remote Connections couldn\'t load in this browser. Reload the page, then try again.';
                t.render();
                return;
            }
            t._session = session;
            t._unwatch = session.on(() => t.render());
            // A failure left from before this page opened was meant for the Account panel.
            if (session.status === 'idle' && session.failure && !session.failure.returned) t.returnToComputers();
            else if (session.status === 'idle') t._resuming = session.resume().catch(() => false).finally(() => { t._resuming = null; t.render(); });
            t._loaded = true;
            t.render();
        },
        render() {
            const t = this;
            if (!t._loaded) return;
            const session = t._session;
            const status = session?.status || 'idle';
            if (status === 'idle' && session?.failure && !session.failure.returned) {
                t.returnToComputers();
                return;
            }
            if (status === 'connecting') {
                t._connectingTo.textContent = `Connecting to ${session.desktop?.name || 'your computer'}`;
                t._note.textContent = session.note || '';
                t._note.hidden = !session.note;
                // Shown only once the connection takes more than a moment, so a quick one never flashes it.
                if (t._shown !== 'connecting') {
                    t._shown = 'connecting';
                    t.showView(null);
                    clearTimeout(t._delay);
                    t._delay = setTimeout(() => {
                        if (t._session?.status === 'connecting') t.showView('connecting');
                    }, CONNECTING_DELAY_MS);
                }
                return;
            }
            clearTimeout(t._delay);
            if (status === 'connected') {
                t._shown = 'connected';
                t._connectedTo.textContent = `Task Proxy on ${session.desktop?.name || 'your computer'}`;
                t._connectedTo.title = t._connectedTo.textContent;
                t.showView('connected');
                session.show(t._frame);
                return;
            }
            // Asked to connect again to the computer of the last tab: nothing shows until that's known.
            if (t._resuming) {
                t._shown = 'resuming';
                t.showView(null);
                return;
            }
            t._shown = 'idle';
            const ended = t._notice || session?.ended || '';
            if (ended && ended !== t._endedText) {
                t._endedText = ended;
                t._ended.setValue({ text: ended, variant: ended === 'Disconnected.' ? 'info' : 'warning' });
            } else if (!ended) {
                t._endedText = '';
                t._ended.removeAttribute('show');
            }
            const signedIn = webui.isSignedIn;
            t._hint.textContent = signedIn
                ? 'Choose one of your computers in the Account panel, under Connect to Your Computers.'
                : 'Sign in with the Stoic Dreams account Task Proxy is signed in to on your computer, then choose one of your computers.';
            t._computersLabel.textContent = signedIn ? 'Your Computers' : 'Sign In';
            t._computers.setAttribute('start-icon', signedIn ? 'desktop' : 'arrow-side-into-square');
            t._again.hidden = !(signedIn && session?.desktop);
            t.showView('idle');
        },
        showView(name) {
            const t = this;
            for (const [key, view] of Object.entries(t._views)) view.hidden = key !== name;
            t.toggleAttribute('connected', name === 'connected');
            t.fill();
        },
        /**
         * On a phone the computer's screen has the whole window while connected, over the site's header and footer: as a
         * popover, which nothing in the page holds or covers, and which showing never loads its frame again. It keeps to
         * the part of the window the phone's keyboard leaves in sight.
         */
        fill() {
            const t = this;
            const view = t._views.connected;
            const fills = !!(t._phone?.matches && view.showPopover && t.isConnected && t.hasAttribute('connected'));
            if (fills !== view.hasAttribute('popover')) {
                if (fills) {
                    view.setAttribute('popover', 'manual');
                    view.showPopover();
                } else {
                    view.removeAttribute('popover');
                }
            }
            const seen = fills ? window.visualViewport : null;
            view.style.top = seen ? `${seen.offsetTop}px` : '';
            view.style.height = seen ? `${seen.height}px` : '';
        },
        /**
         * A connection failed: back to the page Connect was clicked on, with the Account panel open, where the list
         * says why. Signed out there is no list, so it's said here.
         */
        returnToComputers() {
            const t = this;
            const session = t._session;
            if (!webui.isSignedIn) {
                const failure = session.takeFailure();
                t._notice = failure ? `${failure.message} ${failure.detail}`.trim() : '';
                t.render();
                return;
            }
            if (t._returning) return;
            const failure = session.failure;
            const from = session.from;
            session.from = null;
            const open = () => {
                t._returning = false;
                // Another try started meanwhile, which says what comes next.
                if (session.failure !== failure) return;
                // The panel opens with a new list, which takes the place of any list from before at once. Only then is
                // the failure handed back, so that list, or one hidden in the closed panel, never takes it.
                if (!computersShown()) accountButton()?.click();
                failure.returned = true;
                session.set({});
            };
            // With the list open here already, there's no going back for it.
            if (from && !computersShown() && !/^\/remote\/?$/i.test(from.split(/[?#]/)[0])) {
                t._returning = true;
                window.addEventListener('popstate', () => setTimeout(open), { once: true });
                history.back();
            } else {
                open();
            }
        },
        shadowTemplate: `
<section class="connecting" hidden aria-live="polite">
<h2 class="connecting-to"></h2>
<p class="note" hidden></p>
<div class="actions"><webui-button class="cancel" theme="secondary" start-icon="xmark">Cancel</webui-button></div>
</section>
<section class="connected" hidden>
<div class="bar">
<span class="connected-to"></span>
<webui-button class="disconnect" theme="secondary" start-icon="power">Disconnect</webui-button>
</div>
<iframe id="app" title="Task Proxy" hidden></iframe>
</section>
<section class="not-connected" hidden aria-live="polite">
<h2>Not Connected</h2>
<webui-alert class="ended"></webui-alert>
<p class="hint"></p>
<div class="actions">
<webui-button class="computers" theme="secondary" start-icon="desktop"><span>Your Computers</span></webui-button>
<webui-button class="again" theme="primary" start-icon="refresh" hidden>Connect Again</webui-button>
</div>
</section>
<style type="text/css">
:host {
display:block;
}
:host([connected]) {
height:calc(var(--main-height, 100vh) - 2 * var(--padding, 1em));
}
[hidden] {
display:none !important;
}
section {
display:flex;
flex-direction:column;
gap:var(--padding, 1em);
}
h2, p {
margin:0;
overflow-wrap:anywhere;
}
.actions {
display:flex;
flex-wrap:wrap;
justify-content:flex-end;
gap:var(--padding, 1em);
}
.connected {
height:100%;
gap:0.5em;
}
.connected[popover] {
position:fixed;
inset:0;
box-sizing:border-box;
width:100%;
max-width:none;
height:100dvh;
max-height:none;
margin:0;
padding:0;
border:none;
gap:0;
overflow:hidden;
background-color:var(--color-background, #1e1e1e);
color:var(--color-background-offset, #fff);
}
.connected[popover] .bar {
padding:0.25em 0.5em;
}
.connected[popover] iframe {
border-radius:0;
}
.bar {
display:flex;
align-items:center;
gap:var(--padding, 1em);
}
.connected-to {
flex:1 1 auto;
min-width:0;
overflow:hidden;
text-overflow:ellipsis;
white-space:nowrap;
font-weight:bold;
}
iframe {
flex:1 1 auto;
width:100%;
min-height:0;
border:none;
border-radius:var(--corners, 0);
background-color:var(--color-background, #1e1e1e);
}
</style>
`
    });
}
