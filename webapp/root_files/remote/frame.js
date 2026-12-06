// Shows the computer's Task Proxy in a frame: the remote viewer, which this website serves (/remote/dist/, built from
// remote-view/), draws the screens the computer sends and sends back what's done here. Nothing the frame runs comes
// from the computer: only drawing, over the connection.
//
// The viewer finds `window.__taskProxyViewer.connection` on this page, which runs commands and hears events over the
// connection: `request(cmd, args)` resolves to the command's value or rejects with its reason, and
// `listen(event, handler)` calls `handler(payload)` for each of that event. What this browser may do is the
// computer's decision, made for each command.

/** Where the app ran in a frame before the viewer, served by a service worker this page no longer registers. */
const OLD_SCOPE = '/remote/app/';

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

/**
 * Opens the computer's screen in `frame` over `connection`. `remote` is where it's shown from, for the viewer:
 * `{deviceName, desktopName}`.
 */
export async function openApp(frame, connection, remote) {
    await forgetOldWorker().catch(() => { });
    window.__taskProxyViewer = { connection: connectionFor(connection), remote };
    frame.hidden = false;
    frame.src = '/remote/dist/';
}

/** Closes the screen, as when the connection ends. */
export function closeApp(frame) {
    frame.src = 'about:blank';
    frame.hidden = true;
    delete window.__taskProxyViewer;
}
