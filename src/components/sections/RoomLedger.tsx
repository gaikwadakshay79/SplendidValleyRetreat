import { Link } from 'react-router-dom';
import { Frame } from '@/components/common/Picture';
import { Reveal } from '@/components/motion/Reveal';
import { inr } from '@/config/site';
import { useRooms } from '@/hooks/useContent';
import { pictureNote } from '@/lib/rooms';
import { LoadError } from './LoadError';

/** Every kind of stay: its pictures, who it sleeps and its approximate sizes. */
export function RoomLedger() {
  const { data: rooms, isError, refetch } = useRooms();
  if (isError) return <LoadError what="The rooms" retry={() => void refetch()} />;

  return (
    <div className="rows">
      {rooms?.map((room) => {
        const [lead, ...more] = room.images;
        const design = room.pictureKind === 'design' ? 'frame--design' : '';
        return (
          <article key={room.id} id={room.id} className="room-row" aria-labelledby={`${room.id}-title`}>
            <Reveal className="flex flex-col gap-xs lg:col-span-7">
              {lead ? (
                <Frame media={lead} slot={room.id} sizes="(min-width: 64rem) 55vw, 100vw" frameClassName={`aspect-[3/2] ${design}`} />
              ) : null}
              {more.length > 0 ? (
                <div className={`grid gap-xs ${more.length > 1 ? 'grid-cols-2' : 'grid-cols-1'}`}>
                  {more.map((key) => (
                    <Frame
                      key={key}
                      media={key}
                      sizes="(min-width: 64rem) 28vw, 50vw"
                      frameClassName={`${more.length > 1 ? 'aspect-[4/3]' : 'aspect-[2/1]'} ${design}`}
                    />
                  ))}
                </div>
              ) : null}
              <p className="label">{pictureNote[room.pictureKind]}</p>
            </Reveal>

            <Reveal index={1} className="flex flex-col gap-lg lg:col-span-5">
              <div className="flex flex-col gap-xs">
                <h2 id={`${room.id}-title`}>{room.name}</h2>
                <p className="lead">{room.summary}</p>
              </div>

              <dl className="ticks facts facts--fill">
                <div>
                  <dt>We have</dt>
                  <dd className="num">{room.units}</dd>
                </div>
                <div>
                  <dt>Guests each</dt>
                  <dd className="num">{room.guests}</dd>
                </div>
                {room.extra ? (
                  <div>
                    <dt>Extra guests</dt>
                    <dd className="num">{room.extra}</dd>
                  </div>
                ) : null}
              </dl>

              <dl className="sizes">
                {room.sizes.length > 0 ? (
                  room.sizes.map((size) => (
                    <div key={size.part}>
                      <dt>{size.part}</dt>
                      <dd className="num">{size.value}</dd>
                    </div>
                  ))
                ) : (
                  <div>
                    <dt>Size</dt>
                    <dd className="num">{room.size || 'Ask us'}</dd>
                  </div>
                )}
                <div>
                  <dt>With</dt>
                  <dd>{room.features.join(', ')}</dd>
                </div>
                <div>
                  <dt>Rate</dt>
                  <dd className="num">{room.price ? `${inr(room.price)} a night` : 'Ask for your dates'}</dd>
                </div>
              </dl>

              <div>
                <Link to={`/contact?room=${room.id}`} className="btn" aria-label={`Book the ${room.name}`}>
                  Book this stay
                </Link>
              </div>
            </Reveal>
          </article>
        );
      })}
    </div>
  );
}
