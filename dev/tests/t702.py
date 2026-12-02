from playwright.sync_api import sync_playwright
import json
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);pg=b.new_page(viewport={'width':844,'height':390})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:300]));pg.goto('http://localhost:8765/');pg.wait_for_timeout(1200)
    pg.evaluate("()=>__boc.X(`newGame({civ:'rus',map:'coast',size:'s',rivals:2,allies:1,diff:2,peace:0,vmode:'conquest',res:'std',pop:200,seasons:1},false);beginPlay();aiInit(P[0],2)`)")
    for k in range(24):pg.evaluate("()=>{__boc.X(`paused=false;for(const id of ['dipScr','mercScr']){const e=document.getElementById(id);if(!e.hidden)document.getElementById('dipYes').click()}`);__boc.fast(500)}")
    snap="()=>__boc.X(`JSON.stringify({t:Math.round(S.t),u:units.length,b:blds.length,a:animals.length,res:P.map(p=>Object.values(p.res).map(Math.round)),ph:P.map(p=>p.phase),tech:P.map(p=>Object.keys(p.tech||{}).length),pris:P.map(p=>(p.prisoners||[]).length),wed:P[0].wed||null,team:P.map(p=>p.team),truce:S.truceT||null,season:S.frozen||0,relics:(S.relics||[]).length,fx:1})`)"
    a=json.loads(pg.evaluate(snap))
    pg.evaluate("()=>__boc.X(`save()`)");pg.wait_for_timeout(300)
    pg.evaluate("()=>__boc.X(`newGame({civ:'english',map:'mainland',size:'s',rivals:1,diff:1,peace:0,vmode:'conquest',res:'std',pop:200,seasons:0},false)`)")
    ok=pg.evaluate("()=>__boc.X(`load()`)");pg.wait_for_timeout(500)
    b2=json.loads(pg.evaluate(snap))
    for k in a:
        if a[k]!=b2[k]:print('DIFF',k,a[k],'->',b2[k])
    print('load ok',ok,'t',a['t'],b2['t'])
    for k in range(12):pg.evaluate("()=>{__boc.X(`paused=false;aiInit(P[0],2)`);__boc.fast(500)}")
    print('after',pg.evaluate(snap)[:200]);print('ERR',errs[:5]);b.close()
