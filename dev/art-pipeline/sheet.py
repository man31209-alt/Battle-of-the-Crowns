import sys
from PIL import Image,ImageDraw
names=sys.argv[2:];out=sys.argv[1]
ims=[Image.open(f'/home/claude/aiart/masters/{n}.png') for n in names]
H=300;cells=[]
for im in ims:
    s=H/im.size[1];im=im.resize((int(im.size[0]*s),H),Image.LANCZOS)
    if im.size[0]>420: s=420/im.size[0];im=im.resize((420,int(H*s)),Image.LANCZOS)
    cells.append(im)
W=sum(max(c.size[0],200)+30 for c in cells)+30
sh=Image.new('RGB',(W,H+60),(104,140,56));x=30
for n,c in zip(names,cells):
    sh.paste(c,(x,30+H-c.size[1]),c);x+=max(c.size[0],200)+30
sh.save(out);print(out,sh.size)
