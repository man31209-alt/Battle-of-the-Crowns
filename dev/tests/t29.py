from playwright.sync_api import sync_playwright
import random
random.seed(7)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':390,'height':844},device_scale_factor=1,has_touch=True,is_mobile=True)
    errs=[]
    pg.on('pageerror',lambda e:errs.append(e.stack[:400] if hasattr(e,'stack') else str(e)))
    pg.goto('http://localhost:8765/index.html');pg.wait_for_timeout(1500)
    for m in ['coast','desert']:
        pg.evaluate(f"()=>{{const s=JSON.parse(localStorage.getItem('boc-setup')||'{{}}');Object.assign(s,{{civ:'mongols',map:'{m}',size:'s',rivals:2,peace:0,res:'high'}});localStorage.setItem('boc-setup',JSON.stringify(s))}}")
        pg.reload();pg.wait_for_timeout(1200);pg.evaluate("document.querySelector('#setupScr').hidden=false");pg.tap('#newBtn');pg.wait_for_timeout(2500)
        for it in range(500):
            r=random.random()
            if r<.45:
                pg.touchscreen.tap(random.randint(10,380),random.randint(120,700))
            elif r<.8:
                btns=pg.query_selector_all('#acts [data-a], .q [data-a], .grp [data-a]')
                if btns:
                    try: random.choice(btns).click(timeout=500)
                    except Exception: pass
            elif r<.88:
                pg.evaluate("(()=>{const us=__boc.units.filter(u=>u.o===0);__boc.setSel(us.sort(()=>Math.random()-.5).slice(0,1+Math.floor(Math.random()*8)).map(u=>u.id))})()")
            elif r<.93:
                pg.evaluate("(()=>{const bs=__boc.blds.filter(b=>b.o===0);if(bs.length)__boc.setSel([bs[Math.floor(Math.random()*bs.length)].id])})()")
            else:
                pg.evaluate("__boc.fast(200)")
            if it%50==0: pg.wait_for_timeout(60)
        print(m,'done; units',pg.evaluate("__boc.units.filter(u=>u.o===0).length"),'blds',pg.evaluate("__boc.blds.filter(b=>b.o===0).length"),'phase',pg.evaluate("__boc.P[0].phase"))
    print('ERRS',len(errs));[print(e) for e in errs[:6]]
    b.close()
