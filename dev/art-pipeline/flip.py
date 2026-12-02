import sys
from PIL import Image
for n in sys.argv[1:]:
    for p in [f'/home/claude/aiart/masters/{n}.png',f'/home/claude/battle-of-the-crowns/art/{n}.webp']:
        im=Image.open(p);im=im.transpose(Image.FLIP_LEFT_RIGHT)
        im.save(p,'WEBP',quality=88,method=6) if p.endswith('webp') else im.save(p)
    print('flipped',n)
