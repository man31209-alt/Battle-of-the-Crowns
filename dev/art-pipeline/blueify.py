#!/usr/bin/env python3
# usage: blueify.py NAME...  -- brightens dark navy cloth in art/NAME.webp to royal blue so the game's team recolour picks it up
import sys, colorsys, numpy as np
from PIL import Image
A = '/home/user/battle-of-the-crowns/art/'
for n in sys.argv[1:]:
    im = Image.open(A + n + '.webp').convert('RGBA'); a = np.asarray(im).astype(np.float32) / 255
    r, g, b, al = a[..., 0], a[..., 1], a[..., 2], a[..., 3]
    mx = np.maximum(np.maximum(r, g), b); mn = np.minimum(np.minimum(r, g), b); dl = mx - mn
    L = (mx + mn) / 2
    with np.errstate(divide='ignore', invalid='ignore'):
        S = np.where(L > .5, dl / (2 - mx - mn), dl / (mx + mn)); H = ((r - g) / dl + 4) / 6
    S = np.nan_to_num(S); H = np.nan_to_num(H)
    game = (mx == b) & (dl >= .12) & (H >= .53) & (H <= .72) & (S >= .25) & (al > .08)   # what the game recolours now
    navy = (mx == b) & (dl >= .035) & (H >= .5) & (H <= .75) & (S >= .14) & (al > .08) & (L < .5)  # dark blue cloth
    before = game.sum() / max(1, (al > .08).sum())
    # remap navy pixels: keep shading, lift lightness and saturation into the royal-blue range
    nL = np.clip(.16 + L * 1.25, 0, .62); nS = np.clip(np.maximum(S, .62), 0, 1); nH = np.full_like(H, .612)
    q = np.where(nL < .5, nL * (1 + nS), nL + nS - nL * nS); p = 2 * nL - q
    def hf(t):
        t = (t + 1) % 1
        return np.where(t < 1 / 6, p + (q - p) * 6 * t, np.where(t < .5, q, np.where(t < 2 / 3, p + (q - p) * (2 / 3 - t) * 6, p)))
    out = a.copy()
    for k, t in enumerate([nH + 1 / 3, nH, nH - 1 / 3]):
        out[..., k] = np.where(navy, hf(t), a[..., k])
    r, g, b = out[..., 0], out[..., 1], out[..., 2]
    mx = np.maximum(np.maximum(r, g), b); mn = np.minimum(np.minimum(r, g), b); dl = mx - mn; L = (mx + mn) / 2
    with np.errstate(divide='ignore', invalid='ignore'):
        S = np.nan_to_num(np.where(L > .5, dl / (2 - mx - mn), dl / (mx + mn))); H = np.nan_to_num(((r - g) / dl + 4) / 6)
    after = ((mx == b) & (dl >= .12) & (H >= .53) & (H <= .72) & (S >= .25) & (al > .08)).sum() / max(1, (al > .08).sum())
    Image.fromarray((np.clip(out, 0, 1) * 255).astype(np.uint8), 'RGBA').save(A + n + '.webp', 'WEBP', quality=90, method=6)
    print(n, 'team-colour share %.0f%% -> %.0f%%' % (before * 100, after * 100))
