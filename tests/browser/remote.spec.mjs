import { test, expect, appFrame, webrtcChromium, FIXED_PUBLIC_KEY, FIXED_CODE } from '../support/remote.mjs';

// Remote Connections in the site: the Account panel's Connect to Your Computers list (app-remote-computers), and the
// /remote page (app-remote), which shows the computer's screen in a frame with the site's own remote viewer
// (/remote/dist/, built from remote-view/) over a connection made with a signed offer and answer. The site's own
// sign-in is the one used. The computer is the test computer in fixtures/remote/desktop.js, which follows the Remote
// Connections Protocol page on its own, connects a browser of the account at once, and sends one frame of a few
// rectangles. How the pages behave around a connection, with a stand-in for it, is in tests/unit/remote.test.mjs.
test.use({
    serviceWorkers: 'allow',
    // Two pages in one browser connect over this computer's own addresses, which browsers hide without these.
    launchOptions: {
        executablePath: webrtcChromium(),
        args: ['--allow-loopback-in-peer-connection', '--disable-features=WebRtcHideLocalIpsWithMdns'],
    },
});

const panel = page => page.locator('webui-drawer.shared');
const list = page => panel(page).locator('app-remote-computers');
const computer = page => list(page).locator('tr[data-desktop-id]', { hasText: 'Test Desktop' });
const failure = page => list(page).locator('tr.failure');
const remote = page => page.locator('app-remote');
const path = page => page.evaluate(() => location.pathname);

/** Opens the Account panel's list of computers. */
async function openPanel(page) {
    await page.locator('header webui-myfi-info').click();
    await expect(panel(page)).toHaveClass(/\bopen\b/);
    await expect(list(page).locator('.status')).toBeHidden();
}

/** Opens the site signed in, with the Account panel's list of computers open. */
async function openList(page, site, api) {
    api.signedIn = true;
    await page.goto(`${site.origin}/`);
    await expect.poll(() => page.evaluate(() => typeof webui === 'object' && webui.isSignedIn)).toBe(true);
    await openPanel(page);
}

/** Connects to the test computer from the Account panel, which opens /remote. */
async function connectFromList(page, site, api) {
    await openList(page, site, api);
    await computer(page).getByRole('button', { name: 'Connect' }).click();
    await expect.poll(() => path(page)).toBe('/remote');
}

/** The cursor the viewer in the frame shows, which is the computer's frame's once it's drawn (pointer), or ''. */
const cursorOf = page => appFrame(page).locator('#screen').evaluate(canvas => canvas.style.cursor, null, { timeout: 1000 }).catch(() => '');

/** Waits for the computer's screen to show in the frame, drawn from its frame. */
async function screenShown(page) {
    await expect(remote(page).locator('iframe#app')).toBeVisible();
    await expect.poll(() => cursorOf(page)).toBe('pointer');
    await expect(appFrame(page).locator('#status')).toBeHidden();
}

/** Connects to the test computer and waits for its screen to show in the frame. */
async function connectAndOpen(page, site, api) {
    await connectFromList(page, site, api);
    await screenShown(page);
}

/** A failed connection came back to the page Connect was clicked on, with the list open, saying why under the computer. */
async function failedWith(page, message, detail) {
    await expect.poll(() => path(page)).toBe('/');
    await expect(failure(page).getByRole('alert')).toContainText(message);
    if (detail) await expect(failure(page).getByRole('alert')).toContainText(detail);
    await expect(remote(page)).toHaveCount(0);
}

/** Disconnects on /remote, then opens the list of computers from its Not Connected view. */
async function disconnectToList(page) {
    await remote(page).getByRole('button', { name: 'Disconnect' }).click();
    await expect(remote(page).getByRole('heading', { name: 'Not Connected' })).toBeVisible();
    await remote(page).getByRole('button', { name: 'Your Computers' }).click();
    await expect(panel(page)).toHaveClass(/\bopen\b/);
    await expect(computer(page)).toBeVisible();
}

const opened = desktop => desktop.evaluate(() => window.desktop.log.filter(cmd => cmd === 'remote_screen_open').length);

