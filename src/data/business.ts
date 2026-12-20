import location from '../../content/location.json' with { type: 'json' };
import site from '../../content/site.json' with { type: 'json' };

/**
 * Facts about the retreat that both the site and scripts/postbuild.mjs read.
 * Edit content/site.json and content/location.json, not this file. Keep it
 * free of `@/` imports and of import.meta: Node reads it at build time.
 */
/** A copy without the keys that are notes for editors or settings kept elsewhere. */
function without<T extends object, K extends string>(value: T, keys: K[]): Omit<T, K> {
  return Object.fromEntries(Object.entries(value).filter(([key]) => !keys.includes(key as K))) as Omit<T, K>;
}

export const business = { ...without(site, ['$comment', 'booking']), ...without(location, ['$comment']) };
export const bookingConfig = { web3formsKey: site.booking.web3formsKey };
