import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=await b.new_page(viewport={'width':900,'height':420},device_scale_factor=2)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('http://localhost:8765/');await pg.wait_for_timeout(1000)
    await pg.evaluate("__boc.newGame({civ:'scots',map:'steppe',size:'s',rivals:1,diff:0,peace:0,vmode:'conquest',res:'high',pop:200,seasons:0})")
    await pg.evaluate("__boc.setRun(true);document.querySelector('#title').hidden=true;document.querySelector('#hud').hidden=false")
    await pg.evaluate("""(()=>{const B=__boc;const tc=B.blds.find(b=>b.o===0&&b.type==='tc');const h=B.mkUnit('manatarms',0,tc.x+8,tc.y+8);window._h=h;h.hp=9999;
      for(let k=0;k<30;k++){const e=B.mkUnit('militia',1,tc.x+9+(k%3)*.4,tc.y+8+(k/3|0)*.2);}B.setSel([h.id]);B.cam.z=1.5;B.centerOn(h.x,h.y)})()""")
    for k in range(10):
      await pg.evaluate("__boc.fast(200);_h.hp=Math.max(_h.hp,60)")
    print(await pg.evaluate("[_h.rank,_h.vn,_h.ve,_h.kills,_h.xp|0]"))
    await pg.evaluate("document.querySelector('#toasts').innerHTML=''");await pg.wait_for_timeout(300);await pg.screenshot(path='shots/vet.png')
    print(await pg.inner_text('#info'))
    await pg.evaluate("_h.hp=1;__boc.mkUnit('knight',1,_h.x+.5,_h.y)");await pg.evaluate("__boc.fast(100)")
    print('toasts',await pg.inner_text('#toasts'))
    print('ERR',errs[:5]);await b.close()
asyncio.run(main())
