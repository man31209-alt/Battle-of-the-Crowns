#!/usr/bin/env python3
"""Render HUD build icons from the converted GLB models."""
import os, subprocess
from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "art")
ICONS = [f for f in os.listdir(OUT) if f.startswith("i_") and f.endswith(".webp")]

HTML = """<!doctype html><html><body>
<script type="importmap">{"imports":{"three":"/lib/three.module.min.js"}}</script>
<script type="module">
import * as THREE from 'three';
import { GLTFLoader } from '/lib/GLTFLoader.js';
const renderer = new THREE.WebGLRenderer({antialias:true, alpha:true, preserveDrawingBuffer:true});
renderer.setSize(128,128); renderer.setClearColor(0x000000, 0);
document.body.appendChild(renderer.domElement);
const loader = new GLTFLoader();
window.renderIcon = (url) => new Promise((resolve, reject) => {
  loader.load(url, g => {
    const scene = new THREE.Scene();
    scene.add(new THREE.HemisphereLight(0xfff2d8, 0x445533, 1.15));
    const sun = new THREE.DirectionalLight(0xffe2b0, 1.35); sun.position.set(3,5,2); scene.add(sun);
    const root = g.scene; scene.add(root);
    const box = new THREE.Box3().setFromObject(root);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    root.position.sub(center);
    const span = Math.max(size.x, size.y, size.z, 0.5);
    const cam = new THREE.PerspectiveCamera(32, 1, 0.05, 40);
    cam.position.set(span*1.15, span*0.95, span*1.15);
    cam.lookAt(0, size.y*0.05, 0);
    renderer.render(scene, cam);
    resolve(renderer.domElement.toDataURL('image/png'));
  }, undefined, reject);
});
window.__ready = 1;
</script></body></html>
"""

def model_for(icon):
    name = icon[2:-5]
    if name.startswith("lift") or name.startswith("tourney"):
        return None
    cand = name
    if os.path.exists(os.path.join(ROOT, "art", "models", cand + ".glb")):
        return cand
    if "_" not in name:
        for style in ("west", "norse", "east", "mid"):
            if os.path.exists(os.path.join(ROOT, "art", "models", name + "_" + style + ".glb")):
                return name + "_" + style
    return None

def main():
    page_path = os.path.join(ROOT, "icon_studio_tmp.html")
    open(page_path, "w").write(HTML)
    try:
        with sync_playwright() as p:
            browser = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox","--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"])
            page = browser.new_page(viewport={"width": 160, "height": 160})
            page.goto("http://127.0.0.1:8765/icon_studio_tmp.html", wait_until="domcontentloaded")
            page.wait_for_function("() => window.__ready===1 && window.renderIcon", timeout=20000)
            done = 0
            for icon in sorted(ICONS):
                model = model_for(icon)
                if not model:
                    print("skip", icon)
                    continue
                data = page.evaluate("(url) => window.renderIcon(url)", "/art/models/%s.glb" % model)
                raw = data.split(",", 1)[1]
                png = os.path.join("/tmp", icon + ".png")
                open(png, "wb").write(__import__("base64").b64decode(raw))
                dest = os.path.join(OUT, icon)
                subprocess.check_call(["ffmpeg", "-y", "-i", png, dest], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
                done += 1
                print("icon", icon, model)
            print("rendered", done)
            browser.close()
    finally:
        if os.path.exists(page_path):
            os.remove(page_path)

if __name__ == "__main__":
    main()
