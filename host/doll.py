#!/usr/bin/env python3
"""A simple clay doll, only for the clay style sample. Saves public/samples/doll.glb. Needs the same packages as sculpt.py."""
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

import numpy as np

from clay import F, box, cone, ellipsoid, linear, mesh, mix, save, smax, smin, sphere, turn, vec
from sculpt import CAP, HAIR, buckle, cap, hair_sides, hair_under_cap, loose_strap, mirror, paint_cap, tab

SKIN = "#dd9f74"


def head(P):
    M = mirror(P)
    d = ellipsoid(P, (0, 0.08, -0.02), (0.41, 0.455, 0.44))
    d = smin(d, ellipsoid(P, (0, -0.17, 0.07), (0.335, 0.335, 0.33)), 0.16)
    d = smin(d, ellipsoid(P, (0, -0.36, 0.13), (0.17, 0.15, 0.17)), 0.14)
    E = turn(M, (0.405, -0.05, -0.02), y=-25, z=-8)
    ear = -smin(-ellipsoid(E, (0, 0, 0), (0.05, 0.115, 0.085)), sphere(E, (0.055, 0.01, 0.02), 0.05), 0.02)
    d = smin(d, ear, 0.025)
    return smin(d, ellipsoid(P, (0, -0.15, 0.415), (0.075, 0.062, 0.075)), 0.018)  # a ball of clay for the nose


def tee(P):
    """Hangs from the shoulders. (0, 0) is the middle of the neckline; the hem is at y = -1.2."""
    y = P[..., 1]
    w = np.interp(y, [-1.25, -0.8, -0.35, -0.12, 0.03], [0.45, 0.415, 0.43, 0.36, 0.14]).astype(F)
    deep = np.interp(y, [-1.25, -0.8, -0.35, -0.12, 0.03], [0.3, 0.275, 0.27, 0.22, 0.13]).astype(F)
    q = ((np.abs(P[..., 0]) / w) ** 2.5 + (np.abs(P[..., 2]) / deep) ** 2.5) ** (1 / 2.5)
    d = (q - 1) * np.minimum(w, deep) * 0.85
    d = smax(d, np.maximum(-1.2 - y, y - 0.05), 0.07)
    d = smax(d, -cone(P, (0, -0.05, 0.03), (0, 0.4, 0), 0.165, 0.18), 0.03)
    ring = np.hypot(np.hypot(P[..., 0], (P[..., 2] - 0.02) * 1.06) - 0.185, (y + 0.035 + 0.12 * (P[..., 2] - 0.02)) * 1.0) - 0.034
    return smin(d, ring, 0.014)


def shoe(P):
    """The ankle is at (0, 0.26, -0.05), the ground at y = 0, the toe points to +z."""
    d = smin(ellipsoid(P, (0, 0.13, 0.2), (0.135, 0.115, 0.2)), ellipsoid(P, (0, 0.17, -0.03), (0.12, 0.16, 0.17)), 0.09)
    return smax(d, 0.055 - P[..., 1], 0.02)


def sole(P):
    plan = smin(ellipsoid(P * vec(1, 0, 1), (0, 0, 0.19), (0.155, 1, 0.225)), ellipsoid(P * vec(1, 0, 1), (0, 0, -0.04), (0.135, 1, 0.19)), 0.08)
    return smax(plan, np.abs(P[..., 1] - 0.045) - 0.045, 0.03)


def hand(P, fingers):
    """The wrist is at (0, 0, 0) and the fingers point to -y, with the thumb at +x."""
    d = ellipsoid(P, (0, -0.1, 0), (0.105, 0.115, 0.075))
    for a, b, r in fingers:
        d = smin(d, cone(P, a, b, r, r * 0.92), 0.018)
    return smin(d, cone(P, (0, 0.05, 0), (0, -0.04, 0), 0.065, 0.075), 0.04)


OPEN = [((-0.07, -0.16, 0), (-0.125, -0.29, 0), 0.036), ((-0.018, -0.18, 0), (-0.03, -0.33, 0), 0.038), ((0.045, -0.17, 0), (0.07, -0.31, 0), 0.037), ((0.08, -0.08, 0.02), (0.175, -0.15, 0.03), 0.037)]
POINT = [((-0.062, -0.15, 0.03), (-0.05, -0.13, 0.075), 0.045), ((0.0, -0.165, 0.035), (0.0, -0.14, 0.08), 0.045), ((0.055, -0.15, 0), (0.075, -0.36, 0), 0.04), ((0.075, -0.09, 0.04), (0.02, -0.12, 0.095), 0.036)]
FIST = [((-0.062, -0.15, 0.03), (-0.05, -0.13, 0.075), 0.045), ((0.0, -0.165, 0.035), (0.0, -0.14, 0.08), 0.045), ((0.058, -0.15, 0.03), (0.05, -0.13, 0.075), 0.044), ((0.085, -0.08, 0.04), (0.01, -0.11, 0.1), 0.036)]


