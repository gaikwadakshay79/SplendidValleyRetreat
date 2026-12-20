import data from '../../content/media.json' with { type: 'json' };
import type { MediaItem, MediaKey } from '../types/index.ts';

/**
 * Every picture on the site, by key. Edit content/media.json: `src` is the
 * original file, which `npm run media` (run by every build) turns into AVIF,
 * WebP and JPEG at every width in content/build.json.
 */
export const mediaLibrary = data.images as Record<MediaKey, MediaItem>;
