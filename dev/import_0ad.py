#!/usr/bin/env python3
"""Download 0 A.D. CC-BY-SA art and write normalized GLBs for the 3D renderer."""
import json, math, os, struct, subprocess, sys, urllib.request, xml.etree.ElementTree as ET

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "art", "models")
CACHE = "/tmp/0ad-cache"
BASE = "https://svn.wildfiregames.com/public/ps/trunk/binaries/data/mods/public/art"
NS = {"c": "http://www.collada.org/2005/11/COLLADASchema"}
os.makedirs(OUT, exist_ok=True)
os.makedirs(CACHE, exist_ok=True)

# name, actor path, kind, target size
# kind: bld footprint, unit height, tree height, prop width, ship length
JOBS = [
    ("tc", "structures/romans/civic_centre.xml", "foot", 3.7),
    ("castle", "structures/romans/fortress.xml", "foot", 3.7),
    ("house", "structures/romans/house.xml", "foot", 1.85),
    ("barracks", "structures/romans/barracks.xml", "foot", 2.8),
    ("range", "structures/romans/range.xml", "foot", 2.8),
    ("stable", "structures/romans/stable.xml", "foot", 2.8),
    ("smith", "structures/romans/blacksmith.xml", "foot", 2.8),
    ("market", "structures/romans/market.xml", "foot", 2.8),
    ("farmstead", "structures/romans/farmstead.xml", "foot", 1.9),
    ("storehouse", "structures/romans/storehouse.xml", "foot", 1.9),
    ("tower", "structures/romans/scout_tower.xml", "foot", 0.95),
    ("dock", "structures/romans/dock.xml", "foot", 2.3),
    ("wall", "structures/romans/siege_wall_short.xml", "foot", 0.95),
    ("gate", "structures/athenians/wall_gate_struct.xml", "foot", 2.9),
    ("generic", "structures/romans/house.xml", "foot", 1.85),
    ("oak", "flora/trees/oak.xml", "tree", 2.5),
    ("pine", "flora/trees/aleppo_pine.xml", "tree", 2.7),
    ("galley", "structures/romans/quinquereme.xml", "ship", 2.3),
    ("fishboat", "structures/athenians/fishing_boat.xml", "ship", 1.35),
    ("villager", "units/romans/female_citizen.xml", "unit", 1.35),
    ("infantry", "units/romans/infantry_swordsman_b.xml", "unit", 1.4),
    ("archer", "units/athenians/infantry_archer_b.xml", "unit", 1.4),
    ("knight", "units/iberians/cavalry_swordsman_b_m.xml", "unit", 1.75),
    ("sheep", "fauna/sheep1.xml", "animal", 0.85),
    ("deer", "fauna/deer.xml", "animal", 1.15),
    ("gold", "geology/metal_temperate_square.xml", "prop", 0.95),
    ("stone", "geology/gray_rock1.xml", "prop", 0.9),
    ("iron", "geology/metal_temperate_round.xml", "prop", 0.95),
    ("berry", "props/flora/berry_bush.xml", "prop", 0.85),
    ("fish", "fauna/fish.xml", "ship", 0.42),
]

def fetch(url, dest):
    if os.path.exists(dest) and os.path.getsize(dest) > 40:
        return dest
    os.makedirs(os.path.dirname(dest), exist_ok=True)
    urllib.request.urlretrieve(url, dest)
    return dest

def art(path):
    return fetch(BASE + "/" + path, os.path.join(CACHE, path))

def local(tag):
    return tag.split("}")[-1]

def mat_mul(a, b):
    out = [0.0] * 16
    for r in range(4):
        for c in range(4):
            out[r * 4 + c] = sum(a[r * 4 + k] * b[k * 4 + c] for k in range(4))
    return out

def mat_id():
    return [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]

def xform_point(m, x, y, z):
    return (
        m[0] * x + m[1] * y + m[2] * z + m[3],
        m[4] * x + m[5] * y + m[6] * z + m[7],
        m[8] * x + m[9] * y + m[10] * z + m[11],
    )