/** This browser's own key, as the site keeps it. */
const ownKey = page => page.evaluate(async () => (await import('/remote/store.js')).identity().then(own => own.publicKey));

test.describe('on a phone', () => {
    test('the computer\'s screen has the whole window over the site, its frame loaded once, until it\'s disconnected or the window is wide', async ({ page, desktop, site, api }) => {
        await connectAndOpen(page, site, api);
        const frame = remote(page).locator('iframe#app');
        await frame.evaluate(iframe => { iframe.__loads = 0; iframe.addEventListener('load', () => { iframe.__loads += 1; }); });
        await expect(page.locator('header webui-myfi-info')).toBeVisible();
        await page.setViewportSize({ width: 380, height: 700 });
        // At each corner and edge of the window it's the remote page, not the site's header, footer or buttons
        const over = () => page.evaluate(() => [[5, 5], [375, 5], [5, 695], [375, 695], [190, 350]].map(([x, y]) => document.elementFromPoint(x, y)?.localName));
        await expect.poll(over).toEqual(Array(5).fill('app-remote'));
        await expect.poll(() => frame.evaluate(iframe => iframe.getBoundingClientRect().height > 600 && iframe.getBoundingClientRect().width === 380)).toBe(true);
        await expect(remote(page).getByRole('button', { name: 'Disconnect' })).toBeInViewport();
        await page.setViewportSize({ width: 1300, height: 900 });
        await expect.poll(() => page.evaluate(() => document.elementFromPoint(5, 5)?.localName)).not.toBe('app-remote');
        expect(await frame.evaluate(iframe => iframe.__loads)).toBe(0);
        expect(await opened(desktop)).toBe(1);
        await page.setViewportSize({ width: 380, height: 700 });
        await expect.poll(over).toEqual(Array(5).fill('app-remote'));
        await remote(page).getByRole('button', { name: 'Disconnect' }).click();
        await expect(remote(page).getByRole('heading', { name: 'Not Connected' })).toBeVisible();
        await expect.poll(() => page.evaluate(() => document.elementFromPoint(190, 5)?.localName)).not.toBe('app-remote');
    });
});

