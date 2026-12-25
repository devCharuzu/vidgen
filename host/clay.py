"""Digital clay: shapes as distance functions that melt into each other, turned into smooth meshes and saved as one GLB file."""
import json
import struct

import fast_simplification
import numpy as np
from skimage.measure import marching_cubes

F = np.float32


def vec(*a):
    return np.array(a, F)


def length(a):
    return np.sqrt(np.einsum("...i,...i->...", a, a))


def sphere(P, c, r):
    return length(P - vec(*c)) - r


def ellipsoid(P, c, r):
    r = vec(*r)
    q = (P - vec(*c)) / r
    k0 = length(q)
    return k0 * (k0 - 1) / np.maximum(length(q / r), 1e-5)


def cone(P, a, b, ra, rb):
    """A stick with a round end at each side, `ra` thick at `a` and `rb` at `b`."""
    a, b = vec(*a), vec(*b)
    pa, ba = P - a, b - a
    h = np.clip(pa @ ba / (ba @ ba), 0, 1)
    return length(pa - h[..., None] * ba) - (ra + (rb - ra) * h)


def box(P, c, half, r):
    q = np.abs(P - vec(*c)) - (vec(*half) - r)
    return length(np.maximum(q, 0)) + np.minimum(q.max(-1), 0) - r


def smin(a, b, k):
    """Joins two shapes, with a soft fillet `k` wide."""
    h = np.clip(0.5 + 0.5 * (b - a) / k, 0, 1)
    return b + (a - b) * h - k * h * (1 - h)


def smax(a, b, k):
    return -smin(-a, -b, k)


def turn(P, c, x=0, y=0, z=0):
    """The point as seen from a frame at `c` that is turned by these degrees."""
    x, y, z = np.radians([x, y, z])
    X = np.array([[1, 0, 0], [0, np.cos(x), -np.sin(x)], [0, np.sin(x), np.cos(x)]])
    Y = np.array([[np.cos(y), 0, np.sin(y)], [0, 1, 0], [-np.sin(y), 0, np.cos(y)]])
    Z = np.array([[np.cos(z), -np.sin(z), 0], [np.sin(z), np.cos(z), 0], [0, 0, 1]])
    return (P - vec(*c)) @ (Y @ X @ Z).astype(F)


def curve(points, n):
    """`n` points along the smooth curve pulled by three or four control points."""
    p, u = np.array(points, F), np.linspace(0, 1, n)[:, None]
    if len(p) == 3:
        return (1 - u) ** 2 * p[0] + 2 * u * (1 - u) * p[1] + u ** 2 * p[2]
    return (1 - u) ** 3 * p[0] + 3 * u * (1 - u) ** 2 * p[1] + 3 * u ** 2 * (1 - u) * p[2] + u ** 3 * p[3]


def lock(P, points, thick, thin, n=9, bulge=0.25):
    """A tuft of hair along a curve: fullest a little way down, and pointed at the tip."""
    c, u = curve(points, n), np.linspace(0, 1, n)
    r = (thick + (thin - thick) * u ** 1.5) * (1 + bulge * np.sin(np.pi * np.clip(u * 1.5, 0, 1)))
    d = np.full(P.shape[:-1], 9, F)
    for i in range(n - 1):
        d = np.minimum(d, cone(P, c[i], c[i + 1], r[i], r[i + 1]))
    return d


def linear(hex_):
    c = np.array([int(hex_[i:i + 2], 16) for i in (1, 3, 5)]) / 255
    return np.where(c <= 0.04045, c / 12.92, ((c + 0.055) / 1.055) ** 2.4)


