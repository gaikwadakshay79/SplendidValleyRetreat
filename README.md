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

| What | File |
| --- | --- |
| Phone numbers | `src/data/contacts.ts` |
| Name, email, tagline | `src/data/business.ts` |
| Rooms and prices | `src/data/rooms.ts` |
| Food package | `src/data/package.ts` |
| Menu | `src/data/menu.ts` |
| Places list on The retreat page | `src/pages/Amenities.tsx` |
| Page titles and descriptions | `src/data/seo.ts` |
| Address, map position, site address | `src/data/business.ts` |

## Pictures

Save a file over `media/originals/<key>.jpg` and run `npm run media`. Entries with `placeholder: true` in `src/data/media.ts` (the deluxe room) are licensed stand-ins from Wikimedia Commons, credited on `/credits`. When you replace one, set `placeholder: false` and delete its `credit`. To add room photographs, add the file, describe it in `src/data/media.ts`, list its key in the room's `images` and set `pictureKind` in `src/data/rooms.ts`.

## Booking form

Enquiries are emailed through [Web3Forms](https://web3forms.com) to the inbox of the access key `web3formsKey` in `src/config/site.ts`. The key is public by design. After sending, and if sending fails, the guest is also offered WhatsApp to the first contact with the enquiry written out. Set `VITE_CONTACT_ENDPOINT` to post enquiries there as JSON instead. With neither, the form opens WhatsApp. All of it is in `src/lib/api/booking.ts`.

## 360° views and the hero

Five scenes exported from OpenPanoStudio are in `public/tours/svr/tiles/`; `data.js` there sets their names, order and opening views. Empty the list in `src/data/panoramas.ts` to hide the viewer. The exports are 8K a face; the 8192 level (folder `5` of each scene) was left out, so the tiles stop at 4096 and total about 140 MB.

The home hero is scene `0-1` bent to its estimated depth for the parallax. `python -I scripts/hero-view.py` rebuilds its picture and depth map in `public/hero/`.

## Logo and icons

The logo was traced into `src/assets/brand/`: `logo.svg` (whole), `emblem.svg` (without the words), `emblem-small.svg` (lighter, for the header) and `stag.svg` (one flat shape, for icons). `npm run icons` rebuilds the favicons, app icons, `public/brand/logo.png` and the link preview `public/brand/share.jpg`.

## SEO

`npm run build` writes every page's own title, description, canonical address, link preview, structured data and no-JavaScript text into its static HTML, plus `sitemap.xml`, `robots.txt` and `404.html`. The address is `business.url` in `src/data/business.ts`; `VITE_SITE_URL` overrides it. Structured data is in `src/data/schema.ts`. After going live, add the site to Google Search Console and submit `/sitemap.xml`.

## Deployment

Every push to `main` runs `.github/workflows/deploy.yml`: it lints, builds, and replaces the `deploy` branch with one commit holding only the built site. Never commit to `deploy` by hand. In **Settings > Pages**, deploy from branch `deploy`, folder `/ (root)`.

The site is live at **https://svrpanshet.com**. The workflow builds for the root of that domain and publishes a `CNAME` file with it, and `404.html` serves the app's own not-found page for unknown addresses. In **Settings > Pages**, the custom domain must be `svrpanshet.com` with **Enforce HTTPS** on. DNS for the apex needs the four GitHub Pages `A` records (185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153), and `www` a `CNAME` to `gaikwadakshay79.github.io`, which GitHub then redirects to the apex.

To publish under another domain, set the repository variable `PAGES_CUSTOM_DOMAIN` (Settings > Secrets and variables > Actions > Variables). Set it to `none` to build the old preview at `https://agbuilds.online/SplendidValleyRetreat/`, kept out of search results.
