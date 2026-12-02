from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':844,'height':390},device_scale_factor=2,has_touch=True)
    pg.on('pageerror',lambda e:print('PAGEERR',e))
    pg.goto('http://localhost:8765/index.html');pg.wait_for_timeout(1200)
    pg.click('#tutBtn');pg.wait_for_timeout(2500)
    print('tut',pg.evaluate("()=>JSON.stringify(__boc.S.tut)"),pg.evaluate("()=>document.getElementById('tutTxt').textContent.slice(0,60)"))
    pg.screenshot(path='/home/claude/shots/tut.png')
    pg.evaluate("()=>{const B=__boc;B.cam.x+=200;}");pg.wait_for_timeout(1500)
    print(' step',pg.evaluate("()=>__boc.S.tut.i"))
    # missions
    pg.evaluate("()=>{location.reload()}");pg.wait_for_timeout(1500)
    pg.click('#missBtn');pg.wait_for_timeout(400);pg.screenshot(path='/home/claude/shots/missions.png')
    pg.click('[data-mi]');pg.wait_for_timeout(3000)
    print('hold',pg.evaluate("()=>JSON.stringify(__boc.S.mission)"),pg.evaluate("()=>__boc.blds.filter(b=>b.o===0).length"))
    pg.evaluate("()=>__boc.fast(20*200)");pg.wait_for_timeout(300)
    print(' after waves',pg.evaluate("()=>JSON.stringify(__boc.S.mission)+' p1 units '+__boc.units.filter(u=>u.o===1).length+' running '+document.getElementById('end').hidden"))
    pg.screenshot(path='/home/claude/shots/hold.png')
    pg.evaluate("()=>__boc.fast(20*700)");
    print(' end',pg.evaluate("()=>document.getElementById('endTitle').textContent+' | '+document.getElementById('endSub').textContent+' hidden '+document.getElementById('end').hidden"))
    for mi in [1,2]:
        pg.evaluate("()=>{location.reload()}");pg.wait_for_timeout(1500);pg.click('#missBtn');pg.wait_for_timeout(300);pg.locator('[data-mi]').nth(mi).click();pg.wait_for_timeout(3000)
        pg.evaluate("()=>__boc.fast(20*120)")
        print('mission',mi,pg.evaluate("()=>JSON.stringify(__boc.S.mission)+' '+document.getElementById('tutTxt').textContent+' / '+document.getElementById('tutSub').textContent+' end hidden '+document.getElementById('end').hidden"))
    pg.screenshot(path='/home/claude/shots/canyon_mission.png')
    b.close()
