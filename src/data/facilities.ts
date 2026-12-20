import data from '../../content/facilities.json' with { type: 'json' };
import type { IconName } from './icons.ts';

/**
 * What there is to do and use at the retreat. Edit content/facilities.json.
 * `soon` is planned or being built: it is shown as coming soon and never as
 * available. Move an item across when it opens.
 */
export interface Facility {
  icon: IconName;
  title: string;
  line: string;
}

export interface FacilityGroup {
  title: string;
  items: Facility[];
}

export const facilityGroups = data.groups as FacilityGroup[];
export const facilitiesNow: Facility[] = facilityGroups.flatMap((group) => group.items);
export const facilitiesSoon = data.soon as Facility[];
/** Media keys of the pictures in the carousel on The retreat page. */
export const retreatGallery: string[] = data.gallery;
