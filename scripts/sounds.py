"""Music and effects of the game; everything is synthesized here, no outside recordings.
Usage: python3 scripts/sounds.py [music|effects]"""
import sys
import os

import numpy as np

import studio as S
from studio import SR, Song, clock, edges, effect, glide, hiss, layer, polish, voice

OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "assets", "sounds")


RATE = 32000
# The app plays the music at .75 under the effects; this keeps that balance.
LEVEL = -21


def bowed(n, length):
    """A quiet held chord under the plucked one."""
    return S.reed(n, length) * np.minimum(1, clock(length) / .25)


def staircase(wide=False, drums=-21):
    """Opening: two officers taking the stairs slowly."""
    s = Song(92, 64)
    roots = [38, 45, 38, 45, 43, 38, 45, 45] * 2
    tune = [(62, 65, 69, 68), (69, 67, 65, 64), (62, 65, 69, 74), (73, 69, 64, 61)]
    for bar, root in enumerate(roots):
        at, chord, last = bar * 4, [root + 24 + n for n in (0, 3 if root == 38 else 4, 7)], bar % 4 == 3
        for beat in (0, 2):
            s.add("bass", S.bass(root, 1.15), at + beat, 1 - .1 * (beat == 2))
            s.add("drums", S.kick(), at + beat, .8)
        for beat in (1, 3):
            s.chord("chords", S.uke, chord, at + beat, .34, 1, .35, .012, .2)
            s.chord("keys", S.keys, chord, at + beat, .3, 1, -.35, 0, .2)
            s.add("drums", S.brush(), at + beat, .75, .1)
            s.add("tops", S.snap(), at + beat, 1, -.15)
        s.chord("pad", bowed, chord, at, 3.9 * s.b, 1, 0, 0, .7)
        for beat in np.arange(0, 4, .5):
            s.add("tops", S.hat(), at + beat, .35 + .2 * (beat % 1 == 0), .3)
        if last:
            for i, v in enumerate((.35, .5, .7)):
                s.add("drums", S.snare(), at + 3.25 + i * .25, v * .7, .1)
        if bar % 4 == 0:
            s.add("tops", S.crash(), at, .5, .4)
        if bar >= 4:
            for i, n in enumerate(tune[bar % 4]):
                beat = at + i + (.08 if i % 2 else 0)
                s.add("lead", S.string(n, .75, .6, 3.6), beat, 1.1 - .1 * (i % 2), -.1)
                s.add("lead", S.pizz(n, .5), beat, .5, -.1)
                if bar >= 8:
                    s.add("double", S.vibes(n, 1.1), beat, 1, .4)
                if bar >= 12:
                    s.add("double", S.marimba(n + 12, .4), beat, .35, .5)
    return s.mix({"drums": (drums, .07, 42, 8000), "tops": (-30, .12, 500, 9000), "bass": (-18.5, .02, 48, 2600), "chords": (-24, .18, 200, 5000),
                  "keys": (-28, .2, 200, 4000), "pad": (-31, .4, 220, 2000), "lead": (-18, .22, 180, 6500), "double": (-25, .32, 300, 6500)},
                 LEVEL, delay={"double": (.75, .15)}, wide=wide)


