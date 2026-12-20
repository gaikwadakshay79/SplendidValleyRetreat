# Splendid Valley Retreat

The website of Splendid Valley Retreat (SVR), Vadghar, Panshet. A static site on Hallmark's Vantage theme, recoloured from the retreat's poster (forest green, cream, gold). Same stack as RoninCreative: React 19, TypeScript, Vite, React Router, TanStack Query, Axios, Ant Design 5, Tailwind CSS 4, Lucide, Motion and Marzipano. Node 22.18 or newer.

    npm install
    npm run dev        # development server
    npm run typecheck
    npm run lint
    npm run build      # production build into dist/
    npm run media      # rebuild pictures after changing media/originals/
    npm run icons      # rebuild favicons after changing the mark

## Changing content

Everything the site says lives in JSON files in `content/`. Edit a file, then `npm run dev` to look or push to `main` to publish. Each file starts with a `$comment` that explains its fields. Every build first runs `npm run check:content`, which stops with a plain message if a file has a typo, names a picture or icon that does not exist, or has a phone number or price in the wrong form.

| What | File |
| --- | --- |
| Name, tagline, email, check-in times, Google rating, booking form key | `content/site.json` |
| Address, map pin, map link, drive from Pune | `content/location.json` |
| Phone numbers and WhatsApp (per person: `true`, another number, or `false`) | `content/contacts.json` |
| Rooms, guests, amenities, room photos | `content/rooms.json` |
| Room charges (weekday and weekend), and whether they show on the site | `content/charges.json` |
| Every picture: file path, alt text, crop position, credit | `content/media.json` |
| Food package | `content/food-package.json` |
| Menu (and dish prices) | `content/menu.json` |
| Facilities and the retreat page's gallery | `content/facilities.json` |
| Booking terms and FAQ | `content/policies.json` |
| Guest reviews | `content/reviews.json` |
| 360° views | `content/panoramas.json` |
| Page titles, descriptions, keywords, AI crawlers | `content/seo.json` |
| Header menu | `content/navigation.json` |
| Light and dark colours, default theme, theme switch | `content/theme.json` |
| Picture sizes, formats and quality; which SEO files to write | `content/build.json` |

Prices stay hidden until `showOnSite` in `content/charges.json` is `true`; a room whose price is `null` keeps its "Ask for rates" button. When prices show, the Rooms page, the home page cards, the structured data and `llms.txt` all carry them.

## Light and dark themes

`content/theme.json` holds both palettes. `"default"` is what a first visitor sees (`"dark"`, `"light"` or `"system"` to follow their device), and `"showToggle"` adds the sun/moon button to the header (in the menu on phones). The visitor's choice is remembered. The theme is picked by a small script in the page's `<head>` before anything is drawn, so the page never flashes the wrong colours.

## Pictures

Put the original anywhere under `media/` and list it in `content/media.json` with its `src`, `alt` and, if needed, `position`. Every build (and `npm run dev`) runs `npm run media`, which writes AVIF and WebP at every width in `content/build.json` plus a JPEG fallback into `public/media/`, strips camera and GPS data, records each size so pages never jump while pictures load, deletes files no longer used and warns about originals nobody listed. After changing `content/build.json`, run `npm run media -- --force`. Entries with `placeholder: true` are licensed stand-ins credited on `/credits`. To show photos of a room, add their keys to the room's `images` in `content/rooms.json`: the first replaces the drawing.

## Booking form

Enquiries are emailed through [Web3Forms](https://web3forms.com) to the inbox of the access key `booking.web3formsKey` in `content/site.json`. The key is public by design. After sending, and if sending fails, the guest is also offered WhatsApp to the first contact with the enquiry written out. Set `VITE_CONTACT_ENDPOINT` to post enquiries there as JSON instead. With neither, the form opens WhatsApp. All of it is in `src/lib/api/booking.ts`.

## 360° views and the hero

Five scenes exported from OpenPanoStudio are in `public/tours/svr/tiles/`; `data.js` there sets their names, order and opening views. Empty the list in `content/panoramas.json` to hide the viewer. The exports are 8K a face; the 8192 level (folder `5` of each scene) was left out, so the tiles stop at 4096 and total about 140 MB.

The home hero is scene `0-1` bent to its estimated depth for the parallax. `python -I scripts/hero-view.py` rebuilds its picture and depth map in `public/hero/`.

## Logo and icons

The logo was traced into `src/assets/brand/`: `logo.svg` (whole), `emblem.svg` (without the words), `emblem-small.svg` (lighter, for the header) and `stag.svg` (one flat shape, for icons). `npm run icons` rebuilds the favicons, app icons, `public/brand/logo.png` and the link preview `public/brand/share.jpg`.

## SEO

`npm run build` writes every page's own title, description, canonical address, link preview, structured data and no-JavaScript text into its static HTML, plus `sitemap.xml` (with each page's pictures), `robots.txt`, `llms.txt`, `site.webmanifest` and `404.html`. Titles and descriptions are in `content/seo.json`. The address is `url` in `content/site.json`; `VITE_SITE_URL` overrides it. Structured data is in `src/data/schema.ts`. After going live, add the site to Google Search Console and submit `/sitemap.xml`.

## Deployment

Every push to `main` runs `.github/workflows/deploy.yml`: it lints, builds, and replaces the `deploy` branch with one commit holding only the built site. Never commit to `deploy` by hand. In **Settings > Pages**, deploy from branch `deploy`, folder `/ (root)`.

The site is live at **https://svrpanshet.com**. The workflow builds for the root of that domain and publishes a `CNAME` file with it, and `404.html` serves the app's own not-found page for unknown addresses. In **Settings > Pages**, the custom domain must be `svrpanshet.com` with **Enforce HTTPS** on. DNS for the apex needs the four GitHub Pages `A` records (185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153), and `www` a `CNAME` to `gaikwadakshay79.github.io`, which GitHub then redirects to the apex.

To publish under another domain, set the repository variable `PAGES_CUSTOM_DOMAIN` (Settings > Secrets and variables > Actions > Variables). Set it to `none` to build the old preview at `https://agbuilds.online/SplendidValleyRetreat/`, kept out of search results.
