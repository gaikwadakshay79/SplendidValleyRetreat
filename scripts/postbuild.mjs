/**
 * Runs after `vite build`.
 *
 * A single-page app ships one index.html, so without help every address would
 * carry the home page's title and description until JavaScript runs. This
 * script fixes that for static hosting, with no server and no headless browser:
 *
 *   1. For every page and every project it writes dist/<path>/index.html, a
 *      copy of the app shell whose <head> holds that page's own title,
 *      description, canonical URL, Open Graph and Twitter tags, plus the same
 *      file as dist/<path>.html. Any static host, GitHub Pages included, then
 *      serves /rooms, /dining and the rest directly, with no redirect.
 *   2. It writes dist/404.html (noindex) for hosts that use one as a fallback.
 *   3. It writes robots.txt and sitemap.xml.
 *   4. It writes each page's structured data (src/data/schema.ts).
 *
 * The site's address is business.url, or VITE_SITE_URL when set. Everything is
 * read through Node's built-in TypeScript support, so it needs Node 22.18+.
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { loadEnv } from 'vite';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const fromSrc = (file) => import(pathToFileURL(path.join(root, 'src', file)).href);

const { pageSeo, siteName, formatTitle } = await fromSrc('data/seo.ts');
const { business } = await fromSrc('data/business.ts');
const { contacts } = await fromSrc('data/contacts.ts');
const { mediaLibrary } = await fromSrc('data/media.ts');
const { schemaFor } = await fromSrc('data/schema.ts');
const manifest = JSON.parse(await fs.readFile(path.join(root, 'src', 'data', 'media.manifest.json'), 'utf8'));
const readContent = async (file) => JSON.parse(await fs.readFile(path.join(root, 'content', file), 'utf8'));
const { seo: outputs } = await readContent('build.json');
const theme = await readContent('theme.json');

const env = loadEnv('production', root, 'VITE_');
const siteUrl = (env.VITE_SITE_URL || business.url).replace(/\/$/, '');

/** The folder the site is served from, without a trailing slash. */
const base = (env.VITE_BASE_PATH ?? '').replace(/^\/+|\/+$/g, '').replace(/^(?=.)/, '/');
const previewOnly = env.VITE_NOINDEX === 'true';

const escapeHtml = (value) =>
  String(value).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const absolute = (pathname) => `${siteUrl}${pathname === '/' ? '/' : pathname}`;

/** The link preview: the page's own photograph, or the logo card. */
function preview(key) {
  if (!key) return { url: `${siteUrl}/brand/share.jpg`, width: 1200, height: 630, alt: `${siteName}, Panshet Forest` };
  const { width, height } = manifest[key];
  const shown = Math.min(1200, width);
  return { url: `${siteUrl}/media/${key}-1200.jpg`, width: shown, height: Math.round((height * shown) / width), alt: mediaLibrary[key].alt };
}

function headFor({ title, description, path: pathname, image, noindex = false, page }) {
  const fullTitle = escapeHtml(formatTitle(title));
  const text = escapeHtml(description);
  const share = preview(image);
  const tags = [
    `<title>${fullTitle}</title>`,
    `<meta name="description" content="${text}" />`,
    noindex || previewOnly ? '<meta name="robots" content="noindex" />' : '<meta name="robots" content="index, follow, max-image-preview:large" />',
    noindex ? null : `<link rel="canonical" href="${escapeHtml(absolute(pathname))}" />`,
    `<meta name="geo.region" content="${escapeHtml(business.region.code)}" />`,
    `<meta name="geo.placename" content="${escapeHtml(`${business.address.line}, ${business.address.town}`)}" />`,
    `<meta name="geo.position" content="${business.geo.latitude};${business.geo.longitude}" />`,
    `<meta property="og:site_name" content="${escapeHtml(siteName)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:locale" content="en_IN" />`,
    `<meta property="og:title" content="${fullTitle}" />`,
    `<meta property="og:description" content="${text}" />`,
    noindex ? null : `<meta property="og:url" content="${escapeHtml(absolute(pathname))}" />`,
    `<meta property="og:image" content="${escapeHtml(share.url)}" />`,
    `<meta property="og:image:width" content="${share.width}" />`,
    `<meta property="og:image:height" content="${share.height}" />`,
    `<meta property="og:image:alt" content="${escapeHtml(share.alt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${fullTitle}" />`,
    `<meta name="twitter:description" content="${text}" />`,
    `<meta name="twitter:image" content="${escapeHtml(share.url)}" />`,
    page && !noindex
      ? `<script id="structured-data" type="application/ld+json">${JSON.stringify(schemaFor(page, siteUrl)).replace(/</g, '\\u003c')}</script>`
      : null,
  ];
  return tags.filter(Boolean).join('\n    ');
}

