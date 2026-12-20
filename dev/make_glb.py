#!/usr/bin/env python3
"""Build lean textured GLB models for the 3D renderer. Original geometry, repo textures."""
import json, math, os, struct, zlib

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "art", "models")
os.makedirs(OUT, exist_ok=True)

def png_rgba(w, h, px):
    def chunk(tag, data):
        return struct.pack(">I", len(data)) + tag + data + struct.pack(">I", zlib.crc32(tag + data) & 0xFFFFFFFF)
    raw = b"".join(b"\x00" + px[y * w * 4:(y + 1) * w * 4] for y in range(h))
    return b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", struct.pack(">IIBBBBB", w, h, 8, 6, 0, 0, 0)) + chunk(b"IDAT", zlib.compress(raw, 9)) + chunk(b"IEND", b"")

def leaf_png(path, kind):
    w = h = 128
    px = bytearray(w * h * 4)
    for y in range(h):
        for x in range(w):
            u, v = x / (w - 1), y / (h - 1)
            cx, cy = u - 0.5, v - 0.55
            if kind == "pine":
                d = abs(cx) * 1.35 + abs(cy) * 0.55
                a = 255 if d < 0.46 and 0.04 < v < 0.96 else 0
                shade = 0.7 + 0.3 * (1 - abs(cx))
                col = (int(34 * shade), int(92 * shade), int(36 * shade), a)
            else:
                n = math.sin(u * 18) * math.cos(v * 14)
                r = math.hypot(cx * 1.05, cy * 0.95)
                a = 255 if r < 0.48 + n * 0.05 else 0
                shade = 0.72 + 0.28 * (1 - v)
                col = (int(52 * shade), int(128 * shade), int(42 * shade), a)
            i = (y * w + x) * 4
            px[i:i + 4] = bytes(col)
    open(path, "wb").write(png_rgba(w, h, px))

leaf_png(os.path.join(OUT, "leaf_oak.png"), "oak")
leaf_png(os.path.join(OUT, "leaf_pine.png"), "pine")

class Mesh:
    def __init__(self, mat):
        self.mat = mat
        self.p, self.n, self.uv, self.i = [], [], [], []
    def vert(self, x, y, z, nx, ny, nz, u, v):
        self.p += [x, y, z]; self.n += [nx, ny, nz]; self.uv += [u, v]
        return len(self.p) // 3 - 1
    def tri(self, a, b, c):
        self.i += [a, b, c]
    def quad(self, a, b, c, d):
        self.tri(a, b, c); self.tri(a, c, d)

def box(m, x, y, z, w, h, d):
    x0, x1, y0, y1, z0, z1 = x - w / 2, x + w / 2, y, y + h, z - d / 2, z + d / 2
    faces = [
        ((0, 0, 1), [(x0, y0, z1), (x1, y0, z1), (x1, y1, z1), (x0, y1, z1)]),
        ((0, 0, -1), [(x1, y0, z0), (x0, y0, z0), (x0, y1, z0), (x1, y1, z0)]),
        ((1, 0, 0), [(x1, y0, z1), (x1, y0, z0), (x1, y1, z0), (x1, y1, z1)]),
        ((-1, 0, 0), [(x0, y0, z0), (x0, y0, z1), (x0, y1, z1), (x0, y1, z0)]),
        ((0, 1, 0), [(x0, y1, z1), (x1, y1, z1), (x1, y1, z0), (x0, y1, z0)]),
        ((0, -1, 0), [(x0, y0, z0), (x1, y0, z0), (x1, y0, z1), (x0, y0, z1)]),
    ]
    for (nx, ny, nz), vs in faces:
        ids = [m.vert(px, py, pz, nx, ny, nz, (px - x0) / max(w, 0.01), (py - y0) / max(h, 0.01)) for px, py, pz in vs]
        m.quad(*ids)

