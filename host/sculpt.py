#!/usr/bin/env python3
"""Sculpts devCharles and saves the character as public/host.glb.

Only needed to change how the host looks. Making videos does not need it.
    python3 -m venv .venv && .venv/bin/pip install numpy scikit-image fast-simplification && .venv/bin/python host/sculpt.py

Sizes are in units where the whole character is about 4.4 tall. +y is up, +z is towards the viewer, +x is the viewer's right.
The head is modelled around the point between the eyes and the ears; the other parts around the joint they hang from.
"""
import sys
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

import numpy as np

from clay import F, box, cone, ellipsoid, length, linear, lock, mesh, mix, save, smax, smin, smooth, sphere, turn, vec

SKIN, SKIN_WARM, SKIN_DEEP = "#d9a07a", "#d27f63", "#a9684a"
CAP, HAIR, TEE = "#efe8da", "#201819", "#1550d8"
PANTS, SHOE, SOLE, RUBBER = "#2a2d38", "#f4f1ea", "#fbfaf6", "#c99a5b"

# --- Head ------------------------------------------------------------------------------------------------------------


def mirror(P):
    """Both sides at once: everything drawn on the viewer's right also appears on the left."""
    return np.concatenate([np.abs(P[..., :1]), P[..., 1:]], -1)


def skull(P):
    M = mirror(P)
    d = ellipsoid(P, (0, 0.10, -0.03), (0.405, 0.465, 0.455))
    d = smin(d, ellipsoid(P, (0, -0.13, 0.045), (0.355, 0.36, 0.355)), 0.12)
    d = smin(d, cone(M, (0.255, -0.2, 0.03), (0.085, -0.455, 0.185), 0.095, 0.085), 0.11)
    d = smin(d, ellipsoid(P, (0, -0.445, 0.195), (0.125, 0.092, 0.125)), 0.09)
    d = smin(d, sphere(M, (0.205, -0.15, 0.235), 0.115), 0.12)
    return d


def face(P):
    M = mirror(P)
    d = skull(P)
    d = smin(d, ellipsoid(P, (0, -0.335, 0.325), (0.15, 0.092, 0.088)), 0.07)  # around the mouth
    d = smin(d, cone(M, (0.055, 0.118, 0.375), (0.27, 0.13, 0.295), 0.032, 0.03), 0.07)  # brow bone
    d = -smin(-d, ellipsoid(M, (0.166, 0.0, 0.475), (0.115, 0.075, 0.1)), 0.06)  # eye sockets
    d = smin(d, cone(P, (0, 0.05, 0.385), (0, -0.15, 0.452), 0.026, 0.05), 0.05)  # nose
    d = smin(d, ellipsoid(P, (0, -0.168, 0.468), (0.066, 0.053, 0.055)), 0.03)
    d = smin(d, ellipsoid(M, (0.058, -0.182, 0.428), (0.04, 0.035, 0.045)), 0.028)
    d = -smin(-d, ellipsoid(M, (0.027, -0.222, 0.462), (0.017, 0.013, 0.02)), 0.014)  # nostrils
    E = turn(M, (0.405, -0.055, -0.03), x=6, y=-28, z=-10)
    ear = ellipsoid(E, (0, 0, 0), (0.04, 0.12, 0.078))
    ear = -smin(-ear, ellipsoid(E, (0.045, 0.012, 0.004), (0.03, 0.08, 0.046)), 0.02)
    return smin(d, ear, 0.03)


def brim_height(z):
    """The cap sits high on the forehead and low at the back, as it does when it is worn backwards."""
    return 0.137 + 0.27 * z


def cap_shell(P, grow=0.0):
    return ellipsoid(P, (0, 0.12, -0.03), (0.492 + grow, 0.548 + grow, 0.54 + grow))


STRAP_LOW, STRAP_HIGH = 0.268, 0.386


def opening(P):
    """The half moon above the strap, through which the hair shows."""
    x, y = P[..., 0], P[..., 1] - STRAP_HIGH
    arch = (np.sqrt((x / 0.3) ** 2 + (np.maximum(y, 0) / 0.158) ** 2) - 1) * 0.158
    return np.where(P[..., 2] > 0, np.maximum(arch, -y), 1).astype(F)


