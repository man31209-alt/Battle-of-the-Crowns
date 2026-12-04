#!/usr/bin/env python3
# gopen.py NAME : put raw2/NAME_open.png back on the canvas of masters/NAME.png and write both art files at one scale
import sys, numpy as np
from PIL import Image, ImageFilter
n=sys.argv[1]; M=Image.open(f'masters/{n}.png'); mw,mh=M.size; s=max(mw,mh)
im=Image.open(f'raw2/{n}_open.png').convert('RGB').resize((s,s),Image.LANCZOS).crop(((s-mw)//2,(s-mh)//2,(s-mw)//2+mw,(s-mh)//2+mh))
a=np.asarray(im).astype(np.float32); r,g,b=a[...,0],a[...,1],a[...,2]; mx=np.maximum(r,b); green=g-mx
alpha=np.clip(1-(green/255.0-0.5)/0.28,0,1); alpha[g<170]=1
spill=np.clip(green,0,None); g2=np.where(spill>0,mx+spill*0.15,g)
A=Image.fromarray((alpha*255).astype(np.uint8)).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(0.6))
out=Image.fromarray(np.clip(np.dstack([r,np.minimum(g,g2),b]),0,255).astype(np.uint8)).convert('RGBA'); out.putalpha(A)
out.save(f'masters/{n}_open.png')
w=640; h=round(mh*w/mw)
for nm,i in ((n,M),(n+'_open',out)): i.resize((w,h),Image.LANCZOS).save(f'/home/user/battle-of-the-crowns/art/{nm}.webp',quality=88,method=6)
print(n,(w,h))
