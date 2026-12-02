import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=await b.new_page(viewport={'width':900,'height':420},device_scale_factor=2)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('http://localhost:8765/');await pg.wait_for_timeout(1000)
    await pg.evaluate("__boc.newGame({civ:'english',map:'mainland',size:'s',rivals:1,diff:0,peace:30,vmode:'conquest',res:'high',pop:200,seasons:1})")
    await pg.evaluate("__boc.setRun(true);document.querySelector('#title').hidden=true;document.querySelector('#hud').hidden=false")
    await pg.evaluate("""(()=>{const B=__boc;const tc=B.blds.find(b=>b.o===0&&b.type==='tc');const x=tc.x,y=tc.y;
      const tryB=(t,dx,dy)=>{try{return B.mkBld(t,0,x+dx,y+dy,true)}catch(e){}};
      tryB('house',-5,-1);tryB('house',-5,2);tryB('farmstead',6,-4);tryB('market',6,2);tryB('smith',-1,6);
      for(let k=-6;k<10;k++)tryB('road',k,5);for(let k=-3;k<5;k++)tryB('road',5,k);
      B.cam.z=1.25;B.centerOn(x+2,y+3)})()""")
    await pg.evaluate("__boc.fast(60)")
    for i in range(3):
      await pg.wait_for_timeout(1900)
    print('folk',await pg.evaluate("__boc.S? document.title:0"))
    await pg.screenshot(path='shots/life_day.png')
    await pg.evaluate("__boc.S.t=540")
    await pg.wait_for_timeout(600);await pg.screenshot(path='shots/life_night.png')
    print('ERR',errs[:5]);await b.close()
asyncio.run(main())
