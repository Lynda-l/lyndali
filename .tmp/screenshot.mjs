import puppeteer from '/Users/lynda/Downloads/Website design/node_modules/puppeteer/lib/esm/puppeteer/puppeteer.js';

// Try to find an existing Chrome/Chromium
import { execSync } from 'child_process';
import path from 'path';

const browser = await puppeteer.launch({
  headless: true,
  executablePath: '/Applications/Firefox.app/Contents/MacOS/firefox',
  args: ['--no-sandbox']
});

const page = await browser.newPage();
await page.setViewport({ width: 1200, height: 900 });
await page.goto('file:///Users/lynda/Downloads/Website design/index.html', { waitUntil: 'networkidle0' });
await page.screenshot({ path: '/Users/lynda/Downloads/Website design/screenshot.png', fullPage: true });
await browser.close();
console.log('done');
