import { siteConfig, whatsappMain } from '@/config/site';
import type { BookingPayload } from '@/types';

/**
 * A WhatsApp chat with the main contact, the enquiry already written out. The
 * guest's number comes with the chat, so the form does not ask for it. Keep the
 * labels as they are: the retreat's own software will read them.
 */
export const bookingWhatsApp = (payload: BookingPayload): string =>
  whatsappMain(
    [
      `Booking enquiry for ${siteConfig.name}`,
      `Name: ${payload.name}`,
      `Room: ${payload.room}`,
      `Guests: ${payload.guests}`,
      `Check in: ${payload.checkIn}`,
      `Check out: ${payload.checkOut}`,
      payload.message ? `Note: ${payload.message}` : '',
    ]
      .filter(Boolean)
      .join('\n'),
  );
