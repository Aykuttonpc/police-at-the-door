"""Üzerinde yazı olan fotoğrafların İngilizcesi, iki dilde karar defteri ve İngilizce levhalı bina.
Kullanım: blender -b -P scripts/fotolar_dil.py"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from modeller import box, building, export, label, photo, reset, room  # noqa: E402

import bpy  # noqa: E402

FLAT = (0, 0, 0)


def sign(size_y, *lines):
    for text, mat, z, size in lines:
        label(text, mat, (0, size_y, z), size, (math.pi / 2, .08, 0))


def ledger(name, title, rows, signed):
    reset(); room("wood", "wood")
    box("kapak", "chair_dark", (0, 0, .02), (1.9, 2.2, .05), .02)
    box("kagit", "paper", (0, 0, .05), (1.74, 2.05, .02), 0)
    label(title, "ink", (0, .78, .065), .17, FLAT)
    for i, (text, mat, size) in enumerate(rows):
        y = .42 - i * .36
        label(text, mat, (0, y, .065), size, FLAT)
        box("cizgi", "step", (0, y - .17, .062), (1.5, .012, .004), 0)
    for i, text in enumerate(signed):
        label(text, "uniform", (0, -.62 - i * .17, .065), .12, FLAT)
    photo(name, (.35, -1.6, 2.7), (0, -.02, 0), 46)


def main():
    reset(); room("tile_soft", "step")
    box("kutu", "box", (0, 0, .75), (1.4, 1.2, 1.5), .02)
    box("bant", "tape", (0, 0, .75), (.14, 1.215, 1.515), 0)
    box("etiket", "paper", (0, -.615, .85), (1.15, .015, .5), .005)
    label("Maplewood Court", "ink", (0, -.63, .95), .13); label("Condo Board", "ink", (0, -.63, .75), .15)
    photo("en_kutu", (.9, -3.4, 1.5), (0, 0, .8))

    reset(); room("wall", "tile")
    box("cerceve", "shaft", (0, 1.5, 1.2), (1.8, .1, 2.6), .03)
    for s in (-1, 1):
        box("kapi", "steel", (s * .4, 1.42, 1.15), (.78, .08, 2.3), .02)
    box("levha", "paper", (0, 1.35, 1.35), (1.25, .02, .6), .01, (0, .08, 0))
    sign(1.33, ("OUT OF ORDER", "brick", 1.44, .155), ("waiting for a part", "ink", 1.2, .11))
    photo("en_asansor", (.5, -1.9, 1.5), (0, 1.4, 1.25))

    reset(); room("wood", "wood")
    box("kagit", "paper", (0, 0, .01), (1.5, 2, .01), 0)
    label("COZYTHRONE", "ink", (0, .75, .02), .2, FLAT)
    box("cizgi", "step", (0, .58, .018), (1.25, .015, .004), 0)
    label("Kevin Osborne", "ink", (0, .36, .02), .16, FLAT)
    label("Sultan Pro, turbo mode included", "ink", (0, .08, .02), .09, FLAT)
    label("$8,400", "brick", (0, -.6, .02), .26, FLAT)
    photo("en_fatura", (.35, -1.6, 2.7), (0, -.02, 0), 48)

    ledger("p_defter", "KARAR DEFTERİ", (("Toplanan 120.000", "ink", .17), ("Kasada 84.000", "brick", .17)),
           ("Denetçi", "Hikmet Kural"))
    ledger("en_defter", "BOARD LEDGER", (("Collected $12,000", "ink", .165), ("In the fund $8,400", "brick", .165)),
           ("Treasurer", "Howard Kessler"))

    reset(); building()
    old = next(o for o in bpy.data.objects if o.name.startswith("yazi"))
    bpy.data.objects.remove(old)
    label("OUT OF ORDER", "brick", (-.62, -.09, .66), .075, (math.pi / 2, -.1, 0))
    export("bina_en")


main()
