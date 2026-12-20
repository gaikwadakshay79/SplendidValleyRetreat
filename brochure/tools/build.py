"""Builds brochure/index.html from brochure/brochure.src.html.

It inlines the drawings in art/ (copied from the website: its icons, its room
drawings and its doodles), frames each page with doodles and draws the QR codes, so the
page opens from disk with no network and prints the same everywhere.

    pip install qrcode
    python brochure/tools/build.py

Tags: {{ICON|name}}  {{ROOM|id}}  {{DOODLE|number}}  {{FRAME|width|height|seed}}
      {{QR|label|url}}  {{STAG}}
"""
import math
import pathlib
import random
import re

import qrcode

HERE = pathlib.Path(__file__).resolve().parent.parent
MOTIFS = 16
REACH = 130   # how far in from the edge the doodles go, in pixels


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


def frame(width, height, seed):
    """Crowds small doodles round the edges of a box, fading out towards its middle."""
    rnd = random.Random(int(seed))
    width, height = int(width), int(height)
    placed = []
    for size in (15, 12.5, 10, 7.5):
        for _ in range(9000):
            r = size * rnd.uniform(.93, 1.07)
            x, y = rnd.uniform(-4, width + 4), rnd.uniform(-4, height + 4)
            edge = min(x, y, width - x, height - y)
            if edge > REACH:
                continue
            m = rnd.randrange(MOTIFS)
            if all(math.dist((x, y), p[:2]) > max(r + p[2] + 1, 62 if p[3] == m else 0) for p in placed):
                placed.append((x, y, r, m, rnd.uniform(-22, 22), edge))
    uses = ''.join('<use href="#drawing-%d" opacity="%.2f" transform="translate(%.1f %.1f) rotate(%.0f) scale(%.3f)"/>'
                   % (m, fade(edge), x, y, a, r / 44) for x, y, r, m, a, edge in placed)
    return '<svg class="frame" viewBox="0 0 %d %d" width="%d" height="%d" aria-hidden="true">%s</svg>' % (
        width, height, width, height, uses)


def fade(edge):
    """Full strength in the margin, faint once it is behind the words, then gone."""
    if edge < 24:
        return .85
    if edge < 42:
        return .85 - (edge - 24) / 18 * .69
    return max(.03, .16 * (REACH - edge) / (REACH - 42))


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
        'FRAME': frame, 'QR': qr, 'STAG': stag, 'SPRITE': sprite}


def main():
    out = re.sub(r'\{\{(\w+)((?:\|[^|}]+)*)\}\}', lambda m: TAGS[m[1]](*m[2].split('|')[1:]), read('brochure.src.html'))
    out = out.replace('<!-- source -->', '<!-- Built by tools/build.py from brochure.src.html. Edit that file, not this one. -->')
    (HERE / 'index.html').write_text(out, encoding='utf-8', newline='\n')
    print('wrote index.html', len(out) // 1024, 'KB')


if __name__ == '__main__':
    main()
