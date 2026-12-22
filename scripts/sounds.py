"""Music and effects of the game; everything is synthesized here, no outside recordings.
Usage: python3 scripts/sounds.py"""
import os
import subprocess
import wave

import numpy as np

RATE = 32000
OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "assets", "sounds")
rng = np.random.default_rng(7)


def note(n):
    """Frequency of a MIDI note."""
    return 440 * 2 ** ((n - 69) / 12)


def pluck(freq, length, bright=0.5):
    """Karplus-Strong plucked string."""
    size = int(RATE / freq)
    ring = rng.uniform(-1, 1, size)
    ring = bright * ring + (1 - bright) * np.convolve(ring, np.ones(5) / 5, "same")
    out = np.empty(int(length * RATE))
    for start in range(0, len(out), size):
        chunk = ring[: len(out) - start]
        out[start:start + size] = chunk
        ring = 0.994 * 0.5 * (ring + np.roll(ring, 1))
    return out * fade(len(out), 0.002, 0.05)


def fade(n, attack, release):
    env = np.ones(n)
    a, r = max(1, int(attack * RATE)), max(1, int(release * RATE))
    env[:a] = np.linspace(0, 1, a)
    env[-r:] *= np.linspace(1, 0, r)
    return env


def tone(freq, length, decay=6.0, shape=(1, 0.3, 0.1)):
    t = np.arange(int(length * RATE)) / RATE
    wavef = sum(v * np.sin(2 * np.pi * freq * (i + 1) * t) for i, v in enumerate(shape))
    return wavef * np.exp(-decay * t) * fade(len(t), 0.004, 0.02)


def noise(length, decay, smooth=1):
    n = rng.uniform(-1, 1, int(length * RATE))
    if smooth > 1:
        n = np.convolve(n, np.ones(smooth) / smooth, "same") * smooth ** 0.5
    return n * np.exp(-decay * np.arange(len(n)) / RATE) * fade(len(n), 0.001, 0.02)


def thud(freq=70, length=0.3):
    t = np.arange(int(length * RATE)) / RATE
    return np.sin(2 * np.pi * (freq * t + 8 * (1 - np.exp(-18 * t)))) * np.exp(-14 * t) * fade(len(t), 0.002, 0.02)


def put(track, sound, at, gain=1.0):
    """Tails wrap to the start, so the loop has no seam."""
    i = (int(at * RATE) + np.arange(len(sound))) % len(track)
    np.add.at(track, i, sound * gain)


def join(*parts):
    """One effect from (start, sound, gain) triples."""
    track = np.zeros(int(max(a + len(s) / RATE for a, s, _ in parts) * RATE) + 1)
    for at, s, gain in parts:
        i = int(at * RATE)
        track[i:i + len(s)] += s * gain
    return track


def save(name, track, peak):
    track = track / np.max(np.abs(track)) * peak
    path = os.path.join(OUT, name + ".wav")
    with wave.open(path, "wb") as f:
        f.setnchannels(1)
        f.setsampwidth(2)
        f.setframerate(RATE)
        f.writeframes((track * 32767).astype("<i2").tobytes())


def loop(bpm, bars, beats=4):
    beat = 60 / bpm
    return np.zeros(int(round(bars * beats * beat * RATE))), beat


def sneaking():
    """Phone screen: pizzicato on tiptoe."""
    track, b = loop(104, 16)
    roots = [45, 45, 41, 40, 45, 45, 38, 40, 45, 43, 41, 40, 38, 41, 40, 40]
    tune = [
        [(0, 69), (.5, 72), (1.5, 71), (2, 69), (3, 64)], [(0, 69), (1, 68), (1.5, 69), (3, 72)],
        [(0, 77), (.5, 76), (1.5, 72), (2, 69)], [(0, 71), (1, 68), (2, 64), (2.5, 68), (3, 71)],
    ]
    for bar, root in enumerate(roots):
        at = bar * 4 * b
        for beat, up in ((0, 0), (1.5, 7), (2, 12), (3, 7)):
            put(track, pluck(note(root + up - 12 * (up > 7)), .5, .25), at + beat * b, .8)
        for beat in (1, 3):
            put(track, noise(.05, 90), at + beat * b, .16)
        if bar % 4 == 3:
            put(track, noise(.04, 110), at + 3.5 * b, .14)
        if bar >= 2:
            for beat, n in tune[bar % 4]:
                put(track, pluck(note(n), .45, .5), at + beat * b, .5)
                if bar >= 8:
                    put(track, tone(note(n + 12), .3, 12, (1, .1)), at + beat * b, .1)
    return track


