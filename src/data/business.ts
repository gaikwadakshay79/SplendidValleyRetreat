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
    'Splendid Valley Retreat is a hillside stay in the Panshet forest at Wadghar, near Pune, with cottages, dormitories, duplexes and Maharashtrian food.',
  email: 'swapnilagale26@gmail.com',
  address: { line: 'Wadghar', town: 'Panshet', postcode: '402302', state: 'Maharashtra', country: 'IN' },
  /** The pin of the retreat's Google Maps listing. */
  geo: { latitude: 18.358113, longitude: 73.6016119 },
  mapUrl: 'https://maps.app.goo.gl/nbdXBECsJC5xMsHA7',
  instagram: { url: 'https://www.instagram.com/splendid_valley_retreat_/', handle: '@splendid_valley_retreat_' },
  amenities: ['Open-air café', 'Roof terrace', 'Treehouse deck', 'Wi-Fi', 'Food package'],
};