const pages = Object.values(pageSeo);
const listedPages = () => pages.filter((page) => !page.noindex);

/** What a visitor or crawler without JavaScript reads. */
function plain(page) {
  const links = pages
    .filter((item) => !item.noindex)
    .map((item) => `<li><a href="${base}${item.path}">${escapeHtml(item.crumb)}</a></li>`)
    .join('');
  return (
    `<noscript>\n      <div class="shell section">\n        <h1>${escapeHtml(formatTitle(page.title))}</h1>\n` +
    `        <p>${escapeHtml(page.description)}</p>\n        <ul>${links}</ul>\n` +
    `        <p>To book, call ${escapeHtml(contacts[0].name)} on <a href="tel:${contacts[0].phone.replace(/\s/g, '')}">${contacts[0].phone}</a>.</p>\n` +
    `      </div>\n    </noscript>`
  );
}

const shell = await fs.readFile(path.join(dist, 'index.html'), 'utf8');
const marker = /<!--seo:start-->[\s\S]*?<!--seo:end-->/;
if (!marker.test(shell)) {
  throw new Error('dist/index.html has no <!--seo:start--> ... <!--seo:end--> block. Keep it in index.html.');
}
const render = (page) =>
  shell
    .replace(marker, () => `<!--seo:start-->\n    ${headFor(page)}\n    <!--seo:end-->`)
    .replace(/<noscript>[\s\S]*?<\/noscript>/, () => plain(page));

for (const page of pages) {
  const html = render({ ...page, page });
  if (page.path === '/') {
    await fs.writeFile(path.join(dist, 'index.html'), html);
    continue;
  }
  // /rooms/index.html serves /rooms/, and /rooms.html serves /rooms itself. Without
  // the second, GitHub Pages answers /rooms (the canonical address) with a 301 to /rooms/.
  const folder = path.join(dist, ...page.path.split('/'));
  await fs.mkdir(folder, { recursive: true });
  await fs.writeFile(path.join(folder, 'index.html'), html);
  await fs.writeFile(`${folder}.html`, html);
}

await fs.writeFile(
  path.join(dist, '404.html'),
  render({
    path: '/404',
    title: 'Page not found',
    description: 'This address does not match anything on the Splendid Valley Retreat site.',
    noindex: true,
  }),
);

// Search engines and AI assistants (ChatGPT, Claude, Perplexity, Gemini) are all
// welcome: being quoted by them is how many people now find a place to stay.
const { seoExtras } = await fromSrc('data/seo.ts');
const aiCrawlers = seoExtras.aiCrawlers;
if (outputs.robots) await fs.writeFile(
  path.join(dist, 'robots.txt'),
  previewOnly
    ? 'User-agent: *\nDisallow: /\n'
    : `User-agent: *\nAllow: /\n\n${aiCrawlers.map((bot) => `User-agent: ${bot}\nAllow: /\n`).join('\n')}\nSitemap: ${siteUrl}/sitemap.xml\n`,
);

