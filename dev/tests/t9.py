from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':900,'height':600},device_scale_factor=2)
    pg.on('pageerror',lambda e:print('ERR',e))
    pg.goto('http://localhost:8765/index.html');pg.wait_for_timeout(800)
    pg.evaluate("""()=>{const B=__boc;B.newGame('west',1,false);B.setRun(true);document.querySelector('#title').hidden=true;
     const tc=B.blds.find(b=>b.o===0&&b.type==='tc');const types=['villager','villager','villager','villager','militia','spear','archer','xbow','champ','scout','knight','ram','treb'];
     types.forEach((t,k)=>{const u=B.mkUnit(t,k%5===4?1:0,tc.x+5+k*.9,tc.y+6-k*.9);u.face=1});
     const vs=B.units.filter(u=>u.type==='villager'&&u.x>tc.x+4);if(vs[1]){vs[1].task={k:'gather',rt:'wood',tx:0,ty:0};vs[1].carry=5;vs[1].ct='wood'}
     B.cam.z=2.1;B.centerOn(tc.x+9.5,tc.y+3.2);}""")
    pg.wait_for_timeout(1200)
    pg.screenshot(path='/home/claude/shots/units.png')
    b.close()