def cyl(m, x, y, z, r0, r1, h, seg=10):
    base = len(m.p) // 3
    for i in range(seg):
        a0 = i / seg * math.tau; a1 = (i + 1) / seg * math.tau
        c0, s0, c1, s1 = math.cos(a0), math.sin(a0), math.cos(a1), math.sin(a1)
        ids = [
            m.vert(x + c0 * r0, y, z + s0 * r0, c0, 0, s0, i / seg, 0),
            m.vert(x + c1 * r0, y, z + s1 * r0, c1, 0, s1, (i + 1) / seg, 0),
            m.vert(x + c1 * r1, y + h, z + s1 * r1, c1, 0, s1, (i + 1) / seg, 1),
            m.vert(x + c0 * r1, y + h, z + s0 * r1, c0, 0, s0, i / seg, 1),
        ]
        m.quad(*ids)

def roof(m, x, y, z, w, d, h):
    # pitched roof, two slopes + gables
    hw, hd = w / 2, d / 2
    # front/back slopes along z? ridge along x
    a = m.vert(x - hw, y, z - hd, 0, 0.6, -0.8, 0, 0)
    b = m.vert(x + hw, y, z - hd, 0, 0.6, -0.8, 1, 0)
    c = m.vert(x + hw, y + h, z, 0, 0.6, -0.8, 1, 1)
    d0 = m.vert(x - hw, y + h, z, 0, 0.6, -0.8, 0, 1)
    m.quad(a, b, c, d0)
    a = m.vert(x + hw, y, z + hd, 0, 0.6, 0.8, 0, 0)
    b = m.vert(x - hw, y, z + hd, 0, 0.6, 0.8, 1, 0)
    c = m.vert(x - hw, y + h, z, 0, 0.6, 0.8, 1, 1)
    d0 = m.vert(x + hw, y + h, z, 0, 0.6, 0.8, 0, 1)
    m.quad(a, b, c, d0)
    # gables
    g = m
    ids = [g.vert(x - hw, y, z - hd, -1, 0, 0, 0, 0), g.vert(x - hw, y, z + hd, -1, 0, 0, 1, 0), g.vert(x - hw, y + h, z, -1, 0, 0, 0.5, 1)]
    g.tri(*ids)
    ids = [g.vert(x + hw, y, z + hd, 1, 0, 0, 0, 0), g.vert(x + hw, y, z - hd, 1, 0, 0, 1, 0), g.vert(x + hw, y + h, z, 1, 0, 0, 0.5, 1)]
    g.tri(*ids)

def card(m, x, y, z, w, h, yaw):
    c, s = math.cos(yaw), math.sin(yaw)
    def p(lx, ly):
        return (x + lx * c, y + ly, z + lx * s)
    nx, nz = -s, c
    pts = [p(-w / 2, 0), p(w / 2, 0), p(w / 2, h), p(-w / 2, h)]
    uvs = [(0, 0), (1, 0), (1, 1), (0, 1)]
    ids = [m.vert(px, py, pz, nx, 0.2, nz, u, v) for (px, py, pz), (u, v) in zip(pts, uvs)]
    m.quad(*ids)

def hull(m, length, beam, draft):
    # lofted tapered hull
    stations = 8
    rings = []
    for i in range(stations + 1):
        t = i / stations
        x = -length / 2 + t * length
        taper = math.sin(t * math.pi) ** 0.65
        bw = beam * (0.18 + 0.82 * taper)
        ring = []
        for k, (yy, zz) in enumerate([
            (draft, 0), (draft * 0.55, bw * 0.55), (0.08, bw), (0.22, bw * 0.92),
            (0.22, -bw * 0.92), (0.08, -bw), (draft * 0.55, -bw * 0.55)
        ]):
            ring.append((x, yy, zz))
        rings.append(ring)
    # side quads
    for i in range(stations):
        for k in range(len(rings[0]) - 1):
            pts = [rings[i][k], rings[i + 1][k], rings[i + 1][k + 1], rings[i][k + 1]]
            ids = []
            for px, py, pz in pts:
                ids.append(m.vert(px, py, pz, 0, 0.3, 1 if pz >= 0 else -1, i / stations, k / 6))
            m.quad(*ids)

