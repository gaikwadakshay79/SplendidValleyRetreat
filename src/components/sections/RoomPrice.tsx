import { charges, formatPrice, fromPrice } from '@/data/charges';
import type { Room } from '@/types';

/** "From ₹2,500 per guest, per night", when content/charges.json shows prices and has one for this room. */
export function RoomPrice({ room, detailed = false }: { room: Room; detailed?: boolean }) {
  const from = fromPrice(room);
  if (from === null || !room.charges) return null;
  const { weekday, weekend } = room.charges;
  const both = detailed && weekday && weekend && weekday !== weekend;

  return (
    <div className="room-price">
      <p>
        <span className="room-price__from">From</span> <strong className="num">{formatPrice(from)}</strong> <span className="room-price__basis">{charges.basis}</span>
      </p>
      {room.comingSoon ? <p className="room-price__note">Opening soon</p> : null}
      {both ? (
        <p className="room-price__split num">
          Weekdays {formatPrice(weekday)} · Weekends {formatPrice(weekend)}
        </p>
      ) : null}
      {detailed && charges.includes ? <p className="room-price__note">{charges.includes}</p> : null}
    </div>
  );
}

