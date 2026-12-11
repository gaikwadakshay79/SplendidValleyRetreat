// Prints brochure/index.html to brochure/Splendid-Valley-Retreat-Brochure.pdf,
// and with --png also saves each page as a PNG (for WhatsApp or Instagram).
//
//   node brochure/tools/export-pdf.mjs [--png]
//
// Needs Playwright with Chromium, installed locally or globally.
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';
import { mkdirSync } from 'node:fs';

// require() so a global install works too (NODE_PATH=$(npm root -g)).
const { chromium } = createRequire(import.meta.url)('playwright');

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const url = pathToFileURL(join(root, 'index.html')).href;
const wantPng = process.argv.includes('--png');

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 900, height: 900 } });
await page.goto(url, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);

await page.pdf({
  path: join(root, 'Splendid-Valley-Retreat-Brochure.pdf'),
  width: '794px',
  height: '794px',
  printBackground: true,
  preferCSSPageSize: true,
});
// Linearize ("fast web view") so phones show page 1 before the whole file arrives.
// Needs pikepdf (pip install pikepdf); skipped when it is not installed.
const { spawnSync } = await import('node:child_process');
const pdfPath = join(root, 'Splendid-Valley-Retreat-Brochure.pdf');
const lin = spawnSync('python3', ['-c', 'import sys,pikepdf;p=pikepdf.open(sys.argv[1],allow_overwriting_input=True);p.remove_unreferenced_resources();p.save(sys.argv[1],linearize=True,compress_streams=True,object_stream_mode=pikepdf.ObjectStreamMode.generate)', pdfPath], { stdio: 'inherit' });
console.log('wrote Splendid-Valley-Retreat-Brochure.pdf' + (lin.status === 0 ? ' (linearized)' : ''));

if (wantPng) {
  const out = join(root, 'pages');
  mkdirSync(out, { recursive: true });
  const shot = await browser.newPage({ viewport: { width: 900, height: 900 }, deviceScaleFactor: 2 });
  await shot.goto(url, { waitUntil: 'networkidle' });
  await shot.evaluate(() => document.fonts.ready);
  const pages = await shot.$$('.page');
  for (const [i, el] of pages.entries()) {
    await el.screenshot({ path: join(out, `page-${i + 1}.png`) });
  }
  console.log(`wrote ${pages.length} PNGs to pages/`);
}
await browser.close();
