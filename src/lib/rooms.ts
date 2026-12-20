import { fromPrice } from '@/data/charges';
import type { Room } from '@/types';

/** "2 guests", or "2 guests + 1 on a mattress" when extra guests can stay on mattresses. */
export function guestsLine(room: Room): string {
  const extra = Number.parseInt(room.extra ?? '0', 10) || 0;
  const base = `${room.guests} guest${room.guests === 1 ? '' : 's'}`;
  if (!extra) return base;
  return `${base} + ${extra} on ${extra === 1 ? 'a mattress' : 'mattresses'}`;
}

/** Most guests one booking of this kind can hold: every unit, extra guests included. */
export function capacity(room: Room): number {
  const extra = Number.parseInt(room.extra?.split(' ').pop() ?? '0', 10) || 0;
  return room.units * (room.guests + extra);
}

/** Said over a room's drawing, in place of a photograph. Every room is still being built. */
export const artNote = (): string => 'Photos soon';

/** Whether the room is open and shows a price, so its button can say "Book" instead of "Ask for rates". */
export const hasPrice = (room: Room): boolean => !room.comingSoon && fromPrice(room) !== null;
