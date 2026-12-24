// Turns designs.js into pictures. npm run flyers makes them all, an overview sheet and a zip;
// "npm run flyers 3 12" makes only those two, for a quick look.
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const { chromium } = require('playwright');
const { E, W, H } = require('./lib');
const designs = require('./designs');

const wanted = process.argv.slice(2).map(n => n.padStart(2, '0'));
const names = Object.keys(designs).filter(n => !wanted.length || wanted.includes(n.slice(0, 2)));
const pages = path.join(__dirname, 'out/pages');
const out = path.join(__dirname, 'out', E.slug);
fs.mkdirSync(pages, { recursive: true });
fs.mkdirSync(out, { recursive: true });

// Runs in the page: lists text that is wider than the flyer, which happens when a new headline is longer than the old one.
const problems = async w => {
  await document.fonts.ready;
  const found = [];
  const texts = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (texts.nextNode()) {
    const text = texts.currentNode.textContent.trim();
    if (!text || !texts.currentNode.parentElement.checkVisibility()) continue;
    const range = document.createRange();
    range.selectNodeContents(texts.currentNode);
    const b = range.getBoundingClientRect();
    if (b.left < 0 || b.right > w) found.push(`runs off the flyer: "${text}"`);
  }
  return found;
};

(async () => {
  const browser = await chromium.launch();
  const shoot = async (name, html, file, width, height, scale) => {
    const source = path.join(pages, `${name}.html`);
    fs.writeFileSync(source, html);
    const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: scale });
    const missing = [];
    page.on('requestfailed', r => missing.push(`file missing: ${r.url()}`));
    await page.goto(`file://${source}`);
    const found = [...(await page.evaluate(problems, width)), ...missing];
    await page.screenshot({ path: file, type: 'jpeg', quality: 92 });
    await page.close();
    console.log(found.length ? `CHECK ${name}\n   ${found.join('\n   ')}` : `ok    ${name}`);
  };

  const queue = [...names];
  const worker = async () => {
    for (let name; (name = queue.shift()); ) await shoot(name, designs[name], path.join(out, `${name}.jpg`), W, H, 2);
  };
  await Promise.all([worker(), worker(), worker()]);

  if (!wanted.length) {
    const rows = Math.ceil(names.length / 5);
    const cells = names.map(n => `<div><img src="../${E.slug}/${n}.jpg"><p>${n}</p></div>`).join('');
    await shoot(
      'overview',
      `<!doctype html><meta charset=utf8><style>*{margin:0}body{width:1300px;background:#fff;display:grid;grid-template-columns:repeat(5,240px);gap:16px;padding:18px;box-sizing:border-box;justify-content:center;font:16px/22px sans-serif}img{width:240px;display:block}</style>${cells}`,
      path.join(out, 'overview.jpg'),
      1300,
      rows * 338 + 20,
      2,
    );
    const zip = `${E.slug}.zip`;
    fs.rmSync(path.join(out, zip), { force: true });
    execFileSync('zip', ['-q', zip, ...names.map(n => `${n}.jpg`), 'overview.jpg'], { cwd: out });
  }
  await browser.close();
  console.log(`\nSaved in ${path.relative(process.cwd(), out)}/`);
})().catch(e => {
  console.error(e);
  process.exit(1);
});
