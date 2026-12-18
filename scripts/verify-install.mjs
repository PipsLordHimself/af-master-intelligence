#!/usr/bin/env node
/** verify-install.mjs -- confirms af-master-intelligence skill is installed and discoverable */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, '..');

const TARGETS = [
  { name: 'Codex', path: path.join(process.env.HOME || process.env.USERPROFILE, '.codex', 'skills', 'af-master-intelligence') },
  { name: 'OpenCode', path: path.join(process.env.HOME || process.env.USERPROFILE, '.opencode', 'skills', 'af-master-intelligence') },
  { name: 'Claude Code', path: path.join(process.env.HOME || process.env.USERPROFILE, '.claude', 'skills', 'af-master-intelligence') },
  { name: 'Cursor', path: path.join(process.env.HOME || process.env.USERPROFILE, '.cursor', 'skills', 'af-master-intelligence') },
];

const REQUIRED_FILES = [
  'SKILL.md',
  'plugin.json',
  'references/integrations/ecc/skills/tdd-workflow/SKILL.md',
  'references/integrations/ecc/skills/security-review/SKILL.md',
  'references/integrations/humanizer/SKILL.md',
  'skills/af-core/SKILL.md',
  'skills/af-sentinel/SKILL.md',
  'skills/af-red-team/SKILL.md',
  'skills/af-blue-team/SKILL.md',
  'skills/af-recovery/SKILL.md',
  'skills/af-secure-engineering/SKILL.md',
  'skills/af-human-engineering/SKILL.md',
  'skills/af-research/SKILL.md',
  'skills/af-naturalvoice/SKILL.md',
  'skills/af-assurance/SKILL.md',
  'skills/af-frontend-design/SKILL.md',
  'skills/af-design-taste/SKILL.md',
  'skills/af-ux-pro-max/SKILL.md',
  'skills/af-canvas-design/SKILL.md',
  'skills/af-web-design-guidelines/SKILL.md',
  'skills/af-humanizer/SKILL.md',
];

function checkTarget(target) {
  const results = {
    name: target.name,
    path: target.path,
    exists: fs.existsSync(target.path),
    version: null,
    missingFiles: [],
  };

  if (!results.exists) {
    return results;
  }

  // Check version
  const pluginPath = path.join(target.path, 'plugin.json');
  if (fs.existsSync(pluginPath)) {
    try {
      const plugin = JSON.parse(fs.readFileSync(pluginPath, 'utf-8'));
      results.version = plugin.version || 'unknown';
    } catch {
      results.version = 'parse-error';
    }
  }

  // Check required files
  for (const file of REQUIRED_FILES) {
    const fullPath = path.join(target.path, file);
    if (!fs.existsSync(fullPath)) {
      results.missingFiles.push(file);
    }
  }

  return results;
}

function main() {
  console.log('🔍 Verifying AF Master Intelligence installation...\n');

  const results = TARGETS.map(checkTarget);
  let allOk = true;

  for (const r of results) {
    if (!r.exists) {
      console.log(`❌ ${r.name}: NOT INSTALLED at ${r.path}`);
      allOk = false;
      continue;
    }

    console.log(`✅ ${r.name}: INSTALLED at ${r.path}`);
    console.log(`   Version: ${r.version || 'unknown'}`);

    if (r.missingFiles.length > 0) {
      console.log(`   ⚠️  Missing files (${r.missingFiles.length}):`);
      for (const f of r.missingFiles.slice(0, 5)) {
        console.log(`      - ${f}`);
      }
      if (r.missingFiles.length > 5) {
        console.log(`      ... and ${r.missingFiles.length - 5} more`);
      }
      allOk = false;
    } else {
      console.log(`   ✅ All required files present`);
    }
    console.log();
  }

  // Check global skills registry
  console.log('🔍 Checking global skills registry (npx skills list -g)...');
  try {
    const { execSync } = require('child_process');
    const output = execSync('npx skills list -g 2>&1', { encoding: 'utf-8', timeout: 30000 });
    const hasAfMi = output.includes('AF Master Intelligence');
    if (hasAfMi) {
      console.log('✅ AF Master Intelligence found in global skills registry');
    } else {
      console.log('⚠️  AF Master Intelligence NOT found in global skills registry');
      console.log('   Run: npx skills add PipsLordHimself/af-master-intelligence --global --agent "*"');
      allOk = false;
    }
  } catch (e) {
    console.log('⚠️  Could not check global skills registry:', e.message);
  }

  console.log('\n' + '='.repeat(50));
  if (allOk) {
    console.log('✅ ALL CHECKS PASSED — AF Master Intelligence is fully installed');
    process.exit(0);
  } else {
    console.log('❌ SOME CHECKS FAILED — See details above');
    process.exit(1);
  }
}

main();