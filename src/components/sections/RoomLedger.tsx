import { Link } from 'react-router-dom';
import { Carousel } from '@/components/common/Carousel';
import { Reveal } from '@/components/motion/Reveal';
import { inr } from '@/config/site';
import { useRooms } from '@/hooks/useContent';
import { pictureNote } from '@/lib/rooms';
import { LoadError } from './LoadError';

/** Every kind of stay: its pictures, who it sleeps, its size, amenities and rate. */
export function RoomLedger() {
  const { data: rooms, isError, refetch } = useRooms();
  if (isError) return <LoadError what="The rooms" retry={() => void refetch()} />;

  return (
    <div className="rows">
      {rooms?.map((room) => {
        return (
          <article key={room.id} id={room.id} className="room-row" aria-labelledby={`${room.id}-title`}>
            <Reveal className="pic-fill lg:col-span-7">
              <Carousel
                images={room.images}
                label={`${room.name} pictures`}
                slot={room.id}
                sizes="(min-width: 64rem) 55vw, 100vw"
                frameClassName={`h-full ${room.pictureKind === 'design' ? 'frame--design' : ''}`}
              />
            </Reveal>

            <Reveal index={1} className="room-row__details lg:col-span-5">
              <div className="flex flex-col gap-xs">
                <h2 id={`${room.id}-title`}>{room.name}</h2>
                <p className="lead">{room.summary}</p>
              </div>

              <div>
                <dl className="ticks facts facts--grid">
                  <div>
                    <dt>We have</dt>
                    <dd className="num">{room.units}</dd>
                  </div>
                  <div>
                    <dt>Guests each</dt>
                    <dd className="num">{room.guests}</dd>
                  </div>
                  <div>
                    <dt>Extra guests</dt>
                    <dd className="num">{room.extra ?? 'None'}</dd>
                  </div>
                </dl>
                <dl className="sizes">
                  <div>
                    <dt>Size</dt>
                    <dd className="num">{room.size || 'Ask us'}</dd>
                  </div>
                  <div>
                    <dt>With</dt>
                    <dd>{room.amenities.join(', ')}</dd>
                  </div>
                  <div>
                    <dt>Rate</dt>
                    <dd className="num">{room.price ? `${inr(room.price)} per person a night, food included` : 'Ask for your dates'}</dd>
                  </div>
                </dl>
              </div>

              <div>
                <Link to={`/contact?room=${room.id}`} className="btn" aria-label={`Book the ${room.name}`}>
                  Book this stay
                </Link>
              </div>
            </Reveal>
            <p className="label room-row__note">{pictureNote[room.pictureKind]}</p>
          </article>
        );
      })}
    </div>
  );
}
