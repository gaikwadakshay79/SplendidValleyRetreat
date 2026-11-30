import { Link } from 'react-router-dom';
import { Frame } from '@/components/common/Picture';
import { Reveal } from '@/components/motion/Reveal';
import { inr } from '@/config/site';
import { useRooms } from '@/hooks/useContent';
import { guestsLine, pictureNote } from '@/lib/rooms';
import { LoadError } from './LoadError';

/** Five kinds of stay as picture cards: two wide, three across. Each opens its place on the Rooms page. */
export function RoomCards() {
  const { data: rooms, isError, refetch } = useRooms();
  if (isError) return <LoadError what="The rooms" retry={() => void refetch()} />;

  return (
    <ul className="grid grid-cols-1 gap-x-col gap-y-xl sm:grid-cols-2 lg:grid-cols-6">
      {rooms?.map((room, index) => (
        <Reveal as="li" key={room.id} index={index} className={index < 2 ? 'lg:col-span-3' : 'lg:col-span-2'}>
          <Link to={`/rooms#${room.id}`} className="row-link block no-underline">
            <Frame
              media={room.images[0] ?? ''}
              slot={room.id}
              sizes={index < 2 ? '(min-width: 64rem) 46vw, (min-width: 40rem) 50vw, 100vw' : '(min-width: 64rem) 30vw, (min-width: 40rem) 50vw, 100vw'}
              frameClassName={`${index < 2 ? 'aspect-[3/2]' : 'aspect-[4/3]'} ${room.pictureKind === 'design' ? 'frame--design' : ''}`}
            />
            <div className="flex flex-wrap items-baseline justify-between gap-x-md pt-md">
              <h3>{room.name}</h3>
              <p className="text-md text-ink num">{guestsLine(room)}</p>
            </div>
            <p className="mt-2xs text-md text-ink-2">{room.size || room.amenities[0]}</p>
            {room.price ? <p className="mt-2xs text-md text-ink num">{inr(room.price)} per person a night</p> : null}
            {room.pictureKind === 'photo' ? null : <p className="label mt-2xs">{pictureNote[room.pictureKind]}</p>}
          </Link>
        </Reveal>
      ))}
    </ul>
  );
}
