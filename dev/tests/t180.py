import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    ctx=await b.new_context(viewport={'width':900,'height':420},device_scale_factor=2,has_touch=True,accept_downloads=True)
    pg=await ctx.new_page()
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('http://localhost:8765/');await pg.wait_for_timeout(1000)
    await pg.click('#encBtn');await pg.wait_for_timeout(300);await pg.screenshot(path='shots/enc1.png')
    for t in ['heroes','buildings','techs','civs']:
      await pg.click(f'[data-et="{t}"]');await pg.wait_for_timeout(100)
      print(t,await pg.evaluate("document.querySelectorAll('#encList .ent').length"))
    await pg.fill('#encQ','wolf');print('search',await pg.evaluate("document.querySelectorAll('#encList .ent').length"))
    await pg.click('[data-et="units"]');await pg.fill('#encQ','');await pg.wait_for_timeout(100);print('units',await pg.evaluate("document.querySelectorAll('#encList .ent').length"))
    await pg.click('#encClose')
    await pg.click('#setupBtn');await pg.wait_for_timeout(150);await pg.click('#newBtn');await pg.wait_for_timeout(2500)
    await pg.evaluate("__boc.fast(1200)")
    await pg.click('#menuBtn');await pg.wait_for_timeout(200);await pg.click('#photoBtn');await pg.wait_for_timeout(300)
    await pg.click('[data-pfi="3"]');await pg.wait_for_timeout(300);await pg.screenshot(path='shots/photo.png')
    async with pg.expect_download() as dl:
      await pg.click('#photoSnap')
    d=await dl.value;await d.save_as('shots/snap.png');print('snap',d.suggested_filename)
    await pg.click('#photoExit');await pg.wait_for_timeout(200)
    print('hud',await pg.evaluate("document.querySelector('#hud').hidden"))
    print('ERR',errs[:5])
    await b.close()
asyncio.run(main())
