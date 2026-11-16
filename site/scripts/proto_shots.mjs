/**
 * Скриншоты прототипа редизайна argymaq.kg.
 * Запуск: node scripts/proto_shots.mjs
 */
import { chromium } from 'playwright-core';
import { pathToFileURL } from 'url';

const SRC = 'H:/susa ai 500/argymaq.kg/preview/index.html';
const OUT = 'H:/susa ai 500/argymaq.kg/work/proto';

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const browser = await chromium.launch({ executablePath: chromePath, headless: true });

for (const [name, viewport] of [['desktop', { width: 1400, height: 900 }], ['mobile', { width: 390, height: 844 }]]) {
  const page = await browser.newPage({ viewport });
  await page.goto(pathToFileURL(SRC).href, { waitUntil: 'networkidle', timeout: 60000 });
  await page.screenshot({ path: `${OUT}/${name}-top.png`, fullPage: false });
  await page.screenshot({ path: `${OUT}/${name}-full.png`, fullPage: true });
  console.log(`shots written for ${name}`);
  await page.close();
}

await browser.close();