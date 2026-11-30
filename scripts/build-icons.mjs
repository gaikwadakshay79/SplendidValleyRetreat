/**
 * Brand icons, built from src/components/brand/Mark.tsx's shapes: favicon.svg and
 * .ico, the iOS and app icons, and brand/logo.png for structured data.
 *
 * Usage: npm run icons
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pub = path.join(root, 'public');
const PAPER = '#05170e';
const INK = '#f6f0e0';
const GOLD = '#e3b662';

const source = await fs.readFile(path.join(root, 'src', 'components', 'brand', 'Mark.tsx'), 'utf8');
const [sunRays, sun, peaks, snow, pine] = [...source.matchAll(/ d="([^"]+)"/g)].map((match) => match[1]);

const mark = (ink, full) =>
  `<g fill="none" stroke-linecap="round" stroke-linejoin="round">` +
  `<path d="${sunRays}" stroke="${GOLD}" stroke-width="2.4"/><path d="${sun}" fill="${GOLD}"/>` +
  `<path d="${peaks}" stroke="${ink}" stroke-width="${full ? 3 : 4.5}"/>` +
  (full ? `<path d="${snow}" stroke="${ink}" stroke-width="2"/><path d="${pine}" fill="${ink}"/>` : '') +
  `</g>`;

/** A square icon. Small icons leave out the pine and the snow line. */
function icon({ bg, ink, pad, radius = 0, full = false }) {
  const w = full ? 120 : 98;
  const side = w / (1 - 2 * pad);
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${side.toFixed(1)} ${side.toFixed(1)}">` +
    `<rect width="${side}" height="${side}" rx="${side * radius}" fill="${bg}"/>` +
    `<g transform="translate(${((side - w) / 2).toFixed(1)} ${((side - 54) / 2).toFixed(1)})">${mark(ink, full)}</g></svg>\n`
  );
}

const png = (svg, size) => sharp(Buffer.from(svg), { density: 384 }).resize(size, size).png({ compressionLevel: 9 }).toBuffer();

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
const tab = icon({ bg: PAPER, ink: INK, pad: 0.08, radius: 0.2 });
await fs.writeFile(path.join(pub, 'favicon.svg'), tab);
await fs.writeFile(
  path.join(pub, 'favicon.ico'),
  ico(await Promise.all([16, 32, 48].map(async (size) => ({ size, data: await png(tab, size) })))),
);
const square = icon({ bg: PAPER, ink: INK, pad: 0.14 });
await fs.writeFile(path.join(pub, 'apple-touch-icon.png'), await png(square, 180));
await fs.writeFile(path.join(pub, 'icon-192.png'), await png(square, 192));
await fs.writeFile(path.join(pub, 'icon-512.png'), await png(square, 512));
await fs.writeFile(path.join(pub, 'icon-maskable-512.png'), await png(icon({ bg: PAPER, ink: INK, pad: 0.22 }), 512));
await fs.writeFile(path.join(pub, 'brand', 'logo.png'), await png(icon({ bg: '#ffffff', ink: PAPER, pad: 0.08, full: true }), 512));
console.log('Wrote the favicons, app icons and brand/logo.png');
