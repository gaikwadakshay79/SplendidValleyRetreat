/**
 * The valley of the poster as a point cloud: hills, water, a lit cabin, the
 * stepped path with its lamps, and the sun setting behind the ridge. It is an
 * illustration built from formulas, not a survey of the site.
 *
 * Layout per point: x, y, z, tone (0 low ground to 1 high ground), gold (0 or 1).
 */
export const STRIDE = 5;
export const EYE = { x: 0, y: 15, z: -6 } as const;
/** Where the callout's leader ends: the cabin's ridge. */
export const CABIN = { x: 15, z: 46 } as const;

function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

function hash(x: number, z: number): number {
  const n = Math.sin(x * 127.1 + z * 311.7) * 43758.5453;
  return n - Math.floor(n);
}

function noise(x: number, z: number): number {
  const xi = Math.floor(x);
  const zi = Math.floor(z);
  const u = (x - xi) ** 2 * (3 - 2 * (x - xi));
  const v = (z - zi) ** 2 * (3 - 2 * (z - zi));
  const a = hash(xi, zi) * (1 - u) + hash(xi + 1, zi) * u;
  const b = hash(xi, zi + 1) * (1 - u) + hash(xi + 1, zi + 1) * u;
  return a * (1 - v) + b * v;
}

const fbm = (x: number, z: number) => noise(x, z) * 0.55 + noise(x * 2.1, z * 2.1) * 0.3 + noise(x * 4.3, z * 4.3) * 0.15;

const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

export function heightAt(x: number, z: number): number {
  const near = smooth(78, 20, z) * (4 + fbm(x * 0.05, z * 0.05) * 5);
  const sides = Math.max(0, Math.abs(x - 26) - (26 + z * 0.22)) * 0.2 * smooth(30, 110, z);
  const ridge = smooth(135, 235, z) * (12 + 44 * fbm(x * 0.011 + 4, z * 0.006));
  const back = smooth(240, 400, z) * (16 + 78 * fbm(x * 0.0075 + 11, z * 0.004));
  const rough = fbm(x * 0.12, z * 0.12) * 2.4 * smooth(0, 3, near + sides + ridge);
  return Math.max(0, near + sides + ridge + back + rough - 1.6);
}

