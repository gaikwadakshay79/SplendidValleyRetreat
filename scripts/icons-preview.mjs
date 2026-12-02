/**
 * Writes the site's icon set (src/data/icons.ts) out the way the
 * icon-set-generator skill delivers one: icons/<name>.svg, icons/style-spec.json
 * and icons/preview.html (every icon at 24 and 48px, on light and dark).
 * Run with `npm run icons:preview`. Needs Node 22.18+ to read the .ts file.
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { iconSpec, icons } from '../src/data/icons.ts';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const out = path.join(root, 'icons');
await fs.mkdir(out, { recursive: true });

const svg = (inner) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${iconSpec.grid} ${iconSpec.grid}" fill="none" stroke="currentColor" stroke-width="${iconSpec.strokeWidth}" stroke-linecap="${iconSpec.strokeLinecap}" stroke-linejoin="${iconSpec.strokeLinejoin}">${inner}</svg>`;

const names = Object.keys(icons);
for (const name of names) await fs.writeFile(path.join(out, `${name}.svg`), `${svg(icons[name])}\n`);

await fs.writeFile(
  path.join(out, 'style-spec.json'),
  `${JSON.stringify({ preset: 'clean', ...iconSpec, colour: 'currentColor', icons: names }, null, 2)}\n`,
);

const cell = (name) => `<figure><div>${svg(icons[name])}</div><div class="big">${svg(icons[name])}</div><figcaption>${name}</figcaption></figure>`;
await fs.writeFile(
  path.join(out, 'preview.html'),
  `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>SVR icon set</title>
<style>
body{margin:0;font:14px/1.4 system-ui,sans-serif}
section{padding:24px 16px}
.light{background:#f6ecd4;color:#0d2a1d}.dark{background:#071a10;color:#e9dfc4}
h2{margin:0 0 16px;font-weight:500}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:12px}
figure{margin:0;display:flex;flex-direction:column;align-items:center;gap:8px;padding:12px;border:1px solid currentColor;border-color:color-mix(in oklab,currentColor 18%,transparent);border-radius:6px}
figure div svg{width:24px;height:24px;display:block}figure .big svg{width:48px;height:48px}
figcaption{font-size:12px;opacity:.75;text-align:center}
</style></head><body>
<section class="light"><h2>${names.length} icons · clean preset · 24 grid · ${iconSpec.strokeWidth} stroke</h2><div class="grid">${names.map(cell).join('')}</div></section>
<section class="dark"><h2>On the site's green</h2><div class="grid">${names.map(cell).join('')}</div></section>
</body></html>
`,
);
console.log(`icons: ${names.length} SVGs, style-spec.json and preview.html in icons/`);