def xform_dir(m, x, y, z):
    return (
        m[0] * x + m[1] * y + m[2] * z,
        m[4] * x + m[5] * y + m[6] * z,
        m[8] * x + m[9] * y + m[10] * z,
    )

def node_matrix(node):
    m = mat_id()
    for child in list(node):
        tag = local(child.tag)
        if tag == "matrix" and child.text:
            vals = [float(v) for v in child.text.split()]
            if len(vals) == 16:
                m = mat_mul(m, vals)
        elif tag == "translate" and child.text:
            x, y, z = [float(v) for v in child.text.split()[:3]]
            t = mat_id(); t[3], t[7], t[11] = x, y, z
            m = mat_mul(m, t)
        elif tag == "scale" and child.text:
            x, y, z = [float(v) for v in child.text.split()[:3]]
            s = mat_id(); s[0], s[5], s[10] = x, y, z
            m = mat_mul(m, s)
        elif tag == "rotate" and child.text:
            x, y, z, a = [float(v) for v in child.text.split()[:4]]
            a = math.radians(a)
            c, s = math.cos(a), math.sin(a)
            L = math.sqrt(x * x + y * y + z * z) or 1
            x, y, z = x / L, y / L, z / L
            r = [
                c + x * x * (1 - c), x * y * (1 - c) - z * s, x * z * (1 - c) + y * s, 0,
                y * x * (1 - c) + z * s, c + y * y * (1 - c), y * z * (1 - c) - x * s, 0,
                z * x * (1 - c) - y * s, z * y * (1 - c) + x * s, c + z * z * (1 - c), 0,
                0, 0, 0, 1,
            ]
            m = mat_mul(m, r)
    return m

