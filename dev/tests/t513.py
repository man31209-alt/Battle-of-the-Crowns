from playwright.sync_api import sync_playwright
import itertools
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    for vp,ui,hand in [((360,740),'big','left'),((360,740),'big','right')]:
      pg=b.new_page(viewport={'width':vp[0],'height':vp[1]},device_scale_factor=3,has_touch=True,is_mobile=True)
      errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:80]))
      pg.goto('http://localhost:8765/');pg.evaluate(f"localStorage.setItem('boc-settings',JSON.stringify({{ui:'{ui}',hand:'{hand}'}}))");pg.reload();pg.wait_for_timeout(1000)
      pg.tap('#setupBtn');pg.wait_for_timeout(200);pg.tap('#newBtn');pg.wait_for_timeout(2300)
      pg.evaluate("document.querySelector('#toasts').innerHTML=''")
      v=pg.evaluate("(()=>{const B=__boc;const u=B.units.find(u=>u.o===0&&u.type==='villager');B.cam.z=1.3;B.centerOn(u.x,u.y);return u.id})()");pg.wait_for_timeout(300)
      xy=pg.evaluate(f"(()=>{{const u=__boc.units.find(u=>u.id==={v});const c=__boc.cam;return [((u.x-u.y)*32-c.x)*c.z,((u.x+u.y)*16-c.y)*c.z]}})()")
      pg.touchscreen.tap(xy[0],xy[1]-14);pg.wait_for_timeout(500)
      r=pg.evaluate("(()=>{const bs=[...document.querySelectorAll('#panel [data-a^=\"build\"]')];const vis=bs.filter(b=>{const r=b.getBoundingClientRect();const e=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return r.width>0&&e&&(e===b||b.contains(e))}).length;return [__boc.sel().length,bs.length,vis,__boc.units.find(u=>u.id===__boc.sel()[0]).type]})()")
      pg.screenshot(path=f'shots/v_{vp[0]}_{ui}_{hand}.png')
      print(vp,ui,hand,'sel,build,tappable',r,errs[:2]);pg.close()
    b.close()
