import type { IconName } from '@/data/icons';
import type { PackageIcon } from '@/types';

/** One icon of the site's set per serving of the food package. */
export const packageIcons: Record<PackageIcon, IconName> = {
  drink: 'welcome-drink',
  tea: 'tea',
  grill: 'barbecue',
  dinner: 'thali',
  breakfast: 'breakfast',
};
