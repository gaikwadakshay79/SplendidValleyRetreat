// Shared pieces for every flyer: fonts, page frame, fireworks, confetti, price, offerings, footer.
const fs = require('fs');
const path = require('path');
const E = require('./event.json');

// Paths as seen from the generated pages in out/pages/.
const LOGO = '../../../public/brand/logo.svg';
const PHOTOS = '../../../media/originals';
const ART = '../../art';
const FONTS = '../../node_modules';

const W = 1080;
const H = 1350;

// Letters come from each font. The ₹ sign sits in a separate "latin-ext" file that some fonts do not have;
// those fall back to another font for that one sign.
const LATIN = 'U+0000-00FF,U+2000-206F,U+2122,U+2212';
const EXTENDED = 'U+0100-02BA,U+20A0-20C0';
const DEVANAGARI = 'U+0900-097F';
const face = (name, file, range, weight = '400') =>
  `@font-face{font-family:${name};src:url(${FONTS}/${file}) format("woff2");font-weight:${weight};unicode-range:${range}}`;
const FACES = {
  Lil: 'lilita-one',
  Pac: 'pacifico',
  Shr: 'shrikhand',
  Ban: 'bangers',
  Rig: 'righteous',
  Neo: 'tilt-neon',
  Lim: 'limelight',
  Ant: 'anton',
  Tit: 'titan-one',
  Roz: 'rozha-one',
  Beb: 'bebas-neue',
  Prs: 'press-start-2p',
  Cav: 'caveat',
  Aud: 'audiowide',
  Daf: 'mr-dafoe',
  Pla: 'playfair-display',
  Alf: 'alfa-slab-one',
};
const fonts = [
  face('Geo', '@fontsource-variable/anek-latin/files/anek-latin-latin-wght-normal.woff2', LATIN, '100 900'),
  face('Geo', '@fontsource-variable/anek-latin/files/anek-latin-latin-ext-wght-normal.woff2', EXTENDED, '100 900'),
  face('Dev', '@fontsource/rozha-one/files/rozha-one-devanagari-400-normal.woff2', DEVANAGARI),
  face('Unf', '@fontsource/unifrakturcook/files/unifrakturcook-latin-700-normal.woff2', LATIN, '700'),
  ...Object.entries(FACES).flatMap(([name, pkg]) =>
    [
      ['latin', LATIN],
      ['latin-ext', EXTENDED],
    ]
      .map(([set, range]) => [`@fontsource/${pkg}/files/${pkg}-${set}-400-normal.woff2`, range])
      .filter(([file]) => fs.existsSync(path.join(__dirname, 'node_modules', file)))
      .map(([file, range]) => face(name, file, range)),
  ),
].join('');

const CSS = `<style>${fonts}*{box-sizing:border-box;margin:0;padding:0}body{font-family:Geo;font-weight:450;font-variant-numeric:lining-nums;position:relative;overflow:hidden}.a{position:absolute}.t{position:absolute;left:0;right:0;text-align:center;white-space:nowrap;line-height:1}.g{position:absolute;display:flex;flex-wrap:wrap}.g i{display:block;margin:0 auto 6px}.g i svg{display:block}.g b{display:block;text-align:center;line-height:1.1;font-weight:600;text-wrap:balance}</style>`;

const page = (background, color, body) =>
  `<!doctype html><meta charset=utf8>${CSS}<body style="width:${W}px;height:${H}px;background:${background};color:${color}">${body}`;

// Icons: a file in flyers/icons/ wins, otherwise the site's own icons/ folder is used.
const icon = name => {
  const file = [path.join(__dirname, 'icons'), path.join(__dirname, '../icons')].map(d => path.join(d, `${name}.svg`)).find(f => fs.existsSync(f));
  if (!file) throw new Error(`event.json asks for the icon "${name}", but there is no ${name}.svg in flyers/icons/ or icons/`);
  return fs.readFileSync(file, 'utf8').trim();
};
const OFF = E.offerings.map(o => [icon(o.icon), o.label]);

// Fixed random numbers, so a flyer comes out the same every time.
let sd = 7;
const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
let q2 = 11;
const R = () => (q2 = (q2 * 48271) % 2147483647) / 2147483647;

const svg = (b, x = '') => `<svg class=a style="left:0;top:0;${x}" width=${W} height=${H} viewBox="0 0 ${W} ${H}">${b}</svg>`;

