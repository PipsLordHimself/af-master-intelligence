#!/usr/bin/env node
/** tests/install.test.mjs — installer mode / fallback / interrupted-swap tests

Uses an isolated HOME so the real user HOME is never mutated. Runs with `node:test`
(Node 18+ compatible).
*/

import assert from 'node:assert';
import { test } from 'node:test';
import fs from 'fs';
import path from 'path';
import os from 'os';
import { fileURLToPath } from 'url';
import { execFileSync } from 'child_process';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, '..');
const INSTALL = path.join(REPO_ROOT, 'install.mjs');
const VERIFY = path.join(REPO_ROOT, 'scripts', 'verify-install.mjs');
const VERSION = fs.readFileSync(path.join(REPO_ROOT, 'VERSION'), 'utf8').trim();
const SLUG = 'af-master-intelligence';

function makeIsolatedHome() {
  const home = fs.mkdtempSync(path.join(os.tmpdir(), 'afmi-home-'));
  fs.mkdirSync(path.join(home, '.config', 'opencode', 'skills'), { recursive: true });
  fs.mkdirSync(path.join(home, '.codex', 'skills'), { recursive: true });
  fs.mkdirSync(path.join(home, '.claude', 'skills'), { recursive: true });
  fs.mkdirSync(path.join(home, '.cursor', 'skills'), { recursive: true });
  return home;
}

function envWithHome(home, extra = {}) {
  return { ...process.env, HOME: home, ...extra };
}

function runInstall(home, args, extraEnv = {}) {
  return execFileSync(process.execPath, [INSTALL, '--no-hooks', ...args], {
    env: envWithHome(home, extraEnv),
    cwd: REPO_ROOT,
    encoding: 'utf8',
    maxBuffer: 10 * 1024 * 1024,
  });
}

function runVerify(home, args = []) {
  return execFileSync(process.execPath, [VERIFY, ...args], {
    env: envWithHome(home),
    cwd: REPO_ROOT,
    encoding: 'utf8',
    maxBuffer: 10 * 1024 * 1024,
  });
}

function targetPath(home, name = SLUG) {
  return path.join(home, '.config', 'opencode', 'skills', name);
}

function readTargetVersion(home) {
  const plugin = path.join(targetPath(home), 'plugin.json');
  return JSON.parse(fs.readFileSync(plugin, 'utf8')).version;
}

test('default auto install into isolated HOME succeeds and verifies', () => {
  const home = makeIsolatedHome();
  const out = runInstall(home, []);
  assert.ok(out.includes(`v${VERSION}`));
  assert.strictEqual(readTargetVersion(home), VERSION);
  const verify = runVerify(home, ['--skip-registry']);
  assert.ok(verify.includes('ALL CHECKS PASSED'));
});

test('--copy mode installs and verifies', () => {
  const home = makeIsolatedHome();
  const out = runInstall(home, ['--copy']);
  assert.ok(out.includes('(copy)'));
  assert.strictEqual(readTargetVersion(home), VERSION);
  const verify = runVerify(home, ['--skip-registry']);
  assert.ok(verify.includes('ALL CHECKS PASSED'));
});

test('--symlink mode installs and verifies', () => {
  const home = makeIsolatedHome();
  const out = runInstall(home, ['--symlink']);
  assert.ok(out.includes('(symlink)'));
  assert.strictEqual(readTargetVersion(home), VERSION);
  const verify = runVerify(home, ['--skip-registry']);
  assert.ok(verify.includes('ALL CHECKS PASSED'));
});

test('AFMI_TEST_FAIL_SYMLINK forces copy fallback in auto mode', () => {
  const home = makeIsolatedHome();
  const out = runInstall(home, [], { AFMI_TEST_FAIL_SYMLINK: '1' });
  assert.ok(out.includes('(copy)'));
  assert.strictEqual(readTargetVersion(home), VERSION);
});

test('re-install is idempotent and keeps version', () => {
  const home = makeIsolatedHome();
  runInstall(home, []);
  const out = runInstall(home, []);
  assert.ok(out.includes(`v${VERSION}`));
  assert.strictEqual(readTargetVersion(home), VERSION);
});

test('interrupted install leaves previous install intact or cleanly restored', () => {
  const home = makeIsolatedHome();
  // First, a good install.
  runInstall(home, []);
  assert.strictEqual(readTargetVersion(home), VERSION);
  const target = targetPath(home);
  const backup = path.join(path.dirname(target), '.afmi-backup-' + SLUG);
  const paused = path.join(home, '.afmi-test-paused');

  // Simulate an interrupted install right after the backup was made: move the
  // live target aside into the backup name and leave the recovery marker.
  fs.renameSync(target, backup);
  fs.writeFileSync(paused, JSON.stringify({ pid: 0, root: home }));

  // Re-running the installer must recover the previous install (or install
  // fresh) and complete successfully, leaving no stray backup/marker behind.
  const out = runInstall(home, []);
  assert.ok(out.includes(`v${VERSION}`));
  assert.strictEqual(readTargetVersion(home), VERSION);
  const verify = runVerify(home, ['--skip-registry']);
  assert.ok(verify.includes('ALL CHECKS PASSED'));
  assert.ok(!fs.existsSync(paused));
  assert.ok(fs.existsSync(target));
});

test('verify-install exits 1 on a broken install (negative)', () => {
  const home = makeIsolatedHome();
  runInstall(home, []);
  // Break the installed copy by removing plugin.json.
  fs.rmSync(path.join(targetPath(home), 'plugin.json'), { force: true });
  assert.throws(() => runVerify(home, ['--skip-registry']), /exit code 1/);
});
