/**
 * Guest reviews from the retreat's Google listing, quoted with the retreat's
 * permission (December 2026). Reviews by staff, family or the site's builder
 * are left out, and so is a second review by the same guest. Shorten a review
 * only by cutting, never by rewording.
 */
export interface Review {
  name: string;
  /** How they came, as Google records it, when it does. */
  trip?: string;
  rating: number;
  text: string;
}

export const reviews: Review[] = [
  {
    name: 'Ramesh Ghule',
    trip: 'With school friends',
    rating: 5,
    text: 'The place was clean, peaceful, and well maintained. The staff was friendly, and the food was good. We really enjoyed our time here.',
  },
  {
    name: 'Shivam Borawake',
    trip: 'Holiday, as a couple',
    rating: 5,
    text: 'Excellent place! Really enjoyed the stay, everything was well maintained and the staff was very supportive.',
  },
  {
    name: 'Rushikesh Panchal',
    rating: 5,
    text: 'The staff were professional, courteous, and always happy to help. Every dish was delicious, well-prepared, and served promptly.',
  },
];
