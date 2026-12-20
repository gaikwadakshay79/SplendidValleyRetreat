import data from '../../content/menu.json' with { type: 'json' };
import type { MenuGroup } from '../types/index.ts';

/** The menu. Edit content/menu.json. Prices show only when content/charges.json allows it. */
export const menu = data.groups as MenuGroup[];
