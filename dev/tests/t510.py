from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    for vp in [(390,844),(844,390)]:
      pg=b.new_page(viewport={'width':vp[0],'height':vp[1]},device_scale_factor=3,has_touch=True,is_mobile=True)
      errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
      def check(lbl):
          pg.wait_for_timeout(400)
          r=pg.evaluate("""(()=>{const B=__boc;const v=B.units.filter(u=>u.o===0&&u.type==='villager');if(!v.length)return 'no villagers';B.setSel([v[0].id]);return 1})()""")
          pg.wait_for_timeout(400)
          info=pg.evaluate("(()=>{const bs=[...document.querySelectorAll('#panel [data-a^=\"build\"]')];const vis=bs.filter(b=>{const r=b.getBoundingClientRect();return r.width>0&&r.top<innerHeight&&r.bottom>0}).length;const pn=document.querySelector('#panel').getBoundingClientRect();return bs.length+' build btns, '+vis+' visible; panel '+Math.round(pn.top)+'-'+Math.round(pn.bottom)+' h'+innerHeight+' hidden:'+document.querySelector('#panel').hidden})()")
          print(vp,lbl,r,info)
      pg.goto('http://localhost:8765/');pg.wait_for_timeout(1200)
      pg.tap('#setupBtn');pg.wait_for_timeout(200);pg.tap('#newBtn');pg.wait_for_timeout(2500);check('new game')
      pg.screenshot(path=f'shots/sel_{vp[0]}.png')
      pg.evaluate("__boc.save()");pg.goto('http://localhost:8765/');pg.wait_for_timeout(1200)
      pg.tap('#loadBtn');pg.wait_for_timeout(800)
      sl=pg.query_selector('[data-ld]')
      if sl: sl.click();pg.wait_for_timeout(1500)
      check('after load')
      pg.goto('http://localhost:8765/');pg.wait_for_timeout(1000);pg.tap('#sandBtn');pg.wait_for_timeout(2500);check('sandbox')
      pg.goto('http://localhost:8765/');pg.wait_for_timeout(1000);pg.tap('#campBtn');pg.wait_for_timeout(600)
      c=pg.query_selector('#campScr [data-ch]');
      if c: c.click();pg.wait_for_timeout(800);g=pg.query_selector('#storyScr:not([hidden]) button');g and g.click();pg.wait_for_timeout(2500);check('campaign')
      print('ERR',errs[:3]);pg.close()
    b.close()
