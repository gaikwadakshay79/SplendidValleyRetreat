// Exports the brochure in three forms:
//   Splendid-Valley-Retreat-Brochure.pdf        for phones and WhatsApp: one picture a page,
//                                               with the links kept, so it opens at once
//   Splendid-Valley-Retreat-Brochure-print.pdf  vector, for a print shop
//   pages/page-N.jpg                            each page as an image, for WhatsApp or Instagram
//
//   node brochure/tools/export-pdf.mjs
//
// Needs playwright-core and Google Chrome, and Python 3 with Pillow and pikepdf.
// Set PYTHON to use a Python other than python3.
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';
import { mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { spawnSync } from 'node:child_process';

// require() so a global install works too (NODE_PATH=$(npm root -g)).
const { chromium } = createRequire(import.meta.url)('playwright-core');

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const url = pathToFileURL(join(root, 'index.html')).href;
const browser = await chromium.launch({ channel: 'chrome' });

// 1. Vector PDF for print.
const printPath = join(root, 'Splendid-Valley-Retreat-Brochure-print.pdf');
const page = await browser.newPage({ viewport: { width: 900, height: 900 } });
await page.goto(url, { waitUntil: 'networkidle' });
await page.waitForSelector('html[data-framed]');
await page.pdf({ path: printPath, width: '794px', height: '794px', printBackground: true, preferCSSPageSize: true });
console.log('wrote Splendid-Valley-Retreat-Brochure-print.pdf');

// 2. Page images, and where each link sits on its page.
const out = join(root, 'pages');
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
const shot = await browser.newPage({ viewport: { width: 900, height: 900 }, deviceScaleFactor: 2 });
await shot.goto(url, { waitUntil: 'networkidle' });
await shot.waitForSelector('html[data-framed]');
const pages = await shot.$$('.page');
const links = [];
for (const [i, el] of pages.entries()) {
  await el.screenshot({ path: join(out, `page-${i + 1}.png`) });
  links.push(await el.evaluate((p) => {
    const box = p.getBoundingClientRect();
    return [...p.querySelectorAll('a[href]')].map((a) => {
      const r = a.getBoundingClientRect();
      return { href: a.href, x: r.left - box.left, y: r.top - box.top, w: r.width, h: r.height };
    });
  }));
}
await browser.close();
const linksPath = join(out, 'links.json');
writeFileSync(linksPath, JSON.stringify(links));

// 3. The phone PDF, built from the page images.
const r = spawnSync(process.env.PYTHON ?? 'python3', [join(root, 'tools', 'flatten.py'), out, join(root, 'Splendid-Valley-Retreat-Brochure.pdf')], { stdio: 'inherit' });
rmSync(linksPath);
if (r.status !== 0) process.exit(r.status ?? 1);
