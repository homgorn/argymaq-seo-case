/**
 * Свежий фетч argymaq.kg: скриншоты desktop + mobile страниц.
 * Доказывает, что аудит актуален; скриншоты уходят в work/fetch-2026-11-16/
 */
import { chromium } from 'playwright-core';
import { mkdirSync } from 'fs';
import { join } from 'path';

const BASE = 'https://argymaq.kg';
const PAGES = [
  { path: '/', name: 'home' },
  { path: '/our-tours/', name: 'tours' },
  { path: '/1-day-horseback-riding-tour-in-karakol-gorge/', name: 'tour-1-day' },
  { path: '/guesthouse-and-yurt-camp/', name: 'guesthouse' },
  { path: '/airport-pickup/', name: 'airport' },
];

const OUT = 'H:/susa ai 500/argymaq.kg/work/fetch-2026-11-16';
mkdirSync(OUT, { recursive: true });

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const browser = await chromium.launch({ executablePath: chromePath, headless: true });

for (const [name, viewport] of [['desktop', { width: 1280, height: 800 }], ['mobile', { width: 390, height: 844 }]]) {
  for (const p of PAGES) {
    const page = await browser.newPage({ viewport });
    const errors = [];
    page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
    page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));

    try {
      await page.goto(BASE + p.path, { waitUntil: 'networkidle', timeout: 60000 });
    } catch (e) {
      errors.push('goto: ' + e.message);
    }

    const shot = join(OUT, `${name}-${p.name}.png`);
    await page.screenshot({ path: shot, fullPage: true });
    console.log(`${name.padEnd(7)} ${p.path.padEnd(46)} errors=${errors.length} -> ${shot}`);
    await page.close();
  }
}

await browser.close();