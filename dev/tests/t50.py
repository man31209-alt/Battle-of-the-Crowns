from playwright.sync_api import sync_playwright
import sys
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    for vw,vh,name in [(844,390,'land'),(390,844,'port')]:
        pg=b.new_page(viewport={'width':vw,'height':vh},device_scale_factor=2,has_touch=True)
        pg.on('pageerror',lambda e:print('PAGEERR',e))
        pg.goto('http://localhost:8765/index.html');pg.wait_for_timeout(1200)
        pg.evaluate("document.querySelector('#setupScr').hidden=false");pg.click('#newBtn');pg.wait_for_timeout(4000)
        pg.evaluate("""()=>{const B=__boc;const tc=B.blds.find(b=>b.o===0&&b.type==='tc');const us=[];for(let k=0;k<4;k++){const u=B.mkUnit('spear',0,tc.x+6+k*.6,tc.y+6);u.hp=100;us.push(u)}B.setSel(us.map(u=>u.id))}""")
        pg.wait_for_timeout(500)
        # long press group 1 to save
        bb=pg.query_selector('#groups [data-g="0"]').bounding_box()
        pg.mouse.move(bb['x']+10,bb['y']+10);pg.mouse.down();pg.wait_for_timeout(700);pg.mouse.up();pg.wait_for_timeout(300)
        pg.evaluate("()=>__boc.setSel([])");pg.click('#groups [data-g="0"]');pg.wait_for_timeout(300)
        print(name,'group sel',pg.evaluate("()=>__boc.sel().length"),'S.groups',pg.evaluate("()=>JSON.stringify(__boc.S.groups.map(g=>g.length))"))
        pg.click('#spdBtn');pg.click('#pauseBtn');pg.wait_for_timeout(300)
        pg.evaluate("()=>{const B=__boc;const tc=B.blds.find(b=>b.o===0&&b.type==='tc');const e=B.mkUnit('archer',1,tc.x+7,tc.y+7);e.hp=40;}")
        pg.click('#pausedBar');pg.wait_for_timeout(2500)
        print(name,'speed',pg.evaluate("()=>__boc.S.speed"),'alert hidden',pg.evaluate("()=>document.getElementById('alertBtn').hidden"))
        pg.screenshot(path=f'/home/claude/shots/hud_{name}.png')
        pg.close()
    b.close()
