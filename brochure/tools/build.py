"""Builds brochure/index.html from brochure/brochure.src.html.

It inlines the drawings in art/ (copied from the website: its icons, its room
drawings and its doodles), scatters the doodles and draws the QR codes, so the
page opens from disk with no network and prints the same everywhere.

    pip install qrcode
    python brochure/tools/build.py

Tags: {{ICON|name}}  {{ROOM|id}}  {{DOODLE|number}}  {{SCATTER|width|height|seed}}
      {{QR|label|url}}  {{STAG}}
"""
import math
import pathlib
import random
import re

import qrcode

HERE = pathlib.Path(__file__).resolve().parent.parent
MOTIFS = 16


def read(path):
    return (HERE / path).read_text(encoding='utf-8')


def inner(svg):
    return re.search(r'<svg[^>]*>(.*)</svg>', re.sub(r'<!--.*?-->', '', svg, flags=re.S), re.S).group(1)


def icon(name):
    return '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">%s</svg>' % inner(read('art/icons/%s.svg' % name))


def sprite():
    return ('<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>%s</defs></svg>'
            % re.sub(r'</?defs>', '', inner(read('art/doodles.svg'))))


def doodle(n):
    return '<svg class="doodle" viewBox="-48 -48 96 96" aria-hidden="true"><use href="#drawing-%s"/></svg>' % n


def scatter(width, height, seed):
    """Packs doodles into a box, large ones first, never touching or cut off."""
    rnd = random.Random(int(seed))
    width, height = int(width), int(height)
    placed = []
    for size in (36, 28, 20, 14):
        for _ in range(1500):
            r = size * rnd.uniform(.92, 1.08)
            if 2 * r > height:
                continue
            x, y = rnd.uniform(r, width - r), rnd.uniform(r, height - r)
            m = rnd.randrange(MOTIFS)
            if all(math.dist((x, y), p[:2]) > max(r + p[2] + 5, 190 if p[3] == m else 0) for p in placed):
                placed.append((x, y, r, m, rnd.uniform(-16, 16)))
    uses = ''.join('<use href="#drawing-%d" transform="translate(%.1f %.1f) rotate(%.1f) scale(%.3f)"/>'
                   % (m, x, y, a, r / 44) for x, y, r, m, a in placed)
    return '<svg class="scatter" viewBox="0 0 %d %d" width="%d" height="%d" aria-hidden="true">%s</svg>' % (
        width, height, width, height, uses)


def qr(label, url):
    code = qrcode.QRCode(error_correction=qrcode.constants.ERROR_CORRECT_M, border=0)
    code.add_data(url)
    code.make(fit=True)
    rows = code.get_matrix()
    d = ''.join('M%d %dh1v1h-1z' % (x, y) for y, row in enumerate(rows) for x, on in enumerate(row) if on)
    return ('<svg class="qr" viewBox="0 0 %d %d" role="img" aria-label="%s" shape-rendering="crispEdges">'
            '<path d="%s"/></svg>' % (len(rows), len(rows), label, d))


def stag():
    svg = read('img/stag.svg')
    paths = re.sub(r'fill="[^"]*"', 'fill="currentColor"', ''.join(re.findall(r'<path[^>]*>', svg)))
    return '<svg class="stag" viewBox="%s" aria-hidden="true">%s</svg>' % (
        re.search(r'viewBox="([^"]+)"', svg).group(1), paths)


TAGS = {'ICON': icon, 'ROOM': lambda n: read('art/rooms/%s.svg' % n).strip(), 'DOODLE': doodle,
        'SCATTER': scatter, 'QR': qr, 'STAG': stag, 'SPRITE': sprite}


def main():
    out = re.sub(r'\{\{(\w+)((?:\|[^|}]+)*)\}\}', lambda m: TAGS[m[1]](*m[2].split('|')[1:]), read('brochure.src.html'))
    out = out.replace('<!-- source -->', '<!-- Built by tools/build.py from brochure.src.html. Edit that file, not this one. -->')
    (HERE / 'index.html').write_text(out, encoding='utf-8', newline='\n')
    print('wrote index.html', len(out) // 1024, 'KB')


if __name__ == '__main__':
    main()
