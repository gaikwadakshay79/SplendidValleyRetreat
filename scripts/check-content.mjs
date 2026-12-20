/**
 * Checks the JSON files in content/ before every build, so a typo there stops
 * the build with a clear message instead of breaking a page on the live site.
 *
 * It checks that every file is valid JSON, that pictures, icons and rooms
 * named in one file exist where they are defined, that phone numbers and
 * prices look right, that links are https, phone, mail or on-site, and that search titles and descriptions are a sensible
 * length. Problems that would break the site are errors; the rest are warnings.
 *
 * Usage: npm run check:content
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dir = path.join(root, 'content');
const errors = [];
const warnings = [];
const error = (file, message) => errors.push(`${file}: ${message}`);
const warn = (file, message) => warnings.push(`${file}: ${message}`);

const content = {};
for (const file of (await fs.readdir(dir)).filter((name) => name.endsWith('.json')).sort()) {
  try {
    content[file] = JSON.parse(await fs.readFile(path.join(dir, file), 'utf8'));
  } catch (problem) {
    error(file, `is not valid JSON (${problem.message}). Check for a missing comma or quote.`);
  }
}

const required = ['site.json', 'location.json', 'contacts.json', 'rooms.json', 'charges.json', 'media.json', 'menu.json',
  'food-package.json', 'facilities.json', 'policies.json', 'reviews.json', 'panoramas.json', 'seo.json', 'navigation.json', 'theme.json', 'build.json'];
for (const file of required) if (!(file in content) && !errors.some((line) => line.startsWith(file))) error(file, 'is missing.');

if (!errors.length) {
  const { icons } = await import(pathToFileURL(path.join(root, 'src', 'data', 'icons.ts')).href);
  const images = content['media.json'].images;
  const iconOk = (file, where, name) => name in icons || error(file, `${where}: unknown icon "${name}". Use one of: ${Object.keys(icons).join(', ')}.`);
  const imageOk = (file, where, key) => key in images || error(file, `${where}: unknown picture "${key}". Add it to media.json first.`);

  // Pictures
  for (const [key, item] of Object.entries(images)) {
    if (!item.alt?.trim()) error('media.json', `"${key}" needs alt text.`);
    if (item.src) {
      try {
        await fs.access(path.join(root, item.src));
      } catch {
        error('media.json', `"${key}": no file at ${item.src}.`);
      }
    }
    if (item.placeholder && !item.credit) error('media.json', `"${key}" is a placeholder, so it needs a credit.`);
  }

  // Site and location
  const site = content['site.json'];
  try {
    new URL(site.url);
  } catch {
    error('site.json', `"url" must be a full address such as https://svrpanshet.com.`);
  }
  if (site.email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(site.email)) error('site.json', `"email" does not look like an email address.`);
  const { geo } = content['location.json'];
  if (!(Math.abs(geo?.latitude) <= 90 && Math.abs(geo?.longitude) <= 180)) error('location.json', '"geo" needs a latitude and longitude.');

  // Contacts and WhatsApp
  const phone = /^\+\d[\d\s]{7,16}$/;
  const people = content['contacts.json'].contacts ?? [];
  if (!people.length) error('contacts.json', 'needs at least one contact.');
  for (const person of people) {
    if (!phone.test(person.phone ?? '')) error('contacts.json', `${person.name}: phone "${person.phone}" should start with + and the country code, e.g. +91 75882 87879.`);
    if (typeof person.whatsapp === 'string' && !phone.test(person.whatsapp)) error('contacts.json', `${person.name}: WhatsApp number "${person.whatsapp}" should start with + and the country code.`);
  }
  if (!people.some((person) => person.whatsapp !== false)) warn('contacts.json', 'nobody has WhatsApp, so the WhatsApp buttons go to the first phone number.');

  // Rooms and charges
  const { rooms, everyRoom } = content['rooms.json'];
  const ids = new Set();
  for (const room of rooms) {
    if (ids.has(room.id)) error('rooms.json', `two rooms have the id "${room.id}".`);
    ids.add(room.id);
    if (!/^[a-z0-9-]+$/.test(room.id)) error('rooms.json', `id "${room.id}": use lowercase letters, digits and hyphens. It is part of the page address.`);
    iconOk('rooms.json', `${room.id} art`, room.art);
    room.amenities.forEach((item) => iconOk('rooms.json', room.id, item.icon));
    (room.images ?? []).forEach((key) => imageOk('rooms.json', room.id, key));
    if (!(room.guests > 0)) error('rooms.json', `${room.id}: "guests" must be a number above 0.`);
  }
  everyRoom.forEach((item) => iconOk('rooms.json', 'everyRoom', item.icon));
  const charges = content['charges.json'];
  for (const [id, price] of Object.entries(charges.rooms)) {
    if (!ids.has(id)) error('charges.json', `"${id}" is not a room in rooms.json.`);
    for (const when of ['weekday', 'weekend']) {
      const value = price[when];
      if (value !== null && value !== undefined && !(Number.isFinite(value) && value > 0)) error('charges.json', `${id} ${when}: write a number of rupees, such as 2500, or null.`);
    }
  }
  for (const id of ids) if (charges.showOnSite && !(id in charges.rooms)) warn('charges.json', `"${id}" has no prices, so it shows "Ask for rates".`);

  // Food, facilities, navigation
  const packageIcons = ['drink', 'tea', 'grill', 'dinner', 'breakfast'];
  for (const item of content['food-package.json'].items) {
    if (!packageIcons.includes(item.icon)) error('food-package.json', `${item.id}: icon must be one of ${packageIcons.join(', ')}.`);
  }
  const facilities = content['facilities.json'];
  [...facilities.groups.flatMap((group) => group.items), ...facilities.soon].forEach((item) => iconOk('facilities.json', item.title, item.icon));
  facilities.gallery.forEach((key) => imageOk('facilities.json', 'gallery', key));
  for (const item of content['navigation.json'].primary) if (!item.to.startsWith('/')) error('navigation.json', `"${item.label}" must link to an address starting with /.`);

  // Policies
  const { terms, faq } = content['policies.json'];
  for (const item of faq) {
    (item.terms ?? []).forEach((key) => key in terms || error('policies.json', `"${item.question}" uses unknown term "${key}".`));
    if (!item.terms && !item.answer) error('policies.json', `"${item.question}" has no answer.`);
  }

  // SEO
  const seo = content['seo.json'];
  for (const [key, page] of Object.entries(seo.pages)) {
    const full = page.title.includes(seo.siteName) ? page.title : `${page.title}${seo.titleSuffix}`;
    if (full.length > 65) warn('seo.json', `${key}: the title is ${full.length} characters; Google shows about 60.`);
    if (!page.noindex && (page.description.length < 70 || page.description.length > 160)) warn('seo.json', `${key}: the description is ${page.description.length} characters; aim for 120 to 155.`);
    if (page.image) imageOk('seo.json', key, page.image);
  }
  seo.structuredDataImages.forEach((key) => imageOk('seo.json', 'structuredDataImages', key));

  // Links: every address a visitor can open must be https, a phone or mail link, or a path
  // on this site. A javascript: or plain http address in a JSON file would end up in an <a href>.
  const safeLink = /^(https:\/\/|tel:|mailto:|\/(?!\/))/i;
  const visit = (file, where, value) => {
    if (Array.isArray(value)) value.forEach((item, index) => visit(file, `${where}[${index}]`, item));
    else if (value && typeof value === 'object') for (const [key, item] of Object.entries(value)) visit(file, where ? `${where}.${key}` : key, item);
    else if (typeof value === 'string' && /(^|\.)(url|href|link|source|mapUrl)$/i.test(where) && value && !safeLink.test(value)) {
      error(file, `${where}: "${value}" must start with https://, tel:, mailto: or /.`);
    }
  };
  for (const [file, data] of Object.entries(content)) visit(file, '', data);

  // Theme
  const theme = content['theme.json'];
  if (!['dark', 'light', 'system'].includes(theme.default)) error('theme.json', '"default" must be "dark", "light" or "system".');
  const tokens = Object.keys(theme.palettes.dark);
  for (const name of ['dark', 'light']) {
    for (const token of tokens) if (!theme.palettes[name]?.[token]) error('theme.json', `palette "${name}" is missing "${token}".`);
  }

  // Image settings
  const build = content['build.json'].images;
  if (!build.widths.length || build.widths.some((w) => !Number.isInteger(w) || w < 100)) error('build.json', '"widths" must be whole numbers of pixels, such as 800.');
  for (const format of Object.keys(build.formats)) if (!['avif', 'webp', 'jpeg', 'png'].includes(format)) error('build.json', `unknown image format "${format}".`);
}

for (const line of warnings) console.warn(`warning  ${line}`);
for (const line of errors) console.error(`error    ${line}`);
if (errors.length) {
  console.error(`\ncontent/ has ${errors.length} problem${errors.length === 1 ? '' : 's'} to fix before the site can be built.`);
  process.exit(1);
}
console.log(`content/: ${Object.keys(content).length} files checked${warnings.length ? `, ${warnings.length} warning${warnings.length === 1 ? '' : 's'}` : ''}.`);
