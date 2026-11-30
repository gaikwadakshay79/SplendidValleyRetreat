import { business } from '@/data/business';
import { contacts as people } from '@/data/contacts';
import type { Contact } from '@/types';

/** Business details, in one place. Every page reads from here. */
export const siteConfig = {
  ...business,
  closing: 'Relax in nature. Indulge in goodness.',
  /** Public address of the site, without a trailing slash. */
  url: (import.meta.env.VITE_SITE_URL || business.url).replace(/\/$/, ''),
  locale: 'en_IN',
  contacts: people,
};

/** The main reservations contact. */
export const mainContact: Contact = people[0];

/** The booking endpoint of a future API. When set, it is used instead of Web3Forms. */
export const bookingEndpoint: string = import.meta.env.VITE_CONTACT_ENDPOINT ?? '';

/**
 * Web3Forms access key: enquiries are emailed to the inbox it belongs to.
 * Web3Forms designs this key to be public, so it is safe in client-side code.
 */
export const web3formsKey: string = '657c1eb1-cfbb-4a74-9da0-748dcac66bcd';

export function whatsappHref(phone: string, text?: string): string {
  return `https://wa.me/${phone.replace(/\D/g, '')}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
}

export function phoneHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, '')}`;
}

const rupees = new Intl.NumberFormat('en-IN');
export const inr = (amount: number): string => `₹${rupees.format(amount)}`;