export function buildValley(): Float32Array {
  const rand = seeded(7);
  const out: number[] = [];
  const push = (x: number, y: number, z: number, tone: number, gold = 0) => out.push(x, y, z, tone, gold);

  // Skyline per direction, filled front to back, hides ground behind nearer ground.
  const BINS = 720;
  const SPAN = 1.2;
  const sky = new Float32Array(BINS).fill(-1);
  const bin = (x: number, z: number) =>
    Math.min(BINS - 1, Math.max(0, Math.round(((Math.atan2(x - EYE.x, z - EYE.z) + SPAN) / (2 * SPAN)) * (BINS - 1))));
  const elevation = (x: number, y: number, z: number) => Math.atan2(y - EYE.y, Math.hypot(x - EYE.x, z - EYE.z));

  // Ground: rows spaced by distance, so far hills keep their density on screen.
  const ROWS = 420;
  for (let row = 0; row < ROWS; row += 1) {
    const z = 10 * Math.pow(46, row / ROWS);
    const left = -18 - z * 0.7;
    const right = 18 + z * 0.98;
    const columns = 380;
    for (let c = 0; c < columns; c += 1) {
      const x = left + ((c + rand()) / columns) * (right - left);
      const zz = z * (1 + (rand() - 0.5) * 0.012);
      const y = heightAt(x, zz);
      const water = y < 0.05;
      if (water && (row % 3 !== 0 || rand() < 0.45)) continue;
      const e = elevation(x, y, zz);
      const b = bin(x, zz);
      if (e < (sky[b] ?? -1) - 0.003) continue;
      if (e > (sky[b] ?? -1)) sky[b] = e;
      push(x, y, zz, water ? 0.16 : Math.min(1, 0.14 + y / 92 + (rand() - 0.5) * 0.2));
    }
  }

  // Trees on the near slopes and the far shore.
  for (let i = 0; i < 420; i += 1) {
    const z = 28 + rand() ** 1.6 * 150;
    const x = (rand() - 0.5) * (70 + z * 1.5) + 10;
    const base = heightAt(x, z);
    if (base < 0.4 || Math.hypot(x - CABIN.x, z - CABIN.z) < 12 || (z < 46 && Math.abs(x - 11) < 9)) continue;
    if (elevation(x, base + 6, z) < (sky[bin(x, z)] ?? -1) - 0.01) continue;
    const tall = 4 + rand() * 5;
    const points = Math.round(150 - z * 0.5);
    for (let p = 0; p < points; p += 1) {
      const t = rand();
      const r = (1 - t) * tall * 0.3 * Math.sqrt(rand());
      const a = rand() * Math.PI * 2;
      push(x + Math.cos(a) * r, base + t * tall, z + Math.sin(a) * r, 0.2 + t * 0.35);
    }
  }

  // The cabin, its gable towards the path: roof planes, a lit front, a railed deck on posts.
  const floor = heightAt(CABIN.x, CABIN.z) + 2;
  const W = 6;
  const D = 5;
  const H = 3.6;
  const roof = 4.4;
  const front = CABIN.z - D;
  for (let i = 0; i < 9000; i += 1) {
    const side = rand();
    const u = rand() * 2 - 1;
    const v = rand();
    if (side < 0.34) {
      const s = rand() < 0.5 ? -1 : 1;
      const z = CABIN.z + (rand() * 2 - 1) * (D + 1.6);
      push(CABIN.x + s * (W + 1.8) * v, floor + H + roof - 5.2 * v, z, 0.5 + rand() * 0.25);
    } else if (side < 0.48) {
      // The bright edge of the roof.
      const s = rand() < 0.5 ? -1 : 1;
      push(CABIN.x + s * (W + 1.8) * v, floor + H + roof - 5.2 * v + (rand() - 0.5) * 0.35, front - 1.6, 0.96);
    } else if (side < 0.78) {
      const x = u * W;
      const y = v * (H + roof * (1 - Math.abs(u)));
      const door = Math.abs(x) < 1.1 && y < 3;
      const pane = Math.abs(Math.abs(x) - 3.6) < 1.2 && y > 0.9 && y < 2.9;
      const gable = Math.abs(x) < 1.3 && y > 4.2 && y < 5.8;
      const lit = door || pane || gable;
      push(CABIN.x + x, floor + y, front, lit ? 1 : 0.42 + rand() * 0.16, lit ? 1 : 0);
    } else if (side < 0.88) {
      push(CABIN.x + u * (W + 1.2), floor - 0.1, front - rand() * 3.2, 0.6 + rand() * 0.2);
    } else if (side < 0.95) {
      push(CABIN.x + u * (W + 1.2), floor + (rand() < 0.5 ? 1 : 0.55), front - 3.2, 0.9);
    } else {
      const post = (Math.round(rand() * 5) / 5) * 2 - 1;
      push(CABIN.x + post * (W + 1.2), floor - 2.4 + v * 3.4, front - 3.2, 0.75);
    }
  }

  // Stone steps down from the cabin, with a lamp at every third step.
  for (let step = 0; step < 15; step += 1) {
    const t = step / 14;
    const z = CABIN.z - D - 4 - t * 24;
    const x = CABIN.x - 1 - t * 7 + Math.sin(t * 5) * 1.6;
    const y = heightAt(x, z) + 0.35;
    for (let p = 0; p < 150; p += 1) push(x + (rand() - 0.5) * 3, y, z + (rand() - 0.5) * 0.8, 0.66 + rand() * 0.2);
    if (step % 3 === 1) {
      for (const s of [-1, 1]) {
        const lx = x + s * 2.6;
        const ly = heightAt(lx, z);
        for (let p = 0; p < 12; p += 1) push(lx, ly + (p / 12) * 1.5, z, 0.5);
        for (let p = 0; p < 46; p += 1) {
          push(lx + (rand() - 0.5) * 0.7, ly + 1.6 + rand() * 0.7, z + (rand() - 0.5) * 0.7, 1, 1);
        }
      }
    }
  }

  // The sun, cut by whatever skyline stands in front of it.
  const sun = { x: 205, y: 112, z: 470, r: 44 };
  for (let i = 0; i < 5200; i += 1) {
    const r = Math.sqrt(rand()) * sun.r;
    const a = rand() * Math.PI * 2;
    const x = sun.x + Math.cos(a) * r;
    const y = sun.y + Math.sin(a) * r;
    if (elevation(x, y, sun.z) > (sky[bin(x, sun.z)] ?? -1) + 0.004) push(x, y, sun.z, 1, 1);
  }

  return new Float32Array(out);
}
