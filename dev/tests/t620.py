from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':844,'height':390},device_scale_factor=2)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('http://localhost:8765/');pg.wait_for_timeout(1200)
    pg.evaluate("()=>{__boc.newGame({civ:'french',map:'mainland',size:'s',rivals:1,diff:1,peace:0,vmode:'conquest',res:'high',pop:200,seasons:0},false);document.getElementById('title').hidden=true;document.getElementById('hud').hidden=false;__boc.setRun(true)}")
    pg.evaluate("""()=>{const B=__boc;const tc=B.blds.find(b=>b.o===0&&b.type==='tc');B.P[0].phase=3;window._tc=tc;
      const tryB=(t,x,y)=>{for(let k=0;k<20;k++){try{const b=B.mkBld(t,0,x,y+k,true);if(b)return b}catch(e){}}};
      tryB('house',tc.x-4,tc.y-5);tryB('castle',tc.x+7,tc.y-7);tryB('barracks',tc.x+6,tc.y+1);tryB('market',tc.x-8,tc.y+2);tryB('temple',tc.x+1,tc.y+7);tryB('stable',tc.x-7,tc.y-4);
      const L=['spear','militia','manatarms','champ','archer','xbow','knight','paladin','monk','scout','pikeman','halberd'];for(let k=0;k<L.length;k++)B.mkUnit(L[k],0,tc.x+4+(k%6)*1.1,tc.y+5+Math.floor(k/6)*1.2);
      const v=B.units.filter(u=>u.o===0&&u.type==='villager');B.moveTo(v,tc.x-2,tc.y+8);B.fast(60);}""")
    pg.evaluate("document.querySelector('#toasts').innerHTML='';document.querySelectorAll('.screen').forEach(e=>e.hidden=true)")
    for z,nm,dx,dy in [(1.0,'town',3,2),(1.9,'army',7,6)]:
        pg.evaluate(f"(()=>{{const B=__boc;B.cam.z={z};B.centerOn(_tc.x+{dx},_tc.y+{dy})}})()");pg.wait_for_timeout(1500)
        pg.screenshot(path=f'shots/west_{nm}.png')
    print('ERR',errs[:3]);b.close()
