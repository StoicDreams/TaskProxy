import { existsSync, readFileSync, statSync } from 'node:fs';
import { dirname, extname, join, normalize, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

// Task Proxy's setup for screenshots/pages.shots.mjs. The Proxy Terminal page loads its overview and feature cards
// from www.stoicdreams.com, Proxy Terminal's home, which the test harness blocks. When the Stoic Dreams repo is checked
// out beside this one, those requests are answered from its webapp folder, so the picture shows the content instead
// of a failed load. Without it, or for a file it doesn't have, the request stays blocked as before.

const STOIC_DREAMS = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'StoicDreams', 'webapp');
const ROOTS = [STOIC_DREAMS, join(STOIC_DREAMS, 'root_files')];

const MIME = {
    '.md': 'text/markdown', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp',
};

function siteFile(pathname) {
    for (const root of ROOTS) {
        const file = normalize(join(root, decodeURIComponent(pathname)));
        if (file.startsWith(root + sep) && existsSync(file) && statSync(file).isFile()) return file;
    }
    return null;
}

export async function setup(page) {
    if (!existsSync(STOIC_DREAMS)) return;
    await page.route(url => url.hostname === 'www.stoicdreams.com', route => {
        const file = siteFile(new URL(route.request().url()).pathname);
        if (!file) return route.fallback();
        return route.fulfill({
            headers: { 'access-control-allow-origin': '*' },
            contentType: MIME[extname(file).toLowerCase()] || 'application/octet-stream',
            body: readFileSync(file),
        });
    });
}
