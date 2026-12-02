import { Icon } from '@/components/common/Icon';
import { artNote } from '@/lib/rooms';
import type { Room } from '@/types';

/** A room's drawing in its frame, shown instead of a photograph while the room is being built. */
export function RoomArt({ room, className = '' }: { room: Room; className?: string }) {
  return (
    <figure className={`frame room-art ${className}`}>
      <Icon name={room.art} size={112} className="room-art__icon" />
      <figcaption className="room-art__note">{artNote()}</figcaption>
    </figure>
  );
}