def parse_dae(path):
    root = ET.parse(path).getroot()
    up = "Y_UP"
    upn = root.find(".//c:up_axis", NS)
    if upn is not None and upn.text:
        up = upn.text.strip()
    sources = {}
    for src in root.findall(".//c:source", NS):
        fa = src.find("c:float_array", NS)
        if fa is not None and fa.text:
            sources[src.get("id")] = [float(v) for v in fa.text.split()]
    verts = {}
    for v in root.findall(".//c:vertices", NS):
        for inp in v.findall("c:input", NS):
            if inp.get("semantic") == "POSITION":
                verts[v.get("id")] = inp.get("source")[1:]
    geom_matrix = {}
    scene = root.find(".//c:visual_scene", NS)
    def walk_geom(node, parent):
        m = mat_mul(parent, node_matrix(node))
        inst = node.find("c:instance_geometry", NS)
        if inst is not None and inst.get("url"):
            geom_matrix[inst.get("url")[1:]] = m
        for child in node.findall("c:node", NS):
            walk_geom(child, m)
    if scene is not None:
        for node in scene.findall("c:node", NS):
            walk_geom(node, mat_id())
    geoms = []
    for geom in root.findall(".//c:geometry", NS):
        mesh = geom.find("c:mesh", NS)
        if mesh is None:
            continue
        GM = geom_matrix.get(geom.get("id"), mat_id())
        for prim in list(mesh):
            tag = local(prim.tag)
            if tag not in ("triangles", "polylist", "polygons"):
                continue
            inputs = []
            stride = 1
            for inp in prim.findall("c:input", NS):
                off = int(inp.get("offset") or 0)
                stride = max(stride, off + 1)
                inputs.append((inp.get("semantic"), (inp.get("source") or "")[1:], off, inp.get("set")))
            if tag == "polygons":
                faces = [p.text.split() for p in prim.findall("c:p", NS) if p.text]
                if not faces:
                    continue
                idx = [int(v) for face in faces for v in face]
            else:
                p = prim.find("c:p", NS)
                if p is None or not p.text:
                    continue
                idx = [int(v) for v in p.text.split()]
                faces = None
            if tag == "triangles":
                counts = [3] * (len(idx) // (stride * 3))
            elif tag == "polylist":
                vc = prim.find("c:vcount", NS)
                counts = [int(v) for v in (vc.text.split() if vc is not None and vc.text else [])]
            elif tag == "polygons":
                counts = [len(face) // stride for face in faces]
            else:
                continue
            pos_src = nrm_src = uv_src = None
            pos_off = nrm_off = uv_off = 0
            for sem, src, off, st in inputs:
                if sem == "VERTEX":
                    pos_src = verts.get(src); pos_off = off
                elif sem == "NORMAL" and nrm_src is None:
                    nrm_src = src; nrm_off = off
                elif sem == "TEXCOORD" and uv_src is None:
                    uv_src = src; uv_off = off
            if not pos_src or pos_src not in sources:
                continue
            P, N, UV = sources[pos_src], sources.get(nrm_src), sources.get(uv_src)
            tris = []
            cursor = 0
            for cnt in counts:
                corners = []
                for k in range(cnt):
                    base = (cursor + k) * stride
                    pi = idx[base + pos_off]
                    px, py, pz = P[pi * 3:pi * 3 + 3]
                    px, py, pz = xform_point(GM, px, py, pz)
                    if N:
                        ni = idx[base + nrm_off]
                        nx, ny, nz = N[ni * 3:ni * 3 + 3]
                        nx, ny, nz = xform_dir(GM, nx, ny, nz)
                    else:
                        nx = ny = nz = 0
                    if UV:
                        ui = idx[base + uv_off]
                        u, v = UV[ui * 2:ui * 2 + 2]
                    else:
                        u = v = 0
                    corners.append((px, py, pz, nx, ny, nz, u, 1 - v))
                for t in range(1, cnt - 1):
                    tris.append((corners[0], corners[t], corners[t + 1]))
                cursor += cnt
            geoms.append(tris)
    # visual scene node transforms by name/sid
    nodes = {}
    scene = root.find(".//c:visual_scene", NS)
    def walk(node, parent):
        m = mat_mul(parent, node_matrix(node))
        for key in (node.get("name"), node.get("sid"), node.get("id")):
            if key:
                nodes[key] = m
        for child in node.findall("c:node", NS):
            walk(child, m)
    if scene is not None:
        for node in scene.findall("c:node", NS):
            walk(node, mat_id())
    return {"up": up, "geoms": geoms, "nodes": nodes}

SKIP_VARIANT = ("upgrad", "construct", "foundation", "scaffold", "ruin", "death", "destruct", "rubble", "garrisoned")
SKIP_PROP = ("scaffold", "scaf_", "construction/", "foundation", "/ruin", "rubble", "garrison_flag")

def variant_finished(variant):
    name = (variant.get("name") or "").lower()
    return not any(s in name for s in SKIP_VARIANT)

def actor_texture_and_props(root, depth=0):
    mesh, tex, props = None, None, []
    if depth > 4:
        return mesh, tex, props
    for group in root.findall("group"):
        variants = group.findall("variant")
        chosen = None
        # Prefer the finished idle look. The first variant with props is often "upgrading",
        # which hangs construction scaffolding on an otherwise complete building.
        for variant in variants:
            has = variant.find("mesh") is not None or variant.find("textures") is not None or variant.find("props") is not None or variant.get("file")
            if has and variant_finished(variant):
                chosen = variant
                break
        if chosen is None:
            continue
        if chosen.get("file"):
            try:
                sub = ET.parse(art("actors/" + chosen.get("file"))).getroot()
                sm, st, sp = actor_texture_and_props(sub, depth + 1)
                mesh = mesh or sm
                tex = tex or st
                props.extend(sp)
            except Exception:
                pass
        m = chosen.find("mesh")
        if mesh is None and m is not None and m.text:
            mesh = m.text.strip()
        if tex is None:
            for t in chosen.findall("textures/texture"):
                fn = (t.get("file") or "")
                if t.get("name") == "baseTex" and fn and "dead" not in fn and "blood" not in fn:
                    tex = fn.strip()
                    break
        for prop in chosen.findall("props/prop"):
            props.append((prop.get("actor"), prop.get("attachpoint") or "root"))
    return mesh, tex, props

def actor_parts(actor_path, parent_m=None, inherited_tex=None, depth=0):
    if depth > 6:
        return []
    path = art("actors/" + actor_path)
    root = ET.parse(path).getroot()
    mesh, tex, props = actor_texture_and_props(root)
    tex = tex or inherited_tex
    if mesh and not tex and "horse" in mesh:
        tex = "skeletal/horse_brown.png"
    if mesh and not tex and "shield" in mesh:
        tex = "props/shield/celt_shield_01.png"
    parts = []
    if mesh:
        parts.append({"mesh": mesh, "tex": tex, "matrix": parent_m or mat_id()})
    nodes = {}
    if mesh:
        try:
            nodes = parse_dae(art("meshes/" + mesh))["nodes"]
        except Exception:
            nodes = {}
    aliases = {"rider": "prop_rider", "head": "head", "weapon_R": "weapon_R", "shield": "shield"}
    for actor, attach in props:
        if not actor or "decal" in actor or actor.startswith("particle/") or "smoke" in actor or "blood" in actor:
            continue
        low = actor.lower()
        if any(s in low for s in SKIP_PROP):
            continue
        key = aliases.get(attach, attach)
        local_m = nodes.get(attach) or nodes.get(key) or nodes.get("prop_" + attach) or nodes.get("prop-" + attach) or mat_id()
        world = mat_mul(parent_m or mat_id(), local_m)
        child = actor if actor.endswith(".xml") else actor + ".xml"
        parts.extend(actor_parts(child, world, None, depth + 1))
    return parts

def zup_to_yup(x, y, z, up):
    if up == "Z_UP":
        return x, z, -y
    return x, y, z

def png_has_alpha(path):
    with open(path, "rb") as f:
        sig = f.read(26)
    if sig[:8] != b"\x89PNG\r\n\x1a\n":
        return False
    # IHDR color type at byte 25
    return sig[25] in (4, 6)

def resize_tex(src, dest):
    alpha = dest.endswith(".png")
    if os.path.exists(dest) and os.path.getsize(dest) > 40:
        return dest
    vf = "scale=256:256:force_original_aspect_ratio=decrease"
    if alpha:
        vf += ",pad=256:256:(ow-iw)/2:(oh-ih)/2:color=0x00000000"
        subprocess.check_call(["ffmpeg", "-y", "-i", src, "-vf", vf, dest], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    else:
        subprocess.check_call(["ffmpeg", "-y", "-i", src, "-vf", vf, "-q:v", "4", dest], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    return dest

class Buf:
    def __init__(self):
        self.p, self.n, self.uv, self.i = [], [], [], []
    def add_tri(self, a, b, c):
        base = len(self.p) // 3
        for v in (a, b, c):
            self.p += [v[0], v[1], v[2]]
            self.n += [v[3], v[4], v[5]]
            self.uv += [v[6], v[7]]
        self.i += [base, base + 1, base + 2]

def build_model(actor):
    parts = actor_parts(actor)
    groups = {}
    for part in parts:
        dae = parse_dae(art("meshes/" + part["mesh"]))
        tex = part["tex"]
        key = tex or "_none"
        buf = groups.setdefault(key, Buf())
        M = part["matrix"]
        for tris in dae["geoms"]:
            for tri in tris:
                out = []
                for px, py, pz, nx, ny, nz, u, v in tri:
                    wx, wy, wz = xform_point(M, px, py, pz)
                    dx, dy, dz = xform_dir(M, nx, ny, nz)
                    x, y, z = zup_to_yup(wx, wy, wz, dae["up"])
                    nx2, ny2, nz2 = zup_to_yup(dx, dy, dz, dae["up"])
                    L = math.sqrt(nx2 * nx2 + ny2 * ny2 + nz2 * nz2) or 1
                    out.append((x, y, z, nx2 / L, ny2 / L, nz2 / L, u, v))
                # keep winding consistent with the stored normal
                ax, ay, az = out[1][0] - out[0][0], out[1][1] - out[0][1], out[1][2] - out[0][2]
                bx, by, bz = out[2][0] - out[0][0], out[2][1] - out[0][1], out[2][2] - out[0][2]
                gx, gy, gz = ay * bz - az * by, az * bx - ax * bz, ax * by - ay * bx
                sx = out[0][3] + out[1][3] + out[2][3]
                sy = out[0][4] + out[1][4] + out[2][4]
                sz = out[0][5] + out[1][5] + out[2][5]
                if gx * sx + gy * sy + gz * sz < 0:
                    out[1], out[2] = out[2], out[1]
                buf.add_tri(*out)
    return groups

def spread_y(groups, top):
    ys = []
    for buf in groups.values():
        ys += buf.p[1::3]
    if not ys:
        return 0
    lo, hi = min(ys), max(ys)
    cut = lo + (hi - lo) * (0.82 if top else 0.18)
    xs, zs = [], []
    for buf in groups.values():
        for i in range(0, len(buf.p), 3):
            y = buf.p[i + 1]
            if (top and y >= cut) or ((not top) and y <= cut):
                xs.append(buf.p[i]); zs.append(buf.p[i + 2])
    if not xs:
        return 0
    return (max(xs) - min(xs)) + (max(zs) - min(zs))

def flip_y(groups):
    for buf in groups.values():
        for i in range(1, len(buf.p), 3):
            buf.p[i] = -buf.p[i]
            buf.n[i] = -buf.n[i]
        for t in range(0, len(buf.i), 3):
            buf.i[t + 1], buf.i[t + 2] = buf.i[t + 2], buf.i[t + 1]

def stand_animal(groups):
    minx, miny, minz, maxx, maxy, maxz = bounds(groups)
    sx, sy, sz = maxx - minx, maxy - miny, maxz - minz
    # If the longest axis is vertical, the animal is standing on its end.
    if sy > max(sx, sz) * 1.15:
        for buf in groups.values():
            for i in range(0, len(buf.p), 3):
                x, y, z = buf.p[i], buf.p[i + 1], buf.p[i + 2]
                buf.p[i], buf.p[i + 1], buf.p[i + 2] = x, z, -y
                nx, ny, nz = buf.n[i], buf.n[i + 1], buf.n[i + 2]
                buf.n[i], buf.n[i + 1], buf.n[i + 2] = nx, nz, -ny

def bounds(groups):
    xs, ys, zs = [], [], []
    for buf in groups.values():
        xs += buf.p[0::3]; ys += buf.p[1::3]; zs += buf.p[2::3]
    return min(xs), min(ys), min(zs), max(xs), max(ys), max(zs)

def normalize(groups, kind, target):
    minx, miny, minz, maxx, maxy, maxz = bounds(groups)
    cx, cz = (minx + maxx) / 2, (minz + maxz) / 2
    if kind in ("unit", "animal", "tree"):
        span = max(maxy - miny, 0.001)
    elif kind == "ship":
        span = max(maxx - minx, maxz - minz, 0.001)
    else:
        span = max(maxx - minx, maxz - minz, 0.001)
    s = target / span
    for buf in groups.values():
        for i in range(0, len(buf.p), 3):
            buf.p[i] = (buf.p[i] - cx) * s
            buf.p[i + 1] = (buf.p[i + 1] - miny) * s
            buf.p[i + 2] = (buf.p[i + 2] - cz) * s
    return groups

def add_banner(groups):
    # small team-color cloth so owners stay readable; the building itself stays the imported mesh
    buf = groups.setdefault("team", Buf())
    y0 = 0
    for g in groups.values():
        if g is buf:
            continue
        if g.p:
            y0 = max(y0, max(g.p[1::3]))
    # pole is not team-colored; cloth is
    cloth = [
        (0.02, y0 * 0.72, 0.0, 0, 0, 1, 0, 1),
        (0.42, y0 * 0.72, 0.0, 0, 0, 1, 1, 1),
        (0.42, y0 * 0.72 + 0.22, 0.0, 0, 0, 1, 1, 0),
        (0.02, y0 * 0.72 + 0.22, 0.0, 0, 0, 1, 0, 0),
    ]
    buf.add_tri(cloth[0], cloth[1], cloth[2])
    buf.add_tri(cloth[0], cloth[2], cloth[3])
    buf.add_tri(cloth[2], cloth[1], cloth[0])
    buf.add_tri(cloth[3], cloth[2], cloth[0])

def write_glb(name, groups, textures):
    blob = bytearray()
    views, acc, materials, images, texs, prims, nodes = [], [], [], [], [], [], []
    img_i = {}

    def add_view(data, target=None):
        pad = (4 - (len(blob) % 4)) % 4
        blob.extend(b"\x00" * pad)
        off = len(blob)
        blob.extend(data)
        v = {"buffer": 0, "byteOffset": off, "byteLength": len(data)}
        if target:
            v["target"] = target
        views.append(v)
        return len(views) - 1

    def add_acc(view, ctype, count, typ, mn=None, mx=None):
        a = {"bufferView": view, "componentType": ctype, "count": count, "type": typ}
        if mn is not None:
            a["min"], a["max"] = mn, mx
        acc.append(a)
        return len(acc) - 1

    for key, buf in groups.items():
        if not buf.i:
            continue
        mat = {"name": "team" if key == "team" else key, "pbrMetallicRoughness": {"baseColorFactor": [1, 1, 1, 1], "metallicFactor": 0, "roughnessFactor": 0.85}}
        if key == "team":
            mat["pbrMetallicRoughness"]["baseColorFactor"] = [0.2, 0.45, 0.9, 1]
            mat["doubleSided"] = True
        elif key in textures:
            path = textures[key]
            if path not in img_i:
                data = open(path, "rb").read()
                mime = "image/jpeg" if path.endswith(".jpg") else "image/png"
                images.append({"mimeType": mime, "bufferView": add_view(data)})
                texs.append({"source": len(images) - 1})
                img_i[path] = len(texs) - 1
            mat["pbrMetallicRoughness"]["baseColorTexture"] = {"index": img_i[path]}
            if png_has_alpha(path):
                mat["alphaMode"] = "MASK"
                mat["alphaCutoff"] = 0.4
                mat["doubleSided"] = True
        mi = len(materials)
        materials.append(mat)
        pb = struct.pack("<%df" % len(buf.p), *buf.p)
        nb = struct.pack("<%df" % len(buf.n), *buf.n)
        ub = struct.pack("<%df" % len(buf.uv), *buf.uv)
        wide = max(buf.i) >= 65535
        ib = struct.pack(("<%dI" if wide else "<%dH") % len(buf.i), *buf.i)
        xs, ys, zs = buf.p[0::3], buf.p[1::3], buf.p[2::3]
        pa = add_acc(add_view(pb, 34962), 5126, len(buf.p) // 3, "VEC3", [min(xs), min(ys), min(zs)], [max(xs), max(ys), max(zs)])
        na = add_acc(add_view(nb, 34962), 5126, len(buf.n) // 3, "VEC3")
        ua = add_acc(add_view(ub, 34962), 5126, len(buf.uv) // 2, "VEC2")
        ia = add_acc(add_view(ib, 34963), 5125 if wide else 5123, len(buf.i), "SCALAR")
        prims.append({"attributes": {"POSITION": pa, "NORMAL": na, "TEXCOORD_0": ua}, "indices": ia, "material": mi})
        nodes.append({"mesh": len(prims) - 1, "name": mat["name"]})

    gltf = {
        "asset": {"version": "2.0", "generator": "boc-import-0ad", "copyright": "0 A.D. assets CC-BY-SA 3.0"},
        "scene": 0, "scenes": [{"nodes": list(range(len(nodes)))}],
        "nodes": nodes, "meshes": [{"primitives": [p]} for p in prims],
        "materials": materials, "accessors": acc, "bufferViews": views,
        "buffers": [{"byteLength": 0}],
    }
    if images:
        gltf["images"] = images
        gltf["textures"] = texs
    js = json.dumps(gltf, separators=(",", ":")).encode()
    js += b" " * ((4 - len(js) % 4) % 4)
    blob.extend(b"\x00" * ((4 - len(blob) % 4) % 4))
    gltf["buffers"][0]["byteLength"] = len(blob)
    js = json.dumps(gltf, separators=(",", ":")).encode()
    js += b" " * ((4 - len(js) % 4) % 4)
    total = 12 + 8 + len(js) + 8 + len(blob)
    out = bytearray(struct.pack("<III", 0x46546C67, 2, total))
    out += struct.pack("<II", len(js), 0x4E4F534A) + js
    out += struct.pack("<II", len(blob), 0x004E4942) + blob
    path = os.path.join(OUT, name + ".glb")
    open(path, "wb").write(out)
    return len(out)

STYLE_CIV = {
    "west": "romans",
    "norse": "iberians",
    "east": "han",
    "mid": "ptolemies",
    "africa": "kushites",
    "steppe": "seleucids",
}
STYLE_FALLBACK = {
    "west": ("romans", "macedonians", "athenians", "spartans"),
    "norse": ("iberians", "romans", "spartans"),
    "east": ("han", "mauryas", "seleucids"),
    "mid": ("ptolemies", "persians", "seleucids"),
    "africa": ("kushites", "carthaginians", "ptolemies"),
    "steppe": ("seleucids", "persians", "romans"),
}
STYLE_BLD = {
    "tc": ["civic_centre.xml", "civic_center.xml", "civil_centre.xml", "civic_centre_kush.xml"],
    "castle": ["fortress.xml"],
    "house": ["house.xml"],
    "barracks": ["barracks.xml"],
    "range": ["range.xml"],
    "stable": ["stable.xml"],
    "smith": ["blacksmith.xml"],
    "market": ["market.xml"],
    "farmstead": ["farmstead.xml"],
    "storehouse": ["storehouse.xml"],
    "tower": ["scout_tower.xml", "defense_tower.xml"],
    "dock": ["dock.xml"],
    "wall": ["wall_short.xml", "siege_wall_short.xml", "short_wall_short.xml"],
    "gate": ["wall_gate.xml", "gate.xml", "wall_gate_struct.xml", "siege_wall_gate.xml"],
    "temple": ["temple.xml"],
    "wonder": ["wonder.xml"],
    "workshop": ["workshop.xml"],
}

def actor_exists(path):
    dest = os.path.join(CACHE, "actors", path)
    if os.path.exists(dest) and os.path.getsize(dest) > 40:
        return True
    try:
        art("actors/" + path)
        return os.path.getsize(dest) > 40 and b"<actor" in open(dest, "rb").read(200)
    except Exception:
        return False

def style_actor(style, names):
    for folder in STYLE_FALLBACK.get(style, (STYLE_CIV[style],)):
        for name in names:
            path = "structures/%s/%s" % (folder, name)
            if actor_exists(path):
                return path
    return None

def expand_jobs():
    extra = []
    for style in STYLE_CIV:
        for bld, names in STYLE_BLD.items():
            actor = style_actor(style, names)
            if not actor:
                continue
            foot = 3.7 if bld in ("tc", "castle") else 4.6 if bld == "wonder" else 2.8 if bld in ("barracks", "range", "stable", "smith", "market", "temple", "workshop") else 2.9 if bld == "gate" else 0.95 if bld in ("tower", "wall") else 1.9
            extra.append(("%s_%s" % (bld, style), actor, "foot", foot))
    extra += [
        ("spear", "units/romans/infantry_spearman_b.xml", "unit", 1.4),
        ("pike", "units/macedonians/infantry_pikeman_b.xml", "unit", 1.45),
        ("xbow", "units/athenians/infantry_archer_e.xml", "unit", 1.4),
        ("ram", "units/romans/siege_ram.xml", "unit", 1.3),
        ("mangonel", "units/romans/siege_onager.xml", "unit", 1.4),
        ("treb", "units/athenians/siege_rock.xml", "unit", 1.8),
        ("merchant", "structures/romans/merchantman.xml", "ship", 2.0),
        ("fireship", "structures/iberians/fireship.xml", "ship", 1.8),
        ("elephant", "units/mauryas/support_elephant.xml", "animal", 1.7),
        ("bear", "fauna/bear_brown.xml", "animal", 1.2),
        ("boar", "fauna/boar.xml", "animal", 0.85),
        ("wolf", "fauna/wolf.xml", "animal", 0.8),
        ("chicken", "fauna/chicken.xml", "animal", 0.45),
        ("infantry_west", "units/romans/infantry_swordsman_b.xml", "unit", 1.4),
        ("infantry_norse", "units/iberians/infantry_swordsman_b.xml", "unit", 1.4),
        ("infantry_east", "units/han/infantry_swordsman_b.xml", "unit", 1.4),
        ("infantry_mid", "units/ptolemies/infantry_spearman_b.xml", "unit", 1.4),
        ("infantry_africa", "units/carthaginians/infantry_spearman_b.xml", "unit", 1.4),
        ("infantry_steppe", "units/seleucids/infantry_spearman_b.xml", "unit", 1.4),
        ("villager_west", "units/romans/female_citizen.xml", "unit", 1.35),
        ("villager_norse", "units/iberians/female_citizen.xml", "unit", 1.35),
        ("villager_east", "units/han/female_citizen.xml", "unit", 1.35),
        ("villager_mid", "units/ptolemies/female_citizen.xml", "unit", 1.35),
        ("villager_africa", "units/carthaginians/female_citizen.xml", "unit", 1.35),
        ("villager_steppe", "units/seleucids/female_citizen.xml", "unit", 1.35),
        ("galley_east", "structures/han/towership.xml", "ship", 2.2),
        ("galley_mid", "structures/ptolemies/quinquereme.xml", "ship", 2.3),
    ]
    for job in extra:
        if job[0] not in {j[0] for j in JOBS}:
            JOBS.append(job)

def main():
    expand_jobs()
    only = set(sys.argv[1:])
    # drop old generated leaf cards; imported trees carry their own textures
    for old in ("leaf_oak.png", "leaf_pine.png"):
        p = os.path.join(OUT, old)
        if os.path.exists(p):
            os.remove(p)
    for name, actor, kind, target in JOBS:
        if only and name not in only:
            continue
        print("import", name, actor, flush=True)
        try:
            groups = build_model(actor)
        except Exception as e:
            print("  skip", name, e, flush=True)
            continue
        if not groups or all(not b.i for b in groups.values()):
            print("  skip empty", name, flush=True)
            continue
        if kind == "tree" and spread_y(groups, False) > spread_y(groups, True) * 1.08:
            flip_y(groups)
        if kind == "animal":
            stand_animal(groups)
            if name == "sheep":
                flip_y(groups)
        normalize(groups, kind, target)
        # Team colour is a ground ring in the renderer, not a floating cloth plate.
        textures = {}
        for key in list(groups):
            if key in ("team", "_none"):
                continue
            src = art("textures/skins/" + key)
            need_alpha = kind in ("tree",) or "bush" in key or "leaf" in key or key.endswith(".png") and png_has_alpha(src)
            ext = ".png" if need_alpha else ".jpg"
            dest = os.path.join(CACHE, "tex256", key.replace("/", "_") + ext)
            os.makedirs(os.path.dirname(dest), exist_ok=True)
            textures[key] = resize_tex(src, dest)
        size = write_glb(name, groups, textures)
        mn = bounds(groups)
        print("  wrote", name, size, "ymin", round(mn[1], 3), "parts", len(groups), flush=True)

if __name__ == "__main__":
    main()
