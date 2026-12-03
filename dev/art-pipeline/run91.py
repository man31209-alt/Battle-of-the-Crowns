import json,subprocess,os,sys
from concurrent.futures import ThreadPoolExecutor
J=json.load(open('man91.json'))
def go(j):
    n,p=j
    if os.path.exists(f'raw/{n}.png'):return n+' have'
    for k in range(3):
        r=subprocess.run(['python3','-I','gen.py',n,p],capture_output=True,text=True)
        if os.path.exists(f'raw/{n}.png'):return 'ok '+n
    return 'FAIL '+n+' '+(r.stdout+r.stderr)[-200:]
with ThreadPoolExecutor(8) as ex:
    for r in ex.map(go,J):print(r,flush=True)
