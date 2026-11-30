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
  /** From the drone's position above the retreat, 28 November 2026. */
  geo: { latitude: 18.358, longitude: 73.6016 },
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Splendid+Valley+Retreat+Wadghar+Panshet',
  amenities: ['Open-air café', 'Roof terrace', 'Treehouse deck', 'Wi-Fi', 'Food package'],
};
