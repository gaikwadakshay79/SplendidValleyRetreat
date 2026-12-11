"""Builds the phone PDF: one JPEG a page, with the brochure's links on top.

Called by export-pdf.mjs. A page that is a single picture is drawn at once by
every Android PDF viewer, where the vector PDF's gradients and transparency
can leave the page blank for seconds. The PNG screenshots are turned into
JPEGs for sharing, and the PNGs are removed.
"""
import io
import json
import pathlib
import sys

import pikepdf
from PIL import Image

PAGE_PT = 595.28   # 210 mm
CSS_PX = 794       # the page's width in CSS pixels
PDF_IMG = 1200     # pixels across a page in the phone PDF

folder = pathlib.Path(sys.argv[1])
target = pathlib.Path(sys.argv[2])
links = json.loads((folder / 'links.json').read_text())

pdf = pikepdf.new()
for i, page_links in enumerate(links, start=1):
    png = folder / ('page-%d.png' % i)
    im = Image.open(png).convert('RGB')
    im.save(folder / ('page-%d.jpg' % i), quality=88, optimize=True)   # full size, for sharing
    png.unlink()

    small = im.resize((PDF_IMG, PDF_IMG), Image.LANCZOS)
    buf = io.BytesIO()
    small.save(buf, 'JPEG', quality=78, optimize=True)
    image = pikepdf.Stream(pdf, buf.getvalue(), Type=pikepdf.Name.XObject, Subtype=pikepdf.Name.Image,
                           Width=PDF_IMG, Height=PDF_IMG, ColorSpace=pikepdf.Name.DeviceRGB,
                           BitsPerComponent=8, Filter=pikepdf.Name.DCTDecode)
    content = pikepdf.Stream(pdf, ('q %.2f 0 0 %.2f 0 0 cm /P Do Q' % (PAGE_PT, PAGE_PT)).encode())
    k = PAGE_PT / CSS_PX
    annots = pikepdf.Array([
        pdf.make_indirect(pikepdf.Dictionary(
            Type=pikepdf.Name.Annot, Subtype=pikepdf.Name.Link, Border=[0, 0, 0],
            Rect=[l['x'] * k, PAGE_PT - (l['y'] + l['h']) * k, (l['x'] + l['w']) * k, PAGE_PT - l['y'] * k],
            A=pikepdf.Dictionary(S=pikepdf.Name.URI, URI=pikepdf.String(l['href']))))
        for l in page_links
    ])
    pdf.pages.append(pikepdf.Page(pikepdf.Dictionary(
        Type=pikepdf.Name.Page, MediaBox=[0, 0, PAGE_PT, PAGE_PT], Contents=content,
        Resources=pikepdf.Dictionary(XObject=pikepdf.Dictionary(P=image)), Annots=annots)))

pdf.docinfo['/Title'] = 'Splendid Valley Retreat, Panshet'
pdf.save(target, linearize=True)
print('wrote %s (%d KB)' % (target.name, target.stat().st_size // 1024))
