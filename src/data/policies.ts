import { business } from './business.ts';

/**
 * "Before you come": the answers guests ask for before they book.
 *
 * Check-in, check-out, pets, children and parking were confirmed by the retreat
 * (December 2026). The advance, cancellation and date-change terms are the
 * usual terms for resorts near Pune, written in December 2026 at the
 * developer's request. The retreat must honour them as written: change them
 * here if it works differently.
 */
export interface Answer {
  question: string;
  answer: string;
}

const { checkIn, checkOut, drive } = business;

/**
 * The booking terms, word for word. The FAQ below and the Terms page
 * (src/pages/Terms.tsx) both read these, so the two never disagree.
 */
export const terms = {
  times: `Check in from ${checkIn.shown}. Check out by ${checkOut.shown} the next day, after breakfast.`,
  rates:
    'Rates depend on the room, your dates and how many of you come, so we quote them when you send your dates or call. Every stay includes the food package: welcome drink, evening tea and snacks, barbecue, unlimited dinner and breakfast. Extra guests sleep on an added mattress.',
  advance:
    'Send your dates and we confirm on WhatsApp or by phone. An advance of half the stay holds your rooms, and the rest is paid at check-in. Your booking is confirmed once we receive the advance.',
  cancel:
    'Cancel 7 days or more before you arrive and we refund the full advance. Cancel 3 to 6 days before and we refund half of it. Within 2 days of arrival, or if you do not come, the advance is not refunded.',
  change:
    'You can change your dates once, if you tell us at least 3 days before you arrive. Your advance moves to the new dates within three months, if rooms are free then.',
  closure: 'If the retreat has to close for weather or official orders, we move your advance to new dates or refund it in full.',
  guests: 'Children and pets are both welcome. There is a baby pool for small children. Tell us about your pet when you book.',
};

export const policies: Answer[] = [
  { question: 'When can we check in and out?', answer: terms.times },
  { question: 'How much does it cost?', answer: terms.rates },
  { question: 'How do we confirm a booking?', answer: terms.advance },
  { question: 'Can we cancel?', answer: terms.cancel },
  { question: 'Can we change our dates?', answer: `${terms.change} ${terms.closure}` },
  { question: 'Are children and pets welcome?', answer: terms.guests },
  {
    question: 'How far is it from Pune, and how do we get there?',
    answer: `The retreat is at Vadghar on the Panshet backwaters, ${drive.km} km from ${drive.from}, ${drive.time} by road. Parking is free. Open the map for directions.`,
  },
  {
    question: 'Is it good for couples, families and groups?',
    answer:
      'Yes. Couples take a cottage or a deluxe room, families add a mattress or book two cottages, and groups of friends or colleagues take a dormitory for up to 12. Everyone shares the pool, café, roof terrace and bonfire.',
  },
  {
    question: 'Is there mobile signal?',
    answer: 'It is weak in the hills, so download your music and maps before you set off. The retreat has free Wi-Fi.',
  },
  {
    question: 'Veg or non-veg?',
    answer: 'Both. Dinner is a veg thali or a chicken thali; tell us which, for each guest, when you book.',
  },
];
