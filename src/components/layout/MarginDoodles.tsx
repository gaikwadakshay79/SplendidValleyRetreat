import { useEffect, useRef, useState } from 'react';
import drawings from '@/assets/brand/retreat-doodles.svg?no-inline';

type Sketch = { x: number; y: number; radius: number; angle: number; motif: number };

function scatter(width: number, height: number, seed: number) {
  // Keep existing sketches in place when more content loads below them.
  const random = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 2 ** 32;
  };
  const sketches: Sketch[] = [];
  const cells = new Map<number, Sketch[]>();
  const stride = Math.ceil(width / 120) + 2;
  for (let top = 0; top < height; top += 240) {
    // Stagger the inner edge without cutting through individual sketches.
    const insets = Array.from({ length: 3 }, () => random() ** 2 * Math.min(48, width * 0.22));
    // Pack the larger subjects first and fill pockets with smaller details.
    for (const size of [42, 29, 19, 12]) {
      if (size > width / 2) continue;
      const attempts = Math.ceil((width * 240) / (size * size));
      for (let i = 0; i < attempts; i++) {
        const radius = size * (0.8 + random() * 0.32);
        const y = top + random() * 240;
        // The outermost strokes reach 48 SVG units from the rotation center.
        const reach = 48 * (radius / 36) + 1;
        const available = width - 2 * reach - insets[Math.floor((y - top) / 80)]!;
        if (available < 0 || y < reach) continue;
        const x = reach + random() * available;
        const cell = Math.floor(y / 120) * stride + Math.floor(x / 120);
        const motif = Math.floor(random() * 16);
        let crowded = false;
        for (let row = -1; row <= 1 && !crowded; row++) {
          for (let col = -1; col <= 1; col++) {
            const neighbors = cells.get(cell + row * stride + col);
            if (neighbors?.some(s => {
              const gap = motif === s.motif ? 120 : radius + s.radius + 2;
              return (s.x - x) ** 2 + (s.y - y) ** 2 < gap ** 2;
            })) {
              crowded = true;
              break;
            }
          }
        }
        if (crowded) continue;
        const sketch = { x, y, radius, motif, angle: random() * 54 - 27 };
        if (y + reach <= height) sketches.push(sketch);
        if (!cells.has(cell)) cells.set(cell, []);
        cells.get(cell)!.push(sketch);
      }
    }
  }
  return sketches;
}

export function MarginDoodles({ side }: { side: 'left' | 'right' }) {
  const ref = useRef<SVGSVGElement>(null);
  const [sketches, setSketches] = useState<Sketch[]>([]);
  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => {
      if (!entry) return;
      const { width, height } = entry.contentRect;
      setSketches(scatter(width, height, side === 'left' ? 137 : 859));
    });
    observer.observe(ref.current!);
    return () => observer.disconnect();
  }, [side]);

  return (
    <svg ref={ref} className={`margin-doodles margin-doodles--${side}`} aria-hidden="true"
      fill="none" stroke="currentColor" strokeWidth="2.7" strokeLinecap="round" strokeLinejoin="round">
      {sketches.map(({ x, y, radius, motif, angle }, index) => (
        <use key={index} href={`${drawings}#drawing-${motif}`}
          transform={`translate(${x} ${y}) rotate(${angle}) scale(${radius / 36})`} />
      ))}
    </svg>
  );
}
