import json,subprocess,os,numpy as np
from PIL import Image
J=json.load(open('man91.json'));A='/home/user/battle-of-the-crowns/art/'
miss=[n for n,_ in J if not os.path.exists(f'raw/{n}.png')];print('missing',miss)
for n,_ in J:
    if os.path.exists(f'raw/{n}.png'):subprocess.run(['python3','-I','proc.py',f'raw/{n}.png',n,'u'],capture_output=True)
heroes=[n for n,_ in J if n.startswith('u_h_') and os.path.exists(A+n+'.webp')]
r=subprocess.run(['python3','-I','blueify.py']+heroes,capture_output=True,text=True);low=[l for l in r.stdout.splitlines() if int(l.split('-> ')[1].rstrip('%'))<12];print('low team colour',low)
p='/home/user/battle-of-the-crowns/dev/src/artmeta.json';M=json.load(open(p))
for n,_ in J:
    if not os.path.exists(A+n+'.webp'):continue
    a=np.asarray(Image.open(A+n+'.webp').convert('RGBA'))[...,3]>60;w=a.sum(1);rows=np.where(w>=w.max()*.22)[0];f=float(round(1-rows[0]/a.shape[0],3))
    if n.startswith('u_spg'):f=.8
    M[n]=max(.8,f)
open(p,'w').write(json.dumps(dict(sorted(M.items()))));print('done',len(heroes))
