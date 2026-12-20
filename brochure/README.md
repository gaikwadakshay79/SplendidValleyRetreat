# Splendid Valley Retreat brochure

An eight-page square brochure (210 mm × 210 mm) in the website's colours, font and drawings.

- `index.html` opens in any browser; once deployed it is at `/brochure/`.
- `Splendid-Valley-Retreat-Brochure.pdf` is for phones and WhatsApp: one picture a page, links kept, opens at once.
- `Splendid-Valley-Retreat-Brochure-print.pdf` is the vector PDF for a print shop.
- `pages/page-1.jpg` … `page-8.jpg` are the pages as images, for WhatsApp or Instagram.

## Editing

Edit `brochure.src.html` (not `index.html`), then rebuild:

```bash
pip install qrcode fonttools brotli pikepdf pillow
python brochure/tools/build.py           # drawings, doodles and QR codes into index.html
node brochure/tools/export-pdf.mjs       # both PDFs and the page images (needs playwright-core and Chrome)
python brochure/tools/fonts.py           # only to cut the fonts again
```

`art/` holds the website's own drawings: its icons, the room drawings from
`RoomSketch.tsx` and `retreat-doodles.svg`.

The doodle frame is drawn by the script at the end of the page: random sizes, kept clear of the words and pictures, faint towards the middle.

Text is never smaller than 17 px on the 794 px page, so a page picture stays readable on a phone.

Room rates, room descriptions and contacts match the website (`content/*.json` on `main`).
Check-in is 3 pm here, from the owner on 11 December 2026; the website still says 1 pm.
Child prices, barbecue on request, the 38 km drive, meal times, photo ID and quiet hours
come from the first brochure and are not on the website: check them with the retreat.

The PDF is kept light for phones: photos are at most 1600 px, fonts are static
TrueType (variable fonts print as slow Type 3 fonts on Android), and the file is
linearized so the first page shows before the rest has downloaded.
