import puppeteer from 'puppeteer';
const browser = await puppeteer.launch({ headless: true });
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 2 });
await page.goto('http://localhost:5173', { waitUntil: 'networkidle0', timeout: 10000 });

// Scroll slowly through the entire page to trigger all whileInView animations
await page.evaluate(async () => {
  const delay = (ms) => new Promise(r => setTimeout(r, ms));
  const height = document.body.scrollHeight;
  for (let i = 0; i <= height; i += 200) {
    window.scrollTo(0, i);
    await delay(80);
  }
  // Stay at bottom briefly
  window.scrollTo(0, height);
  await delay(500);
  // Back to top
  window.scrollTo(0, 0);
  await delay(300);
});

await page.screenshot({ path: 'preview-top.png', clip: { x: 0, y: 0, width: 1440, height: 900 } });
await page.screenshot({ path: 'preview-full.png', fullPage: true });

// Screenshot bottom half
const bodyHeight = await page.evaluate(() => document.body.scrollHeight);
const bottomY = Math.max(0, bodyHeight - 1800);
await page.screenshot({ path: 'preview-bottom.png', clip: { x: 0, y: bottomY, width: 1440, height: 1800 } });

await browser.close();
console.log('done');
