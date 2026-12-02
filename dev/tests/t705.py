from playwright.sync_api import sync_playwright
import json
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);pg=b.new_page(viewport={'width':844,'height':390})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:300]));pg.goto('http://localhost:8765/');pg.wait_for_timeout(1200)
    pg.evaluate("()=>__boc.X(`newGame({civ:'koreans',map:'lakes',size:'s',rivals:1,diff:3,peace:0,vmode:'conquest',res:'low',pop:200,seasons:1},false);beginPlay();aiInit(P[0],2)`)")
    n=0
    for k in range(320):
        r=pg.evaluate("""()=>{__boc.X(`paused=false;for(const id of ['dipScr','mercScr']){const e=document.getElementById(id);if(!e.hidden)document.getElementById('dipYes').click()}`);__boc.fast(100);return __boc.X(`(()=>{const o=[];for(const u of units){if(u.gar||u.nav||U[u.type].tag==='shp')continue;const i=(u.y|0)*W+(u.x|0);if(ter[i]===1){u._wq=(u._wq||0)+1;if(u._wq===20){const keys=Object.keys(u).filter(k=>!['path'].includes(k));o.push({type:u.type,o:u.o,x:u.x.toFixed(2),y:u.y.toFixed(2),task:JSON.stringify(u.task).slice(0,150),frozen:S.frozen,iced:typeof iced==='function'?iced(i):null,dockW:u.dockW,cargoIn:u.cargoIn,inShip:u.inShip,carried:u.carried,ship:u.ship,flags:keys.filter(k=>u[k]===true||u[k]===1).join(',')})}}else u._wq=0}return o})()`)}""")
        for x in r:
            print(k*5,'s',json.dumps(x));n+=1
        if n>=4:break
    print('ERR',errs[:3]);b.close()
