import { bookingEndpoint, mainContact, siteConfig, web3formsKey, whatsappHref } from '@/config/site';
import type { BookingPayload, BookingResult } from '@/types';

/**
 * Booking adapter. This is the only file that knows how an enquiry leaves the site.
 *
 * - VITE_CONTACT_ENDPOINT set: the enquiry is posted there as JSON.
 * - Otherwise, with `web3formsKey` set: it is sent through Web3Forms, which
 *   emails it to the inbox the key belongs to.
 * - Neither: WhatsApp opens, addressed to the main contact, with the enquiry
 *   written out. Nothing is sent until the guest presses send there.
 */
function bookingMessage(payload: BookingPayload): string {
  return [
    `Booking enquiry for ${siteConfig.name}`,
    `Name: ${payload.name}`,
    `Phone: ${payload.phone}`,
    payload.email ? `Email: ${payload.email}` : '',
    `Room: ${payload.room}`,
    `Guests: ${payload.guests}`,
    `Check in: ${payload.checkIn}`,
    `Check out: ${payload.checkOut}`,
    payload.message ? `Note: ${payload.message}` : '',
  ]
    .filter(Boolean)
    .join('\n');
}

/** A WhatsApp chat with the main contact, the enquiry already written out. */
export const bookingWhatsApp = (payload: BookingPayload): string =>
  whatsappHref(mainContact.phone, bookingMessage(payload));

const WEB3FORMS_URL = 'https://api.web3forms.com/submit';
const WEB3FORMS_TIMEOUT = 15_000;

async function sendToWeb3Forms(payload: BookingPayload): Promise<void> {
  let response: Response;
  try {
    response = await fetch(WEB3FORMS_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      signal: AbortSignal.timeout(WEB3FORMS_TIMEOUT),
      body: JSON.stringify({
        access_key: web3formsKey,
        subject: `Booking enquiry: ${payload.room}, ${payload.checkIn}, ${payload.name}`,
        from_name: `${siteConfig.name} Website`,
        name: payload.name,
        phone: payload.phone,
        // Web3Forms uses `email` as the reply address, so it is left out when the guest gave none.
        ...(payload.email ? { email: payload.email } : {}),
        room: payload.room,
        guests: payload.guests,
        check_in: payload.checkIn,
        check_out: payload.checkOut,
        message: payload.message ?? 'No note',
      }),
    });
  } catch {
    throw new Error('The connection failed.');
  }

  if (response.status === 429) throw new Error('Too many enquiries came from this connection.');
  const result = (await response.json().catch(() => null)) as { success?: boolean } | null;
  if (!response.ok || result?.success !== true) throw new Error('The form service did not accept it.');
}

export async function submitBooking(payload: BookingPayload): Promise<BookingResult> {
  if (bookingEndpoint) {
    const { api } = await import('./client');
    await api.post(bookingEndpoint, { ...payload, source: siteConfig.name });
    return { channel: 'sent' };
  }
  if (web3formsKey) {
    await sendToWeb3Forms(payload);
    return { channel: 'sent' };
  }
  return { channel: 'whatsapp' };
}
