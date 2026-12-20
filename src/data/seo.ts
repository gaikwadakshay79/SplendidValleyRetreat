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
    title: 'Resort in Panshet near Pune | Splendid Valley Retreat',
    description:
      'Forest resort at Panshet, 47 km from Pune: cottages and group dorms for couples, families and groups, with a swimming pool and all meals. 4.9 on Google.',
    crumb: 'Home',
  },
  rooms: {
    path: '/rooms',
    title: 'Cottages, Dorms and Villas in Panshet',
    description:
      'Rooms at our Panshet resort near Pune: A-frame cottages, cottages with a tea deck, group dorms for up to 12 and deluxe rooms, food included. Pool villas soon.',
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
    title: 'Resort with Pool near Pune: 360° Tour',
    description:
      'Look around our Panshet resort in 360°: the swimming pool and shacks, café, roof terrace, treehouse, bonfire nights and the hills above the backwaters.',
    crumb: 'The retreat',
    image: 'dusk-deck',
  },
  contact: {
    path: '/contact',
    title: 'Book a Resort Stay in Panshet near Pune',
    description:
      'Book a cottage, dorm or room at Splendid Valley Retreat, Vadghar, Panshet, 47 km from Pune. Check in 1 pm, out 11 am. Call or WhatsApp +91 75882 87879.',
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