// one firework at x,y with radius R: fine tapering rays ending in sparks, with a slight droop
const burst = (x, y, R, cols, n = 46) => {
  let o = '';
  for (let i = 0; i < n; i++) {
    const a = (i / n) * 6.2832 + rnd() * 0.09,
      q = R * (i % 3 == 0 ? 0.62 : 1) * (0.82 + rnd() * 0.2),
      c = cols[i % cols.length],
      g = ((q * q) / R) * 0.1,
      p = t => [(x + Math.cos(a) * q * t).toFixed(1), (y + Math.sin(a) * q * t + g * t * t).toFixed(1)],
      [x1, y1] = p(0.3),
      [x2, y2] = p(0.66),
      [x3, y3] = p(0.9),
      [x4, y4] = p(1);
    o += `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${c}" stroke-width="${R * 0.008}" opacity=".45"/><path d="M${x2} ${y2}L${x3} ${y3}" stroke="${c}" stroke-width="${R * 0.014}" opacity=".9"/><circle cx="${x4}" cy="${y4}" r="${R * (0.01 + rnd() * 0.012)}" fill="${c}"/>`;
  }
  return `<g stroke-linecap="round" fill="none">${o}</g>`;
};

// n pieces of confetti between y0 and y1; clear(x,y) returns true where none should fall
const C = ['#ffd23f', '#ff2f92', '#22d3ee', '#fff3c4', '#ff7a1a', '#b266ff'];
const conf = (W, H, n, y0, y1, clear) => {
  let o = '';
  for (let i = 0; i < n; i++) {
    const x = R() * W,
      y = y0 + R() * (y1 - y0);
    if (clear(x, y)) continue;
    const s = 7 + R() * 15,
      c = C[i % 6],
      a = R() * 360;
    o +=
      i % 5 == 0
        ? `<path d="M0 0c${s} ${-s} ${s * 1.4} ${s} ${s * 2.4} 0s${s * 1.5} ${s} ${s * 2.6} ${-s * 0.3}" transform="translate(${x} ${y}) rotate(${a})" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`
        : i % 5 == 1
          ? `<circle cx="${x}" cy="${y}" r="${s * 0.35}" fill="${c}"/>`
          : `<rect width="${s}" height="${s * (0.35 + R() * 0.5)}" transform="translate(${x} ${y}) rotate(${a}) skewX(${R() * 30})" fill="${c}"/>`;
  }
  return o;
};

// disco light beams from the two top corners
const beams = (W, H) => {
  let o = '';
  [
    [0, -40, ['#ff2fd0', '#22d3ee', '#ffb01f'], 1],
    [W, -40, ['#ffb01f', '#8b5cff', '#ff2fd0'], -1],
  ].forEach(([x, y, cs, d]) =>
    cs.forEach((c, i) => {
      const a = (0.22 + i * 0.36) * d,
        L = H * 0.75,
        w = 0.075,
        px = t => [x + Math.sin(t) * L, y + Math.cos(t) * L].join(' ');
      o += `<path d="M${x} ${y}L${px(a - w)}L${px(a + w)}Z" fill="url(#b${c.slice(1)})"/>`;
    }),
  );
  return `<svg class=a style="left:0;top:0;mix-blend-mode:screen;filter:blur(7px)" width=${W} height=${H}><defs>${[...new Set(['#ff2fd0', '#22d3ee', '#ffb01f', '#8b5cff'])].map(c => `<radialGradient id="b${c.slice(1)}" gradientUnits="userSpaceOnUse" cx="${W / 2}" cy="0" r="${H * 0.75}"><stop offset="0" stop-color="${c}" stop-opacity=".85"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`).join('')}</defs>${o}</svg>`;
};

// sun rays behind a headline
const ray = (cx, cy, n, c, R0 = 1600) =>
  Array.from({ length: n }, (_, i) => {
    const a = (i * 2 * Math.PI) / n,
      d = Math.PI / n / 1;
    return `<path d="M${cx} ${cy}L${cx + Math.cos(a) * R0} ${cy + Math.sin(a) * R0}L${cx + Math.cos(a + d) * R0} ${cy + Math.sin(a + d) * R0}Z" fill="${c}"/>`;
  }).join('');

