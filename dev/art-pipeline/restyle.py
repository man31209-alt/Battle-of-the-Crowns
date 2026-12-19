#!/usr/bin/env python3
# usage: restyle.py NAME [NAME...]   — repaints art/NAME.webp in the natural look and writes artn/NAME.webp at the SAME size
# and position, so artmeta.json and framemeta.json stay valid. Raw results go to $RAWN (default /tmp/claude-0/aiart/rawn).
# Appends one line per painting to $RAWN/log.jsonl: {"n":name,"iou":mask overlap with the old painting,"blue":[old,new]}.
import sys,json,base64,os,time,io,uuid,urllib.request,numpy as np
from PIL import Image,ImageFilter
ROOT=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..'))
RAWN=os.environ.get('RAWN','/tmp/claude-0/aiart/rawn');os.makedirs(RAWN,exist_ok=True);os.makedirs(ROOT+'/artn',exist_ok=True)
LOOK=(" so that it looks like an in-game 3D model from a modern open-source historical real-time strategy game: believable solid forms, clean realistic materials and textures, "
 "natural slightly muted earthy colours, and hard low afternoon sunlight from the upper left, so the surfaces facing the upper left are bright and the right and lower sides are clearly in shade, with deep shadow under overhangs.")
KEEP=(" Keep EXACTLY the same subject, design, pose, facing direction, size and position in the frame, and the same outline. "
 "Every piece of royal blue cloth, paint, banner or flag must stay the same vivid pure royal blue. "
 "Keep the background a solid flat pure green (#00FF00) with no ground, no cast shadow on the background, no text and no border.")
def prompt(n):
  if n.startswith('t_'): return ("This is a seamless ground or surface texture seen from directly above, from a historical strategy game. Repaint the SAME surface with the same colours and the same scale of detail so that it looks like natural photographic terrain from a modern 3D strategy game: fine realistic detail, natural slightly muted colours, flat even light, no strong shadows, no objects, no text. It must still fill the whole image edge to edge.")
  if n.startswith('b_'): return ("This is an isometric building sprite from a historical real-time strategy game, on a pure green background. Repaint the SAME building"+LOOK+
    " If the building stands on a separate paved stone slab, plinth or square base platform, remove that slab so the walls meet bare ground directly; keep the building's own yards, fences, fields, steps, jetties and props."+KEEP)
  if n.startswith('u_') or n.startswith('a_'): return ("This is a unit sprite from a historical real-time strategy game, on a pure green background. Repaint the SAME figure, animal, vehicle, ship or aircraft"+LOOK+KEEP)
  return ("This is an isometric scenery sprite (a tree, rock, mineral deposit, ruin or other map object) from a historical real-time strategy game, on a pure green background. Repaint the SAME object"+LOOK+KEEP)
def edit(png,p):
  key=open(os.path.expanduser('~/.secrets/aigw')).read().strip();bd='----'+uuid.uuid4().hex;parts=[]
  def field(k,v):parts.append(f'--{bd}\r\nContent-Disposition: form-data; name="{k}"\r\n\r\n{v}\r\n'.encode())
  field('model','openai/gpt-image-2');field('prompt',p);field('size','1024x1024');field('quality','medium');field('n','1')
  parts.append(f'--{bd}\r\nContent-Disposition: form-data; name="image"; filename="in.png"\r\nContent-Type: image/png\r\n\r\n'.encode()+png+b'\r\n');parts.append(f'--{bd}--\r\n'.encode())
  req=urllib.request.Request('https://ai-gateway.vercel.sh/v1/images/edits',data=b''.join(parts),headers={'Authorization':'Bearer '+key,'Content-Type':'multipart/form-data; boundary='+bd})
  for att in range(3):
    try:
      r=json.load(urllib.request.urlopen(req,timeout=280));d=r['data'][0]
      return base64.b64decode(d['b64_json']) if d.get('b64_json') else urllib.request.urlopen(d['url']).read()
    except Exception as e:
      print('ERR',e,getattr(e,'read',lambda:b'')()[:200],file=sys.stderr)
      if att==2: raise
      time.sleep(8)
def key_green(im):
  a=np.asarray(im.convert('RGB')).astype(np.float32);r,g,b=a[...,0],a[...,1],a[...,2];mx=np.maximum(r,b);green=g-mx
  alpha=np.clip(1-(green/255.0-0.5)/0.28,0,1);alpha[(g<170)]=1;spill=np.clip(green,0,None);g2=np.where(spill>0,mx+spill*0.15,g)
  A=Image.fromarray((alpha*255).astype(np.uint8)).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(0.6))
  o=Image.fromarray(np.clip(np.dstack([r,np.minimum(g,g2),b]),0,255).astype(np.uint8)).convert('RGBA');o.putalpha(A);return o
def blue(im):
  a=np.asarray(im.convert('RGBA')).astype(np.int32);m=(a[...,3]>80);n=max(1,m.sum());return round(float(((a[...,2]>a[...,0]+40)&(a[...,2]>a[...,1]+25)&m).sum())/n,3)
def one(n):
  out=f'{ROOT}/artn/{n}.webp'
  if os.path.exists(out): return
  src=Image.open(f'{ROOT}/art/{n}.webp');raw=f'{RAWN}/{n}.png'
  if n.startswith('t_'):
    q=src.convert('RGB');half=(q.width//2,q.height//2);tile=q.crop((0,0,half[0],half[1])) if q.width>=1024 else q
    if not os.path.exists(raw):
      buf=io.BytesIO();tile.resize((1024,1024),Image.LANCZOS).save(buf,'PNG');open(raw,'wb').write(edit(buf.getvalue(),prompt(n)))
    im=Image.open(raw).convert('RGB').resize(tile.size,Image.LANCZOS)
    if q.width>=1024:
      t=Image.new('RGB',q.size);t.paste(im,(0,0));t.paste(im.transpose(Image.FLIP_LEFT_RIGHT),(half[0],0));t.paste(im.transpose(Image.FLIP_TOP_BOTTOM),(0,half[1]));t.paste(im.transpose(Image.ROTATE_180),half);im=t
    im.save(out,quality=85);rec={'n':n,'iou':1,'blue':[0,0]}
  else:
    src=src.convert('RGBA');w,h=src.size;k=min(880/w,880/h);W2,H2=max(1,round(w*k)),max(1,round(h*k));x0,y0=(1024-W2)//2,(1024-H2)//2
    if not os.path.exists(raw):
      cv=Image.new('RGBA',(1024,1024),(0,255,0,255));cv.alpha_composite(src.resize((W2,H2),Image.LANCZOS),(x0,y0));buf=io.BytesIO();cv.convert('RGB').save(buf,'PNG')
      open(raw,'wb').write(edit(buf.getvalue(),prompt(n)))
    o=key_green(Image.open(raw).resize((1024,1024))).crop((x0,y0,x0+W2,y0+H2)).resize((w,h),Image.LANCZOS)
    A=np.asarray(src)[...,3]>40;Bm=np.asarray(o)[...,3]>40;iou=float((A&Bm).sum())/max(1,(A|Bm).sum())
    o.save(out,'WEBP',quality=88,method=6);rec={'n':n,'iou':round(iou,3),'blue':[blue(src),blue(o)]}
  with open(RAWN+'/log.jsonl','a') as f: f.write(json.dumps(rec)+'\n')
  print('ok',rec)
for n in sys.argv[1:]:
  try: one(n)
  except Exception as e: print('FAIL',n,str(e)[:160])
