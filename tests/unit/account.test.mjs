import { test, expect, openPage } from './support/site.mjs';

// The header's Account panel (webui-myfi-info in index.html), which is how a signed-in user reaches Remote Connections.
test('signed in, the Account panel has a Connect to Your Computers section with the list of computers, not a link away', async ({ page }) => {
    await openPage(page, '/');
    await page.evaluate(() => webui.setData('session-user-role', 1));
    await page.locator('header webui-myfi-info').click();
    const drawer = page.locator('webui-drawer.shared');
    await expect(drawer.getByText('Connect to Your Computers', { exact: true })).toBeVisible();
    // The list itself (app-remote-computers, tested in remote.test.mjs), in the panel.
    await expect(drawer.locator('app-remote-computers')).toHaveCount(1);
    // Nothing in it leaves the site for a page of its own.
    await expect(drawer.locator('[href="/remote/"], [target="_top"]')).toHaveCount(0);
    await expect(drawer).not.toContainText('Example Account Panel');
});
