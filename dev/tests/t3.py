from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':390,'height':844},device_scale_factor=2,has_touch=True,is_mobile=True)
    pg.on('pageerror',lambda e:print('ERR',e))
    pg.goto('http://localhost:8765/index.html');pg.wait_for_timeout(800)
    pg.evaluate("document.querySelector('#setupScr').hidden=false");pg.click('#newBtn');pg.wait_for_timeout(300)
    for st in ['west','east','mid','norse']:
        pg.evaluate(f"""()=>{{__boc.newGame('{st}',1,true);__boc.setRun(true);document.querySelector('#title').hidden=true;document.querySelector('#hud').hidden=false;__boc.fast(20*60*13);const tc=__boc.blds.find(b=>b.o===0&&b.type==='tc');__boc.cam.z=0.8;__boc.centerOn(tc.x+2,tc.y+3);__boc.setSel([])}}""")
        pg.wait_for_timeout(700)
        pg.screenshot(path=f'/home/claude/shots/base_{st}.png')
    b.close()