def cap(P):
    x, y, z = P[..., 0], P[..., 1], P[..., 2]
    outside = cap_shell(P)
    ring = np.degrees(np.arctan2(x, z + 0.03))
    for a in (60, 120, 180, -120, -60):  # the seams between the panels
        off = np.abs((ring - a + 180) % 360 - 180) * np.pi / 180 * np.hypot(x, z + 0.03)
        outside = outside + 0.007 * np.exp(-((off / 0.007) ** 2)).astype(F)
    middle = np.abs(cap_shell(P, -0.018)) - 0.018
    d = smax(np.maximum(outside, middle), brim_height(z) - y, 0.012)
    d = smax(d, -opening(P), 0.012)
    edge = np.hypot(cap_shell(P, 0.0), opening(P)) - 0.0155  # the binding sewn around the opening
    d = smin(d, np.where(y > STRAP_HIGH - 0.01, edge, 1), 0.006)
    strap = np.maximum(np.abs(cap_shell(P, 0.006)) - 0.014, np.maximum(STRAP_LOW + 0.004 - y, y - STRAP_HIGH + 0.004))
    d = np.minimum(d, np.maximum(strap, np.maximum(np.abs(x + 0.0) - 0.315, -z)) - 0.004)
    d = np.minimum(d, ellipsoid(P, (0, 0.668, -0.03), (0.036, 0.02, 0.036)))
    B = turn(P, (0, 0.0, -0.5), x=-13)  # the brim, pointing back
    plan = (np.sqrt((B[..., 0] / 0.345) ** 2 + (B[..., 2] / 0.4) ** 2) - 1) * 0.345
    sheet = np.abs(B[..., 1] + 0.75 * B[..., 0] ** 2) * 0.86 - 0.012
    brim = np.maximum(smax(plan, sheet, 0.02), B[..., 2] - 0.02)
    return smin(d, brim, 0.02)


def loose_strap(P):
    """The end of the strap that is left over after the buckle. It hangs from the buckle, so it can bounce."""
    bend = P[..., 0] + 0.0
    Q = np.stack([P[..., 0], P[..., 1], P[..., 2] - 0.12 * np.maximum(-bend - 0.2, 0) ** 2], -1)
    return box(Q, (-0.205, 0, 0), (0.235, 0.0575, 0.0105), 0.008)


BUCKLE = (-0.182, 0.327, 0.478)
TAB = (0.232, 0.327, 0.459)


def buckle(P):
    Q = turn(P, BUCKLE, y=-24)
    flat = length(np.maximum(np.abs(Q[..., :2]) - vec(0.026, 0.058), 0)) - 0.014
    return np.hypot(flat, Q[..., 2] - 0.012) - 0.0092


def tab(P):
    return box(turn(P, TAB, y=30), (0, 0, 0.012), (0.03, 0.064, 0.013), 0.01)


def hair_under_cap(P):
    x, y, z = P[..., 0], P[..., 1], P[..., 2]
    # Combed across from a parting on the left, with the forehead showing just above the strap.
    flow = 5.2 * (x + 0.35) + 9.0 * (y - 0.3) * (1 + 0.8 * x)
    d = ellipsoid(P, (0, 0.115, -0.03), (0.452, 0.505, 0.497)) + 0.0065 * np.sin(flow * 11).astype(F) + 0.004 * np.sin(flow * 23 + 1).astype(F)
    line = 0.335 + 0.1 * np.exp(-(((x + 0.055) / 0.135) ** 2)) + 0.012 * np.sin(x * 60 + y * 20)
    return smax(d, (line - y) * (z > 0.05) + (brim_height(z) - 0.03 - y) * (z <= 0.05), 0.016).astype(F)


