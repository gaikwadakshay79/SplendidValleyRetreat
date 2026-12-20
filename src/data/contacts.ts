import data from '../../content/contacts.json' with { type: 'json' };
import type { Contact } from '../types/index.ts';

/** Reservations, main contact first. Edit content/contacts.json. */
export const contacts = data.contacts as [Contact, ...Contact[]];

/** The number to open WhatsApp with, or null when the contact has none. */
export function whatsappNumber(contact: Contact): string | null {
  if (contact.whatsapp === false) return null;
  return typeof contact.whatsapp === 'string' ? contact.whatsapp : contact.phone;
}
