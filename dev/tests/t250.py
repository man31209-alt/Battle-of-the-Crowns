import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=await b.new_page(viewport={'width':900,'height':420},device_scale_factor=2,has_touch=True)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('http://localhost:8765/');await pg.wait_for_timeout(1000)
    await pg.click('#cqBtn');await pg.wait_for_timeout(200);await pg.click('#cqGo');await pg.wait_for_timeout(400)
    await pg.screenshot(path='shots/cq1.png')
    # select an adjacent territory via JS: find via localStorage
    info=await pg.evaluate("""(()=>{const c=JSON.parse(localStorage.getItem('boc-conq'));const mine=c.T.find(t=>t.o===0);return {mine:mine.n,nb:mine.nb,T:c.T.map(t=>[t.id,t.x|0,t.y|0,t.o])}})()""")
    print(info['mine'],info['nb'])
    tgt=info['T'][info['nb'][0]]
    box=await (await pg.query_selector('#cqMap')).bounding_box()
    await pg.mouse.click(box['x']+tgt[1]/360*box['width'],box['y']+tgt[2]/230*box['height']);await pg.wait_for_timeout(200)
    await pg.screenshot(path='shots/cq2.png')
    await pg.click('#cqAtk');await pg.wait_for_timeout(2500)
    print('battle',await pg.evaluate("[__boc.S.mapType,JSON.stringify(__boc.S.conq),__boc.P.map(p=>p.civ)]"))
    await pg.evaluate("__boc.endGame(true)");await pg.wait_for_timeout(300)
    print('cqBack',await pg.evaluate("!document.querySelector('#cqBack').hidden"))
    await pg.click('#cqBack');await pg.wait_for_timeout(400);await pg.screenshot(path='shots/cq3.png')
    print(await pg.evaluate("(()=>{const c=JSON.parse(localStorage.getItem('boc-conq'));return [c.turn,c.T.filter(t=>t.o===0).length,c.log.slice(0,4),JSON.stringify(c.threat)]})()"))
    print('ERR',errs[:5]);await b.close()
asyncio.run(main())
