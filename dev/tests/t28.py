from playwright.sync_api import sync_playwright
import json
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':900,'height':640},device_scale_factor=1.5)
    pg.on('pageerror',lambda e:print('PAGEERR',e.stack[:500] if hasattr(e,'stack') else e))
    pg.goto('http://localhost:8765/index.html');pg.wait_for_timeout(1500)
    pg.evaluate("""()=>{__boc.newGame({civ:'celts',map:'rivers',size:'l',rivals:3,diff:1,peace:0,wonder:1,res:'std',pop:200},true);__boc.setRun(true);document.querySelector('#title').hidden=true;document.querySelector('#hud').hidden=false;__boc.fast(1200*14);
      const tc=__boc.blds.find(b=>b.o===0&&b.type==='tc');__boc.cam.z=.6;__boc.centerOn(tc.x+2,tc.y+2)}""")
    pg.wait_for_timeout(1500);pg.evaluate("document.querySelector('#toasts').innerHTML=''")
    pg.screenshot(path='/home/claude/shots/v2_rivers.png')
    ft=pg.evaluate("new Promise(r=>{let n=0,t0=performance.now();function f(){if(++n<90)requestAnimationFrame(f);else r((performance.now()-t0)/90)}requestAnimationFrame(f)})")
    print('ms/frame (render+sim) large rivers 4p:',round(ft,1))
    pg.evaluate("__boc.save()")
    print('save size KB',pg.evaluate("Math.round(localStorage.getItem('boc-save2').length/1024)"))
    print('load ok',pg.evaluate("__boc.load()"))
    b.close()
