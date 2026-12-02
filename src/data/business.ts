/**
 * Facts about the retreat that both the site and scripts/postbuild.mjs read.
 * Keep this file free of imports and of import.meta.
 */
export const business = {
  name: 'Splendid Valley Retreat',
  shortName: 'SVR',
  place: 'Panshet',
  /** The live address. VITE_SITE_URL overrides it for previews. */
  url: 'https://www.svrpanshet.com',
  tagline: 'Good food. Great view. Memories that stay.',
  description:
    'Splendid Valley Retreat is a hillside stay in the Panshet forest at Vadghar, 47 km from Pune, with cottages, dormitories, a shared pool and Maharashtrian food included.',
  email: 'swapnilagale26@gmail.com',
  address: { line: 'Vadghar', town: 'Panshet', postcode: '412107', state: 'Maharashtra', country: 'IN' },
  /** The pin of the retreat's Google Maps listing. */
  geo: { latitude: 18.358113, longitude: 73.6016119 },
  mapUrl: 'https://maps.app.goo.gl/nbdXBECsJC5xMsHA7',
  instagram: { url: 'https://www.instagram.com/splendid_valley_retreat_/', handle: '@splendid_valley_retreat_' },
  amenities: ['Shared swimming pool', 'Baby pool', 'Open-air café', 'Roof terrace', 'Treehouse deck', 'Free parking', 'Wi-Fi', 'Food package'],
  /** Times as guests read them, and as schema.org wants them. */
  checkIn: { shown: '1 pm', iso: '13:00' },
  checkOut: { shown: '11 am', iso: '11:00' },
  petsAllowed: true,
  /** Measured on Google Maps from Swargate, December 2026. */
  drive: { from: 'Swargate, Pune', km: 47, time: 'about 1 hr 45 min' },
  /** The Google listing, as it stood in December 2026. Update by hand when it changes. */
  google: {
    rating: 4.9,
    count: 11,
    asOf: 'December 2026',
    /** The listing opens on Google Maps, where the reviews are. */
    url: 'https://maps.app.goo.gl/nbdXBECsJC5xMsHA7',
  },
};
