import { withBase } from '@/lib/paths';

/** Must match scripts/hero-view.py, which makes the two files. */
export const AZ = [-125, 25] as const;
const EL = [-45, 28] as const;

/** Layout per mesh vertex: x, y, z in metres (z north), u, v, and 1 for sky. */
export const MESH_STRIDE = 6;
/** Layout per point: x, y, z in metres. */
export const POINT_STRIDE = 3;

export interface ViewScene {
  picture: HTMLImageElement;
  vertices: Float32Array;
  triangles: Uint16Array;
  points: Float32Array;
}

async function load(path: string): Promise<HTMLImageElement> {
  const image = new Image();
  image.src = withBase(path);
  await image.decode();
  return image;
}

/** A direction in degrees as a unit vector. */
export function direction(azimuth: number, elevation: number): [number, number, number] {
  const a = (azimuth * Math.PI) / 180;
  const e = (elevation * Math.PI) / 180;
  return [Math.sin(a) * Math.cos(e), Math.sin(e), Math.cos(a) * Math.cos(e)];
}

/**
 * The drone's view as a sheet bent to its estimated depth, so the photograph
 * itself moves in parallax, and a scatter of points on the same sheet for the
 * band of light that scans it.
 */
export async function loadViewScene(): Promise<ViewScene> {
  // Phones get the half-size picture: the sheet is the same, and 450 KB lighter.
  const texture = window.innerWidth < 960 ? '/hero/view-small.webp' : '/hero/view.webp';
  const [picture, depth] = await Promise.all([load(texture), load('/hero/depth.png')]);
  const canvas = document.createElement('canvas');
  canvas.width = depth.naturalWidth;
  canvas.height = depth.naturalHeight;
  const context = canvas.getContext('2d', { willReadFrequently: true });
  if (!context) throw new Error('No 2D canvas.');
  context.drawImage(depth, 0, 0);
  const codes = context.getImageData(0, 0, canvas.width, canvas.height).data;

  const codeAt = (u: number, v: number) => {
    const x = Math.min(canvas.width - 1, Math.floor(u * canvas.width));
    const y = Math.min(canvas.height - 1, Math.floor(v * canvas.height));
    return codes[(y * canvas.width + x) * 4] ?? 255;
  };
  const place = (u: number, v: number, code: number): [number, number, number] => {
    const metres = code === 255 ? 900 : 14 * Math.pow(1000 / 14, code / 254);
    const [x, y, z] = direction(AZ[0] + u * (AZ[1] - AZ[0]), EL[1] - v * (EL[1] - EL[0]));
    return [x * metres, y * metres, z * metres];
  };

  const columns = 320;
  const rows = 156;
  const vertices = new Float32Array((columns + 1) * (rows + 1) * MESH_STRIDE);
  let at = 0;
  for (let row = 0; row <= rows; row += 1) {
    for (let column = 0; column <= columns; column += 1) {
      const u = column / columns;
      const v = row / rows;
      const code = codeAt(u, v);
      vertices.set([...place(u, v, code), u, v, code === 255 ? 1 : 0], at);
      at += MESH_STRIDE;
    }
  }
  const triangles = new Uint16Array(columns * rows * 6);
  at = 0;
  for (let row = 0; row < rows; row += 1) {
    for (let column = 0; column < columns; column += 1) {
      const a = row * (columns + 1) + column;
      const b = a + columns + 1;
      triangles.set([a, b, a + 1, a + 1, b, b + 1], at);
      at += 6;
    }
  }

  let seed = 11;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
  const points = new Float32Array(70_000 * POINT_STRIDE);
  let used = 0;
  for (let i = 0; i < 70_000; i += 1) {
    const u = rand();
    const v = rand();
    const code = codeAt(u, v);
    if (code === 255) continue;
    points.set(place(u, v, code), used);
    used += POINT_STRIDE;
  }
  return { picture, vertices, triangles, points: points.subarray(0, used) };
}
