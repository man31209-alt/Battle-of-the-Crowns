from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':390,'height':844},device_scale_factor=2,has_touch=True,is_mobile=True)
    errs=[]
    pg.on('pageerror',lambda e:errs.append(e.stack[:500] if hasattr(e,'stack') else str(e)))
    pg.goto('http://localhost:8765/index.html');pg.wait_for_timeout(1500)
    pg.evaluate("()=>{const s=JSON.parse(localStorage.getItem('boc-setup')||'{}');Object.assign(s,{civ:'english',map:'lakes',size:'s',rivals:1,peace:0,res:'high'});localStorage.setItem('boc-setup',JSON.stringify(s))}")
    pg.reload();pg.wait_for_timeout(1500)
    pg.evaluate("document.querySelector('#setupScr').hidden=false");pg.tap('#newBtn');pg.wait_for_timeout(2500)
    R=lambda js:pg.evaluate(js)
    scr=lambda x,y:R(f"(()=>{{const c=__boc.cam;return [((({x})-({y}))*32-c.x)*c.z,((({x})+({y}))*16-c.y)*c.z]}})()")
    tc=R("(()=>{const t=__boc.blds.find(b=>b.o===0&&b.type==='tc');return [t.x,t.y]})()")
    # 1 build house via panel + tap
    R("__boc.setSel(__boc.units.filter(u=>u.o===0&&u.type==='villager').map(u=>u.id))");pg.wait_for_timeout(400)
    pg.click('[data-a="build:house"]');pg.wait_for_timeout(200)
    for dx,dy in [(-3,0),(5,0),(0,5),(0,-3),(-4,4),(6,4)]:
        x,y=scr(tc[0]+dx+.5,tc[1]+dy+.5);pg.touchscreen.tap(x,y);pg.wait_for_timeout(150)
        ok=R("__boc.placing&&__boc.canPlace(__boc.placing.type,__boc.placing.tx,__boc.placing.ty,0,false)")
        if ok: break
    pg.click('[data-a="pok"]');pg.wait_for_timeout(200)
    print('house placed:',R("__boc.blds.filter(b=>b.type==='house'&&b.o===0).length"))
    # 2 hunt a sheep by tap
    sh=R("(()=>{const a=__boc.animals.filter(a=>a.type==='sheep').sort((p,q)=>Math.hypot(p.x-"+str(tc[0])+",p.y-"+str(tc[1])+")-Math.hypot(q.x-"+str(tc[0])+",q.y-"+str(tc[1])+"))[0];return a?[a.x,a.y,a.id]:null})()")
    v=R("(()=>{const u=__boc.units.find(u=>u.o===0&&u.type==='villager');__boc.setSel([u.id]);return u.id})()");pg.wait_for_timeout(300)
    if sh:
        R(f"__boc.cam.z=1;__boc.centerOn({sh[0]},{sh[1]})");pg.wait_for_timeout(300)
        x,y=scr(sh[0],sh[1]);pg.touchscreen.tap(x,y-8);pg.wait_for_timeout(200)
        print('hunt task:',R(f"JSON.stringify(__boc.units.find(u=>u.id=={v}).task)"))
    R("__boc.fast(20*40)")
    print('food after hunting 40s:',R("Math.floor(__boc.P[0].res.food)"),'sheep left',R("__boc.animals.filter(a=>a.type==='sheep').length"))
    # 3 batch train at TC
    R("(()=>{const t=__boc.blds.find(b=>b.o===0&&b.type==='tc');__boc.setSel([t.id])})()");pg.wait_for_timeout(400)
    pg.click('[data-a="batch"]');pg.wait_for_timeout(200);pg.click('[data-a="train:villager"]');pg.wait_for_timeout(200)
    print('queue:',R("JSON.stringify(__boc.blds.find(b=>b.o===0&&b.type==='tc').queue.map(q=>[q.u,q.n]))"))
    pg.screenshot(path='/home/claude/shots/v2_tcpanel.png')
    # 4 phase up: add buildings
    R(f"(()=>{{const B=__boc;let n=0;for(const t of ['house','house','storehouse','farmstead','barracks','range']){{for(let k=0;k<200;k++){{const x={tc[0]}-10+Math.floor(Math.random()*24),y={tc[1]}-10+Math.floor(Math.random()*24);if(B.canPlace(t,x,y,0,true)){{B.mkBld(t,0,x,y,true);n++;break}}}}}}return n}})()")
    pg.wait_for_timeout(400)
    pg.click('[data-a="tech:town"]');pg.wait_for_timeout(200)
    R("__boc.fast(20*70)");print('phase:',R("__boc.P[0].phase"))
    # 5 capture: enemy barracks near our soldiers
    R(f"(()=>{{const B=__boc;for(let k=0;k<400;k++){{const x={tc[0]}-6+Math.floor(Math.random()*16),y={tc[1]}-6+Math.floor(Math.random()*16);if(B.canPlace('barracks',x,y,1,true)||(()=>{{const t=B.terr();return false}})()){{}}}}}})()")
    eb=R(f"(()=>{{const B=__boc;for(let r=6;r<16;r++)for(let k=0;k<60;k++){{const a=k/60*6.28;const x=Math.round({tc[0]}+2+Math.cos(a)*r),y=Math.round({tc[1]}+2+Math.sin(a)*r);let ok=true;for(let yy=y;yy<y+3;yy++)for(let xx=x;xx<x+3;xx++){{const i=yy*B.W+xx;if(xx<0||yy<0||B.ter()[i]===1||B.resT()[i])ok=false}}if(ok){{const b=B.mkBld('barracks',1,x,y,true);if(b)return [b.id,x,y]}}}}return null}})()")
    sp=R("__boc.units.filter(u=>u.o===0&&(u.type==='spear'||u.type==='scout')).map(u=>u.id)")
    for i in range(3): R(f"(()=>{{const b=__boc.blds.find(b=>b.o===0&&b.type==='barracks');if(b){{}}}})()")
    R("(()=>{const B=__boc;const t=B.blds.find(b=>b.o===0&&b.type==='tc');for(let k=0;k<6;k++)B.mkUnit('militia',0,t.x+2,t.y+5)})()")
    sp=R("__boc.units.filter(u=>u.o===0&&['spear','militia'].includes(u.type)).map(u=>u.id)")
    R(f"__boc.setSel({sp})");
    R(f"__boc.cam.z=1;__boc.centerOn({eb[1]}+1.5,{eb[2]}+1.5)");pg.wait_for_timeout(300)
    x,y=scr(eb[1]+1.5,eb[2]+1.5);pg.touchscreen.tap(x,y-10);pg.wait_for_timeout(200)
    print('attack task sample:',R(f"JSON.stringify(__boc.units.find(u=>u.id=={sp[0]}).task)"))
    R("__boc.fast(20*60)")
    print('enemy barracks owner now:',R(f"(()=>{{const b=__boc.blds.find(b=>b.id=={eb[0]});return b?b.o:'gone'}})()"))
    # 6 garrison
    R(f"__boc.setSel({sp[:4]})");pg.wait_for_timeout(300)
    pg.click('[data-a="gar"]');pg.wait_for_timeout(150)
    R(f"__boc.centerOn({tc[0]}+2,{tc[1]}+2)");pg.wait_for_timeout(200)
    x,y=scr(tc[0]+2,tc[1]+2);pg.touchscreen.tap(x,y-20);pg.wait_for_timeout(200)
    R("__boc.fast(20*15)");print('garrisoned in TC:',R("__boc.blds.find(b=>b.o===0&&b.type==='tc').gar.length"))
    # 7 markets + trade + barter
    mk=R(f"(()=>{{const B=__boc;const out=[];for(const [cx,cy] of [[{tc[0]}-9,{tc[1]}-9],[{tc[0]}+12,{tc[1]}+12]]){{let done=false;for(let r=0;r<10&&!done;r++)for(let k=0;k<40&&!done;k++){{const a=k/40*6.28;const x=Math.round(cx+Math.cos(a)*r),y=Math.round(cy+Math.sin(a)*r);if(B.canPlace('market',x,y,0,false)){{out.push(B.mkBld('market',0,x,y,true).id);done=true}}}}}}return out}})()")
    print('markets:',mk)
    if len(mk)==2:
        R(f"(()=>{{const B=__boc;const m=B.blds.find(b=>b.id=={mk[0]});B.setSel([m.id])}})()");pg.wait_for_timeout(300)
        g0=R("__boc.P[0].res.gold");pg.click('[data-a="sell:wood"]');pg.wait_for_timeout(100);print('barter gold change:',R("__boc.P[0].res.gold")-g0)
        pg.click('[data-a="batch"]');pg.wait_for_timeout(100)
        pg.click('[data-a="train:trader"]');R("__boc.fast(20*20)")
        tr=R("__boc.units.filter(u=>u.type==='trader'&&u.o===0).map(u=>u.id)")
        R(f"__boc.setSel({tr})");pg.wait_for_timeout(300);pg.click('[data-a="trade"]')
        mxy=R(f"(()=>{{const m=__boc.blds.find(b=>b.id=={mk[0]});return [m.x,m.y]}})()")
        R(f"__boc.centerOn({mxy[0]}+1.5,{mxy[1]}+1.5)");pg.wait_for_timeout(200);x,y=scr(mxy[0]+1.5,mxy[1]+1.5);pg.touchscreen.tap(x,y-10)
        g0=R("__boc.P[0].res.gold");R("__boc.fast(20*90)");print('traders',len(tr),'gold from trade 90s:',int(R("__boc.P[0].res.gold")-g0))
    # 8 dock + fishing
    d=R(f"(()=>{{const B=__boc;for(let r=2;r<30;r++)for(let k=0;k<64;k++){{const a=k/64*6.28;const x=Math.round({tc[0]}+Math.cos(a)*r),y=Math.round({tc[1]}+Math.sin(a)*r);if(B.canPlace('dock',x,y,0,false)){{return B.mkBld('dock',0,x,y,true).id}}}}return null}})()")
    print('dock:',d)
    if d:
        R(f"(()=>{{const B=__boc;const dk=B.blds.find(b=>b.id=={d});B.setSel([dk.id])}})()");pg.wait_for_timeout(300)
        pg.click('[data-a="train:fishboat"]');R("__boc.fast(20*20)")
        f0=R("__boc.P[0].st.gath");R("__boc.fast(20*90)")
        print('boats:',R("__boc.units.filter(u=>u.type==='fishboat'&&u.o===0).map(u=>u.task&&u.task.k+':'+u.task.rt)"))
    # 9 save/load
    n=R("__boc.units.length");R("__boc.save()");ok=R("__boc.load()");print('load',ok,n,R("__boc.units.length"))
    R("__boc.fast(20*30)")
    pg.screenshot(path='/home/claude/shots/v2_test.png')
    print('ERRS',errs[:5])
    b.close()
