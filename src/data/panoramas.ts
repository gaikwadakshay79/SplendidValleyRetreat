import data from '../../content/panoramas.json' with { type: 'json' };
import type { Panorama } from '../types/index.ts';

/** The 360° views on The retreat page. Edit content/panoramas.json; empty its list to hide the viewer. */
export const panoramas = data.panoramas as Panorama[];
