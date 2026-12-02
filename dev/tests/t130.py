import asyncio,sys
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=await b.new_page(viewport={'width':900,'height':420},device_scale_factor=2,has_touch=True)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('console',lambda m:m.type=='error' and errs.append(m.text))
    await pg.goto('http://localhost:8765/');await pg.wait_for_timeout(1200)
    await pg.click('#edBtn');await pg.fill('#edName','Twin Lakes');await pg.click('#edNew');await pg.wait_for_timeout(600)
    # paint: water lake, forest, gold, hills, starts
    async def tool(t):await pg.click(f'#edTools [data-t="{t}"]')
    await pg.click('#edTools [data-b="3"]')
    await tool('water')
    await pg.mouse.move(350,150);await pg.mouse.down();
    for i in range(20):await pg.mouse.move(350+i*10,150+i*4)
    await pg.mouse.up()
    await tool('forest');await pg.mouse.move(250,250);await pg.mouse.down()
    for i in range(15):await pg.mouse.move(250+i*6,250-i*3)
    await pg.mouse.up()
    await tool('up');await pg.mouse.move(600,200);await pg.mouse.down();await pg.mouse.move(640,220);await pg.mouse.up()
    await tool('gold');await pg.mouse.click(500,120)
    await tool('start');await pg.mouse.click(200,180);await pg.mouse.click(700,180);await pg.mouse.click(450,300)
    await pg.wait_for_timeout(800)
    await pg.screenshot(path='/home/claude/shots/ed1.png')
    print('info',await pg.inner_text('#edInfo'))
    await pg.click('#edSave');await pg.wait_for_timeout(200)
    code=await pg.evaluate("(()=>{const mm=JSON.parse(localStorage.getItem('boc-maps'));return Object.keys(mm)})()");print('maps',code)
    await pg.click('#edPlay');await pg.wait_for_timeout(2500)
    print(await pg.evaluate("[__boc.S.mapType,__boc.W,__boc.P.length,__boc.units.length,__boc.blds.length]"))
    await pg.evaluate("__boc.fast&&__boc.fast(3000)")
    await pg.wait_for_timeout(500);await pg.screenshot(path='/home/claude/shots/ed2.png')
    # save slot
    await pg.evaluate("__boc.save('boc-slot2')");print('slot',await pg.evaluate("localStorage.getItem('boc-slot2').slice(0,120)"))
    await pg.click('#menuBtn');await pg.wait_for_timeout(200);await pg.click('#saveSlotBtn');await pg.wait_for_timeout(200);await pg.click('#slotList [data-sv="boc-slot1"]');await pg.wait_for_timeout(200);await pg.click('#slotClose');await pg.click('#quitBtn');await pg.wait_for_timeout(500);await pg.click('#loadBtn');await pg.wait_for_timeout(200);await pg.screenshot(path='/home/claude/shots/slots.png')
    await pg.click('#slotList [data-ld="boc-slot2"]');await pg.wait_for_timeout(1500)
    print('after load',await pg.evaluate("[__boc.S.mapType,__boc.units.length]"))
    # settings
    await pg.click('#menuBtn');await pg.wait_for_timeout(200);await pg.click('#setBtn2');await pg.click('[data-set="hand:left"]');await pg.click('[data-set="ui:big"]');await pg.click('[data-set="gfx:0"]');await pg.click('#setClose');await pg.click('#resumeBtn')
    await pg.wait_for_timeout(500);await pg.screenshot(path='/home/claude/shots/lefty.png')
    # share/import roundtrip
    code=await pg.evaluate("(()=>{const d=JSON.parse(localStorage.getItem('boc-maps'))['Twin Lakes'];return 'BOC1:'+btoa(unescape(encodeURIComponent(JSON.stringify(d))))})()")
    print('code len',len(code))
    await pg.click('#menuBtn');await pg.wait_for_timeout(200);await pg.click('#quitBtn');await pg.wait_for_timeout(400);await pg.click('#edBtn');await pg.fill('#edCode',code);await pg.click('#edImport');await pg.wait_for_timeout(200)
    print('maps2',await pg.evaluate("Object.keys(JSON.parse(localStorage.getItem('boc-maps')))"))
    print('ERR',errs[:5])
    await b.close()
asyncio.run(main())
