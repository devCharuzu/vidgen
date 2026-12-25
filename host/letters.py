#!/usr/bin/env python3
"""Turns a font into the letter file that three.js can extrude: letters.py font.woff out.json. Needs fonttools."""
import json
import sys

from fontTools.pens.recordingPen import DecomposingRecordingPen
from fontTools.ttLib import TTFont

font = TTFont(sys.argv[1])
glyphs, names, out = font.getGlyphSet(), font.getBestCmap(), {}
at = lambda q: f"{round(q[0])} {round(q[1])}"
half = lambda a, b: ((a[0] + b[0]) / 2, (a[1] + b[1]) / 2)
for letter in "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789%!?.,'&+-":
    if ord(letter) not in names:
        continue
    name = names[ord(letter)]
    pen = DecomposingRecordingPen(glyphs)
    glyphs[name].draw(pen)
    o = []
    for kind, p in pen.value:
        if kind == "moveTo":
            o.append("m " + at(p[0]))
        elif kind == "lineTo":
            o.append("l " + at(p[0]))
        elif kind == "curveTo":
            o.append(f"b {at(p[2])} {at(p[0])} {at(p[1])}")
        elif kind == "qCurveTo":
            p = list(p)
            if p[-1] is None:  # a closed curve with no fixed point: start halfway between two of its handles
                start = half(p[-2], p[0])
                o.append("m " + at(start))
                p[-1] = start
            for i in range(len(p) - 1):
                o.append(f"q {at(p[-1] if i == len(p) - 2 else half(p[i], p[i + 1]))} {at(p[i])}")
    out[letter] = {"ha": glyphs[name].width, "o": " ".join(o)}
hhea = font["hhea"]
json.dump({"glyphs": out, "familyName": font["name"].getDebugName(1), "ascender": hhea.ascent, "descender": hhea.descent, "underlinePosition": -100, "underlineThickness": 50,
           "boundingBox": {"xMin": 0, "yMin": hhea.descent, "xMax": 1000, "yMax": hhea.ascent}, "resolution": font["head"].unitsPerEm}, open(sys.argv[2], "w"), separators=(",", ":"))
