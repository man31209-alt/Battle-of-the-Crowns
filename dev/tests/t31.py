from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':390,'height':844})
    pg.on('pageerror',lambda e:print('PAGEERR',e))
    pg.goto('http://localhost:8765/index.html');pg.wait_for_timeout(1500)
    for m in ['mountainpass','fortress','islands','canyon']:
        for size in ['s','l']:
            r=pg.evaluate(f"""()=>{{__boc.newGame({{civ:'japanese',map:'{m}',size:'{size}',rivals:{1 if size=='s' else 3},diff:2,peace:0,wonder:1,res:'std',pop:200}},true);__boc.setRun(true);__boc.fast(3000);
             const c=()=>__boc.ter().reduce((a,v)=>a+(v===4),0);const before=[c(),__boc.blds.length,__boc.S.biome];__boc.save();__boc.load();__boc.fast(600);return JSON.stringify([before,[c(),__boc.blds.length,__boc.S.biome]])}}""")
            print(m,size,r)
    b.close()
