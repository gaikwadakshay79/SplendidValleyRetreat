"""Builds brochure/index.html from brochure/brochure.src.html.

It inlines the icon sprite (Lucide line icons, the WhatsApp glyph from Simple
Icons and the retreat's stag mark) and draws the QR codes, so the page opens
from disk with no network and prints the same everywhere.

    pip install qrcode
    npm pack lucide-static simple-icons   # then unpack each into ICON_ROOT
    python3 brochure/tools/build.py --icons /tmp/pkgs

Then run export-pdf.mjs to print the PDF.
"""
import argparse
import pathlib
import re

import qrcode

HERE = pathlib.Path(__file__).resolve().parent.parent

LUCIDE = [
    'map-pin', 'car', 'clock', 'route', 'signal-low', 'navigation', 'users', 'bed-double',
    'snowflake', 'bath', 'mountain', 'house', 'coffee', 'utensils', 'soup', 'sunrise', 'flame',
    'cup-soda', 'wifi', 'square-parking', 'paw-print', 'id-card', 'moon', 'log-in', 'log-out',
    'wallet', 'calendar-x', 'calendar-sync', 'cloud-rain', 'phone', 'globe', 'waves', 'tv',
    'sofa', 'leaf', 'mail', 'baby', 'sparkles', 'tent',
]


def lucide_symbol(root, name):
    files = list(root.glob('lucide-static*/package/icons/%s.svg' % name))
    if not files:
        raise SystemExit('missing lucide icon: ' + name)
    svg = files[0].read_text()
    inner = re.search(r'<svg[^>]*>(.*)</svg>', svg, re.S).group(1)
    inner = re.sub(r'\s+', ' ', inner).strip()
    return '<symbol id="i-%s" viewBox="0 0 24 24">%s</symbol>' % (name, inner)


def simple_symbol(root, name):
    svg = next(root.glob('simple-icons*/package/icons/%s.svg' % name)).read_text()
    path = re.search(r'<path d="([^"]+)"', svg).group(1)
    return '<symbol id="i-%s" viewBox="0 0 24 24"><path d="%s"/></symbol>' % (name, path)


def stag_symbol():
    svg = (HERE / 'img' / 'stag.svg').read_text()
    box = re.search(r'viewBox="([^"]+)"', svg).group(1)
    paths = re.findall(r'<path[^>]*>', svg)
    paths = [re.sub(r'fill="[^"]*"', 'fill="currentColor"', p) for p in paths]
    return '<symbol id="i-stag" viewBox="%s">%s</symbol>' % (box, ''.join(paths))


def qr_svg(url, label):
    qr = qrcode.QRCode(error_correction=qrcode.constants.ERROR_CORRECT_M, border=0)
    qr.add_data(url)
    qr.make(fit=True)
    m = qr.get_matrix()
    n = len(m)
    d = ''.join('M%d %dh1v1h-1z' % (x, y) for y, row in enumerate(m) for x, on in enumerate(row) if on)
    return ('<svg class="qr" viewBox="0 0 %d %d" role="img" aria-label="%s" shape-rendering="crispEdges">'
            '<path d="%s"/></svg>' % (n, n, label, d))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--icons', default='/tmp/pkgs', help='folder holding unpacked lucide-static and simple-icons')
    args = ap.parse_args()
    root = pathlib.Path(args.icons)

    sprite = [lucide_symbol(root, n) for n in LUCIDE] + [simple_symbol(root, 'whatsapp'), simple_symbol(root, 'instagram'), stag_symbol()]
    sprite_html = '<svg width="0" height="0" style="position:absolute" aria-hidden="true">%s</svg>' % ''.join(sprite)

    src = (HERE / 'brochure.src.html').read_text()
    out = src.replace('<!-- {{SPRITE}} -->', sprite_html)
    stag = (HERE / 'img' / 'stag.svg').read_text()
    out = out.replace('{{STAG_D}}', re.search(r' d="([^"]+)"', stag).group(1))
    out = out.replace('{{STAG_BOX}}', re.search(r'viewBox="([^"]+)"', stag).group(1))
    out = re.sub(r'\{\{QR\|([^|]+)\|([^}]+)\}\}', lambda m: qr_svg(m.group(2), m.group(1)), out)
    out = out.replace('<!-- built from brochure.src.html -->',
                      '<!-- Built by tools/build.py from brochure.src.html. Edit that file, not this one. -->')
    (HERE / 'index.html').write_text(out)
    print('wrote', HERE / 'index.html', len(out), 'bytes')


if __name__ == '__main__':
    main()
