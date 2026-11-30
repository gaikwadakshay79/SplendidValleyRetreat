# Splendid Valley Retreat

The website of Splendid Valley Retreat (SVR), Wadghar, Panshet. A static site on Hallmark's Vantage theme, recoloured from the retreat's poster (forest green, cream, gold). Same stack as RoninCreative: React 19, TypeScript, Vite, React Router, TanStack Query, Axios, Ant Design 5, Tailwind CSS 4, Lucide, Motion and Marzipano. Node 22.18 or newer.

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
| Phone numbers, email, address, taglines | `src/config/site.ts` |
| Rooms and prices | `src/data/rooms.ts` |
| Food package | `src/data/package.ts` |
| Menu | `src/data/menu.ts` |
| Places list on The retreat page | `src/pages/Amenities.tsx` |
| Page titles and descriptions | `src/data/seo.ts` |

## Pictures

Save a file over `media/originals/<key>.jpg` and run `npm run media`. Entries with `placeholder: true` in `src/data/media.ts` (the food pictures and the deluxe room) are licensed stand-ins from Wikimedia Commons, credited on `/credits`. When you replace one, set `placeholder: false` and delete its `credit`. To add room photographs, add the file, describe it in `src/data/media.ts`, list its key in the room's `images` and set `pictureKind` in `src/data/rooms.ts`.

## Booking form

With no settings it opens WhatsApp to the first contact with the enquiry written out. Set `VITE_CONTACT_ENDPOINT` to post it as JSON instead. All settings are in `.env.example`.

## 360° view

Three drone spheres, stitched with `scripts/stitch` (see its header; needs Python with opencv-python, numpy, scipy, pillow). Tiles are in `public/tours/svr/`. Empty the list in `src/data/panoramas.ts` to hide it.
