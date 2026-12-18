#!/usr/bin/env node
/** verify-install.mjs -- confirms af-master-intelligence skill is installed and discoverable */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { execSync } from 'child_process';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, '..');
const EXPECTED_VERSION = fs.readFileSync(path.join(REPO_ROOT, 'VERSION'), 'utf-8').trim();

const args = process.argv.slice(2);
const projectIndex = args.indexOf('--project');
const isProject = projectIndex !== -1;
const nextArg = isProject ? args[projectIndex + 1] : undefined;
const projectDir = isProject
  ? path.resolve(nextArg && !nextArg.startsWith('--') ? nextArg : process.cwd())
  : null;

const TARGETS = isProject
  ? [
      { name: 'Codex', path: path.join(projectDir, '.codex', 'skills', 'af-master-intelligence') },
      { name: 'OpenCode', path: path.join(projectDir, '.opencode', 'skills', 'af-master-intelligence') },
      { name: 'Claude Code', path: path.join(projectDir, '.claude', 'skills', 'af-master-intelligence') },
      { name: 'Cursor', path: path.join(projectDir, '.cursor', 'skills', 'af-master-intelligence') },
    ]
  : [
      { name: 'Codex', path: path.join(process.env.HOME || process.env.USERPROFILE, '.codex', 'skills', 'af-master-intelligence') },
      { name: 'OpenCode', path: path.join(process.env.HOME || process.env.USERPROFILE, '.opencode', 'skills', 'af-master-intelligence') },
      { name: 'Claude Code', path: path.join(process.env.HOME || process.env.USERPROFILE, '.claude', 'skills', 'af-master-intelligence') },
      { name: 'Cursor', path: path.join(process.env.HOME || process.env.USERPROFILE, '.cursor', 'skills', 'af-master-intelligence') },
    ];

const REQUIRED_FILES = [
  'SKILL.md',
  'plugin.json',
  'VERSION',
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
  'scripts/check-links.mjs',
  'scripts/contrast.mjs',
  'scripts/palette.mjs',
  'scripts/screenshot.mjs',
  'scripts/verify-install.mjs',
];

const REQUIRED_DIRS = [
  'docs',
  'benchmarks/obv-sg-001',
  'policies',
  'templates',
  'reports',
  'changelog',
];

function checkSkillFrontmatter(filePath) {
  if (!fs.existsSync(filePath)) return 'SKILL.md missing';
  const lines = fs.readFileSync(filePath, 'utf-8').split(/\r?\n/);
  if ((lines[0] || '').trim() !== '---') return 'missing opening ---';
  const end = lines.findIndex((line, index) => index > 0 && line.trim() === '---');
  if (end === -1) return 'missing closing ---';

  const frontmatter = lines.slice(1, end);
  const nameLine = frontmatter.find((line) => /^name\s*:/.test(line));
  if (!nameLine || nameLine.replace(/^name\s*:\s*/, '').trim() !== 'af-master-intelligence') {
    return "name must be 'af-master-intelligence'";
  }
  const descLine = frontmatter.find((line) => /^description\s*:/.test(line));
  if (!descLine) return 'description missing';
  const value = descLine.replace(/^description\s*:\s*/, '').trim();
  if (!value) return 'description empty';
  if (value[0] === '"' || value[0] === "'") {
    if (value.length < 2 || !value.endsWith(value[0])) return 'description quote not closed';
  } else if (!/^[>|]/.test(value) && value.includes(': ')) {
    return "description contains unquoted ': '";
  }
  return null;
}

function checkTarget(target) {
  const results = {
    name: target.name,
    path: target.path,
    exists: fs.existsSync(target.path),
    version: null,
    missingFiles: [],
    missingDirs: [],
    frontmatterIssue: null,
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
  } else {
    results.version = 'unknown';
  }

  // Check required files
  for (const file of REQUIRED_FILES) {
    const fullPath = path.join(target.path, file);
    if (!fs.existsSync(fullPath)) {
      results.missingFiles.push(file);
    }
  }

  for (const dir of REQUIRED_DIRS) {
    const fullPath = path.join(target.path, dir);
    if (!fs.existsSync(fullPath) || !fs.statSync(fullPath).isDirectory()) {
      results.missingDirs.push(dir);
    }
  }

  results.frontmatterIssue = checkSkillFrontmatter(path.join(target.path, 'SKILL.md'));
  return results;
}

function main() {
  console.log(`🔍 Verifying AF Master Intelligence installation${isProject ? ` (project: ${projectDir})` : ''}...\n`);

  const results = TARGETS.map(checkTarget);
  let allOk = true;

  for (const r of results) {
    if (!r.exists) {
      console.log(`❌ ${r.name}: NOT INSTALLED at ${r.path}`);
      allOk = false;
      continue;
    }

    console.log(`✅ ${r.name}: INSTALLED at ${r.path}`);
    if (r.version === EXPECTED_VERSION) {
      console.log(`   ✅ Version: ${r.version}`);
    } else {
      console.log(`   ❌ Version mismatch: expected ${EXPECTED_VERSION}, found ${r.version || 'unknown'}`);
      allOk = false;
    }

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

    if (r.missingDirs.length > 0) {
      console.log(`   ❌ Missing directories: ${r.missingDirs.join(', ')}`);
      allOk = false;
    }

    if (r.frontmatterIssue) {
      console.log(`   ❌ SKILL.md frontmatter: ${r.frontmatterIssue}`);
      allOk = false;
    } else {
      console.log(`   ✅ SKILL.md frontmatter is valid`);
    }
    console.log();
  }

  if (isProject) {
    const agentsPath = path.join(projectDir, 'AGENTS.md');
    const hasSnippet = fs.existsSync(agentsPath) &&
      fs.readFileSync(agentsPath, 'utf-8').includes('af-master-intelligence');
    console.log(`${hasSnippet ? '✅' : '❌'} AGENTS.md snippet in ${agentsPath}`);
    if (!hasSnippet) allOk = false;

    const cmdPath = path.join(projectDir, '.opencode', 'commands', 'prime-af-mi.md');
    const hasCommand = fs.existsSync(cmdPath);
    console.log(`${hasCommand ? '✅' : '❌'} Project command at ${cmdPath}`);
    if (!hasCommand) allOk = false;
  } else {
    // Check global skills registry (advisory: file installs are the hard gate)
    console.log('🔍 Checking global skills registry (npx skills list -g)...');
    try {
      const output = execSync('npx --yes skills list -g', {
        encoding: 'utf-8',
        timeout: 60000,
        stdio: ['ignore', 'pipe', 'pipe'],
      });
      const hasAfMi = output
        .split(/\r?\n/)
        .some((line) => /^af-master-intelligence\s{2,}\S/.test(line));
      if (hasAfMi) {
        console.log('✅ AF Master Intelligence found in global skills registry');
      } else {
        console.log('⚠️  AF Master Intelligence NOT found in global skills registry (advisory)');
        console.log('   Run: npx skills add PipsLordHimself/af-master-intelligence --global --agent "*"');
      }
    } catch (e) {
      console.log('⚠️  Could not check global skills registry (advisory):', e.message);
    }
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