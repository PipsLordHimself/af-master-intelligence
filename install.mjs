#!/usr/bin/env node
/**
 * install.mjs -- cross-platform installer for AF Master Intelligence.
 *
 * Default install: the root skill bundle only, in every supported agent's
 * skill directory. The bundle still contains skills/ so the root skill can
 * route internally; the component skills are not exposed as standalone
 * skills unless --with-modules is passed.
 *
 * Install modes:
 *   auto (default)  symlink/junction where the OS permits, copy otherwise
 *   copy            full copy, no links
 *   symlink         link only; fail if the OS refuses the link
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { execSync, execFileSync } from 'child_process';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = __dirname;
const VERSION = fs.readFileSync(path.join(REPO_ROOT, 'VERSION'), 'utf-8').trim();
const HOME = process.env.HOME || process.env.USERPROFILE;

const SLUG = 'af-master-intelligence';

// One core skill plus fifteen specialist skills. They ship inside the root
// bundle for routing; standalone installation is opt-in via --with-modules.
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

const SOURCE_ITEMS = [
  'SKILL.md',
  'plugin.json',
  'VERSION',
  'README.md',
  'CHANGELOG.md',
  'package.json',
  'install.mjs',
  'docs',
  'references',
  'skills',
  'scripts',
  'benchmarks',
  'policies',
  'templates',
  'reports',
  'changelog',
];

const LINK_TYPE = process.platform === 'win32' ? 'junction' : 'dir';

function globalTargets() {
  if (!HOME) {
    throw new Error('HOME or USERPROFILE is not set; cannot locate agent skill directories');
  }
  return [
    { name: 'Codex', root: path.join(HOME, '.codex', 'skills') },
    { name: 'Claude Code', root: path.join(HOME, '.claude', 'skills') },
    { name: 'Cursor', root: path.join(HOME, '.cursor', 'skills') },
    // OpenCode is written last because it watches its skills directory.
    { name: 'OpenCode', root: path.join(HOME, '.config', 'opencode', 'skills') },
  ];
}

function projectTargets(projectDir) {
  return [
    { name: 'Codex', root: path.join(projectDir, '.codex', 'skills') },
    { name: 'Claude Code', root: path.join(projectDir, '.claude', 'skills') },
    { name: 'Cursor', root: path.join(projectDir, '.cursor', 'skills') },
    { name: 'OpenCode', root: path.join(projectDir, '.opencode', 'skills') },
  ];
}

function existsPath(target) {
  return Boolean(fs.lstatSync(target, { throwIfNoEntry: false }));
}

/**
 * Remove a path without ever following a symlink or Windows junction into
 * the repository. fs.rmSync is deliberately not used here: a recursive
 * remove that follows a junction would delete the source tree.
 */
function removePath(target) {
  const stat = fs.lstatSync(target, { throwIfNoEntry: false });
  if (!stat) return;

  if (stat.isSymbolicLink()) {
    try {
      fs.unlinkSync(target);
    } catch (error) {
      if (error.code === 'EPERM' || error.code === 'EISDIR' || error.code === 'EACCES') {
        fs.rmdirSync(target);
      } else {
        throw error;
      }
    }
    return;
  }

  if (stat.isDirectory()) {
    for (const entry of fs.readdirSync(target)) {
      removePath(path.join(target, entry));
    }
    fs.rmdirSync(target);
    return;
  }

  fs.unlinkSync(target);
}

function copyItem(src, dest) {
  const stat = fs.lstatSync(src);
  if (stat.isDirectory()) {
    fs.cpSync(src, dest, { recursive: true, force: true });
  } else {
    fs.copyFileSync(src, dest);
  }
}

function createLink(source, dest) {
  // Test hook used by tests/install.test.mjs to prove the copy fallback.
  if (process.env.AFMI_TEST_FAIL_SYMLINK === '1') {
    throw new Error('symlink creation disabled by AFMI_TEST_FAIL_SYMLINK');
  }
  fs.symlinkSync(source, dest, LINK_TYPE);
}

