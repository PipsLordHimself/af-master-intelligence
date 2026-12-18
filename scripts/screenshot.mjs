#!/usr/bin/env node
/** screenshot.mjs -- Playwright screenshots at device matrix

Usage:
  node scripts/screenshot.mjs <url> [outDir] [--browser chromium|firefox|webkit] [--channel <channel>]

Default browser: bundled Chromium. Pass --browser to select a bundled browser, or
--channel to use a locally installed Chrome/Edge channel instead.

Fails (exit 1) on any console error, page error, or failed network request.
*/

import fs from 'fs';
import path from 'path';

async function main() {
  const args = process.argv.slice(2);

  let browserName = 'chromium';
  let channel = undefined;
  const positional = [];
  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg === '--browser' && i + 1 < args.length) {
      const value = args[++i];
      if (!['chromium', 'firefox', 'webkit'].includes(value)) {
        console.error(`❌ --browser must be chromium, firefox, or webkit (got: ${value})`);
        process.exit(2);
      }
      browserName = value;
    } else if (arg === '--channel' && i + 1 < args.length) {
      channel = args[++i];
    } else if (arg.startsWith('--') && arg !== '--help' && arg !== '-h') {
      console.error(`❌ Unknown option: ${arg}`);
      process.exit(2);
    } else if (arg === '--help' || arg === '-h') {
      console.log(`
Usage: node scripts/screenshot.mjs <url> [outDir] [--browser chromium|firefox|webkit] [--channel <channel>]

Default browser: bundled Chromium.

Examples:
  node scripts/screenshot.mjs https://your-site.com ./screenshots
  node scripts/screenshot.mjs https://your-site.com ./screenshots --browser firefox
  node scripts/screenshot.mjs https://your-site.com ./screenshots --channel msedge
`);
      process.exit(0);
    } else {
      positional.push(arg);
    }
  }

  const url = positional[0];
  const outDir = positional[1] || 'screenshots';

  if (!url) {
    console.error('Usage: node scripts/screenshot.mjs <url> [outDir] [--browser chromium|firefox|webkit] [--channel <channel>]');
    process.exit(1);
  }

  let playwright;
  try {
    const mod = await import('playwright');
    playwright = mod.default || mod;
  } catch {
    console.error('❌ Playwright not installed. Run: npm i -D playwright');
    process.exit(1);
  }

  const devices = [
    { name: 'phone-small', viewport: { width: 360, height: 640 }, isMobile: true, hasTouch: true },
    { name: 'phone-modern', viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true },
    { name: 'tablet', viewport: { width: 768, height: 1024 }, isMobile: false, hasTouch: false },
    { name: 'laptop', viewport: { width: 1280, height: 800 } },
    { name: 'desktop', viewport: { width: 1440, height: 900 } },
    { name: 'touch', viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true },
    { name: 'reduced-motion', viewport: { width: 1280, height: 800 }, reducedMotion: 'reduce' },
  ];

  const launchOptions = { headless: true };
  if (channel) launchOptions.channel = channel;

  const browser = await playwright[browserName].launch(launchOptions);
  const errors = [];

  if (!fs.existsSync(outDir)) {
    fs.mkdirSync(outDir, { recursive: true });
  }

  for (const device of devices) {
    const context = await browser.newContext({
      viewport: device.viewport,
      isMobile: device.isMobile,
      hasTouch: device.hasTouch,
      reducedMotion: device.reducedMotion,
      colorScheme: 'light',
    });

    // Fail on failed network requests.
    context.on('requestfailed', (request) => {
      errors.push({
        device: device.name,
        error: `failed request: ${request.url()} (${request.failure?.errorText || 'unknown'})`,
      });
    });

    const page = await context.newPage();

    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        errors.push({ device: device.name, error: `console error: ${msg.text()}` });
      }
    });
    page.on('pageerror', (err) => {
      errors.push({ device: device.name, error: `page error: ${err.message}` });
    });

    try {
      await page.goto(url, { waitUntil: 'networkidle', timeout: 30000 });

      // Light mode
      await page.screenshot({
        path: path.join(outDir, `${device.name}-light.png`),
        fullPage: true,
      });

      // Dark mode
      await page.emulateMedia({ colorScheme: 'dark' });
      await page.waitForTimeout(200);
      await page.screenshot({
        path: path.join(outDir, `${device.name}-dark.png`),
        fullPage: true,
      });

      console.log(`✅ ${device.name} (${device.viewport.width}x${device.viewport.height})`);
    } catch (err) {
      console.error(`❌ ${device.name}: ${err.message}`);
      errors.push({ device: device.name, error: err.message });
    } finally {
      await context.close();
    }
  }

  await browser.close();

  if (errors.length > 0) {
    console.error('\n❌ SCREENSHOT ERRORS:');
    for (const e of errors) {
      console.error(`  ${e.device}: ${e.error}`);
    }
    process.exit(1);
  } else {
    console.log(`\n✅ Screenshots saved to ${outDir}/`);
    process.exit(0);
  }
}

main().catch((err) => {
  console.error('Fatal error:', err);
  process.exit(1);
});
