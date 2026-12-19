#!/usr/bin/env node
/** palette.mjs -- Golden-rule palette generator with CSS token output */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const GOLDEN_RATIO = 1.618;
const GOLDEN_ANGLE = 137.5;

// Neutral, documented sample used only when the caller passes --sample.
// It is not a brand default and must never be presented as the user's choice.
const SAMPLE_BRAND_HEX = '#4B635E';
const SAMPLE_LABEL = 'SAMPLE PALETTE — neutral sage-slate, not a brand default';

function hexToHsl(hex) {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.slice(0, 2), 16) / 255;
  const g = parseInt(clean.slice(2, 4), 16) / 255;
  const b = parseInt(clean.slice(4, 6), 16) / 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;

  let h = 0, s = 0;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = (g - b) / (max - min) + (g < b ? 6 : 0); break;
      case g: h = (b - r) / (max - min) + 2; break;
      case b: h = (r - g) / (max - min) + 4; break;
    }
    h /= 6;
  }
  return { h: h * 360, s: s * 100, l: l * 100 };
}

function hslToHex(h, s, l) {
  h = h / 360;
  s = s / 100;
  l = l / 100;

  const a = s * Math.min(l, 1 - l);
  const f = (n, k = (n + h * 12) % 12) => 
    l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1));

  const toHex = x => Math.round(x * 255).toString(16).padStart(2, '0');
  return `#${toHex(f(0))}${toHex(f(8))}${toHex(f(4))}`;
}

function generateRamp(baseHue, baseSat, baseLight, isDark) {
  const steps = isDark
    ? [5, 10, 15, 20, 30, 40, 50, 60, 70, 80, 90, 95]
    : [99, 97, 95, 90, 80, 70, 60, 50, 40, 30, 15, 5];
  
  return steps.map(l => hslToHex(baseHue, baseSat, l));
}

function generatePalette(brandHex, options = {}) {
  const { harmony = 'analogous', ratio = 1.618, sample = false } = options;
  
  const base = hexToHsl(brandHex);
  const baseHue = base.h;
  const baseSat = base.s;
  const baseLight = base.l;

  // Generate harmonious hues
  const hues = {
    base: baseHue,
  };

  switch (harmony) {
    case 'analogous':
      hues.secondary = (baseHue + 30) % 360;
      hues.accent = (baseHue + 60) % 360;
      break;
    case 'complementary':
      hues.secondary = (baseHue + 180) % 360;
      hues.accent = (baseHue + 180) % 360;
      break;
    case 'triadic':
      hues.secondary = (baseHue + 120) % 360;
      hues.accent = (baseHue + 240) % 360;
      break;
    case 'golden':
      hues.secondary = (baseHue + 137.5) % 360;
      hues.accent = (baseHue + 275) % 360;
      break;
    default:
      hues.secondary = (baseHue + 30) % 360;
      hues.accent = (baseHue + 60) % 360;
  }

  // Generate light theme
  const light = {
    base: generateRamp(base.h, base.s, base.l, false),
    secondary: generateRamp(hues.secondary, Math.max(base.s - 10, 20), 50, false),
    accent: generateRamp(hues.accent, Math.min(base.s + 20, 90), 50, false),
  };

  // Generate dark theme
  const dark = {
    base: generateRamp(base.h, base.s, 100 - base.l, true),
    secondary: generateRamp(hues.secondary, Math.max(base.s - 10, 20), 50, true),
    accent: generateRamp(hues.accent, Math.min(base.s + 20, 90), 50, true),
  };

  // Light ramps run 95 -> 5, dark ramps run 5 -> 95. Index 0 is the
  // lightest step in the light ramp and the darkest step in the dark ramp.
  // Build token object (60% base / 30% secondary / 10% accent).
  const tokens = {
    // Base (60%)
    'color-base': { light: light.base[2], dark: dark.base[0] },
    'color-surface': { light: light.base[1], dark: dark.base[1] },
    'color-surface-elevated': { light: light.base[0], dark: dark.base[2] },
    'color-surface-subtle': { light: light.base[3], dark: dark.base[1] },

    // Secondary (30%)
    'color-secondary': { light: light.secondary[6], dark: dark.secondary[6] },
    'color-secondary-hover': { light: light.secondary[7], dark: dark.secondary[7] },
    'color-border': { light: light.base[5], dark: dark.base[2] },
    'color-border-strong': { light: light.base[8], dark: dark.base[8] },

    // Accent (10%)
    'color-accent': { light: light.accent[8], dark: dark.accent[7] },
    'color-accent-hover': { light: light.accent[9], dark: dark.accent[8] },
    'color-accent-muted': { light: light.accent[2], dark: dark.accent[2] },

    // Text
    'color-text-primary': { light: light.base[11], dark: dark.base[11] },
    'color-text-secondary': { light: light.base[10], dark: dark.base[10] },
    'color-text-muted': { light: light.base[9], dark: dark.base[9] },
    'color-text-inverse': { light: '#FFFFFF', dark: dark.base[0] },

    // Semantic
    'color-semantic-success': { light: '#065F46', dark: '#34D399' },
    'color-semantic-warning': { light: '#92400E', dark: '#FBBF24' },
    'color-semantic-danger': { light: '#991B1B', dark: '#F87171' },
    'color-semantic-info': { light: '#1E3A8A', dark: '#60A5FA' },

    // Focus
    'color-focus-ring': { light: light.accent[9], dark: dark.accent[8] },
  };

  const result = {
    brandHex,
    harmony,
    ratio,
    sample,
    ...(sample ? { sampleLabel: SAMPLE_LABEL } : {}),
    tokens,
    typeScale: generateTypeScale(ratio),
    raw: { light, dark },
  };
  return result;
}

