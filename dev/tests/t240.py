import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=await b.new_page(viewport={'width':900,'height':420},device_scale_factor=2,has_touch=True)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('http://localhost:8765/');await pg.wait_for_timeout(1000)
    await pg.click('#setupBtn');await pg.wait_for_timeout(150);await pg.click('#newBtn');await pg.wait_for_timeout(2500)
    await pg.evaluate("__boc.S.peace=0;__boc.S.opts.peace=0")
    for k in range(12):
      await pg.evaluate("__boc.fast(1200);document.querySelectorAll('#dipScr,#mercScr').forEach(e=>{if(!e.hidden){const b=e.querySelector('#dipNo,#mercClose');b&&b.click()}})")
    print('court',await pg.evaluate("JSON.stringify(__boc.S.court)"))
    print('chron',await pg.evaluate("(__boc.S.chron||[]).map(e=>e.t+': '+e.x).join('\\n')"))
    print('animals',await pg.evaluate("__boc.animals.filter(a=>a.type==='bandit').length"))
    # force bandits near player and screenshot
    await pg.evaluate("document.querySelector('#toasts').innerHTML=''")
    await pg.click('#menuBtn');await pg.wait_for_timeout(200);await pg.click('#chronBtn');await pg.wait_for_timeout(300);await pg.screenshot(path='shots/chron.png')
    await pg.click('#chronClose');await pg.click('#courtBtn');await pg.wait_for_timeout(200);await pg.screenshot(path='shots/court.png')
    print('ERR',errs[:5]);await b.close()
asyncio.run(main())
