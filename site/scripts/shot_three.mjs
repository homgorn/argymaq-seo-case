import { chromium } from 'playwright-core';
import { pathToFileURL } from 'url';
import { join, resolve } from 'path';

const DIR = 'H:/susa ai 500/argymaq.kg/preview';
const OUT = 'H:/susa ai 500/argymaq.kg/work/proto';
const PAGES = ['index.html', 'v2-poster.html', 'v3-swissyard.html'];

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const browser = await chromium.launch({ executablePath: chromePath, headless: true });

for (const file of PAGES) {
  const src = pathToFileURL(join(DIR, file)).href;
  const base = file.replace('.html', '');
  for (const [theme, viewport] of [['desktop', { width: 1400, height: 900 }], ['mobile', { width: 390, height: 844 }]]) {
    const page = await browser.newPage({ viewport });
    await page.goto(src, { waitUntil: 'networkidle', timeout: 60000 });
    await page.screenshot({ path: join(OUT, `${theme}-${base}.png`), fullPage: true });
    console.log(`ok ${theme}-${base}.png`);
    await page.close();
  }
}

await browser.close();