function copyRootBundle(staging) {
  fs.mkdirSync(staging, { recursive: true });
  for (const item of SOURCE_ITEMS) {
    const src = path.join(REPO_ROOT, item);
    if (!existsPath(src)) {
      throw new Error(`Missing source item: ${item}`);
    }
    copyItem(src, path.join(staging, item));
  }
}

function buildStaging(staging, sourceRoot, mode, rootBundle) {
  if (mode === 'symlink') {
    createLink(sourceRoot, staging);
    return 'symlink';
  }

  if (mode === 'copy') {
    if (rootBundle) copyRootBundle(staging);
    else fs.cpSync(sourceRoot, staging, { recursive: true, force: true });
    return 'copy';
  }

  try {
    createLink(sourceRoot, staging);
    return 'symlink';
  } catch {
    removePath(staging);
    if (rootBundle) copyRootBundle(staging);
    else fs.cpSync(sourceRoot, staging, { recursive: true, force: true });
    return 'copy';
  }
}

function stagingPath(root, name) {
  return path.join(root, `.afmi-staging-${name}`);
}

function backupPath(root, name) {
  return path.join(root, `.afmi-backup-${name}`);
}

function markerPath(root) {
  return path.join(root, '.afmi-test-paused');
}

function recoverTarget(root, name) {
  const target = path.join(root, name);
  const backup = backupPath(root, name);
  const staging = stagingPath(root, name);

  if (existsPath(backup)) {
    if (!existsPath(target)) {
      fs.renameSync(backup, target);
      console.log(`   ♻️  Recovered previous ${name} after an interrupted install`);
    } else {
      removePath(backup);
    }
  }

  removePath(staging);
  removePath(markerPath(root));
}

function maybePauseAfterBackup(root) {
  const pauseMs = Number(process.env.AFMI_TEST_PAUSE_AFTER_BACKUP_MS || 0);
  if (!Number.isFinite(pauseMs) || pauseMs <= 0) return;
  fs.writeFileSync(markerPath(root), JSON.stringify({ pid: process.pid, root }));
  // Synchronous pause so the test can kill the process at the worst moment.
  Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, pauseMs);
}

function installOne(root, name, sourceRoot, mode, rootBundle) {
  fs.mkdirSync(root, { recursive: true });
  recoverTarget(root, name);

  const target = path.join(root, name);
  const staging = stagingPath(root, name);
  const backup = backupPath(root, name);

  removePath(staging);
  removePath(backup);

  let method;
  try {
    method = buildStaging(staging, sourceRoot, mode, rootBundle);

    const hadExisting = existsPath(target);
    if (hadExisting) {
      fs.renameSync(target, backup);
    }

    try {
      if (hadExisting) maybePauseAfterBackup(root);
      fs.renameSync(staging, target);
    } catch (swapError) {
      if (hadExisting && existsPath(backup) && !existsPath(target)) {
        try {
          fs.renameSync(backup, target);
        } catch (restoreError) {
          throw new Error(
            `${swapError.message}; previous install could not be restored automatically: ${restoreError.message}`,
          );
        }
      }
      throw swapError;
    }

    removePath(backup);
    removePath(markerPath(root));
    return method;
  } catch (error) {
    removePath(staging);
    throw error;
  }
}

function readVersion(targetPath) {
  const pluginPath = path.join(targetPath, 'plugin.json');
  try {
    return JSON.parse(fs.readFileSync(pluginPath, 'utf-8')).version || 'unknown';
  } catch {
    return 'unknown';
  }
}

function createAgentsSnippet(projectDir) {
  const snippet = `# AF Master Intelligence — Auto-Prime\n\nFor any frontend, UI, animation or 3D work, read the af-master-intelligence skill's references/frontend-excellence.md first. Apply its standards on every task.\n`;
  const agentsPath = path.join(projectDir, 'AGENTS.md');
  let existing = '';
  if (fs.existsSync(agentsPath)) {
    existing = fs.readFileSync(agentsPath, 'utf-8');
    if (existing.includes('af-master-intelligence')) {
      return 'exists';
    }
    if (existing.length > 0 && !existing.endsWith('\n')) {
      existing += '\n';
    }
  }
  fs.writeFileSync(agentsPath, existing + '\n' + snippet);
  return 'created';
}

