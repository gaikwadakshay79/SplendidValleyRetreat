import { bookingEndpoint, mainContact, siteConfig, whatsappHref } from '@/config/site';
import type { BookingPayload, BookingResult } from '@/types';

/**
 * Booking adapter. This is the only file that knows how an enquiry leaves the site.
 *
 * - VITE_CONTACT_ENDPOINT set: the enquiry is posted there as JSON.
 * - Otherwise: WhatsApp opens, addressed to the main contact, with the enquiry
 *   written out. Nothing is sent until the guest presses send there.
 */
function bookingMessage(payload: BookingPayload): string {
  return [
    `Booking enquiry for ${siteConfig.name}`,
    `Name: ${payload.name}`,
    `Phone: ${payload.phone}`,
    `Room: ${payload.room}`,
    `Guests: ${payload.guests}`,
    `Check in: ${payload.checkIn}`,
    `Check out: ${payload.checkOut}`,
    payload.message ? `Note: ${payload.message}` : '',
  ]
    .filter(Boolean)
    .join('\n');
}

export async function submitBooking(payload: BookingPayload): Promise<BookingResult> {
  if (bookingEndpoint) {
    const { api } = await import('./client');
    await api.post(bookingEndpoint, { ...payload, source: siteConfig.name });
    return { channel: 'api' };
  }
  return { channel: 'whatsapp', href: whatsappHref(mainContact.phone, bookingMessage(payload)) };
}
