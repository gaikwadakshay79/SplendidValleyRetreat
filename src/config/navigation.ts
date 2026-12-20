import data from '../../content/navigation.json' with { type: 'json' };
import type { NavItem } from '@/types';

/** The header menu. Edit content/navigation.json. Keep the addresses: old links depend on them. */
export const primaryNav: NavItem[] = data.primary;
export const contactCta: NavItem = data.cta;
