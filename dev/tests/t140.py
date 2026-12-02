import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=await b.new_page(viewport={'width':900,'height':420},device_scale_factor=2,has_touch=True)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('http://localhost:8765/');await pg.wait_for_timeout(1000)
    await pg.evaluate("__boc.newGame({civ:'english',map:'mainland',size:'m',rivals:2,diff:1,peace:0,vmode:'conquest',res:'high',pop:200,seasons:0})")
    await pg.evaluate("__boc.setRun(true);document.querySelector('#title').hidden=true;document.querySelector('#hud').hidden=false")
    print(await pg.evaluate("[__boc.S.sites.map(s=>s.kind+'@'+s.x+','+s.y),__boc.S.sites.filter(s=>s.kind==='merc').map(s=>s.offers.map(f=>f.t))]"))
    print('wolves',await pg.evaluate("__boc.animals.filter(a=>a.type==='wolf').length"))
    # put 3 swordsmen at village and reveal
    await pg.evaluate("""(()=>{const B=__boc;const s=B.S.sites.find(s=>s.kind==='village');for(let k=0;k<3;k++)B.mkUnit('militia',0,s.x+1+k,s.y+4.6);B.explored().fill(1);window._s=s;
      const m=B.S.sites.find(s=>s.kind==='merc');B.mkUnit('scout',0,m.x+2,m.y+4.6);window._m=m})()""")
    await pg.evaluate("__boc.fast(500)")
    print('village',await pg.evaluate("[_s.o,_s.cp]"))
    await pg.evaluate("__boc.centerOn(_s.x+2,_s.y+2)");await pg.wait_for_timeout(400);await pg.screenshot(path='shots/village.png')
    # fire: damage a house
    await pg.evaluate("""(()=>{const B=__boc;const tc=B.blds.find(b=>b.o===0);const h=B.mkBld('house',0,tc.x+6,tc.y,true);h.hp=100;window._h=h;B.centerOn(h.x+1,h.y+1)})()""")
    await pg.evaluate("__boc.fast(40)");await pg.wait_for_timeout(300)
    print('burn',await pg.evaluate("[_h.burn,_h.hp]"));await pg.evaluate("document.querySelector('#toasts').innerHTML='';__boc.cam.z=1.6;__boc.centerOn(_h.x+1,_h.y+1)");await pg.wait_for_timeout(300);await pg.screenshot(path='shots/fire.png')
    # merc
    await pg.evaluate("__boc.centerOn(_m.x+2,_m.y+2)");await pg.wait_for_timeout(300)
    print('gold before',await pg.evaluate("__boc.P[0].res.gold"))
    await pg.evaluate("document.querySelector('#toasts').innerHTML='';__boc.cam.z=1.6;__boc.centerOn(_m.x+2,_m.y+2)");await pg.wait_for_timeout(300);await pg.screenshot(path='shots/merc0.png')
    # wolves: find one, center on it with villagers nearby
    await pg.evaluate("""(()=>{const B=__boc;const w=B.animals.find(a=>a.type==='wolf');window._w=w;for(let k=0;k<3;k++)B.mkUnit('villager',0,w.x+2+k*.3,w.y+1);B.centerOn(w.x,w.y)})()""")
    await pg.evaluate("__boc.fast(60)");await pg.wait_for_timeout(300);await pg.screenshot(path='shots/wolf.png')
    print('wolf',await pg.evaluate("[_w.tgt,_w.hp]"))
    await pg.evaluate("__boc.fast(3000)")
    print('after',await pg.evaluate("[__boc.S.sites.map(s=>s.o),__boc.P.map(p=>p.st.mercs||0),__boc.animals.filter(a=>a.type==='wolf').length]"))
    print('ERR',errs[:5])
    await b.close()
asyncio.run(main())
