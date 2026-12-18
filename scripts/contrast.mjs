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

function parsePalette(file) {
  const content = fs.readFileSync(file, 'utf-8');
  const data = JSON.parse(content);
  const colors = {};
  
  // Flatten all color values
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
  walk(data);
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

  const textColors = colorEntries.filter(([k]) => k.includes('text'));
  const bgColors = colorEntries.filter(([k]) => 
    k.includes('base') || k.includes('surface') || k.includes('background')
  );
  const accentColors = colorEntries.filter(([k]) => k.includes('accent'));
  const borderColors = colorEntries.filter(([k]) => k.includes('border'));
  const semanticColors = colorEntries.filter(([k]) => k.includes('semantic'));
  const focusColors = colorEntries.filter(([k]) => k.includes('focus'));

  // Text on background pairs to check
  const pairs = [];
  
  // Text on base/surface
  for (const [tName, tHex] of textColors) {
    for (const [bName, bHex] of bgColors) {
      pairs.push({ name: `${tName} on ${bName}`, fg: tHex, bg: bHex, minRatio: 4.5 });
    }
  }
  
  // Text on accent
  for (const [tName, tHex] of textColors) {
    for (const [aName, aHex] of accentColors) {
      pairs.push({ name: `${tName} on ${aName}`, fg: tHex, bg: aHex, minRatio: 4.5 });
    }
  }
  
  // Semantic on base
  for (const [sName, sHex] of semanticColors) {
    for (const [bName, bHex] of bgColors) {
      pairs.push({ name: `${sName} on ${bName}`, fg: sHex, bg: bHex, minRatio: 3.0 });
    }
  }
  
  // Border on surface
  for (const [bName, bHex] of borderColors) {
    for (const [sName, sHex] of bgColors) {
      pairs.push({ name: `${bName} on ${sName}`, fg: bHex, bg: sHex, minRatio: 3.0 });
    }
  }
  
  // Focus ring on base
  for (const [fName, fHex] of focusColors) {
    for (const [bName, bHex] of bgColors) {
      pairs.push({ name: `${fName} on ${bName}`, fg: fHex, bg: bHex, minRatio: 3.0 });
    }
  }

  let failed = 0;
  let passed = 0;
  
  console.log('\n📊 WCAG AA Contrast Check\n');
  
  for (const pair of pairs) {
    const ratio = contrastRatio(pair.fg, pair.bg);
    const passed = ratio >= pair.minRatio;
    const status = passed ? '✅' : '❌';
    
    if (!passed) failed++;
    else passed++;
    
    console.log(`  ${status} ${pair.name}: ${ratio.toFixed(2)}:1 (min ${pair.minRatio}:1)`);
    if (!passed) {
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