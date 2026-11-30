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
    title: 'Splendid Valley Retreat, Panshet | Cottages near Pune',
    description:
      'A hillside stay in the Panshet forest near Pune. Cottages, dormitories and duplexes for couples and groups, with Maharashtrian food. Call to book.',
    crumb: 'Home',
  },
  rooms: {
    path: '/rooms',
    title: 'Cottages, Dormitories and Duplexes',
    description:
      'Stay in Panshet: A-frame small cottages, cottages with a tea deck, group dormitories, duplexes with an internal pool and deluxe rooms. Sizes and guests.',
    crumb: 'Rooms',
    image: 'small-cottage',
  },
  dining: {
    path: '/dining',
    title: 'Food Package and Maharashtrian Menu',
    description:
      'The stay package from welcome drink and barbecue to unlimited thali dinner and breakfast, plus a veg and non-veg Maharashtrian menu with prices.',
    crumb: 'Food',
    image: 'food-dinner',
  },
  amenities: {
    path: '/amenities',
    title: 'Café, Treehouse and 360° Views',
    description:
      'Look around Splendid Valley Retreat in 360°: the open-air café, roof terrace, treehouse deck, lawns and the forested hills of Panshet.',
    crumb: 'The retreat',
    image: 'cafe-treehouse',
  },
  contact: {
    path: '/contact',
    title: 'Book Your Stay in Panshet',
    description:
      'Book a cottage, dormitory or room at Splendid Valley Retreat, Wadghar, Panshet. Call or WhatsApp Monali Gaikwad on +91 97628 11807, or send your dates.',
    crumb: 'Contact',
  },
  credits: {
    path: '/credits',
    title: 'Photo Credits',
    description: 'Credits and sources of the stand-in photographs shown on this site.',
    crumb: 'Photo credits',
    noindex: true,
  },
} satisfies Record<string, PageSeo>;

export type PageKey = keyof typeof pageSeo;

export function formatTitle(title: string): string {
  return title.includes(siteName) ? title : `${title} | SVR Panshet`;
}
