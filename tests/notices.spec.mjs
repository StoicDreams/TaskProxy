import { test, expect } from '@playwright/test';
import { spawnSync } from 'node:child_process';
import { cpSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

// PowerShell/Notices.ps1, which writes the third-party notices the remote viewer is served with. It runs in a
// temporary project of crates on disk, never in this repo, and needs PowerShell 7 (pwsh) and cargo.
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join('webapp', 'root_files', 'remote', 'THIRD-PARTY-NOTICES.txt');
const temps = [];
test.afterAll(() => temps.forEach(dir => { rmSync(dir, { recursive: true, force: true }); }));

function write(dir, path, text) {
    mkdirSync(dirname(join(dir, path)), { recursive: true });
    writeFileSync(join(dir, path), text);
}

function run(dir, command, args) {
    // Cargo's own settings only, so nothing from the run that started this reaches it
    const env = Object.fromEntries(Object.entries(process.env).filter(([name]) => !/^(CI|GITHUB_ACTIONS|PW_)/.test(name)));
    const result = spawnSync(command, args, { cwd: dir, encoding: 'utf8', env, timeout: 180000 });
    if (result.error) throw new Error(`Could not run ${command}, which this test needs: ${result.error.message}`);
    return { code: result.status, output: result.stdout + result.stderr };
}

const notices = (dir, args = []) => run(dir, 'pwsh', ['-NoProfile', '-NonInteractive', '-File', join(dir, 'PowerShell', 'Notices.ps1'), ...args]);

const crate = (name, licence, deps = '', version = '2.3.4') => `[package]\nname = "${name}"\nversion = "${version}"\nedition = "2021"\nlicense = "${licence}"\nauthors = ["${name} author"]\n\n${deps}`;

// The viewer (taskproxy-remote-view, a workspace of its own) uses a, which ships its licence, b, which ships none, and
// g, from crates.io, patched to a local copy by its own .cargo/config.toml, as the FabricUI checkout is; c is only for
// its tests, and d only builds a.
function project() {
    const dir = realpathSync(mkdtempSync(join(tmpdir(), 'notices-')));
    temps.push(dir);
    mkdirSync(join(dir, 'PowerShell'), { recursive: true });
    cpSync(join(root, 'PowerShell', 'Notices.ps1'), join(dir, 'PowerShell', 'Notices.ps1'));
    cpSync(join(root, 'tools', 'notices'), join(dir, 'tools', 'notices'), { recursive: true });
    write(dir, 'Docs/LICENSE-MIT', 'MIT License\n\nCopyright (c) Stoic Dreams\n');
    write(dir, 'Docs/LICENSE-APACHE', readFileSync(join(root, 'Docs', 'LICENSE-APACHE'), 'utf8'));
    write(dir, 'remote-view/Cargo.toml', crate('taskproxy-remote-view', 'MIT OR Apache-2.0', '[workspace]\n\n[dependencies]\na = { path = "../deps/a" }\nb = { path = "../deps/b" }\ng = "1.0"\n\n[dev-dependencies]\nc = { path = "../deps/c" }\n'));
    write(dir, 'remote-view/.cargo/config.toml', '[patch.crates-io]\ng = { path = "../deps/g" }\n');
    write(dir, 'deps/a/Cargo.toml', crate('a', 'MIT', '[build-dependencies]\nd = { path = "../d" }\n'));
    write(dir, 'deps/a/LICENSE-MIT', 'Copyright (c) the a authors\r\nPermission is granted.   \r\n');
    write(dir, 'deps/b/Cargo.toml', crate('b', 'CC0-1.0'));
    write(dir, 'deps/g/Cargo.toml', crate('g', 'MIT', '', '1.0.0'));
    for (const name of ['c', 'd', 'g']) write(dir, `deps/${name}/LICENSE`, `${name} licence text\n`);
    write(dir, 'deps/c/Cargo.toml', crate('c', 'MIT'));
    write(dir, 'deps/d/Cargo.toml', crate('d', 'MIT'));
    for (const path of ['remote-view', ...['a', 'b', 'c', 'd', 'g'].map(name => `deps/${name}`)]) write(dir, `${path}/src/lib.rs`, '');
    const lock = run(join(dir, 'remote-view'), 'cargo', ['generate-lockfile', '--offline']);
    expect(lock.code, lock.output).toBe(0);
    return dir;
}

test('lists the crates the remote viewer runs with and their licence texts, each text once, beside the viewer', () => {
    const dir = project();
    const result = notices(dir);
    expect(result.code, result.output).toBe(0);
    const text = readFileSync(join(dir, OUT), 'utf8');
    expect(text).toMatch(/^THIRD-PARTY NOTICES FOR TASK PROXY'S REMOTE VIEWER\n/);
    // a with its own file, line endings and trailing spaces made plain; b with the standard CC0 text
    expect(text).toMatch(/\na\n {2}Licence: MIT\n {2}By: a author\n {2}Texts: \[(\d+)\] LICENSE-MIT\n/);
    expect(text).toContain('Copyright (c) the a authors\nPermission is granted.\n');
    expect(text).toMatch(/\nb\n {2}Licence: CC0-1.0\n {2}By: b author\n {2}Texts: \[\d+\] the standard CC0-1.0 text\n/);
    expect(text).toContain('CC0 1.0 Universal');
    // The crate its local patch gives
    expect(text).toContain('g licence text');
    // Not the viewer's own crate, nor what only tests it or builds a crate
    expect(text).not.toMatch(/\n(taskproxy-remote-view|c|d)\n {2}Licence/);
    expect(text).not.toContain('c licence text');
    expect(text).not.toContain('d licence text');
    // The viewer's own licence, the Apache text written once
    expect(text.split('TERMS AND CONDITIONS FOR USE, REPRODUCTION, AND DISTRIBUTION').length).toBe(2);
    expect(text).not.toContain('2.3.4');
});

test('-Check passes on the file it writes, and fails on one that differs, writing nothing', () => {
    const dir = project();
    expect(notices(dir).code).toBe(0);
    const check = notices(dir, ['-Check']);
    expect(check.code, check.output).toBe(0);
    const path = join(dir, OUT);
    writeFileSync(path, readFileSync(path, 'utf8').replace('Licence: CC0-1.0', 'Licence: MIT'));
    const stale = notices(dir, ['-Check']);
    expect(stale.code).not.toBe(0);
    expect(stale.output).toContain("isn't what PowerShell/Notices.ps1 writes");
    expect(readFileSync(path, 'utf8')).toContain('\nb\n  Licence: MIT\n');
});