test.describe('keys, signatures and frames', () => {
    test('a public key is 87 base64url characters, a signature 86, and a fixed key gives its known code', async ({ page, site }) => {
        await page.goto(`${site.origin}/__fixtures/blank.html`);
        const result = await page.evaluate(async ({ fixedKey }) => {
            const crypt = await import('/remote/crypto.js');
            const keys = await crypt.generateKeys();
            const publicKey = await crypt.exportPublicKey(keys);
            const lines = await crypt.offerLines('11111111-2222-3333-4444-555555555555', 1795000000000, 'v=0\r\n');
            const signature = await crypt.sign(keys.privateKey, lines);
            // A signature the fixed key made of the same lines, in another program.
            const fixedSignature = '2wiT06nzIQdBaAR-vbS_1YHNntD1dplyl4TEwaD6RtUusFF5HU7yXqG55CDKU-Mi7K-_xSaq_H66ZEWkEPEtug';
            return {
                publicKey, signature, lines,
                extractable: keys.privateKey.extractable,
                verifies: await crypt.verify(publicKey, signature, lines),
                otherLines: await crypt.verify(publicKey, signature, [...lines.slice(0, 3), 'changed']),
                otherKey: await crypt.verify(fixedKey, signature, lines),
                fixedVerifies: await crypt.verify(fixedKey, fixedSignature, lines),
                malformed: await crypt.verify(fixedKey, 'not a signature', lines),
                fixedCode: await crypt.browserCode(fixedKey),
                answerLines: await crypt.answerLines('c0ffee', 'approval', 'v=0\r\n', undefined),
                isKey: [crypt.isPublicKey(fixedKey), crypt.isPublicKey(publicKey), crypt.isPublicKey(`${fixedKey}=`), crypt.isPublicKey(fixedKey.replace(/^B/, 'A')), crypt.isPublicKey('')],
            };
        }, { fixedKey: FIXED_PUBLIC_KEY });
        expect(result.publicKey).toMatch(/^[A-Za-z0-9_-]{87}$/);
        expect(result.signature).toMatch(/^[A-Za-z0-9_-]{86}$/);
        expect(result.extractable).toBe(false);
        expect(result.lines).toEqual([
            'taskproxy-remote-offer-v1', '11111111-2222-3333-4444-555555555555', '1795000000000',
            '4cf57627095fbc4886de378fcb3407917caca20bf078ca3f0fac3e5ca9b192d8',
        ]);
        // An answer with no SDP has an empty last line.
        expect(result.answerLines).toEqual([
            'taskproxy-remote-answer-v1', 'c0ffee', 'approval', '4cf57627095fbc4886de378fcb3407917caca20bf078ca3f0fac3e5ca9b192d8', '',
        ]);
        expect(result.verifies).toBe(true);
        expect(result.fixedVerifies).toBe(true);
        expect(result.otherLines).toBe(false);
        expect(result.otherKey).toBe(false);
        expect(result.malformed).toBe(false);
        expect(result.fixedCode).toBe(FIXED_CODE);
        expect(result.isKey).toEqual([true, true, false, false, false]);
    });

    test('this browser\'s key is made once, kept where it can be used but not read, and is the same after a reload', async ({ page, site }) => {
        await page.goto(`${site.origin}/__fixtures/blank.html`);
        const read = () => page.evaluate(async () => {
            const own = await (await import('/remote/store.js')).identity();
            const exported = await crypto.subtle.exportKey('jwk', own.privateKey).then(() => 'read', () => 'refused');
            return { publicKey: own.publicKey, type: own.privateKey.type, extractable: own.privateKey.extractable, exported };
        });
        const first = await read();
        expect(first.publicKey).toMatch(/^[A-Za-z0-9_-]{87}$/);
        expect(first).toMatchObject({ type: 'private', extractable: false, exported: 'refused' });
        await page.reload();
        expect((await read()).publicKey).toBe(first.publicKey);
    });

    test('a message is sent as frames of a flag byte and up to 16,383 bytes, the last flagged 1', async ({ page, site }) => {
        await page.goto(`${site.origin}/__fixtures/blank.html`);
        const shapes = await page.evaluate(async () => {
            const { frames } = await import('/remote/connection.js');
            return [0, 1, 16383, 16384, 40000].map(size => frames(new Uint8Array(size).fill(7)).map(frame => [frame[0], frame.length - 1]));
        });
        expect(shapes).toEqual([
            [[1, 0]],
            [[1, 1]],
            [[1, 16383]],
            [[0, 16383], [1, 1]],
            [[0, 16383], [0, 16383], [1, 7234]],
        ]);
    });
});

