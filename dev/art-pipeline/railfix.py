#!/usr/bin/env python3
# Trains must sit exactly on the isometric track: shear each train painting (vertically, so uprights stay upright)
# until its wheel line slopes 1 in 2. usage: railfix.py MASTERS_DIR ART_DIR NAME...
import sys,numpy as np
from PIL import Image
md,ad=sys.argv[1],sys.argv[2]
def slope(a):
    # the wheel line is the longest edge of the lower convex hull of the silhouette
    pts=[]
    for x in range(0,a.shape[1],2):
        col=np.where(a[:,x])[0]
        if len(col):pts.append((x,-int(col[-1])))
    hull=[]
    for q in pts:
        while len(hull)>=2 and (hull[-1][0]-hull[-2][0])*(q[1]-hull[-2][1])-(hull[-1][1]-hull[-2][1])*(q[0]-hull[-2][0])<=0:hull.pop()
        hull.append(q)
    best=max(zip(hull,hull[1:]),key=lambda e:(e[1][0]-e[0][0])**2+(e[1][1]-e[0][1])**2)
    return -(best[1][1]-best[0][1])/(best[1][0]-best[0][0])
for n in sys.argv[3:]:
    given=None
    if '=' in n:n,given=n.split('=');given=float(given)  # NAME=slope: the wheel-line slope read off the painting by eye
    im=Image.open(f'{md}/{n}.png').convert('RGBA');m=given if given is not None else slope(np.asarray(im)[...,3]>60);tgt=-.5 if n.endswith('_b') else .5;k=tgt-m
    w,h=im.size;pad=int(abs(k)*w/2)+4;big=Image.new('RGBA',(w,h+2*pad),(0,0,0,0));big.paste(im,(0,pad))
    out=big.transform(big.size,Image.AFFINE,(1,0,0,-k,1,k*w/2),resample=Image.BICUBIC);out=out.crop(out.getbbox())
    m2=slope(np.asarray(out)[...,3]>60);sm=out.resize((round(out.width*256/out.height),256),Image.LANCZOS);sm.save(f'{ad}/{n}.webp','WEBP',quality=88,method=6)
    print(n,'slope %.3f -> %.3f'%(m,m2),sm.size)
