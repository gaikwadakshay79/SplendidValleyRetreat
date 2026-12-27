// The flyers, one block each. Words shared by all of them come from event.json (E.festival, E.date, E.big ...);
// headlines that belong to one idea ("NOW BOARDING", "First sunrise of") are written in its block.
// page(background, text colour, content) makes a 1080 x 1350 flyer; text is placed by its "top" in px.
// The footer starts at 1172, so keep everything else above about 1162.
const { E, W, H, LOGO, PHOTOS, ART, R, page, svg, conf, beams, ray, off, list, price, note, foot, logo } = require('./lib');
const designs = {};

// 1. black and gold glam
{
  const bal = (x, y, r, a, b, c) =>
    `<path d="M${x} ${y + r * 1.2}q${r * 0.25} ${r} ${-r * 0.1} ${r * 2.2}" stroke="#d9a84a" stroke-width="2.500" fill="none"/><path d="M${x} ${y + r * 1.12}l${-r * 0.11} ${r * 0.16}h${r * 0.22}z" fill="${c}"/><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 1.16}" fill="url(#${a})"/><ellipse cx="${x - r * 0.36}" cy="${y - r * 0.5}" rx="${r * 0.2}" ry="${r * 0.32}" transform="rotate(28 ${x - r * 0.36} ${y - r * 0.5})" fill="#fff" opacity="${b}"/>`;
  let gl = '';
  for (let i = 0; i < 900; i++) {
    const y = Math.pow(R(), 2.1) * 760,
      x = R() * W,
      s = 1 + R() * 4.6;
    if (y > 690 || (x > 270 && x < 810 && y > 30 && y < 285)) continue;
    gl += `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${s.toFixed(1)}" fill="${['#ffe9a8', '#e6b04a', '#fff6d8', '#b67a22'][i % 4]}" opacity="${(0.35 + R() * 0.65).toFixed(2)}"/>`;
  }
  designs['01-black-gold'] = page(
    'radial-gradient(circle at 50% 33%,#4a3410 0,#17120a 42%,#070605 75%)',
    '#fff6df',
    svg(
      `<defs><radialGradient id=gg cx=".36" cy=".28" r=".85"><stop offset="0" stop-color="#fff4c9"/><stop offset=".35" stop-color="#f0bf55"/><stop offset=".75" stop-color="#b87820"/><stop offset="1" stop-color="#6b3f0c"/></radialGradient><radialGradient id=bk cx=".36" cy=".28" r=".9"><stop offset="0" stop-color="#7a7480"/><stop offset=".35" stop-color="#2d2a33"/><stop offset="1" stop-color="#08070a"/></radialGradient></defs>${gl}${bal(105, 150, 92, 'gg', 0.75, '#b87820')}${bal(225, 265, 62, 'bk', 0.5, '#111')}${bal(40, 330, 60, 'bk', 0.5, '#111')}${bal(975, 150, 92, 'gg', 0.75, '#b87820')}${bal(855, 265, 62, 'bk', 0.5, '#111')}${bal(1040, 330, 60, 'gg', 0.7, '#b87820')}`,
    ) +
      logo(425, 40, 230) +
      `<img class=a src=${ART}/gold.png style="left:30px;width:1020px;top:268px;filter:drop-shadow(0 16px 24px #000)"><div class=t style="top:212px;font:400 62px/1 Lim;color:#ffe3a0">${E.festival}</div>` +
      `<div class=t style="top:674px;font-size:40px;font-weight:600">Bookings open for ${E.date}</div>` +
      price({ st: 'top:734px', s: 140, ff: 'Roz', c: '#ffd777' }) +
      note(886, '#e9dcbc') +
      `<div class=a style="left:60px;right:60px;top:934px;border-top:2px solid #b98a34"></div>` +
      off({ y: 954, ic: 50, f: 25, gap: 12, c: ['#ffd777'] }) +
      foot('linear-gradient(90deg,#b87820,#ffe7a3 50%,#b87820)', '#1a1206'),
  );
}

// 2. neon sign on brick
{
  const tube = (c, w = 1) => `color:#fff;text-shadow:0 0 ${4 * w}px #fff,0 0 ${12 * w}px ${c},0 0 ${28 * w}px ${c},0 0 ${64 * w}px ${c}`;
  let br = '';
  for (let y = 0; y < 34; y++)
    for (let x = -1; x < 10; x++) {
      br += `<rect x="${x * 124 + (y % 2 ? 62 : 0)}" y="${y * 40}" width="119" height="35" rx="3" fill="hsl(${258 + R() * 18} 42% ${9 + R() * 5}%)"/>`;
    }
  designs['02-neon-sign'] = page(
    '#0b0616',
    '#fff',
    svg(br) +
      `<div class=a style="inset:0;background:radial-gradient(circle at 50% 30%,#ff2fb055 0,#3b1cff30 38%,#05020ccc 78%)"></div>` +
      svg(
        `<g fill="none" stroke-linecap="round"><g style="filter:blur(14px)" stroke-width="16"><rect x="60" y="190" width="960" height="452" rx="46" stroke="#1fd8ff"/></g><rect x="60" y="190" width="960" height="452" rx="46" stroke="#1fd8ff" stroke-width="9"/><rect x="60" y="190" width="960" height="452" rx="46" stroke="#eaffff" stroke-width="3.500"/></g>`,
      ) +
      logo(440, 28, 200) +
      `<div class=t style="top:232px;font:400 128px/1 Neo;${tube('#ff2fb0')}">${E.party}</div><div class=t style="top:364px;font:400 246px/1 Neo;letter-spacing:.02em;${tube('#ffb01f', 1.3)}">${E.big}</div>` +
      `<div class=t style="top:678px;font:400 50px/1 Neo;${tube('#1fd8ff')}">Stay with us on ${E.date}</div>` +
      price({ st: 'top:752px', s: 132, ff: 'Ant', c: '#fff34d', fx: 'text-shadow:0 0 26px #ffb01f' }) +
      note(901, '#e3dcff') +
      off({ y: 956, ic: 50, f: 25, gap: 10, c: ['#ff5fc4', '#ffb84d', '#4fe3ff', '#c58bff', '#7dffb2'], ist: 'filter:drop-shadow(0 0 7px currentColor)' }) +
      foot('#ff2fb0', '#16051a'),
  );
}

