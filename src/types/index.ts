import type { IconName } from '@/data/icons';

/** A key of src/data/media.ts. One key is one picture, in every size the site needs. */
export type MediaKey = string;

export interface MediaCredit {
  author: string;
  licence: string;
  /** Page that documents the file and its licence. */
  source: string;
}

export interface MediaItem {
  /** The original file, from the repository root, e.g. media/originals/valley.jpg. */
  src?: string;
  /** What the picture shows, written for someone who cannot see it. */
  alt: string;
  /** CSS object-position that keeps the subject in frame when the picture is cropped. */
  position?: string;
  /** True while the picture is a licensed stand-in and not the retreat's own. */
  placeholder: boolean;
  /** Required for stand-ins. Remove it once the retreat's own photograph replaces the file. */
  credit?: MediaCredit;
}

export interface MediaDimensions {
  width: number;
  height: number;
  widths: number[];
}

/** One thing a room has, with the icon shown beside it. */
export interface RoomAmenity {
  icon: IconName;
  label: string;
}

export interface Room {
  id: string;
  name: string;
  summary: string;
  /** How many of this room there are. */
  units: number;
  /** Guests each one sleeps. */
  guests: number;
  /** Extra guests on added beds, as shown: "1", "5 to 6". */
  extra?: string;
  amenities: RoomAmenity[];
  /** The drawing shown in place of a photograph while the room is being built. */
  art: IconName;
  /** Shown, but not bookable yet: no price, size or booking button. */
  comingSoon?: boolean;
  /** Photographs (media keys). The first replaces the drawing once there is one. */
  images?: MediaKey[];
  /** Prices from content/charges.json. null means "on request". */
  charges?: RoomCharges;
}

/** Rupees for one guest, one night. */
export interface RoomCharges {
  weekday: number | null;
  weekend: number | null;
}

export type PackageIcon = 'drink' | 'tea' | 'grill' | 'dinner' | 'breakfast';

export interface Thali {
  name: string;
  items: string;
}

/** One part of the food package, in the order guests are served. */
export interface PackageItem {
  id: string;
  /** When in the stay it is served, in words (no clock times: they vary). */
  when: string;
  title: string;
  line: string;
  tag?: 'Limited' | 'Unlimited';
  icon: PackageIcon;
  /** The dinner choice: one of these per guest. */
  options?: Thali[];
}

export type MenuGroupId = 'veg' | 'non-veg';

export interface Dish {
  name: string;
  line: string;
  /** Rupees. Not shown on the site: prices are given on request. */
  price?: number;
  /** Also shown in the short menu on the home page. */
  featured?: boolean;
}

export interface MenuCourse {
  title: string;
  dishes: Dish[];
}

export interface MenuGroup {
  id: MenuGroupId;
  label: string;
  courses: MenuCourse[];
}

/** Where a 360° panorama looks when it opens. Angles in degrees. */
export interface PanoramaView {
  yaw: number;
  pitch: number;
  fov: number;
}

export interface Panorama {
  id: string;
  title: string;
  /** What the panorama shows, for people who cannot see it. */
  alt: string;
  view?: PanoramaView;
  /** Path to a finished tour from another tool, shown in a frame. */
  embed?: string;
  /** A tour exported from the Marzipano Tool, shown in the site's own viewer. */
  tour?: {
    path: string;
    north?: Record<string, number>;
    scenes?: string[];
  };
  north?: number;
  placeholder: boolean;
}

export interface Contact {
  name: string;
  phone: string;
  /** true: WhatsApp on the same number. A number: WhatsApp on that one. false: no WhatsApp button. */
  whatsapp?: boolean | string;
}

export interface BookingPayload {
  name: string;
  phone: string;
  email?: string;
  room: string;
  guests: number;
  /** Dates as shown to the retreat, for example "12 Dec 2026". */
  checkIn: string;
  checkOut: string;
  message?: string;
}

export interface BookingResult {
  /** `sent`: a service accepted the enquiry. `whatsapp`: the guest still has to send it there. */
  channel: 'sent' | 'whatsapp';
}

export interface NavItem {
  label: string;
  to: string;
}
