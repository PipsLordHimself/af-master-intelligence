#!/usr/bin/env node
/** check-links.mjs -- fails if any markdown link in SKILL.md or references/ is broken */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, '..');

function findMarkdownFiles(dir) {
  const files = [];
  function walk(d) {
    for (const entry of fs.readdirSync(d, { withFileTypes: true })) {
      const full = path.join(d, entry.name);
      if (entry.isDirectory()) {
        if (!entry.name.startsWith('.') && entry.name !== 'node_modules') {
          walk(full);
        }
      } else if (entry.name.endsWith('.md')) {
        files.push(full);
      }
    }
  }
  walk(dir);
  return files;
}

function checkLinks(filePath) {
  const content = fs.readFileSync(filePath, 'utf-8');
  const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/g;
  const broken = [];
  
  let match;
  while ((match = linkRegex.exec(filePath)) !== null) {
    const [, text, url] = match;
    if (url.startsWith('http') || url.startsWith('#') || url.startsWith('mailto:')) {
      continue;
    }
    // Resolve relative to the file
    const dir = path.dirname(filePath);
    const resolved = path.resolve(path.dirname(filePath), url);
    if (!fs.existsSync(resolved)) {
      broken.push({ text, url, resolved, file: filePath });
    }
  }
  return broken;
}

function main() {
  const files = [
    'SKILL.md',
    ...findMarkdownFiles(path.join(REPO_ROOT, 'references')),
    ...findMarkdownFiles(path.join(REPO_ROOT, 'skills')),
  ];

  let allBroken = [];
  for (const file of files) {
    const broken = checkLinks(file);
    if (broken.length) {
      allBroken.push(...broken.map(b => ({
        file: path.relative(REPO_ROOT, b.file),
        text: b.text,
        url: b.url,
        resolved: path.relative(REPO_ROOT, b.resolved),
      })));
    }
  }

  if (allBroken.length) {
    console.error('❌ BROKEN LINKS FOUND:');
    for (const b of allBroken) {
      console.error(`  ${b.file}: [${b.text}](${b.url}) -> ${b.resolved}`);
    }
    process.exit(1);
  } else {
    console.log('✅ All links resolve');
    process.exit(0);
  }
}

main();