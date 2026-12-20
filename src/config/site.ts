import { business } from '@/data/business';
import { contacts as people, whatsappNumber } from '@/data/contacts';
import type { Contact } from '@/types';

/** Business details, in one place. Every page reads from here. Edit content/site.json. */
export const siteConfig = {
  ...business,
  /** Public address of the site, without a trailing slash. */
  url: (import.meta.env.VITE_SITE_URL || business.url).replace(/\/$/, ''),
  contacts: people,
};

/** The main reservations contact. */
export const mainContact: Contact = people[0];

/** Who WhatsApp messages go to: the first contact with WhatsApp (content/contacts.json). */
export const whatsappContact: Contact = people.find((person) => whatsappNumber(person)) ?? mainContact;

/** A WhatsApp chat with the reservations desk, optionally with a message written out. */
export const whatsappMain = (text?: string): string => whatsappHref(whatsappNumber(whatsappContact) ?? whatsappContact.phone, text);

/** A WhatsApp link to a contact (their WhatsApp number when it differs), or null when they have none. */
export function whatsappLink(contact: Contact, text?: string): string | null {
  const number = whatsappNumber(contact);
  return number ? whatsappHref(number, text) : null;
}

export function whatsappHref(phone: string, text?: string): string {
  return `https://wa.me/${phone.replace(/\D/g, '')}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
}

export function phoneHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, '')}`;
}