// 3. midnight clock
{
  const cx = 540,
    cy = 316,
    Rr = 280;
  let tk = '';
  for (let i = 0; i < 60; i++) {
    const a = (i * 6 * Math.PI) / 180,
      l = i % 5 ? 14 : 30;
    tk += `<path d="M${cx + Math.sin(a) * (Rr - 16)} ${cy - Math.cos(a) * (Rr - 16)}L${cx + Math.sin(a) * (Rr - 16 - l)} ${cy - Math.cos(a) * (Rr - 16 - l)}" stroke="#ffdf95" stroke-width="${i % 5 ? 3 : 8}"/>`;
  }
  const rn = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
  rn.forEach((t, i) => {
    const a = (i * 30 * Math.PI) / 180;
    tk += `<text x="${cx + Math.sin(a) * (Rr - 84)}" y="${cy - Math.cos(a) * (Rr - 84) + 20}" text-anchor="middle" font-family="Roz" font-size="${i ? 50 : 74}" fill="${i ? '#ffe9b8' : '#fff'}">${t}</text>`;
  });
  let st = '';
  for (let i = 0; i < 240; i++) st += `<circle cx="${R() * W}" cy="${R() * 900}" r="${0.8 + R() * 2.4}" fill="#fff" opacity="${0.3 + R() * 0.7}"/>`;
  const hand = (deg, l, w) =>
    `<path transform="rotate(${deg} ${cx} ${cy})" d="M${cx - w} ${cy + 40}L${cx - w * 0.7} ${cy - l + 40}L${cx} ${cy - l}L${cx + w * 0.7} ${cy - l + 40}L${cx + w} ${cy + 40}Z" fill="#fff" style="filter:drop-shadow(0 4px 6px #0008)"/>`;
  designs['03-midnight-clock'] = page(
    'linear-gradient(180deg,#0a1550 0,#1b2f9e 45%,#0a1550 100%)',
    '#fff',
    svg(
      st +
        conf(W, H, 110, 20, 650, (x, y) => Math.hypot(x - cx, y - cy) < Rr + 50 || (x < 230 && y < 170)) +
        `<circle cx="${cx}" cy="${cy}" r="${Rr + 60}" fill="#ffd97a" opacity=".22" style="filter:blur(28px)"/><circle cx="${cx}" cy="${cy}" r="${Rr}" fill="#101c66" stroke="#f0bf55" stroke-width="18"/><circle cx="${cx}" cy="${cy}" r="${Rr - 14}" fill="none" stroke="#fff1c4" stroke-width="3"/>${tk}${hand(-6, 225, 10)}${hand(-0.5, 150, 15)}<circle cx="${cx}" cy="${cy}" r="22" fill="#f0bf55"/>`,
    ) +
      logo(32, 28, 170) +
      `<div class=t style="top:614px;font:400 160px/1 Roz;color:#ffd84f;text-shadow:0 6px 0 #b5361f,0 14px 30px #050a30">Hello ${E.big}</div>` +
      `<div class=t style="top:778px;font-size:38px;font-weight:650">Count down to midnight in the hills, ${E.date}</div>` +
      price({ st: 'top:820px', s: 108, ff: 'Roz', c: '#fff' }) +
      note(934, '#dfe5ff') +
      off({ y: 976, ic: 42, f: 24, gap: 8, c: ['#ffd84f'] }) +
      foot('#ffd84f', '#0a1550'),
  );
}

// 4. seventies
{
  const cs = ['#e4572e', '#f3a712', '#f7d08a', '#2a9d8f', '#264653'];
  const arch = (cx, cy, r0, w, flip = 1) => cs.map((c, i) => `<circle cx="${cx}" cy="${cy}" r="${r0 - i * w}" fill="${c}"/>`).join('');
  designs['04-retro-70s'] = page(
    '#fdf0d5',
    '#3b1c14',
    svg(
      arch(540, 510, 620, 56) +
        `<circle cx="540" cy="510" r="340" fill="#fdf0d5"/>` +
        `<rect x="0" y="692" width="1080" height="658" fill="#fdf0d5"/>` +
        conf(W, H, 0, 0, 1, () => 0),
    ) +
      logo(445, 212, 190, '#264653') +
      `<div class=t style="top:368px;font:400 104px/1 Shr;color:#e4572e">Groove into</div><div class=t style="top:480px;font:400 226px/1 Shr;color:#264653;text-shadow:7px 7px 0 #f3a712">${E.big}</div>` +
      `<div class=a style="left:0;right:0;top:710px;height:74px;background:#e4572e;color:#fff6e0;text-align:center;font-size:42px;font-weight:700;line-height:78px">${E.festival} stay, ${E.date}</div>` +
      price({ st: 'top:798px', s: 108, ff: 'Shr', c: '#e4572e' }) +
      note(914, '#5b3a2e') +
      off({ y: 952, ic: 54, f: 24, gap: 8, disc: 1, ink: '#fff6e0', c: ['#e4572e', '#2a9d8f', '#d9820b', '#264653', '#c43c5e'] }) +
      foot('#264653', '#fdf0d5'),
  );
}

// 5. illustrated bonfire valley
{
  let st = '';
  for (let i = 0; i < 170; i++) st += `<circle cx="${R() * W}" cy="${R() * 560}" r="${1 + R() * 2.4}" fill="#fff6d5" opacity="${0.4 + R() * 0.6}"/>`;
  const hill = (y, a, c, ph) => {
    let d = `M0 ${H}`;
    for (let x = 0; x <= W; x += 20) d += `L${x} ${(y + Math.sin(x / 190 + ph) * a + Math.sin(x / 83 + ph * 2) * a * 0.28).toFixed(1)}`;
    return `<path d="${d}L${W} ${H}Z" fill="${c}"/>`;
  };
  const pine = (x, y, s, c) =>
    `<path d="M${x} ${y - s * 2.6}l${s * 0.55} ${s * 0.9}h${-s * 0.22}l${s * 0.45} ${s * 0.8}h${-s * 0.25}l${s * 0.5} ${s * 0.9}h${-s * 2.06}l${s * 0.5} ${-s * 0.9}h${-s * 0.25}l${s * 0.45} ${-s * 0.8}h${-s * 0.22}z" fill="${c}"/>`;
  const cot = (x, y, s) =>
    `<path d="M${x - s * 0.62} ${y}v${s * 0.42}M${x + s * 0.62} ${y}v${s * 0.42}M${x} ${y}v${s * 0.42}" stroke="#1a0c33" stroke-width="7"/><path d="M${x} ${y - s * 1.85}l${s * 0.8} ${s * 1.85}h${-1.6 * s}z" fill="#ffd45c"/><path d="M${x - s * 0.36} ${y - s * 1.02}h${s * 0.72}M${x} ${y - s * 1.02}V${y}M${x - s * 0.38} ${y - s * 1}V${y}M${x + s * 0.38} ${y - s * 1}V${y}M${x} ${y - s * 1.8}v${s * 0.8}" stroke="#3a2a55" stroke-width="5"/><path d="M${x} ${y - s * 2.08}L${x + s * 1.02} ${y + s * 0.04}h${-s * 0.2}L${x} ${y - s * 1.72}L${x - s * 0.82} ${y + s * 0.04}h${-s * 0.2}z" fill="#f3efe6"/><path d="M${x - s * 1.1} ${y}h${s * 2.2}v${s * 0.12}h${-s * 2.2}zM${x - s * 1.06} ${y - s * 0.34}h${s * 2.12}" fill="#b86a35" stroke="#b86a35" stroke-width="4"/>${[-1.04, -0.7, -0.35, 0, 0.35, 0.7, 1.04].map(k => `<path d="M${x + s * k} ${y - s * 0.34}v${s * 0.34}" stroke="#b86a35" stroke-width="4"/>`).join('')}`;
  let li = '';
  const wire = (x1, y1, x2, y2, sg) => {
    li += `<path d="M${x1} ${y1}Q${(x1 + x2) / 2} ${(y1 + y2) / 2 + sg} ${x2} ${y2}" stroke="#2a1838" stroke-width="3" fill="none"/>`;
    for (let i = 1; i < 14; i++) {
      const t = i / 14,
        u = 1 - t,
        mx = (x1 + x2) / 2,
        my = (y1 + y2) / 2 + sg,
        x = u * u * x1 + 2 * u * t * mx + t * t * x2,
        y = u * u * y1 + 2 * u * t * my + t * t * y2;
      li += `<circle cx="${x}" cy="${y + 7}" r="17" fill="#ffd45c" opacity=".28"/><circle cx="${x}" cy="${y + 7}" r="7" fill="${['#ffe48a', '#ff9bbd', '#9be8ff'][i % 3]}"/>`;
    }
  };
  wire(-10, 560, 540, 590, 90);
  wire(540, 590, 1090, 560, 90);
  const man = (x, y, c, f) =>
    `<g transform="translate(${x} ${y}) scale(${f} 1)"><circle cx="0" cy="-92" r="15" fill="#3a1d1a"/><path d="M-16-72q16-10 32 0l5 46h-42z" fill="${c}"/><path d="M12-66l30-38M-12-66l-26-34" stroke="${c}" stroke-width="10" stroke-linecap="round"/><path d="M-9-28l-7 34M9-28l9 34" stroke="#2a1838" stroke-width="12" stroke-linecap="round"/></g>`;
  const fire = `<circle cx="540" cy="770" r="150" fill="#ff9a2e" opacity=".35" style="filter:blur(30px)"/><path d="M540 640c52 48 78 88 78 132a78 72 0 0 1-156 0c0-28 14-50 34-66 2 22 12 34 24 40-4-40 2-74 20-106z" fill="#ff6a1f"/><path d="M542 700c30 30 44 52 44 80a45 48 0 0 1-90 0c0-20 9-34 20-44 3 14 9 20 16 23 0-24 2-42 10-59z" fill="#ffd23f"/><path d="M455 850l170-34M455 816l170 34" stroke="#5a2c18" stroke-width="20" stroke-linecap="round"/>`;
  designs['05-bonfire'] = page(
    'linear-gradient(180deg,#2b1a6b 0,#7a2d8f 28%,#ff6f61 48%,#ffb35c 58%)',
    '#fff',
    svg(
      st +
        hill(560, 46, '#6d2a7d', 0.4) +
        hill(625, 38, '#4a2070', 2.2) +
        cot(160, 728, 78) +
        cot(920, 730, 78) +
        pine(40, 760, 44, '#2c1552') +
        pine(290, 742, 38, '#2c1552') +
        pine(1030, 762, 46, '#2c1552') +
        pine(775, 744, 38, '#2c1552') +
        hill(775, 18, '#26124a', 1.2) +
        li +
        fire +
        man(365, 850, '#ff5f8f', 1) +
        man(430, 866, '#38cbd6', -1) +
        man(660, 862, '#ffd23f', 1) +
        man(728, 848, '#8be28b', -1) +
        `<rect y="885" width="1080" height="470" fill="#26124a"/>`,
      'top:-55px',
    ) +
      logo(440, 26, 200) +
      `<div class=t style="top:158px;font:400 104px/1 Pac;color:#ffe27a;text-shadow:0 5px 0 #b32d6a">New Year</div><div class=t style="top:282px;font:400 112px/1 Tit;color:#fff;text-shadow:0 7px 0 #b32d6a">by the bonfire</div>` +
      `<div class=t style="top:422px;font-size:38px;font-weight:700;text-shadow:0 2px 8px #2b1a6b">Stay on ${E.date}</div>` +
      price({ st: 'top:837px', s: 98, ff: 'Tit', c: '#ffd23f' }) +
      note(943, '#eadcff') +
      off({ y: 979, ic: 42, f: 24, gap: 7, c: ['#ffd23f', '#ff9bbd', '#7df0ff'] }) +
      foot('#ff6f61', '#26124a'),
  );
}

