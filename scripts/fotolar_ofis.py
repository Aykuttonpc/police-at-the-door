"""Ofis vakasının fotoğrafları; hepsinde yazı olduğu için iki dilde.
Kullanım: blender -b -P scripts/fotolar_ofis.py"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from modeller import COLORS, ball, box, label, photo, reset, room, tube  # noqa: E402

COLORS.update({"purple": "#6B4A9C", "asphalt": "#4A5257", "sky": "#B9D3D6", "sauce": "#B4472C", "partition": "#8FA39C"})

FLAT = (0, 0, 0)
FRONT = (math.pi / 2, 0, 0)

TEXT = {
    "": {
        "sign": ("AYRILMIŞTIR", "YILIN ÇALIŞANI"),
        "ballot": "OY PUSULASI",
        "names": ("Rahmi", "Can Y.", "Fikret S.", "Suna S.", "Halit", "Nermin", "Orhan", "Vildan", "Rıza", "Macit", "Şadan", "Ferit"),
        "vote": "Tarık",
        "mug": ("YILIN", "ÇALIŞANI", "TARIK"),
        "plate": "Can Yazıcı",
        "lid": ("ŞÜKRAN’IN.", "DOKUNMA!"),
        "cake": ("TEBRİKLER", "8. KAT"),
    },
    "_en": {
        "sign": ("RESERVED", "EMPLOYEE OF THE YEAR"),
        "ballot": "BALLOT",
        "names": ("Earl", "Paige T.", "Fern P.", "Walter C.", "Stan", "Doris", "Hank", "Lorraine", "Gus", "Marge", "Vern", "Peggy"),
        "vote": "Todd",
        "mug": ("EMPLOYEE", "OF THE YEAR", "TODD"),
        "plate": "Paige Toner",
        "lid": ("CHERYL’S.", "DO NOT TOUCH!"),
        "cake": ("CONGRATS", "8TH FLOOR"),
    },
}


def fit(text, width, largest):
    """Harf başına yaklaşık genişlik; uzun İngilizce yazı levhadan taşmasın."""
    return min(largest, width / (len(text) * .66))


def parking(name, words):
    reset(); room("sky", "asphalt")
    box("cim", "tile_soft", (0, 1.45, .06), (7, .3, .14), .02)
    box("kaldirim", "step", (0, 1.2, .05), (7, .25, .14), .02)
    for s in (-1, 1):
        box("cizgi", "paper", (s * 1.25, -.4, .006), (.09, 3, .01), 0)
    tube("direk", "steel", (.62, .95, .85), .035, 1.7)
    box("tabela", "paper", (.62, .9, 1.6), (1.3, .03, .62), .02)
    label(words["sign"][0], "brick", (.62, .875, 1.72), fit(words["sign"][0], 1.15, .2), FRONT)
    label(words["sign"][1], "ink", (.62, .875, 1.49), fit(words["sign"][1], 1.15, .13), FRONT)
    # Folding lawn chair: webbing on an aluminum frame.
    for s in (-1, 1):
        x = -.45 + s * .31
        tube("ayak", "steel", (x, -.02, .22), .018, .62, (.75, 0, 0))
        tube("ayak", "steel", (x, -.02, .22), .018, .62, (-.75, 0, 0))
        tube("arka", "steel", (x, .32, .78), .018, .78, (-.25, 0, 0))
        box("kolluk", "wood", (x, .02, .66), (.06, .5, .03), .01)
    for i in range(5):
        x = -.45 + (i - 2) * .12
        mat = "brick" if i % 2 == 0 else "paper"
        box("serit", mat, (x, 0, .43), (.1, .5, .015), 0)
        box("serit", mat, (x, .31, .8), (.1, .015, .62), 0, (-.25, 0, 0))
    photo(name, (-.3, -3.5, 1.5), (.1, .5, .95), 42, "#B9D3D6")


def ballots(name, words):
    reset(); room("wood", "wood")
    for i, who in enumerate(words["names"]):
        x, y = (i % 4 - 1.5) * .47, .62 - (i // 4) * .56
        box("pusula", "paper", (x, y, .01), (.41, .48, .01), 0)
        label(words["ballot"], "ink", (x, y + .17, .018), fit(words["ballot"], .34, .055), FLAT)
        box("cizgi", "step", (x, y + .11, .017), (.34, .008, .003), 0)
        label(who, "ink", (x, y + .03, .018), .065, FLAT)
        label(words["vote"], "purple", (x, y - .12, .018), .11, FLAT)
    tube("kalem", "purple", (.2, -.86, .04), .03, .8, (0, math.pi / 2, .12))
    tube("uc", "ink", (-.225, -.911, .04), .008, .06, (0, math.pi / 2, .12), top=.03)
    photo(name, (.25, -1.5, 2.75), (0, -.08, 0), 42)


def mug(name, words):
    reset(); room("wall", "wood")
    tube("kupa", "mustard", (0, 0, .55), .48, 1.1, bevel=.03)
    tube("kahve", "wood_dark", (0, 0, 1.1), .43, .02)
    for i in range(9):
        a = -math.pi / 2 + i / 8 * math.pi
        ball("kulp", "mustard", (.46 + math.cos(a) * .26, 0, .55 + math.sin(a) * .3), (.075, .075, .085))
    # Flat label in front of the curve keeps the letters legible.
    box("etiket", "paper", (0, -.49, .56), (.68, .03, .62), .02)
    for text, z, big, mat in zip(words["mug"], (.75, .6, .4), (.13, .13, .2), ("ink", "ink", "brick")):
        label(text, mat, (0, -.512, z), fit(text, .6, big), FRONT)
    # An ordinary paper cup gives the scale.
    tube("bardak", "paper", (-.85, -.1, .17), .09, .34, top=.12)
    photo(name, (.55, -2.7, 1.25), (-.12, 0, .55), 45)


def cubicle(name, words):
    reset(); room("wall", "tile")
    box("bolme", "partition", (0, 1, .85), (2.7, .08, 1.7), .02)
    for s in (-1, 1):
        box("bolme", "partition", (s * 1.35, .3, .85), (.08, 1.45, 1.7), .02)
    box("masa", "wood", (0, .45, .68), (2.5, .95, .07), .01)
    box("govde", "shirt", (0, .5, .92), (.86, .62, .4), .04)
    box("ust", "steel", (0, .52, 1.15), (.8, .56, .07), .02)
    box("yarik", "ink", (0, .185, .86), (.58, .02, .05), 0)
    box("ekran", "ink", (.27, .185, 1.02), (.2, .02, .1), .005)
    ball("isik", "brick", (-.3, .185, 1.03), (.025, .015, .025))
    box("kagit", "paper", (0, .74, 1.32), (.5, .02, .34), 0, (-.25, 0, 0))
    box("isimlik", "ink", (0, .04, .79), (.8, .06, .16), .01)
    label(words["plate"], "paper", (0, .005, .79), fit(words["plate"], .72, .13), FRONT)
    box("sandalye", "chair_dark", (.75, -.45, .42), (.5, .48, .09), .04)
    box("sirtlik", "chair_dark", (.75, -.72, .78), (.46, .07, .5), .04)
    tube("ayak", "steel", (.75, -.45, .2), .03, .4)
    photo(name, (-.55, -2.6, 1.6), (0, .4, .88), 42)


def lasagna(name, words):
    reset(); room("partition", "wood")
    box("kap", "shirt", (-.3, .1, .03), (1.2, .85, .05), .02)
    for s in (-1, 1):
        box("kenar", "shirt", (-.3 + s * .59, .1, .14), (.04, .85, .24), .015)
        box("kenar", "shirt", (-.3, .1 + s * .41, .14), (1.2, .04, .24), .015)
    for x, y, r in ((-.65, .25, .1), (-.2, .0, .13), (.05, .3, .07), (-.5, -.12, .06)):
        ball("sos", "sauce", (x, y, .058), (r, r * .7, .012))
    box("catal", "steel", (-.2, .06, .1), (.6, .035, .02), .008, (0, -.08, .5))
    box("kapak", "tile_soft", (.35, -.62, .05), (1.25, .8, .05), .03, (0, 0, .12))
    box("bant", "paper", (.35, -.62, .08), (1.08, .46, .012), 0, (0, 0, .12))
    for text, dy, mat in zip(words["lid"], (.1, -.1), ("ink", "brick")):
        label(text, mat, (.35 - math.sin(.12) * dy, -.62 + math.cos(.12) * dy, .092), fit(text, .98, .17), (0, 0, .12))
    photo(name, (.2, -2, 2.3), (.05, -.22, 0), 46, light=180)


def cake(name, words):
    reset(); room("wall", "wood")
    box("altlik", "steel", (0, 0, .02), (1.9, 1.35, .03), .02)
    box("pasta", "paper", (0, 0, .2), (1.7, 1.15, .34), .05)
    for y in (-.55, .55):
        for i in range(12):
            ball("krema", "brick", (-.78 + i * .142, y, .38), (.055, .055, .045))
    for x in (-.8, .8):
        for i in range(1, 7):
            ball("krema", "brick", (x, -.55 + i * .157, .38), (.055, .055, .045))
    for text, y in zip(words["cake"], (.17, -.17)):
        label(text, "tile", (0, y, .378), fit(text, 1.35, .25), FLAT)
    # Uncut: the knife waits next to it.
    box("bicak", "steel", (1.18, -.1, .03), (.09, .62, .015), .005, (0, 0, .15))
    box("sap", "ink", (1.25, -.55, .04), (.09, .32, .04), .015, (0, 0, .15))
    photo(name, (.3, -2.1, 2.3), (.08, -.05, .15), 44)


def main():
    for suffix, words in TEXT.items():
        parking("ofis_otopark" + suffix, words)
        ballots("ofis_pusula" + suffix, words)
        mug("ofis_kupa" + suffix, words)
        cubicle("ofis_yazici" + suffix, words)
        lasagna("ofis_lazanya" + suffix, words)
        cake("ofis_pasta" + suffix, words)


main()
