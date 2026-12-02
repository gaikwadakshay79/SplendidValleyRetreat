/**
 * Titles and descriptions of the fixed pages. Read by src/hooks/useSeo.ts and
 * by scripts/postbuild.mjs. Keep this file free of imports.
 */
export interface PageSeo {
  path: string;
  /** Under about 60 characters, so search results show it whole. */
  title: string;
  /** About 120 to 155 characters. */
  description: string;
  /** Short name in breadcrumbs. */
  crumb: string;
  /** Media key of the link preview. Without one, the logo card (/brand/share.jpg) is used. */
  image?: string;
  noindex?: boolean;
}

export const siteName = 'Splendid Valley Retreat';

export const pageSeo = {
  home: {
    path: '/',
    title: 'Splendid Valley Retreat, Panshet | Forest Stay near Pune',
    description:
      'A forest stay at Panshet, 47 km from Pune. Cottages and dorms for couples and groups, a shared pool, and Maharashtrian food included. Rated 4.9 on Google.',
    crumb: 'Home',
  },
  rooms: {
    path: '/rooms',
    title: 'Cottages, Dormitories and Duplexes',
    description:
      'Stay in Panshet: A-frame cottages, cottages with a tea deck, group dormitories for up to 12 and deluxe rooms, food included. Duplexes opening soon.',
    crumb: 'Rooms',
    image: 'valley',
  },
  dining: {
    path: '/dining',
    title: 'Food Package and Maharashtrian Menu',
    description:
      'Five meals with every stay, from welcome drink and barbecue to unlimited thali dinner and breakfast, plus a veg and non-veg Maharashtrian menu.',
    crumb: 'Food',
  },
  amenities: {
    path: '/amenities',
    title: 'Pool, Café, Treehouse and 360° Views',
    description:
      'Look around Splendid Valley Retreat in 360°: the shared pool and shacks, café, roof terrace, treehouse, bonfire nights and the hills of Panshet.',
    crumb: 'The retreat',
    image: 'dusk-deck',
  },
  contact: {
    path: '/contact',
    title: 'Book Your Stay in Panshet',
    description:
      'Book a cottage, dormitory or room at Splendid Valley Retreat, Vadghar, Panshet. Check in 1 pm, out 11 am. Call or WhatsApp +91 75882 87879.',
    crumb: 'Contact',
  },
  terms: {
    path: '/terms',
    title: 'Booking Terms',
    description: 'Advance, cancellation, date changes, check-in times and what every stay includes at Splendid Valley Retreat, Panshet.',
    crumb: 'Terms',
  },
  privacy: {
    path: '/privacy',
    title: 'Privacy Policy',
    description: 'What Splendid Valley Retreat does with the name, phone and dates you send with a booking enquiry, and how to ask us to delete them.',
    crumb: 'Privacy',
  },
  credits: {
    path: '/credits',
    title: 'Photo Credits',
    description: 'Credits and sources of any stand-in photographs shown on this site.',
    crumb: 'Photo credits',
    noindex: true,
  },
} satisfies Record<string, PageSeo>;

export type PageKey = keyof typeof pageSeo;

export function formatTitle(title: string): string {
  return title.includes(siteName) ? title : `${title} | SVR Panshet`;
}