// 6. foil balloons on bright pink
{
  designs['06-foil-balloons'] = page(
    'linear-gradient(170deg,#ffd9e8 0,#ffc2d9 40%,#ffe5b8 100%)',
    '#5a0f45',
    svg(`<circle cx="540" cy="420" r="470" fill="#fff" opacity=".5"/>` + conf(W, H, 170, 0, 800, (x, y) => y > 150 && y < 790 && x > 70 && x < 1010)) +
      logo(445, 22, 190, '#4a0d3b') +
      `<div class=t style="top:190px;font:400 108px/1 Pac;color:#e0247f">${E.greeting}</div><img class=a src=${ART}/foil.png style="left:35px;width:1010px;top:276px;filter:drop-shadow(0 20px 18px #c2417a70)">` +
      `<div class=t style="top:720px"><span style="background:#e0247f;color:#fff;font-size:40px;font-weight:700;padding:14px 34px 8px;border-radius:40px;display:inline-block">Stay bookings open for ${E.date}</span></div>` +
      price({ st: 'top:798px', s: 116, ff: 'Lil', c: '#e0247f' }) +
      note(918, '#7a2a5e') +
      off({ y: 960, ic: 52, f: 24, gap: 7, disc: 1, ink: '#fff', c: ['#e0247f', '#f07a13', '#7a4dff', '#0fa3bd', '#d9428f'] }) +
      foot('#4a0d3b', '#ffe5b8'),
  );
}

// 7. comic pop
{
  let dots = '';
  for (let y = 0; y < 34; y++)
    for (let x = 0; x < 30; x++) {
      const r = 11 * (1 - y / 34);
      dots += `<circle cx="${x * 38 + (y % 2 ? 19 : 0)}" cy="${y * 24}" r="${r.toFixed(1)}"/>`;
    }
  const spk = (cx, cy, n, a, b, rot = 0) =>
    Array.from({ length: n * 2 }, (_, i) => {
      const t = (i * Math.PI) / n + rot,
        k = i % 2 ? 1 : 0.9 + R() * 0.2;
      return (cx + Math.sin(t) * (i % 2 ? b[0] : a[0]) * k).toFixed(0) + ',' + (cy - Math.cos(t) * (i % 2 ? b[1] : a[1]) * k).toFixed(0);
    }).join(' ');
  const com = (y, s, t, c, r) =>
    `<div class=t style="top:${y}px;font:400 ${s}px/1 Ban;color:${c};transform:rotate(${r}deg);letter-spacing:.02em;-webkit-text-stroke:${s * 0.075}px #14101f;paint-order:stroke fill;text-shadow:${s * 0.05}px ${s * 0.05}px 0 #14101f">${t}</div>`;
  designs['07-dhamaka-comic'] = page(
    '#ffd21a',
    '#14101f',
    svg(
      ray(540, 408, 22, '#ff9d0a') +
        `<g fill="#ff5a1f" opacity=".5">${dots}</g>` +
        `<polygon points="${spk(540, 408, 19, [545, 400], [425, 300])}" fill="#14101f"/><polygon points="${spk(540, 408, 19, [515, 375], [405, 284])}" fill="#ff2e4c"/><polygon points="${spk(540, 408, 19, [465, 330], [372, 256])}" fill="#fff"/><rect y="752" width="1080" height="598" fill="#18a7e0"/><path d="M0 752h1080" stroke="#14101f" stroke-width="12"/>`,
    ) +
      logo(34, 30, 176, '#14101f') +
      com(218, 150, '31st night', '#ffd21a', -4) +
      com(370, 218, 'Dhamaka!', '#ff2e4c', -4) +
      `<div class=a style="right:26px;top:36px;background:#14101f;color:#fff;font:400 50px/1 Ban;padding:18px 26px;letter-spacing:.03em;transform:rotate(4deg)">Hello ${E.big}</div>` +
      `<div class=t style="top:684px"><span style="display:inline-block;background:#14101f;color:#fff;font-size:38px;font-weight:700;padding:16px 30px 9px">${E.festival} stay, ${E.date}</span></div>` +
      price({
        st: 'top:774px;color:#fff',
        s: 126,
        ff: 'Ban',
        c: '#ffd21a',
        fx: '-webkit-text-stroke:10px #14101f;paint-order:stroke fill;letter-spacing:.02em',
      }) +
      note(906, '#071c2b', 'font-weight:650') +
      off({
        y: 946,
        ic: 54,
        f: 24,
        gap: 8,
        disc: 1,
        ink: '#14101f',
        c: ['#ffd21a', '#ff6f7f', '#fff', '#ffb01f', '#8ef0b0'],
        ist: 'border:4px solid #14101f',
      }) +
      foot('#14101f', '#ffd21a'),
  );
}

