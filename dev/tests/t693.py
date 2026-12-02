from playwright.sync_api import sync_playwright
from PIL import Image
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':844,'height':390},device_scale_factor=1.5)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('http://localhost:8765/');pg.wait_for_timeout(1500)
    pg.evaluate("()=>{__boc.newGame({civ:'french',map:'mainland',size:'s',rivals:1,diff:1,peace:1,vmode:'conquest',res:'high',pop:200,seasons:0},false);document.getElementById('title').hidden=true;document.getElementById('hud').hidden=false;__boc.setRun(true)}")
    pg.wait_for_timeout(2500)
    pg.evaluate("__boc.tourn('joust')");pg.wait_for_timeout(1300);pg.screenshot(path='shots/t_joust.png')
    pg.evaluate("document.getElementById('tourScr').hidden=true;__boc.tourn('arch')");pg.wait_for_timeout(1500);pg.screenshot(path='shots/t_arch.png')
    pg.evaluate("document.getElementById('tourScr').hidden=true");pg.click('#pauseBtn');pg.wait_for_timeout(300)
    # folk: build houses+roads and run time
    pg.evaluate("""()=>{const B=__boc;const tc=B.blds.find(b=>b.o===0&&b.type==='tc');window._tc=tc;for(let k=0;k<12;k++){try{B.mkBld('road',0,tc.x-1+k,tc.y+6,true)}catch(e){}}for(const [dx,dy] of [[0,7],[3,7],[6,7],[1,3]]){try{B.mkBld('house',0,tc.x+dx,tc.y+dy+1,true)}catch(e){}}B.fast(120);B.cam.z=1.8;B.centerOn(tc.x+4,tc.y+7)}""")
    pg.wait_for_timeout(2500);pg.screenshot(path='shots/t_folk.png')
    print('ERR',errs[:3]);b.close()
a=[Image.open(f'shots/{n}.png') for n in ['t_joust','t_arch','t_folk']];w,h=a[0].width//2,a[0].height//2
o=Image.new('RGB',(w*3,h))
for i,im in enumerate(a):o.paste(im.resize((w,h)),(i*w,0))
o.save('shots/t_trio.png')
