/**
 * Titles and descriptions of the fixed pages. Read by src/hooks/useSeo.ts and
 * by scripts/postbuild.mjs. Keep this file free of imports.
 */
export interface PageSeo {
  path: string;
  title: string;
  description: string;
  /** Media key of the picture used for link previews. */
  image: string;
}

export const siteName = 'Splendid Valley Retreat';

export const pageSeo = {
  home: {
    path: '/',
    title: 'Splendid Valley Retreat, Panshet | Good food, great view',
    description:
      'A hillside stay at Wadghar, Panshet. Cottages, dormitories, duplexes and rooms, with a food package from the welcome drink to breakfast.',
    image: 'valley',
  },
  rooms: {
    path: '/rooms',
    title: 'Cottages, dormitories and rooms',
    description: 'Small cottages, cottages, dormitories, duplexes with internal pools and deluxe rooms, with sizes and guests.',
    image: 'small-cottage',
  },
  dining: {
    path: '/dining',
    title: 'Food package and menu',
    description: 'What the food package includes, and the Maharashtrian menu with prices.',
    image: 'food-dinner',
  },
  amenities: {
    path: '/amenities',
    title: 'The retreat in 360°',
    description: 'Look around the café, the treehouse deck, the lawns and the hills at Splendid Valley Retreat.',
    image: 'cafe-treehouse',
  },
  contact: {
    path: '/contact',
    title: 'Book your stay',
    description: 'Call, WhatsApp or send your dates to Splendid Valley Retreat, Wadghar, Panshet.',
    image: 'valley',
  },
  credits: {
    path: '/credits',
    title: 'Photo credits',
    description: 'Credits and sources of the stand-in photographs shown on this site.',
    image: 'valley',
  },
} satisfies Record<string, PageSeo>;

export type PageKey = keyof typeof pageSeo;

export function formatTitle(title: string): string {
  return title.includes(siteName) ? title : `${title} | ${siteName}`;
}