def paint_head(P, N, c):
    M = np.abs(P[:, 0])
    c = mix(c, linear("#e07a5f"), 0.55 * np.exp(-(((M - 0.235) / 0.075) ** 2 + ((P[:, 1] + 0.165) / 0.06) ** 2)) * (P[:, 2] > 0.1))
    return mix(c, linear("#e07a5f"), 0.35 * np.exp(-((M / 0.07) ** 2 + ((P[:, 1] + 0.15) / 0.06) ** 2)) * (P[:, 2] > 0.4))


everything = lambda P: np.minimum(np.minimum(head(P), hair_sides(P)), cap(P))
PARTS = {
    "head": lambda: mesh(head, (-0.52, -0.58, -0.54), (0.52, 0.6, 0.56), 0.011, 7000, everything, 0.22, 0.9, paint_head, SKIN),
    "cap": lambda: mesh(cap, (-0.56, -0.24, -0.98), (0.56, 0.74, 0.58), 0.0085, 14000, lambda P: np.minimum(cap(P), hair_sides(P)), 0.13, 0.7, paint_cap, CAP),
    "strap": lambda: mesh(loose_strap, (-0.5, -0.09, -0.06), (0.06, 0.09, 0.06), 0.005, 700, None, 0.05, 0.3, None, CAP),
    "buckle": lambda: mesh(buckle, (-0.27, 0.21, 0.4), (-0.1, 0.44, 0.56), 0.004, 1200, None, 0.03, 0.4, None, "#8f97a8"),
    "tab": lambda: mesh(tab, (0.16, 0.22, 0.38), (0.3, 0.44, 0.54), 0.005, 500, None, 0.05, 0.3, None, "#22315c"),
    "hair": lambda: mesh(hair_sides, (-0.75, -0.52, -0.62), (0.72, 0.52, 0.42), 0.01, 12000, everything, 0.16, 0.8, None, "#2d2224"),
    "fringe": lambda: mesh(lambda P: np.maximum(hair_under_cap(P), -P[..., 2]), (-0.46, 0.2, -0.02), (0.46, 0.66, 0.54), 0.008, 4000, None, 0.1, 0.8, None, "#2d2224"),
    "tee": lambda: mesh(tee, (-0.52, -1.3, -0.36), (0.52, 0.12, 0.36), 0.0115, 6000, None, 0.16, 0.7, None, "#2566ea"),
    "shoe": lambda: mesh(shoe, (-0.2, 0, -0.26), (0.2, 0.4, 0.46), 0.0085, 2400, lambda P: np.minimum(shoe(P), sole(P)), 0.1, 0.7, None, "#f6f1e6"),
    "sole": lambda: mesh(sole, (-0.22, -0.03, -0.3), (0.22, 0.13, 0.48), 0.0085, 1600, None, 0.08, 0.5, None, "#e4573d"),
    "open": lambda: mesh(lambda P: hand(P, OPEN), (-0.22, -0.42, -0.14), (0.26, 0.14, 0.16), 0.0075, 2600, None, 0.07, 0.7, None, SKIN),
    "point": lambda: mesh(lambda P: hand(P, POINT), (-0.22, -0.46, -0.14), (0.26, 0.14, 0.18), 0.0075, 2600, None, 0.07, 0.7, None, SKIN),
    "fist": lambda: mesh(lambda P: hand(P, FIST), (-0.22, -0.4, -0.14), (0.26, 0.14, 0.18), 0.0075, 2400, None, 0.07, 0.7, None, SKIN),
}


def build(name):
    return name, PARTS[name]()


if __name__ == "__main__":
    with ProcessPoolExecutor(4) as pool:
        made = dict(pool.map(build, PARTS))
    out = Path(__file__).resolve().parent.parent / "public/samples/doll.glb"
    save(out, made)
    print(sum(len(m[2]) for m in made.values()), "triangles", round(out.stat().st_size / 1e6, 2), "MB")
