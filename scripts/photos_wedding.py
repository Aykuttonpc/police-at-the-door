"""Photos of the wedding case; where the writing or the object differs, the Turkish one ends in _tr.
Usage: blender -b -P scripts/photos_wedding.py"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from models import COLORS, ball, box, group, label, photo, reset, room, tube  # noqa: E402

COLORS.update({
    "swan": "#FBF7EC", "swan_shade": "#DDD3BD", "beak": "#E3A72F", "tux": "#20242B", "gold": "#E0AE3C",
    "gold_dark": "#B98B2A", "choco": "#5A3422", "satin": "#A8506B", "satin_dark": "#7F3B51", "pink": "#F3DDE0",
    "asphalt": "#59655F", "cloth": "#EFE8D8", "card": "#F7F1E4",
})

FLAT = (0, 0, 0)
UP = math.pi / 2


def swan(parent):
    """Beak to -Y, sits on z=0."""
    p = {"parent": parent}
    ball("torso", "swan", (0, 0, .36), (.55, .85, .36), **p)
    box("bench", "chair", (0, .08, .66), (.7, .62, .12), .05, **p)
    box("backrest", "chair", (0, .4, .86), (.7, .12, .42), .05, (-.2, 0, 0), **p)
    for s in (-1, 1):
        ball("leaf", "swan_shade", (s * .5, .12, .5), (.12, .56, .26), **p)
    for i in range(15):
        a = i / 14
        ball("neck", "swan", (0, -.66 - math.sin(a * math.pi * 1.6) * .16, .5 + a * 1.05), (.12 - a * .03,) * 3, **p)
    ball("head", "swan", (0, -.6, 1.6), (.14, .19, .14), **p)
    tube("beak", "beak", (0, -.86, 1.57), .07, .22, (UP, 0, 0), .015, **p)
    for s in (-1, 1):
        ball("eye", "ink", (s * .11, -.69, 1.64), (.025, .025, .03), **p)
    ball("tail", "swan", (0, .84, .56), (.2, .2, .24), **p)


def groom():
    tube("torso", "tux", (0, .12, .98), .25, .56, top=.19, bevel=.05)
    box("shirt", "paper", (0, -.09, 1.06), (.13, .06, .36), .02)
    for s in (-1, 1):
        box("bow_tie", "brick", (s * .05, -.13, 1.2), (.08, .03, .07), .015)
        tube("arm", "tux", (s * .27, -.13, 1.0), .065, .5, (.95, 0, s * .25))
        ball("hand", "skin", (s * .2, -.36, .87), (.07, .07, .07))
        box("eye", "ink", (s * .065, -.085, 1.5), (.05, .012, .014), .003)
    ball("head", "skin", (0, .1, 1.47), (.18, .18, .21))
    ball("hair", "hair", (0, .15, 1.56), (.19, .17, .16))
    box("mouth", "lip", (0, -.08, 1.38), (.1, .02, .02), .008)


def tag(lines):
    box("tag", "paper", (.02, -1.0, 1.02), (.92, .02, .56), .01)
    for i, text in enumerate(lines):
        label(text, "ink" if i else "brick", (.02, -1.015, 1.17 - i * .15), .105)


def dock(name, lines):
    reset(); room("wall", "asphalt")
    box("shutter", "steel", (0, 1.5, 1.2), (2.6, .08, 2.4), .02)
    for i in range(7):
        box("segment", "asphalt", (0, 1.45, .25 + i * .33), (2.6, .02, .02), 0)
    box("pallet", "wood", (0, 0, .06), (1.5, 2, .12), .02)
    swan(group("swan", (0, 0, .12)))
    tag(lines)
    photo(name, (1.5, -3.9, 1.7), (0, 0, .95), 44)


def coin(x, y, z, mat="gold", size=.15, tilt=(0, 0, 0)):
    tube("gold", mat, (x, y, z), size, .035, tilt, bevel=.008)
    if mat == "gold":
        tube("relief", "gold_dark", (x, y, z + .02), size * .72, .008, tilt)


def peeled(x, y, z):
    """Half-peeled gold coin: chocolate on top, foil curled at the side."""
    coin(x, y, z, "choco", .22)
    for i in range(5):
        a = math.pi * (.15 + i * .18)
        box("foil", "gold", (x + math.cos(a) * .23, y + math.sin(a) * .23, z + .03), (.15, .11, .012), .004, (.6, 0, a - UP))


def bag():
    reset(); room("cloth", "cloth")
    ball("bag", "satin", (-.12, .5, .16), (.72, .5, .17))
    ball("mouth", "satin_dark", (-.08, .14, .17), (.46, .16, .11))
    tube("ribbon", "gold", (-.08, .02, .1), .03, .95, (0, UP, .1))
    for x, y in ((-.5, -.2), (-.2, -.34), (-.62, -.52), (-.3, -.68), (.02, -.12), (-.02, -.6)):
        coin(x, y, .03)
    peeled(.46, -.42, .03)
    photo("wedding_chocolate_tr", (.3, -1.7, 2.5), (0, -.08, .05), 44)


def card():
    reset(); room("cloth", "cloth")
    box("card_left", "card", (-.42, .2, .02), (.8, 1.1, .02), .005, (0, 0, .06))
    box("card_right", "card", (.4, .22, .05), (.8, 1.1, .02), .005, (0, -.12, .03))
    label("Congratulations", "satin", (-.42, .46, .035), .1, (0, 0, .06))
    label("Owen & Dana", "ink", (-.42, .2, .035), .1, (0, 0, .06))
    box("envelope", "pink", (-.55, -.72, .015), (.85, .55, .02), .005, (0, 0, -.2))
    for x, y in ((.2, .45), (.5, .5), (.34, .14), (.64, .16), (.1, -.38), (-.1, -.6)):
        coin(x, y, .11 if y > 0 else .04)
    peeled(.56, -.5, .04)
    photo("wedding_chocolate", (.3, -1.7, 2.5), (0, -.08, .05), 44)


def notebook(name, title, rows, last):
    reset(); room("cloth", "cloth")
    box("cover", "satin_dark", (0, 0, .02), (1.8, 2.1, .05), .02)
    box("sheet", "paper", (0, 0, .05), (1.64, 1.95, .02), 0)
    label(title, "satin", (0, .74, .065), .15, FLAT)
    for i, text in enumerate(rows):
        y = .38 - i * .34
        label(text, "ink", (0, y, .065), .17, FLAT)
        box("line", "step", (0, y - .15, .062), (1.4, .012, .004), 0)
    label(last, "brick", (0, -.52, .065), .115, FLAT)
    tube("pen", "tux", (.98, -.2, .06), .035, 1.1, (UP, 0, .15))
    photo(name, (.35, -1.6, 2.7), (0, -.02, 0), 46)


# The side the car went through; it has to face the camera so the missing piece shows.
BITE = -.95


def bite(tier):
    at = (math.cos(BITE) * .56, .1 + math.sin(BITE) * .56, .84)
    knife = box("knife", "swan", at, (.52, .56, .4), 0, (0, 0, BITE))
    knife.hide_render = True
    cut = tier.modifiers.new("slice", "BOOLEAN")
    cut.operation, cut.object = "DIFFERENCE", knife


def cake():
    reset(); room("tile_soft", "wood_dark")
    box("table", "cloth", (0, .1, .35), (2.6, 1.3, .7), .03)
    for i in range(4):
        r = .56 - i * .12
        tier = tube("tier", "pink" if i % 2 else "swan", (0, .1, .84 + i * .28), r, .28, bevel=.02)
        if i == 0:
            bite(tier)
        for j in range(12):
            a = j / 12 * 2 * math.pi
            if i == 0 and math.cos(a - BITE) > .8:
                continue
            ball("icing", "swan", (math.cos(a) * r, .1 + math.sin(a) * r, .72 + i * .28), (.045, .045, .045))
    for s in (-1, 1):
        tube("figure", "tux" if s < 0 else "swan", (s * .07, .1, 1.92), .05, .18, top=.03)
        ball("figure_head", "skin", (s * .07, .1, 2.06), (.045, .045, .05))
    box("plate", "paper", (.95, -.25, .72), (.36, .36, .02), .01)
    ball("crumb", "pink", (.93, -.27, .75), (.06, .05, .03))
    ball("crumb", "swan", (1.02, -.2, .745), (.03, .03, .02))
    photo("wedding_cake", (1.0, -3.3, 1.9), (.1, 0, 1.15), 46)


def invoice(name, shop, person, item, price):
    reset(); room("wood", "wood")
    box("sheet", "paper", (0, 0, .01), (1.5, 2, .01), 0)
    label(shop, "ink", (0, .75, .02), .16, FLAT)
    box("line", "step", (0, .58, .018), (1.25, .015, .004), 0)
    label(person, "ink", (0, .36, .02), .16, FLAT)
    label(item, "ink", (0, .08, .02), .1, FLAT)
    ball("torso", "swan_shade", (0, -.26, .02), (.2, .1, .012))
    for i in range(7):
        ball("neck", "swan_shade", (.17 + math.sin(i * .75) * .035, -.22 + i * .035, .02), (.025, .025, .012))
    label(price, "brick", (0, -.66, .02), .25, FLAT)
    photo(name, (.35, -1.6, 2.7), (0, -.02, 0), 48)


def main():
    reset(); room("satin_dark", "wood_dark")
    swan(group("swan")); groom()
    photo("wedding_swan", (1.5, -3.1, 1.75), (0, -.1, .98), 42, "#4A3348", 170)

    dock("wedding_delivery_tr", ("Teslim:", "Gelin ve Damat"))
    dock("wedding_delivery", ("Deliver to:", "Bride and Groom"))
    bag()
    card()
    notebook("wedding_notebook_tr", "TAKI DEFTERİ", ("20 misafir", "20 çeyrek"), "20.55, torbayı Ferdi aldı")
    notebook("wedding_notebook", "WHO GAVE WHAT", ("20 guests", "20 cards"), "8:55, Freddy took the bag")
    cake()
    invoice("wedding_invoice_tr", "KUĞU DÜNYASI", "Onur Aydın", "Beyaz Kuğu, iki kişilik", "80.000 TL")
    invoice("wedding_invoice", "SWAN EMPORIUM", "Owen Adler", "White Swan, seats two", "$4,000")


main()