function createProjectCommand(projectDir) {
  const cmdDir = path.join(projectDir, '.opencode', 'commands');
  fs.mkdirSync(cmdDir, { recursive: true });
  const cmdPath = path.join(cmdDir, 'prime-af-mi.md');
  const cmdContent = `# Prime AF Master Intelligence Context\n\nThe af-master-intelligence skill is installed at .opencode/skills/af-master-intelligence in this project.\nFor any frontend, UI, animation or 3D work, read references/frontend-excellence.md first.\n`;
  fs.writeFileSync(cmdPath, cmdContent);
  return cmdPath;
}

function updateGlobalRegistry(withModules) {
  const skillArgs = withModules
    ? `--full-depth --skill ${[SLUG, ...MODULES].join(' ')}`
    : `--skill ${SLUG}`;
  const command = `npx --yes skills add PipsLordHimself/af-master-intelligence --global --agent "*" ${skillArgs} -y`;
  try {
    execSync(command, { stdio: 'pipe', timeout: 300000 });
    return true;
  } catch {
    return false;
  }
}

function parseArgs(argv) {
  const options = {
    project: null,
    update: false,
    noHooks: false,
    withModules: false,
    mode: 'auto',
    help: false,
  };

  let modeSet = false;
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];

    if (arg === '--help' || arg === '-h') {
      options.help = true;
    } else if (arg === '--update') {
      options.update = true;
    } else if (arg === '--no-hooks') {
      options.noHooks = true;
    } else if (arg === '--with-modules' || arg === '--full-depth') {
      options.withModules = true;
    } else if (arg === '--copy') {
      if (modeSet && options.mode !== 'copy') {
        throw new Error('Choose only one of --copy, --symlink, or --mode');
      }
      options.mode = 'copy';
      modeSet = true;
    } else if (arg === '--symlink') {
      if (modeSet && options.mode !== 'symlink') {
        throw new Error('Choose only one of --copy, --symlink, or --mode');
      }
      options.mode = 'symlink';
      modeSet = true;
    } else if (arg === '--mode') {
      const value = argv[++i];
      if (!value || !['auto', 'copy', 'symlink'].includes(value)) {
        throw new Error('--mode must be auto, copy, or symlink');
      }
      if (modeSet && options.mode !== value) {
        throw new Error('Choose only one of --copy, --symlink, or --mode');
      }
      options.mode = value;
      modeSet = true;
    } else if (arg === '--project') {
      const next = argv[i + 1];
      options.project = next && !next.startsWith('--') ? next : process.cwd();
      if (next && !next.startsWith('--')) i++;
    } else {
      throw new Error(`Unknown option: ${arg}`);
    }
  }

  return options;
}

function printHelp() {
  console.log(`\nAF Master Intelligence v${VERSION} installer\n\nUsage:\n  node install.mjs [options]\n\nOptions:\n  --project [dir]     Install into a project instead of global agent directories\n  --with-modules      Also expose the 15 component skills as standalone skills\n                      (default: root skill only; the root bundle still contains\n                      skills/ for internal routing)\n  --copy              Force a full copy (no symlinks)\n  --symlink           Force a symlink/junction; fail if the OS refuses it\n  --mode <mode>       auto (default), copy, or symlink\n  --update            Reinstall/update an existing installation\n  --no-hooks          Skip the global skills-registry update and registry check\n  --help, -h          Show this help\n\nGlobal targets:\n  Codex       ~/.codex/skills/${SLUG}\n  Claude Code ~/.claude/skills/${SLUG}\n  Cursor      ~/.cursor/skills/${SLUG}\n  OpenCode    ~/.config/opencode/skills/${SLUG}\n\nExamples:\n  node install.mjs\n  node install.mjs --copy\n  node install.mjs --with-modules\n  node install.mjs --project ../my-app\n`);
}

