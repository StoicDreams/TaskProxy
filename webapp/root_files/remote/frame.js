// Shows the computer's Task Proxy in a frame: the remote viewer, which this website serves (/remote/dist/index.html, built from
// remote-view/), draws the screens the computer sends and sends back what's done here. Nothing the frame runs comes
// from the computer: only drawing, over the connection.
//
// The viewer finds `window.__taskProxyViewer.connection` on this page, which runs commands and hears events over the
// connection: `request(cmd, args)` resolves to the command's value or rejects with its reason, and
// `listen(event, handler)` calls `handler(payload)` for each of that event. What this browser may do is the
// computer's decision, made for each command.

/** Where the app ran in a frame before the viewer, served by a service worker this page no longer registers. */
const OLD_SCOPE = '/remote/app/';

/** Where the viewer is served: its file, since the site serves its home page for the folder. */
const VIEWER = '/remote/dist/index.html';

/**
 * How long the frame is given to start loading the viewer before it's opened again, each time longer, so a slow
 * network isn't cut off. A browser can leave the frame's page waiting without end on the site's service worker while a
 * new one takes its place, and opening it again gets it through.
 */
const OPEN_AGAIN_MS = [5000, 10000, 20000];

/** What the viewer's `connection` does: commands and events over the connection, nothing more. */
export function connectionFor(connection) {
    return Object.freeze({
        request: (cmd, args) => connection.request(cmd, args ?? {}),
        listen: (event, handler) => connection.listen(event, handler),
    });
}

/** Removes the service worker that served the app's own files in the frame before the viewer, where one is left. */
async function forgetOldWorker() {
    const registrations = await navigator.serviceWorker?.getRegistrations?.() ?? [];
    await Promise.all(registrations
        .filter(registration => new URL(registration.scope).pathname === OLD_SCOPE)
        .map(registration => registration.unregister()));
}

/** Whether the frame is still empty: the viewer's page hasn't started to load in it. */
function empty(frame) {
    try {
        return frame.contentWindow?.location.href === 'about:blank';
    } catch {
        return false;
    }
}

/** Opens the viewer again while the frame stays empty, until the screen is closed or another is opened. */
async function openUntilLoading(frame, viewer) {
    for (const ms of OPEN_AGAIN_MS) {
        await new Promise(resolve => setTimeout(resolve, ms));
        if (window.__taskProxyViewer !== viewer || !empty(frame)) return;
        frame.src = VIEWER;
    }
}

/**
 * Opens the computer's screen in `frame` over `connection`. `remote` is where it's shown from, for the viewer:
 * `{deviceName, desktopName}`.
 */
export async function openApp(frame, connection, remote) {
    // Not waited for: it doesn't serve the viewer, and a browser busy with its workers may not answer for a long time.
    forgetOldWorker().catch(() => { });
    const viewer = window.__taskProxyViewer = { connection: connectionFor(connection), remote };
    frame.hidden = false;
    frame.src = VIEWER;
    openUntilLoading(frame, viewer);
}

/** Closes the screen, as when the connection ends. */
export function closeApp(frame) {
    frame.src = 'about:blank';
    frame.hidden = true;
    delete window.__taskProxyViewer;
}
