import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    for name,w,h in [('land',900,420),('port',390,844)]:
      pg=await b.new_page(viewport={'width':w,'height':h},device_scale_factor=2,has_touch=True)
      await pg.goto('http://localhost:8765/');await pg.wait_for_timeout(1000);await pg.tap('#setupBtn');await pg.wait_for_timeout(300)
      await pg.screenshot(path=f'shots/setup_{name}.png')
      await pg.evaluate("document.querySelector('#setupScr .card').scrollTop=99999");await pg.wait_for_timeout(200);await pg.screenshot(path=f'shots/setup_{name}_b.png')
      await pg.tap('#newBtn');await pg.wait_for_timeout(2500);print(name,await pg.evaluate("[!!__boc.S,document.querySelector('#setupScr').hidden,document.querySelector('#title').hidden]"))
      await pg.close()
    await b.close()
asyncio.run(main())
