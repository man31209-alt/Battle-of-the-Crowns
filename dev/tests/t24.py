from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':900,'height':640},device_scale_factor=1.5)
    pg.on('pageerror',lambda e:print('PAGEERR',e))
    pg.goto('http://localhost:8765/index.html');pg.wait_for_timeout(1500)
    for m,civ in [('coast','vikings'),('desert','saracens'),('nordic','celts'),('lakes','japanese')]:
        pg.evaluate(f"""()=>{{__boc.newGame({{civ:'{civ}',map:'{m}',size:'m',rivals:1,diff:1,peace:0,wonder:1,res:'std',pop:200}},true);__boc.setRun(true);document.querySelector('#title').hidden=true;document.querySelector('#hud').hidden=false;__boc.fast(1200*11);
          const tc=__boc.blds.find(b=>b.o===0&&b.type==='tc');__boc.cam.z=.75;__boc.centerOn(tc.x+3,tc.y+4);__boc.setSel([])}}""")
        pg.wait_for_timeout(1800);pg.evaluate("document.querySelector('#toasts').innerHTML=''")
        pg.screenshot(path=f'/home/claude/shots/v2_{m}.png')
    b.close()
