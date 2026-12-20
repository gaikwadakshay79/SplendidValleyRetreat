import { siteConfig, whatsappMain } from '@/config/site';
import type { BookingPayload } from '@/types';

/**
 * A WhatsApp chat with the main contact, the enquiry already written out. Keep
 * the labels as they are: the retreat's own software reads them.
 */
export const bookingWhatsApp = (payload: BookingPayload): string =>
  whatsappMain(
    [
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
      .join('\n'),
  );

/** The retreat's booking desk (the Sheets app), which keeps a copy of each enquiry.
 * vite.config.ts must allow the same origin in connect-src, or the browser blocks it. */
const DESK = 'https://svr.agbuilds.online/api/website-enquiry';

/** Ten digits for an Indian mobile, or a full number with its + country code. */
export const isPhone = (text: string): boolean => {
  const digits = text.replace(/[^\d+]/g, '');
  return /^(\+?91|0)?[6-9]\d{9}$/.test(digits) || /^\+\d{9,15}$/.test(digits);
};

/**
 * Sends the booking desk a copy, with the dates as "2026-12-12". A beacon still
 * goes out when the phone switches to WhatsApp, and never holds that up. If it
 * fails, the WhatsApp message carries the same details.
 */
export function copyToDesk(payload: BookingPayload, checkIn: string, checkOut: string): void {
  const { name, phone, room, guests, message = '' } = payload;
  try {
    navigator.sendBeacon(DESK, JSON.stringify({ name, phone, room, guests, message, check_in: checkIn, check_out: checkOut }));
  } catch {
    // WhatsApp still opens.
  }
}
