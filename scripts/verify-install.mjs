#!/usr/bin/env node
/** verify-install.mjs -- confirms the AF Master Intelligence bundle is installed and discoverable */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { execSync } from 'child_process';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, '..');
const EXPECTED_VERSION = fs.readFileSync(path.join(REPO_ROOT, 'VERSION'), 'utf-8').trim();
const HOME = process.env.HOME || process.env.USERPROFILE;
const SLUG = 'af-master-intelligence';

const MODULES = [
  'af-core',
  'af-sentinel',
  'af-red-team',
  'af-blue-team',
  'af-recovery',
  'af-secure-engineering',
  'af-human-engineering',
  'af-research',
  'af-naturalvoice',
  'af-assurance',
  'af-frontend-design',
  'af-design-taste',
  'af-ux-pro-max',
  'af-canvas-design',
  'af-web-design-guidelines',
  'af-humanizer',
];

const args = process.argv.slice(2);
const projectIndex = args.indexOf('--project');
const isProject = projectIndex !== -1;
const nextArg = isProject ? args[projectIndex + 1] : undefined;
const projectDir = isProject
  ? path.resolve(nextArg && !nextArg.startsWith('--') ? nextArg : process.cwd())
  : null;
const withModules = args.includes('--with-modules');
const skipRegistry = args.includes('--skip-registry');
const requireRegistry = args.includes('--require-registry');

if (!isProject && !HOME) {
  console.error('❌ HOME or USERPROFILE is not set; cannot locate agent skill directories');
  process.exit(1);
}

const TARGETS = isProject
  ? [
      { name: 'Codex', root: path.join(projectDir, '.codex', 'skills') },
      { name: 'Claude Code', root: path.join(projectDir, '.claude', 'skills') },
      { name: 'Cursor', root: path.join(projectDir, '.cursor', 'skills') },
      { name: 'OpenCode', root: path.join(projectDir, '.opencode', 'skills') },
    ]
  : [
      { name: 'Codex', root: path.join(HOME, '.codex', 'skills') },
      { name: 'Claude Code', root: path.join(HOME, '.claude', 'skills') },
      { name: 'Cursor', root: path.join(HOME, '.cursor', 'skills') },
      { name: 'OpenCode', root: path.join(HOME, '.config', 'opencode', 'skills') },
    ];

for (const target of TARGETS) {
  target.path = path.join(target.root, SLUG);
}

