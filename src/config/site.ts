import type { Contact } from '@/types';

/** Reservations, main contact first. */
const contacts: [Contact, ...Contact[]] = [
  { name: 'Monali Gaikwad', phone: '+91 97628 11807' },
  { name: 'Swapnil Agale', phone: '+91 83808 96471' },
  { name: 'Raj Dhone', phone: '+91 84211 26437' },
  { name: 'Vishal Bharekar', phone: '+91 97635 79869' },
];

/** Business details, in one place. Every page reads from here. */
export const siteConfig = {
  name: 'Splendid Valley Retreat',
  shortName: 'SVR',
  place: 'Panshet',
  tagline: 'Good food. Great view. Memories that stay.',
  closing: 'Relax in nature. Indulge in goodness.',
  description:
    'Splendid Valley Retreat is a hillside stay at Wadghar, Panshet, with rooms, Maharashtrian food and forested hills around it.',
  /** Public address of the live site, without a trailing slash. Set VITE_SITE_URL to fill it. */
  url: (import.meta.env.VITE_SITE_URL ?? '').replace(/\/$/, ''),
  locale: 'en_IN',
  address: { line: 'Wadghar', town: 'Panshet', postcode: '402302' },
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Splendid+Valley+Retreat+Wadghar+Panshet',
  email: 'swapnilagale26@gmail.com',
  contacts,
};

/** The main reservations contact. */
export const mainContact: Contact = contacts[0];

/** The booking endpoint of a future API. When set, it is used instead of WhatsApp. */
export const bookingEndpoint: string = import.meta.env.VITE_CONTACT_ENDPOINT ?? '';

export function whatsappHref(phone: string, text?: string): string {
  return `https://wa.me/${phone.replace(/\D/g, '')}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
}

export function phoneHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, '')}`;
}

const rupees = new Intl.NumberFormat('en-IN');
export const inr = (amount: number): string => `₹${rupees.format(amount)}`;
