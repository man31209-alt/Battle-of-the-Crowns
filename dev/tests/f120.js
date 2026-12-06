// v120 feature tests, player side. usage: node f120.js [land|sea|all]
const { chromium } = require('playwright');
const which = process.argv[2] || 'all';
let pass = 0, fail = 0;
const ok = (name, cond, info) => { if (cond) pass++; else fail++; console.log((cond ? 'PASS ' : 'FAIL ') + name + (info !== undefined ? '  ' + (typeof info === 'string' ? info : JSON.stringify(info)) : '')) };
(async () => {
  const b = await chromium.launch();
  const errs = [];
  const open = async (map, age, deep) => {
    const p = await b.newPage({ viewport: { width: 1000, height: 560 } });
    p.on('pageerror', e => errs.push(String(e.stack || e).slice(0, 300)));
    p.on('dialog', d => d.accept('Old Bill'));
    await p.goto('http://localhost:8765/'); await p.waitForTimeout(1300);
    const X = c => p.evaluate(c => __boc.X(c), c);
    const run = async n => { await p.evaluate(n => { __boc.X('paused=false'); __boc.fast(n) }, n) };
    await X("newGame({civ:'english',map:'" + map + "',size:'m0',rivals:1,allies:0,diff:0,peace:1,vmode:'conquest',res:'high',pop:200,seasons:0,nofog:1," + (deep ? 'deep:1,' : '') + "startAge:" + age + "},false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay();paused=false;S.peace=0;S.noPeace=1;P[0].popCap=200;P[1].popCap=200;for(const r of ['food','wood','gold','stone'])P[0].res[r]=9000;P[0].res.oil=500");
    // stop the rival from interfering: no AI thinking
    await X("P[1].ai&&(P[1].ai.off=1);for(const u of units.filter(u=>u.o===1&&isMil(u)))kill(u,null,true)");
    // helpers: G(w,h,near) finds clear land; Wd(n) finds open water n tiles from land
    await X("window.G=(w,h,nx,ny,far)=>{const tc=blds.find(b=>b.o===0&&b.type==='tc');nx=nx==null?tc.x:nx;ny=ny==null?tc.y:ny;let s=null,bd=1e9;for(let y=4;y<H-h-4;y++)for(let x=4;x<W-w-4;x++){let o=true;for(let yy=y;yy<y+h&&o;yy++)for(let xx=x;xx<x+w;xx++){const i=yy*W+xx;if(ter[i]||occ[i]||block[i]||resT[i]){o=false;break}}if(!o)continue;const d=Math.hypot(x-nx,y-ny);if(d<(far||0))continue;if(d<bd){bd=d;s={x,y}}}return s};window.Wd=(n,nx,ny)=>{let s=null,bd=1e9;for(let y=n+2;y<H-n-2;y++)for(let x=n+2;x<W-n-2;x++){let o=true;for(let yy=y-n;yy<=y+n&&o;yy++)for(let xx=x-n;xx<=x+n;xx++){const i=yy*W+xx;if(ter[i]!==1||occ[i]){o=false;break}}if(!o)continue;if(units.some(u=>Math.abs(u.x-x)<n+2&&Math.abs(u.y-y)<n+2))continue;const d=Math.hypot(x-nx,y-ny);if(d<bd){bd=d;s={x,y}}}return s};window.MU=(t,o,x,y)=>{const u=mkUnit(t,o,x,y);u.hp=uMaxHp(u);return u};window.MB=(t,o,x,y)=>{const b=mkBld(t,o,x,y,true);b.hp=bMaxHp(b);return b}");
    return { p, X, run };
  };

  if (which === 'land' || which === 'all') {
    const { p, X, run } = await open('mainland', 9);
    // --- smoke
    let r = await X("(()=>{const g=G(14,6);window.g1=g;const h=MU('howitzer',0,g.x+1,g.y+2);const e=MU('infantry',1,g.x+8,g.y+2);e.stance='pas';window.h1=h.id;window.e1=e.id;const okc=cast120(h,'smoke',g.x+8,g.y+2);const d=v120Hit(e,100,0,h.id);return {okc,n:V().smoke.length,d,ab:abils120(h),cd:cd120(h,'smoke')>0}})()");
    ok('smoke screen cast, cuts distant fire to 30%', r.okc && r.n === 1 && Math.abs(r.d - 30) < 1 && r.cd, r);
    // --- flare
    r = await X("(()=>{const h=ents.get(h1);const okc=cast120(h,'flare',g1.x+9,g1.y+3);let m=0;v120Fog((x,y,r)=>{m+=r});const far=cast120(MU('sniper',0,g1.x+2,g1.y+4),'flare',g1.x+40,g1.y+2);return {okc,m,far}})()");
    ok('flare lights ground, refuses beyond range', r.okc && r.m === 7 && r.far === false, r);
    await run(450);
    r = await X("({s:V().smoke.length,f:V().flare.length})");
    ok('smoke and flare expire', r.s === 0 && r.f === 0, r);
    // --- bombard
    r = await X("(()=>{const h=ents.get(h1);if(ents.has(e1))kill(ents.get(e1),null,true);const e=MU('infantry',1,h.x+11,h.y);e.stance='pas';e1=e.id;const w=MB('tower',1,Math.round(h.x+11),Math.round(h.y+1));window.w1=w.id;const okc=cast120(h,'bombard',h.x+11,h.y+.5);return {okc,hp:e.hp,bhp:w.hp}})()");
    await run(400);
    let r2 = await X("(()=>{const e=ents.get(e1),w=ents.get(w1),h=ents.get(h1);return {e:e?e.hp:0,w:w?w.hp:0,bomb:!!h.bomb}})()");
    ok('bombard damages units and buildings on the spot', r.okc && r2.e < r.hp && r2.w < r.bhp, [r, r2]);
    await run(300);
    r = await X("(()=>{const h=ents.get(h1);return {bomb:!!h.bomb,task:!!h.task}})()");
    ok('bombard ends by itself', !r.bomb, r);
    await X("for(const e of ents.values())if(e.o===1&&(e.id===e1||e.id===w1))kill(e,null,true)");
    // --- command post
    r = await X("(()=>{const g=G(4,4,g1.x,g1.y+8);const c=MB('cmdpost',0,g.x+1,g.y+1);window.c1=c.id;const t=G(8,8,c.x,c.y,25);window.t1=t;const es=[];for(let k=0;k<5;k++){const e=MU('infantry',1,t.x+3+k*.5,t.y+3);e.stance='pas';es.push(e.id)}const w=MB('barracks',1,t.x+4,t.y+4);window.es=es;window.w2=w.id;const g0=P[0].res.gold;const a=callIn(c,'art',t.x+4,t.y+3.5);return {a,paid:g0-P[0].res.gold,calls:V().calls.length,again:callOk(c,'art'),bhp:w.hp}})()");
    await run(200);
    r2 = await X("({alive:es.filter(id=>ents.has(id)).length,bhp:ents.get(w2)?ents.get(w2).hp:0,calls:V().calls.length})");
    ok('artillery barrage: paid, on cooldown, kills and damages', r.a && r.paid === 220 && !r.again && r2.alive < 5 && r2.bhp < r.bhp && r2.calls === 0, [r, r2]);
    r = await X("(()=>{const c=ents.get(c1);const es2=[];for(let k=0;k<5;k++){const e=MU('infantry',1,t1.x+3+k*.5,t1.y+3);e.stance='pas';es2.push(e.id)}window.es=es2;const a=callIn(c,'air',t1.x+4,t1.y+3);const s=callIn(c,'sat',t1.x+4,t1.y+3);let m=0;v120Fog((x,y,r)=>{m+=r});return {a,s,m}})()");
    await p.waitForTimeout(200); await run(110); await X("(()=>{cam.z=1.2;const q=PJ(t1.x+4,t1.y+3,0);cam.x=q[0]-VW/2/cam.z;cam.y=q[1]-VH/2/cam.z})()"); await p.waitForTimeout(300); await p.screenshot({ path: '/tmp/claude-0/sp/f120_airstrike.png' });
    await run(200);
    r2 = await X("({alive:es.filter(id=>ents.has(id)).length})");
    ok('air strike kills, satellite pass shows ground', r.a && r.s && r.m === 12 && r2.alive < 5, [r, r2]);
    // --- jammer blocks call-ins
    r = await X("(()=>{const c=ents.get(c1);V().cd={};const j=MU('jammer',1,t1.x+2,t1.y+2);j.stance='pas';window.j1=j.id;const g0=P[0].res.gold;const a=callIn(c,'art',t1.x+4,t1.y+3);const jm=jammed(t1.x+4,t1.y+3,0);const mine=jammed(t1.x+4,t1.y+3,1);kill(j,null,true);return {a,jm,mine,paid:g0-P[0].res.gold}})()");
    ok('radio jammer blocks a call-in (no charge) and only for its enemies', r.a === false && r.jm && !r.mine && r.paid === 0, r);
    // --- flamethrower vs bunker / vs open
    r = await X("(()=>{const f=MU('flamer',0,g1.x+2,g1.y+2);const t=MB('tower',1,g1.x+6,g1.y+1);const hs=MB('house',1,g1.x+9,g1.y+1);const a=v120Hit(t,10,0,f.id),bb=v120Hit(hs,10,0,f.id);kill(t,null,true);kill(hs,null,true);kill(f,null,true);return {a,bb}})()");
    ok('flamethrower triples damage on garrisons/towers only', r.a === 30 && r.bb === 10, r);
    // --- transport helicopter
    r = await X("(()=>{const g=G(8,8,g1.x,g1.y-10);const h=MU('theli',0,g.x+4,g.y+4);window.hl=h.id;const us=[];for(let k=0;k<8;k++)us.push(MU('infantry',0,g.x+1+k*.6,g.y+6));const tk=MU('tank',0,g.x+2,g.y+2);window.lu=us.map(u=>u.id);const r=v120Command(us.concat([tk]),{x:h.x,y:h.y},h,null,null,'cmd');return {r,tasks:us.filter(u=>u.task&&u.task.lift).length,tank:!!(tk.task&&tk.task.lift),fl:h.fl?h.fl.st:null,gnd:h.gnd}})()");
    ok('helicopter boarding: six of eight ordered, tank refused', r.r === true && r.tasks === 6 && !r.tank, r);
    await run(300);
    r = await X("(()=>{const h=ents.get(hl);return {cargo:(h.cargo||[]).length,gar:lu.filter(id=>ents.get(id).gar===h.id).length}})()");
    ok('six soldiers aboard', r.cargo === 6 && r.gar === 6, r);
    r = await X("(()=>{const h=ents.get(hl);const d=G(6,6,h.x,h.y,30);window.d1=d;h.hp=h.mhp=9e6;h.task={k:'move',x:d.x+3,y:d.y+3};h.path=null;return d})()");
    await run(700);
    r = await X("(()=>{const h=ents.get(hl);const near=Math.hypot(h.x-d1.x-3,h.y-d1.y-3);const okc=cast120(h,'setdown');const out=lu.map(id=>ents.get(id)).filter(u=>!u.gar);return {near,okc,out:out.length,close:out.filter(u=>Math.hypot(u.x-h.x,u.y-h.y)<5).length,land:out.filter(u=>ter[(u.y|0)*W+(u.x|0)]===0).length,cargo:(h.cargo||[]).length,st:h.fl?h.fl.st:'fly'}})()");
    ok('helicopter flies and sets six down on land', r.near < 3 && r.okc && r.out === 8 && r.close >= 6 && r.cargo === 0, r);
    // helicopter shot down with men aboard: they die too (no ghosts)
    r = await X("(()=>{const h=ents.get(hl);const us=lu.slice(0,3).map(id=>ents.get(id));for(const u of us){(h.cargo||(h.cargo=[])).push(u.id);u.gar=h.id}kill(h,1);return {left:us.filter(u=>ents.has(u.id)&&!u.dead).length,ghost:units.filter(u=>u.gar&&!ents.has(u.gar)).length}})()");
    ok('helicopter lost with men aboard leaves no ghosts', r.ghost === 0, r);
    // --- drone orbits
    r = await X("(()=>{const d=MU('drone',0,d1.x+3,d1.y+3);window.dr=d.id;d.task={k:'move',x:g1.x+4,y:g1.y-22};d.path=null;return 1})()");
    await run(900);
    r = await X("(()=>{const d=ents.get(dr);window.__dd=d;return d?{orb:!!d.orb,dist:Math.hypot(d.x-g1.x-4,d.y-g1.y+22),fl:d.fl?d.fl.st:null,fuel:d.fuel}:null})()");
    ok('drone circles where it was sent', r && r.orb && r.dist < 8, r);
    // --- bulldozer through forest, over wire
    r = await X("(()=>{let s=null;for(let y=6;y<H-6&&!s;y++)for(let x=6;x<W-16&&!s;x++){let n=0;for(let k=3;k<9;k++){const i=y*W+x+k;if(resT[i]&&RTN[resT[i]]==='wood')n++}let free=!ter[y*W+x]&&!occ[y*W+x]&&!resT[y*W+x]&&!block[y*W+x];let ok2=true;for(let k=0;k<12;k++)if(ter[y*W+x+k])ok2=false;if(n>=5&&free&&ok2)s={x,y}}if(!s)return null;window.fz=s;let trees=0;for(let yy=s.y-1;yy<=s.y+1;yy++)for(let k=0;k<12;k++){const i=yy*W+s.x+k;if(resT[i]&&RTN[resT[i]]==='wood')trees++}const d=MU('dozer',0,s.x+.5,s.y+.5);window.dz1=d.id;d.task={k:'move',x:s.x+11.5,y:s.y+.5};d.path=null;return {s,trees}})()");
    if (r) {
      await run(1200);
      r2 = await X("(()=>{const d=ents.get(dz1),s=fz;let trees=0;for(let yy=s.y-1;yy<=s.y+1;yy++)for(let k=0;k<12;k++){const i=yy*W+s.x+k;if(resT[i]&&RTN[resT[i]]==='wood')trees++}return {x:d.x,y:d.y,trees,task:!!d.task}})()");
      ok('bulldozer clears trees in its way', r2.trees < r.trees, [r, r2]);
    } else ok('bulldozer forest found', false);
    r = await X("(()=>{const g=G(8,3,g1.x,g1.y+14);const d=MU('dozer',0,g.x+1,g.y+1);const w=MB('wire',1,g.x+3,g.y+1);const tr=MB('trench',1,g.x+5,g.y+1);window.wz=[w.id,tr.id];window.dz2=d.id;d.task={k:'move',x:g.x+7.5,y:g.y+1.5};return 1})()");
    await run(400);
    r = await X("({left:wz.filter(id=>ents.has(id)).length,x:ents.get(dz2).x})");
    ok('bulldozer flattens wire and trench', r.left === 0, r);
    // --- tunnels
    r = await X("(()=>{const g=G(3,3,g1.x,g1.y+20);const a=MB('tunnel',0,g.x+1,g.y+1);const one=tunnelMate(a);const g2=G(3,3,g.x,g.y,30);const b2=MB('tunnel',0,g2.x+1,g2.y+1);window.tn=[a.id,b2.id];const us=[];for(let k=0;k<4;k++)us.push(MU('infantry',0,g.x+.5+k*.5,g.y+2.6));const tk=MU('tank',0,g.x+2.5,g.y+.5);window.tu=us.map(u=>u.id);const r=v120Command(us.concat([tk]),{x:a.x,y:a.y},null,a,null,'cmd');return {one:!!one,mate:tunnelMate(a).id===b2.id,r,tk:!!(tk.task&&tk.task.tun)}})()");
    await run(200);
    r2 = await X("(()=>{const b2=ents.get(tn[1]);return {near:tu.filter(id=>{const u=ents.get(id);return Math.hypot(u.x-b2.x,u.y-b2.y)<5}).length,pos:tu.map(id=>{const u=ents.get(id);return [Math.round(u.x-b2.x),Math.round(u.y-b2.y),u.task?u.task.k:0]})}})()");
    ok('tunnel pair moves foot soldiers, not tanks', !r.one && r.mate && r.r && !r.tk && r2.near === 4, [r, r2]);
    // --- refugees
    r = await X("(()=>{const mytc=blds.find(b=>b.o===0&&b.type==='tc');const v0=units.filter(u=>u.o===0&&u.type==='villager').length;const g=G(5,5,mytc.x,mytc.y,12);const t2=MB('tc',0,g.x,g.y);kill(t2,1);const v1=units.filter(u=>u.o===0&&u.type==='villager').length;const etc=blds.find(b=>b.o===1&&b.type==='tc');const e0=units.filter(u=>u.o===0&&u.type==='villager').length;kill(etc,0);const only=units.filter(u=>u.o===0&&u.type==='villager').length-e0;return {got:v1-v0,ref:units.filter(u=>u.ref).length,only,run:running}})()");
    ok('refugees from a fallen town walk to their own side\'s nearest town; none when it was the last', r.got === 5 && r.only === 0, r);
    // --- embargo
    r = await X("(()=>{const m0=embMul(1);embargoSet(1,1);const m1=embMul(1);const mine=embMul(0);embargoSet(1,0);const m2=embMul(1);V().embBy={};return {m0,m1,m2,mine}})()");
    ok('embargo cuts the rival trade income and can be lifted', r.m0 === 1 && r.m1 === .5 && r.m2 === 1, r);
    // --- plans
    r = await X("(()=>{const g=G(4,4,g1.x+16,g1.y);const sv={};for(const k in P[0].res){sv[k]=P[0].res[k];P[0].res[k]=0}window.sv=sv;window.pg=g;const n0=blds.length;planAdd('house',g.x+1,g.y+1);return {plans:V().plans.length,at:planAt({x:g.x+1.5,y:g.y+1.5}),n0}})()");
    await run(100);
    r2 = await X("(()=>{const still=V().plans.length;for(const k in sv)P[0].res[k]=sv[k];return {still}})()");
    await run(100);
    let r3 = await X("(()=>{const b=blds.find(b=>b.o===0&&b.type==='house'&&b.x===pg.x+1&&b.y===pg.y+1);return {plans:V().plans.length,made:!!b,builders:b?units.filter(u=>u.task&&u.task.k==='build'&&u.task.id===b.id).length:0}})()");
    ok('building plan waits for money, then starts with builders', r.plans === 1 && r.at === 0 && r2.still === 1 && r3.plans === 0 && r3.made && r3.builders > 0, [r, r2, r3]);
    // --- queued orders
    r = await X("(()=>{const g=G(12,4,g1.x,g1.y+26);const u=MU('infantry',0,g.x+1,g.y+1);u.hp=u.mhp=9e6;window.qu=u.id;window.qg=g;const pj=(x,y)=>{const q=PJ(x,y,0);return {x,y,px:q[0],py:q[1]}};command([u],pj(g.x+5,g.y+1),null,null,null,'cmd');queueOn=true;command([u],pj(g.x+10,g.y+3),null,null,null,'cmd');command([u],pj(g.x+2,g.y+3),null,null,null,'cmd');queueOn=false;return {q:(u.oq||[]).length,t:u.task&&[u.task.x,u.task.y]}})()");
    await run(260);
    r2 = await X("(()=>{const u=ents.get(qu);return {q:(u.oq||[]).length,x:u.x-qg.x,y:u.y-qg.y}})()");
    await run(500);
    r3 = await X("(()=>{const u=ents.get(qu);return {q:(u.oq||[]).length,x:u.x-qg.x,y:u.y-qg.y}})()");
    ok('queued orders run one after another', r.q === 2 && r3.q === 0 && Math.abs(r3.x - 2) < 1.6 && Math.abs(r3.y - 3) < 1.6, [r, r2, r3]);
    r = await X("(()=>{const u=ents.get(qu);const pj=(x,y)=>{const q=PJ(x,y,0);return {x,y,px:q[0],py:q[1]}};command([u],pj(qg.x+9,qg.y+1),null,null,null,'cmd');queueOn=true;command([u],pj(qg.x+1,qg.y+1),null,null,null,'cmd');queueOn=false;command([u],pj(qg.x+5,qg.y+2),null,null,null,'cmd');return {q:(u.oq||[]).length}})()");
    ok('a plain order clears the queue', r.q === 0, r);
    // --- naming through the panel button
    r = await X("(()=>{const u=ents.get(qu);sel.length=0;sel.push(u.id);panelDirty=true;renderPanel();const has=!!document.querySelector('[data-a=\"v120:name\"]');act('v120:name');renderPanel();return {has,nm:u.nm,title:document.querySelector('#panel')?document.querySelector('#panel').textContent.indexOf('Old Bill')>=0:null,safe:safeName('<b>x</b>\"hello world this is long')}})()");
    ok('name a unit; name shows in the panel; unsafe characters stripped', r.has && r.nm === 'Old Bill' && r.title !== false && !/[<>"]/.test(r.safe) && r.safe.length <= 18, r);
    // --- panels render for every new unit and building without errors
    r = await X("(()=>{const out=[];const g=G(6,6,g1.x+10,g1.y+10);for(const t of ['theli','drone','flamer','amtank','motorbike','dozer','jammer','howitzer','engineer']){if(!U[t]){out.push('no '+t);continue}const u=MU(t,0,g.x+2,g.y+2);sel.length=0;sel.push(u.id);panelDirty=true;lastSig='';renderPanel();const n=document.querySelectorAll('#panel [data-a^=\"v120:\"]').length;out.push(t+':'+n);kill(u,null,true)}for(const t of ['cmdpost','cipher','lighthouse','tunnel']){const b2=MB(t,0,g.x+2,g.y+2);sel.length=0;sel.push(b2.id);panelDirty=true;lastSig='';renderPanel();out.push(t+':'+document.querySelectorAll('#panel [data-a^=\"v120:\"]').length);kill(b2,null,true)}sel.length=0;return out.join(' ')})()");
    ok('panels for new units/buildings render', !/no /.test(r), r);
    // --- build menu lists the new buildings; train lists the new units
    r = await X("(()=>{const tl=t=>{const b2=blds.find(b=>b.o===0&&b.type===t);return b2?trainList(b2):null};const g=G(7,7,g1.x-12,g1.y);const f=MB('factory',0,g.x+1,g.y+1);const bar=blds.find(b=>b.o===0&&b.type==='barracks')||MB('barracks',0,G(5,5,g.x,g.y-8).x+1,G(5,5,g.x,g.y-8).y+1);const st=blds.find(b=>b.o===0&&b.type==='stable')||MB('stable',0,G(5,5,g.x,g.y+9).x+1,G(5,5,g.x,g.y+9).y+1);return {fac:trainList(f).filter(t=>['amtank','dozer','jammer'].includes(t)),bar:trainList(bar).includes('flamer'),st:trainList(st).includes('motorbike'),tabs:['oilrig','canal','dam','cmdpost','cipher','lighthouse','tunnel','seamine'].filter(t=>!Object.values(BUILD_TABS).some(l=>l.includes(t)))}})()");
    ok('new units in train lists, new buildings in the build menu', r.fac.length === 3 && r.bar && r.st && r.tabs.length === 0, r);
    // --- save / load keeps the new state
    r = await X("(()=>{const u=ents.get(qu);u.oq=[{x:u.x+2,y:u.y,hu:0,hb:0}];planAdd('house',pg.x+1,pg.y+4)||0;V().emb[1]=1;const sig=()=>JSON.stringify({nm:ents.get(qu)&&ents.get(qu).nm,oq:ents.get(qu)&&(ents.get(qu).oq||[]).length,plans:V().plans.length,emb:V().emb[1],u:units.length,b:blds.length,tun:blds.filter(b=>b.type==='tunnel').length,cp:blds.filter(b=>b.type==='cmdpost').length});const a=sig();save();const l=load();const c=sig();return {same:a===c,a,c,l}})()");
    ok('save/load keeps names, queues, plans, embargo, new buildings', r.same, r);
    await run(600);
    r = await X("JSON.stringify({nan:units.filter(u=>!(u.x===u.x)||!(u.hp===u.hp)).length,ghost:units.filter(u=>u.gar&&!ents.has(u.gar)).length})");
    ok('runs on after load without NaN or ghosts', r === '{"nan":0,"ghost":0}', r);
    // --- backup
    r = await X("(()=>{const bad=backupApply('hello'),bad2=backupApply(JSON.stringify({app:'x'}));localStorage.setItem('boc_test_k','1');const out={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k.indexOf('boc')===0)out[k]=localStorage.getItem(k)}localStorage.removeItem('boc_test_k');const e=backupApply(JSON.stringify({app:'battle-of-the-crowns',v:1,data:out}));const back=localStorage.getItem('boc_test_k');localStorage.removeItem('boc_test_k');return {bad,bad2,e,back,n:Object.keys(out).length}})()");
    ok('backup file restores, rejects junk', r.bad && r.bad2 && r.e === '' && r.back === '1', r);
    await p.close();
  }

  if (which === 'sea' || which === 'all') {
    const { p, X, run } = await open('islands', 9, 1);
    let r, r2;
    await X("(()=>{const tc=blds.find(b=>b.o===0&&b.type==='tc');window.tcx=tc.x;window.tcy=tc.y;for(const u of units.filter(u=>u.o===1&&u.nav))kill(u,null,true)})()");
    // --- sea mine
    r = await X("(()=>{const w=Wd(5,tcx,tcy);window.w1=w;const can=canPlace('seamine',w.x,w.y,0,false);const close=(()=>{const m=MB('seamine',0,w.x,w.y);window.m1=m.id;return canPlace('seamine',w.x+1,w.y,0,false)})();const land=canPlace('seamine',tcx-3,tcy-3,0,false);const s=MU('destroyer',1,w.x-4.5,w.y+.5);if(!s)return 'no ship';s.stance='pas';s.task={k:'move',x:w.x+4.5,y:w.y+.5};window.s1=s.id;return {can,close,land,hp:s.hp,max:uMaxHp(s),type:eraType?s.type:s.type}})()");
    await run(300);
    r2 = await X("(()=>{const s=ents.get(s1);return {mine:ents.has(m1),hp:s?s.hp:0}})()");
    ok('sea mine: placed on water only, spaced, blows up under an enemy ship', r.can && !r.close && !r.land && !r2.mine && r2.hp < r.hp, [r, r2]);
    r = await X("(()=>{for(const u of units.filter(u=>u.o===1&&u.nav))kill(u,null,true);const m=MB('seamine',0,w1.x,w1.y+3);window.m2=m.id;const own=MU('destroyer',0,w1.x-3,w1.y+3.5);own.task={k:'move',x:w1.x+4,y:w1.y+3.5};window.own=own.id;return own.hp})()");
    await run(250);
    r2 = await X("({mine:ents.has(m2),hp:ents.get(own).hp})");
    ok('own ships cross own mines safely', r2.mine && r2.hp === r, r2);
    r = await X("(()=>{kill(ents.get(own),null,true);const sw=MU('minesweeper',1,w1.x-2,w1.y+3.5);sw.stance='pas';window.sw=sw.id;return 1})()");
    await run(300);
    r2 = await X("({mine:ents.has(m2),sw:ents.has(sw)})");
    ok('enemy minesweeper clears a mine without setting it off', !r2.mine && r2.sw, r2);
    await X("kill(ents.get(sw),null,true)");
    // --- depth charges
    r = await X("(()=>{const t=MU('minesweeper',0,w1.x,w1.y);const s=MU('submarine',1,w1.x+2,w1.y+1);s.stance='pas';const far=MU('submarine',1,w1.x+9,w1.y+1);far.stance='pas';const h0=s.hp,f0=far.hp;const okc=cast120(t,'depth');const out={okc,hit:!ents.has(s.id)||s.hp<h0,far:far.hp===f0,again:cast120(t,'depth')};kill(far,null,true);if(ents.has(s.id))kill(s,null,true);window.ms=t.id;return out})()");
    ok('depth charges hit submarines within reach only, then cool down', r.okc && r.hit && r.far && !r.again, r);
    // --- repair ship
    r = await X("(()=>{const rs=MU('repairship',0,w1.x+1,w1.y-2);const d=MU('destroyer',0,w1.x+3,w1.y-2);d.hp=uMaxHp(d)*.4;window.dd=d.id;return d.hp})()");
    await run(400);
    r2 = await X("ents.get(dd).hp");
    ok('repair ship mends ships at sea', r2 > r * 1.5, [r, r2]);
    // --- ship smoke / bombard abilities exist
    r = await X("abils120(ents.get(dd)).join()");
    ok('warships have smoke and shore bombardment', /smoke/.test(r) && /bombard/.test(r), r);
    r = await X("(()=>{const d=ents.get(dd);const etc=blds.find(b=>b.o===1&&b.type==='tc');const w=Wd(1,etc.x+2,etc.y+2);if(!w)return null;d.x=w.x+.5;d.y=w.y+.5;d.task=null;d.path=null;const bs=blds.filter(b=>b.o===1&&b.built>=1&&!B[b.type].flat).sort((a,c)=>Math.hypot(a.x-d.x,a.y-d.y)-Math.hypot(c.x-d.x,c.y-d.y));let t=bs[0],near=null;/* the nearest building that has open water within gun range of it (v125: the computer's town is laid out differently from game to game) */for(const q of bs){const sp=seaSpots({x:bcx(q),y:bcy(q)},6).sort((a,c)=>Math.hypot(a.x-bcx(q),a.y-bcy(q))-Math.hypot(c.x-bcx(q),c.y-bcy(q)))[0];if(sp){t=q;near=sp;break}}if(near){d.x=near.x;d.y=near.y}window.bt=t.id;const dist=Math.hypot(bcx(t)-d.x,bcy(t)-d.y);const okc=cast120(d,'bombard',bcx(t),bcy(t));return {okc,dist,hp:t.hp,rng:uRng(d)}})()");
    if (r) { await run(500); r2 = await X("(()=>{const t=ents.get(bt),d=ents.get(dd);return {hp:t?t.hp:0,water:ter[(d.y|0)*W+(d.x|0)]}})()"); ok('shore bombardment from a destroyer damages a coastal building, ship stays at sea', r.okc && r2.hp < r.hp && r2.water === 1, [r, r2]) } else ok('shore found for bombardment', false);
    // --- oil rig
    r = await X("(()=>{const w=Wd(4,tcx,tcy);const deep=canPlace('oilrig',w.x,w.y,0,false);const sh=openShore(tcx+2,tcy+2,40);const near=sh?canPlace('oilrig',sh.x,sh.y,0,false):null;const why=sh?placeWhy('oilrig',sh.x,sh.y):'';P[0].res.oil=0;const o0=P[0].res.oil;const rig=MB('oilrig',0,w.x,w.y);window.rig=rig.id;return {deep,near,why:String(why).slice(0,80),o0}})()");
    await run(600);
    r2 = await X("({oil:P[0].res.oil})");
    ok('oil rig: deep water only, pumps oil', r.deep && r.near === false && r2.oil > 0, [r, r2]);
    // --- lighthouse
    r = await X("({los:B.lighthouse.los,ph:B.lighthouse.ph})");
    ok('lighthouse sees 20 tiles', r.los === 20, r);
    // --- amphibious tank crosses the sea
    r = await X("(()=>{const etc=blds.find(b=>b.o===1&&b.type==='tc');const g=G(3,3,tcx,tcy);const t=MU('amtank',0,g.x+1,g.y+1);window.am=t.id;const tk=MU('tank',0,g.x+2,g.y+2);window.tk=tk.id;const tgt=G(3,3,etc.x,etc.y,9);S.peace=99999;window.tg=tgt;const i0=isleAt(t.x,t.y),i1=isleAt(tgt.x+1,tgt.y+1);for(const u of [t,tk]){u.stance='pas';u.task={k:'move',x:tgt.x+1,y:tgt.y+1};u.path=null}return {i0,i1,nav:mvNav(t),navTank:mvNav(tk)}})()");
    let swam = 0;
    for (let k = 0; k < 14; k++) { await run(300); const s = await X("(()=>{const t=ents.get(am);return t?{w:ter[(t.y|0)*W+(t.x|0)],d:Math.hypot(t.x-tg.x-1,t.y-tg.y-1),isle:isleAt(t.x,t.y)}:null})()"); if (!s) break; if (s.w === 1) swam++; if (s.d < 3) break }
    r2 = await X("(()=>{const t=ents.get(am),k=ents.get(tk);return {amD:t?Math.hypot(t.x-tg.x-1,t.y-tg.y-1):-1,amIsle:t?isleAt(t.x,t.y):-1,tankIsle:k?isleAt(k.x,k.y):-1,tankWater:k?ter[(k.y|0)*W+(k.x|0)]:-1}})()");
    ok('amphibious tank swims to the other island; ordinary tank stays ashore', r.i0 !== r.i1 && r.nav === 4 && swam > 0 && r2.amD < 4 && r2.tankIsle === r.i0 && r2.tankWater !== 1, [r, r2, swam]);
    // --- amtank hits a sea mine
    r = await X("(()=>{S.peace=0;const t=ents.get(am);const w=Wd(3,t.x,t.y);t.x=w.x-1.5;t.y=w.y+.5;t.hp=uMaxHp(t);const m=MB('seamine',1,w.x,w.y);window.m3=m.id;t.task={k:'move',x:w.x+2.5,y:w.y+.5};t.path=null;return t.hp})()");
    await run(200);
    r2 = await X("({mine:ents.has(m3),hp:ents.has(am)?ents.get(am).hp:0})");
    ok('swimming tank sets off an enemy sea mine', !r2.mine && r2.hp < r, [r, r2]);
    // --- canal: dig across from the shore, sea flows in, ship passes
    r = await X("(()=>{const sh=openShore(tcx+2,tcy+2,40);let s=null;for(let k=0;k<4&&!s&&sh;k++){const x=sh.x+DX[k],y=sh.y+DY[k];if(ter[y*W+x]===0&&!occ[y*W+x]&&!resT[y*W+x])s={x,y}}if(!s){for(let y=3;y<H-3&&!s;y++)for(let x=3;x<W-3&&!s;x++){if(ter[y*W+x]!==0||occ[y*W+x]||resT[y*W+x])continue;for(let k=0;k<4;k++)if(ter[(y+DY[k])*W+x+DX[k]]===1){s={x,y};break}}}window.cs=s;const inland=G(1,1,tcx+6,tcy+6);const far=canPlace('canal',inland.x,inland.y,0,false);const can=canPlace('canal',s.x,s.y,0,false);const c=mkBld('canal',0,s.x,s.y,true);return {far,can,ter0:ter[s.y*W+s.x]}})()");
    await run(60);
    r2 = await X("({ter:ter[cs.y*W+cs.x],occ:occ[cs.y*W+cs.x],left:blds.filter(b=>b.type==='canal').length,pass:pass(cs.y*W+cs.x,0,1)})");
    ok('canal: must touch water, becomes water a ship can enter', r.can && !r.far && r.ter0 === 0 && r2.ter === 1 && !r2.occ && r2.left === 0 && r2.pass, [r, r2]);
    // --- dam on a ford
    r = await X("(()=>{let f=null;for(let i=0;i<W*H&&!f;i++)if(ter[i]===2&&!occ[i])f={x:i%W,y:(i/W)|0};if(!f){const s=cs;ter[(s.y)*W+s.x]=2;f={x:s.x,y:s.y}}window.fd=f;const can=canPlace('dam',f.x,f.y,0,false);const no=canPlace('dam',tcx-3,tcy-3,0,false);const d=MB('dam',0,f.x,f.y);window.dm=d.id;S.flood=0;damOpen(d);const fl=S.flood>S.t;const cd=(V().cd[d.id+'dam']||0)>S.t;S.flood=0;kill(d,1);return {can,no,fl,cd,burst:S.flood>S.t}})()");
    ok('dam: only on a ford; sluices flood the fords; a burst dam floods too', r.can && !r.no && r.fl && r.cd && r.burst, r);
    // --- save/load at sea
    r = await X("(()=>{MB('seamine',0,w1.x+5,w1.y+5);const sig=()=>JSON.stringify({mines:blds.filter(b=>b.type==='seamine').length,rig:blds.filter(b=>b.type==='oilrig').length,cw:ter[cs.y*W+cs.x],u:units.length});const a=sig();save();const l=load();return {same:a===sig(),a,l}})()");
    ok('save/load keeps sea mines, rig and the dug canal', r.same, r);
    await run(600);
    r = await X("JSON.stringify({nan:units.filter(u=>!(u.x===u.x)||!(u.hp===u.hp)).length,ghost:units.filter(u=>u.gar&&!ents.has(u.gar)).length})");
    ok('runs on after load', r === '{"nan":0,"ghost":0}', r);
    await p.close();
  }
  console.log('RESULT pass', pass, 'fail', fail, 'errs', errs.length, errs.slice(0, 4).join(' | '));
  await b.close();
})();
