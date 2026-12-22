"""Phone photos of the case "Your Mother-in-Law’s Car".
Usage: blender -b -P scripts/photos_car.py"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from models import COLORS, ball, box, group, label, photo, reset, room, tube  # noqa: E402

COLORS.update({
    "car": "#F7F4EA", "glass": "#8FB4BA", "water": "#2F7E94", "grass": "#7FA07A", "asphalt": "#59655F",
    "concrete": "#CFC8B6", "chrome": "#C9D2D0", "rose": "#A8506B", "lipstick": "#C2314A", "gray_hair": "#B9B4AA",
    "red_house": "#9E4A3A", "shirt_blue": "#5B7FA6",
})
FLAT = (0, 0, 0)
UP = (math.pi / 2, 0, 0)
SIDE = (0, math.pi / 2, 0)
SKY = "#B9D3D6"


def swan(at=(0, 0, 0), rot=(0, 0, 0)):
    """Long white sedan; nose to -Y, wheels on z=0."""
    root = group("swan", at)
    p = {"parent": root}
    box("torso", "car", (0, 0, .52), (1.5, 4.2, .5), .12, **p)
    box("cabin", "glass", (0, .35, .98), (1.26, 1.9, .5), .14, **p)
    box("car_roof", "car", (0, .4, 1.24), (1.2, 1.5, .08), .04, **p)
    box("bumper", "chrome", (0, -2.14, .38), (1.5, .1, .14), .04, **p)
    box("grille", "chrome", (0, -2.11, .6), (.7, .06, .2), .02, **p)
    for s in (-1, 1):
        tube("headlight", "light", (s * .56, -2.12, .6), .11, .05, UP, **p)
        box("wiper", "ink", (s * .28, -.72, .92), (.5, .03, .03), .005, (0, s * .25, 0), **p)
        for y in (-1.35, 1.35):
            tube("tire", "ink", (s * .74, y, .3), .3, .2, SIDE, **p)
            tube("rim", "chrome", (s * .85, y, .3), .16, .03, SIDE, **p)
    root.rotation_euler = rot
    return root


def doily(at, radius=.3, parent=None):
    tube("doily", "paper", at, radius, .015, parent=parent)
    for i in range(14):
        a = i * math.tau / 14
        tube("segment", "paper", (at[0] + math.cos(a) * radius, at[1] + math.sin(a) * radius, at[2]), radius * .2, .015, parent=parent)


def house(x, y, wall="plaster", roof="tile"):
    box("house", wall, (x, y, .9), (3.4, 1.6, 1.8), .02)
    for s in (-1, 1):
        box("roof", roof, (x, y + s * .5, 2.15), (3.8, 1.3, .1), .02, (s * -.6, 0, 0))
    box("garage", "car", (x - .75, y - .82, .6), (1.5, .06, 1.15), .02)
    for z in (.35, .65, .95):
        box("panel", "wall", (x - .75, y - .86, z), (1.45, .02, .02), 0)
    box("door", "brick", (x + .65, y - .82, .55), (.5, .06, 1.05), .02)
    box("window", "glass", (x + 1.3, y - .82, .95), (.5, .05, .5), .02)


def driver(at, k=1.0):
    root = group("driver", at)
    p = {"parent": root}
    tube("torso", "shirt_blue", (0, 0, -.32), .24, .5, top=.17, bevel=.04, **p)
    ball("head", "skin", (0, 0, .14), (.17, .16, .2), **p)
    ball("hair", "hair", (0, .05, .22), (.18, .16, .16), **p)
    ball("nose", "skin", (0, -.17, .12), (.02, .03, .03), **p)
    for s in (-1, 1):
        ball("eye", "ink", (s * .06, -.152, .17), (.015, .01, .02), **p)
    box("mouth", "lip", (0, -.155, .05), (.1, .015, .015), .006, **p)
    root.scale = (k, k, k)


def wheel_selfie():
    reset()
    box("back_wall", "glass", (0, 1.5, .4), (4, .05, 2), 0)
    house(-2.6, 5, "plaster", "brick")
    house(2.4, 5, "red_house", "tile")
    box("lawn", "grass", (0, 5, -.6), (16, 8, .05), 0)
    box("chair", "rose", (0, .42, -.2), (.7, .2, 1), .1)
    box("header", "rose", (0, .4, .42), (.36, .16, .26), .07)
    doily((0, .3, .56), .16)
    driver((0, 0, 0), 1.1)
    for s in (-1, 1):
        box("post", "car", (s * .92, .1, .3), (.1, .12, 1.7), .04, (0, s * -.12, 0))
        tube("arm", "shirt_blue", (s * .28, -.26, -.38), .055, .5, (1.1, 0, s * .1))
        ball("hand", "skin", (s * .22, -.5, -.3), (.06, .06, .06))
    box("car_roof", "car", (0, .1, 1.02), (2, .8, .1), .04)
    for i in range(24):
        a = i * math.tau / 24
        ball("steering_wheel", "ink", (math.cos(a) * .3, -.56, -.42 + math.sin(a) * .3), (.045, .035, .045))
    photo("car_wheel", (.25, -2.3, .3), (0, 0, .1), 46, sky=SKY)


def doorbell(name, title):
    reset()
    box("lawn", "grass", (0, 3, -.03), (24, 16, .05), 0)
    box("road", "asphalt", (0, 0, .0), (24, 3, .04), 0)
    box("curb", "concrete", (0, -2, .02), (24, .8, .06), 0)
    box("entry", "asphalt", (-2.6, 2.6, .01), (2, 2.6, .04), 0)
    house(-1.8, 4.8, "plaster", "tile")
    house(3.6, 4.8, "red_house", "wood_dark")
    swan((.6, 0, 0), (0, 0, math.pi / 2))
    driver((.15, -.68, 1.0), .72)
    box("hand", "skin", (-.35, -.9, 1.2), (.09, .05, .14), .03)
    # The stamp has to share the camera's angle or it slides into perspective.
    tilt = math.atan2(1.0, 6.6)
    label(title, "ink", (-.1, -4.4, 2.42), .17, (math.pi / 2 - tilt, 0, 0))
    photo(name, (0, -7, 2.1), (0, 0, .95), 26, sky=SKY)


def pool():
    reset()
    box("lawn", "grass", (0, 8, -.06), (30, 10, .05), 0)
    box("concrete", "concrete", (0, 3.2, 0), (14, 1.4, .1), .02)
    box("concrete_front", "concrete", (0, -3.4, 0), (14, 1, .1), .02)
    box("water", "water", (0, -.2, -.12), (14, 5.6, .05), 0)
    house(-3.6, 8)
    house(2.6, 8, "red_house", "wood_dark")
    for i in range(-14, 15):
        box("fence", "car", (i * .5, 4.4, .5), (.1, .04, 1), .01)
    box("fence_rail", "car", (0, 4.42, .75), (14.6, .04, .08), .01)
    swan((-.2, .8, .25), (.55, 0, -.7))
    doily((1.55, -1.4, -.08), .42)
    for s in (-1, 1):
        tube("stairs", "chrome", (3.3 + s * .22, 2.4, .25), .035, .9)
    box("step", "chrome", (3.3, 2.4, .4), (.44, .05, .05), .01)
    photo("car_pool", (1.4, -6.4, 3), (.1, .4, .25), 36, sky=SKY)


def farewell():
    reset()
    room("wall", "concrete")
    swan((0, .3, 0), (0, 0, 0))
    # Lipstick mark: two lips on the hood.
    for y in (-1.44, -1.36):
        ball("lipstick", "lipstick", (-.25, y, .775), (.09, .03, .012))
    box("box", "box", (.95, -2.5, .2), (.8, .6, .4), .02)
    for i in range(5):
        doily((.95, -2.5, .43 + i * .03), .24)
    for s in (-1, 1):
        box("cover", "tape", (.95 + s * .46, -2.5, .42), (.2, .58, .02), .005, (0, s * .5, 0))
    photo("car_doily", (-1.4, -5.2, 2.6), (.2, -1.4, .5), 42)


def paper_card(name, lines, size=(1.5, 2), color="paper"):
    reset()
    room("wood", "wood")
    box("sheet", color, (0, 0, .01), (*size, .01), 0)
    top = size[1] / 2
    for text, ink, y, scale in lines:
        label(text, ink, (0, top - y, .02), scale, FLAT)
    photo(name, (.35, -1.6, 2.7), (0, -.02, 0), 46)


def receipt(name, words):
    head, unit, engine, sign = words
    paper_card(name, [
        (head, "ink", .25, .13), ("- - - - - - - - - - - -", "step", .42, .08),
        ("214.000" if unit == "km" else "214,000", "brick", .78, .3), (unit, "ink", 1.02, .12),
        (engine, "ink", 1.34, .13), (sign, "uniform", 1.72, .12),
    ])


def chock(name, words):
    paper_card(name, [(text, "uniform", .28 + i * .27, .14) for i, text in enumerate(words)], (1.7, 1.4))


def main():
    wheel_selfie()
    doorbell("car_doorbell_tr", "KAPI ZİLİ  16.12")
    doorbell("car_doorbell", "FRONT DOOR  4:12 PM")
    pool()
    farewell()
    receipt("car_repair_tr", ("SERVİS FİŞİ", "km", "Motor bitik.", "Şerif Usta"))
    receipt("car_repair", ("REPAIR ORDER", "miles", "Engine is shot.", "Gus"))
    chock("car_glovebox_tr", ("El freni tutmuyor.", "Takozsuz bırakma.", "Müzeyyen"))
    chock("car_glovebox", ("Parking brake", "won’t hold. Always", "use the chock.", "Marjorie"))


main()