function generateTypeScale(ratio, base = 16) {
  const steps = [
    { name: 'xs', exponent: -1 },
    { name: 'sm', exponent: -0.5 },
    { name: 'base', exponent: 0 },
    { name: 'lg', exponent: 0.5 },
    { name: 'xl', exponent: 1 },
    { name: '2xl', exponent: 2 },
    { name: '3xl', exponent: 3 },
    { name: '4xl', exponent: 4 },
  ];
  return steps.map(({ name, exponent }) => ({
    name,
    px: Math.round(base * Math.pow(ratio, exponent) * 100) / 100,
    rem: Math.round((Math.pow(ratio, exponent)) * 1000) / 1000,
  }));
}

function emitCss(tokens, typeScale, sample = false) {
  let css = sample ? `/* ${SAMPLE_LABEL} */\n` : '';
  css += ':root {\n';
  for (const [key, value] of Object.entries(tokens)) {
    css += `  --${key}: ${value.light};\n`;
  }
  for (const step of typeScale) {
    css += `  --font-size-${step.name}: ${step.rem}rem;\n`;
  }
  css += '}\n\n';
  css += '@media (prefers-color-scheme: dark) {\n';
  css += '  :root {\n';
  for (const [key, value] of Object.entries(tokens)) {
    css += `    --${key}: ${value.dark};\n`;
  }
  css += '  }\n}\n';
  return css;
}

function usage() {
  return `
Usage: node scripts/palette.mjs <brandHex> [options]
       node scripts/palette.mjs --sample [options]

A brand hex is required. palette.mjs does not choose a brand colour for you.
Pass --sample only to generate the documented neutral sample palette; its
output is labelled as a sample and is not a brand default.

Options:
  --sample             Use the labelled neutral sample (${SAMPLE_BRAND_HEX}); not a brand default
  --harmony <type>     Harmony type: analogous, complementary, triadic, golden (default: analogous)
  --ratio <number>     Golden ratio multiplier (default: 1.618)
  --output <file>      Output CSS or JSON file (default: stdout)
  --json               Output JSON instead of CSS

Examples:
  node scripts/palette.mjs "#4B635E" --harmony analogous --ratio 1.618   # user-supplied hex
  node scripts/palette.mjs --sample --json --output palette.json          # labelled sample
  node scripts/palette.mjs "<your-brand-hex>" --harmony golden --output palette.css
`;
}

function main() {
  const args = process.argv.slice(2);

  if (args.includes('--help') || args.includes('-h')) {
    console.log(usage());
    process.exit(0);
  }

  let sample = false;
  let brandHex = null;
  const options = {};

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg === '--sample') {
      sample = true;
    } else if (arg === '--harmony' && i + 1 < args.length) {
      options.harmony = args[++i];
    } else if (arg === '--ratio' && i + 1 < args.length) {
      options.ratio = parseFloat(args[++i]);
    } else if (arg === '--output' && i + 1 < args.length) {
      options.output = args[++i];
    } else if (arg === '--json') {
      options.json = true;
    } else if (arg.startsWith('--')) {
      console.error(`❌ Unknown option: ${arg}`);
      console.error('Run: node scripts/palette.mjs --help');
      process.exit(2);
    } else if (brandHex === null) {
      brandHex = arg;
    } else {
      console.error(`❌ Unexpected argument: ${arg}`);
      process.exit(2);
    }
  }

  if (sample && brandHex !== null) {
    console.error('❌ Use either a user-supplied brand hex or --sample, not both.');
    process.exit(2);
  }

  if (!sample && brandHex === null) {
    console.error('❌ A brand hex is required (format #RRGGBB). No implicit default brand colour is used.');
    console.error('   For a clearly labelled neutral sample, pass --sample.');
    console.error('Run: node scripts/palette.mjs --help');
    process.exit(1);
  }

  if (sample) {
    brandHex = SAMPLE_BRAND_HEX;
  } else if (!/^#[0-9A-Fa-f]{6}$/.test(brandHex)) {
    console.error('❌ Brand hex must be in format #RRGGBB');
    process.exit(1);
  }

  options.sample = sample;
  const result = generatePalette(brandHex, options);
  const sampleNote = sample ? ` (${SAMPLE_LABEL})` : '';

  if (options.json) {
    const json = JSON.stringify(result, null, 2);
    if (options.output) {
      fs.writeFileSync(options.output, json + '\n');
      console.log(`✅ Palette JSON written to ${options.output}${sampleNote}`);
    } else {
      console.log(json);
    }
  } else {
    const css = emitCss(result.tokens, result.typeScale, sample);
    if (options.output) {
      fs.writeFileSync(options.output, css);
      console.log(`✅ Palette written to ${options.output}${sampleNote}`);
    } else {
      console.log(css);
    }
  }
}

main();