test.describe('connecting', () => {
    test('Connect in the Account panel opens /remote in the site, which shows the computer\'s screen, drawn by the site\'s own viewer', async ({ page, site, api, desktop }) => {
        await openList(page, site, api);
        await page.evaluate(() => { window.__sameDocument = true; });
        await computer(page).getByRole('button', { name: 'Connect' }).click();
        await screenShown(page);
        // The site moved to its /remote page, rather than loading a page of its own, and never asked to sign in.
        expect(await path(page)).toBe('/remote');
        expect(await page.evaluate(() => window.__sameDocument)).toBe(true);
        expect(api.calls.filter(call => call.path.startsWith('user/signin'))).toEqual([]);
        await expect(remote(page)).toContainText('Task Proxy on Test Desktop');
        // The viewer is the website's: nothing the frame runs comes from the computer.
        expect(site.requests).toContain('/remote/dist/index.html');
        await expect.poll(() => desktop.evaluate(() => window.desktop.log)).toEqual(expect.arrayContaining(['remote_screen_open', 'remote_screen_frame']));
        expect(await desktop.evaluate(() => window.desktop.log)).not.toContain('remote_app_file');
        expect(await page.evaluate(() => window.__taskProxyViewer.remote)).toEqual({ deviceName: 'Chrome on Linux', desktopName: 'Test Desktop' });
        // The viewer's connection: a command the computer refuses rejects with its reason, a message too long for
        // one frame arrives whole each way, and events reach its listeners.
        const connection = 'window.__taskProxyViewer.connection';
        expect(await page.evaluate(`${connection}.request('desktop_only_command').catch(error => \`\${error?.message || error}\`)`)).toBe('Only the desktop can do that.');
        expect(await page.evaluate(`${connection}.request('echo', { text: 'x'.repeat(40000) }).then(value => value.text.length)`)).toBe(40000);
        await page.evaluate(`window.__heard = []; ${connection}.listen('run-changed', payload => window.__heard.push(payload.name))`);
        await desktop.evaluate(() => window.desktop.emit('run-changed', { name: 'deploy.ps1' }));
        await expect.poll(() => page.evaluate(() => window.__heard)).toEqual(['deploy.ps1']);
    });

    test('the offer is the signed JSON the computer accepts, sent once, and the computer lets the browser in without anyone approving it', async ({ page, site, api, desktop }) => {
        await connectAndOpen(page, site, api);
        // The computer checked the version, the fields, the signature for its own id, and the time.
        const offers = await desktop.evaluate(() => window.desktop.offers);
        expect(offers.map(item => item.problem)).toEqual(['']);
        const offer = offers[0].offer;
        expect(Object.keys(offer).sort()).toEqual(['browserKey', 'browserName', 'sdp', 'sig', 'time', 'v']);
        expect(offer.v).toBe(1);
        expect(offer.browserName).toBe('Chrome on Linux');
        expect(offer.browserKey).toBe(await ownKey(page));
        expect(offer.browserKey).toMatch(/^[A-Za-z0-9_-]{87}$/);
        expect(offer.sig).toMatch(/^[A-Za-z0-9_-]{86}$/);
        // The computer lists the browser that connected, by the name it sent.
        expect(await desktop.evaluate(() => window.desktop.browsers.map(item => [item.key, item.name]))).toEqual([[offer.browserKey, 'Chrome on Linux']]);
        // One data channel, named taskproxy, with every address already in the SDP.
        expect(offer.sdp).toContain('m=application');
        expect(offer.sdp).toContain('a=candidate:');
        await expect.poll(() => desktop.evaluate(() => window.desktop.connections.map(connection => connection.data.label))).toEqual(['taskproxy']);
        const sent = api.callsTo('POST', 'remote/connect');
        expect(sent.map(call => Object.keys(call.body).sort())).toEqual([['desktopId', 'offer']]);
        expect(sent[0].body.desktopId).toBe(api.desktops[0].desktopId);
        expect(JSON.parse(sent[0].body.offer)).toEqual(offer);
        // The servers are read before the connection is made, and passed to it.
        expect(api.callsTo('GET', 'remote/servers')).toHaveLength(1);
        expect(await page.evaluate(() => window.peerSettings)).toEqual([{ iceServers: [{ urls: 'stun:api.myfi.ws:3478' }] }]);
    });

    test('a computer on an older Task Proxy, which keeps a new browser waiting for approval, fails with an alert saying to update it', async ({ page, site, api, desktop }) => {
        await desktop.evaluate(() => { window.desktop.answers = 'approval'; });
        await connectFromList(page, site, api);
        await failedWith(page, 'Couldn\'t connect to Test Desktop.', 'Update Task Proxy on that computer, then connect again.');
        // It asked once, and doesn't keep asking.
        expect(api.callsTo('POST', 'remote/connect')).toHaveLength(1);
        expect(await desktop.evaluate(() => window.desktop.connections.length)).toBe(0);
    });

    test('an answer signed with another key is treated as no answer, even when it says ok', async ({ page, site, api, desktop }) => {
        await desktop.evaluate(() => { window.desktop.signing = 'wrong'; });
        await connectFromList(page, site, api);
        await failedWith(page, 'Test Desktop didn\'t answer.', 'wasn\'t signed with the key this browser remembers');
        // The computer made its side ready, and nothing connected to it.
        expect(api.answersGiven).toBe(1);
        expect(await desktop.evaluate(() => window.desktop.connections.length)).toBe(0);
        // Signed properly, Connect connects.
        await desktop.evaluate(() => { window.desktop.signing = 'own'; });
        await computer(page).getByRole('button', { name: 'Connect' }).click();
        await screenShown(page);
    });

    test('an answer with no signature is treated as no answer', async ({ page, site, api, desktop }) => {
        await desktop.evaluate(() => { window.desktop.signing = 'none'; });
        await connectFromList(page, site, api);
        await failedWith(page, 'Test Desktop didn\'t answer.', 'wasn\'t signed with the key this browser remembers');
    });

    test('an unsigned answer asking for approval is no answer, rather than a reason to update the computer', async ({ page, site, api, desktop }) => {
        await desktop.evaluate(() => { window.desktop.signing = 'wrong'; window.desktop.answers = 'approval'; });
        await connectFromList(page, site, api);
        await failedWith(page, 'Test Desktop didn\'t answer.');
        await expect(failure(page)).not.toContainText('Update Task Proxy');
    });

    test('a computer whose listed key changed stops with a warning, and connects only once the new key is trusted', async ({ page, site, api, desktop }) => {
        await connectAndOpen(page, site, api);
        // Task Proxy's data was removed from the computer, so it has a new key, which the API now lists.
        api.desktops[0].publicKey = await desktop.evaluate(() => window.desktop.newKey());
        await disconnectToList(page);
        const asked = api.callsTo('POST', 'remote/connect').length;
        await computer(page).getByRole('button', { name: 'Connect' }).click();
        await expect(failure(page)).toContainText('Test Desktop\'s key has changed.');
        // Closing the warning trusts nothing: connecting again warns again, and no offer was sent.
        await failure(page).getByRole('button', { name: 'Close' }).click();
        await computer(page).getByRole('button', { name: 'Connect' }).click();
        await expect(failure(page)).toContainText('Test Desktop\'s key has changed.');
        expect(api.callsTo('POST', 'remote/connect')).toHaveLength(asked);
        await failure(page).getByRole('button', { name: 'Trust the New Key' }).click();
        await screenShown(page);
        // The new key is the remembered one from then on.
        await remote(page).getByRole('button', { name: 'Disconnect' }).click();
        await remote(page).getByRole('button', { name: 'Connect Again' }).click();
        await screenShown(page);
    });

    test('the remembered key is the one believed: a new key the API doesn\'t list yet is no answer', async ({ page, site, api, desktop }) => {
        await connectAndOpen(page, site, api);
        await desktop.evaluate(() => window.desktop.newKey());
        await disconnectToList(page);
        await computer(page).getByRole('button', { name: 'Connect' }).click();
        await expect(failure(page)).toContainText('Test Desktop didn\'t answer.');
        await expect(failure(page)).toContainText('wasn\'t signed with the key this browser remembers');
    });

    test('a browser the computer removed is told it was refused', async ({ page, site, api, desktop }) => {
        await connectAndOpen(page, site, api);
        const key = await ownKey(page);
        await desktop.evaluate(key => window.desktop.remove(key), key);
        await expect(remote(page).getByRole('heading', { name: 'Not Connected' })).toBeVisible();
        await remote(page).getByRole('button', { name: 'Your Computers' }).click();
        await computer(page).getByRole('button', { name: 'Connect' }).click();
        await expect(failure(page)).toContainText('Test Desktop refused this browser.');
        await expect(failure(page)).toContainText('removed in Task Proxy on that computer');
    });

    test('a computer that never answers says so', async ({ page, site, api, desktop: _desktop }) => {
        api.requestsEnd = true;
        await connectFromList(page, site, api);
        await failedWith(page, 'Test Desktop didn\'t answer.', 'Check that Task Proxy is open on it and signed in, then try again.');
    });

    test('a computer turned off since it was listed says so, with the API\'s reason, above the list', async ({ page, site, api, desktop: _desktop }) => {
        await openList(page, site, api);
        api.desktops = [];
        await computer(page).getByRole('button', { name: 'Connect' }).click();
        await expect.poll(() => path(page)).toBe('/');
        await expect(list(page).locator('.problem')).toHaveText('Couldn\'t connect to Test Desktop. This computer isn\'t on your account, or Remote Connections is off on it.');
        await expect(list(page).locator('.status')).toHaveText('None of your computers have Remote Connections on.');
    });

    test('when the computer answers but the two can\'t reach each other, it says so 30 seconds after asking', async ({ page, site, api, desktop }) => {
        await page.clock.install();
        await desktop.evaluate(() => { window.desktop.unreachable = true; });
        await connectFromList(page, site, api);
        // The browser has the computer's answer, and from here only waits for the channel to open.
        await expect.poll(() => api.answersGiven).toBe(1);
        await expect(remote(page).getByRole('heading', { name: 'Connecting to Test Desktop' })).toBeVisible();
        await page.clock.fastForward(30000);
        await failedWith(page, 'This browser and Test Desktop couldn\'t reach each other.', 'Update Task Proxy on that computer, so it can use the relay');
    });

    test('a computer on another version of the protocol says to update', async ({ page, site, api, desktop }) => {
        await desktop.evaluate(() => { window.desktop.version = 4; });
        await connectFromList(page, site, api);
        await failedWith(page, 'Couldn\'t connect to Test Desktop.', 'This page and Task Proxy on the computer are different versions. Update Task Proxy on the computer, or reload this page.');
    });
});

