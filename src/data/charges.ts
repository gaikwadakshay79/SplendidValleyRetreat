import data from '../../content/charges.json' with { type: 'json' };
import type { Room, RoomCharges } from '../types/index.ts';

/** Room charges. Edit content/charges.json. Nothing is shown unless `showOnSite` is true. */
export const charges = data as typeof data & { extraGuest: RoomCharges & { label: string } };

const rupees = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 });
export const formatPrice = (amount: number): string => `₹${rupees.format(amount)}`;

/** The lowest published price of a room, or null when it is on request or prices are hidden. */
export function fromPrice(room: Pick<Room, 'charges' | 'comingSoon'>): number | null {
  if (!charges.showOnSite || room.comingSoon || !room.charges) return null;
  const prices = [room.charges.weekday, room.charges.weekend].filter((price): price is number => typeof price === 'number' && price > 0);
  return prices.length ? Math.min(...prices) : null;
}
