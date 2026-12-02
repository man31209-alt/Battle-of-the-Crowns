#!/usr/bin/env python3
# usage: proc.py SRC NAME KIND   (KIND: b = building, u = unit/animal/ship)
import sys, numpy as np
from PIL import Image, ImageFilter
src,name,kind=sys.argv[1],sys.argv[2],sys.argv[3]
if kind=='t':
  im=Image.open(src).convert('RGB');im.save(f'/home/claude/aiart/masters/{name}.png');im=im.resize((512,512),Image.LANCZOS)
  t=Image.new('RGB',(1024,1024));t.paste(im,(0,0));t.paste(im.transpose(Image.FLIP_LEFT_RIGHT),(512,0));t.paste(im.transpose(Image.FLIP_TOP_BOTTOM),(0,512));t.paste(im.transpose(Image.ROTATE_180),(512,512))
  t.save(f'/home/claude/battle-of-the-crowns/art/{name}.webp',quality=85);print(name,'texture');sys.exit(0)
if kind=='i':
  im=Image.open(src).convert('RGB');im.save(f'/home/claude/aiart/masters/{name}.png');im=im.resize((1280,round(im.height*1280/im.width)),Image.LANCZOS);im.save(f'/home/claude/battle-of-the-crowns/art/{name}.webp',quality=82);print(name,'interior',im.size);sys.exit(0)
im=Image.open(src).convert('RGB');a=np.asarray(im).astype(np.float32)
r,g,b=a[...,0],a[...,1],a[...,2];mx=np.maximum(r,b)
green=g-mx
# key: strong pure green -> transparent, with a soft edge
score=green/255.0
alpha=np.clip(1-(score-0.5)/0.28,0,1)
alpha[(g<170)]=1  # foliage, grass and turf stay solid; only the bright key green goes
# despill green fringe
spill=np.clip(green,0,None);g2=np.where(spill>0,mx+spill*0.15,g)
rgb=np.dstack([r,np.minimum(g,g2),b])
A=Image.fromarray((alpha*255).astype(np.uint8)).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(0.6))
out=Image.fromarray(np.clip(rgb,0,255).astype(np.uint8)).convert('RGBA');out.putalpha(A)
# drop tiny islands: crop to bbox of solid alpha
bb=Image.fromarray(((np.asarray(A)>40)*255).astype(np.uint8)).getbbox();out=out.crop(bb)
out.save(f'/home/claude/aiart/masters/{name}.png')
W=640 if kind=='b' else 256
if kind=='b': s=min(1,W/out.size[0])
else: s=min(1,W/out.size[1])
sm=out.resize((max(1,int(out.size[0]*s)),max(1,int(out.size[1]*s))),Image.LANCZOS)
sm.save(f'/home/claude/battle-of-the-crowns/art/{name}.webp','WEBP',quality=88,method=6)
print(name,out.size,'->',sm.size)