def sneaking(wide=False):
    """Phone screen: pizzicato on tiptoe."""
    s = Song(104, 64)
    roots = [45, 45, 41, 40, 45, 45, 38, 40, 45, 43, 41, 40, 38, 41, 40, 40]
    tune = [
        [(0, 69), (.5, 72), (1.5, 71), (2, 69), (3, 64)], [(0, 69), (1, 68), (1.5, 69), (3, 72)],
        [(0, 77), (.5, 76), (1.5, 72), (2, 69)], [(0, 71), (1, 68), (2, 64), (2.5, 68), (3, 71)],
    ]
    for bar, root in enumerate(roots):
        at = bar * 4
        for beat, up in ((0, 0), (1.5, 7), (2, 12), (3, 7)):
            n = root + up - 12 * (up > 7)
            s.add("bass", S.bass(n, .55), at + beat, 1.1 if beat == 0 else .9)
            s.add("bass", S.pizz(n, .45), at + beat, .5)
        for beat in (0, 2):
            s.add("drums", S.kick(.2, 52, 80), at + beat, .7)
        for beat in (1, 3):
            s.add("tops", S.snap(), at + beat, 1, -.2)
            s.add("drums", S.brush(), at + beat, .45, .1)
        for beat in np.arange(0, 4, .5):
            s.add("tops", S.shaker(), at + beat, .3 if beat % 1 else .5, .35)
        if bar % 4 == 3:
            s.add("tops", S.snap(), at + 3.5, .9, .2)
            s.add("drums", S.rim(), at + 3.75, .3, .2)
        if bar >= 2:
            for beat, n in tune[bar % 4]:
                s.add("lead", S.pizz(n, .55), at + beat, 1, -.12)
                s.add("lead", S.string(n, .4, .7, 7), at + beat, .4, -.12)
                if bar >= 8:
                    s.add("double", S.marimba(n + 12), at + beat, 1, .4)
                    s.add("double", S.glock(n + 12, .5), at + beat, .2, .4)
    return s.mix({"drums": (-22, .08, 45, 7500), "tops": (-28, .14, 500, 9000), "bass": (-18.5, .04, 50, 2800),
                  "lead": (-18, .24, 200, 6500), "double": (-27, .3, 400, 6500)}, LEVEL, delay={"lead": (.75, .1)}, wide=wide)


def tick(n):
    return hiss(.07, 1800, 5500, 130) + .3 * S.block(n, .07)


