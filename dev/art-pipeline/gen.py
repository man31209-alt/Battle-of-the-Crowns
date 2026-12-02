#!/usr/bin/env python3
# usage: gen.py NAME [PROMPT]   — paints NAME via AI Gateway, saves raw to raw/NAME.png
import sys,json,base64,urllib.request,os,time
name=sys.argv[1]
if len(sys.argv)>2: prompt=sys.argv[2]
else: prompt={a['name']:a['prompt'] for a in json.load(open('/home/claude/aiart/manifest.json'))}[name]
kind='i' if name.startswith('i_') else 't' if name.startswith('t_') else 'x'
size='1536x1024' if kind=='i' else '1024x1024'
key=open(os.path.expanduser('~/.secrets/aigw')).read().strip()
body=json.dumps({'model':'openai/gpt-image-2','prompt':prompt,'n':1,'size':size,'quality':'medium','output_format':'jpeg' if kind in('i','t') else 'png'}).encode()
req=urllib.request.Request('https://ai-gateway.vercel.sh/v1/images/generations',data=body,headers={'Authorization':'Bearer '+key,'Content-Type':'application/json'})
for att in range(3):
  try:
    r=json.load(urllib.request.urlopen(req,timeout=240));break
  except Exception as e:
    msg=getattr(e,'read',lambda:b'')()[:300];print('ERR',name,e,msg,file=sys.stderr)
    if att==2: sys.exit(1)
    time.sleep(5)
d=r['data'][0];b=d.get('b64_json')
if not b and d.get('url'): b=base64.b64encode(urllib.request.urlopen(d['url']).read()).decode()
os.makedirs('raw',exist_ok=True);ext='jpg' if kind in('i','t') else 'png'
open(f'raw/{name}.{ext}','wb').write(base64.b64decode(b));print('ok',name)
