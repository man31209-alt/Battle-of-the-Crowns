import asyncio
from playwright.async_api import async_playwright
BTN=['setupBtn','campBtn','cqBtn','dailyBtn','loadBtn','missBtn','watchBtn','sandBtn','csBtn','edBtn','tutBtn','kgBtn','helpBtn','achBtn','setBtn']
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    for vp in [(390,844),(844,390),(1280,800)]:
      pg=await b.new_page(viewport={'width':vp[0],'height':vp[1]},device_scale_factor=2,has_touch=True)
      errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
      await pg.goto('http://localhost:8765/');await pg.wait_for_timeout(1200)
      res=[]
      for bt in BTN:
        await pg.goto('http://localhost:8765/');await pg.wait_for_timeout(700)
        vis=await pg.evaluate(f"(()=>{{const e=document.getElementById('{bt}');if(!e)return 'missing';const r=e.getBoundingClientRect();return r.width>0&&r.bottom<=innerHeight+1&&r.right<=innerWidth+1?'ok':'offscreen'}})()")
        try:
          await pg.click('#'+bt,timeout=4000);await pg.wait_for_timeout(1500)
          shown=await pg.evaluate("[...document.querySelectorAll('.screen,#hud,#title')].filter(e=>!e.hidden&&getComputedStyle(e).display!=='none').map(e=>e.id).join(',')")
        except Exception as ex: shown='CLICKFAIL '+str(ex)[:60]
        res.append(f"{bt}:{vis}->{shown}")
      print(vp,'\n  '+'\n  '.join(res));print('  ERR',errs[:4]);await pg.close()
    await b.close()
asyncio.run(main())
