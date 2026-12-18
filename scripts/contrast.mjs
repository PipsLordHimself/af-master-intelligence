#!/usr/bin/env node
/** contrast.mjs -- WCAG AA contrast checker for palette.json */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, '..');

function relativeLuminance(hex) {
  const rgb = hexToRgb(hex);
  if (!rgb) return 0;
  const [r, g, b] = rgb.map(c => {
    const c8 = c / 255;
    return c8 <= 0.03928 ? c8 / 12.92 : Math.pow((c8 + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function hexToRgb(hex) {
  const clean = hex.replace('#', '');
  if (clean.length === 3) {
    return clean.split('').map(c => parseInt(c + c, 16));
  }
  if (clean.length === 6) {
    return clean.match(/.{2}/g).map(c => parseInt(c, 16));
  }
  return null;
}

function contrastRatio(hex1, hex2) {
  const l1 = relativeLuminance(hex1);
  const l2 = relativeLuminance(hex2);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

function readJsonFile(file) {
  const buf = fs.readFileSync(file);
  // PowerShell's ">" writes UTF-16LE with a BOM; handle it and plain UTF-8.
  const isUtf16 = buf.length > 1 && (buf[0] === 0xFF && buf[1] === 0xFE || buf[1] === 0x00);
  const text = buf.toString(isUtf16 ? 'utf16le' : 'utf8');
  return JSON.parse(text.replace(/^\uFEFF/, ''));
}

function parsePalette(file) {
  const data = readJsonFile(file);
  const colors = {};

  // Prefer the resolved token set. Raw ramps are palette internals, not
  // surfaces that text is actually rendered on.
  const root = data.tokens && typeof data.tokens === 'object' ? data.tokens : data;

  function walk(obj, prefix = '') {
    for (const [key, value] of Object.entries(obj)) {
      const keyPath = prefix ? `${prefix}.${key}` : key;
      if (typeof value === 'string' && value.startsWith('#')) {
        colors[keyPath] = value;
      } else if (typeof value === 'object' && value !== null) {
        walk(value, keyPath);
      }
    }
  }
  walk(root);
  return colors;
}

function main() {
  const palettePath = process.argv[2] || path.join(process.cwd(), 'palette.json');
  
  if (!fs.existsSync(palettePath)) {
    console.error(`❌ Palette file not found: ${palettePath}`);
    console.error('Usage: node scripts/contrast.mjs <palette.json>');
    process.exit(1);
  }

  const colors = parsePalette(palettePath);
  const colorEntries = Object.entries(colors);
  
  if (colorEntries.length === 0) {
    console.error('❌ No hex colors found in palette');
    process.exit(1);
  }

  const themeOf = (key) => {
    if (key.endsWith('.light')) return 'light';
    if (key.endsWith('.dark')) return 'dark';
    return null;
  };
  const sameTheme = (a, b) => {
    const ta = themeOf(a);
    const tb = themeOf(b);
    return ta === null || tb === null || ta === tb;
  };

  const textColors = colorEntries.filter(([k]) => k.includes('text'));
  const bgColors = colorEntries.filter(([k]) => 
    k.includes('base') || k.includes('surface') || k.includes('background')
  );
  const accentColors = colorEntries.filter(([k]) => k.includes('accent') && !k.includes('muted'));
  const borderColors = colorEntries.filter(([k]) => k.includes('border-strong'));
  const semanticColors = colorEntries.filter(([k]) => k.includes('semantic'));
  const focusColors = colorEntries.filter(([k]) => k.includes('focus'));

  // Text on background pairs to check
  const pairs = [];
  
  // Text on base/surface (inverse text is only used on accent fills)
  const surfaceTextColors = textColors.filter(([k]) => !k.includes('inverse'));
  for (const [tName, tHex] of surfaceTextColors) {
    for (const [bName, bHex] of bgColors) {
      if (!sameTheme(tName, bName)) continue;
      pairs.push({ name: `${tName} on ${bName}`, fg: tHex, bg: bHex, minRatio: 4.5 });
    }
  }

  // Inverse text on accent (the only text token used on accent backgrounds)
  const inverseColors = textColors.filter(([k]) => k.includes('inverse'));
  for (const [tName, tHex] of inverseColors) {
    for (const [aName, aHex] of accentColors) {
      if (!sameTheme(tName, aName)) continue;
      pairs.push({ name: `${tName} on ${aName}`, fg: tHex, bg: aHex, minRatio: 4.5 });
    }
  }

  // Semantic text/icons on base surfaces
  for (const [sName, sHex] of semanticColors) {
    for (const [bName, bHex] of bgColors) {
      if (!sameTheme(sName, bName)) continue;
      pairs.push({ name: `${sName} on ${bName}`, fg: sHex, bg: bHex, minRatio: 4.5 });
    }
  }

  // Strong borders (UI component boundaries) need 3:1
  for (const [bName, bHex] of borderColors) {
    for (const [sName, sHex] of bgColors) {
      if (!sameTheme(bName, sName)) continue;
      pairs.push({ name: `${bName} on ${sName}`, fg: bHex, bg: sHex, minRatio: 3.0 });
    }
  }

  // Focus ring on base
  for (const [fName, fHex] of focusColors) {
    for (const [bName, bHex] of bgColors) {
      if (!sameTheme(fName, bName)) continue;
      pairs.push({ name: `${fName} on ${bName}`, fg: fHex, bg: bHex, minRatio: 3.0 });
    }
  }

  let failed = 0;
  let passed = 0;
  
  console.log('\n📊 WCAG AA Contrast Check\n');
  
  for (const pair of pairs) {
    const ratio = contrastRatio(pair.fg, pair.bg);
    const ok = ratio >= pair.minRatio;
    const status = ok ? '✅' : '❌';

    if (!ok) failed++;
    else passed++;

    console.log(`  ${status} ${pair.name}: ${ratio.toFixed(2)}:1 (min ${pair.minRatio}:1)`);
    if (!ok) {
      console.log(`      FG: ${pair.fg}  BG: ${pair.bg}`);
    }
  }
  
  console.log(`\n📈 Results: ${passed} passed, ${failed} failed`);
  
  if (failed > 0) {
    console.error('\n❌ CONTRAST CHECK FAILED');
    process.exit(1);
  } else {
    console.log('\n✅ All contrast pairs pass WCAG AA');
    process.exit(0);
  }
}

main();