def mesh(shape, low, high, step, triangles, near=None, reach=0.16, strength=1.0, paint=None, base="#ffffff"):
    """Marching cubes, then fewer triangles, then exact normals and soft shading from the shape itself.

    `near` is everything that can block light from this part, itself included.
    `paint(P, N)` gives a colour for each point; `base` is used where there is none."""
    low, high = np.array(low, F), np.array(high, F)
    n = np.ceil((high - low) / step).astype(int) + 1
    axes = [low[i] + step * np.arange(n[i], dtype=F) for i in range(3)]
    grid = np.empty(n, F)
    for i in range(0, n[0], 24):  # in slices, to stay inside the processor's cache
        P = np.stack(np.meshgrid(axes[0][i:i + 24], axes[1], axes[2], indexing="ij"), -1)
        grid[i:i + 24] = shape(P)
    points, faces, _, _ = marching_cubes(grid, 0)
    points = (points * step + low).astype(F)
    if len(faces) > triangles:
        points, faces = fast_simplification.simplify(points, faces.astype(np.int32), 1 - triangles / len(faces), agg=3)
        points = points.astype(F)
    e = step * 0.75

    def slope(P):
        g = np.stack([shape(P + vec(*(e * np.eye(3)[k]))) - shape(P - vec(*(e * np.eye(3)[k]))) for k in range(3)], -1)
        return g / np.maximum(length(g), 1e-9)[..., None]

    for _ in range(2):  # back onto the true surface
        points = points - slope(points) * shape(points)[..., None]
    normal = slope(points)
    flip = np.einsum("ij,ij->i", np.cross(points[faces[:, 1]] - points[faces[:, 0]], points[faces[:, 2]] - points[faces[:, 0]]), normal[faces].mean(1)) < 0
    faces[flip] = faces[flip][:, ::-1]
    light = np.ones(len(points))
    around = near or shape
    for k, w in ((0.12, 0.3), (0.3, 0.3), (0.6, 0.25), (1.0, 0.2)):
        h = reach * k
        light -= strength * w * np.clip((h - around(points + normal * h)) / h, 0, 1)
    colour = np.tile(linear(base), (len(points), 1))
    if paint is not None:
        colour = paint(points, normal, colour)
    return points, normal, faces, np.concatenate([np.clip(colour, 0, 1), np.clip(light, 0, 1)[:, None]], 1)


def mix(a, b, amount):
    amount = np.clip(amount, 0, 1)[:, None]
    return a * (1 - amount) + b * amount


def smooth(x, a, b):
    t = np.clip((x - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)


def save(path, meshes):
    """Writes a GLB. A colour's fourth number is the baked shade: 1 in the open, 0 deep in a fold."""
    blob, views, accessors, nodes, out = bytearray(), [], [], [], []

    def put(a, target, kind, component, **extra):
        while len(blob) % 4:
            blob.append(0)
        views.append({"buffer": 0, "byteOffset": len(blob), "byteLength": a.nbytes, "target": target})
        blob.extend(a.tobytes())
        accessors.append({"bufferView": len(views) - 1, "componentType": component, "count": len(a) if kind != "SCALAR" else a.size, "type": kind, **extra})
        return len(accessors) - 1

    for name, (p, n, f, c) in meshes.items():
        p, n = p.astype("<f4"), n.astype("<f4")
        attributes = {
            "POSITION": put(p, 34962, "VEC3", 5126, min=p.min(0).tolist(), max=p.max(0).tolist()),
            "NORMAL": put(n, 34962, "VEC3", 5126),
            "COLOR_0": put(np.round(c * 65535).astype("<u2"), 34962, "VEC4", 5123, normalized=True),
        }
        small = len(p) < 65536
        index = put(f.astype("<u2" if small else "<u4").reshape(-1), 34963, "SCALAR", 5123 if small else 5125)
        out.append({"name": name, "primitives": [{"attributes": attributes, "indices": index}]})
        nodes.append({"name": name, "mesh": len(out) - 1})
    while len(blob) % 4:
        blob.append(0)
    doc = json.dumps({"asset": {"version": "2.0", "generator": "vidgen host/sculpt.py"}, "scene": 0, "scenes": [{"nodes": list(range(len(nodes)))}], "nodes": nodes,
                      "meshes": out, "accessors": accessors, "bufferViews": views, "buffers": [{"byteLength": len(blob)}]}, separators=(",", ":")).encode()
    doc += b" " * (-len(doc) % 4)
    with open(path, "wb") as file:
        file.write(struct.pack("<4sII", b"glTF", 2, 12 + 8 + len(doc) + 8 + len(blob)))
        file.write(struct.pack("<I4s", len(doc), b"JSON") + doc + struct.pack("<I4s", len(blob), b"BIN\0") + blob)
