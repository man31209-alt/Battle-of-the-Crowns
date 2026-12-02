import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=await b.new_page(viewport={'width':900,'height':420},device_scale_factor=2,has_touch=True)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('http://localhost:8765/');await pg.wait_for_timeout(1000)
    await pg.click('#kgBtn');await pg.fill('#kgName','Kingdom of Liberty')
    for sel in ['[data-pf="sh:heater"]','[data-pf="f1:1"]','[data-pf="div:quarter"]','[data-pf="f2:5"]','[data-pf="ch:lion"]','[data-pf="cc:0"]']:
      await pg.click(sel)
    await pg.wait_for_timeout(200);await pg.screenshot(path='shots/kg1.png')
    for i,(d,c) in enumerate([('chevron','eagle'),('saltire','crown'),('pale','fleur'),('bend','tower'),('cross','star'),('fess','sword'),('plain','lion')]):
      await pg.click(f'[data-pf="div:{d}"]');await pg.click(f'[data-pf="ch:{c}"]');await pg.wait_for_timeout(100)
      await (await pg.query_selector('#kgArms')).screenshot(path=f'shots/arms{i}.png')
    await pg.click('[data-pf="div:quarter"]');await pg.click('[data-pf="ch:lion"]')
    await pg.click('#kgClose')
    await pg.evaluate("__boc.newGame({civ:'english',map:'mainland',size:'s',rivals:1,diff:0,peace:0,vmode:'conquest',res:'high',pop:200,seasons:0})")
    await pg.evaluate("__boc.setRun(true);document.querySelector('#title').hidden=true;document.querySelector('#hud').hidden=false")
    await pg.evaluate("(()=>{const tc=__boc.blds.find(b=>b.o===0);__boc.cam.z=1.3;__boc.centerOn(tc.x+2,tc.y+2)})()")
    await pg.evaluate("__boc.fast(20)");await pg.wait_for_timeout(500);await pg.screenshot(path='shots/kg2.png')
    # end game to record
    await pg.evaluate("__boc.endGame(true)")
    await pg.evaluate("__boc.fast(400)");await pg.wait_for_timeout(300)
    print('end',await pg.inner_text('#endTitle'))
    print('career',await pg.evaluate("localStorage.getItem('boc-career')"))
    await pg.click('#endTitleBtn');await pg.wait_for_timeout(300);await pg.click('#kgBtn');await pg.wait_for_timeout(200)
    await pg.evaluate("document.querySelector('#kgScr .card').scrollTop=9999");await pg.screenshot(path='shots/kg3.png')
    print('ERR',errs[:5])
    await b.close()
asyncio.run(main())
