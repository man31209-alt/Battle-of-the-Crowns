import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=await b.new_page(viewport={'width':900,'height':420},device_scale_factor=2)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('http://localhost:8765/');await pg.wait_for_timeout(1000)
    await pg.evaluate("__boc.newGame({civ:'english',map:'steppe',size:'s',rivals:1,diff:0,peace:60,vmode:'conquest',res:'high',pop:200,seasons:0})")
    await pg.evaluate("__boc.setRun(true);document.querySelector('#title').hidden=true;document.querySelector('#hud').hidden=false")
    await pg.evaluate("""(()=>{const B=__boc;const tc=B.blds.find(b=>b.o===0&&b.type==='tc');const us=[];for(let k=0;k<12;k++)us.push(B.mkUnit(k<9?'manatarms':'archer',0,tc.x+6+(k%4),tc.y+6+(k/4|0)));window._g=us;
      B.S.form='line';B.groupTask(us,{x:tc.x+18,y:tc.y+12},'move');B.cam.z=1.4;B.centerOn(tc.x+10,tc.y+9)})()""")
    await pg.evaluate("__boc.fast(25)");await pg.evaluate("document.querySelector('#toasts').innerHTML=''")
    await pg.wait_for_timeout(300);await pg.screenshot(path='shots/banner.png')
    # catapult impact on own house -> debris
    await pg.evaluate("""(()=>{const B=__boc;const tc=B.blds.find(b=>b.o===0&&b.type==='tc');const h=B.mkBld('house',1,tc.x+12,tc.y+2,true);h.hp=5;window._h=h;})()""")
    print('ERR',errs[:5]);await b.close()
asyncio.run(main())
