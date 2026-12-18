#!/usr/bin/env node
/** install.mjs -- Cross-platform installer for AF Master Intelligence skill */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { execSync, execFileSync } from 'child_process';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = __dirname;

const VERSION = fs.readFileSync(path.join(REPO_ROOT, 'VERSION'), 'utf-8').trim();

// OpenCode is written last because it watches its skills directory and may
// reload as soon as the skill appears there.
const TARGETS = [
  {
    name: 'Codex',
    path: path.join(process.env.HOME || process.env.USERPROFILE, '.codex', 'skills', 'af-master-intelligence'),
    isGlobal: true,
  },
  {
    name: 'Claude Code',
    path: path.join(process.env.HOME || process.env.USERPROFILE, '.claude', 'skills', 'af-master-intelligence'),
    isGlobal: true,
  },
  {
    name: 'Cursor',
    path: path.join(process.env.HOME || process.env.USERPROFILE, '.cursor', 'skills', 'af-master-intelligence'),
    isGlobal: true,
  },
  {
    name: 'OpenCode',
    path: path.join(process.env.HOME || process.env.USERPROFILE, '.opencode', 'skills', 'af-master-intelligence'),
    isGlobal: true,
  },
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

function symlinkOrCopy(src, dest) {
  const destDir = path.dirname(dest);
  if (!fs.existsSync(destDir)) {
    fs.mkdirSync(destDir, { recursive: true });
  }

  // Remove existing
  if (fs.existsSync(dest) || fs.lstatSync(dest, { throwIfNoEntry: false })?.isSymbolicLink()) {
    fs.rmSync(dest, { recursive: true, force: true });
  }

  try {
    // Try symlink first (preferred)
    fs.symlinkSync(path.resolve(REPO_ROOT, src), dest, 'dir');
    return 'symlink';
  } catch (e) {
    // Fallback to copy
    if (fs.existsSync(dest)) {
      fs.rmSync(dest, { recursive: true, force: true });
    }
    fs.cpSync(path.join(REPO_ROOT, src), dest, { recursive: true });
    return 'copy';
  }
}

function copyFile(src, dest) {
  const destDir = path.dirname(dest);
  if (!fs.existsSync(destDir)) {
    fs.mkdirSync(destDir, { recursive: true });
  }
  // Handle both relative and absolute source paths
  const srcPath = path.isAbsolute(src) ? src : path.join(REPO_ROOT, src);
  fs.copyFileSync(srcPath, dest);
  return 'copy';
}

function readVersion(targetPath) {
  const pluginPath = path.join(targetPath, 'plugin.json');
  if (fs.existsSync(pluginPath)) {
    try {
      return JSON.parse(fs.readFileSync(pluginPath, 'utf-8')).version;
    } catch {
      return 'unknown';
    }
  }
  return 'unknown';
}

function createAgentsSnippet(projectDir) {
  const snippet = `# AF Master Intelligence — Auto-Prime

For any frontend, UI, animation or 3D work, read the af-master-intelligence skill's references/frontend-excellence.md first. Apply its standards on every task.
`;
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

function projectTargets(projectDir) {
  return [
    { name: 'Codex', path: path.join(projectDir, '.codex', 'skills', 'af-master-intelligence') },
    { name: 'Claude Code', path: path.join(projectDir, '.claude', 'skills', 'af-master-intelligence') },
    { name: 'Cursor', path: path.join(projectDir, '.cursor', 'skills', 'af-master-intelligence') },
    { name: 'OpenCode', path: path.join(projectDir, '.opencode', 'skills', 'af-master-intelligence') },
  ];
}

function updateGlobalRegistry() {
  try {
    execSync('npx --yes skills add PipsLordHimself/af-master-intelligence --global --agent "*" -y', {
      stdio: 'pipe',
      timeout: 180000,
    });
    return true;
  } catch (e) {
    return false;
  }
}

async function main() {
  const args = process.argv.slice(2);
  const isUpdate = args.includes('--update');
  const projectIndex = args.indexOf('--project');
  const isProject = projectIndex !== -1;
  const noHooks = args.includes('--no-hooks');
  const nextArg = isProject ? args[projectIndex + 1] : undefined;
  const projectDir = isProject
    ? path.resolve(nextArg && !nextArg.startsWith('--') ? nextArg : process.cwd())
    : null;

  console.log(`🚀 AF Master Intelligence v${VERSION} Installer${isUpdate ? ' (update)' : ''}`);
  console.log(`Repository: ${REPO_ROOT}\n`);

  // Project mode installs a project-local copy plus AGENTS.md and the
  // OpenCode project command. It never touches global agent directories.
  if (isProject) {
    fs.mkdirSync(projectDir, { recursive: true });
    console.log(`📁 Project mode: ${projectDir}\n`);
    const result = createAgentsSnippet(projectDir);
    console.log(`   AGENTS.md: ${result}`);

    const cmdDir = path.join(projectDir, '.opencode', 'commands');
    fs.mkdirSync(cmdDir, { recursive: true });
    const cmdPath = path.join(cmdDir, 'prime-af-mi.md');
    const cmdContent = `# Prime AF Master Intelligence Context

The af-master-intelligence skill is installed at .opencode/skills/af-master-intelligence in this project.
For any frontend, UI, animation or 3D work, read references/frontend-excellence.md first.
`;
    fs.writeFileSync(cmdPath, cmdContent);
    console.log('   Created .opencode/commands/prime-af-mi.md');
  }

  const targets = isProject ? projectTargets(projectDir) : TARGETS;
  let synced = 0;
  let errors = 0;

  for (const target of targets) {
    console.log(`\n📦 Installing to ${target.name}${isProject ? ' (project)' : ''}...`);

    // Keep staging outside the watched skills/ directory so agents do not
    // discover a half-built skill. Same volume, so the final rename is atomic.
    const agentRoot = path.dirname(path.dirname(target.path));
    const stagingPath = path.join(agentRoot, `.afmi-staging-${process.pid}`);
    const backupPath = path.join(agentRoot, `.afmi-backup-${process.pid}`);
    try {
      // Build the complete skill in a staging directory first so an
      // interrupted run can never leave a half-copied installation.
      fs.rmSync(stagingPath, { recursive: true, force: true });
      fs.rmSync(backupPath, { recursive: true, force: true });
      fs.mkdirSync(stagingPath, { recursive: true });

      let method = 'copy';
      for (const item of SOURCE_ITEMS) {
        const srcPath = path.join(REPO_ROOT, item);
        const dest = path.join(stagingPath, item);
        method = fs.lstatSync(srcPath).isDirectory()
          ? symlinkOrCopy(item, dest)
          : copyFile(srcPath, dest);
      }

      fs.mkdirSync(path.dirname(target.path), { recursive: true });
      const existing = fs.lstatSync(target.path, { throwIfNoEntry: false });
      if (existing) {
        fs.renameSync(target.path, backupPath);
      }
      try {
        fs.renameSync(stagingPath, target.path);
      } catch (swapError) {
        if (existing && fs.existsSync(backupPath)) {
          fs.renameSync(backupPath, target.path);
        }
        throw swapError;
      }
      fs.rmSync(backupPath, { recursive: true, force: true });

      const version = readVersion(target.path);
      console.log(`   ✅ ${target.name} — v${version} (${method})`);
      synced++;
    } catch (e) {
      fs.rmSync(stagingPath, { recursive: true, force: true });
      console.error(`   ❌ ${target.name}: ${e.message}`);
      errors++;
    }
  }

  if (!isProject && !noHooks) {
    // Update global skills registry
    console.log('\n📋 Updating global skills registry...');
    if (updateGlobalRegistry()) {
      console.log('   ✅ Global skills registry updated');
    } else {
      console.log('   ⚠️  Could not update global registry (run manually: npx skills add PipsLordHimself/af-master-intelligence --global --agent "*")');
    }
  }

  // Run verification
  console.log('\n🔍 Running verification...');
  try {
    const verifyArgs = isProject
      ? ['scripts/verify-install.mjs', '--project', projectDir]
      : ['scripts/verify-install.mjs'];
    execFileSync(process.execPath, verifyArgs, {
      stdio: 'inherit',
      cwd: REPO_ROOT,
      timeout: 60000
    });
  } catch (e) {
    console.error('Verification failed:', e.message);
    errors++;
  }

  console.log('\n' + '='.repeat(50));
  if (errors === 0) {
    console.log(`✅ Installation complete! ${synced} target(s) synced to v${VERSION}`);
  } else {
    console.log(`⚠️  Installation completed with ${errors} error(s)`);
    process.exitCode = 1;
  }
  console.log('='.repeat(50));
}

main().catch(err => {
  console.error('Fatal error:', err);
  process.exit(1);
});