async function main() {
  let options;
  try {
    options = parseArgs(process.argv.slice(2));
  } catch (error) {
    console.error(`❌ ${error.message}`);
    console.error('Run: node install.mjs --help');
    process.exitCode = 2;
    return;
  }

  if (options.help) {
    printHelp();
    return;
  }

  if (options.withModules) {
    const missing = MODULES.filter(
      (module) => !fs.existsSync(path.join(REPO_ROOT, 'skills', module, 'SKILL.md')),
    );
    if (missing.length > 0) {
      console.error(`❌ Missing module skill source(s): ${missing.join(', ')}`);
      process.exitCode = 1;
      return;
    }
  }

  const isProject = Boolean(options.project);
  const projectDir = isProject ? path.resolve(options.project) : null;

  console.log(`🚀 AF Master Intelligence v${VERSION} Installer${options.update ? ' (update)' : ''}`);
  console.log(`Repository: ${REPO_ROOT}`);
  console.log(`Mode: ${options.mode}${options.withModules ? ' + standalone modules' : ''}\n`);

  if (isProject) {
    fs.mkdirSync(projectDir, { recursive: true });
    console.log(`📁 Project mode: ${projectDir}\n`);
    console.log(`   AGENTS.md: ${createAgentsSnippet(projectDir)}`);
    console.log(`   Created ${createProjectCommand(projectDir)}`);
  }

  const targets = isProject ? projectTargets(projectDir) : globalTargets();
  let synced = 0;
  let errors = 0;

  for (const target of targets) {
    console.log(`\n📦 Installing to ${target.name}${isProject ? ' (project)' : ''}...`);
    try {
      const method = installOne(target.root, SLUG, REPO_ROOT, options.mode, true);
      const targetPath = path.join(target.root, SLUG);
      const version = readVersion(targetPath);
      console.log(`   ✅ ${target.name} — v${version} (${method})`);
      synced++;

      if (options.withModules) {
        for (const module of MODULES) {
          installOne(
            target.root,
            module,
            path.join(REPO_ROOT, 'skills', module),
            options.mode,
            false,
          );
        }
        console.log(`   ↳ ${MODULES.length} component skills installed (opt-in)`);
      }
    } catch (error) {
      console.error(`   ❌ ${target.name}: ${error.message}`);
      errors++;
    }
  }

  if (!isProject && !options.noHooks) {
    console.log('\n📋 Updating global skills registry...');
    if (updateGlobalRegistry(options.withModules)) {
      console.log(`   ✅ Global skills registry updated (${options.withModules ? 'root + modules' : 'root only'})`);
    } else {
      console.log('   ⚠️  Could not update the global registry.');
      console.log('   Run manually: npx skills add PipsLordHimself/af-master-intelligence --global --agent "*" --skill af-master-intelligence');
    }
  }

  console.log('\n🔍 Running verification...');
  try {
    const verifyArgs = ['scripts/verify-install.mjs'];
    if (isProject) verifyArgs.push('--project', projectDir);
    if (options.withModules) verifyArgs.push('--with-modules');
    if (options.noHooks) verifyArgs.push('--skip-registry');
    execFileSync(process.execPath, verifyArgs, {
      stdio: 'inherit',
      cwd: REPO_ROOT,
      timeout: 120000,
    });
  } catch {
    console.error('Verification failed. See the output above.');
    errors++;
  }

  console.log('\n' + '='.repeat(50));
  if (errors === 0) {
    console.log(`✅ Installation complete! ${synced} target(s) synced to v${VERSION}`);
  } else {
    console.log(`❌ Installation completed with ${errors} error(s)`);
    process.exitCode = 1;
  }
  console.log('='.repeat(50));
}

main().catch((error) => {
  console.error('Fatal error:', error);
  process.exit(1);
});
