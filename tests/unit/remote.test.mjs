import { fileURLToPath } from 'node:url';
import { test, expect, openPage, signIn, expectSignedIn } from './support/site.mjs';

// Remote Connections in the site: the Account panel's Connect to Your Computers list (app-remote-computers, in
// index.html's webui-myfi-info) and the /remote page (app-remote, in d/remote.md). Both use the site's one connection,
// played here by a stand-in with its shape (tests/fixtures/remote/session-stand-in.js), since jsdom can't run its
// modules or WebRTC. The real one is tested in remote-session.test.mjs, and connecting to a computer for real in
// tests/browser/remote.spec.mjs.
const STAND_IN = fileURLToPath(new URL('../fixtures/remote/session-stand-in.js', import.meta.url));

const laptop = { desktopId: 'd-1', name: 'Laptop', publicKey: `B${'a'.repeat(86)}`, active: true, lastSeen: 1795000000000 };
const tower = { desktopId: 'd-2', name: 'Tower', publicKey: `B${'b'.repeat(86)}`, active: false, lastSeen: 1795000000000 };

/** Answers GET remote/desktops with `desktops`, or with `status` and its text. Returns the calls it answered. */
async function listComputers(page, desktops, { status = 200, text = '' } = {}) {
    const calls = [];
    await page.route('https://api.myfi.ws/remote/desktops', route => {
        calls.push(route.request().method());
        return route.fulfill({
            status,
            headers: { 'access-control-allow-origin': '*', 'access-control-allow-credentials': 'true' },
            ...(status === 200 ? { json: { desktops } } : { body: text }),
        });
    });
    return calls;
}

/** Opens `route` signed in, with the stand-in connection. */
async function openSignedIn(page, route = '/', desktops = [laptop], { resumes = null } = {}) {
    await page.addInitScript({ path: STAND_IN });
    if (resumes) await page.addInitScript(desktop => { window.remoteStandIn.resumes = desktop; }, resumes);
    await signIn(page, 1);
    const calls = await listComputers(page, desktops);
    await openPage(page, route);
    await expectSignedIn(page, 1);
    return calls;
}

const panel = page => page.locator('webui-drawer.shared');
const list = page => panel(page).locator('app-remote-computers');
const row = (page, name) => list(page).locator('tr', { hasText: name });
const remote = page => page.locator('app-remote');
const standIn = page => page.evaluate(() => ({ status: remoteStandIn.status, calls: remoteStandIn.calls, from: remoteStandIn.from }));

async function openPanel(page) {
    await page.locator('header webui-myfi-info').click();
    await expect(panel(page)).toHaveClass(/\bopen\b/);
    await expect(list(page)).toBeVisible();
}

/** Opens the Account panel on `route` and clicks Connect on Laptop. */
async function connectLaptop(page, route = '/about') {
    await openSignedIn(page, route, [laptop, tower]);
    await page.evaluate(() => { window.__sameDocument = true; });
    await openPanel(page);
    await row(page, 'Laptop').getByRole('button', { name: 'Connect' }).click();
    await expect.poll(() => page.evaluate(() => location.pathname)).toBe('/remote');
}

test.describe('the Account panel\'s list of computers', () => {
    test('lists the account\'s computers with which are active, each with Connect', async ({ page }) => {
        const calls = await openSignedIn(page, '/', [laptop, tower]);
        await openPanel(page);
        await expect(list(page).locator('.name')).toHaveText(['Laptop', 'Tower']);
        await expect(row(page, 'Laptop').locator('.state')).toHaveText('Active');
        await expect(row(page, 'Tower').locator('.state')).toHaveText(/^Not active · last seen .*20\d\d/);
        await expect(list(page).getByRole('button', { name: 'Connect' })).toHaveCount(2);
        expect(calls).toEqual(['GET']);
        // Nothing asks to sign in again, and nothing waits for anyone to approve this browser.
        await expect(panel(page)).not.toContainText(/approv|code/i);
    });

    test('with no computers, says none have Remote Connections on', async ({ page }) => {
        await openSignedIn(page, '/', []);
        await openPanel(page);
        await expect(list(page).locator('.status')).toHaveText('None of your computers have Remote Connections on.');
        await expect(list(page).getByRole('button', { name: 'Connect' })).toHaveCount(0);
    });

    test('a computer\'s name is shown as text, never as markup', async ({ page }) => {
        await openSignedIn(page, '/', [{ ...laptop, name: '<img src=x onerror="window.injected=1">' }]);
        await openPanel(page);
        await expect(list(page).locator('.name')).toHaveText('<img src=x onerror="window.injected=1">');
        expect(await page.evaluate(() => window.injected)).toBeUndefined();
    });

    test('a list that can\'t be read says why, and Try Again reads it again', async ({ page }) => {
        await page.addInitScript({ path: STAND_IN });
        await signIn(page, 1);
        await listComputers(page, [], { status: 500, text: 'The database is resting.' });
        await openPage(page, '/');
        await expectSignedIn(page, 1);
        await openPanel(page);
        await expect(list(page).locator('.problem')).toHaveText('Your computers couldn\'t be listed. The database is resting.');
        await listComputers(page, [laptop]);
        await list(page).getByRole('button', { name: 'Try Again' }).click();
        await expect(list(page).locator('.name')).toHaveText(['Laptop']);
    });
});

