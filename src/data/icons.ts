/**
 * The site's own icon set, drawn by the method of the icon-set-generator skill
 * (craftwork.design/skills/icon-set-generator, MIT), "Clean" preset:
 * 24 grid, 1.5 stroke, round caps and joins, drawn inside 2–22, colour only
 * from currentColor. Each entry is the inner markup of one <svg>.
 *
 * `npm run icons:preview` writes them to icons/*.svg with style-spec.json and
 * preview.html. Keep this file free of imports: that script reads it directly.
 */
export const iconSpec = {
  grid: 24,
  strokeWidth: 1.5,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  cornerRadius: 2,
  padding: 2,
  opticalBalance: true,
} as const;

const dot = (cx: number, cy: number) => `<circle cx="${cx}" cy="${cy}" r="0.75" fill="currentColor"/>`;

export const icons = {
  // Visit and trust
  star: '<path d="M12 3.5l2.55 5.35 5.85.75-4.3 4.05 1.1 5.85L12 16.65 6.8 19.5l1.1-5.85-4.3-4.05 5.85-.75z" fill="currentColor"/>',
  car: '<path d="M5.5 16.5h-1a1 1 0 0 1-1-1v-3l2-4.5A2 2 0 0 1 7.3 7h9.4a2 2 0 0 1 1.8 1l2 4.5v3a1 1 0 0 1-1 1h-1"/><path d="M9.5 16.5h5M4 12h16"/><circle cx="7.5" cy="16.5" r="2"/><circle cx="16.5" cy="16.5" r="2"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7.5V12l3 2"/>',
  paw: '<circle cx="6.5" cy="10.5" r="1.75"/><circle cx="9.75" cy="6.5" r="1.75"/><circle cx="14.25" cy="6.5" r="1.75"/><circle cx="17.5" cy="10.5" r="1.75"/><path d="M12 12c-2.5 0-5 3-5 5.2 0 1.6 1.3 2.3 2.6 2.3 1 0 1.6-.5 2.4-.5s1.4.5 2.4.5c1.3 0 2.6-.7 2.6-2.3 0-2.2-2.5-5.2-5-5.2z"/>',
  signal: '<path d="M5 19.5v-2M9.5 19.5v-5"/><path d="M14 19.5v-8M18.5 19.5v-11" stroke-opacity="0.35"/>',
  wifi: `<path d="M3 9.5a13 13 0 0 1 18 0M6 13a8.5 8.5 0 0 1 12 0M9 16.5a4 4 0 0 1 6 0"/>${dot(12, 19.5)}`,
  parking: '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M9.5 16.5v-9h3a2.75 2.75 0 0 1 0 5.5h-3"/>',
  guests: '<circle cx="9" cy="8" r="3"/><path d="M3.5 19.5a5.5 5.5 0 0 1 11 0"/><path d="M15.5 5.3a3 3 0 0 1 0 5.4M17.5 14.2a5.5 5.5 0 0 1 3 5.3"/>',
  area: '<path d="M4 4v16h16"/><path d="M4 8h2M4 12h3M4 16h2M8 20v-2M12 20v-3M16 20v-2"/>',

  // Food package
  'welcome-drink': '<path d="M6 8h12l-1.5 11.2a1 1 0 0 1-1 .8h-7a1 1 0 0 1-1-.8z"/><path d="M13 8l2.5-4.5H18M6.7 13h10.6"/>',
  tea: '<path d="M5 11h11v4.5a4.5 4.5 0 0 1-4.5 4.5h-2A4.5 4.5 0 0 1 5 15.5z"/><path d="M16 12.5h1.5a2.25 2.25 0 0 1 0 4.5H16"/><path d="M8.5 3.5c-.8.8-.8 1.7 0 2.5s.8 1.7 0 2.5M12.5 3.5c-.8.8-.8 1.7 0 2.5s.8 1.7 0 2.5"/>',
  barbecue: '<path d="M3.5 20.5l17-17"/><circle cx="8.5" cy="15.5" r="2.25"/><circle cx="12" cy="12" r="2.25"/><circle cx="15.5" cy="8.5" r="2.25"/>',
  thali: '<path d="M2.5 14h19a9.5 4.5 0 0 1-19 0z"/><path d="M5.5 14a3 3 0 0 1 6 0M12.5 14a3 3 0 0 1 6 0"/><path d="M8.5 4.5c-.6.6-.6 1.4 0 2s.6 1.4 0 2M15.5 4.5c-.6.6-.6 1.4 0 2s.6 1.4 0 2"/>',
  breakfast: '<path d="M3.5 12.5h17a8.5 7 0 0 1-17 0z"/><path d="M12 3.5v3M7 5.5l1.5 2M17 5.5l-1.5 2"/>',

  // At the retreat
  pool: '<path d="M3 17c1.5 0 1.5-1 3-1s1.5 1 3 1 1.5-1 3-1 1.5 1 3 1 1.5-1 3-1 1.5 1 3 1M3 20.5c1.5 0 1.5-1 3-1s1.5 1 3 1 1.5-1 3-1 1.5 1 3 1 1.5-1 3-1 1.5 1 3 1"/><path d="M8 14V5.5a2 2 0 0 1 4 0M16 14V5.5a2 2 0 0 1 4 0M8 9h8M8 12h8"/>',
  'baby-pool': '<circle cx="9" cy="8" r="3.5"/><path d="M12.5 8H15M5.5 12.5c0 3.6 2.7 6 6.5 6h3a4 4 0 0 0 4-4v-3l-4 1.5"/>',
  shack: '<path d="M3 11.5L12 4l9 7.5"/><path d="M5.5 10v9.5h13V10"/><path d="M10 19.5v-5h4v5"/>',
  gazebo: '<path d="M3.5 9.5L12 4l8.5 5.5z"/><path d="M5.5 9.5v10M18.5 9.5v10M3.5 19.5h17M12 9.5v3"/>',
  'changing-room': '<path d="M10 5.5a2 2 0 1 1 2 2c0 0 0 .3 0 .8"/><path d="M12 8.3L3.6 15a1 1 0 0 0 .6 1.8h15.6a1 1 0 0 0 .6-1.8z"/>',
  lifeguard: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="3.5"/><path d="M6 6l3.5 3.5M18 6l-3.5 3.5M6 18l3.5-3.5M18 18l-3.5-3.5"/>',
  cafe: '<path d="M4.5 9.5h12v4a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5z"/><path d="M16.5 10.5h1.25a2.25 2.25 0 0 1 0 4.5H16M3.5 20.5h15"/><path d="M9 3.5c-.6.6-.6 1.4 0 2s.6 1.4 0 2"/>',
  dining: '<path d="M7 3.5v17M4.5 3.5v4a2.5 2.5 0 0 0 5 0v-4M17 20.5v-17c-2 0-3.5 2-3.5 5.5v4.5H17"/>',
  tent: '<path d="M2.5 19.5L12 4.5l9.5 15z"/><path d="M12 19.5v-6l-3.5 6M12 13.5l3.5 6"/>',
  treehouse: '<path d="M12 20.5v-7M8.5 20.5h7M5.5 13.5h13"/><path d="M8 13.5v-4l4-3.5 4 3.5v4"/><path d="M3.5 9a4.5 4.5 0 0 1 3-5.5M20.5 9a4.5 4.5 0 0 0-3-5.5"/>',
  bonfire: '<path d="M12 3.5c3 2.6 4.5 5 4.5 7.5a4.5 4.5 0 0 1-9 0c0-1.5.7-2.8 1.8-3.8.2 1.4.9 2.3 1.9 2.8C11 8 11 5.6 12 3.5z"/><path d="M4.5 20.5l15-4M4.5 16.5l15 4"/>',
  music: '<path d="M9 18V5.5l11-2V16"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>',
  badminton: '<path d="M10 18.5h4v2a2 2 0 0 1-4 0z"/><path d="M10 18.5L6.5 4h11L14 18.5M12 4v14.5M8.5 11h7"/>',
  chess: '<circle cx="12" cy="6" r="2.5"/><path d="M9.5 10.5h5M10.5 10.5c0 3-1.5 5.5-2.5 7h8c-1-1.5-2.5-4-2.5-7M6.5 17.5h11v3h-11z"/>',
  kids: '<path d="M3.5 20.5L7 4h10l3.5 16.5"/><path d="M10 4v10M14 4v10M9 14h6"/>',
  housekeeping: '<path d="M11 3.5l1.6 4.4 4.4 1.6-4.4 1.6L11 15.5l-1.6-4.4L5 9.5l4.4-1.6z"/><path d="M17.5 14.5l.85 2.15 2.15.85-2.15.85-.85 2.15-.85-2.15-2.15-.85 2.15-.85z"/>',
  'room-service': '<path d="M3.5 17.5h17M5 17.5a7 7 0 0 1 14 0M12 10.5v-2M10.5 8.5h3M5 20.5h14"/>',
  laundry: `<rect x="4.5" y="3.5" width="15" height="17" rx="2"/><circle cx="12" cy="13" r="4.5"/><path d="M7.5 7h2"/>`,
  'front-desk': '<circle cx="8" cy="15.5" r="4"/><path d="M10.8 12.7L19.5 4M16 7.5l2.5 2.5M13.5 10l2 2"/>',
  'big-screen': '<rect x="3" y="4.5" width="18" height="11.5" rx="1.5"/><path d="M8 20h8M12 16v4"/>',
  'games-room': `<rect x="4" y="4" width="16" height="16" rx="3"/>${dot(8.5, 8.5)}${dot(12, 12)}${dot(15.5, 15.5)}`,
  waterfall: '<path d="M3.5 4.5h9c1.7 0 3 1.3 3 3v4"/><path d="M15.5 14v3M12.5 10.5v6M18.5 9.5v5.5"/><path d="M3.5 20.5c1.5 0 1.5-1 3-1s1.5 1 3 1 1.5-1 3-1 1.5 1 3 1 1.5-1 3-1 1.5 1 3 1"/>',
  atv: '<circle cx="6" cy="16.5" r="3"/><circle cx="18" cy="16.5" r="3"/><path d="M9 16.5h6M6 13.5L8.5 9h7l2.5 4.5M11 9V6.5h2.5"/>',
  bar: '<path d="M4.5 4.5h15L12 12.5z"/><path d="M12 12.5v7.5M8.5 20h7M15.5 4.5l2-1.5"/>',

  // In the rooms
  bed: '<path d="M3 18.5v-12M3 14h18v4.5M21 14v-2.5a3 3 0 0 0-3-3h-7.5V14"/><circle cx="6.75" cy="11" r="1.75"/>',
  mattress: '<rect x="3" y="10.5" width="18" height="6.5" rx="2"/><path d="M8 10.5V17M12 10.5V17M16 10.5V17M5 17v2.5M19 17v2.5"/>',
  bathroom: '<path d="M3.5 12h17v2.5a4.5 4.5 0 0 1-4.5 4.5H8a4.5 4.5 0 0 1-4.5-4.5z"/><path d="M6 12V6a2 2 0 0 1 3.7-1.1M7.5 19l-1 1.5M16.5 19l1 1.5"/>',
  ac: '<path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9"/><path d="M9.5 4.5L12 6l2.5-1.5M9.5 19.5L12 18l2.5 1.5"/>',
  wardrobe: '<rect x="5" y="3.5" width="14" height="17" rx="1.5"/><path d="M12 3.5v17M10 11v2M14 11v2"/>',
  mirror: '<ellipse cx="12" cy="10" rx="5" ry="7"/><path d="M12 17v4M8.5 21h7M10 7.5l2-2M10.5 10.5l3.5-3.5"/>',
  tv: '<rect x="3.5" y="6" width="17" height="11" rx="1.5"/><path d="M9 20.5h6M9.5 3.5L12 6l2.5-2.5"/>',
  sofa: '<path d="M5.5 11V8a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v3"/><path d="M3.5 13a2 2 0 0 1 4 0v1.5h9V13a2 2 0 0 1 4 0v4.5h-17zM5.5 17.5v2M18.5 17.5v2"/>',
  verandah: '<path d="M3.5 6.5h17M3.5 10h17M3.5 19.5h17M5 10v9.5M9.5 10v9.5M14.5 10v9.5M19 10v9.5"/>',
  'glass-front': '<path d="M12 3.5L4 20.5h16z"/><path d="M12 3.5v17M8 12h8"/>',
  stairs: '<path d="M3.5 20.5h4v-4h4v-4h4v-4h5"/>',

  // The stays, while they are being built
  'stay-a-frame': '<path d="M2.5 18.5L7 6l4.5 12.5M12.5 18.5L17 6l4.5 12.5M2 18.5h20M7 13v5.5M17 13v5.5"/>',
  'stay-cottage': '<path d="M4 11.5L12 5l8 6.5"/><path d="M6 10v6h12v-6M10.5 16v-3.5h3V16M7 16v4.5M17 16v4.5M4 16h16"/>',
  'stay-dorm': '<path d="M2.5 10.5L5 6h14l2.5 4.5z"/><path d="M4 10.5v9h16v-9M8 19.5v-5M12 19.5v-5M16 19.5v-5M2.5 19.5h19"/>',
  'stay-duplex': '<path d="M4 10l8-6 8 6"/><path d="M5.5 9v11.5h13V9M5.5 14.5h13"/><path d="M8.5 18c1 0 1-.75 2-.75s1 .75 2 .75 1-.75 2-.75 1 .75 2 .75"/>',
  'stay-room': '<rect x="3" y="3.5" width="18" height="17" rx="1.5"/><path d="M6 16.5v-6M6 14h12v2.5M18 14v-1a2 2 0 0 0-2-2h-5v3"/><circle cx="8.25" cy="12" r="1"/>',
} satisfies Record<string, string>;

export type IconName = keyof typeof icons;
