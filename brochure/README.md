# Splendid Valley Retreat brochure

A six-page square brochure (210 mm × 210 mm) in the site's own colours and fonts.

- `index.html` opens in any browser; once deployed it is at `/brochure/`.
- `Splendid-Valley-Retreat-Brochure.pdf` is the printable PDF.
- `pages/page-1.png` … `page-6.png` are the pages as images, for WhatsApp or Instagram.

## Editing

Edit `brochure.src.html` (not `index.html`), then rebuild:

```bash
pip install qrcode fonttools brotli pikepdf
python3 brochure/tools/fonts.py                       # static fonts (needs @fontsource/cormorant in /tmp/pkgs/fs)
mkdir -p /tmp/pkgs && cd /tmp/pkgs && npm pack lucide-static simple-icons \
  && for f in *.tgz; do mkdir -p "${f%.tgz}" && tar xzf "$f" -C "${f%.tgz}"; done && cd -
python3 brochure/tools/build.py --icons /tmp/pkgs      # inlines icons and QR codes into index.html
node brochure/tools/export-pdf.mjs --png               # prints the PDF and the PNGs (needs Playwright)
```

Facts come from `src/data/*.ts` on `main` (rooms, food package, terms, contacts).
Prices, check-in (3 PM) and the drive (about 38 km, 1 hour) come from the owner, December 2026.
Meal times, the Khadakwasla driving tip, photo ID and quiet hours come from the
reference design and are not on the website yet: check them with the retreat.

The PDF is kept light for phones: photos are at most 1600 px, fonts are static
TrueType (variable fonts print as slow Type 3 fonts on Android), and the file is
linearized so the first page shows before the rest has downloaded.
