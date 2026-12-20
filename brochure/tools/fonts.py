"""Cuts the brochure's static fonts from the website's variable Geologica.

Chromium writes variable fonts into a PDF as Type 3 fonts, which Android PDF
viewers draw slowly. Static TrueType fonts are embedded normally. Headings use
the sharp cut (SHRP 100) and text the plain one, as on the website.

    pip install fonttools brotli
    python brochure/tools/fonts.py
"""
import pathlib

from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

FONTS = pathlib.Path(__file__).resolve().parent.parent / 'fonts'
CUTS = {'head-300': (300, 100), 'head-400': (400, 100), 'text-400': (400, 0), 'text-600': (600, 0)}


def cut(src, out, weight, sharp, only=None):
    font = TTFont(FONTS / src)
    if only:
        sub = subset.Subsetter(subset.Options(layout_features=['*']))
        sub.populate(unicodes=only)
        sub.subset(font)
    want = {'wght': weight, 'SHRP': sharp, 'CRSV': 0, 'slnt': 0}
    axes = {a.axisTag for a in font['fvar'].axes}
    instantiateVariableFont(font, {k: v for k, v in want.items() if k in axes}, inplace=True)
    font.flavor = None
    font.save(FONTS / out)
    print('wrote', out, (FONTS / out).stat().st_size // 1024, 'KB')


for name, (weight, sharp) in CUTS.items():
    cut('geologica-latin.woff2', 'geologica-%s.ttf' % name, weight, sharp)
    cut('geologica-latin-ext.woff2', 'rupee-%s.ttf' % name, weight, sharp, only=[0x20B9])
