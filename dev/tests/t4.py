from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':390,'height':844},device_scale_factor=2,has_touch=True,is_mobile=True)
    pg.on('pageerror',lambda e:print('ERR',e))
    pg.goto('http://localhost:8765/index.html');pg.wait_for_timeout(800)
    pg.evaluate("document.querySelector('#setupScr').hidden=false");pg.tap('#newBtn');pg.wait_for_timeout(600)
    # screen pos of a villager
    def scr(x,y): return pg.evaluate(f"(()=>{{const c=__boc.cam;return [((({x})-({y}))*32-c.x)*c.z,((({x})+({y}))*16-c.y)*c.z]}})()")
    v=pg.evaluate("(()=>{const u=__boc.units.find(u=>u.o===0&&u.type==='villager');return [u.x,u.y,u.id]})()")
    sx,sy=scr(v[0],v[1]);pg.touchscreen.tap(sx,sy-12);pg.wait_for_timeout(200)
    print('sel',pg.evaluate("__boc.sel()"),v[2])
    # nearest explored berry tile
    t=pg.evaluate("(()=>{const S=__boc;for(let r=1;r<12;r++)for(let y=0;y<72;y++)for(let x=0;x<72;x++){}return null})()")
    pos=pg.evaluate("""(()=>{const tc=__boc.blds.find(b=>b.o===0);let best=null,bd=99;for(let y=0;y<72;y++)for(let x=0;x<72;x++){const d=Math.hypot(x-tc.x-2,y-tc.y-2);if(d<bd&&d>2){/*berry*/}}return [tc.x,tc.y]})()""")
    # find berry via render data: use resT via exposing? use evaluate on minimap logic not exposed; instead command move by tapping ground below TC
    tc=pos; gx,gy=scr(tc[0]+2,tc[1]+6); pg.touchscreen.tap(gx,gy);pg.wait_for_timeout(100)
    print('task',pg.evaluate(f"JSON.stringify(__boc.units.find(u=>u.id=={v[2]}).task)"))
    # build house via panel
    pg.wait_for_timeout(400)
    pg.click('[data-a="build:house"]');pg.wait_for_timeout(300)
    hx,hy=scr(tc[0]-3,tc[1]+1);pg.touchscreen.tap(hx,hy);pg.wait_for_timeout(300)
    pg.screenshot(path='/home/claude/shots/place.png')
    pg.click('[data-a="pok"]');pg.wait_for_timeout(300)
    print('blds',pg.evaluate("__boc.blds.filter(b=>b.o===0).map(b=>b.type+':'+b.built).join(',')"))
    print('task',pg.evaluate(f"JSON.stringify(__boc.units.find(u=>u.id=={v[2]}).task)"))
    pg.wait_for_timeout(12000)
    print('blds',pg.evaluate("__boc.blds.filter(b=>b.o===0).map(b=>b.type+':'+b.built.toFixed(2)).join(',')"))
    # walls
    pg.evaluate(f"__boc.setSel([{v[2]}])");pg.wait_for_timeout(400)
    pg.click('[data-a="tab:def"]');pg.wait_for_timeout(200);pg.click('[data-a="build:palisade"]');pg.wait_for_timeout(200)
    a=scr(tc[0]-2,tc[1]-3);pg.touchscreen.tap(*a);pg.wait_for_timeout(150);pg.click('[data-a="pok"]');pg.wait_for_timeout(150)
    c=scr(tc[0]+3,tc[1]-3);pg.touchscreen.tap(*c);pg.wait_for_timeout(300)
    pg.screenshot(path='/home/claude/shots/wall.png')
    pg.click('[data-a="pok"]');pg.wait_for_timeout(300)
    print('walls',pg.evaluate("__boc.blds.filter(b=>b.type==='palisade').length"), pg.evaluate("Math.floor(__boc.P[0].res.wood)"))
    # TC select + train villager
    tcs=scr(tc[0]+2,tc[1]+2);pg.touchscreen.tap(*tcs);pg.wait_for_timeout(100);pg.touchscreen.tap(*tcs);pg.wait_for_timeout(400)
    print('selTC',pg.evaluate("__boc.sel()"))
    pg.screenshot(path='/home/claude/shots/tcpanel.png')
    b.close()
