import data from '../../content/food-package.json' with { type: 'json' };
import type { PackageItem } from '../types/index.ts';

/** The food package, as printed on the retreat's poster. Edit content/food-package.json. */
export const packageItems = data.items as PackageItem[];
