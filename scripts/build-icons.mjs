/**
 * Everything made from the logo, whose traced shapes are in src/assets/brand/:
 *
 *   public/favicon.svg, favicon.ico (16, 32, 48)   the stag, for browser tabs
 *   public/apple-touch-icon.png, icon-192, icon-512, icon-maskable-512
 *   public/brand/logo.svg, emblem.svg, stag.svg    for anyone linking the logo
 *   public/brand/logo.png                          square, for search engines
 *   public/brand/share.jpg                         1200 x 630 link preview
 *
 * Usage: npm run icons
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const brand = path.join(root, 'src', 'assets', 'brand');
const pub = path.join(root, 'public');
const GREEN = '#05170e';
const GOLD = '#e3b662';

const read = (file) => fs.readFile(path.join(brand, file), 'utf8');
const stag = await read('stag.svg');
const [, vx, vy, vw, vh] = stag.match(/viewBox="([\d.]+) ([\d.]+) ([\d.]+) ([\d.]+)"/).map(Number);
const [, shape] = stag.match(/ d="([^"]+)"/);

/** The stag on a green square. `stroke` thickens the antlers so they hold at 16 px. */
function icon({ pad, radius = 0, stroke = 0 }) {
  const side = Math.max(vw, vh) / (1 - 2 * pad);
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${side.toFixed(1)} ${side.toFixed(1)}">` +
    `<rect width="${side.toFixed(1)}" height="${side.toFixed(1)}" rx="${(side * radius).toFixed(1)}" fill="${GREEN}"/>` +
    `<path transform="translate(${((side - vw) / 2 - vx).toFixed(1)} ${((side - vh) / 2 - vy).toFixed(1)})" fill="${GOLD}" fill-rule="evenodd"` +
    (stroke ? ` stroke="${GOLD}" stroke-width="${stroke}" stroke-linejoin="round"` : '') +
    ` d="${shape}"/></svg>\n`
  );
}

const png = (svg, size) => sharp(Buffer.from(svg), { density: 300 }).resize(size, size).png({ compressionLevel: 9 }).toBuffer();

/** An .ico holding PNG images. */
function ico(images) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);
  const entries = [];
  let offset = 6 + 16 * images.length;
  for (const { size, data } of images) {
    const e = Buffer.alloc(16);
    e.writeUInt8(size, 0);
    e.writeUInt8(size, 1);
    e.writeUInt16LE(1, 4);
    e.writeUInt16LE(32, 6);
    e.writeUInt32LE(data.length, 8);
    e.writeUInt32LE(offset, 12);
    offset += data.length;
    entries.push(e);
  }
  return Buffer.concat([header, ...entries, ...images.map((i) => i.data)]);
}

await fs.mkdir(path.join(pub, 'brand'), { recursive: true });
const write = (file, data) => fs.writeFile(path.join(pub, file), data);

const tab = icon({ pad: 0.05, radius: 0.18, stroke: 2.5 });
await write('favicon.svg', tab);
const tiny = [
  { size: 16, data: await png(icon({ pad: 0.03, radius: 0.18, stroke: 5 }), 16) },
  { size: 32, data: await png(tab, 32) },
  { size: 48, data: await png(tab, 48) },
];
await write('favicon.ico', ico(tiny));
const square = icon({ pad: 0.12, stroke: 1 });
await write('apple-touch-icon.png', await png(square, 180));
await write('icon-192.png', await png(square, 192));
await write('icon-512.png', await png(square, 512));
// Maskable: launchers crop to a circle of 80% of the side, so the stag stays inside it.
await write('icon-maskable-512.png', await png(icon({ pad: 0.22, stroke: 1 }), 512));

for (const file of ['logo.svg', 'emblem.svg', 'stag.svg']) await write(`brand/${file}`, await read(file));

const logo = (width) => sharp(Buffer.from(stripLabel(logoSvg)), { density: 300 }).resize({ width }).png().toBuffer();
const stripLabel = (svg) => svg.replace(/ role="img" aria-label="[^"]*"/, '');
const logoSvg = await read('logo.svg');
await sharp({ create: { width: 600, height: 600, channels: 3, background: GREEN } })
  .composite([{ input: await logo(500) }])
  .png({ compressionLevel: 9, palette: true })
  .toFile(path.join(pub, 'brand', 'logo.png'));

const frame = Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" fill="none" stroke="${GOLD}">` +
    `<path stroke-width="5" d="M70 34h1060a40 40 0 0 0 40 40v482a40 40 0 0 0-40 40H70a40 40 0 0 0-40-40V74a40 40 0 0 0 40-40z"/>` +
    `<path stroke-width="1.5" d="M78 46h1044a42 42 0 0 0 36 36v466a42 42 0 0 0-36 36H78a42 42 0 0 0-36-36V82a42 42 0 0 0 36-36z"/></svg>`,
);
await sharp({ create: { width: 1200, height: 630, channels: 3, background: GREEN } })
  .composite([{ input: frame }, { input: await logo(690) }])
  .jpeg({ quality: 88, mozjpeg: true })
  .toFile(path.join(pub, 'brand', 'share.jpg'));

console.log('Wrote the favicons, app icons, brand SVGs, brand/logo.png and brand/share.jpg');
