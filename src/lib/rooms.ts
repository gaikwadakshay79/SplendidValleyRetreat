import type { PictureKind, Room } from '@/types';

/** "2 guests", or "2 + 1 guests" when extra beds can be added. */
export const guestsLine = (room: Room): string => `${room.guests}${room.extra ? ` + ${room.extra}` : ''} guests`;

/** Said under a picture that is not a photograph of the finished room. */
export const pictureNote: Record<PictureKind, string> = {
  photo: 'Photographed 28 November 2026',
  design: 'Design view',
  building: 'Being built, photographed 28 November 2026',
  'stand-in': 'Stand-in picture',
};