const wa = s =>
  `<svg width=${s} height=${s} viewBox="0 0 24 24" fill=none stroke=currentColor stroke-width=1.7 stroke-linecap=round stroke-linejoin=round style="vertical-align:-.12em"><path d="M3.5 20.5l1.2-4.2a8.5 8.5 0 1 1 3.2 3.1z"/><path d="M9 8.2c-.4 3.4 3.4 7 6.6 6.8l.8-1.8-2.2-1.1-1 1c-1.200-.5-2-1.300-2.500-2.500l1-1-1-2.200z"/></svg>`;

// offerings as an icon grid: y, ic (icon px), f (font px), c (icon colours), disc (icons on coloured circles)
// a short last row sits in the middle
const off = (o, cols = o.cols || (OFF.length < 9 ? 4 : OFF.length < 11 ? 5 : OFF.length < 13 ? 6 : 7)) =>
  `<div class=g style="left:${o.x ?? 28}px;width:${o.w ?? 1024}px;top:${o.y}px;justify-content:center;gap:${o.gap || 16}px 6px;${o.st || ''}">${OFF.map(
    ([s, t], i) => {
      const c = o.c[i % o.c.length];
      return `<div style="width:calc((100% - ${(cols - 1) * 6}px) / ${cols})"><i style="width:${o.ic}px;height:${o.ic}px;${o.disc ? `border-radius:50%;padding:${o.ic * 0.2}px;background:${c};color:${o.ink || '#1d0730'}` : `color:${c}`};${o.ist || ''}">${s}</i><b style="font-size:${o.f || 25}px">${t}</b></div>`;
    },
  ).join('')}</div>`;

// offerings as a list, one per line
const list = o =>
  `<div class=a style="left:${o.x}px;top:${o.y}px;width:${o.w}px;display:grid;grid-template-columns:${o.cols || '1fr 1fr'};gap:${o.gap}px 24px">${OFF.map(([s, t], i) => `<div style="display:flex;align-items:center;gap:14px;font-size:${o.f}px;font-weight:600;line-height:1.05;white-space:nowrap"><span style="flex:none;width:${o.ic}px;height:${o.ic}px;color:${o.c}">${s}</span>${t}</div>`).join('')}</div>`;

// price with the * and "onwards": st (position), s (size), ff (font), c (colour), fx (extra css)
const price = o =>
  `<div class=${o.cls || 't'} style="${o.st}"><span style="font:400 ${o.s}px/1 ${o.ff};color:${o.c};${o.fx || ''}">${E.price}</span><span style="font:700 ${o.s * 0.5}px/1 Geo;color:${o.c};vertical-align:.5em;margin-left:.08em">*</span><span style="font-size:${o.s * 0.36}px;font-weight:650;margin-left:${o.s * 0.06}px">onwards</span></div>`;

const note = (y, c, x = '') => `<div class=t style="top:${y}px;font-size:25px;font-weight:500;color:${c};${x}">${E.note}</div>`;

// footer: phones (two in a row), place, last line
const foot = (bg, c) =>
  `<div class=a style="left:0;right:0;top:1172px;height:178px;background:${bg};color:${c};display:flex;flex-direction:column;justify-content:center;align-items:center;white-space:nowrap;line-height:1"><div style="display:grid;grid-template-columns:auto auto;gap:4px 56px;font-size:46px;font-weight:800;letter-spacing:-.005em">${E.phones.map(p => `<span>${wa(42)} ${p}</span>`).join('')}</div><div style="font-size:32px;font-weight:700;margin-top:6px">${E.place}</div><div style="font-size:23px;font-weight:500;margin-top:4px">${E.lastLine.replace(' | ', ' &nbsp;|&nbsp; ')}</div></div>`;

const logo = (x, y, w, badge) =>
  badge
    ? `<div class=a style="left:${x - 22}px;top:${y - 18}px;width:${w + 44}px;height:${w * 0.653 + 36}px;border-radius:18px;background:${badge}"></div><img class=a src=${LOGO} style="left:${x}px;top:${y}px;width:${w}px">`
    : `<img class=a src=${LOGO} style="left:${x}px;top:${y}px;width:${w}px">`;

module.exports = { E, W, H, LOGO, PHOTOS, ART, OFF, R, page, svg, burst, conf, beams, ray, off, list, price, note, foot, logo };