MATS = {
    "stone": {"uri": "../../art/t_wallstone.webp", "color": [1, 1, 1, 1], "rough": 0.86},
    "plaster": {"uri": "../../art/t_setts.webp", "color": [0.92, 0.86, 0.74, 1], "rough": 0.8},
    "wood": {"uri": "../../art/t_palwood.webp", "color": [1, 1, 1, 1], "rough": 0.78},
    "cobble": {"uri": "../../art/t_cobble.webp", "color": [1, 1, 1, 1], "rough": 0.9},
    "roof": {"color": [0.62, 0.28, 0.16, 1], "rough": 0.7},
    "slate": {"color": [0.28, 0.32, 0.36, 1], "rough": 0.65},
    "thatch": {"color": [0.62, 0.48, 0.24, 1], "rough": 0.9},
    "beam": {"color": [0.28, 0.18, 0.10, 1], "rough": 0.75},
    "door": {"color": [0.32, 0.20, 0.10, 1], "rough": 0.7},
    "team": {"color": [0.18, 0.42, 0.85, 1], "rough": 0.55},
    "skin": {"color": [0.78, 0.60, 0.46, 1], "rough": 0.7},
    "cloth": {"color": [0.45, 0.32, 0.18, 1], "rough": 0.8},
    "metal": {"color": [0.62, 0.64, 0.66, 1], "rough": 0.35},
    "gold": {"uri": "../../art/t_cliff.webp", "color": [0.95, 0.78, 0.28, 1], "rough": 0.45},
    "iron": {"uri": "../../art/t_cliff.webp", "color": [0.45, 0.42, 0.40, 1], "rough": 0.5},
    "leaf": {"uri": "leaf_oak.png", "color": [1, 1, 1, 1], "rough": 0.85, "alpha": 0.4},
    "pine": {"uri": "leaf_pine.png", "color": [1, 1, 1, 1], "rough": 0.85, "alpha": 0.35},
    "fish": {"color": [0.08, 0.12, 0.14, 1], "rough": 0.4},
    "berry": {"color": [0.72, 0.12, 0.16, 1], "rough": 0.5},
    "forge": {"color": [1.0, 0.42, 0.08, 1], "rough": 0.4, "emit": [1.0, 0.35, 0.05]},
}

