import type { NavItem } from '@/types';

/** The addresses match the previous site, so old links keep working. */
export const primaryNav: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'Rooms', to: '/rooms' },
  { label: 'Food', to: '/dining' },
  { label: 'The retreat', to: '/amenities' },
  { label: 'Contact', to: '/contact' },
];

export const contactCta: NavItem = { label: 'Book your stay', to: '/contact' };
