import asyncio,sys
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    for name,w,h in [('land',900,420),('port',390,844),('small',740,360),('tab',1180,820)]:
      pg=await b.new_page(viewport={'width':w,'height':h},device_scale_factor=2,has_touch=True)
      await pg.goto('http://localhost:8765/');await pg.wait_for_timeout(1200)
      info=await pg.evaluate("(()=>{const c=document.querySelector('#title .card')||document.querySelector('#title');const r=c.getBoundingClientRect();return [r.top|0,r.height|0,c.scrollHeight,innerHeight]})()")
      print(name,info)
      await pg.screenshot(path=f'shots/title_{name}.png');await pg.close()
    await b.close()
asyncio.run(main())
