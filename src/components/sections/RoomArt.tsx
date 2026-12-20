import { Icon } from '@/components/common/Icon';
import { Picture } from '@/components/common/Picture';
import { artNote } from '@/lib/rooms';
import type { Room } from '@/types';

/**
 * A room's first photograph (content/rooms.json "images"), or its drawing in
 * a frame while the room is still being built and has none.
 */
export function RoomArt({ room, className = '', sizes = '(min-width: 64rem) 55vw, 100vw' }: { room: Room; className?: string; sizes?: string }) {
  const photo = room.images?.[0];
  if (photo) {
    return (
      <figure className={`frame room-art room-art--photo ${className}`}>
        <Picture media={photo} sizes={sizes} className="room-art__picture" imgClassName="room-art__img" />
      </figure>
    );
  }
  return (
    <figure className={`frame room-art ${className}`}>
      <Icon name={room.art} size={112} className="room-art__icon" />
      <figcaption className="room-art__note">{artNote()}</figcaption>
    </figure>
  );
}
