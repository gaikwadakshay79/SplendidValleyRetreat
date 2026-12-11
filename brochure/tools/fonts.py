"""Makes the static fonts the brochure prints with.

Chromium writes variable fonts and CFF (.otf) fonts into a PDF as Type 3 fonts,
which Android PDF viewers draw slowly, glyph by glyph. Static TrueType fonts are
embedded as ordinary TrueType instead, so this script cuts one static .ttf per
weight from the site's variable fonts, and a tiny rupee-sign font from Inter.

    pip install fonttools brotli
    npm pack @fontsource/cormorant   # unpack into /tmp/pkgs/fs, for the italic
    python3 brochure/tools/fonts.py
"""
import pathlib

from fontTools.ttLib import TTFont, newTable
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools import subset
from fontTools.pens.cu2quPen import Cu2QuPen
from fontTools.pens.ttGlyphPen import TTGlyphPen

FONTS = pathlib.Path(__file__).resolve().parent.parent / 'fonts'
INTER = pathlib.Path('/usr/share/fonts/opentype/inter')
FONTSOURCE = pathlib.Path('/tmp/pkgs/fs/package/files')


def statics(src, name, weights, extra=None):
    for w in weights:
        font = TTFont(FONTS / src)
        axes = {'wght': w, **(extra or {})}
        instantiateVariableFont(font, axes, inplace=True, updateFontNames=False)
        out = FONTS / ('%s-%d.ttf' % (name, w))
        font.flavor = None
        font.save(out)
        print('wrote', out.name, out.stat().st_size // 1024, 'KB')


def rupee(weight_file, out_name):
    """Subset Inter to the rupee sign and convert its CFF outline to TrueType."""
    font = TTFont(INTER / weight_file)
    opts = subset.Options()
    opts.name_IDs = ['*']
    opts.notdef_outline = True
    sub = subset.Subsetter(opts)
    sub.populate(unicodes=[0x20B9])
    sub.subset(font)

    glyph_set = font.getGlyphSet()
    order = font.getGlyphOrder()
    glyf = newTable('glyf')
    glyf.glyphOrder = order
    glyf.glyphs = {}
    for g in order:
        pen = TTGlyphPen(glyph_set)
        glyph_set[g].draw(Cu2QuPen(pen, 1.0, reverse_direction=True))
        glyf.glyphs[g] = pen.glyph()
    font['glyf'] = glyf
    font['loca'] = newTable('loca')
    del font['CFF ']
    font['maxp'].tableVersion = 0x00010000
    for attr in ('maxZones', 'maxTwilightPoints', 'maxStorage', 'maxFunctionDefs', 'maxInstructionDefs',
                 'maxStackElements', 'maxSizeOfInstructions', 'maxComponentElements'):
        setattr(font['maxp'], attr, 0)
    font['maxp'].maxZones = 1
    font['head'].glyphDataFormat = 0
    font.sfntVersion = '\x00\x01\x00\x00'
    font['post'].formatType = 3.0
    font.save(FONTS / out_name)
    print('wrote', out_name)


def italic(weight):
    font = TTFont(FONTSOURCE / ('cormorant-latin-%d-italic.woff2' % weight))
    font.flavor = None
    font.save(FONTS / ('cormorant-%d-italic.ttf' % weight))
    print('wrote', 'cormorant-%d-italic.ttf' % weight)


italic(500)
statics('cormorant-latin.woff2', 'cormorant', [500, 600, 700])
statics('geologica-latin.woff2', 'geologica', [400, 500, 600], {'SHRP': 0})
rupee('Inter-Regular.otf', 'rupee-400.ttf')
rupee('Inter-SemiBold.otf', 'rupee-600.ttf')