// llms.txt: a plain summary that AI assistants read to answer questions such as
// "resort near Pune with a pool" or "where to stay in Panshet" (llmstxt.org).
const { rooms } = await fromSrc('data/rooms.ts');
const { policies } = await fromSrc('data/policies.ts');
const { charges, fromPrice, formatPrice } = await fromSrc('data/charges.ts');
const priceLine = (room) => {
  const price = fromPrice(room);
  return price === null ? '' : ` From ${formatPrice(price)} ${charges.basis}.`;
};
const llms = [
  `# ${business.name}, ${business.place}`,
  '',
  `> ${business.description}`,
  '',
  `${business.name} (${business.shortName}) is a forest resort at ${business.address.line}, ${business.address.town}, Pune district, Maharashtra ${business.address.postcode}, India: ` +
    `${business.drive.km} km from ${business.drive.from}, ${business.drive.time} by road. It suits couples, families and groups looking for a weekend getaway, ` +
    `a resort with a swimming pool, or cottages and villas near Pune. Rated ${business.google.rating} on Google (${business.google.count} reviews, ${business.google.asOf}).`,
  '',
  `- Check in ${business.checkIn.shown}, check out ${business.checkOut.shown}. Children and pets welcome.`,
  `- Amenities: ${business.amenities.join(', ')}.`,
  '- Every stay includes the food package: welcome drink, evening tea and snacks, barbecue, unlimited veg or chicken thali dinner, and breakfast.',
  `- To book, call or WhatsApp ${contacts[0].name} on ${contacts[0].phone}.${rooms.some((room) => fromPrice(room) !== null) ? ` ${charges.includes}.` : ' Rates are quoted for your dates.'}`,
  `- Map: ${business.mapUrl}`,
  `- Instagram: ${business.instagram.url}`,
  '',
  '## Rooms',
  '',
  ...rooms.map((room) => `- ${room.name}${room.comingSoon ? ' (opening soon)' : ''}: ${room.summary} Sleeps ${room.guests}${room.extra ? `, plus ${room.extra} on extra mattresses` : ""}.${priceLine(room)}`),
  '',
  '## Pages',
  '',
  ...listedPages().map((page) => `- [${page.crumb}](${absolute(page.path)}): ${page.description}`),
  '',
  '## Questions guests ask',
  '',
  ...policies.flatMap((item) => [`### ${item.question}`, '', item.answer, '']),
].join('\n');
if (outputs.llmsTxt) await fs.writeFile(path.join(dist, 'llms.txt'), llms);

// The web app manifest: name, colours and icons when the site is added to a home screen.
if (outputs.webManifest) {
  const opening = theme.default === 'light' ? theme.palettes.light : theme.palettes.dark;
  const appManifest = JSON.parse(await fs.readFile(path.join(root, 'public', 'site.webmanifest'), 'utf8'));
  Object.assign(appManifest, {
    name: `${business.name}, ${business.place}`,
    short_name: `${business.shortName} ${business.place}`,
    lang: business.language,
    background_color: opening.paper,
    theme_color: opening.paper,
  });
  await fs.writeFile(path.join(dist, 'site.webmanifest'), `${JSON.stringify(appManifest, null, 2)}\n`);
}

const today = new Date().toISOString().slice(0, 10);
const listed = pages.filter((page) => !page.noindex);
// Each page lists its link preview and the photographs it shows, so they can turn up in image search.
const { retreatGallery } = await fromSrc('data/facilities.ts');
const pagePictures = {
  '/amenities': retreatGallery,
  '/rooms': rooms.flatMap((room) => room.images ?? []),
};
const urls = listed
  .map((page) => {
    const pictures = [...new Set([preview(page.image).url, ...(pagePictures[page.path] ?? []).filter((key) => manifest[key]).map((key) => preview(key).url)])];
    return (
      `  <url><loc>${escapeHtml(absolute(page.path))}</loc><lastmod>${today}</lastmod>` +
      pictures.map((url) => `<image:image><image:loc>${escapeHtml(url)}</image:loc></image:image>`).join('') +
      '</url>'
    );
  })
  .join('\n');
if (outputs.sitemap) await fs.writeFile(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls}\n</urlset>\n`,
);
console.log(`postbuild: ${pages.length} pages, 404.html${outputs.robots ? ', robots.txt' : ''}${outputs.llmsTxt ? ', llms.txt' : ''}${outputs.webManifest ? ', site.webmanifest' : ''}${outputs.sitemap ? ` and a ${listed.length}-page sitemap.xml` : ''} for ${siteUrl}`);
