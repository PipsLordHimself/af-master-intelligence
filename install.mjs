#!/usr/bin/env node
/** install.mjs -- Cross-platform installer for AF Master Intelligence skill */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { execSync } from 'child_process';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = __dirname;
console.log('[DEBUG] import.meta.url:', import.meta.url);
console.log('[DEBUG] __filename:', __filename);
console.log('[DEBUG] __dirname:', __dirname);
console.log('[DEBUG] REPO_ROOT:', REPO_ROOT);
console.log('[DEBUG] process.cwd():', process.cwd());

const VERSION = fs.readFileSync(path.join(REPO_ROOT, 'VERSION'), 'utf-8').trim();

const TARGETS = [
  { 
    name: 'Codex', 
    path: path.join(process.env.HOME || process.env.USERPROFILE, '.codex', 'skills', 'af-master-intelligence'),
    isGlobal: true,
  },
  { 
    name: 'OpenCode', 
    path: path.join(process.env.HOME || process.env.USERPROFILE, '.opencode', 'skills', 'af-master-intelligence'),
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
];

const SOURCE_ITEMS = [
  'SKILL.md',
  'plugin.json',
  'references',
  'skills',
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

function createAgentsSnippet(targetPath) {
  const snippet = `# AF Master Intelligence — Auto-Prime

For any frontend, UI, animation or 3D work, read the af-master-intelligence skill's references/frontend-excellence.md first. Apply its standards on every task.
`;
  const agentsPath = path.join(process.cwd(), 'AGENTS.md');
  let existing = '';
  if (fs.existsSync(agentsPath)) {
    existing = fs.readFileSync(agentsPath, 'utf-8');
    if (existing.includes('af-master-intelligence')) {
      return 'exists';
    }
  }
  fs.appendFileSync(agentsPath, '\n' + snippet);
  return 'created';
}

function updateGlobalRegistry() {
  try {
    execSync('npx skills add PipsLordHimself/af-master-intelligence --global --agent "*" -y', {
      stdio: 'pipe',
      timeout: 120000,
    });
    return true;
  } catch (e) {
    return false;
  }
}

async function main() {
  const args = process.argv.slice(2);
  const isUpdate = args.includes('--update');
  const isProject = args.includes('--project');

  console.log(`🚀 AF Master Intelligence v${VERSION} Installer`);
  console.log(`Repository: ${REPO_ROOT}\n`);

  // If --project flag, also add AGENTS.md snippet and project command
  if (isProject) {
    console.log('📁 Project mode: adding AGENTS.md snippet and project command...\n');
    const result = createAgentsSnippet(process.cwd());
    console.log(`   AGENTS.md: ${result}`);
    
    // Create project command
    const cmdDir = path.join(process.cwd(), '.opencode', 'commands');
    if (!fs.existsSync(cmdDir)) {
      fs.mkdirSync(cmdDir, { recursive: true });
    }
    const cmdPath = path.join(cmdDir, 'prime-af-mi.md');
    const cmdContent = `# Prime AF Master Intelligence Context

LOAD the af-master-intelligence skill from the project references.
For any frontend, UI, animation or 3D work, read references/frontend-excellence.md first.
`;
    fs.writeFileSync(cmdPath, cmdContent);
    console.log(`   Created .opencode/commands/prime-af-mi.md`);
  }

  let synced = 0;
  let errors = 0;

  for (const target of TARGETS) {
    if (isProject && target.isGlobal) continue; // Skip global targets in project mode
    if (!isProject && !target.isGlobal) continue; // Skip project targets in global mode

    console.log(`\n📦 Installing to ${target.name}...`);
    target.path = target.path.replace('af-master-intelligence', 'af-master-intelligence');
    
    try {
      for (const item of SOURCE_ITEMS) {
        const src = path.join(REPO_ROOT, item);
        const dest = path.join(target.path, item);
        const method = fs.lstatSync(path.join(REPO_ROOT, item)).isDirectory() 
          ? symlinkOrCopy(item, dest)
          : copyFile(path.join(REPO_ROOT, item), dest);
      }

      const version = readVersion(target.path);
      console.log(`   ✅ ${target.name} — v${version} (${method})`);
      synced++;
    } catch (e) {
      console.error(`   ❌ ${target.name}: ${e.message}`);
      errors++;
    }
  }

  if (!isProject) {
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
    const { execSync } = require('child_process');
    execSync('node scripts/verify-install.mjs', { 
      stdio: 'inherit', 
      cwd: REPO_ROOT,
      timeout: 60000 
    });
  } catch (e) {
    console.error('Verification failed:', e.message);
  }

  console.log('\n' + '='.repeat(50));
  if (errors === 0) {
    console.log(`✅ Installation complete! ${synced} target(s) synced to v${VERSION}`);
  } else {
    console.log(`⚠️  Installation completed with ${errors} error(s)`);
  }
  console.log('='.repeat(50));
}

main().catch(err => {
  console.error('Fatal error:', err);
  process.exit(1);
});