import { Link } from 'react-router-dom';
import { Icon } from '@/components/common/Icon';
import { Reveal } from '@/components/motion/Reveal';
import { useRooms } from '@/hooks/useContent';
import { guestsLine, hasPrice } from '@/lib/rooms';
import { LoadError } from './LoadError';
import { RoomArt } from './RoomArt';
import { RoomPrice } from './RoomPrice';

/** Every kind of stay: its drawing, who it sleeps, and the amenities that room has. */
export function RoomLedger() {
  const { data: rooms, isError, refetch } = useRooms();
  if (isError) return <LoadError what="The rooms" retry={() => void refetch()} />;

  return (
    <div className="rows">
      {rooms?.map((room) => (
        <article key={room.id} id={room.id} className="room-row" aria-labelledby={`${room.id}-title`}>
          <Reveal className="pic-fill lg:col-span-7">
            <RoomArt room={room} className="h-full" />
          </Reveal>

          <Reveal index={1} className="room-row__details lg:col-span-5">
            <div className="flex flex-col gap-xs">
              <h2 id={`${room.id}-title`}>{room.name}</h2>
              <p className="lead">{room.summary}</p>
              <p className="room-guests">
                <Icon name="guests" size={20} />
                <span>
                  {guestsLine(room)}
                </span>
              </p>
            </div>
            <RoomPrice room={room} detailed />

            <ul className="amenity-grid" aria-label={`${room.name} has`}>
              {room.amenities.map((item) => (
                <li key={item.label}>
                  <Icon name={item.icon} size={22} />
                  {item.label}
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-sm">
              <Link
                to={`/contact?room=${room.id}`}
                className="btn"
                aria-label={hasPrice(room) ? `Book the ${room.name}` : room.comingSoon ? `Ask when the ${room.name} opens` : `Ask for rates for the ${room.name}`}
              >
                {hasPrice(room) ? 'Book this room' : room.comingSoon ? 'Ask when it opens' : 'Ask for rates'}
              </Link>
            </div>
          </Reveal>
        </article>
      ))}
    </div>
  );
}
