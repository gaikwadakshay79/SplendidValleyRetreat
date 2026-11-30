import type { Panorama } from '@/types';

/**
 * The 360° views on The retreat page: three drone spheres of 28 November 2026,
 * stitched by scripts/stitch (yaw 0 is true north). Tiles are in public/tours/svr/.
 * Empty this list to hide the viewer.
 */
export const panoramas: Panorama[] = [
  {
    id: 'svr',
    title: 'Splendid Valley Retreat',
    alt: '360° aerial views of the retreat: the A-frame cottages above the valley, the café and lawns, and the duplex roofs with the valley behind',
    tour: { path: '/tours/svr', north: { cabins: 0, cafe: 0, terrace: 0 } },
    placeholder: false,
  },
];
