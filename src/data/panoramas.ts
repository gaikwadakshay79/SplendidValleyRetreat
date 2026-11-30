import type { Panorama } from '@/types';

/**
 * The 360° views on The retreat page: five scenes exported from OpenPanoStudio,
 * with yaw 0 at true north. Tiles are in public/tours/svr/; names, order and
 * opening views are in its data.js. Empty this list to hide the viewer.
 */
export const panoramas: Panorama[] = [
  {
    id: 'svr',
    title: 'Splendid Valley Retreat',
    alt: 'Five 360° aerial views of the retreat: the A-frame cottages, the café and gardens, the poolside lawn, the treehouse, and the hilltop with the valley around',
    tour: { path: '/tours/svr' },
    placeholder: false,
  },
];
