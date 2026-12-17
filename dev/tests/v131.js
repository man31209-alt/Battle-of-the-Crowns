/* v131 space travel. node v131.js [a|b|c]  (server on :8765) */
const { chromium } = require('playwright');
const part = process.argv[2] || 'a';
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); const errs = []; p.on('pageerror', e => errs.push(String(e.stack || e).slice(0, 400)));
  await p.goto('http://localhost:8765/?seed=' + (process.env.SEED || 7)); await p.waitForTimeout(3500);
  const X = c => p.evaluate(c => __boc.X(c), c); const run = n => p.evaluate(n => { __boc.X('paused=false'); __boc.fast(n) }, n);
  let fails = 0; const ok = (n, v, x) => { if (!v) fails++; console.log((v ? 'ok   ' : 'FAIL ') + n + (x !== undefined ? '  ' + JSON.stringify(x) : '')) };
  const start = async (o) => { await X(`newGame(Object.assign({civ:'english',map:'mainland',size:'s',rivals:1,allies:0,diff:1,peace:90,vmode:'conquest',res:'std',pop:200,seasons:0,startAge:9,space:1},${JSON.stringify(o || {})}),false);document.querySelectorAll('.screen').forEach(s=>s.hidden=true);if(!running)beginPlay();paused=false;1`); await run(100) };
  if (part === 'a') {
    await start();
    ok('worlds made', await X(`!!S.space&&S.space.r.length===4`), await X(`[W,H]`));
    await X(`P[0].res={food:9e4,wood:9e4,gold:9e4,stone:9e4,iron:9e3,oil:9e3,he3:0};1`);
    ok('colony building refused on Earth', await X(`(()=>{const t=blds.find(b=>b.o===0&&b.type==='tc');return !!spWhy('hab',t.x+8,t.y+8)})()`));
    ok('ordinary building refused on the Moon', await X(`(()=>{const r=S.space.r[1];return !!spWhy('barracks',r[0]+(r[2]>>1)-32+30,r[1]+(r[2]>>1)-32+30)&&!v120Place('barracks',r[0]+(r[2]>>1)-32+30,r[1]+(r[2]>>1)-32+30,0)})()`));
    ok('greenhouse is Mars only', await X(`(()=>{const r=S.space.r[1],m=S.space.r[2];return !!spWhy('greenhouse',r[0]+(r[2]>>1)-32+30,r[1]+(r[2]>>1)-32+30)&&!spWhy('greenhouse',m[0]+(m[2]>>1)-40+40,m[1]+(m[2]>>1)-40+40)})()`));
    ok('train lists', await X(`trainList(blds.find(b=>b.o===0&&b.type==='tc')).indexOf('wbot')>=0`), await X(`trainList(blds.find(b=>b.o===0&&b.type==='tc'))`));
    // pad and crew
    const pad = await X(`(()=>{const t=blds.find(b=>b.o===0&&b.type==='tc');for(let r=5;r<30;r++)for(let a=0;a<16;a++){const x=(t.x+Math.cos(a)*r)|0,y=(t.y+Math.sin(a)*r)|0;if(canPlace('spaceport',x,y,0)){const b=mkBld('spaceport',0,x,y,true);for(let i=0;i<3;i++)mkUnit('wbot',0,x+i,y+5);for(let i=0;i<2;i++)mkUnit('trooper',0,x+i,y+6);mkUnit('rover',0,x+3,y+6);return b.id}}return 0})()`);
    ok('pad placed', pad > 0);
    const pop0 = await X(`calcPop(P[0]),P[0].pop`);
    await X(`(()=>{const b=ents.get(${pad});const mine=units.filter(u=>u.o===0&&U[u.type].sp);v120Command(mine,{x:b.x+2,y:b.y+2},null,b,null,0);const v=units.find(u=>u.o===0&&u.type==='villager');return v120Command([v],{x:b.x+2,y:b.y+2},null,b,null,0)})()`);
    await run(400);
    ok('crew aboard', await X(`ents.get(${pad}).gar.length`) === 6, await X(`ents.get(${pad}).gar.length`));
    ok('no pad on the Moon: needs a spot', await X(`spDest(0,1)`) === null);
    ok('Mars shut until Robotic', /Robotic/.test(await X(`P[0].phase=9,spLaunch(ents.get(${pad}),2,0,0,0)`)));
    const m = await X(`(()=>{const r=S.space.r[1];return spLaunch(ents.get(${pad}),1,r[0]+(r[2]>>1)-32+32,r[1]+(r[2]>>1)-32+32,0)})()`);
    ok('launch accepted', m === '', m);
    await run(60); ok('still on the pad in the countdown', await X(`!!ents.get(${pad}).spGo&&S.space.fl.length===0`));
    await run(80); ok('in flight, units gone from the map', await X(`S.space.fl.length===1&&units.filter(u=>u.o===0&&U[u.type].sp).length===0`), await X(`S.space.fl[0].dur`));
    await run(1300);
    ok('landed on the Moon', await X(`units.filter(u=>u.o===0&&u.w0===1&&wAt(u.x,u.y)===1).length`) === 6);
    ok('Earth population does not count them', await X(`calcPop(P[0]),P[0].pop`) === pop0 - 6, [pop0, await X(`P[0].pop`)]);
    ok('world button shown', await X(`!document.getElementById('worldBtn').hidden`));
    // colony
    await X(`(()=>{const r=S.space.r[1],x=r[0]+(r[2]>>1)-32+30,y=r[1]+(r[2]>>1)-32+26;for(let yy=r[1];yy<r[1]+r[2];yy++)for(let xx=r[0];xx<r[0]+r[2];xx++)explored[yy*W+xx]=1;mkBld('hab',0,x,y,true);mkBld('solar',0,x+4,y,true);const ts=spHeTiles(1);let best=ts[0],bd=1e9;for(const t of ts){const d=Math.hypot(t[0]-x,t[1]-y);if(d<bd){bd=d;best=t}}for(let rr=2;rr<8;rr++)for(let a=0;a<12;a++){const X=(best[0]+Math.cos(a)*rr)|0,Y=(best[1]+Math.sin(a)*rr)|0;if(canPlace('he3depot',X,Y,0)){mkBld('he3depot',0,X,Y,true);for(const u of units)if(u.o===0&&u.type==='wbot'){u.task={k:'gather',rt:'he3',tx:best[0],ty:best[1]};u.path=null}return 1}}return 0})()`);
    await run(1600);
    const he = await X(`spSt(0).he3[1]`);
    ok('Helium-3 mined into the colony stock, not the treasury', he > 5 && await X(`P[0].res.he3`) === 0, he);
    if (!(he > 5)) console.log('DIAG', JSON.stringify(await X(`({w:units.filter(u=>u.o===0&&u.type==='wbot').map(u=>[u.x|0,u.y|0,u.w0,u.task&&u.task.k,u.task&&u.task.tx,u.task&&u.task.ty,u.carry,u.gar||0,!!u.path]),d:blds.filter(b=>b.type==='he3depot').map(b=>[b.x,b.y,b.built]),r:S.space.r[1],over:S.over||0,t:S.t|0})`)));
    ok('colony cap from domes', await X(`[spCap(0,1),spPop(0,1)]`).then(v => v[0] === 18 && v[1] === 6), await X(`[spCap(0,1),spPop(0,1)]`));
    ok('habitat trains a trooper but not a villager', await X(`(()=>{const h=blds.find(b=>b.type==='hab');return unitOk(P[0],'trooper',h)&&!unitOk(P[0],'villager',h)&&!unitOk(P[0],'smg',h)})()`));
    ok('power ok with one array', await X(`spPower(0,1)`).then(v => v.ok), await X(`spPower(0,1)`));
    // home leg
    const pad2 = await X(`(()=>{const r=S.space.r[1];for(let rr=3;rr<20;rr++)for(let a=0;a<16;a++){const x=(r[0]+(r[2]>>1)-32+32+Math.cos(a)*rr)|0,y=(r[1]+(r[2]>>1)-32+36+Math.sin(a)*rr)|0;if(canPlace('spaceport',x,y,0))return mkBld('spaceport',0,x,y,true).id}return 0})()`);
    ok('pad on the Moon', pad2 > 0);
    await X(`spSt(0).he3[1]=200;1`);
    ok('launch home with only Helium-3', await X(`spLaunch(ents.get(${pad2}),0,null,null,0)`) === '');
    await run(1400);
    ok('Helium-3 reached the treasury', await X(`P[0].res.he3`) >= 199, await X(`P[0].res.he3`));
    // fusion
    await X(`(()=>{const t=blds.find(b=>b.o===0&&b.type==='tc');for(let r=5;r<30;r++)for(let a=0;a<16;a++){const x=(t.x+Math.cos(a)*r)|0,y=(t.y+Math.sin(a)*r)|0;if(canPlace('fusion',x,y,0)){mkBld('fusion',0,x,y,true);return 1}}})()`);
    const c0 = await X(`costOf(P[0],U.robot.cost,'u','robot').gold`); await run(60);
    ok('fusion running, robots cheaper', await X(`P[0].fus>S.t`) && await X(`costOf(P[0],U.robot.cost,'u','robot').gold`) < c0, [c0, await X(`costOf(P[0],U.robot.cost,'u','robot').gold`)]);
    await X(`P[0].res.he3=0;1`); await run(100);
    ok('fusion stops when dry', await X(`!(P[0].fus>S.t)`) && await X(`costOf(P[0],U.robot.cost,'u','robot').gold`) === c0);
    // station
    await X(`P[0].res.he3=900;ents.get(${pad}).spCd=0;1`);
    ok('module 1', await X(`spModule(ents.get(${pad}))`) === '' && await X(`spSt(0).mod`) === 1);
    ok('flights shorter', await X(`spDur(0,0,1)`) === 36, await X(`spDur(0,0,1)`));
    await X(`ents.get(${pad}).spCd=0;spModule(ents.get(${pad}));ents.get(${pad}).spCd=0;spModule(ents.get(${pad}));1`);
    ok('station complete', await X(`spSt(0).mod`) === 3);
    await X(`sel=[${pad}];v121Act('spsurvey','',selection());1`); await run(25);
    ok('survey shows Earth', await X(`(()=>{const e=blds.find(b=>b.o===1&&b.type==='tc');return vis[e.y*W+e.x]})()`) === 1);
    const eh = await X(`(()=>{S.peace=0;const e=blds.find(b=>b.o===1&&b.type==='tc');const m=spStrike(0,e.x+1,e.y+1);return [m,e.hp]})()`);
    await run(120);
    ok('orbital strike hurts the target', eh[0] === '' && await X(`blds.find(b=>b.o===1&&b.type==='tc').hp`) < eh[1], eh);
    // losses on the pad
    await X(`(()=>{const b=ents.get(${pad});b.spCd=0;for(let i=0;i<2;i++){const u=mkUnit('trooper',0,b.x+1,b.y+5);u.task={k:'gar',id:b.id}}})()`); await run(300);
    const n0 = await X(`units.filter(u=>u.o===0&&u.type==='trooper').length`);
    await X(`(()=>{const r=S.space.r[1];spLaunch(ents.get(${pad}),1,null,null,ents.get(${pad2}).id)})()`); await run(30);
    await X(`kill(ents.get(${pad}),null,true);1`); await run(60);
    ok('pad destroyed in the countdown: crew lost', await X(`units.filter(u=>u.o===0&&u.type==='trooper').length`) === n0 - 2 && await X(`S.space.fl.length`) === 0, [n0, await X(`units.filter(u=>u.o===0&&u.type==='trooper').length`)]);
    // sealed worlds
    await X(`(()=>{const u=units.find(u=>u.o===0&&u.w0===1&&u.type==='trooper');const t=blds.find(b=>b.o===0&&b.type==='tc');u.task={k:'move',x:t.x,y:t.y+4};u.path=null})()`); await run(300);
    ok('no walking between worlds', await X(`units.every(u=>wAt(u.x,u.y)===u.w0||u.gar)`));
    // save and load
    const before = await X(`[W,units.length,blds.length,spSt(0).mod,Math.floor(spSt(0).he3[1])]`);
    await X(`paused=true;save('boc_t131');1`); await X(`load('boc_t131')`);
    const after = await X(`[W,units.length,blds.length,spSt(0).mod,Math.floor(spSt(0).he3[1])]`);
    ok('save and load keep the worlds', JSON.stringify(before) === JSON.stringify(after), [before, after]);
    await p.screenshot({ path: 'v131a.png' });
  }
  if (part === 'b') { /* the computer in space */
    await start({ peace: 90, rivals: 2, diff: 2 });
    await X(`for(const q of P)if(q.ai){q.res.food+=6e4;q.res.wood+=6e4;q.res.gold+=6e4;q.res.stone+=6e4}1`);
    for (let i = 0; i < 16; i++) { await run(1200); await X(`for(const q of P)if(q.ai){q.res.gold+=3000;q.res.wood+=2000}1`) }
    const r = await X(`P.filter(q=>q.ai).map(q=>({pad:blds.filter(b=>b.o===q.i&&b.type==='spaceport').length,moon:blds.filter(b=>b.o===q.i&&wAt(b.x,b.y)===1).map(b=>b.type),un:units.filter(u=>u.o===q.i&&u.w0===1).length,he:Math.floor(q.res.he3||0),st:spSt(q.i).he3,fus:blds.filter(b=>b.o===q.i&&b.type==='fusion').length,mod:spSt(q.i).mod}))`);
    console.log(JSON.stringify(r));
    ok('game still running', await X(`running&&!S.over`), await X(`S.t|0`));
    ok('a computer built a Launch Pad', r.some(q => q.pad > 0));
    ok('a computer has a Moon colony', r.some(q => q.moon.indexOf('hab') >= 0));
    ok('a computer mined Helium-3', r.some(q => q.he > 0 || q.st[1] > 0 || q.fus));
    ok('a computer brought Helium-3 home and built a Fusion Plant', r.some(q => q.fus > 0));
    console.log('moon losses', await X(`S.stats?JSON.stringify(P.map(q=>q.stats&&q.stats.lost)):0`));
    ok('nobody is on the wrong world', await X(`units.every(u=>u.gar||u.w0==null||wAt(u.x,u.y)===u.w0)`));
    await X(`spView(1);explored.fill(1);1`); await p.waitForTimeout(500); await p.screenshot({ path: 'v131b.png' });
  }
  if (part === 'c') { /* power, breaches, governor, standing route, a raid on the player's colony */
    await start();
    await X(`P[0].res={food:9e4,wood:9e4,gold:9e4,stone:9e4,iron:9e3,oil:9e3,he3:0};(()=>{const r=S.space.r[1];for(let y=r[1];y<r[1]+r[2];y++)for(let x=r[0];x<r[0]+r[2];x++)explored[y*W+x]=1})();1`);
    const put = (t, dx, dy) => X(`(()=>{const r=S.space.r[1],cx=r[0]+(r[2]>>1)-32+32,cy=r[1]+(r[2]>>1)-32+32;for(let rr=0;rr<8;rr++)for(let a=0;a<12;a++){const x=(cx+${dx}+Math.cos(a)*rr)|0,y=(cy+${dy}+Math.sin(a)*rr)|0;if(canPlace('${t}',x,y,0))return mkBld('${t}',0,x,y,true).id}return 0})()`);
    const hab = await put('hab', 0, -4), sol = await put('solar', 5, -5), las = await put('laser', -4, 4), dome = await put('dome', 5, 1), pad = await put('spaceport', -9, 0);
    ok('colony placed', hab && sol && las && dome && pad);
    await X(`(()=>{const r=S.space.r[1];for(let i=0;i<3;i++){const s=spSpot(r[0]+(r[2]>>1)-32+32+i,r[1]+(r[2]>>1)-32+38,0);mkUnit('wbot',0,s.x,s.y).w0=1}})()`);
    ok('cap counts habitat and dome', await X(`spCap(0,1)`) === 26, await X(`spCap(0,1)`));
    await X(`ents.get(${dome}).hp=bMaxHp(ents.get(${dome}))*.3;1`); await run(120);
    ok('a holed dome houses nobody', await X(`spCap(0,1)`) === 18 && await X(`ents.get(${dome}).brc`) === 1, await X(`spCap(0,1)`));
    ok('power enough', await X(`spPower(0,1).ok`));
    await X(`kill(ents.get(${sol}),null,true);1`); await run(120);
    ok('no array: short of power, turret dark', await X(`!spPower(0,1).ok&&ents.get(${las}).cd>0`), await X(`[spPower(0,1),ents.get(${las}).cd]`));
    await put('solar', 5, -5); await put('solar', 9, -2);
    // governor
    await X(`sel=[${hab}];panelDirty=true;lastSig='';renderPanel();1`);
    ok('governor button', await p.evaluate(() => { const el = document.querySelector('[data-a="v120:spgov"]'); if (!el) return false; el.click(); return true }));
    ok('governor on', await X(`!!spSt(0).gov[1]`));
    await run(2400);
    const g = await X(`[Math.floor(spSt(0).he3[1]),units.filter(u=>u.o===0&&u.type==='wbot'&&u.w0===1).length,P[0].res.he3|0,S.space.fl.length]`);
    ok('governor mines, builds robots and ships home', (g[0] > 0 || g[2] > 0 || g[3] > 0) && g[1] > 3, [g, await X(`({rb:units.filter(u=>u.o===0&&u.type==='wbot'&&u.w0===1).map(u=>[u.task&&u.task.k,u.x|0,u.y|0,u.carry&&u.carry.n,u.idleT]),night:typeof spNight==='function'&&spNight(),pw:spPower(0,1),ice:spSt(0).ice,gov:spSt(0).gov,dep:blds.filter(b=>b.o===0&&wAt(b.x,b.y)===1).map(b=>[b.type,b.built,b.npw]),he:spHeTiles(1).length,t:S.t|0})`)]);
    await run(3000);
    ok('Helium-3 came home by itself', await X(`P[0].res.he3`) > 0, await X(`[P[0].res.he3|0,Math.floor(spSt(0).he3[1])]`));
    // an enemy lands and attacks
    await X(`(()=>{const r=S.space.r[1];for(let i=0;i<6;i++){const s=spSpot(r[0]+(r[2]>>1)-32+20+i,r[1]+(r[2]>>1)-32+44,1);const u=mkUnit(i<4?'trooper':'rover',1,s.x,s.y);u.w0=1;u.task={k:'amove',x:r[0]+(r[2]>>1)-32+32,y:r[1]+(r[2]>>1)-32+30}}S.sbx={ai:1,me:1};S.space.t0=S.t/* daylight: the lasers have power */})()`);
    const hp0 = await X(`blds.filter(b=>b.o===0&&wAt(b.x,b.y)===1).reduce((a,b)=>a+b.hp,0)`);
    await X(`spView(0);1`); await run(900);
    ok('the colony is attacked', await X(`blds.filter(b=>b.o===0&&wAt(b.x,b.y)===1).reduce((a,b)=>a+b.hp,0)`) < hp0);
    ok('the world button flags it', await X(`!!S.space.alert&&S.space.alert.k===1`) , await X(`document.getElementById('worldBtn').className`));
    ok('lasers shoot back', await X(`units.filter(u=>u.o===1&&u.w0===1).length<6||units.some(u=>u.o===1&&u.w0===1&&u.hp<uMaxHp(u)*.8)`), await X(`units.filter(u=>u.o===1&&u.w0===1).map(u=>Math.round(u.hp))`));
  }
  if (part === 'd') { /* review fixes: colony training with Earth full, saving in a countdown, lasers without power */
    await start();
    await X(`P[0].res={food:9e4,wood:9e4,gold:9e4,stone:9e4,iron:9e3,oil:9e3,he3:0};(()=>{const r=S.space.r[1];for(let y=r[1];y<r[1]+r[2];y++)for(let x=r[0];x<r[0]+r[2];x++)explored[y*W+x]=1})();1`);
    const put = (t, dx, dy) => X(`(()=>{const r=S.space.r[1],cx=r[0]+(r[2]>>1)-32+32,cy=r[1]+(r[2]>>1)-32+32;for(let rr=0;rr<8;rr++)for(let a=0;a<12;a++){const x=(cx+${dx}+Math.cos(a)*rr)|0,y=(cy+${dy}+Math.sin(a)*rr)|0;if(canPlace('${t}',x,y,0))return mkBld('${t}',0,x,y,true).id}return 0})()`);
    const hab = await put('hab', 0, -4), sol = await put('solar', 5, -5), las = await put('laser', -4, 4), pad = await put('spaceport', -9, 0);
    await X(`(()=>{const t=blds.find(b=>b.o===0&&b.type==='tc');calcPop(P[0]);for(let i=0;i<260&&P[0].pop<P[0].popCap;i++){const s=spotsNear({x:t.x+2,y:t.y+6},1,0)[0];if(!s)break;mkUnit('smg',0,s.x,s.y);calcPop(P[0])}return [P[0].pop,P[0].popCap]})()`);
    ok('Earth is full', await X(`P[0].pop>=P[0].popCap`), await X(`[P[0].pop,P[0].popCap]`));
    await X(`(()=>{const h=ents.get(${hab});h.queue.push({u:'trooper',p:0,cost:{},n:5})})()`); await run(2600);
    ok('the colony still trains', await X(`units.filter(u=>u.o===0&&u.type==='trooper'&&wAt(u.x,u.y)===1).length`) === 5, await X(`units.filter(u=>u.o===0&&u.type==='trooper'&&wAt(u.x,u.y)===1).length`));
    await X(`(()=>{const h=ents.get(${hab});h.queue.push({u:'trooper',p:0,cost:{},n:20})})()`); await run(9000);
    ok('but never past its own limit', await X(`spHere(0,1)`) === 18, await X(`[spHere(0,1),spCap(0,1)]`));
    await X(`ents.get(${hab}).queue.length=0;1`);
    // save in the countdown
    await X(`(()=>{const b=ents.get(${pad});const us=units.filter(u=>u.o===0&&u.type==='trooper').slice(0,3);for(const u of us){u.task={k:'gar',id:b.id};u.path=null}})()`); await run(500);
    ok('three aboard', await X(`ents.get(${pad}).gar.length`) === 3);
    ok('launch home', await X(`spLaunch(ents.get(${pad}),0,null,null,0)`) === ''); await run(40);
    await X(`paused=true;save('boc_t131');1`); await X(`load('boc_t131')`);
    ok('countdown survives a save', await X(`!!ents.get(${pad}).spGo`)); await run(200);
    ok('and the rocket leaves', await X(`S.space.fl.length`) === 1 && await X(`ents.get(${pad}).gar.length`) === 0);
    await run(1400);
    ok('and lands on Earth', await X(`units.filter(u=>u.o===0&&u.type==='trooper'&&wAt(u.x,u.y)===0).length`) === 3);
    // batch of five needs room for five
    ok('room for one', await X(`batch5=false;unitOk(P[0],'trooper',ents.get(${hab}))`) === true, await X(`[spPop(0,1),spCap(0,1)]`));
    ok('no room for a batch of five', await X(`batch5=true;const r=unitOk(P[0],'trooper',ents.get(${hab}));batch5=false;r`) === false);
    // a pad captured in the countdown does not launch
    await X(`(()=>{const b=ents.get(${pad});const us=units.filter(u=>u.o===0&&u.type==='trooper'&&wAt(u.x,u.y)===1).slice(0,2);for(const u of us){u.task={k:'gar',id:b.id};u.path=null}})()`); await run(500);
    ok('two aboard', await X(`ents.get(${pad}).gar.length`) === 2);
    await X(`ents.get(${pad}).spCd=0;spSt(0).he3[1]=40;1`);
    ok('launch again', await X(`spLaunch(ents.get(${pad}),0,null,null,0)`) === '', await X(`spLaunch(ents.get(${pad}),0,null,null,0)`));
    const he0 = await X(`(spSt(0).he3[1]||0)+((ents.get(${pad}).spGo||{}).he||0)`);
    await X(`(()=>{const b=ents.get(${pad});b.spGo.t=S.t+.4;b.o=1})()`); await run(200);
    ok('captured pad: no flight', await X(`S.space.fl.filter(f=>S.t<f.t0+f.dur).length`) === 0 && await X(`!ents.get(${pad}).spGo`), [await X(`S.space.fl.length`), he0, await X(`spSt(0).he3[1]`)]);
    ok('its Helium-3 stays with the owner', await X(`spSt(0).he3[1]||0`) >= he0 && he0 > 0, he0);
    await X(`ents.get(${pad}).o=0;1`);
    // an unpowered laser is dark
    await X(`kill(ents.get(${sol}),null,true);S.sbx={ai:1,me:1};for(const u of units.slice())if(u.o===0&&wAt(u.x,u.y)===1)kill(u,null,true);1`); await run(140);
    ok('no power flag', await X(`ents.get(${las}).npw`) === 1);
    await X(`(()=>{const l=ents.get(${las});const s=spSpot(l.x+3,l.y+3,1);const u=mkUnit('rover',1,s.x,s.y);u.w0=1;u.stance='pas';u.task=null;window.__r=u.id})()`); await run(300);
    ok('unpowered laser holds its fire', await X(`(()=>{const u=ents.get(window.__r);return !!u&&u.hp>=uMaxHp(u)})()`), await X(`(()=>{const u=ents.get(window.__r);return u&&[u.hp,uMaxHp(u)]})()`));
    await put('solar', 5, -5); await run(300);
    ok('powered again, it fires', await X(`(()=>{const u=ents.get(window.__r);return !u||u.hp<uMaxHp(u)})()`));
    // review fixes: single orders, save version, colony-born units, a pad captured before the first flight tick
    ok('a single order fits with Batch x5 on', await X(`batch5=true;const r=unitOk(P[0],'trooper',ents.get(${hab}),1);batch5=false;r`) === true, await X(`[spPop(0,1),spCap(0,1)]`));
    ok('a space save is version 3 and keeps each unit\'s world', await X(`(()=>{const d=saveData();return d.v===3&&d.U.some(u=>u.w0===1)})()`));
    ok('born in a colony: counted there at once', await X(`(()=>{const p0=P[0].pop;const u=spawn(ents.get(${hab}),'trooper');const r=u.w0===1&&P[0].pop===p0;kill(u,null,true);return r})()`));
    await X(`(()=>{const b=ents.get(${pad});b.o=0;b.spCd=0;b.spGo=null;spSt(0).he3[1]=60;for(const id of b.gar.slice()){const u=ents.get(id);if(u)kill(u,null,true)}b.gar=[];for(let i=0;i<2;i++){const u=mkUnit('trooper',0,b.x+1.5,b.y+1.5);u.w0=1;u.gar=b.id;b.gar.push(u.id)}calcPop(P[0])})()`);
    const ab = await X(`ents.get(${pad}).gar.length`);
    const he1 = await X(`spSt(0).he3[1]`);
    const cap = await X(`(()=>{const b=ents.get(${pad});const m=spLaunch(b,0,null,null,0);if(m)return m;b.o=1;return ''})()`);
    ok('launch, captured at once', cap === '', cap); await run(60);
    ok('captured before the first tick: Helium-3 back with its owner', await X(`spSt(0).he3[1]||0`) >= he1 && await X(`!ents.get(${pad}).spGo`), [he1, await X(`spSt(0).he3[1]`)]);
    // a pad destroyed in the countdown takes those aboard with it; a tap cannot launch from a pad that is no longer ours
    await X(`(()=>{const b=ents.get(${pad});b.o=0;b.spCd=0;spSt(0).he3[1]=60})()`);
    ok('launch once more', await X(`spLaunch(ents.get(${pad}),0,null,null,0)`) === '');
    const un0 = await X(`units.length`);
    await X(`kill(ents.get(${pad}),1)`);
    ok('pad destroyed in the countdown: those aboard are lost', await X(`units.length`) === un0 - ab && ab > 0, [un0, ab, await X(`units.length`)]);
    ok('and no flight is left behind', await X(`S.space.fl.filter(f=>S.t<f.t0+f.dur).length`) === 0 && await X(`(S.space.go||[]).length`) === 0);
  }
  if (part === 'e') { /* colony life and war in space: the player's side */
    await start();
    await X(`P[0].res={food:9e4,wood:9e4,gold:9e4,stone:9e4,iron:9e3,oil:9e3,he3:0};for(let k=1;k<3;k++){const r=S.space.r[k];for(let y=r[1];y<r[1]+r[2];y++)for(let x=r[0];x<r[0]+r[2];x++)explored[y*W+x]=1}1`);
    const put = (t, dx, dy, o, k) => X(`(()=>{const r=S.space.r[${k || 1}],cx=r[0]+(r[2]>>1),cy=r[1]+(r[2]>>1);for(let rr=0;rr<9;rr++)for(let a=0;a<12;a++){const x=(cx+${dx}+Math.cos(a)*rr)|0,y=(cy+${dy}+Math.sin(a)*rr)|0;if(canPlace('${t}',x,y,${o || 0})){const b=mkBld('${t}',${o || 0},x,y,true);b.hp=bMaxHp(b);return b.id}}return 0})()`);
    ok('ice on the Moon and Mars', await X(`spResTiles(1,RT.ice).length>3&&spResTiles(2,RT.ice).length>3`), await X(`[spResTiles(1,RT.ice).length,spResTiles(2,RT.ice).length]`));
    ok('colony menu has the new buildings', await X(`(()=>{const r=S.space.r[1];const u=mkUnit('wbot',0,r[0]+(r[2]>>1)-32+33.5,r[1]+(r[2]>>1)-32+33.5);u.w0=1;sel=[u.id];renderPanel();const l=BUILD_TABS.eco.concat(BUILD_TABS.mil,BUILD_TABS.def);return ['battery','tube','garage','spjam','shield'].every(t=>l.indexOf(t)>=0)})()`));
    // low gravity
    const g = await X(`(()=>{const r=S.space.r[1],t=blds.find(b=>b.o===0&&b.type==='tc');const a=mkUnit('trooper',0,r[0]+(r[2]>>1)-32+34.5,r[1]+(r[2]>>1)-32+34.5);a.w0=1;const b=mkUnit('trooper',0,t.x+2,t.y+6);b.w0=0;return [uSpd(a)/uSpd(b),uRng(a)-uRng(b)]})()`);
    ok('low gravity: quicker and longer shots on the Moon', Math.abs(g[0] - 1.15) < .02 && g[1] === 1, g);
    // night, batteries, tubes
    const hab = await put('hab', 0, 0), sol = await put('solar', 6, 0), dome = await put('dome', -1, 6);
    await X(`S.space.t0=S.t-100;1`);
    const pw0 = await X(`spPower(0,1)`);
    await X(`S.space.t0=S.t-250;1`);
    const pw1 = await X(`[spNight(),spPower(0,1)]`);
    ok('night stops the arrays', pw0.ok && pw1[0] && !pw1[1].ok && pw1[1].s === 0, [pw0, pw1]);
    const bat = await put('battery', 6, 5);
    const pw2 = await X(`spPower(0,1)`);
    ok('a Battery Bank carries the night', pw2.ok && pw2.s === 4, pw2);
    await X(`S.space.t0=S.t-100;1`);
    ok('tubes laid', await X(`spTubeMap(),spAiTube(P[0],1,ents.get(${dome}))`), await X(`blds.filter(b=>b.type==='tube').length`));
    await X(`for(const b of blds)if(b.type==='tube'){b.built=1;b.hp=bMaxHp(b)}spLink();1`);
    const pw3 = await X(`[ents.get(${dome}).lnk,ents.get(${hab}).lnk,ents.get(${sol}).lnk,spPower(0,1).d]`);
    ok('dome joined to the Habitat, power need halved', pw3[0] === 1 && pw3[1] === 1 && !pw3[2] && pw3[3] === 1, pw3);
    const cap = await X(`(()=>{const d=ents.get(${dome});const a=spCap(0,1);d.hp=bMaxHp(d)*.3;const b=spCap(0,1);d.lnk=0;const c=spCap(0,1);d.lnk=1;d.hp=bMaxHp(d);return [a,b,c]})()`);
    ok('a joined holed dome houses half', cap[0] === 26 && cap[1] === 22 && cap[2] === 18, cap);
    // ice
    await X(`(()=>{const ts=spResTiles(1,RT.ice),h=ents.get(${hab});let t=ts[0],bd=1e9;for(const q of ts){const d=Math.hypot(q[0]-h.x,q[1]-h.y);if(d<bd){bd=d;t=q}}for(let rr=2;rr<8;rr++)for(let a=0;a<12;a++){const X=(t[0]+Math.cos(a)*rr)|0,Y=(t[1]+Math.sin(a)*rr)|0;if(canPlace('he3depot',X,Y,0)){mkBld('he3depot',0,X,Y,true);for(let i=0;i<3;i++){const s=spSpot(X+1,Y+3,0),u=mkUnit('wbot',0,s.x,s.y);u.w0=1;u.task={k:'gather',rt:'ice',tx:t[0],ty:t[1]}}return 1}}return 0})()`);
    await run(1500);
    const ice = await X(`[spSt(0).ice[1]||0,P[0].res.ice]`);
    ok('ice is mined into the colony', ice[0] > 5 && ice[1] == null, ice);
    const c0 = await X(`(()=>{spSt(0).ice[1]=10;const a=spCost(0,1);spSt(0).ice[1]=40;const b=spCost(0,1);return [a,b,spCost(0,0),spCdT(0)]})()`);
    ok('ice fuels a flight for nothing', c0[0].gold === 120 && Object.keys(c0[1]).length === 0 && c0[2].gold === 250 && c0[3] === 20, c0);
    await X(`P[0].phase=10;applyTech(P[0],'reuse');1`);
    const c1 = await X(`[spCost(0,0),spCdT(0),P[0].techs.includes('reuse')]`);
    ok('Reusable Rockets halve the cost and the wait', c1[0].gold === 125 && c1[0].oil === 40 && c1[1] === 8, c1);
    // garage
    const gar = await put('garage', -7, -3);
    await X(`(()=>{const g=ents.get(${gar});spColony();const s=spSpot(g.x+1,g.y+4,0),u=mkUnit('rover',0,s.x,s.y);u.w0=1;u.hp=100;window.__rv=u.id;return g.npw})()`); await run(100);
    ok('Rover Garage mends a parked rover', await X(`ents.get(window.__rv).hp`) > 150, await X(`[ents.get(window.__rv).hp,ents.get(${gar}).npw,spPower(0,1)]`));
    // name
    await X(`window.prompt=()=>'Tranquility';sel=[${hab}];v121Act('spname','',selection());1`);
    ok('colony named', await X(`ents.get(${hab}).nm`) === 'Tranquility');
    // pads, drop pods
    const pad = await X(`(()=>{const t=blds.find(b=>b.o===0&&b.type==='tc');for(let r=5;r<30;r++)for(let a=0;a<16;a++){const x=(t.x+Math.cos(a)*r)|0,y=(t.y+Math.sin(a)*r)|0;if(canPlace('spaceport',x,y,0)){const b=mkBld('spaceport',0,x,y,true);for(let i=0;i<3;i++){const u=mkUnit('trooper',0,x+i,y+5);u.task={k:'gar',id:b.id}}return b.id}}return 0})()`);
    await run(400);
    ok('troopers aboard', await X(`ents.get(${pad}).gar.length`) === 3);
    const tgt = await X(`(()=>{const t=blds.find(b=>b.o===0&&b.type==='tc');const s=spSpot(t.x+12,t.y+12,0);for(let y=(s.y|0)-3;y<=(s.y|0)+3;y++)for(let x=(s.x|0)-3;x<=(s.x|0)+3;x++)explored[y*W+x]=1;return [s.x,s.y]})()`);
    ok('no pods without a station', /station/.test(await X(`spDrop(ents.get(${pad}),${tgt[0]},${tgt[1]})`)));
    await X(`spSt(0).mod=1;1`);
    ok('panel offers Drop pods', await X(`(()=>{sel=[${pad}];panelDirty=true;lastSig='';renderPanel();return !!document.querySelector('[data-a="v120:spdrop"]')})()`));
    ok('pods away', await X(`spDrop(ents.get(${pad}),${tgt[0]},${tgt[1]})`) === ''); await run(480);
    ok('pods land where they were sent', await X(`units.filter(u=>u.o===0&&u.type==='trooper'&&Math.hypot(u.x-${tgt[0]},u.y-${tgt[1]})<5).length`) === 3, await X(`[S.space.fl.length,ents.get(${pad}).gar.length]`));
    // anti-satellite
    const silo = await X(`(()=>{const t=blds.find(b=>b.o===0&&b.type==='tc');for(let r=6;r<30;r++)for(let a=0;a<16;a++){const x=(t.x+Math.cos(a)*r)|0,y=(t.y+Math.sin(a)*r)|0;if(canPlace('silo',x,y,0))return mkBld('silo',0,x,y,true).id}return 0})()`);
    ok('nothing to shoot at', /No enemy/.test(await X(`spAsat(ents.get(${silo}))`)));
    await X(`spSt(1).mod=2;S.peace=0;1`);
    ok('silo panel offers it', await X(`(()=>{sel=[${silo}];panelDirty=true;lastSig='';renderPanel();return !!document.querySelector('[data-a="v120:spasat"]')})()`));
    ok('anti-satellite fired', await X(`spAsat(ents.get(${silo}))`) === ''); await run(220);
    ok('the enemy station loses a module', await X(`spSt(1).mod`) === 1);
    // shield and jamming against an orbital strike
    const en = await X(`(()=>{const e=blds.find(b=>b.o===1&&b.type==='tc');for(let i=e.y-12;i<e.y+16;i++)for(let j=e.x-12;j<e.x+16;j++)if(i>=0&&j>=0&&j<S.space.E&&i<S.space.E){vis[i*W+j]=1;explored[i*W+j]=1}let sh=0;for(let r=5;r<14&&!sh;r++)for(let a=0;a<16&&!sh;a++){const x=(e.x+Math.cos(a)*r)|0,y=(e.y+Math.sin(a)*r)|0;if(canPlace('shield',x,y,1))sh=mkBld('shield',1,x,y,true).id}const s=ents.get(sh);return [sh,e.id,e.hp,s.x+1,s.y+4]})()`);
    await X(`spSt(0).mod=3;P[0].res.he3=400;spSecond();1`);
    const lit = `(()=>{const e=ents.get(${en[1]});for(let i=e.y-14;i<e.y+18;i++)for(let j=e.x-14;j<e.x+18;j++)if(i>=0&&j>=0&&j<S.space.E&&i<S.space.E){vis[i*W+j]=1;explored[i*W+j]=1}})();`;
    const sm = await X(lit + `spStrike(0,${en[3]},${en[4]})`); await run(130);
    const sh = await X(`[ents.get(${en[0]}).shc,ents.get(${en[0]}).hp/bMaxHp(ents.get(${en[0]}))]`);
    ok('Shield Dome stops the strike', sm === '' && sh[0] === 2 && sh[1] > .99, [sm, sh]);
    await X(`(()=>{const s=ents.get(${en[0]});for(let r=3;r<9;r++)for(let a=0;a<16;a++){const x=(s.x+Math.cos(a)*r)|0,y=(s.y+Math.sin(a)*r)|0;if(canPlace('spjam',x,y,1)){mkBld('spjam',1,x,y,true);return 1}}return 0})()`);
    await X(`spSt(0).strk=0;1`);
    ok('Jamming Mast blocks the strike and the pods', /Jammed/.test(await X(lit + `spStrike(0,${en[3]},${en[4]})`)) && await X(`jammed(${en[3]},${en[4]},0)`));
    await X(`sel=[${pad}];spSt(0).mod=2;spSt(0).survCd=0;v121Act('spsurvey','',selection());1`); await run(25);
    const sv = await X(`(()=>{const e=ents.get(${en[1]}),s=ents.get(${en[0]});const far=blds.find(b=>b.o===1&&Math.hypot(b.x-s.x,b.y-s.y)>24);return [vis[(s.y+1)*W+s.x+1],far?vis[far.y*W+far.x]:-1,spSt(0).survK]})()`);
    await X(`spSt(0).surv=0;computeFog();1`);
    // guns over the landing ground, escape capsule, the first flag
    const las = await put('laser', 20, 20, 1), es = await put('solar', 23, 20, 1);
    await X(`S.space.t0=S.t-10;spColony();1`);
    const fk = await X(`(()=>{const l=ents.get(${las});return [spFlakN(0,l.x+3,l.y+3),spFlakN(0,l.x+3,l.y+3,true),spFlakN(0,l.x+30,l.y+3),l.npw]})()`);
    ok('enemy laser covers the ground round it', fk[0] === 1 && fk[1] === 1 && fk[2] === 0, fk);
    const fh = await X(`(()=>{const l=ents.get(${las}),r0=Math.random;Math.random=()=>.1;const n0=units.length;const f={o:0,k0:0,x0:10,y0:10,pad0:0,k1:1,x1:l.x+3.5,y1:l.y+3.5,pad1:0,cargo:[{t:'trooper'},{t:'trooper'},{t:'wbot'}],he:0,t0:S.t-60,dur:60};S.space.flag=null;spLand(f);Math.random=r0;const us=units.slice(n0);return [f.shot,us.length,us.map(u=>Math.round(u.hp/uMaxHp(u)*100)),S.space.flag]})()`);
    ok('rocket shot down, crew out in the capsule, no flag', fh[0] === 1 && fh[1] === 3 && fh[2].every(v => v === 40) && !fh[3], fh);
    const fg = await X(`(()=>{const r=S.space.r[2];const f={o:1,k0:0,x0:10,y0:10,pad0:0,k1:2,x1:r[0]+(r[2]>>1)-32+40.5,y1:r[1]+(r[2]>>1)-32+40.5,pad1:0,cargo:[{t:'trooper'}],he:0,t0:S.t-60,dur:60};spLand(f);const f2=Object.assign({},f,{o:0,x1:r[0]+(r[2]>>1)-32+30.5});spLand(f2);return S.space.flag})()`);
    ok('first flag on Mars goes to the first to land', fg && fg[2] && fg[2].o === 1, fg);
    ok('missiles and call-ins cannot cross worlds', await X(`(()=>{const r=S.space.r[1];ents.get(${silo}).mT=0;return mslFire(ents.get(${silo}),r[0]+(r[2]>>1)-32+30,r[1]+(r[2]>>1)-32+30)})()`) === false);
    // selling
    await X(`(()=>{const t=blds.find(b=>b.o===0&&b.type==='tc');let m=blds.find(b=>b.o===0&&b.type==='market');if(!m)for(let r=5;r<30&&!m;r++)for(let a=0;a<16&&!m;a++){const x=(t.x+Math.cos(a)*r)|0,y=(t.y+Math.sin(a)*r)|0;if(canPlace('market',x,y,0))m=mkBld('market',0,x,y,true)}window.__mk=m.id;P[0].res.he3=50;P[0].res.gold=1000})()`);
    ok('market offers to sell Helium-3', await X(`(()=>{spView(0);sel=[window.__mk];panelDirty=true;lastSig='';renderPanel();const el=document.querySelector('[data-a="v120:spsell"]');if(!el)return false;el.click();return true})()`));
    ok('20 Helium-3 sold for 120 gold', await X(`P[0].res.he3`) === 30 && await X(`P[0].res.gold`) === 1120, await X(`[P[0].res.he3,P[0].res.gold]`));
    // save and load
    const b4 = await X(`[Math.floor(spSt(0).ice[1]),ents.get(${en[0]}).shc,S.space.flag[2].o,ents.get(${hab}).nm,ents.get(${dome}).lnk,spSt(1).mod]`);
    await X(`paused=true;save('boc_t131');1`); await X(`load('boc_t131')`);
    const af = await X(`[Math.floor(spSt(0).ice[1]),ents.get(${en[0]}).shc,S.space.flag[2].o,ents.get(${hab}).nm,ents.get(${dome}).lnk,spSt(1).mod]`);
    ok('save and load keep it all', JSON.stringify(b4) === JSON.stringify(af), [b4, af]);
    // drawing: the Moon at night, the lift-off window, Earth in the sky
    await X(`S.space.t0=S.t-250;spView(1);centerOn(S.space.r[1][0]+3,S.space.r[1][1]+3);(()=>{const pd=ents.get(${pad});S.space.fl.push({o:0,k0:0,x0:pd.x+2,y0:pd.y+2,pad0:pd.id,k1:1,x1:S.space.r[1][0]+20.5,y1:S.space.r[1][1]+20.5,pad1:0,cargo:[],he:0,t0:S.t,dur:60})})();paused=false;1`);
    await p.waitForTimeout(1500); await p.screenshot({ path: 'v131e.png' });
    await X(`spView(0);1`); await p.waitForTimeout(500);
    ok('nobody strayed between worlds', await X(`units.every(u=>wAt(u.x,u.y)===(u.w0||0)||u.gar)`));
    // review fixes: ceasefire holds the strike, peace recalls the missile, plain costs, Survey from a colony pad, ice art on first sight
    ok('no orbital strike under a ceasefire', /Ceasefire/.test(await X(`(()=>{const k=S.peace,x=S.sbx;S.sbx=null;S.peace=S.t+60;spSt(0).mod=3;spSt(0).strk=0;P[0].res.he3=200;const m=spStrike(0,5,5);S.peace=k;S.sbx=x;return m})()`)), await X(`[S.peace,S.t,JSON.stringify(S.sbx)]`));
    ok('costs are told in plain words', await X(`spCostTxt({gold:150,oil:40})`) === '150 gold and 40 oil');
    // last review round: guns under their own ceasefire hold fire; a pad lost in a pod countdown spares what pods cannot carry
    const gf = await X(`(()=>{const g=mkUnit('aagun',1,${tgt[0]}+2,${tgt[1]}+2),k=S.peace,x=S.sbx,X=g.x,Y=g.y;S.peace=S.t+60;S.sbx=null;const a=spFlakN(0,X,Y);S.sbx={ai:1};const b=spFlakN(0,X,Y);S.peace=0;S.sbx=x;const c=spFlakN(0,X,Y);const i=(Y|0)*W+(X|0),v0=vis[i];vis[i]=1;const d=spFlakN(0,X,Y,true);vis[i]=0;const e=spFlakN(0,X,Y,true);vis[i]=v0;S.peace=k;kill(g,null,true);return [a,b,c,d,e]})()`);
    ok('landing guns hold fire under their ceasefire', JSON.stringify(gf.slice(0,3)) === '[0,1,1]', gf);
    ok('the landing warning counts a gun in sight, not one out of sight', gf[3] === 1 && gf[4] === 0, gf);
    const pd3 = await X(`(()=>{const t=blds.find(b=>b.o===0&&b.type==='tc');for(let r=5;r<34;r++)for(let a=0;a<16;a++){const x=(t.x+Math.cos(a)*r)|0,y=(t.y+Math.sin(a)*r)|0;if(canPlace('spaceport',x,y,0)){const b=mkBld('spaceport',0,x,y,true);const u=mkUnit('trooper',0,x,y+5),w=mkUnit('wbot',0,x+1,y+5);u.task={k:'gar',id:b.id};w.task={k:'gar',id:b.id};window.PD3=[u.id,w.id];return b.id}}return 0})()`);
    await run(400);
    const pl = await X(`(()=>{const b=ents.get(${pd3});const g=b.gar.length;spSt(0).mod=Math.max(1,spSt(0).mod);P[0].res.gold+=5000;P[0].res.oil=(P[0].res.oil||0)+5000;const m=spDrop(b,${tgt[0]},${tgt[1]});kill(b,1);const u=ents.get(PD3[0]),w=ents.get(PD3[1]);return [g,m,!u||!!u.dead,!!w&&!w.dead&&!w.gar]})()`);
    ok('pad lost in a pod countdown: trooper lost, Worker Robot walks away', pl[0] === 2 && pl[1] === '' && pl[2] && pl[3], pl);
    ok('an anti-satellite missile is recalled when peace is made', await X(`(()=>{const e=P.find(q=>q.i!==0&&isEnemy(0,q.i));if(!e)return 'no enemy';const st=spSt(e.i);st.mod=2;S.space.asat=[{o:0,to:e.i,t:S.t-1,x:5,y:5}];const t0=P[0].team,t1=e.team;e.team=P[0].team=7;const fr=!isEnemy(0,e.i);spAsatTick();const m=st.mod;P[0].team=t0;e.team=t1;return fr&&m===2&&!S.space.asat.length})()`) === true);
    if (!(await X(`blds.some(b=>b.o===0&&B[b.type].spad&&wAt(b.x,b.y)===1)`))) await put('spaceport', -14, 12);
    ok('Standing route only on colony pads, Survey on both', (await X(`(()=>{const out=[];for(const m of [1,3]){spSt(0).mod=m;for(const k of [0,1]){const b=blds.find(b=>b.o===0&&B[b.type].spad&&b.built>=1&&wAt(b.x,b.y)===k);if(!b){out.push('nopad'+k);continue}spView(k);sel=[b.id];panelDirty=true;lastSig='';renderPanel();const q=a=>!!document.querySelector('[data-a="v120:'+a+'"]');out.push([q('sproute')===(k>0),q('spsurvey')===(m>=2),q('spstrike')===(m>=3)].every(Boolean)?1:[m,k,q('sproute'),q('spsurvey'),q('spstrike')])}}spView(0);return out})()`)).every(v => v === 1), await X(`blds.filter(b=>b.o===0&&B[b.type].spad).map(b=>wAt(b.x,b.y))`));
    ok('ice art is made on first sight', await X(`(()=>{delete resV[9];spIceArt();return !!(resV[9]&&resV[9].length)})()`));
  }
  if (part === 'f') { /* the computer uses the additions */
    await start({ peace: 90, rivals: 2, diff: 2, startAge: 10 });
    await X(`for(const q of P)if(q.ai){q.res.food+=6e4;q.res.wood+=6e4;q.res.gold+=6e4;q.res.stone+=6e4}1`);
    for (let i = 0; i < 18; i++) { await run(1200); await X(`for(const q of P)if(q.ai){q.res.gold+=3000;q.res.wood+=2000;q.res.food+=1000}1`) }
    const r = await X(`P.filter(q=>q.ai).map(q=>({moon:blds.filter(b=>b.o===q.i&&wAt(b.x,b.y)===1&&b.type!=='tube').map(b=>b.type),tubes:blds.filter(b=>b.o===q.i&&b.type==='tube').length,lnk:blds.filter(b=>b.o===q.i&&b.lnk&&b.type!=='tube').length,nm:(blds.find(b=>b.o===q.i&&b.type==='hab')||{}).nm,ice:spSt(q.i).ice,reuse:q.techs.includes('reuse'),mod:spSt(q.i).mod,he:Math.floor(q.res.he3||0)}))`);
    console.log(JSON.stringify(r));
    ok('game still running', await X(`running&&!S.over`), await X(`S.t|0`));
    ok('a computer colony has a Battery Bank', r.some(q => q.moon.includes('battery')));
    ok('a computer colony lays tubes and is joined', r.some(q => q.tubes > 0 && q.lnk > 1));
    ok('computer colonies are named', r.some(q => !!q.nm));
    ok('a computer mines ice', r.some(q => q.ice.some(v => v > 0)));
    ok('a computer researches Reusable Rockets', r.some(q => q.reuse));
    ok('flags planted', await X(`!!(S.space.flag&&S.space.flag[1])`), await X(`S.space.flag`));
    // pods, anti-satellite and a shield, with the ceasefire lifted
    const ai = await X(`(()=>{S.peace=0;const q=P.find(q=>q.ai);const st=spSt(q.i);st.mod=Math.max(st.mod,1);spSt(0).mod=3;q.res.gold+=9e4;q.res.food+=9e4;q.res.stone+=9e4;q.res.oil=(q.res.oil||0)+5000;const tc=blds.find(b=>b.o===q.i&&b.type==='tc');let s=blds.find(b=>b.o===q.i&&b.type==='silo');if(!s)for(let r=5;r<30&&!s;r++)for(let a=0;a<16&&!s;a++){const x=(tc.x+Math.cos(a)*r)|0,y=(tc.y+Math.sin(a)*r)|0;if(canPlace('silo',x,y,q.i))s=mkBld('silo',q.i,x,y,true)}s.mT=0;if(q.ai.sp)q.ai.sp.podT=0;return q.i})()`);
    let seen = { pod: 0, asat: 0 };
    for (let i = 0; i < 40 && !(seen.pod && seen.asat); i++) { await run(300); const q = await X(`[S.space.fl.some(f=>f.pod&&f.o===${ai})||(P[${ai}].ai.sp&&P[${ai}].ai.sp.podT>0)/* set at the moment of a drop: the 14 s flight can fall between two looks */?1:0,spSt(0).mod,(S.space.asat||[]).length,running&&!S.over]`); if (q[0]) seen.pod = 1; if (q[1] < 3 || q[2]) seen.asat = 1; if (!q[3]) break; await X(`P[${ai}].res.gold+=2000;1`) }
    ok('the computer drops pods', seen.pod === 1, await X(`[spSt(${ai}).mod,P[${ai}].ai.sp]`));
    ok('the computer fires an anti-satellite missile', seen.asat === 1, await X(`[spSt(0).mod,running&&!S.over,S.t|0,P[${ai}].alive,blds.some(b=>b.o===${ai}&&b.type==='silo'),peaceO(${ai}),P[${ai}].res.gold|0,P[${ai}].res.he3|0,JSON.stringify(SP_ASAT)]`));
    await run(1500);
    ok('the computer builds a Shield Dome', await X(`blds.some(b=>b.o!==0&&b.type==='shield')`), await X(`P.filter(q=>q.ai).map(q=>[q.phase,q.ai.diff])`));
    ok('nobody strayed between worlds', await X(`units.every(u=>wAt(u.x,u.y)===(u.w0||0)||u.gar||(u.air&&wAt(u.x,u.y)===9/* an aircraft a tile over the edge is pulled back within a second */))`), await X(`units.filter(u=>!(wAt(u.x,u.y)===(u.w0||0)||u.gar)).map(u=>[u.o,u.type,u.x|0,u.y|0,u.w0,wAt(u.x,u.y),u.task&&u.task.k]).slice(0,8)`));
  }
  console.log('errs', errs.length, errs.slice(0, 4)); console.log(fails ? 'FAILS ' + fails : 'ALL OK'); await b.close();
})();