def write_glb(name, meshes):
    # pack buffers
    blob = bytearray()
    views, acc, prims, materials, images, textures = [], [], [], [], [], []
    mat_index = {}
    img_index = {}

    def add_view(data, target=None):
        pad = (4 - (len(blob) % 4)) % 4
        blob.extend(b"\x00" * pad)
        off = len(blob)
        blob.extend(data)
        v = {"buffer": 0, "byteOffset": off, "byteLength": len(data)}
        if target: v["target"] = target
        views.append(v)
        return len(views) - 1

    def add_acc(view, ctype, count, typ, mn=None, mx=None):
        a = {"bufferView": view, "componentType": ctype, "count": count, "type": typ}
        if mn is not None: a["min"] = mn; a["max"] = mx
        acc.append(a)
        return len(acc) - 1

    for key, spec in MATS.items():
        mat = {"name": key, "pbrMetallicRoughness": {"baseColorFactor": spec["color"], "metallicFactor": 0.15 if key in ("metal", "gold", "iron") else 0.0, "roughnessFactor": spec["rough"]}}
        if spec.get("uri"):
            uri = spec["uri"]
            if uri not in img_index:
                images.append({"uri": uri})
                textures.append({"source": len(images) - 1})
                img_index[uri] = len(textures) - 1
            mat["pbrMetallicRoughness"]["baseColorTexture"] = {"index": img_index[uri]}
        if spec.get("alpha") is not None:
            mat["alphaMode"] = "MASK"
            mat["alphaCutoff"] = spec["alpha"]
            mat["doubleSided"] = True
        if spec.get("emit"):
            mat["emissiveFactor"] = spec["emit"]
        mat_index[key] = len(materials)
        materials.append(mat)

    nodes = []
    for mesh in meshes:
        if not mesh.i: continue
        pb = struct.pack("<%df" % len(mesh.p), *mesh.p)
        nb = struct.pack("<%df" % len(mesh.n), *mesh.n)
        ub = struct.pack("<%df" % len(mesh.uv), *mesh.uv)
        ib = struct.pack("<%dH" % len(mesh.i), *mesh.i) if max(mesh.i) < 65535 else struct.pack("<%dI" % len(mesh.i), *mesh.i)
        xs, ys, zs = mesh.p[0::3], mesh.p[1::3], mesh.p[2::3]
        pa = add_acc(add_view(pb, 34962), 5126, len(mesh.p) // 3, "VEC3", [min(xs), min(ys), min(zs)], [max(xs), max(ys), max(zs)])
        na = add_acc(add_view(nb, 34962), 5126, len(mesh.n) // 3, "VEC3")
        ua = add_acc(add_view(ub, 34962), 5126, len(mesh.uv) // 2, "VEC2")
        ia = add_acc(add_view(ib, 34963), 5123 if max(mesh.i) < 65535 else 5125, len(mesh.i), "SCALAR")
        prims.append({"attributes": {"POSITION": pa, "NORMAL": na, "TEXCOORD_0": ua}, "indices": ia, "material": mat_index[mesh.mat]})
        nodes.append({"mesh": len(prims) - 1, "name": mesh.mat})

    # group primitives into one mesh with multiple primitives? Keep one node per material mesh for team tinting.
    gltf = {
        "asset": {"version": "2.0", "generator": "boc-make-glb"},
        "scene": 0,
        "scenes": [{"nodes": list(range(len(nodes)))}],
        "nodes": nodes,
        "meshes": [{"primitives": [p]} for p in prims],
        "materials": materials,
        "accessors": acc,
        "bufferViews": views,
        "buffers": [{"byteLength": len(blob)}],
    }
    if images:
        gltf["images"] = images
        gltf["textures"] = textures
    js = json.dumps(gltf, separators=(",", ":")).encode()
    js += b" " * ((4 - len(js) % 4) % 4)
    blob.extend(b"\x00" * ((4 - len(blob) % 4) % 4))
    total = 12 + 8 + len(js) + 8 + len(blob)
    out = bytearray()
    out += struct.pack("<III", 0x46546C67, 2, total)
    out += struct.pack("<II", len(js), 0x4E4F534A) + js
    out += struct.pack("<II", len(blob), 0x004E4942) + blob
    path = os.path.join(OUT, name + ".glb")
    open(path, "wb").write(out)
    print(name, len(out))

def timber_frame(beam, w, h, d):
    for z in (-d / 2, d / 2):
        for x in (-w / 2 + 0.06, 0, w / 2 - 0.06):
            box(beam, x, 0, z, 0.08, h, 0.07)
        box(beam, 0, h * 0.48, z, w, 0.07, 0.07)
    for x in (-w / 2, w / 2):
        box(beam, x, h * 0.48, 0, 0.07, 0.07, d)

def windows(door, beam, w, d, y=0.55):
    box(door, -w * 0.22, y, d / 2 + 0.02, 0.22, 0.28, 0.04)
    box(door, w * 0.22, y, d / 2 + 0.02, 0.22, 0.28, 0.04)
    box(beam, -w * 0.22, y, d / 2 + 0.04, 0.26, 0.04, 0.03)
    box(beam, w * 0.22, y, d / 2 + 0.04, 0.26, 0.04, 0.03)

def building_house():
    wall, beam, roofm, door, team = Mesh("plaster"), Mesh("beam"), Mesh("thatch"), Mesh("door"), Mesh("team")
    box(wall, 0, 0, 0, 1.7, 1.15, 1.5)
    timber_frame(beam, 1.7, 1.15, 1.5)
    windows(door, beam, 1.7, 1.5, 0.62)
    roof(roofm, 0, 1.12, 0, 2.05, 1.85, 0.78)
    box(door, 0, 0, 0.78, 0.34, 0.68, 0.06)
    box(beam, 0.55, 1.45, -0.25, 0.18, 0.55, 0.18)
    box(team, 0.62, 1.95, 0.15, 0.04, 0.75, 0.04)
    box(team, 0.82, 2.18, 0.15, 0.36, 0.22, 0.03)
    return [wall, beam, roofm, door, team]

def building_tc():
    wall, stone, roofm, beam, team = Mesh("plaster"), Mesh("stone"), Mesh("roof"), Mesh("beam"), Mesh("team")
    box(stone, 0, 0, 0, 3.3, 0.22, 3.1)
    box(wall, 0, 0.22, 0, 2.9, 1.45, 2.7)
    timber_frame(beam, 2.9, 1.45, 2.7)
    door = Mesh("door")
    windows(door, beam, 2.9, 2.7, 0.85)
    box(door, 0, 0.22, 1.38, 0.42, 0.78, 0.06)
    roof(roofm, 0, 1.64, 0, 3.45, 3.25, 1.15)
    cyl(stone, 1.15, 0.22, -0.9, 0.38, 0.42, 2.3, 10)
    roof(Mesh("slate"), 1.15, 2.52, -0.9, 1.0, 1.0, 0.55)
    box(team, -1.1, 1.7, 0.2, 0.05, 1.1, 0.05)
    box(team, -0.85, 2.45, 0.2, 0.45, 0.28, 0.03)
    return [wall, stone, roofm, beam, team, door]

def building_castle():
    stone, slate, team = Mesh("stone"), Mesh("slate"), Mesh("team")
    box(stone, 0, 0, 0, 3.2, 2.1, 3.2)
    for x, z in ((-1.45, -1.45), (1.45, -1.45), (-1.45, 1.45), (1.45, 1.45)):
        cyl(stone, x, 0, z, 0.48, 0.52, 2.8, 10)
        roof(slate, x, 2.8, z, 1.15, 1.15, 0.7)
    for i in range(10):
        a = i / 10 * math.tau
        box(stone, math.cos(a) * 1.5, 2.1, math.sin(a) * 1.5, 0.22, 0.28, 0.22)
    box(team, 0, 2.2, 0, 0.05, 1.2, 0.05)
    box(team, 0.28, 3.05, 0, 0.5, 0.3, 0.03)
    return [stone, slate, team]

def building_barracks():
    wall, roofm, beam, team = Mesh("plaster"), Mesh("roof"), Mesh("beam"), Mesh("team")
    box(wall, 0, 0, 0, 2.5, 1.35, 2.2)
    timber_frame(beam, 2.5, 1.35, 2.2)
    roof(roofm, 0, 1.32, 0, 2.95, 2.65, 0.95)
    box(beam, 0, 0, 1.12, 0.7, 0.9, 0.06)
    box(team, 0.9, 1.5, 0, 0.04, 0.9, 0.04)
    box(team, 1.12, 2.15, 0, 0.4, 0.24, 0.03)
    return [wall, roofm, beam, team]

def building_range():
    wood, thatch, team = Mesh("wood"), Mesh("thatch"), Mesh("team")
    box(wood, 0, 0, -0.2, 2.4, 1.05, 1.6)
    roof(thatch, 0, 1.05, -0.2, 2.7, 1.9, 0.6)
    cyl(wood, 0.7, 0.7, 0.7, 0.28, 0.28, 0.08, 12)
    box(team, 0.7, 0.72, 0.7, 0.16, 0.16, 0.04)
    return [wood, thatch, team]

def building_stable():
    wood, thatch = Mesh("wood"), Mesh("thatch")
    box(wood, 0, 0, 0, 2.5, 1.2, 2.1)
    roof(thatch, 0, 1.2, 0, 2.8, 2.4, 0.75)
    box(Mesh("door"), 0, 0, 1.08, 0.8, 0.85, 0.05)
    return [wood, thatch, Mesh("door")]

def building_smith():
    stone, slate, forge = Mesh("stone"), Mesh("slate"), Mesh("forge")
    box(stone, 0, 0, 0, 2.4, 1.25, 2.1)
    roof(slate, 0, 1.25, 0, 2.7, 2.4, 0.75)
    box(stone, 0.7, 1.25, -0.4, 0.28, 0.7, 0.28)
    box(forge, -0.5, 0.15, 0.7, 0.45, 0.35, 0.35)
    return [stone, slate, forge]

def building_market():
    wall, roofm, wood = Mesh("plaster"), Mesh("roof"), Mesh("wood")
    box(wall, 0, 0, 0, 1.6, 1.1, 1.5)
    roof(roofm, 0, 1.1, 0, 1.9, 1.8, 0.6)
    cols = []
    for i, (x, z) in enumerate(((1.15, 0), (-1.15, 0), (0, 1.15), (0, -1.15))):
        box(wood, x, 0.55, z, 0.62, 0.08, 0.42)
        awn = Mesh("team" if i % 2 == 0 else "roof")
        box(awn, x, 1.05, z, 0.7, 0.04, 0.48)
        cols.append(awn)
        cyl(wood, x, 0, z, 0.04, 0.04, 0.95, 6)
    return [wall, roofm, wood] + cols

def building_farm():
    wall, thatch, stone, wood = Mesh("plaster"), Mesh("thatch"), Mesh("stone"), Mesh("wood")
    box(wall, 0.3, 0, 0.2, 1.6, 1.0, 1.4)
    roof(thatch, 0.3, 1.0, 0.2, 1.9, 1.7, 0.55)
    cyl(stone, -0.85, 0, -0.4, 0.32, 0.38, 1.9, 10)
    roof(Mesh("slate"), -0.85, 1.9, -0.4, 0.9, 0.9, 0.4)
    # sails as separate wood mesh named later via material; animation uses node name
    sails = Mesh("wood")
    for i in range(4):
        a = i * math.pi / 2
        box(sails, -0.85 + math.cos(a) * 0.55, 1.55 + math.sin(a) * 0.55, 0.12, 0.1 if abs(math.cos(a)) > 0.5 else 1.15, 1.15 if abs(math.cos(a)) > 0.5 else 0.1, 0.05)
    return [wall, thatch, stone, wood, Mesh("slate"), sails]

def building_store():
    wood, thatch = Mesh("wood"), Mesh("thatch")
    box(wood, 0, 0, 0, 1.8, 1.15, 1.6)
    roof(thatch, 0, 1.15, 0, 2.05, 1.85, 0.6)
    return [wood, thatch]

def building_tower():
    stone, slate, team = Mesh("stone"), Mesh("slate"), Mesh("team")
    cyl(stone, 0, 0, 0, 0.42, 0.48, 2.3, 10)
    cyl(stone, 0, 2.3, 0, 0.55, 0.55, 0.18, 10)
    for i in range(8):
        a = i / 8 * math.tau
        box(stone, math.cos(a) * 0.48, 2.48, math.sin(a) * 0.48, 0.14, 0.2, 0.14)
    box(team, 0, 2.5, 0, 0.04, 0.7, 0.04)
    box(team, 0.2, 3.0, 0, 0.32, 0.18, 0.03)
    return [stone, slate, team]

def building_dock():
    wood, beam = Mesh("wood"), Mesh("beam")
    box(wood, 0, 0.12, 0.15, 1.9, 0.08, 1.3)
    for x, z in ((-0.7, -0.4), (0.7, -0.4), (-0.7, 0.55), (0.7, 0.55)):
        cyl(beam, x, -0.45, z, 0.07, 0.08, 0.7, 6)
    box(wood, 0.55, 0.2, -0.45, 0.12, 0.9, 0.12)
    box(wood, 0.85, 0.95, -0.45, 0.7, 0.06, 0.06)
    return [wood, beam]

def building_wall():
    stone = Mesh("stone")
    box(stone, 0, 0, 0, 0.95, 1.15, 0.38)
    for x in (-0.32, 0, 0.32):
        box(stone, x, 1.15, 0, 0.2, 0.22, 0.42)
    return [stone]

def building_gate():
    stone, wood = Mesh("stone"), Mesh("door")
    box(stone, -1.05, 0, 0, 0.7, 1.5, 0.5)
    box(stone, 1.05, 0, 0, 0.7, 1.5, 0.5)
    box(stone, 0, 1.15, 0, 2.6, 0.4, 0.5)
    box(wood, 0, 0, 0, 1.2, 1.1, 0.12)
    return [stone, wood]

def building_generic():
    wall, roofm = Mesh("plaster"), Mesh("roof")
    box(wall, 0, 0, 0, 1.8, 1.15, 1.6)
    roof(roofm, 0, 1.15, 0, 2.05, 1.85, 0.65)
    return [wall, roofm]

def tree_oak():
    bark, leaf = Mesh("beam"), Mesh("leaf")
    cyl(bark, 0, 0, 0, 0.10, 0.16, 1.35, 8)
    for i, (yaw, y, ln) in enumerate(((0.4, 0.9, 0.7), (2.2, 1.05, 0.65), (4.0, 0.85, 0.6), (5.4, 1.15, 0.55))):
        cyl(bark, math.cos(yaw) * 0.25, y, math.sin(yaw) * 0.25, 0.04, 0.06, ln, 6)
    for i in range(18):
        yaw = i / 18 * math.tau
        card(leaf, math.cos(yaw) * 0.42, 1.05 + (i % 4) * 0.16, math.sin(yaw) * 0.42, 0.95, 0.78, yaw)
    for i in range(10):
        yaw = i / 10 * math.tau + 0.3
        card(leaf, math.cos(yaw) * 0.18, 1.55, math.sin(yaw) * 0.18, 0.8, 0.62, yaw + 0.6)
    return [bark, leaf]

def tree_pine():
    bark, leaf = Mesh("beam"), Mesh("pine")
    cyl(bark, 0, 0, 0, 0.08, 0.13, 1.7, 8)
    for layer, y in enumerate((0.7, 1.05, 1.4, 1.75)):
        rad = 0.7 - layer * 0.12
        for i in range(8):
            yaw = i / 8 * math.tau + layer * 0.2
            card(leaf, math.cos(yaw) * rad * 0.35, y, math.sin(yaw) * rad * 0.35, rad, 0.55, yaw)
    return [bark, leaf]

def ship_galley():
    wood, team = Mesh("wood"), Mesh("team")
    hull(wood, 2.1, 0.55, -0.18)
    box(wood, 0, 0.2, 0, 1.5, 0.06, 0.42)
    cyl(wood, 0, 0.22, 0, 0.035, 0.04, 1.15, 6)
    box(team, 0.02, 0.45, 0, 0.03, 0.7, 0.7)
    for i in range(-2, 3):
        box(wood, i * 0.28, 0.08, 0.38, 0.7, 0.03, 0.04)
        box(wood, i * 0.28, 0.08, -0.38, 0.7, 0.03, 0.04)
    return [wood, team]

def ship_fish():
    wood = Mesh("wood")
    hull(wood, 1.15, 0.38, -0.12)
    box(wood, 0, 0.12, 0, 0.7, 0.05, 0.28)
    return [wood]

def unit_person(kind):
    cloth = Mesh("team" if kind != "villager" else "cloth")
    skin, metal, wood = Mesh("skin"), Mesh("metal"), Mesh("wood")
    box(cloth, 0, 0.55, 0, 0.38, 0.55, 0.24)
    cyl(skin, 0, 1.10, 0, 0.12, 0.13, 0.22, 8)
    box(cloth, -0.11, 0.02, 0, 0.12, 0.55, 0.12)
    box(cloth, 0.11, 0.02, 0, 0.12, 0.55, 0.12)
    box(cloth, -0.28, 0.58, 0, 0.1, 0.42, 0.1)
    box(cloth, 0.28, 0.58, 0, 0.1, 0.42, 0.1)
    parts = [cloth, skin]
    if kind == "infantry":
        cyl(metal, 0, 0.94, 0, 0.11, 0.12, 0.08, 8)
        box(metal, 0.24, 0.35, 0.08, 0.04, 0.55, 0.04)
        box(team := Mesh("team"), -0.24, 0.48, 0.06, 0.04, 0.28, 0.22)
        parts += [metal, team]
    elif kind == "archer":
        box(wood, 0.24, 0.42, 0.1, 0.03, 0.42, 0.03)
        box(wood, -0.16, 0.5, -0.1, 0.08, 0.22, 0.08)
        parts.append(wood)
    elif kind == "villager":
        box(wood, 0.22, 0.4, 0.1, 0.04, 0.35, 0.04)
        parts.append(wood)
    return parts

def unit_knight():
    horse, cloth, skin, metal = Mesh("beam"), Mesh("team"), Mesh("skin"), Mesh("metal")
    box(horse, 0, 0.42, 0, 0.85, 0.38, 0.32)
    box(horse, 0.48, 0.62, 0, 0.28, 0.22, 0.18)
    for x, z in ((-0.25, 0.1), (0.25, 0.1), (-0.25, -0.1), (0.25, -0.1)):
        box(horse, x, 0.02, z, 0.08, 0.42, 0.08)
    box(cloth, 0, 0.78, 0, 0.28, 0.32, 0.2)
    cyl(skin, 0, 1.10, 0, 0.09, 0.1, 0.14, 8)
    box(metal, 0.22, 0.7, 0.12, 0.03, 0.7, 0.03)
    return [horse, cloth, skin, metal]

def animal_sheep():
    wool, skin = Mesh("plaster"), Mesh("skin")
    box(wool, 0, 0.22, 0, 0.5, 0.28, 0.28)
    cyl(skin, 0.28, 0.28, 0, 0.08, 0.09, 0.12, 6)
    return [wool, skin]

def animal_deer():
    fur, beam = Mesh("cloth"), Mesh("beam")
    box(fur, 0, 0.38, 0, 0.62, 0.28, 0.22)
    box(fur, 0.34, 0.55, 0, 0.16, 0.16, 0.12)
    for x, z in ((-0.18, 0.07), (0.18, 0.07), (-0.18, -0.07), (0.18, -0.07)):
        box(fur, x, 0.02, z, 0.05, 0.38, 0.05)
    box(beam, 0.34, 0.7, 0.06, 0.03, 0.22, 0.03)
    box(beam, 0.34, 0.7, -0.06, 0.03, 0.22, 0.03)
    return [fur, beam]

def res_rock(kind):
    m = Mesh(kind)
    # irregular stacked rocks
    box(m, 0, 0, 0, 0.7, 0.35, 0.55)
    box(m, 0.18, 0.28, 0.08, 0.4, 0.32, 0.35)
    box(m, -0.16, 0.22, -0.1, 0.35, 0.28, 0.3)
    return [m]

def res_berry():
    leaf, berry = Mesh("leaf"), Mesh("berry")
    for i in range(6):
        yaw = i / 6 * math.tau
        card(leaf, math.cos(yaw) * 0.12, 0.05, math.sin(yaw) * 0.12, 0.4, 0.35, yaw)
    for x, z in ((0.08, 0.05), (-0.06, 0.08), (0.02, -0.07)):
        box(berry, x, 0.18, z, 0.06, 0.06, 0.06)
    return [leaf, berry]

def res_fish():
    m = Mesh("fish")
    box(m, 0, 0, 0, 0.28, 0.06, 0.08)
    box(m, -0.16, 0.0, 0, 0.08, 0.02, 0.12)
    return [m]

jobs = {
    "house": building_house, "tc": building_tc, "castle": building_castle, "barracks": building_barracks,
    "range": building_range, "stable": building_stable, "smith": building_smith, "market": building_market,
    "farmstead": building_farm, "storehouse": building_store, "tower": building_tower, "dock": building_dock,
    "wall": building_wall, "gate": building_gate, "generic": building_generic,
    "oak": tree_oak, "pine": tree_pine, "galley": ship_galley, "fishboat": ship_fish,
    "villager": lambda: unit_person("villager"), "infantry": lambda: unit_person("infantry"),
    "archer": lambda: unit_person("archer"), "knight": unit_knight, "sheep": animal_sheep, "deer": animal_deer,
    "gold": lambda: res_rock("gold"), "stone": lambda: res_rock("stone"), "iron": lambda: res_rock("iron"),
    "berry": res_berry, "fish": res_fish,
}
for name, fn in jobs.items():
    write_glb(name, fn())
print("wrote", len(jobs), "models to", OUT)