test.describe('connecting', () => {
    test('Connect starts connecting and opens /remote as one of the site\'s pages', async ({ page }) => {
        await connectLaptop(page);
        // The same document: the site moved to its /remote page rather than loading another.
        expect(await page.evaluate(() => window.__sameDocument)).toBe(true);
        expect(await standIn(page)).toMatchObject({ status: 'connecting', calls: [['connect', 'd-1', false]], from: '/about' });
        await expect(page.locator('header h1')).toHaveText('Remote Connections');
        await expect(panel(page)).not.toHaveClass(/open/);
    });

    test('a connection that takes more than a moment says Connecting, and Cancel stops it', async ({ page }) => {
        await connectLaptop(page);
        await expect(remote(page).getByRole('heading', { name: 'Connecting to Laptop' })).toBeVisible();
        await remote(page).getByRole('button', { name: 'Cancel' }).click();
        expect((await standIn(page)).calls).toContainEqual(['cancel']);
        await expect(remote(page).getByRole('heading', { name: 'Not Connected' })).toBeVisible();
    });

    test('a quick connection goes straight to the screen without saying Connecting, and a slow one says it', async ({ page }) => {
        await openSignedIn(page, '/remote', [laptop]);
        await expect(remote(page).getByRole('heading', { name: 'Not Connected' })).toBeVisible();
        await page.clock.install();
        await page.clock.pauseAt(Date.now() + 1000);
        const connecting = remote(page).getByRole('heading', { name: 'Connecting to Laptop' });
        // Connected within a moment: Connecting never shows.
        await page.evaluate(() => remoteStandIn.connect({ desktopId: 'd-1', name: 'Laptop' }));
        await page.clock.runFor(299);
        await expect(connecting).toBeHidden();
        await expect(remote(page).getByRole('heading', { name: 'Not Connected' })).toBeHidden();
        await page.evaluate(() => remoteStandIn.succeed());
        await page.clock.runFor(1000);
        await expect(connecting).toBeHidden();
        await expect(remote(page).locator('iframe#app')).toBeVisible();
        await expect(remote(page).getByText('Task Proxy on Laptop')).toBeVisible();
        expect((await standIn(page)).calls).toContainEqual(['show', 'Laptop']);
        // Still connecting after it: Connecting shows.
        await page.evaluate(() => remoteStandIn.connect({ desktopId: 'd-2', name: 'Tower' }));
        await page.clock.runFor(300);
        await expect(remote(page).getByRole('heading', { name: 'Connecting to Tower' })).toBeVisible();
        await expect(remote(page).locator('iframe#app')).toBeHidden();
    });

    test('a failed connection goes back to the list, where an alert by that computer says why', async ({ page }) => {
        await connectLaptop(page);
        await page.evaluate(() => remoteStandIn.fail({
            kind: 'approval',
            message: 'Couldn\'t connect to Laptop.',
            detail: 'Task Proxy on that computer is an older version. Update Task Proxy on that computer, then connect again.',
        }));
        await expect.poll(() => page.evaluate(() => location.pathname)).toBe('/about');
        await expect(list(page)).toBeVisible();
        const failure = list(page).locator('tr.failure');
        await expect(failure).toHaveCount(1);
        await expect(failure.getByRole('alert')).toHaveText(/^Couldn't connect to Laptop\. .*Update Task Proxy on that computer/);
        // The alert is under Laptop's row, the one clicked.
        expect(await list(page).locator('tbody tr').evaluateAll(rows => rows.map(item => item.className || item.dataset.desktopId))).toEqual(['d-1', 'failure', 'd-2']);
        // Closing it takes it away.
        await failure.getByRole('button', { name: 'Close' }).click();
        await expect(list(page).locator('tr.failure')).toHaveCount(0);
    });

    test('a computer whose key changed is said so by its row, which connects only once the new key is trusted', async ({ page }) => {
        await connectLaptop(page);
        await page.evaluate(() => remoteStandIn.fail({ kind: 'key-changed', message: 'Laptop\'s key has changed.', detail: 'Don\'t trust the new key unless you know why.' }));
        await expect(list(page).locator('tr.failure')).toContainText('Laptop\'s key has changed.');
        // Back on the page it came from, once /remote has gone: leaving it then never ends the new try (it ended it
        // when /about loaded after the failure showed, 2026-12-18)
        await expect.poll(() => page.evaluate(() => location.pathname)).toBe('/about');
        await expect(page.locator('app-remote')).toHaveCount(0);
        await list(page).getByRole('button', { name: 'Trust the New Key' }).click();
        await expect.poll(() => page.evaluate(() => location.pathname)).toBe('/remote');
        expect((await standIn(page)).calls).toEqual([['connect', 'd-1', false], ['connect', 'd-1', true]]);
    });

    test('a failure while the Account panel is open on /remote shows in that list', async ({ page }) => {
        await connectLaptop(page);
        await openPanel(page);
        await page.evaluate(() => remoteStandIn.fail({ kind: 'no-answer', message: 'Laptop didn\'t answer.', detail: 'Check that Task Proxy is open on it.' }));
        await expect(list(page).locator('tr.failure')).toContainText('Laptop didn\'t answer.');
        expect(await page.evaluate(() => location.pathname)).toBe('/remote');
    });
});

test.describe('the /remote page', () => {
    test('with no connection, says Not Connected and opens the list of computers, never asking to sign in again', async ({ page }) => {
        await openSignedIn(page, '/remote', [laptop]);
        await expect(remote(page).getByRole('heading', { name: 'Not Connected' })).toBeVisible();
        await expect(remote(page)).toContainText('Choose one of your computers in the Account panel');
        await expect(remote(page).getByRole('button', { name: 'Connect Again' })).toBeHidden();
        expect(await page.locator('main').evaluate(main => [...main.querySelectorAll('a')].filter(link => /signin/i.test(link.href)).length)).toBe(0);
        await remote(page).getByRole('button', { name: 'Your Computers' }).click();
        await expect(list(page).locator('.name')).toHaveText(['Laptop']);
    });

    test('signed out, the page says to sign in with the site\'s own Sign In', async ({ page }) => {
        await page.addInitScript({ path: STAND_IN });
        await openPage(page, '/remote');
        await expect(remote(page).getByRole('heading', { name: 'Not Connected' })).toBeVisible();
        await expect(remote(page)).toContainText('Sign in with the Stoic Dreams account Task Proxy is signed in to on your computer');
        await expect(remote(page).getByRole('button', { name: 'Sign In' })).toBeVisible();
    });

    test('reloaded after connecting, it connects again to that computer', async ({ page }) => {
        await openSignedIn(page, '/remote', [laptop], { resumes: { desktopId: 'd-1', name: 'Laptop' } });
        await expect.poll(() => standIn(page)).toMatchObject({ status: 'connecting', calls: [['resume'], ['connect', 'd-1', false]] });
        await page.evaluate(() => remoteStandIn.succeed());
        await expect(remote(page).locator('iframe#app')).toBeVisible();
    });

    test('when the computer ends the connection, the page says why, and Connect Again connects to it again', async ({ page }) => {
        await connectLaptop(page);
        await page.evaluate(() => remoteStandIn.succeed());
        await expect(remote(page).locator('iframe#app')).toBeVisible();
        await page.evaluate(() => remoteStandIn.drop('The computer closed the connection.'));
        await expect(remote(page).getByRole('heading', { name: 'Not Connected' })).toBeVisible();
        await expect(remote(page).locator('iframe#app')).toBeHidden();
        await expect(remote(page).locator('.ended')).toHaveText('The computer closed the connection.');
        await remote(page).getByRole('button', { name: 'Connect Again' }).click();
        expect((await standIn(page)).calls.filter(call => call[0] === 'connect')).toHaveLength(2);
    });

    test('Disconnect ends the connection, and leaving the page ends it too', async ({ page }) => {
        await connectLaptop(page);
        await page.evaluate(() => remoteStandIn.succeed());
        await remote(page).getByRole('button', { name: 'Disconnect' }).click();
        await expect(remote(page).getByRole('heading', { name: 'Not Connected' })).toBeVisible();
        await expect(remote(page).locator('.ended')).toHaveText('Disconnected.');
        await remote(page).getByRole('button', { name: 'Connect Again' }).click();
        await page.evaluate(() => remoteStandIn.succeed());
        await page.evaluate(() => webui.navigateTo('/about'));
        await expect.poll(() => page.evaluate(() => remoteStandIn.status)).toBe('idle');
        expect((await standIn(page)).calls.filter(call => call[0] === 'disconnect')).toHaveLength(2);
    });
});
