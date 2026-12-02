import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=await b.new_page(viewport={'width':900,'height':420},device_scale_factor=2)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('http://localhost:8765/');await pg.wait_for_timeout(1000)
    await pg.evaluate("__boc.newGame({civ:'english',map:'steppe',size:'m',rivals:2,diff:1,peace:0,vmode:'conquest',res:'high',pop:200,seasons:0})")
    await pg.evaluate("__boc.setRun(true);document.querySelector('#title').hidden=true;document.querySelector('#hud').hidden=false")
    print(await pg.evaluate("""(()=>{const B=__boc;const tc=B.blds.find(b=>b.o===0&&b.type==='tc');let h=null;for(let k=0;k<30&&!h;k++){try{h=B.mkBld('temple',0,tc.x-7,tc.y-4+k,true)}catch(e){}}window._t=h;B.P[0].phase=2;B.P[0].res.stone=2000;B.P[0].res.gold=2000;B.setSel([h.id]);return !!h})()"""))
    await pg.wait_for_timeout(300);print('btns',await pg.evaluate("[...document.querySelectorAll('#panel [data-a]')].map(b=>b.dataset.a+'='+b.textContent).join(' | ')"))
    await pg.evaluate("__boc.act('bupg')");await pg.evaluate("__boc.fast(1100)")
    print('cath',await pg.evaluate("[_t.lvl,document.querySelector('#info h4').textContent,Math.floor(__boc.P[0].faith)]"))
    # relic into cathedral
    print('relic gold',await pg.evaluate("""(()=>{const B=__boc,S=B.S;const r=S.relics[0];r.t=_t.id;r.c=0;const g0=B.P[0].res.gold,f0=B.P[0].faith;B.fast(200);return [Math.round(B.P[0].res.gold-g0),+(B.P[0].faith-f0).toFixed(1)]})()"""))
    await pg.evaluate("__boc.P[0].faith=300;__boc.setSel([_t.id])");await pg.wait_for_timeout(300)
    print('mir btns',await pg.evaluate("[...document.querySelectorAll('[data-a^=\"mir\"]')].map(b=>b.textContent+(b.classList.contains('no')?'(no)':''))"))
    print('bless',await pg.evaluate("""(()=>{const B=__boc;const tc=B.blds.find(b=>b.o===0&&b.type==='tc');const k=B.mkUnit('knight',0,tc.x+5,tc.y+5);window._k=k;const a0=0;B.act('mir:bless');return [B.S.bless&&B.S.bless[0]>B.S.t,Math.floor(B.P[0].faith)]})()"""))
    print('heal',await pg.evaluate("""(()=>{const B=__boc;const k=B.mkUnit('knight',0,_t.x+4,_t.y+1);k.hp=10;B.act('mir:heal');return [k.hp,Math.floor(B.P[0].faith)]})()"""))
    print('holy',await pg.evaluate("""(()=>{const B=__boc;B.P[0].unrest=70;_t.hp=500;B.act('mir:holy');return [B.P[0].unrest,Math.round(_t.hp),Math.floor(B.P[0].faith)]})()"""))
    await pg.evaluate("(()=>{const B=__boc;B.cam.z=1.6;B.centerOn(_t.x+1,_t.y+1)})()");await pg.wait_for_timeout(300);await pg.screenshot(path='shots/cath.png')
    # unrest from hunger
    print('unrest',await pg.evaluate("""(()=>{const B=__boc;const tc=B.blds.find(b=>b.o===0&&b.type==='tc');for(let k=0;k<6;k++)B.mkUnit('villager',0,tc.x+5,tc.y+k);B.blds.filter(b=>b.o===0&&b.type==='temple').forEach(b=>{b.type2=1});_t.lvl=0;const tp=_t;tp.built=0.5;B.P[0].res.food=0;B.P[0].unrest=0;B.fast(1200);return Math.round(B.P[0].unrest)})()"""))
    # force rebellion
    await pg.evaluate("(()=>{const B=__boc;for(const p of B.P)if(p.ai){p.ai.dipT=1e9;p.ai.wedOfferT=1e9}if(!document.querySelector('#dipScr').hidden)document.querySelector('#dipNo').click()})()")
    await pg.evaluate("(()=>{const B=__boc;const tc=B.blds.find(b=>b.o===0&&b.type==='tc');window._far=B.mkBld('barracks',0,tc.x+20,tc.y+16,true);B.P[0].unrest=100;B.S.t=Math.max(B.S.t,400);B.P[0].res.food=0;B.fast(120)})()")
    print('rebellion',await pg.evaluate("[!!__boc.P[0].reb,__boc.P[0].reb&&__boc.P[0].reb.n,!document.querySelector('#dipScr').hidden,document.querySelector('#dipTxt').textContent.slice(0,90)]"))
    await pg.screenshot(path='shots/rebel_dlg.png')
    await pg.evaluate("document.querySelector('#dipNo').click()")
    rb=await pg.evaluate("(()=>{const r=__boc.P[0].reb||{};return [r.b,_far.id,_far.revolt]})()");print('target',rb)
    await pg.evaluate("(()=>{const B=__boc;B.cam.z=1.6;B.centerOn(_far.x+1,_far.y+1)})()");await pg.wait_for_timeout(300);await pg.screenshot(path='shots/rebels.png')
    # crush: spawn knights near
    await pg.evaluate("(()=>{const B=__boc;for(let k=0;k<10;k++){const u=B.mkUnit('knight',0,_far.x-1,_far.y+k*.4)}})()")
    await pg.evaluate("__boc.fast(800)")
    print('crushed',await pg.evaluate("[!!__boc.P[0].reb,Math.round(__boc.P[0].unrest),_far.revolt,_far.dead||false]"))
    # second rebellion, pay
    await pg.evaluate("(()=>{const B=__boc;B.P[0].unrest=100;B.P[0].res.gold=2000;B.fast(120)})()")
    print('reb2',await pg.evaluate("[document.querySelector('#dipTxt').textContent.slice(0,60),__boc.P[0].res.gold,!!__boc.P[0].reb,!document.querySelector('#dipScr').hidden]"))
    await pg.evaluate("document.querySelector('#dipYes').click()")
    print('paid',await pg.evaluate("[!!__boc.P[0].reb,Math.round(__boc.P[0].unrest),__boc.P[0].res.gold]"))
    # marriage
    await pg.evaluate("__boc.P[0].res.food=3000;document.querySelector('#allyBtn').click()");await pg.wait_for_timeout(300)
    print('wed btns',await pg.evaluate("[...document.querySelectorAll('[data-wed]')].length"));await pg.screenshot(path='shots/realm.png',full_page=False)
    await pg.evaluate("document.querySelector('[data-wed]').click()");await pg.wait_for_timeout(200)
    print('wed',await pg.evaluate("[__boc.P[1].wed,__boc.P[2].wed,__boc.P[1].team,__boc.P[0].team,__boc.P[2].team,document.querySelector('#allyScr').hidden]"))
    await pg.evaluate("document.querySelector('#allyBtn').click()");await pg.wait_for_timeout(200)
    print('wed btns after',await pg.evaluate("[...document.querySelectorAll('[data-wed]')].length"))
    await pg.evaluate("document.querySelector('#allyClose').click()")
    # save/load
    await pg.evaluate("__boc.P[0].faith=123;__boc.P[0].unrest=33;__boc.save()")
    await pg.evaluate("__boc.load()");await pg.wait_for_timeout(500)
    print('loaded',await pg.evaluate("[Math.floor(__boc.P[0].faith),Math.round(__boc.P[0].unrest),__boc.P[1].wed]"))
    print('ERR',errs[:5]);await b.close()
asyncio.run(main())
