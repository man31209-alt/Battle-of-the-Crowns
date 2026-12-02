from playwright.sync_api import sync_playwright
from PIL import Image
shots=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':844,'height':390},device_scale_factor=1.5)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('http://localhost:8765/');pg.wait_for_timeout(2500)
    def snap(n):pg.wait_for_timeout(700);pg.screenshot(path=f'shots/s_{n}.png');shots.append(n)
    snap('title')
    for btn,n in [('setupBtn','setup'),('campBtn','camp'),('cqBtn','conquest'),('dailyBtn','daily'),('missBtn','missions'),('csBtn','designer'),('kgBtn','kingdom'),('helpBtn','help'),('achBtn','ach'),('setBtn','settings'),('encBtn','encyc')]:
        try:
            pg.evaluate("document.querySelectorAll('.screen').forEach(e=>e.hidden=true);document.getElementById('title').hidden=false")
            pg.click('#'+btn,timeout=3000);snap(n)
        except Exception as e:print('fail',btn,str(e)[:80])
    print('ERR',errs[:5]);b.close()
ims=[Image.open(f'shots/s_{n}.png') for n in shots];w,h=ims[0].width//3,ims[0].height//3
o=Image.new('RGB',(w*4,h*((len(ims)+3)//4)))
for i,im in enumerate(ims):o.paste(im.resize((w,h)),((i%4)*w,(i//4)*h))
o.save('shots/screens.png');print(shots)
