import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=await b.new_page(viewport={'width':900,'height':420},device_scale_factor=2)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('http://localhost:8765/');await pg.wait_for_timeout(1000)
    await pg.evaluate("__boc.newGame({civ:'english',map:'steppe',size:'m',rivals:1,diff:1,peace:0,vmode:'conquest',res:'high',pop:200,seasons:0})")
    await pg.evaluate("__boc.setRun(true);document.querySelector('#title').hidden=true;document.querySelector('#hud').hidden=false")
    # spy
    print(await pg.evaluate("""(()=>{const B=__boc;const etc=B.blds.find(b=>b.o===1&&b.type==='tc');const s=B.mkUnit('spy',0,etc.x-6,etc.y+2);window._spy=s;const g0=B.P[0].res.gold,g1=B.P[1].res.gold;B.setSel([s.id]);s.task={k:'spy',id:etc.id};window._g=[g0,g1];return [g0,g1]})()"""))
    await pg.evaluate("__boc.fast(300)")
    print('spy',await pg.evaluate("[__boc.P[0].res.gold,__boc.P[1].res.gold,_spy.dead,_spy.exposed|0]"))
    # supply: soldiers far away
    print(await pg.evaluate("""(()=>{const B=__boc;const etc=B.blds.find(b=>b.o===1&&b.type==='tc');const tc=B.blds.find(b=>b.o===0&&b.type==='tc');
      let x=0,y=0,bd=-1;for(let k=0;k<400;k++){const cx=4+Math.random()*(B.W-8),cy=4+Math.random()*(B.W-8);const d=Math.min(Math.hypot(cx-tc.x,cy-tc.y),Math.hypot(cx-etc.x,cy-etc.y));if(d>bd&&B.ter()[(cy|0)*B.W+(cx|0)]===0){bd=d;x=cx;y=cy}}
      window._far=[];for(let k=0;k<4;k++)_far.push(B.mkUnit('militia',0,x+k*.4,y));return [x|0,y|0,bd|0]})()"""))
    await pg.evaluate("__boc.fast(400)")
    print('hungry',await pg.evaluate("_far.map(u=>u.hungry+':'+(u.hp|0))"))
    await pg.evaluate("__boc.mkUnit('wagon',0,_far[0].x+1,_far[0].y)");await pg.evaluate("__boc.fast(120)")
    print('fed',await pg.evaluate("_far.map(u=>u.hungry)"))
    # rout: 4 militia vs 14 knights
    print(await pg.evaluate("""(()=>{const B=__boc;const u0=_far[0];window._ks=[];for(let k=0;k<14;k++)_ks.push(B.mkUnit('knight',1,u0.x+2+(k%4)*.5,u0.y+(k/4|0)*.5));for(const u of _far)u.hp*=.5;return 1})()"""))
    await pg.evaluate("__boc.fast(60)")
    print('routed',await pg.evaluate("_far.filter(u=>!u.dead&&u.flee>__boc.S.t).length"),await pg.inner_text('#toasts'))
    await pg.evaluate("__boc.setSel(_far.filter(u=>!u.dead).map(u=>u.id))");await pg.wait_for_timeout(300)
    print('rallybtn',await pg.evaluate("!!document.querySelector('[data-a=\"rally\"]')"))
    await pg.evaluate("__boc.act('rally')");print('after rally',await pg.evaluate("_far.filter(u=>!u.dead&&u.flee>__boc.S.t).length"))
    print('ERR',errs[:5]);await b.close()
asyncio.run(main())
