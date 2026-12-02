#!/usr/bin/env python3
# usage: edit.py NAME PROMPT -> raw/NAME.png  (edits masters/NAME.png on a green background)
import sys,json,base64,os,time,io,uuid,urllib.request
from PIL import Image
name,prompt=sys.argv[1],sys.argv[2];out=sys.argv[3] if len(sys.argv)>3 else name
src=Image.open(f'masters/{name}.png').convert('RGBA');bg=Image.new('RGBA',src.size,(0,255,0,255));bg.alpha_composite(src)
# pad to square 1024 so the model sees the whole figure with room
s=max(bg.size);sq=Image.new('RGB',(s,s),(0,255,0));sq.paste(bg.convert('RGB'),((s-bg.width)//2,(s-bg.height)//2));sq=sq.resize((1024,1024))
buf=io.BytesIO();sq.save(buf,'PNG');img=buf.getvalue()
key=open(os.path.expanduser('~/.secrets/aigw')).read().strip()
bd='----'+uuid.uuid4().hex;parts=[]
def field(n,v):parts.append(f'--{bd}\r\nContent-Disposition: form-data; name="{n}"\r\n\r\n{v}\r\n'.encode())
field('model','openai/gpt-image-2');field('prompt',prompt);field('size','1024x1024');field('quality','medium');field('n','1')
parts.append(f'--{bd}\r\nContent-Disposition: form-data; name="image"; filename="in.png"\r\nContent-Type: image/png\r\n\r\n'.encode()+img+b'\r\n')
parts.append(f'--{bd}--\r\n'.encode());body=b''.join(parts)
req=urllib.request.Request('https://ai-gateway.vercel.sh/v1/images/edits',data=body,headers={'Authorization':'Bearer '+key,'Content-Type':'multipart/form-data; boundary='+bd})
for att in range(3):
  try:r=json.load(urllib.request.urlopen(req,timeout=240));break
  except Exception as e:
    print('ERR',out,e,getattr(e,'read',lambda:b'')()[:300],file=sys.stderr)
    if att==2:sys.exit(1)
    time.sleep(5)
d=r['data'][0];b=d.get('b64_json') or base64.b64encode(urllib.request.urlopen(d['url']).read()).decode()
os.makedirs('raw2',exist_ok=True);open(f'raw2/{out}.png','wb').write(base64.b64decode(b));print('ok',out,r.get('usage',''))
