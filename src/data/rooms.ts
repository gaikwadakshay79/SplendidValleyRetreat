import type { Room, RoomAmenity } from '@/types';

/**
 * The five kinds of stay. Every one is still being built, so none shows a
 * photograph: each has a drawing from the site's icon set instead. Rates are
 * not published; guests ask for them. Amenities are what each room has, with
 * the icon each shows beside it; bed sizes are left out on purpose. The duplex
 * is shown as coming soon.
 */
/** What every room has, listed after the things that set each room apart. Confirmed by the retreat (December 2026). */
const everyRoom: RoomAmenity[] = [
  { icon: 'ac', label: 'Air conditioning' },
  { icon: 'bathroom', label: 'Attached bathroom' },
  { icon: 'wifi', label: 'Wi-Fi' },
  { icon: 'wardrobe', label: 'Wardrobe' },
  { icon: 'mirror', label: 'Mirror' },
  { icon: 'room-service', label: 'Room service' },
  { icon: 'pool', label: 'Shared pool' },
  { icon: 'parking', label: 'Free parking' },
];

export const rooms: Room[] = [
  {
    id: 'small-cottage',
    name: 'Small Cottage',
    summary: 'A glass-fronted A-frame for two, with a verandah over the valley.',
    units: 2,
    guests: 2,
    art: 'stay-a-frame',
    amenities: [
      { icon: 'glass-front', label: 'Glass front' },
      { icon: 'verandah', label: 'Shared verandah' },
      ...everyRoom,
    ],
  },
  {
    id: 'cottage',
    name: 'Cottage',
    summary: 'A pitched-roof cottage on stilts, with its own tea deck.',
    units: 2,
    guests: 2,
    extra: '1',
    art: 'stay-cottage',
    amenities: [
      { icon: 'tea', label: 'Private tea deck' },
      { icon: 'mattress', label: 'Extra mattress' },
      ...everyRoom,
    ],
  },
  {
    id: 'dormitory',
    name: 'Dormitory',
    summary: 'One big room for a group, with a sitting area and a deep verandah.',
    units: 2,
    guests: 6,
    extra: '6',
    art: 'stay-dorm',
    amenities: [
      { icon: 'mattress', label: 'Extra mattresses' },
      { icon: 'tv', label: 'TV' },
      { icon: 'sofa', label: 'Sofa' },
      { icon: 'verandah', label: 'Verandah' },
      ...everyRoom,
    ],
  },
  {
    id: 'duplex',
    name: 'Duplex',
    summary: 'Two floors under a tiled roof, with its own pool inside.',
    units: 2,
    guests: 2,
    extra: '2',
    art: 'stay-duplex',
    comingSoon: true,
    amenities: [
      { icon: 'pool', label: 'Private pool inside' },
      { icon: 'stairs', label: 'Two floors' },
      { icon: 'tv', label: 'TV' },
      { icon: 'sofa', label: 'Sofa' },
      { icon: 'mattress', label: 'Extra mattress' },
      ...everyRoom,
    ],
  },
  {
    id: 'deluxe-room',
    name: 'Deluxe Room',
    summary: 'A large room for two, with space for one more.',
    units: 2,
    guests: 2,
    extra: '1',
    art: 'stay-room',
    amenities: [
      { icon: 'mattress', label: 'Extra mattress' },
      ...everyRoom,
    ],
  },
];