def questioning():
    """Questioning: sparse bass, a ticking clock, semitone tension."""
    track, b = loop(76, 12)
    t = np.arange(len(track)) / RATE
    # Whole cycles per loop keep the drone seamless.
    total = len(track) / RATE
    for f, v in ((55, .10), (82.4, .05), (110.5, .03)):
        f = round(f * total) / total
        track += v * np.sin(2 * np.pi * f * t) * (1 + .4 * np.sin(2 * np.pi * 3 * t / total))
    for bar in range(12):
        at = bar * 4 * b
        put(track, pluck(note([33, 33, 32, 33, 29, 28][bar % 6]), 1.4, .2), at, .9)
        for beat in range(4):
            put(track, noise(.025, 160), at + beat * b, .16 if beat % 2 else .24)
        if bar % 2:
            for i, n in enumerate([(69, 68, 64), (65, 64, 57), (68, 69, 71)][bar // 2 % 3]):
                put(track, pluck(note(n), .9, .4), at + (1.5 + i * .5) * b, .34)
    return track


def staircase():
    """Opening: two officers taking the stairs slowly."""
    track, b = loop(92, 16)
    roots = [38, 45, 38, 45, 43, 38, 45, 45] * 2
    tune = [(62, 65, 69, 68), (69, 67, 65, 64), (62, 65, 69, 74), (73, 69, 64, 61)]
    for bar, root in enumerate(roots):
        at = bar * 4 * b
        for beat in (0, 2):
            put(track, pluck(note(root), .6, .22), at + beat * b, .9)
        for beat in (1, 3):
            for n in (0, 3 if root == 38 else 4, 7):
                put(track, pluck(note(root + 24 + n), .22, .4), at + beat * b, .22)
        if bar >= 4:
            for i, n in enumerate(tune[bar % 4]):
                put(track, pluck(note(n), .55, .55), at + i * b + (.08 * b if i % 2 else 0), .5)
    return track


def main():
    os.makedirs(OUT, exist_ok=True)
    save("music_menu", staircase(), .6)
    save("music_phone", sneaking(), .55)
    save("music_interrogation", questioning(), .6)

    ding = lambda f, k=1: tone(f, 1.1, 4, (1, .5, .25, .12)) * k
    save("doorbell", join((0, ding(note(76)), 1), (.45, ding(note(72)), 1)), .8)
    save("tap", tone(620, .05, 70, (1, .2)), .3)
    save("erase", join((0, noise(.16, 20, 3), .8), (.05, noise(.12, 26, 6), .8), (.12, thud(120, .12), .5)), .55)
    save("message", join((0, tone(note(79), .16, 14), 1), (.1, tone(note(84), .3, 10), 1)), .45)
    save("suspicious", join((0, pluck(note(41), .8, .5), 1), (0, pluck(note(47), .8, .5), .8), (0, thud(60, .4), .9)), .7)
    save("convinced", join((0, pluck(note(69), .4, .5), 1), (.13, pluck(note(73), .6, .5), 1)), .5)
    step = join((0, thud(85, .18), 1), (0, noise(.06, 60, 4), .4))
    save("step", join(*[(i * .34 + (i % 2) * .03, step, 1 if i % 2 else .8) for i in range(6)]), .5)
    good = [62, 66, 69, 74]
    save("ending_good", join(*[(i * .16, pluck(note(n), 1.2, .55), 1) for i, n in enumerate(good)],
                         (.7, pluck(note(50), 1.6, .3), .9), (.7, pluck(note(78), 1.4, .5), .7)), .7)
    bad = [57, 56, 55, 50]
    save("ending_bad", join(*[(i * .42, pluck(note(n), .9 + (i == 3) * .9, .4), 1) for i, n in enumerate(bad)],
                          (1.26, thud(50, .6), 1)), .7)
    # AAC adds silence at the seams, so the loops stay as WAV and only effects are packed.
    for name in os.listdir(OUT):
        if name.endswith(".wav") and not name.startswith("music_"):
            src = os.path.join(OUT, name)
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", src, "-b:a", "96k", src[:-4] + ".m4a"], check=True)
            os.remove(src)


if __name__ == "__main__":
    main()
