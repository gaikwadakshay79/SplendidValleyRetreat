import charges from '../../content/charges.json' with { type: 'json' };
import data from '../../content/rooms.json' with { type: 'json' };
import type { Room, RoomAmenity, RoomCharges } from '../types/index.ts';

/**
 * The kinds of stay. Edit content/rooms.json (rooms) and content/charges.json
 * (prices). Each room lists what sets it apart, then what every room has.
 */
type RoomEntry = Omit<Room, 'amenities' | 'charges'> & { amenities: RoomAmenity[] };

const everyRoom = data.everyRoom as RoomAmenity[];
const priced = charges.rooms as Record<string, RoomCharges | undefined>;

export const rooms: Room[] = (data.rooms as RoomEntry[]).map((room) => ({
  ...room,
  amenities: [...room.amenities, ...everyRoom.filter((item) => !room.amenities.some((own) => own.label === item.label))],
  charges: priced[room.id],
}));
