import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=await b.new_page(viewport={'width':900,'height':420},device_scale_factor=2)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('http://localhost:8765/');await pg.wait_for_timeout(1000)
    await pg.evaluate("__boc.newGame({civ:'english',map:'steppe',size:'s',rivals:1,diff:1,peace:0,vmode:'conquest',res:'high',pop:200,seasons:1})")
    await pg.evaluate("__boc.setRun(true);document.querySelector('#title').hidden=true;document.querySelector('#hud').hidden=false")
    await pg.evaluate("""(()=>{const B=__boc;const tc=B.blds.find(b=>b.o===0&&b.type==='tc');const a=[],e=[];for(let k=0;k<12;k++){a.push(B.mkUnit(k%3?'manatarms':'knight',0,tc.x+6+(k%4),tc.y+8+(k/4|0)));e.push(B.mkUnit('militia',1,tc.x+10+(k%4),tc.y+8+(k/4|0)))}
      B.S.form='line';B.groupTask(a,{x:tc.x+12,y:tc.y+9},'amove');window._c=[tc.x+9,tc.y+9]})()""")
    await pg.evaluate("__boc.fast(500)")
    await pg.evaluate("__boc.fast(400)")
    print('after',await pg.evaluate("[__boc.units.filter(u=>u.o===1).length]"))
    await pg.evaluate("__boc.cam.z=1.3;__boc.centerOn(_c[0],_c[1]);document.querySelector('#toasts').innerHTML=''");await pg.wait_for_timeout(400);await pg.screenshot(path='shots/aftermath.png')
    # close-up
    await pg.evaluate("(()=>{const B=__boc;const u=B.units.find(u=>u.o===0&&u.type==='manatarms');u.vn='Aldric';u.rank=2;B.cam.z=3.2;B.centerOn(u.x,u.y)})()");await pg.wait_for_timeout(500);await pg.screenshot(path='shots/closeup.png')
    # storm lightning, fog, flood
    await pg.evaluate("(()=>{const B=__boc;B.S.t=5;B.S.wx={k:'storm',until:B.S.t+100,next:0};B.cam.z=1;})()")
    for k in range(20): await pg.evaluate("__boc.fast(20)")
    print('burning',await pg.evaluate("__boc.blds.filter(b=>b.burn).length"),'flood',await pg.evaluate("__boc.S.flood"))
    await pg.evaluate("(()=>{const B=__boc;B.S.wx={k:'fog',until:B.S.t+100,next:0};const tc=B.blds.find(b=>b.o===0&&b.type==='tc');B.cam.z=1;B.centerOn(tc.x,tc.y)})()");await pg.evaluate("__boc.fast(40)");await pg.wait_for_timeout(400);await pg.screenshot(path='shots/fog.png')
    print('ERR',errs[:5]);await b.close()
asyncio.run(main())
