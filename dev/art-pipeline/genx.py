import sys,json,base64,urllib.request,os,time
name,size,prompt=sys.argv[1],sys.argv[2],sys.argv[3]
key=open(os.path.expanduser('~/.secrets/aigw')).read().strip()
body=json.dumps({'model':'openai/gpt-image-2','prompt':prompt,'n':1,'size':size,'quality':'medium','output_format':'png'}).encode()
req=urllib.request.Request('https://ai-gateway.vercel.sh/v1/images/generations',data=body,headers={'Authorization':'Bearer '+key,'Content-Type':'application/json'})
for att in range(3):
  try:
    r=json.load(urllib.request.urlopen(req,timeout=300));break
  except Exception as e:
    print('ERR',name,e,getattr(e,'read',lambda:b'')()[:300],file=sys.stderr)
    if att==2: sys.exit(1)
    time.sleep(5)
d=r['data'][0];b=d.get('b64_json')
if not b and d.get('url'): b=base64.b64encode(urllib.request.urlopen(d['url']).read()).decode()
open(f'raw/{name}.png','wb').write(base64.b64decode(b));print('ok',name)
