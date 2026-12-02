import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=await b.new_page(viewport={'width':900,'height':420},device_scale_factor=2)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('http://localhost:8765/');await pg.wait_for_timeout(1000)
    await pg.evaluate("localStorage.removeItem('boc-cust')")
    await pg.screenshot(path='shots/home2.png')
    # designer
    await pg.click('#csBtn');await pg.wait_for_timeout(300);await pg.screenshot(path='shots/cs1.png')
    await pg.click('[data-cs="base"] [data-v="rider"]');await pg.click('[data-cs="hat"] [data-v="kabuto"]');await pg.click('[data-csc="3"]');await pg.click('[data-cst="cape"]')
    await pg.fill('#csName','Blue Lancers');await pg.click('#csSaveB');await pg.wait_for_timeout(200)
    await pg.click('#csSlot [data-v="1"]');await pg.click('[data-cs="wpn"] [data-v="axe2"]');await pg.click('[data-cs="hat"] [data-v="fur"]');await pg.click('[data-cst="paint"]');await pg.click('[data-csp="atk"]');await pg.fill('#csName','Wolf Axes');await pg.click('#csSaveB')
    await pg.wait_for_timeout(200);await pg.screenshot(path='shots/cs2.png')
    print('designs',await pg.evaluate("[localStorage.getItem('boc-cust').length,__boc.U?1:0]"))
    await pg.click('#csClose')
    # game
    await pg.evaluate("__boc.newGame({civ:'english',map:'steppe',size:'s',rivals:1,diff:1,peace:0,vmode:'conquest',res:'high',pop:200,seasons:0})")
    await pg.evaluate("__boc.setRun(true);document.querySelector('#title').hidden=true;document.querySelector('#hud').hidden=false")
    await pg.evaluate("(()=>{const B=__boc;B.P[0].phase=2;const tc=B.blds.find(b=>b.o===0&&b.type==='tc');let s=null;for(let k=0;k<30&&!s;k++){try{s=B.mkBld('stable',0,tc.x-6,tc.y-4+k,true)}catch(e){}}window._s=s;B.setSel([s.id])})()")
    await pg.wait_for_timeout(300);print('stable',await pg.evaluate("[...document.querySelectorAll('#panel [data-a^=train]')].map(b=>b.textContent).join('|')"))
    await pg.evaluate("__boc.act('train:cs0')");await pg.evaluate("__boc.fast(800)")
    print('trained',await pg.evaluate("(()=>{const u=__boc.units.find(u=>u.type==='cs0');return u?[u.hp,u.type]:null})()"))
    print('ai trainlist',await pg.evaluate("(()=>{const B=__boc;const s=B.mkBld('stable',1,_s.x,_s.y+8,true);return 0})()"))
    await pg.evaluate("(()=>{const B=__boc;const u=B.units.find(u=>u.type==='cs0');B.cam.z=2.4;B.centerOn(u.x,u.y);B.setSel([u.id])})()");await pg.wait_for_timeout(400);await pg.screenshot(path='shots/cs_game.png')
    # tournament from TC
    await pg.evaluate("(()=>{const B=__boc;const tc=B.blds.find(b=>b.o===0&&b.type==='tc');B.setSel([tc.id])})()");await pg.wait_for_timeout(300)
    print('tourn btn',await pg.evaluate("[...document.querySelectorAll('[data-a=tourn]')].map(b=>b.textContent+(b.classList.contains('no')?'(no)':''))"))
    await pg.evaluate("__boc.act('tourn')");await pg.wait_for_timeout(300);await pg.screenshot(path='shots/tour_pick.png')
    await pg.click('#tourJ');
    for k in range(3):
      await pg.wait_for_timeout(1100);await pg.click('#tourCv')
      if k==0: await pg.screenshot(path='shots/joust.png')
      await pg.wait_for_timeout(3500)
    await pg.wait_for_timeout(1500);print('joust',await pg.evaluate("[document.querySelector('#tourInfo').textContent,!document.querySelector('#tourDone').hidden,__boc.P[0].res.gold]"))
    await pg.click('#tourDone')
    await pg.evaluate("__boc.S.tournT=0");await pg.evaluate("__boc.act('tourn')");await pg.wait_for_timeout(200);await pg.click('#tourA')
    await pg.wait_for_timeout(900);await pg.click('#tourCv');await pg.wait_for_timeout(500);await pg.screenshot(path='shots/archery.png')
    await pg.wait_for_timeout(14000);print('archery',await pg.evaluate("[document.querySelector('#tourInfo').textContent,!document.querySelector('#tourDone').hidden]"))
    await pg.click('#tourDone')
    # festival offer
    await pg.evaluate("(()=>{const S=__boc.S;S.tournT=0;S.fest={0:S.t+100};})()");await pg.evaluate("__boc.fast(40)");await pg.wait_for_timeout(1200)
    print('fest offer',await pg.evaluate("[!document.querySelector('#dipScr').hidden,document.querySelector('#dipTxt').textContent.slice(0,50)]"))
    await pg.evaluate("document.querySelector('#dipNo').click()")
    # save/load custom
    await pg.evaluate("__boc.save()");await pg.evaluate("__boc.load()");await pg.wait_for_timeout(400)
    print('load cs',await pg.evaluate("__boc.units.filter(u=>u.type==='cs0').length"))
    # sandbox
    await pg.evaluate("__boc.endGame&&0");await pg.goto('http://localhost:8765/');await pg.wait_for_timeout(1000)
    await pg.click('#sandBtn');await pg.wait_for_timeout(1500)
    print('sandbox',await pg.evaluate("[__boc.S.sandbox,__boc.S.peace,__boc.P[1].ai.diff]"))
    await pg.evaluate("(()=>{const B=__boc;B.P[0].res.wood=0;const tc=B.blds.find(b=>b.o===0&&b.type==='tc');let h=null;for(let k=0;k<30&&!h;k++){try{h=B.mkBld('house',0,tc.x-5,tc.y-3+k,false)}catch(e){}}window._h=h;const v=B.units.find(u=>u.o===0&&u.type==='villager');v.task={k:'build',id:h.id};v.path=null;B.fast(300)})()")
    print('sandbox build',await pg.evaluate("[_h.built,__boc.P[0].res.wood]"))
    await pg.evaluate("__boc.fast(3000)");print('sandbox calm',await pg.evaluate("[__boc.P[0].alive!==false,__boc.units.filter(u=>u.o===0).length,__boc.S.evT]"))
    print('ERR',errs[:5]);await b.close()
asyncio.run(main())
