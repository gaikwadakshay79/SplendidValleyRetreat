// Draws the big 3D word from event.json ("big") in gold, foil balloon and disco ball styles.
// Run "npm run art" after changing that word, then "npm run flyers". Fonts must be .ttf files in this folder.
const fs = require('fs');
const http = require('http');
const path = require('path');
const { chromium } = require('playwright');
const { big } = require('../event.json');

const kit = path.join(__dirname, '..');
const STYLES = { gold: 'rozha-one.ttf', foil: 'titan-one.ttf', disco: 'lilita-one.ttf' };
const TYPES = { '.js': 'text/javascript', '.mjs': 'text/javascript', '.html': 'text/html' };
// three.js fetches its font reader from the internet; use the installed copy instead.
const FONT_READER =
  "export * from '/node_modules/opentype.js/dist/opentype.mjs';import * as o from '/node_modules/opentype.js/dist/opentype.mjs';export default o.default||o;";

(async () => {
  let font;
  const server = http.createServer((req, res) => {
    const url = req.url.split('?')[0];
    if (url === '/font-reader.js') return res.writeHead(200, { 'content-type': 'text/javascript' }).end(FONT_READER);
    const file = url === '/font.ttf' ? path.join(__dirname, font) : path.join(kit, path.normalize(url));
    if (!fs.existsSync(file)) return res.writeHead(404).end();
    let body = fs.readFileSync(file);
    if (url.endsWith('TTFLoader.js')) body = String(body).replace(/https:[^']*opentype[^']*/, '/font-reader.js');
    res.writeHead(200, { 'content-type': TYPES[path.extname(file)] || 'application/octet-stream' }).end(body);
  });
  await new Promise(done => server.listen(0, '127.0.0.1', done));
  const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  try {
    const page = await browser.newPage({ viewport: { width: 2160, height: 1000 } });
    page.on('pageerror', e => console.log(e.message));
    for (const style of Object.keys(STYLES)) {
      font = STYLES[style];
      await page.goto(`http://127.0.0.1:${server.address().port}/art/scene.html?style=${style}&text=${encodeURIComponent(big)}`);
      await page.waitForFunction('window.done', null, { timeout: 20000 });
      await page.screenshot({ path: path.join(__dirname, `${style}.png`), omitBackground: true });
      console.log(`ok    ${style}.png`);
    }
  } finally {
    await browser.close();
    server.close();
  }
})().catch(e => {
  console.error(e.message);
  process.exit(1);
});