const REQUIRED_FILES = [
  'SKILL.md',
  'plugin.json',
  'VERSION',
  'README.md',
  'install.mjs',
  'docs/SKILLS-MAP.md',
  'docs/COMPATIBILITY.md',
  'docs/DEVICE-TEST-CHECKLIST.md',
  'references/frontend-excellence.md',
  'references/frontend-3d-configurator.md',
  'references/opencode-notes.md',
  'references/integrations/ecc/skills/tdd-workflow/SKILL.md',
  'references/integrations/ecc/skills/security-review/SKILL.md',
  'references/integrations/humanizer/SKILL.md',
  ...MODULES.map((module) => `skills/${module}/SKILL.md`),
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

function readFrontmatter(filePath) {
  if (!fs.existsSync(filePath)) return { error: 'SKILL.md missing' };
  const lines = fs.readFileSync(filePath, 'utf-8').split(/\r?\n/);
  if ((lines[0] || '').trim() !== '---') return { error: 'missing opening ---' };
  const end = lines.findIndex((line, index) => index > 0 && line.trim() === '---');
  if (end === -1) return { error: 'missing closing ---' };

  const frontmatter = {};
  for (const line of lines.slice(1, end)) {
    const match = /^([A-Za-z0-9_-]+)\s*:\s*(.*)$/.exec(line);
    if (match) frontmatter[match[1]] = match[2].trim();
  }
  return { frontmatter };
}

function checkSkillFrontmatter(filePath, expectedName, expectedVersion = null) {
  const parsed = readFrontmatter(filePath);
  if (parsed.error) return parsed.error;

  const { frontmatter } = parsed;
  const rawName = frontmatter.name || '';
  const name = rawName.replace(/^['"]|['"]$/g, '');
  if (name !== expectedName) {
    return `name must be '${expectedName}', found '${name || 'missing'}'`;
  }

  const rawDescription = frontmatter.description || '';
  if (!rawDescription) return 'description missing';
  if (rawDescription[0] === '"' || rawDescription[0] === "'") {
    if (rawDescription.length < 2 || !rawDescription.endsWith(rawDescription[0])) {
      return 'description quote not closed';
    }
  } else if (!/^[>|]/.test(rawDescription) && rawDescription.includes(': ')) {
    return "description contains unquoted ': '";
  }

  if (expectedVersion) {
    const version = (frontmatter.version || '').replace(/^['"]|['"]$/g, '');
    if (version !== expectedVersion) {
      return `version must be '${expectedVersion}', found '${version || 'missing'}'`;
    }
  }

  return null;
}

function checkTarget(target) {
  const results = {
    name: target.name,
    path: target.path,
    exists: fs.existsSync(target.path),
    version: null,
    versionFile: null,
    missingFiles: [],
    missingDirs: [],
    frontmatterIssues: [],
    moduleIssues: [],
  };

  if (!results.exists) {
    return results;
  }

  const pluginPath = path.join(target.path, 'plugin.json');
  if (fs.existsSync(pluginPath)) {
    try {
      results.version = JSON.parse(fs.readFileSync(pluginPath, 'utf-8')).version || 'unknown';
    } catch {
      results.version = 'parse-error';
    }
  } else {
    results.version = 'unknown';
  }

  const versionPath = path.join(target.path, 'VERSION');
  if (fs.existsSync(versionPath)) {
    results.versionFile = fs.readFileSync(versionPath, 'utf-8').trim();
  }

  for (const file of REQUIRED_FILES) {
    if (!fs.existsSync(path.join(target.path, file))) {
      results.missingFiles.push(file);
    }
  }

  for (const dir of REQUIRED_DIRS) {
    const fullPath = path.join(target.path, dir);
    if (!fs.existsSync(fullPath) || !fs.statSync(fullPath).isDirectory()) {
      results.missingDirs.push(dir);
    }
  }

  const rootIssue = checkSkillFrontmatter(path.join(target.path, 'SKILL.md'), SLUG);
  if (rootIssue) results.frontmatterIssues.push(`SKILL.md: ${rootIssue}`);

  for (const module of MODULES) {
    const modulePath = path.join(target.path, 'skills', module, 'SKILL.md');
    const issue = checkSkillFrontmatter(modulePath, module, EXPECTED_VERSION);
    if (issue) results.frontmatterIssues.push(`skills/${module}/SKILL.md: ${issue}`);
  }

  if (withModules) {
    for (const module of MODULES) {
      const standalone = path.join(target.root, module, 'SKILL.md');
      const issue = checkSkillFrontmatter(standalone, module, EXPECTED_VERSION);
      if (issue) results.moduleIssues.push(`${module}: ${issue}`);
    }
  }

  return results;
}

function checkRegistry() {
  if (skipRegistry) {
    console.log('⏭️  Global skills registry check skipped (--skip-registry)');
    return true;
  }

  console.log('🔍 Checking global skills registry (npx skills list -g)...');
  try {
    const output = execSync('npx --yes skills list -g', {
      encoding: 'utf-8',
      timeout: 60000,
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    const lines = output.split(/\r?\n/);
    const hasRoot = lines.some((line) => /^af-master-intelligence\s{2,}\S/.test(line));
    const missingModules = withModules
      ? MODULES.filter((module) => !lines.some((line) => new RegExp(`^${module}\\\\s{2,}\\\\S`).test(line)))
      : [];

    if (hasRoot && missingModules.length === 0) {
      console.log(`✅ AF Master Intelligence found in the global skills registry${withModules ? ' (root + modules)' : ''}`);
      return true;
    }

    console.log(`⚠️  Global registry is missing: ${[!hasRoot ? 'af-master-intelligence' : null, ...missingModules].filter(Boolean).join(', ')}`);
    console.log('   Run: npx skills add PipsLordHimself/af-master-intelligence --global --agent "*" --skill af-master-intelligence');
    return !requireRegistry;
  } catch (error) {
    console.log(`⚠️  Could not check the global skills registry: ${error.message}`);
    return !requireRegistry;
  }
}

function main() {
  console.log(`🔍 Verifying AF Master Intelligence installation${isProject ? ` (project: ${projectDir})` : ''}...\n`);

  // Pre-check: verify all REQUIRED_FILES exist in the repository root.
  // verify-install.mjs assumes the original repo layout; if files are missing
  // from the repo, installed copies will also be missing them.
  let missingFromRepo = 0;
  for (const file of REQUIRED_FILES) {
    if (!fs.existsSync(path.join(REPO_ROOT, file))) {
      console.log(`⚠️  Repository layout warning: ${file} is missing from the repo root; installed copies will not include it.`);
      missingFromRepo++;
    }
  }
  for (const dir of REQUIRED_DIRS) {
    const fullPath = path.join(REPO_ROOT, dir);
    if (!fs.existsSync(fullPath) || !fs.statSync(fullPath).isDirectory()) {
      console.log(`⚠️  Repository layout warning: ${dir} is missing from the repo root; installed copies will not include it.`);
      missingFromRepo++;
    }
  }
  if (missingFromRepo > 0) {
    console.log(`   ${missingFromRepo} repo layout item(s) missing. This verify-install run is against the current repo layout.\n`);
  }

  const results = TARGETS.map(checkTarget);
  let allOk = true;

  for (const result of results) {
    if (!result.exists) {
      console.log(`❌ ${result.name}: NOT INSTALLED at ${result.path}`);
      allOk = false;
      continue;
    }

    console.log(`✅ ${result.name}: INSTALLED at ${result.path}`);

    if (result.version === EXPECTED_VERSION && result.versionFile === EXPECTED_VERSION) {
      console.log(`   ✅ Version: ${result.version}`);
    } else {
      console.log(`   ❌ Version mismatch: expected ${EXPECTED_VERSION}, plugin.json=${result.version || 'unknown'}, VERSION=${result.versionFile || 'unknown'}`);
      allOk = false;
    }

    if (result.missingFiles.length > 0) {
      console.log(`   ❌ Missing files (${result.missingFiles.length}):`);
      for (const file of result.missingFiles.slice(0, 8)) {
        console.log(`      - ${file}`);
      }
      if (result.missingFiles.length > 8) {
        console.log(`      ... and ${result.missingFiles.length - 8} more`);
      }
      allOk = false;
    } else {
      console.log('   ✅ All required files present');
    }

    if (result.missingDirs.length > 0) {
      console.log(`   ❌ Missing directories: ${result.missingDirs.join(', ')}`);
      allOk = false;
    }

    if (result.frontmatterIssues.length > 0) {
      console.log('   ❌ Frontmatter issues:');
      for (const issue of result.frontmatterIssues) {
        console.log(`      - ${issue}`);
      }
      allOk = false;
    } else {
      console.log(`   ✅ Frontmatter valid for root and ${MODULES.length} bundled component skills`);
    }

    if (withModules) {
      if (result.moduleIssues.length > 0) {
        console.log('   ❌ Standalone module issues:');
        for (const issue of result.moduleIssues) {
          console.log(`      - ${issue}`);
        }
        allOk = false;
      } else {
        console.log(`   ✅ ${MODULES.length} standalone component skills installed`);
      }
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
  } else if (!checkRegistry()) {
    allOk = false;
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
