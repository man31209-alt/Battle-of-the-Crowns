# body-height fraction for each unit picture, so tall weapons (pikes, spires) don't shrink the person
import os,json,numpy as np
from PIL import Image
M={}
for f in sorted(os.listdir('masters')):
    n=f[:-4]
    if not (n.startswith('u_') or n.startswith('a_')):continue
    a=np.asarray(Image.open('masters/'+f))[...,3]>60
    w=a.sum(1);mx=w.max();rows=np.where(w>=mx*0.22)[0]
    top=rows[0]/a.shape[0]
    M[n]=float(round(1-top,3))
json.dump(M,open('/home/claude/v2/artmeta.json','w'))
print(len(M),{k:v for k,v in M.items() if v<0.9})
