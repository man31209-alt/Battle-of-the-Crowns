from playwright.sync_api import sync_playwright
from PIL import Image
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':600,'height':340},device_scale_factor=2)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('http://localhost:8765/');pg.wait_for_timeout(1200)
    pg.evaluate("()=>{__boc.newGame({civ:'japanese',map:'mainland',size:'s',rivals:1,diff:1,peace:1,vmode:'conquest',res:'high',pop:200,seasons:0},false);document.getElementById('title').hidden=true;document.getElementById('hud').hidden=false;__boc.setRun(true)}")
    pg.evaluate("""()=>{const B=__boc;const tc=B.blds.find(b=>b.o===0&&b.type==='tc');window._tc=tc;
      const L=['samurai','spear','knight','villager','archer'];window._g=[];for(let k=0;k<L.length;k++){const u=B.mkUnit(L[k],0,tc.x+4,tc.y+4+k*1.3);_g.push(u)}
      B.moveTo(_g,tc.x+14,tc.y+8)}""")
    pg.evaluate("document.querySelector('#toasts').innerHTML='';document.querySelectorAll('.screen').forEach(e=>e.hidden=true)")
    fr=[]
    for i in range(8):
        pg.evaluate("(()=>{const B=__boc;B.cam.z=2.6;const u=_g[0];B.centerOn(u.x+.3,u.y+1.8)})()");pg.wait_for_timeout(110)
        pg.screenshot(path=f'shots/walk_{i}.png');fr.append(Image.open(f'shots/walk_{i}.png').convert('RGB'))
    fr[0].save('shots/walk.gif',save_all=True,append_images=fr[1:],duration=110,loop=0)
    s=Image.new('RGB',(fr[0].width*4//2,fr[0].height*2//2));
    for i,f in enumerate(fr[:4]):s.paste(f.resize((f.width//2,f.height//2)),((i%2)*f.width//2,(i//2)*f.height//2))
    s.save('shots/walk_sheet.png');print('ERR',errs[:3]);b.close()
