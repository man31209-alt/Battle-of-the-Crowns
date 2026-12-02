from playwright.sync_api import sync_playwright
import json
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);pg=b.new_page(viewport={'width':844,'height':390})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:300]));pg.goto('http://localhost:8765/');pg.wait_for_timeout(1200)
    pg.evaluate("()=>__boc.X(`newGame({civ:'persians',map:'goldrush',size:'m',rivals:2,allies:1,diff:2,peace:5,vmode:'conquest',res:'std',pop:200,seasons:0},false);beginPlay();aiInit(P[0],2)`)")
    found=0
    for k in range(300):
        r=pg.evaluate("""()=>{__boc.X(`paused=false;for(const id of ['dipScr','mercScr']){const e=document.getElementById(id);if(!e.hidden)document.getElementById('dipYes').click()}`);__boc.fast(200);return __boc.X(`(()=>{const out=[];for(const u of units){if(u.task&&!u.mv&&!u.work&&!(u.swing>0)&&!u.gar){u._dq=(u._dq||0)+1}else u._dq=0;if(u._dq>=13&&u.task.k!=='build'){const t=u.task;const e=t.id&&(ents.get(t.id));out.push({type:u.type,o:u.o,x:+u.x.toFixed(2),y:+u.y.toFixed(2),task:JSON.stringify(t).slice(0,200),path:u.path?u.path.length:null,partial:u.partial,rp:u.rp,cd:u.cd,tgt:e?{k:e.k,type:e.type,x:+e.x.toFixed(1),y:+e.y.toFixed(1),carc:e.carc,o:e.o,dead:e.dead}:null,d:e?+Math.hypot(e.x-u.x,e.y-u.y).toFixed(2):null,ter:ter[(u.y|0)*W+(u.x|0)],rng:uRng(u),reach:(uRng(u)>0?uRng(u):.35)+u.r*.8,ed:e?+edist(u,e).toFixed(2):null,can:e?canHitTarget(u,e):null,ast:u._ast,peace:peace(),enemy:e?isEnemy(u.o,e.o):null,tgtgar:e&&e.gar&&e.k==='u'});u._dq=0}}return out})()`)}""")
        for x in r:
            if found<10:print(k*10,'s',json.dumps(x));found+=1
        if found>=10:break
    print('ERR',errs[:3]);b.close()