// 8. boarding pass
{
  const bars = (x, y, w, h) => {
    let o = '',
      p = 0;
    while (p < w) {
      const b = 2 + Math.floor(R() * 4) * 2;
      o += `<rect x="${x + p}" y="${y}" width="${b}" height="${h}" fill="#12305c"/>`;
      p += b + 3 + Math.floor(R() * 3) * 2;
    }
    return o;
  };
  const lab = (x, y, l, v, s = 40) =>
    `<div class=a style="left:${x}px;top:${y}px;white-space:nowrap"><div style="font-size:23px;font-weight:550;color:#5b7396;line-height:1">${l}</div><div style="font-size:${s}px;font-weight:800;line-height:1.1;margin-top:5px">${v}</div></div>`;
  designs['08-boarding-pass'] = page(
    '#12305c',
    '#12305c',
    `<img class=a src=${PHOTOS}/dusk-deck.jpg style="height:760px;left:-245px;top:0;filter:saturate(1.35) brightness(1.15)"><div class=a style="left:0;right:0;top:0;height:770px;background:linear-gradient(180deg,#12305ca0 0,#12305c00 45%,#12305c 100%)"></div>` +
      svg(conf(W, H, 60, 10, 300, (x, y) => (x > 410 && x < 670) || (y > 170 && x > 90 && x < 990))) +
      logo(460, 20, 160, '#12305c') +
      `<div class=t style="top:174px;font:400 118px/1 Ant;color:#fff;text-shadow:0 6px 24px #0b1f3f">NOW BOARDING: ${E.big}</div>` +
      `<div class=a style="left:48px;top:322px;width:984px;height:792px;background:#fffaf0;border-radius:34px;box-shadow:0 24px 50px #0008;overflow:hidden"><div class=a style="left:0;right:0;top:0;height:78px;background:#ff5a4f;color:#fff;font-size:34px;font-weight:750;line-height:84px;padding:0 44px">Boarding pass<span style="float:right">${E.festival}</span></div></div>` +
      `<div class=a style="left:92px;top:430px;font:400 158px/1 Ant">${E.last}</div><div class=a style="right:92px;top:430px;font:400 158px/1 Ant;color:#ff5a4f">${E.big}</div>` +
      svg(
        `<path d="M408 566H652" stroke="#12305c" stroke-width="6" stroke-dasharray="4 16" stroke-linecap="round"/><g transform="translate(530 566) rotate(90) scale(3.700)"><path d="M0-14c1.600 0 2.600 2.400 2.600 5v5.500l12 7.500v3l-12-3.600v7l3.600 2.800v2.200L0 13.800l-6.200 1.600v-2.200l3.600-2.800v-7l-12 3.600v-3l12-7.500V-9c0-2.600 1-5 2.600-5z" fill="#ff5a4f"/></g><circle cx="48" cy="786" r="26" fill="#12305c"/><circle cx="1032" cy="786" r="26" fill="#12305c"/><path d="M92 786H988" stroke="#b9c6d8" stroke-width="5" stroke-dasharray="2 15" stroke-linecap="round"/>${bars(700, 1072, 290, 62)}`,
        'top:-50px',
      ) +
      lab(92, 622, 'Date', E.dateShort) +
      lab(376, 622, 'Boarding', 'From 1 pm') +
      lab(640, 622, 'Destination', 'Panshet hills') +
      list({ x: 92, y: 772, w: 900, ic: 32, f: 27, gap: 8, c: '#ff5a4f' }) +
      price({ cls: 'a', st: 'left:92px;top:1014px;white-space:nowrap', s: 78, ff: 'Ant', c: '#ff5a4f' }) +
      note(1129, '#e6eefb') +
      foot('#ff5a4f', '#fff'),
  );
}

// 9. stacked type
{
  const rows = [
    ['DJ NIGHT', '#ff3d2e', '#ffe14d'],
    ['BONFIRE', '#ffe14d', '#ff3d2e'],
    ['STARGAZING', '#5b2bff', '#8dffcf'],
    ['LIVE MUSIC', '#0fd19a', '#12124a'],
  ];
  const hh = 137;
  designs['09-big-words'] = page(
    '#12124a',
    '#fff',
    `<div class=a style="left:48px;top:46px;font:400 118px/1 Ant">NEW YEAR’S EVE</div>` +
      logo(812, 40, 216) +
      `<div class=a style="left:50px;top:186px;font-size:36px;font-weight:650;line-height:1">Stay at Splendid Valley Retreat, ${E.date}</div>` +
      rows
        .map(
          ([t, b, c], i) =>
            `<div class=a style="left:0;right:0;top:${244 + i * hh}px;height:${hh + 1}px;background:${b};overflow:hidden"><svg width=1080 height=${hh} viewBox="0 0 1080 ${hh}"><text x="44" y="${hh - 13}" font-family="Ant" font-size="132" textLength="992" lengthAdjust="spacingAndGlyphs" fill="${c}">${t}</text></svg></div>`,
        )
        .join('') +
      price({ cls: 'a', st: 'left:48px;top:820px;white-space:nowrap', s: 136, ff: 'Ant', c: '#ffe14d' }) +
      `<div class=a style="right:48px;top:826px;font:400 128px/1 Ant;color:#ff5fc4">${E.big}</div>` +
      `<div class=a style="left:50px;top:968px;font-size:26px;font-weight:500;line-height:1">${E.note}</div>` +
      list({ x: 50, y: 1014, w: 980, cols: 'auto auto auto', ic: 30, f: 24.5, gap: 6, c: '#8dffcf' }) +
      foot('#ffe14d', '#12124a'),
  );
}

