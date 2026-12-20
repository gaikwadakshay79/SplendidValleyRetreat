import { Link } from 'react-router-dom';
import { Icon } from '@/components/common/Icon';
import { Reveal } from '@/components/motion/Reveal';
import { useRooms } from '@/hooks/useContent';
import { guestsLine } from '@/lib/rooms';
import { LoadError } from './LoadError';
import { RoomArt } from './RoomArt';
import { RoomPrice } from './RoomPrice';

/** Amenities a card shows before "+ N more". */
const SHOWN = 6;

interface RoomCardsProps {
  /** Only these rooms, in this order. Every room when left out. */
  only?: string[];
}

/** Kinds of stay as cards: the drawing, who it sleeps, and its first six amenities. Each opens its place on the Rooms page. */
export function RoomCards({ only }: RoomCardsProps) {
  const { data: rooms, isError, refetch } = useRooms();
  if (isError) return <LoadError what="The rooms" retry={() => void refetch()} />;
  const shown = only ? only.map((id) => rooms?.find((room) => room.id === id)).filter((room) => room !== undefined) : rooms;

  return (
    <ul
      className={
        only
          ? 'room-cards swipe-row sm:grid sm:grid-cols-2 sm:gap-md lg:grid-cols-3'
          : 'room-cards grid grid-cols-1 gap-md sm:grid-cols-2 lg:grid-cols-3'
      }
    >
      {shown?.map((room, index) => (
        <Reveal as="li" key={room.id} index={index} className="flex">
          <Link to={`/rooms#${room.id}`} className="room-card">
            <RoomArt room={room} className="room-card__art" sizes="(min-width: 64rem) 30vw, (min-width: 40rem) 50vw, 100vw" />
            <div className="room-card__body">
              <div className="room-card__head">
                <h3>{room.name}</h3>
                <p className="room-card__guests num">
                  <Icon name="guests" size={18} />
                  {guestsLine(room)}
                </p>
              </div>
              <RoomPrice room={room} />
              <ul className="room-card__amenities" aria-label={`${room.name} has`}>
                {room.amenities.slice(0, SHOWN).map((item) => (
                  <li key={item.label}>
                    <Icon name={item.icon} size={18} />
                    <span>{item.label}</span>
                  </li>
                ))}
              </ul>
              {room.amenities.length > SHOWN && <p className="room-card__extra">+ {room.amenities.length - SHOWN} more</p>}
              <span className="room-card__more" aria-hidden="true">
                See what it has
                <span>→</span>
              </span>
            </div>
          </Link>
        </Reveal>
      ))}
    </ul>
  );
}
