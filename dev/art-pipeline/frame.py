#!/usr/bin/env python3
# usage: frame.py BASE OUT "PROMPT"  — edits the BASE painting into a new pose, keeps its scale, saves art/OUT.webp + offset metadata
import sys,json,base64,os,time,io,uuid,urllib.request,numpy as np
from PIL import Image,ImageFilter
base,out,prompt=sys.argv[1],sys.argv[2],sys.argv[3]
m=Image.open(f'masters/{base}.png').convert('RGBA');w,h=m.size
S=int(max(w,h)*1.9);cv=Image.new('RGB',(S,S),(0,255,0));x0=(S-w)//2;y0=int(S*.86)-h
bg=Image.new('RGBA',m.size,(0,255,0,255));bg.alpha_composite(m);cv.paste(bg.convert('RGB'),(x0,y0))
f=1024/S;sq=cv.resize((1024,1024),Image.LANCZOS);buf=io.BytesIO();sq.save(buf,'PNG')
raw=f'raw3/{out}.png'
if not os.path.exists(raw):
  key=open(os.path.expanduser('~/.secrets/aigw')).read().strip();bd='----'+uuid.uuid4().hex;parts=[]
  def field(n,v):parts.append(f'--{bd}\r\nContent-Disposition: form-data; name="{n}"\r\n\r\n{v}\r\n'.encode())
  field('model','openai/gpt-image-2');field('prompt',prompt);field('size','1024x1024');field('quality','medium');field('n','1')
  parts.append(f'--{bd}\r\nContent-Disposition: form-data; name="image"; filename="in.png"\r\nContent-Type: image/png\r\n\r\n'.encode()+buf.getvalue()+b'\r\n');parts.append(f'--{bd}--\r\n'.encode())
  req=urllib.request.Request('https://ai-gateway.vercel.sh/v1/images/edits',data=b''.join(parts),headers={'Authorization':'Bearer '+key,'Content-Type':'multipart/form-data; boundary='+bd})
  for att in range(3):
    try:r=json.load(urllib.request.urlopen(req,timeout=240));break
    except Exception as e:
      print('ERR',out,e,getattr(e,'read',lambda:b'')()[:300],file=sys.stderr)
      if att==2:sys.exit(1)
      time.sleep(5)
  d=r['data'][0];b=d.get('b64_json') or base64.b64encode(urllib.request.urlopen(d['url']).read()).decode()
  os.makedirs('raw3',exist_ok=True);open(raw,'wb').write(base64.b64decode(b))
im=Image.open(raw).convert('RGB');a=np.asarray(im).astype(np.float32);r_,g,b_=a[...,0],a[...,1],a[...,2];mx=np.maximum(r_,b_);green=g-mx
alpha=np.clip(1-(green/255.0-0.5)/0.28,0,1);alpha[(g<170)]=1;spill=np.clip(green,0,None);g2=np.where(spill>0,mx+spill*0.15,g)
A=Image.fromarray((alpha*255).astype(np.uint8)).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(0.6))
o=Image.fromarray(np.clip(np.dstack([r_,np.minimum(g,g2),b_]),0,255).astype(np.uint8)).convert('RGBA');o.putalpha(A)
bb=Image.fromarray(((np.asarray(A)>40)*255).astype(np.uint8)).getbbox();o=o.crop(bb)
o.save(f'masters/{out}.png')
# match the base webp's pixel scale: base webp height / base height in 1024-space
bw=Image.open(f'/home/claude/battle-of-the-crowns/art/{base}.webp');k=bw.height/(h*f)
sm=o.resize((max(1,round(o.width*k)),max(1,round(o.height*k))),Image.LANCZOS);sm.save(f'/home/claude/battle-of-the-crowns/art/{out}.webp','WEBP',quality=88,method=6)
# offset of the frame's top-left from the base sprite's top-left, in base webp pixels; plus base size for sanity
dx=(bb[0]-x0*f)*k;dy=(bb[1]-y0*f)*k
fm='/home/claude/v2/framemeta.json';M=json.load(open(fm)) if os.path.exists(fm) else {}
M[out]=[round(dx,1),round(dy,1)]
import fcntl
with open(fm+'.lock','w') as L:
  fcntl.flock(L,fcntl.LOCK_EX);M2=json.load(open(fm)) if os.path.exists(fm) else {};M2[out]=M[out];json.dump(M2,open(fm,'w'))
print('ok',out,sm.size,M[out])