def questioning(wide=False):
    """Questioning: sparse bass, a ticking clock, semitone tension."""
    s = Song(76, 48)
    t = np.arange(s.n) / SR
    total = s.n / SR
    # Whole cycles per loop keep the drone seamless.
    whole = lambda f: round(f * total) / total
    slow = 1 + .4 * np.sin(S.TAU * 3 * t / total)
    drone = [sum(v * np.sin(S.TAU * whole(f * k * d) * t) / k ** 1.4 for f, v in ((55, 1), (82.4, .5), (110.5, .3)) for k in range(1, 7)) * slow for d in (.9985, 1.0015)]
    s.bus["drone"] = np.array(drone)
    for bar in range(12):
        at, root = bar * 4, [33, 33, 32, 33, 29, 28][bar % 6]
        s.add("bass", S.bass(root, 2.2, .45), at)
        s.add("bass", S.bone(root, 1.3), at, .25)
        s.add("drums", S.kick(.35, 42, 70), at, 1)
        s.add("drums", S.kick(.3, 40, 50), at + .5, .45)
        for beat in range(4):
            s.add("clock", tick(88 if beat % 2 else 93), at + beat, .65 if beat % 2 else 1, .35 if beat % 2 else -.35, .001)
        if bar % 2:
            for i, n in enumerate([(69, 68, 64), (65, 64, 57), (68, 69, 71)][bar // 2 % 3]):
                s.add("lead", S.string(n, 1.5, .5, 2.4), at + 1.5 + i * .5, 1, -.1)
                s.add("lead", S.vibes(n, 1.8), at + 1.5 + i * .5, .45, .3)
        if bar in (5, 11):
            s.add("drums", S.brush(.5)[::-1].copy(), at + 3.35, .8)
    return s.mix({"drone": (-31, .1, 45, 900), "bass": (-20.5, .08, 48, 2800), "drums": (-25.5, .1, 40, 5000), "clock": (-27, .25, 500, 6500),
                  "lead": (-19, .4, 180, 5500)}, LEVEL, delay={"lead": (1, .22)}, wide=wide)


def notes(inst, *list_):
    """(start, note, length, gain) turned into parts of an effect."""
    return [(at, inst(n, long), g) for at, n, long, g in list_]


def bell(n, length=1.3):
    """A doorbell chime: a struck metal bar with a wooden knock."""
    return S.bars(n, length, (1, 2.0, 2.76, 5.4), (1, .35, .2, .05), (3.4, 5, 9, 20)) + .08 * hiss(length, 600, 3000, 90)


def footstep(weight=1.):
    return layer((0, S.kick(.18, 62, 60), weight), (.004, hiss(.07, 250, 1500, 48), .5), (.05, hiss(.06, 900, 3200, 70), .12))


def rip(length=.17):
    """A finger wiping a message away."""
    t = clock(length)
    return hiss(length, 900, 5200, 6) * np.sin(np.pi * t / length) ** .7


def sounds():
    return {
        "doorbell": polish(layer((0, bell(76), 1), (.45, bell(72), 1), (.45, bell(60), .25)), .8, .22),
        "tap": polish(layer((0, S.block(79, .05), 1), (0, hiss(.03, 800, 3000, 150), .5)), .3),
        "erase": polish(layer((0, rip(), .8), (.05, voice(glide([(0, 620), (.12, 210)], .13), (1, .3)) * edges(np.ones(len(clock(.13))), .01, .08), .4), (.13, S.kick(.13, 85, 90), 1), (.13, S.block(72, .07), .4)), .55),
        "message": polish(layer(*notes(S.marimba, (0, 79, .25, 1), (.09, 84, .35, 1)), *notes(S.glock, (.09, 84, .5, .35))), .45, .15),
        "suspicious": polish(layer(*notes(S.string, (0, 41, .95, 1), (0, 47, .95, .8)), *notes(S.bone, (0, 41, .6, .6), (0, 47, .6, .5)), (0, S.kick(.4, 46, 80), 1.3), (0, S.string(29, .9, .6, 2.4), .6)), .72, .2, 6000),
        "convinced": polish(layer(*notes(S.vibes, (0, 69, .6, .7), (.13, 73, .9, .7)), *notes(S.pizz, (0, 69, .45, 1), (.13, 73, .6, 1))), .52, .2),
        "step": polish(layer(*[(i * .34 + (i % 2) * .03, footstep(1 if i % 2 else .8), 1 if i % 2 else .8) for i in range(6)]), .52, .12),
        "ending_good": polish(layer(
            *notes(S.string, *[(i * .16, n, 1.4, .8) for i, n in enumerate((62, 66, 69, 74))], (.7, 78, 1.6, .7)),
            *notes(S.vibes, *[(i * .16, n, 1.4, .5) for i, n in enumerate((62, 66, 69, 74))], (.7, 78, 1.6, .5)),
            *notes(S.horn, (.7, 62, .9, .3), (.7, 66, .9, .3), (.7, 69, .9, .3)), (.7, S.bass(38, 1.6), .6), (.7, S.bass(50, 1.5), .7),
            (.7, S.kick(), .9), (.7, S.crash(1.4), .22)), .72, .2, 7500),
        "ending_bad": polish(layer(
            *notes(S.string, *[(i * .42, n, .9 + (i == 3) * .9, .9) for i, n in enumerate((57, 56, 55, 50))]),
            *notes(S.plunger, *[(i * .42, n, .38 + (i == 3) * .9, .4) for i, n in enumerate((57, 56, 55, 50))]),
            *notes(S.bass, *[(i * .42, n - 12, .45 + (i == 3) * 1.2, .7) for i, n in enumerate((57, 56, 55, 50))]),
            (1.26, S.kick(.5, 42, 70), 1.2)), .72, .22, 6500),
    }


def main(what):
    os.makedirs(OUT, exist_ok=True)
    if what != "effects":
        # AAC adds silence at the seams, so the loops stay as WAV and only effects are packed.
        for name, tune in (("menu", staircase), ("phone", sneaking), ("interrogation", questioning)):
            S.write(os.path.join(OUT, f"music_{name}.wav"), tune(), RATE)
    if what != "music":
        for name, x in sounds().items():
            effect(OUT, name, x)


if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else "all")
