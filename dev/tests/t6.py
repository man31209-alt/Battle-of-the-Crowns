from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':390,'height':844})
    pg.on('pageerror',lambda e:print('ERR',e))
    pg.goto('http://localhost:8765/index.html');pg.wait_for_timeout(800)
    for d in (0,1,2):
        r=pg.evaluate(f"""()=>{{__boc.newGame('west',{d},false);__boc.setRun(true);const out=[];for(let m=1;m<=24;m++){{__boc.fast(1200);const me=__boc.units.filter(u=>u.o===0).length,tc=__boc.blds.find(b=>b.o===0&&b.type==='tc');out.push(m+':'+me+'/'+(tc?Math.round(tc.hp):'X')+'/'+__boc.units.filter(u=>u.o===1&&u.type!=='villager').length);if(!tc)break}}return out.join(' ')}}""")
        print(d,r)
    b.close()
