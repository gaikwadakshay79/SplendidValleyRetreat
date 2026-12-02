import type { IconName } from './icons.ts';

/**
 * What there is to do and use at the retreat. `facilitiesNow` was confirmed by
 * the retreat (December 2026) or listed by the retreat on its Google profile.
 * `facilitiesSoon` is planned or being built: it is shown as coming soon and
 * never as available. Move an item across when it opens.
 */
export interface Facility {
  icon: IconName;
  title: string;
  line: string;
}

export interface FacilityGroup {
  title: string;
  items: Facility[];
}

export const facilityGroups: FacilityGroup[] = [
  {
    title: 'Pool',
    items: [
      { icon: 'pool', title: 'Shared pool', line: 'One pool for all guests, with shacks around it. A lifeguard is on duty.' },
      { icon: 'baby-pool', title: 'Baby pool', line: 'A shallow pool for small children, beside the main one.' },
      { icon: 'gazebo', title: 'Gazebo', line: 'Shade and seats by the pool.' },
      { icon: 'changing-room', title: 'Changing rooms', line: 'Beside the pool.' },
    ],
  },
  {
    title: 'Food and places to sit',
    items: [
      { icon: 'cafe', title: 'Open-air café', line: 'Covered, railed and open to the lawns. The food package is served here.' },
      { icon: 'dining', title: 'Restaurant', line: 'A large restaurant and dining area.' },
      { icon: 'tent', title: 'Roof terrace', line: 'Tables and tents above the café, with the hills around.' },
      { icon: 'treehouse', title: 'Treehouse deck', line: 'A railed platform built around a living tree.' },
    ],
  },
  {
    title: 'Evenings and games',
    items: [
      { icon: 'bonfire', title: 'Bonfire nights', line: 'Bonfire parties in the evening.' },
      { icon: 'music', title: 'Music nights', line: 'Musical nights for groups.' },
      { icon: 'badminton', title: 'Badminton', line: 'Badminton for guests.' },
      { icon: 'chess', title: 'Carrom and chess', line: 'Board games for guests.' },
    ],
  },
  {
    title: 'Looked after',
    items: [
      { icon: 'room-service', title: 'Room service', line: 'Food served in your room.' },
      { icon: 'housekeeping', title: 'Daily housekeeping', line: 'Rooms cleaned every day.' },
      { icon: 'laundry', title: 'Laundry', line: 'Laundry service on request.' },
      { icon: 'front-desk', title: 'Front desk, 24 hours', line: 'Someone is always there.' },
    ],
  },
  {
    title: 'Easy to come',
    items: [
      { icon: 'kids', title: 'Children welcome', line: 'Child-friendly, with a baby pool.' },
      { icon: 'paw', title: 'Pets welcome', line: 'Tell us about your pet when you book.' },
      { icon: 'wifi', title: 'Free Wi-Fi', line: 'The mobile signal is weak here; the Wi-Fi is not.' },
      { icon: 'parking', title: 'Free parking', line: 'For guests’ cars.' },
    ],
  },
];

export const facilitiesNow: Facility[] = facilityGroups.flatMap((group) => group.items);

export const facilitiesSoon: Facility[] = [
  { icon: 'big-screen', title: 'Big screen', line: 'Seen from all over the retreat.' },
  { icon: 'kids', title: 'Kids’ park', line: 'Play space for children.' },
  { icon: 'games-room', title: 'Games room', line: 'Indoor games under one roof.' },
  { icon: 'waterfall', title: 'Private waterfall', line: 'For guests of the retreat.' },
  { icon: 'atv', title: 'ATV rides', line: 'One kilometre from the retreat.' },
  { icon: 'bar', title: 'Open-roof bar', line: 'Being built.' },
];
