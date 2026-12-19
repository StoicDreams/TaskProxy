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

// Sample requests for the Feature Requests page, which reads its board from api.myfi.ws.
const REQUESTS = [
    ['Dark mode for team pages', 'planned', 24, 3, 'Pages are bright at night. A dark theme for page content would match the app.'],
    ['Export tasks to CSV', 'open', 11, 1, 'For weekly reports, a CSV of tasks with their status and owner.'],
    ['Run a script on a schedule', 'in_progress', 9, 2, 'Start a favorite script every morning without opening Task Proxy.'],
    ['Search inside terminal output', 'open', 5, 0, 'Find a line in a long build log without scrolling.'],
].map(([title, status, votes, comments, body], index) => ({
    number: index + 1, title, status, votes, comments, mine: false, voted: false, linksApproved: true, hidden: false,
    edited: false, created: `2026-12-${String(10 + index).padStart(2, '0')}T12:00:00Z`, body, excerpt: body,
}));

async function sampleBoard(page) {
    await page.route('https://api.myfi.ws/featurerequests/**', route => {
        const request = route.request();
        const headers = { 'access-control-allow-origin': request.headers().origin || '*', 'access-control-allow-credentials': 'true' };
        if (request.method() === 'OPTIONS') return route.fulfill({ status: 204, headers: { ...headers, 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' } });
        const name = new URL(request.url()).pathname.replace('/featurerequests/', '');
        const answer = name === 'board'
            ? { name: 'Feature Requests', description: 'Suggest features and improvements for Task Proxy, its plugins, and this site, and vote for the ideas you want most.', open: true, signedIn: false, banned: false }
            : { page: 1, pageCount: 1, perPage: 20, total: REQUESTS.length, items: REQUESTS };
        return route.fulfill({ headers, contentType: 'application/json', body: JSON.stringify(answer) });
    });
}

export async function setup(page, route) {
    if (route === '/feature-requests') await sampleBoard(page);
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
