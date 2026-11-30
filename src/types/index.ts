/** A key of src/data/media.ts. One key is one picture, in every size the site needs. */
export type MediaKey = string;

export interface MediaCredit {
  author: string;
  licence: string;
  /** Page that documents the file and its licence. */
  source: string;
}

export interface MediaItem {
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

/** What a room's pictures are, said under them. */
export type PictureKind = 'photo' | 'design' | 'building' | 'stand-in';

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
  /** Headline size, for example "8 × 16 ft". Empty while it is not confirmed. */
  size: string;
  amenities: string[];
  /** Rupees per person a night, food included. Leave out until the rate is confirmed. */
  price?: number;
  images: MediaKey[];
  pictureKind: PictureKind;
}

export type PackageIcon = 'drink' | 'tea' | 'grill' | 'dinner' | 'breakfast';

export interface Thali {
  name: string;
  items: string;
}

/** One part of the food package, in the order guests are served. */
export interface PackageItem {
  id: string;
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
  /** Rupees. Leave out until the price is confirmed. */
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
