import { chromium } from 'playwright-core';

const browser = await chromium.launch({
  executablePath: '/root/.cache/ms-playwright/chromium-1194/chrome-linux/chrome',
  args: ['--no-sandbox', '--disable-setuid-sandbox'],
});
const page = await browser.newPage();

await page.setViewportSize({ width: 1200, height: 1500 });
await page.goto('http://localhost:4173', { waitUntil: 'domcontentloaded' });

// Wait for fonts and animation to settle
await page.waitForTimeout(2500);

// Screenshot just the 1080×1350 infographic card
const card = await page.locator('div').filter({ hasText: 'EPISTEMIC SAFETY' }).first();
await page.screenshot({ path: 'infographic.png', clip: { x: 60, y: 0, width: 1080, height: 1350 } });

await browser.close();
console.log('Screenshot saved to infographic.png');
