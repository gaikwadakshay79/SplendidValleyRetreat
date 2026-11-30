import type { Room } from '@/types';

/**
 * Sizes come from the SpacePlanner drawings (Small_Cottage, Mirrored_Cottage_Pair,
 * Dormitories_v7_Reference_Veranda). The duplex has no drawing yet. The deluxe
 * room's area is the previous site's Standard Deluxe. Prices are per person a
 * night with food, as given by the retreat.
 */
export const rooms: Room[] = [
  {
    id: 'small-cottage',
    name: 'Small Cottage',
    summary: 'A glass-fronted A-frame for two, with a verandah over the valley.',
    units: 2,
    guests: 2,
    size: '8 × 16 ft',
    amenities: ['Attached bathroom', 'glass front', 'shared verandah', 'Wi-Fi'],
    price: 1800,
    images: ['small-cottage'],
    pictureKind: 'photo',
  },
  {
    id: 'cottage',
    name: 'Cottage',
    summary: 'A pitched-roof cottage on stilts, with its own tea deck.',
    units: 2,
    guests: 2,
    extra: '1',
    size: '10 × 12 ft',
    amenities: ['Double bed', 'air conditioning', 'attached bathroom', 'wardrobe', 'private tea deck', 'Wi-Fi'],
    price: 2200,
    images: ['cottage', 'cottage-inside'],
    pictureKind: 'design',
  },
  {
    id: 'dormitory',
    name: 'Dormitory',
    summary: 'One big room for a group, with a sitting area and a deep verandah.',
    units: 2,
    guests: 6,
    extra: '5 to 6',
    size: '20 × 24 ft',
    amenities: ['Two queen beds and a double', 'air conditioning', 'TV', 'sitting area', 'wardrobe', 'attached bathroom', 'verandah', 'Wi-Fi'],
    price: 2500,
    images: ['dorm', 'dorm-beds', 'dorm-inside'],
    pictureKind: 'design',
  },
  {
    id: 'duplex',
    name: 'Duplex',
    summary: 'Two floors under a tiled roof, with a private pool inside.',
    units: 2,
    guests: 2,
    extra: '2',
    size: '',
    amenities: ['Internal pool', 'two floors', 'Wi-Fi'],
    price: 6000,
    images: ['duplex'],
    pictureKind: 'building',
  },
  {
    id: 'deluxe-room',
    name: 'Deluxe Room',
    summary: 'A room for two, with space for one more.',
    units: 2,
    guests: 2,
    extra: '1',
    size: 'About 430 sq ft',
    amenities: ['Wi-Fi'],
    price: 2500,
    images: ['room-standin'],
    pictureKind: 'stand-in',
  },
];