def hair_sides(P):
    """Waves that flick out from under the cap, over the tops of the ears."""
    right = [
        ([(0.352, 0.27, 0.275), (0.405, 0.13, 0.27), (0.432, 0.035, 0.262)], 0.036, 0.007),
        ([(0.385, 0.25, 0.215), (0.45, 0.1, 0.205), (0.455, -0.04, 0.225)], 0.052, 0.008),
        ([(0.42, 0.24, 0.13), (0.48, 0.1, 0.12), (0.50, 0.0, 0.13), (0.585, -0.035, 0.155)], 0.062, 0.008),
        ([(0.43, 0.22, 0.04), (0.50, 0.06, 0.02), (0.53, -0.05, 0.03), (0.635, -0.1, 0.06)], 0.068, 0.009),
        ([(0.43, 0.2, -0.07), (0.50, 0.04, -0.09), (0.545, -0.1, -0.08), (0.63, -0.19, -0.05)], 0.07, 0.009),
        ([(0.41, 0.17, -0.17), (0.47, -0.02, -0.2), (0.50, -0.18, -0.19), (0.575, -0.29, -0.15)], 0.074, 0.01),
        ([(0.34, 0.13, -0.29), (0.4, -0.08, -0.32), (0.42, -0.24, -0.31), (0.47, -0.36, -0.28)], 0.08, 0.011),
        ([(0.23, 0.08, -0.39), (0.28, -0.12, -0.42), (0.27, -0.28, -0.41), (0.32, -0.41, -0.38)], 0.082, 0.011),
        ([(0.08, 0.06, -0.44), (0.11, -0.14, -0.47), (0.09, -0.3, -0.45), (0.12, -0.44, -0.41)], 0.084, 0.012),
    ]
    left = [
        ([(-0.352, 0.27, 0.275), (-0.41, 0.14, 0.265), (-0.425, 0.03, 0.268)], 0.037, 0.007),
        ([(-0.385, 0.25, 0.21), (-0.455, 0.1, 0.2), (-0.475, -0.02, 0.215)], 0.053, 0.008),
        ([(-0.42, 0.24, 0.13), (-0.485, 0.09, 0.115), (-0.51, 0.0, 0.125), (-0.62, -0.015, 0.15)], 0.064, 0.008),
        ([(-0.43, 0.22, 0.03), (-0.505, 0.05, 0.015), (-0.54, -0.07, 0.02), (-0.67, -0.085, 0.05)], 0.07, 0.009),
        ([(-0.43, 0.2, -0.08), (-0.50, 0.03, -0.1), (-0.54, -0.12, -0.09), (-0.615, -0.225, -0.06)], 0.072, 0.009),
        ([(-0.40, 0.17, -0.18), (-0.47, -0.03, -0.21), (-0.49, -0.19, -0.2), (-0.56, -0.31, -0.17)], 0.074, 0.01),
        ([(-0.33, 0.13, -0.3), (-0.39, -0.08, -0.33), (-0.41, -0.25, -0.32), (-0.46, -0.36, -0.28)], 0.08, 0.011),
        ([(-0.21, 0.08, -0.4), (-0.25, -0.12, -0.43), (-0.25, -0.28, -0.42), (-0.28, -0.42, -0.38)], 0.082, 0.011),
        ([(-0.06, 0.06, -0.44), (-0.07, -0.14, -0.475), (-0.07, -0.3, -0.455), (-0.05, -0.44, -0.41)], 0.084, 0.012),
    ]
    d = np.full(P.shape[:-1], 9, F)
    for points, thick, thin in right + left:
        d = smin(d, lock(P, points, thick, thin), 0.011)
    under = np.maximum(ellipsoid(P, (0, 0.08, -0.05), (0.43, 0.46, 0.45)), P[..., 2] - 0.08)  # fills the gaps between them
    d = smin(d, np.maximum(under, -0.3 - P[..., 1]), 0.03)
    return d + 0.0028 * np.sin(P[..., 0] * 95 + P[..., 2] * 120 + P[..., 1] * 34).astype(F)


def neck(P):
    return cone(P, (0, -0.86, -0.075), (0, -0.3, -0.04), 0.168, 0.15)


def head_all(P):
    d = np.minimum(face(P), hair_sides(P))
    return np.minimum(d, np.minimum(cap(P), neck(P)))


