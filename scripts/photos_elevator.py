"""English versions of the photos with writing on them, the ledger in both languages and the building with the English sign.
Usage: blender -b -P scripts/photos_elevator.py"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from models import box, building, export, label, photo, reset, room  # noqa: E402

import bpy  # noqa: E402

FLAT = (0, 0, 0)


def sign(size_y, *lines):
    for text, mat, z, size in lines:
        label(text, mat, (0, size_y, z), size, (math.pi / 2, .08, 0))


def ledger(name, title, rows, signed):
    reset(); room("wood", "wood")
    box("cover", "chair_dark", (0, 0, .02), (1.9, 2.2, .05), .02)
    box("sheet", "paper", (0, 0, .05), (1.74, 2.05, .02), 0)
    label(title, "ink", (0, .78, .065), .17, FLAT)
    for i, (text, mat, size) in enumerate(rows):
        y = .42 - i * .36
        label(text, mat, (0, y, .065), size, FLAT)
        box("line", "step", (0, y - .17, .062), (1.5, .012, .004), 0)
    for i, text in enumerate(signed):
        label(text, "uniform", (0, -.62 - i * .17, .065), .12, FLAT)
    photo(name, (.35, -1.6, 2.7), (0, -.02, 0), 46)


def main():
    reset(); room("tile_soft", "step")
    box("box", "box", (0, 0, .75), (1.4, 1.2, 1.5), .02)
    box("tape", "tape", (0, 0, .75), (.14, 1.215, 1.515), 0)
    box("tag", "paper", (0, -.615, .85), (1.15, .015, .5), .005)
    label("Maplewood Court", "ink", (0, -.63, .95), .13); label("Condo Board", "ink", (0, -.63, .75), .15)
    photo("elevator_box", (.9, -3.4, 1.5), (0, 0, .8))

    reset(); room("wall", "tile")
    box("frame", "shaft", (0, 1.5, 1.2), (1.8, .1, 2.6), .03)
    for s in (-1, 1):
        box("door", "steel", (s * .4, 1.42, 1.15), (.78, .08, 2.3), .02)
    box("sign", "paper", (0, 1.35, 1.35), (1.25, .02, .6), .01, (0, .08, 0))
    sign(1.33, ("OUT OF ORDER", "brick", 1.44, .155), ("waiting for a part", "ink", 1.2, .11))
    photo("elevator_door", (.5, -1.9, 1.5), (0, 1.4, 1.25))

    reset(); room("wood", "wood")
    box("sheet", "paper", (0, 0, .01), (1.5, 2, .01), 0)
    label("COZYTHRONE", "ink", (0, .75, .02), .2, FLAT)
    box("line", "step", (0, .58, .018), (1.25, .015, .004), 0)
    label("Kevin Osborne", "ink", (0, .36, .02), .16, FLAT)
    label("Sultan Pro, turbo mode included", "ink", (0, .08, .02), .09, FLAT)
    label("$8,400", "brick", (0, -.6, .02), .26, FLAT)
    photo("elevator_invoice", (.35, -1.6, 2.7), (0, -.02, 0), 48)

    ledger("elevator_ledger_tr", "KARAR DEFTERİ", (("Toplanan 120.000", "ink", .17), ("Kasada 84.000", "brick", .17)),
           ("Denetçi", "Hikmet Kural"))
    ledger("elevator_ledger", "BOARD LEDGER", (("Collected $12,000", "ink", .165), ("In the fund $8,400", "brick", .165)),
           ("Treasurer", "Howard Kessler"))

    reset(); building()
    old = next(o for o in bpy.data.objects if o.name.startswith("text"))
    bpy.data.objects.remove(old)
    label("OUT OF ORDER", "brick", (-.62, -.09, .66), .075, (math.pi / 2, -.1, 0))
    export("building")


main()
