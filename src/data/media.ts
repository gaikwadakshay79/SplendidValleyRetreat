import type { MediaItem, MediaKey } from '@/types';

/**
 * Every picture on the site, by key: the file name in media/originals/ without
 * its extension. To replace one, overwrite the original, run `npm run media`,
 * rewrite `alt`, set `placeholder: false` and delete `credit`.
 *
 * Drone photographs are the retreat's own (28 November 2026). Cottage and dorm
 * pictures are views of the drawings. Entries with `placeholder: true` are
 * licensed stand-ins from Wikimedia Commons, credited on /credits.
 */
export const mediaLibrary: Record<MediaKey, MediaItem> = {
  valley: { alt: 'Forested hills across the valley from the retreat, under white clouds', position: '50% 60%', placeholder: false },
  ridge: { alt: 'A wooded hill above the retreat under a bright sky', position: '60% 50%', placeholder: false },
  hills: { alt: 'A long hazy ridge covered in forest, facing the retreat', placeholder: false },
  'cafe-treehouse': { alt: 'The open café with its roof terrace, and the deck built around a tree', position: '50% 80%', placeholder: false },
  'roof-terrace': { alt: 'Camping tents on the roof terrace above the café, forest behind', position: '60% 60%', placeholder: false },
  gardens: { alt: 'Stepping stones and green tables on the terraced lawns below the café', placeholder: false },
  treehouse: { alt: 'The treehouse deck under a wide tree', position: '50% 90%', placeholder: false },
  'small-cottage': { alt: 'Two white A-frame cottages with glass fronts and a shared railed verandah', placeholder: false },
  cottage: { alt: 'Design view of two cottages with orange pitched roofs, stairs and timber decks', placeholder: false },
  'cottage-inside': { alt: 'Cutaway design view of a cottage: double bed, bathroom and tea deck', placeholder: false },
  dorm: { alt: 'Design view of the dormitory building with a long posted verandah', placeholder: false },
  'dorm-beds': { alt: 'Design view inside a dormitory: upholstered beds, bedside table and curtained windows', placeholder: false },
  'dorm-inside': { alt: 'Cutaway design view of both dormitories with beds, sitting areas and bathrooms', placeholder: false },
  duplex: { alt: 'The two tiled duplex roofs above the forest, with the treehouse beyond', position: '50% 100%', placeholder: false },
  'food-welcome-drink': {
    alt: 'A glass of green mint lemonade with a mint sprig',
    placeholder: true,
    credit: {
      author: 'Evening42',
      licence: 'CC BY-SA 4.0',
      source: 'https://commons.wikimedia.org/wiki/File:Homemade_Mint_Lemonade,Bangladesh.jpg',
    },
  },
  'food-evening-snacks': {
    alt: 'Crisp kanda bhaji on a steel plate with red chutney',
    placeholder: true,
    credit: {
      author: 'Adityakerkar',
      licence: 'CC BY-SA 4.0',
      source: 'https://commons.wikimedia.org/wiki/File:Kanda_Bhaji.JPG',
    },
  },
  'food-barbecue': {
    alt: 'Paneer and pepper skewers on a grill',
    placeholder: true,
    credit: {
      author: 'Namitakhaire',
      licence: 'CC BY-SA 4.0',
      source: 'https://commons.wikimedia.org/wiki/File:Paneer_Tikka_Kabab.JPG',
    },
  },
  'food-dinner': {
    alt: 'A Maharashtrian thali with chapati, papad, vegetables and curries',
    placeholder: true,
    credit: {
      author: 'Advaitj11',
      licence: 'CC BY-SA 4.0',
      source: 'https://commons.wikimedia.org/wiki/File:Maharashtrian_Thali_2.JPG',
    },
  },
  'food-breakfast': {
    alt: 'A plate of kanda pohe',
    position: '50% 85%',
    placeholder: true,
    credit: {
      author: 'JayanandS',
      licence: 'CC BY-SA 4.0',
      source: 'https://commons.wikimedia.org/wiki/File:Kanda_Pohe.jpg',
    },
  },
  'food-tea': {
    alt: 'Milky tea in a clay cup',
    placeholder: true,
    credit: {
      author: 'Ravi Dwivedi',
      licence: 'CC BY-SA 4.0',
      source: 'https://commons.wikimedia.org/wiki/File:Tea_served_in_Kulhar_in_India.jpg',
    },
  },
  'food-misal': {
    alt: 'Kolhapuri misal pav with onion, lemon and buttermilk',
    placeholder: true,
    credit: {
      author: 'Ankushkr2020',
      licence: 'CC BY-SA 4.0',
      source: 'https://commons.wikimedia.org/wiki/File:Kolhapuri_Misal_Pav.jpg',
    },
  },
  'food-pithla': {
    alt: 'Bhakri beside a pan of yellow pitla',
    placeholder: true,
    credit: {
      author: 'Om Bankar',
      licence: 'CC BY-SA 4.0',
      source: 'https://commons.wikimedia.org/wiki/File:Pithla_Bhakri_NMM_Soc_Thane_Maharashtra_01.jpg',
    },
  },
  'room-standin': {
    alt: 'A bright hotel room with a double bed and timber floor',
    placeholder: true,
    credit: {
      author: 'Daniela',
      licence: 'CC BY 2.0',
      source: 'https://commons.wikimedia.org/wiki/File:Premium_Cottage_-_bedroom_with_%22Hinterland_view%22_(12064108313).jpg',
    },
  },
};