test.describe('connected', () => {
    test('reloading /remote connects again, and shows the screen again', async ({ page, site, api, desktop }) => {
        await connectAndOpen(page, site, api);
        await page.reload();
        await screenShown(page);
        expect(await opened(desktop)).toBe(2);
    });

    test('reloading the frame alone opens the screen again rather than the website', async ({ page, site, api, desktop }) => {
        await connectAndOpen(page, site, api);
        await remote(page).locator('iframe#app').evaluate(frame => frame.contentWindow.location.reload());
        await expect.poll(() => opened(desktop)).toBe(2);
        await screenShown(page);
        await expect(appFrame(page).locator('webui-app')).toHaveCount(0);
    });

    test('when the computer ends the connection, /remote says so and connects again', async ({ page, site, api, desktop }) => {
        await connectAndOpen(page, site, api);
        await desktop.evaluate(() => window.desktop.dropAll());
        await expect(remote(page).getByRole('heading', { name: 'Not Connected' })).toBeVisible();
        await expect(remote(page).locator('iframe#app')).toBeHidden();
        await expect(remote(page).locator('.ended')).toHaveText(/closed the connection|was lost/);
        await remote(page).getByRole('button', { name: 'Connect Again' }).click();
        await screenShown(page);
    });

    test('opened with no connection, /remote says Not Connected, and Disconnect ends one, as leaving the page does', async ({ page, site, api, desktop }) => {
        api.signedIn = true;
        await page.goto(`${site.origin}/remote/`);
        await expect(remote(page).getByRole('heading', { name: 'Not Connected' })).toBeVisible();
        await remote(page).getByRole('button', { name: 'Your Computers' }).click();
        await expect(computer(page)).toBeVisible();
        await computer(page).getByRole('button', { name: 'Connect' }).click();
        await screenShown(page);
        await disconnectToList(page);
        await expect.poll(() => desktop.evaluate(() => window.desktop.connections.length)).toBe(0);
        await computer(page).getByRole('button', { name: 'Connect' }).click();
        await screenShown(page);
        await page.evaluate(() => webui.navigateTo('/about'));
        await expect.poll(() => desktop.evaluate(() => window.desktop.connections.length)).toBe(0);
    });

    test('with the website\'s service worker, the screen still shows, and the one the app\'s frame used before is removed', async ({ page, site, api, desktop: _desktop }) => {
        // A visitor who has been to the site has its service worker, which controls every page under /, and one who
        // used Remote Connections before the viewer has the worker that served the app's files at /remote/app/.
        // The site's is registered from the address index.html gives: one from another address is replaced while the page
        // loads, which Chromium sometimes never finishes, leaving the frame's page waiting on it.
        await page.goto(`${site.origin}/__fixtures/blank.html`);
        await page.evaluate(async () => {
            await navigator.serviceWorker.register('/service-worker.min.js');
            await navigator.serviceWorker.register('/service-worker.js', { scope: '/remote/app/' });
            await navigator.serviceWorker.ready;
        });
        await connectAndOpen(page, site, api);
        const scopes = () => page.evaluate(async () => (await navigator.serviceWorker.getRegistrations()).map(registration => new URL(registration.scope).pathname));
        await expect.poll(scopes).toEqual(['/']);
    });
});
