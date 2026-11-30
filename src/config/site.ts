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