def paint_face(P, N, c):
    M = np.abs(P[:, 0])
    c = mix(c, linear(SKIN_WARM), 0.42 * np.exp(-(((M - 0.225) / 0.095) ** 2 + ((P[:, 1] + 0.155) / 0.075) ** 2)) * (P[:, 2] > 0.1))
    c = mix(c, linear(SKIN_WARM), 0.38 * np.exp(-((M / 0.075) ** 2 + ((P[:, 1] + 0.175) / 0.05) ** 2)) * (P[:, 2] > 0.36))
    c = mix(c, linear(SKIN_WARM), 0.55 * smooth(M, 0.40, 0.45) * (P[:, 1] < 0.1))
    socket = np.exp(-(((M - 0.166) / 0.12) ** 2 + ((P[:, 1] + 0.012) / 0.085) ** 2)) * (P[:, 2] > 0.2)
    c = mix(c, linear(SKIN_DEEP), 0.3 * socket)
    shave = np.exp(-(((M - 0.09) / 0.085) ** 2 + ((P[:, 1] + 0.262) / 0.03) ** 2)) + 0.75 * np.exp(-((M / 0.1) ** 2 + ((P[:, 1] + 0.475) / 0.055) ** 2))
    return mix(c, linear("#8d5c49"), 0.34 * shave * (P[:, 2] > 0.2))


def paint_cap(P, N, c):
    z, y = P[:, 2], P[:, 1]
    inside = cap_shell(P) < -0.02
    return mix(c, linear("#b9ae9b"), 0.75 * inside + 0.12 * smooth(-y, 0.05, 0.3))


# --- What gets built -------------------------------------------------------------------------------------------------

PARTS = {
    "head": lambda: mesh(face, (-0.52, -0.6, -0.56), (0.52, 0.62, 0.6), 0.0085, 15000, head_all, 0.2, 0.95, paint_face, SKIN),
    "cap": lambda: mesh(cap, (-0.56, -0.24, -0.98), (0.56, 0.74, 0.58), 0.0075, 22000, lambda P: np.minimum(cap(P), np.minimum(hair_sides(P), hair_under_cap(P))), 0.13, 0.8, paint_cap, CAP),
    "strap": lambda: mesh(loose_strap, (-0.5, -0.09, -0.06), (0.06, 0.09, 0.06), 0.004, 1200, None, 0.05, 0.3, None, CAP),
    "buckle": lambda: mesh(buckle, (-0.27, 0.21, 0.4), (-0.1, 0.44, 0.56), 0.0032, 2600, None, 0.03, 0.4, None, "#b9bcc2"),
    "tab": lambda: mesh(tab, (0.16, 0.22, 0.38), (0.3, 0.44, 0.54), 0.004, 900, None, 0.05, 0.3, None, "#1b2740"),
    "hair": lambda: mesh(hair_sides, (-0.75, -0.52, -0.62), (0.72, 0.52, 0.42), 0.0085, 20000, head_all, 0.16, 0.9, None, HAIR),
    "fringe": lambda: mesh(lambda P: np.maximum(hair_under_cap(P), -P[..., 2]), (-0.46, 0.2, -0.02), (0.46, 0.66, 0.54), 0.0065, 7000, lambda P: np.minimum(hair_under_cap(P), np.minimum(cap(P), face(P))), 0.13, 1.1, None, HAIR),
}


def build(name):
    return name, PARTS[name]()


if __name__ == "__main__":
    here = Path(__file__).resolve().parent.parent
    wanted = sys.argv[1:] or list(PARTS)
    with ProcessPoolExecutor(4) as pool:
        made = dict(pool.map(build, wanted))
    for name, (p, n, f, c) in made.items():
        print(f"{name:10} {len(f):6} triangles   {p.min(0).round(2)} to {p.max(0).round(2)}")
    (here / "public").mkdir(exist_ok=True)
    save(here / "public/host.glb", made)
    print("public/host.glb", round((here / "public/host.glb").stat().st_size / 1e6, 2), "MB")
