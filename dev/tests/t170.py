import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=await b.new_page(viewport={'width':900,'height':420},device_scale_factor=2,has_touch=True)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('http://localhost:8765/');await pg.wait_for_timeout(1000)
    await pg.click('#campBtn');await pg.wait_for_timeout(200);await pg.screenshot(path='shots/camp.png')
    await pg.click('[data-ch="0"]');await pg.wait_for_timeout(200);await pg.screenshot(path='shots/story.png')
    await pg.click('#storyGo');await pg.wait_for_timeout(1500)
    print('ch1',await pg.inner_text('#tutBar'))
    # cheat win ch1
    await pg.evaluate("""(()=>{const B=__boc;const tc=B.blds.find(b=>b.o===0&&b.type==='tc');for(let k=0;k<10;k++)B.mkUnit('villager',0,tc.x+5+k*.3,tc.y+6);
      for(let k=0;k<4;k++)B.mkBld('house',0,tc.x-8,tc.y-8+k*3,true);B.mkBld('barracks',0,tc.x+8,tc.y-6,true)})()""")
    await pg.evaluate("__boc.fast(60)");await pg.wait_for_timeout(300)
    print('end',await pg.inner_text('#endTitle'),'|',await pg.inner_text('#endSub'),'| next visible',await pg.evaluate("!document.querySelector('#nextBtn').hidden"))
    await pg.click('#nextBtn');await pg.wait_for_timeout(200);print('story2',await pg.inner_text('#storyTitle'))
    await pg.click('#storyGo');await pg.wait_for_timeout(1500)
    print('ch2',await pg.inner_text('#tutBar'),await pg.evaluate("__boc.S.sites.length"))
    await pg.evaluate("""(()=>{const B=__boc;for(const s of B.S.sites.filter(s=>s.kind==='village').slice(0,2))s.o=0})()""")
    await pg.evaluate("__boc.fast(30)");await pg.wait_for_timeout(300);print('end2',await pg.inner_text('#endSub'))
    await pg.click('#endTitleBtn');await pg.wait_for_timeout(300)
    await pg.click('#dailyBtn');await pg.wait_for_timeout(200);await pg.screenshot(path='shots/daily.png')
    await pg.click('#dailyGo');await pg.wait_for_timeout(1800);print('daily',await pg.evaluate("[__boc.S.daily,__boc.S.seed,__boc.P.map(p=>p.civ),__boc.S.mapType]"))
    await pg.click('#menuBtn');await pg.wait_for_timeout(200);await pg.click('#quitBtn');await pg.wait_for_timeout(500)
    await pg.click('#watchBtn');await pg.wait_for_timeout(1800)
    for k in range(4):
      await pg.evaluate("__boc.fast(3000)")
      print('spect',await pg.evaluate("[__boc.S.t|0,__boc.P.map(p=>p.alive),document.querySelector('#end').hidden]"))
    await pg.screenshot(path='shots/spect.png')
    print('ERR',errs[:5])
    await b.close()
asyncio.run(main())
