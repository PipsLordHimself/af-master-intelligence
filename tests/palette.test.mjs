#!/usr/bin/env node
/** tests/palette.test.mjs — palette sample/fallback/regression tests

Verifies:
- --sample produces a labelled sample palette (never presented as user choice)
- the sample palette passes all WCAG AA contrast pairs
- no-args exits 1 (brand hex required)
- --sample plus a hex exits 2 (mutually exclusive)
- invalid hex exits 1

Runs with `node:test` (Node 18+ compatible).
*/

import assert from 'node:assert';
import { test } from 'node:test';
import fs from 'fs';
import path from 'path';
import os from 'os';
import { execFileSync } from 'child_process';

const REPO_ROOT = process.cwd();
const PALETTE = path.join(REPO_ROOT, 'scripts', 'palette.mjs');
const CONTRAST = path.join(REPO_ROOT, 'scripts', 'contrast.mjs');

if (!fs.existsSync(PALETTE)) {
  throw new Error(`Cannot find scripts/palette.mjs at ${PALETTE}`);
}

function runPalette(args, extraEnv = {}) {
  return execFileSync(process.execPath, [PALETTE, ...args], {
    env: { ...process.env, ...extraEnv },
    cwd: REPO_ROOT,
    encoding: 'utf8',
    maxBuffer: 10 * 1024 * 1024,
  });
}

function runPaletteThrowing(args, extraEnv = {}) {
  try {
    runPalette(args, extraEnv);
    return { code: 0, stdout: '', stderr: '' };
  } catch (err) {
    return {
      code: err.status == null ? 1 : err.status,
      stdout: err.stdout || '',
      stderr: err.stderr || '',
    };
  }
}

function runContrast(jsonPath) {
  return execFileSync(process.execPath, [CONTRAST, jsonPath], {
    cwd: REPO_ROOT,
    encoding: 'utf8',
    maxBuffer: 10 * 1024 * 1024,
  });
}

test('--sample produces a labelled sample palette JSON', () => {
  const out = runPalette(['--sample', '--json']);
  const parsed = JSON.parse(out);
  assert.strictEqual(parsed.sample, true);
  assert.ok(parsed.sampleLabel);
  assert.ok(parsed.sampleLabel.includes('SAMPLE PALETTE'));
  assert.ok(parsed.sampleLabel.includes('not a brand default'));
  assert.strictEqual(parsed.brandHex, '#4B635E');
});

test('--sample plus a user hex is rejected', () => {
  const res = runPaletteThrowing(['--sample', '#4B635E']);
  assert.strictEqual(res.code, 2);
});

test('no args exits 1 (brand hex required, no implicit default)', () => {
  const res = runPaletteThrowing([]);
  assert.strictEqual(res.code, 1);
  assert.ok(res.stderr.includes('brand hex is required'));
});

test('invalid hex exits 1', () => {
  const res = runPaletteThrowing(['not-a-hex']);
  assert.strictEqual(res.code, 1);
});

test('--sample CSS output is labelled', () => {
  const out = runPalette(['--sample']);
  assert.ok(out.includes('SAMPLE PALETTE'));
  assert.ok(out.includes('not a brand default'));
});

test('--sample palette passes all WCAG AA contrast pairs', () => {
  const jsonPath = path.join(os.tmpdir(), 'afmi-sample-palette.json');
  runPalette(['--sample', '--json', '--output', jsonPath]);
  const out = runContrast(jsonPath);
  assert.ok(out.includes('All contrast pairs pass WCAG AA'));
  assert.ok(!out.includes('CONTRAST CHECK FAILED'));
});

test('user-supplied hex palette passes all WCAG AA contrast pairs (regression)', () => {
  const jsonPath = path.join(os.tmpdir(), 'afmi-user-palette.json');
  runPalette(['#4B635E', '--json', '--output', jsonPath]);
  const out = runContrast(jsonPath);
  assert.ok(out.includes('All contrast pairs pass WCAG AA'));
});
