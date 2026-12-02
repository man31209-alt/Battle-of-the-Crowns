from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':844,'height':390},device_scale_factor=2,has_touch=True,is_mobile=True)
    pg.on('pageerror',lambda e:print('ERR',e))
    pg.goto('http://localhost:8765/index.html');pg.wait_for_timeout(800)
    pg.screenshot(path='/home/claude/shots/land_title.png')
    pg.evaluate("document.querySelector('#setupScr').hidden=false");pg.tap('#newBtn');pg.wait_for_timeout(600)
    pg.evaluate("__boc.setSel(__boc.units.filter(u=>u.o===0&&u.type==='villager').map(u=>u.id))");pg.wait_for_timeout(500)
    pg.screenshot(path='/home/claude/shots/land.png')
    # save/load roundtrip
    pg.evaluate("__boc.fast(2000);__boc.save()")
    print(pg.evaluate("(()=>{const n=__boc.units.length;const ok=__boc.load();return [ok,n,__boc.units.length]})()"))
    pg.evaluate("__boc.fast(2000)")
    b.close()
