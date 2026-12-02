from playwright.sync_api import sync_playwright
import time
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':390,'height':844},device_scale_factor=2,has_touch=True,is_mobile=True)
    pg.on('pageerror',lambda e:print('ERR',e))
    pg.goto('http://localhost:8765/index.html');pg.wait_for_timeout(1200)
    pg.evaluate("document.querySelector('#setupScr').hidden=false");pg.tap('#newBtn');pg.wait_for_timeout(300)
    for st,z in [('west',1.6),('east',1.0),('mid',1.0),('norse',1.0)]:
        pg.evaluate(f"""()=>{{__boc.newGame('{st}',1,true);__boc.setRun(true);document.querySelector('#title').hidden=true;document.querySelector('#hud').hidden=false;__boc.fast(20*60*13);const tc=__boc.blds.find(b=>b.o===0&&b.type==='tc');__boc.cam.z={z};__boc.centerOn(tc.x+2,tc.y+4);__boc.setSel([])}}""")
        t=time.time();pg.wait_for_timeout(900)
        pg.evaluate("document.querySelector('#toasts').innerHTML=''")
        pg.screenshot(path=f'/home/claude/shots/g_{st}.png')
    # frame time
    ft=pg.evaluate("new Promise(r=>{let n=0,t0=performance.now();function f(){if(++n<60)requestAnimationFrame(f);else r((performance.now()-t0)/60)}requestAnimationFrame(f)})")
    print('ms/frame',ft)
    b.close()