// 10. turntable
{
  const cx = 540,
    cy = 418;
  let gr = '';
  for (let r = 150; r < 395; r += 7)
    gr += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#fff" stroke-opacity="${r % 21 == 3 ? 0.2 : 0.07}" stroke-width="2"/>`;
  designs['10-dj-record'] = page(
    'linear-gradient(135deg,#00d1c7 0,#0a86ff 34%,#a22bff 66%,#ff2f7d 100%)',
    '#fff',
    svg(
      `<defs><clipPath id=lb><circle cx="${cx}" cy="${cy}" r="146"/></clipPath><linearGradient id=sh x1="0" y1="0" x2="1" y2="1"><stop offset=".3" stop-color="#fff" stop-opacity="0"/><stop offset=".42" stop-color="#8ff" stop-opacity=".4"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset=".58" stop-color="#f8f" stop-opacity=".4"/><stop offset=".7" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>` +
        [470, 520, 575, 635, 700]
          .map((r, i) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#fff" stroke-width="${10 - i * 1.5}" opacity="${0.34 - i * 0.055}"/>`)
          .join('') +
        `<circle cx="${cx}" cy="${cy + 16}" r="400" fill="#0008" style="filter:blur(20px)"/><circle cx="${cx}" cy="${cy}" r="398" fill="#100c18"/>${gr}<circle cx="${cx}" cy="${cy}" r="396" fill="url(#sh)"/><g clip-path="url(#lb)"><image href="${PHOTOS}/dusk-deck.jpg" x="150" y="248" width="620" height="350" preserveAspectRatio="xMidYMid slice"/></g><circle cx="${cx}" cy="${cy}" r="146" fill="none" stroke="#ffe14d" stroke-width="8"/><circle cx="${cx}" cy="${cy}" r="13" fill="#fff"/>` +
        `<defs><path id=ar1 d="M${cx - 262} ${cy}A262 262 0 0 1 ${cx + 262} ${cy}"/><path id=ar2 d="M${cx - 338} ${cy}A338 338 0 0 0 ${cx + 338} ${cy}"/></defs><text font-family="Rig" font-size="104" fill="#ffe14d" text-anchor="middle"><textPath href="#ar1" startOffset="50%">NEW YEAR</textPath></text><text font-family="Rig" font-size="104" fill="#fff" text-anchor="middle"><textPath href="#ar2" startOffset="45%">DJ NIGHT ${E.big}</textPath></text>` +
        `<g style="filter:drop-shadow(0 10px 10px #0007)"><circle cx="985" cy="120" r="52" fill="#e9ecf5"/><circle cx="985" cy="120" r="26" fill="#8d93ab"/><path d="M985 120L930 470L832 560" stroke="#f4f6fc" stroke-width="16" fill="none" stroke-linejoin="round" stroke-linecap="round"/><rect x="792" y="548" width="66" height="34" rx="7" transform="rotate(-42 825 565)" fill="#ffe14d"/></g>`,
      'top:-32px',
    ) +
      logo(34, 30, 170, '#100c18cc') +
      `<div class=a style="left:0;right:0;top:771px;bottom:0;background:#100c18f2"></div>` +
      `<div class=t style="top:789px;font-size:38px;font-weight:700">Stay and dance on ${E.date}</div>` +
      price({ st: 'top:831px', s: 104, ff: 'Rig', c: '#ffe14d' }) +
      note(941, '#d8d3e8') +
      off({ y: 979, ic: 42, f: 24, gap: 7, c: ['#00e0d3', '#ff6fa5', '#ffe14d', '#b98bff'] }) +
      foot('linear-gradient(90deg,#00d1c7,#a22bff 60%,#ff2f7d)', '#fff'),
  );
}
const ground = (d, c) => `<path d="${d}" fill="${c}"/>`;
// 11. two cups of chai, emerald
{
  const cup = (x, y, flip, c) =>
    `<g transform="translate(${x} ${y}) scale(${flip} 1)"><ellipse cx="0" cy="104" rx="150" ry="24" fill="#fff6dc"/><ellipse cx="0" cy="99" rx="104" ry="13" fill="#d9cfae"/><path d="M-96-38c-66-14-84 74-8 82" fill="none" stroke="${c}" stroke-width="20" stroke-linecap="round"/><path d="M-106-62h212c2 104-34 160-106 160s-108-56-106-160z" fill="${c}"/><path d="M58 62c22-20 32-52 34-94" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".5"/><ellipse cx="0" cy="-62" rx="106" ry="25" fill="#fff6dc"/><ellipse cx="0" cy="-59" rx="92" ry="18" fill="#a85a24"/>${[-36, 0, 36].map(q => `<path d="M${q}-96c-20-20 18-34 0-60" fill="none" stroke="#fff6dc" stroke-width="8" stroke-linecap="round" opacity=".75"/>`).join('')}</g>`;
  const star4 = (x, y, s, c) =>
    `<path d="M${x} ${y - s}Q${x} ${y} ${x + s} ${y}Q${x} ${y} ${x} ${y + s}Q${x} ${y} ${x - s} ${y}Q${x} ${y} ${x} ${y - s}z" fill="${c}"/>`;
  designs['11-chai-hello'] = page(
    '#0c4b3c',
    '#fff6dc',
    svg(
      `<circle cx="540" cy="600" r="172" fill="#0f6550"/>` +
        cup(372, 636, 1, '#e8553d') +
        cup(708, 636, -1, '#f39a2d') +
        [
          [120, 130, 44, '#f39a2d'],
          [970, 150, 52, '#ffc23d'],
          [90, 470, 34, '#ffc23d'],
          [1000, 520, 40, '#e8553d'],
          [180, 690, 26, '#fff6dc'],
          [905, 705, 28, '#fff6dc'],
        ]
          .map(a => star4(...a))
          .join('') +
        conf(W, H, 70, 430, 760, (x, y) => x > 190 && x < 890),
    ) +
      logo(440, 26, 200) +
      `<div class=t style="top:176px;font:400 112px/1 Roz">A warm hello to</div><div class=t style="top:278px;font:400 146px/1 Roz;color:#ffc23d">${E.big}</div>` +
      `<div class=t style="top:778px;font-size:36px;font-weight:700">${E.festival} stay, ${E.date}</div>` +
      price({ st: 'top:820px', s: 108, ff: 'Roz', c: '#ffc23d' }) +
      note(932, '#d5ead9') +
      off({ y: 972, ic: 44, f: 24, gap: 8, c: ['#ffc23d', '#ff8f6b', '#fff6dc'] }) +
      foot('#ffc23d', '#0c3a2f'),
  );
}

// 12. cinema marquee
{
  let bl = '';
  const bulb = (x, y) => `<circle cx="${x}" cy="${y}" r="21" fill="#ffd84f" opacity=".35"/><circle cx="${x}" cy="${y}" r="11" fill="#fff6c9"/>`;
  for (let x = 92; x <= 988; x += 56) bl += bulb(x, 238) + bulb(x, 702);
  for (let y = 294; y < 700; y += 58) bl += bulb(92, y) + bulb(988, y);
  let cur = '';
  for (let i = 0; i < 18; i++) cur += `<rect x="${i * 60}" y="0" width="60" height="1194" fill="url(#cu)"/>`;
  designs['12-movie-sign'] = page(
    '#7d0a1e',
    '#fff',
    svg(
      `<defs><linearGradient id=cu><stop offset="0" stop-color="#6b0618"/><stop offset=".5" stop-color="#c3142f"/><stop offset="1" stop-color="#5b0414"/></linearGradient></defs>${cur}<rect x="0" y="752" width="1080" height="600" fill="#1c0509"/><rect x="62" y="208" width="956" height="524" rx="26" fill="#e09a1b"/><rect x="118" y="264" width="844" height="412" rx="10" fill="#fffbe9"/>${[400, 538].map(y => `<path d="M118 ${y}h844" stroke="#cfc6a8" stroke-width="4"/>`).join('')}${bl}`,
    ) +
      logo(434, 22, 212, '#1c0509') +
      [
        ['NOW SHOWING', 285, '#1c0509'],
        [`NEW YEAR ${E.big}`, 418, '#c3142f'],
        ['31 DEC AT SVR', 556, '#1c0509'],
      ]
        .map(([t, y, c]) => `<div class=t style="top:${y}px;font:400 104px/1 Beb;letter-spacing:.09em;color:${c}">${t}</div>`)
        .join('') +
      `<div class=t style="top:774px;font-size:36px;font-weight:700">Bookings open. Stay the night in the hills.</div>` +
      price({ st: 'top:818px', s: 108, ff: 'Ant', c: '#ffd84f' }) +
      note(934, '#f3d3cf') +
      off({ y: 974, ic: 44, f: 24, gap: 7, c: ['#ffd84f'] }) +
      foot('#ffd84f', '#3a0610'),
  );
}

// 13. Marathi marigold
{
  const mg = (x, y, r, c) =>
    `<g transform="translate(${x} ${y})">${[
      [1, c],
      [0.72, '#ffd23f'],
      [0.4, c],
    ]
      .map(([k, cc], j) =>
        Array.from({ length: 12 }, (_, i) => {
          const a = (i * Math.PI) / 6 + j * 0.26;
          return `<circle cx="${(Math.cos(a) * r * k * 0.68).toFixed(1)}" cy="${(Math.sin(a) * r * k * 0.68).toFixed(1)}" r="${(r * k * 0.34).toFixed(1)}" fill="${cc}"/>`;
        }).join(''),
      )
      .join('')}</g>`;
  let tor = '';
  for (let k = 0; k < 6; k++)
    for (let i = 0; i <= 10; i++) {
      const t = i / 10,
        x = k * 216 - 108 + t * 216 + 0,
        y = 20 + Math.sin(t * Math.PI) * 96;
      tor += mg(x, y, 21, (i + k) % 2 ? '#ff7a1a' : '#ffab1f');
    }
  for (let k = 0; k <= 5; k++) for (let i = 0; i < 4; i++) tor += mg(k * 216 - 108 + 108 - 108, 60 + i * 40, 18, i % 2 ? '#ff7a1a' : '#ffab1f');
  const man = (cx, cy) =>
    [
      [330, 24, '#ff2f7d', 46],
      [270, 20, '#ffab1f', 40],
      [205, 16, '#fff1c9', 34],
      [145, 12, '#ff7a1a', 32],
    ]
      .map(([rr, n, c, s]) =>
        Array.from({ length: n }, (_, i) => {
          const a = (i * 360) / n;
          return `<path transform="rotate(${a} ${cx} ${cy})" d="M${cx} ${cy - rr - s}Q${cx + s * 0.75} ${cy - rr} ${cx} ${cy - rr + s}Q${cx - s * 0.75} ${cy - rr} ${cx} ${cy - rr - s}z" fill="${c}"/>`;
        }).join(''),
      )
      .join('');
  designs['13-marathi-jallosh'] = page(
    'radial-gradient(circle at 50% 32%,#d3126e 0,#8a0a5c 55%,#4a0540 100%)',
    '#fff',
    svg(`<g opacity=".38">${man(540, 440)}</g>` + tor) +
      logo(440, 164, 200, '#4a0540') +
      `<div class=t style="top:340px;font:400 150px/1.1 Dev;color:#ffd23f;text-shadow:0 6px 0 #4a0540">नववर्ष जल्लोष</div><div class=t style="top:500px;font:400 210px/1.1 Dev;color:#fff;text-shadow:0 7px 0 #4a0540">२०२७</div>` +
      `<div class=t style="top:762px;font-size:38px;font-weight:700">${E.festival} stay, ${E.date}</div>` +
      price({ st: 'top:812px', s: 112, ff: 'Roz', c: '#ffd23f' }) +
      note(930, '#ffdcec') +
      off({ y: 970, ic: 48, f: 24, gap: 5, disc: 1, ink: '#4a0540', c: ['#ffd23f', '#ff9a3d', '#ff8fbd', '#fff1c9', '#8fe3c0'] }) +
      foot('#ff7a1a', '#2d0326'),
  );
}

// 14. chat
{
  const bub = (y, side, t, c, ink, tm) =>
    `<div class=a style="${side}:60px;top:${y}px;background:${c};color:${ink};border-radius:30px;border-bottom-${side}-radius:6px;padding:21px 30px 13px;font-size:43px;font-weight:600;line-height:1.1;white-space:nowrap;box-shadow:0 4px 10px #0d3b4a22">${t}<span style="font-size:20px;font-weight:500;opacity:.6;margin-left:18px">${tm}</span></div>`;
  let pat = '';
  for (let i = 0; i < 80; i++)
    pat += `<circle cx="${R() * W}" cy="${130 + R() * 640}" r="${4 + R() * 16}" fill="none" stroke="#0b7f86" stroke-width="3" opacity=".12"/>`;
  designs['14-group-chat'] = page(
    '#d8f1ec',
    '#0c2f38',
    svg(
      pat +
        `<rect width="1080" height="140" fill="#0b6e75"/><rect y="752" width="1080" height="600" fill="#0c2f38"/><circle cx="92" cy="70" r="46" fill="#ffc83d"/>`,
    ) +
      `<div class=a style="left:46px;top:42px;width:92px;text-align:center;font-size:46px;font-weight:800;color:#0c2f38">31</div><div class=a style="left:164px;top:28px;color:#fff;font-size:42px;font-weight:750;line-height:1">31st ka plan?</div><div class=a style="left:164px;top:82px;color:#cdeeea;font-size:25px;line-height:1">You and the whole gang</div>` +
      logo(872, 18, 154) +
      bub(172, 'left', '31st ka kya plan hai?', '#fff', '#0c2f38', '7:58 pm') +
      bub(272, 'left', 'Har saal ghar pe nahi yaar', '#fff', '#0c2f38', '7:59 pm') +
      bub(378, 'right', 'SVR Panshet chalte hain!', '#ffc83d', '#0c2f38', '8:01 pm') +
      bub(478, 'right', 'DJ, live music, stargazing!', '#ffc83d', '#0c2f38', '8:01 pm') +
      bub(584, 'left', 'Done! Book kar abhi', '#fff', '#0c2f38', '8:02 pm') +
      `<div class=t style="top:694px;font-size:32px;font-weight:700;color:#0b6e75">${E.festival} stay, ${E.date}</div>` +
      price({ st: 'top:778px;color:#fff', s: 128, ff: 'Tit', c: '#ffc83d' }) +
      note(918, '#d3e8ea') +
      off({ y: 962, ic: 50, f: 24, gap: 8, disc: 1, ink: '#0c2f38', st: 'color:#fff', c: ['#ffc83d', '#ff8b6b', '#7fe0d2', '#ffa6cf', '#b9a5ff'] }) +
      foot('#ffc83d', '#0c2f38'),
  );
}

// 15. night sky for stargazing
{
  let stars = '';
  for (let i = 0; i < 420; i++) {
    // every second star falls near a diagonal band, which reads as the Milky Way
    const x = R() * W;
    const y = i % 2 ? 640 - x * 0.55 + (R() + R() + R() - 1.5) * 190 : R() * 760;
    stars += `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${(0.9 + R() * 2.3).toFixed(1)}" fill="${['#fff', '#ffe9b0', '#bfe6ff'][i % 3]}" opacity="${(0.45 + R() * 0.55).toFixed(2)}"/>`;
  }
  const sparkle = (x, y, s, c) =>
    `<path d="M${x} ${y - s}Q${x} ${y} ${x + s} ${y}Q${x} ${y} ${x} ${y + s}Q${x} ${y} ${x - s} ${y}Q${x} ${y} ${x} ${y - s}z" fill="${c}"/>`;
  const shooting = (x, y, l) =>
    `<path d="M${x} ${y}l${l} ${-l * 0.5}l${-l + 5} ${l * 0.5 + 7}z" fill="#fff" opacity=".75"/><circle cx="${x + 2}" cy="${y + 3}" r="6" fill="#fff"/>`;
  const hl = (y, a, c, ph) => {
    let d = `M0 ${H}`;
    for (let x = 0; x <= W; x += 20) d += `L${x} ${(y + Math.sin(x / 170 + ph) * a + Math.sin(x / 70 + ph) * a * 0.3).toFixed(1)}`;
    return ground(d + `L${W} ${H}Z`, c);
  };
  designs['15-starry-night'] = page(
    'linear-gradient(180deg,#07051f 0,#1c0f57 45%,#53208f 62%,#120a38 64%)',
    '#fff',
    svg(
      `<g transform="rotate(-29 540 340)" style="filter:blur(46px)"><ellipse cx="540" cy="340" rx="720" ry="105" fill="#8a5cff" opacity=".55"/><ellipse cx="560" cy="345" rx="520" ry="46" fill="#ff9ed8" opacity=".45"/></g>${stars}<circle cx="940" cy="140" r="150" fill="#ffe9a8" opacity=".22" style="filter:blur(26px)"/><path d="M990 196a86 86 0 1 1-62-140a70 70 0 0 0 62 140z" fill="#ffeeb5"/>` +
        shooting(90, 300, 210) +
        shooting(868, 590, 170) +
        [
          [130, 150, 34, '#fff'],
          [300, 90, 22, '#ffe14d'],
          [985, 400, 30, '#bfe6ff'],
          [95, 560, 28, '#ffe14d'],
          [930, 660, 24, '#fff'],
        ]
          .map(a => sparkle(...a))
          .join('') +
        hl(742, 26, '#1b0f4a', 0.5) +
        hl(790, 20, '#0b0728', 2),
    ) +
      logo(445, 26, 190, '#07051f') +
      `<div class=t style="top:226px;font:400 96px/1 Lil;text-shadow:0 0 30px #07051f,0 6px 0 #07051f">Goodbye ${E.last}</div><div class=t style="top:336px;font:400 232px/1 Lil;color:#ffe14d;text-shadow:0 0 40px #07051f,0 9px 0 #d02a7a">HELLO</div><div class=t style="top:536px;font:400 232px/1 Lil;color:#ffe14d;text-shadow:0 0 40px #07051f,0 9px 0 #d02a7a">${E.big}</div>` +
      `<div class=t style="top:782px;font-size:36px;font-weight:700">Stay with us on ${E.festival}, ${E.date}</div>` +
      price({ st: 'top:826px', s: 104, ff: 'Lil', c: '#ffe14d' }) +
      note(934, '#dcd3ff') +
      off({ y: 974, ic: 44, f: 24, gap: 7, c: ['#ff7db8', '#ffc65c', '#6fe0ff', '#b592ff', '#6ff0b0'] }) +
      foot('#ff4fa0', '#fff'),
  );
}

// 16. newspaper
{
  const ink = '#1b1713';
  designs['16-newspaper'] = page(
    '#f3ead6',
    ink,
    `<div class=t style="top:24px;font:700 116px/1 Unf">The SVR Times</div><div class=a style="left:44px;right:44px;top:150px;border-top:5px solid ${ink};border-bottom:2px solid ${ink};padding:9px 4px 3px;font-size:24px;font-weight:600;display:flex;justify-content:space-between;line-height:1.1"><span>Panshet, Pune</span><span>${E.dateLong}</span><span>Party edition</span></div>` +
      `<div class=t style="top:206px;font:400 151px/1 Ant;letter-spacing:-.01em;transform:scaleX(.985)">${E.big} ARRIVES AT</div><div class=t style="top:372px;font:400 151px/1 Ant;color:#c8201c">MIDNIGHT!</div>` +
      `<div class=a style="left:44px;top:548px;width:560px;height:262px;background:url(${PHOTOS}/dusk-deck.jpg) 80% 60%/760px auto;filter:grayscale(1) contrast(1.35) brightness(1.15);border:3px solid ${ink}"></div>` +
      `<div class=a style="left:632px;top:544px;width:404px"><div style="font:400 44px/1.04 Alf">Guests to dance, feast and stay over</div><div style="font-size:24.500px;line-height:1.24;font-weight:500;margin-top:14px">The countdown party is on in the hills at Splendid Valley Retreat, with a DJ, live music and a bonfire. ${E.festival} bookings are open.</div></div>` +
      `<div class=a style="left:44px;right:44px;top:826px;height:106px;border:5px solid #c8201c;background:#fffaf0"></div>` +
      price({ st: 'top:836px', s: 96, ff: 'Alf', c: '#c8201c' }) +
      `<div class=a style="left:49px;top:831px;width:160px;height:96px;background:#1b1713"></div><img class=a src=${LOGO} style="left:64px;top:839px;width:122px">` +
      note(944, ink) +
      off({ y: 982, ic: 42, f: 24, gap: 4, c: [ink] }) +
      foot('#c8201c', '#fffaf0'),
  );
}

// 17. arcade
{
  let px = '';
  for (let i = 0; i < 170; i++) {
    const X1 = Math.floor(R() * 108) * 10,
      Y1 = Math.floor(R() * 74) * 10;
    if (X1 > 125 && X1 < 950 && Y1 > 20) continue;
    px += `<rect x="${X1}" y="${Y1}" width="${i % 5 ? 6 : 10}" height="${i % 5 ? 6 : 10}" fill="${['#fff', '#5ff0ff', '#ff5fc4', '#ffe14d'][i % 4]}" opacity="${0.4 + R() * 0.6}"/>`;
  }
  const inv = ['00100000100', '00010001000', '00111111100', '01101110110', '11111111111', '10111111101', '10100000101', '00011011000'];
  const sp = (x, y, s, c) =>
    inv
      .map((l, j) =>
        [...l].map((v, i) => (v == '1' ? `<rect x="${x + i * s}" y="${y + j * s}" width="${s + 0.5}" height="${s + 0.5}" fill="${c}"/>` : '')).join(''),
      )
      .join('');
  let bar = '';
  for (let i = 0; i < 20; i++)
    bar += `<rect x="${146 + i * 39.6}" y="566" width="32" height="52" fill="${i < 19 ? ['#35e06b', '#8bea3f', '#ffe14d', '#ff9d2e'][Math.floor(i / 5)] : '#2b2560'}"/>`;
  designs['17-video-game'] = page(
    '#120b3a',
    '#fff',
    svg(
      px +
        sp(70, 232, 11, '#ff5fc4') +
        sp(889, 232, 11, '#5ff0ff') +
        `<rect x="130" y="548" width="820" height="88" fill="none" stroke="#fff" stroke-width="8"/>${bar}<rect x="0" y="750" width="1080" height="8" fill="#5ff0ff"/>`,
    ) +
      logo(440, 24, 200) +
      `<div class=t style="top:196px;font:400 46px/1 Prs;color:#5ff0ff">LEVEL UP</div><div class=t style="top:286px;font:400 158px/1 Prs;color:#ffe14d;text-shadow:9px 9px 0 #ff3d8b;letter-spacing:-.02em">${E.big}</div><div class=t style="top:488px;font:400 34px/1 Prs">Loading new year...</div><div class=t style="top:664px;font:400 29px/1 Prs;color:#8bea3f">95% done. Player, book now!</div>` +
      `<div class=t style="top:780px;font-size:36px;font-weight:700">${E.festival} stay, ${E.date}</div>` +
      price({ st: 'top:828px', s: 98, ff: 'Beb', c: '#ffe14d' }).replace('font:400 98px', 'font:400 118px') +
      note(938, '#d6d0ff') +
      off({ y: 976, ic: 44, f: 24, gap: 6, c: ['#5ff0ff', '#ff7fcb', '#ffe14d', '#8bea3f'] }) +
      foot('#5ff0ff', '#120b3a'),
  );
}

// 18. first sunrise, paper-cut
{
  const ly = (y, a, ph, c, p = 170) => {
    let d = `M0 ${H}`;
    for (let x = 0; x <= W; x += 15) d += `L${x} ${(y + Math.sin(x / p + ph) * a + Math.sin(x / (p * 0.41) + ph * 1.7) * a * 0.33).toFixed(1)}`;
    return `<path d="${d}L${W} ${H}Z" fill="${c}" style="filter:drop-shadow(0 -7px 9px #4a1a2a55)"/>`;
  };
  const tr = (x, y, s) =>
    `<path d="M${x} ${y - s * 2.4}l${s * 0.8} ${s * 1.3}h${-s * 0.3}l${s * 0.55} ${s * 1.1}h${-s * 2.1}l${s * 0.55} ${-s * 1.1}h${-s * 0.3}z" fill="#0d3f47"/>`;
  designs['18-first-sunrise'] = page(
    '#ffd9a0',
    '#0d3f47',
    svg(
      [430, 350, 275, 205]
        .map(
          (q, i) =>
            `<circle cx="540" cy="520" r="${q}" fill="${['#ffc877', '#ffb45c', '#ff9a4a', '#ffe38a'][i]}" style="filter:drop-shadow(0 4px 8px #b3501f44)"/>`,
        )
        .join('') +
        ly(560, 42, 0.6, '#ff7d5a') +
        ly(618, 40, 2.4, '#e2504f') +
        ly(672, 34, 4.1, '#a8355a') +
        ly(722, 24, 1.1, '#15606a') +
        [60, 150, 232, 850, 930, 1022].map((x, i) => tr(x, 762 + (i % 2) * 10, 40)).join('') +
        ly(772, 10, 3, '#0d3f47') +
        [
          [250, 350],
          [300, 322],
          [800, 322],
          [752, 352],
        ]
          .map(([x, y]) => `<path d="M${x - 22} ${y - 8}q12-10 22 6q10-16 22-6" stroke="#0d3f47" stroke-width="5" fill="none" stroke-linecap="round"/>`)
          .join(''),
    ) +
      logo(34, 30, 170, '#0d3f47') +
      `<div class=t style="top:176px;font:400 100px/1 Shr;color:#0d3f47">First sunrise of</div><div class=t style="top:386px;font:400 208px/1 Shr;color:#fff;text-shadow:0 7px 0 #a8355a">${E.big}</div>` +
      `<div class=t style="top:792px;color:#fff;font-size:36px;font-weight:700">Party on ${E.date}, wake up in the hills</div>` +
      price({ st: 'top:836px;color:#fff', s: 100, ff: 'Shr', c: '#ffd76a' }) +
      note(938, '#cfe9e6') +
      off({ y: 976, ic: 44, f: 24, gap: 6, st: 'color:#fff', c: ['#ffd76a', '#ff9d7d', '#8fe0d4'] }) +
      foot('#ff7d5a', '#0a3037'),
  );
}

// 19. synthwave
{
  let g = '';
  for (let i = 0; i <= 13; i++) g += `<path d="M0 ${(560 + Math.pow(i / 13, 2.1) * 210).toFixed(1)}h1080"/>`;
  for (let i = -16; i <= 16; i++) g += `<path d="M${540 + i * 36} 560L${540 + i * 170} 772"/>`;
  let sb = '';
  [0, 1, 2, 3, 4, 5].forEach(i => (sb += `<rect x="250" y="${416 + i * 30}" width="580" height="${5 + i * 3.2}" fill="#000"/>`));
  let st = '';
  for (let i = 0; i < 130; i++) st += `<circle cx="${R() * W}" cy="${R() * 520}" r="${0.8 + R() * 2}" fill="#fff" opacity="${0.4 + R() * 0.6}"/>`;
  designs['19-80s-neon'] = page(
    'linear-gradient(180deg,#12022f 0,#4a0a77 30%,#e0218a 41.4%,#14022e 41.6%,#14022e 100%)',
    '#fff',
    svg(
      `<defs><linearGradient id=sun x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe95c"/><stop offset=".55" stop-color="#ff7a3d"/><stop offset="1" stop-color="#ff2f92"/></linearGradient><mask id=sm><rect width="1080" height="1350" fill="#fff"/>${sb}</mask><clipPath id=hz><rect width="1080" height="560"/></clipPath></defs>${st}<g clip-path="url(#hz)"><circle cx="540" cy="404" r="280" fill="#ff4f9d" opacity=".4" style="filter:blur(40px)"/><circle cx="540" cy="404" r="226" fill="url(#sun)" mask="url(#sm)"/></g><path d="M0 560L110 462 190 520 300 420 400 560zM1080 560L980 452 900 512 790 414 680 560z" fill="#1d0545" stroke="#38e6ff" stroke-width="4"/><g stroke="#ff3fc0" stroke-width="3" fill="none">${g}</g><path d="M0 560h1080" stroke="#9ff6ff" stroke-width="5"/>`,
    ) +
      logo(445, 16, 190) +
      `<div class=t style="top:268px;font:400 238px/1.06 Aud;letter-spacing:-.03em;background:linear-gradient(180deg,#e9fdff 18%,#59cfff 46%,#1d2c9c 52%,#ff6fd0 60%,#fff0fa 84%);-webkit-background-clip:text;color:transparent;filter:drop-shadow(0 0 3px #fff) drop-shadow(0 8px 14px #12022f)">${E.big}</div><div class=t style="top:462px;font:400 168px/1 Daf;color:#ff5fd0;transform:rotate(-5deg);text-shadow:0 0 16px #ff1fa8,0 0 4px #fff,0 6px 0 #5a0a68">${E.party}</div>` +
      `<div class=t style="top:786px;font-size:36px;font-weight:700">Stay with us on ${E.date}</div>` +
      price({ st: 'top:830px', s: 106, ff: 'Ant', c: '#5cecff', fx: 'text-shadow:0 0 22px #1fa8ff' }) +
      note(940, '#f0cdf0') +
      off({ y: 978, ic: 44, f: 24, gap: 6, c: ['#5cecff', '#ff7fd6', '#ffd95c'] }) +
      foot('linear-gradient(90deg,#ff2f92,#a52bff)', '#fff'),
  );
}

// 20. photo board
{
  const pol = (x, y, w, h, bg, rot, cap, al = 'center') =>
    `<div class=a style="left:${x}px;top:${y}px;width:${w + 32}px;height:${h + 84}px;background:#fffdf6;box-shadow:0 14px 26px #2a140844;transform:rotate(${rot}deg)"><div style="margin:16px;width:${w}px;height:${h}px;background:${bg}"></div><div style="text-align:${al};padding:0 24px;font:400 43px/1 Cav;color:#2b2320;margin-top:-6px">${cap}</div></div><div class=a style="left:${x + w / 2 - 34}px;top:${y - 18}px;width:100px;height:36px;background:#ffd23fcc;transform:rotate(${rot - 3}deg)"></div>`;
  designs['20-photo-memories'] = page(
    '#1c7c86',
    '#fff',
    svg(ray(540, 470, 16, '#24909a', 1100) + conf(W, H, 60, 170, 770, () => false)) +
      pol(36, 300, 420, 300, `url(${PHOTOS}/dusk-deck.jpg) 82% 70%/720px auto`, -5, 'Sunset deck', 'left') +
      pol(596, 288, 410, 290, `url(${PHOTOS}/valley.jpg) 30% 40%/820px auto`, 4, 'Morning view', 'right') +
      pol(330, 392, 390, 268, `url(${PHOTOS}/dusk-deck.jpg) 96% 100%/1120px auto`, -1, 'Party lights on') +
      logo(34, 28, 176, '#0e4a52') +
      `<div class=a style="left:268px;top:30px;font:400 104px/1 Pac;color:#ffd23f;white-space:nowrap;text-shadow:0 5px 0 #0e4a52">Next memory:</div><div class=a style="left:272px;top:170px;font:400 96px/1 Lil;white-space:nowrap;text-shadow:0 5px 0 #0e4a52">New Year ${E.big}</div>` +
      `<div class=a style="left:0;right:0;top:776px;bottom:0;background:#0e4a52"></div><div class=t style="top:794px;font-size:36px;font-weight:700">Stay with us on ${E.date}</div>` +
      price({ st: 'top:836px', s: 102, ff: 'Lil', c: '#ffd23f' }) +
      note(942, '#cdeaec') +
      off({ y: 980, ic: 44, f: 24, gap: 5, c: ['#ffd23f', '#ff9d7d', '#8fe8e0'] }) +
      foot('#ffd23f', '#0e3a40'),
  );
}

// 21. disco ball over the lit deck, the bright party look
designs['21-disco-ball'] = page(
  '#2a0845',
  '#fff',
  `<img class=a src=${PHOTOS}/dusk-deck.jpg style="height:800px;left:-150px;top:30px;filter:saturate(1.45) brightness(1.18) contrast(1.05)"><div class=a style="inset:0;background:linear-gradient(180deg,#3a0a6e 0,#7a1296 90px,#d61f9a80 366px,#ff3d7a10 510px,#2a084500 670px,#3b0a5e 824px,#24063f 100%)"></div>` +
    beams(W, H) +
    svg(conf(W, H, 230, 0, 890, (x, y) => (x > 300 && x < 780 && y < 160) || (y > 140 && x > 70 && x < 1010))) +
    `<img class=a src=${LOGO} style="left:445px;width:190px;top:18px;filter:brightness(1.25) drop-shadow(0 0 3px #1a0330) drop-shadow(0 2px 14px #1a0330)"><img class=a src=${ART}/disco.png style="left:-6px;width:1092px;top:92px;filter:drop-shadow(0 18px 22px #1a0330b0)">` +
    `<div class=t style="top:516px;font:400 122px/1 Pac;color:#ffe14d;text-shadow:0 0 18px #ff2f92,0 0 46px #ff2f92,0 4px 0 #c4126f">${E.party}</div>` +
    `<div class=t style="top:668px"><span style="display:inline-block;transform:rotate(-1.5deg);background:#ffe14d;color:#2a0845;font-size:40px;font-weight:750;line-height:1;padding:15px 34px 10px;border-radius:8px;box-shadow:0 8px 20px #1a033080">Stay bookings open for ${E.date}</span></div>` +
    price({ st: 'top:752px', s: 118, ff: 'Ant', c: '#ffe14d', fx: 'text-shadow:0 6px 0 #c4126f,0 12px 30px #1a0330' }) +
    note(888, '#fff') +
    off({
      y: 930,
      ic: 62,
      f: 24,
      gap: 12,
      disc: 1,
      c: ['#ff2f92', '#ff7a1a', '#ffc21a', '#ff4d6d', '#a855f7', '#22c3e6', '#ff9f1c', '#ffd23f', '#ec4899', '#38d39f'],
    }) +
    foot('linear-gradient(90deg,#ff2f92,#ff7a1a 50%,#ffc21a)', '#1d0730'),
);

module.exports = designs;
