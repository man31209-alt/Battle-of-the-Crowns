/* v131 space travel. node v131.js [a|b|c]  (server on :8765) */
const { chromium } = require('playwright');
const part = process.argv[2] || 'a';
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); const errs = []; p.on('pageerror', e => errs.push(String(e.stack || e).slice(0, 400)));
  await p.goto('http://localhost:8765/'); await p.waitForTimeout(3500);
  const X = c => p.evaluate(c => __boc.X(c), c); const run = n => p.evaluate(n => { __boc.X('paused=false'); __boc.fast(n) }, n);
  let fails = 0; const ok = (n, v, x) => { if (!v) fails++; console.log((v ? 'ok   ' : 'FAIL ') + n + (x !== undefined ? '  ' + JSON.stringify(x) : '')) };
  const start = async (o) => { await X(`newGame(Object.assign({civ:'english',map:'mainland',size:'s',rivals:1,allies:0,diff:1,peace:90,vmode:'conquest',res:'std',pop:200,seasons:0,startAge:9,space:1},${JSON.stringify(o || {})}),false);document.querySelectorAll('.screen').forEach(s=>s.hidden=true);if(!running)beginPlay();paused=false;1`); await run(100) };
  if (part === 'a') {
    await start();
    ok('worlds made', await X(`!!S.space&&S.space.r.length===3`), await X(`[W,H]`));
    await X(`P[0].res={food:9e4,wood:9e4,gold:9e4,stone:9e4,iron:9e3,oil:9e3,he3:0};1`);
    ok('colony building refused on Earth', await X(`(()=>{const t=blds.find(b=>b.o===0&&b.type==='tc');return !!spWhy('hab',t.x+8,t.y+8)})()`));
    ok('ordinary building refused on the Moon', await X(`(()=>{const r=S.space.r[1];return !!spWhy('barracks',r[0]+30,r[1]+30)&&!v120Place('barracks',r[0]+30,r[1]+30,0)})()`));
    ok('greenhouse is Mars only', await X(`(()=>{const r=S.space.r[1],m=S.space.r[2];return !!spWhy('greenhouse',r[0]+30,r[1]+30)&&!spWhy('greenhouse',m[0]+40,m[1]+40)})()`));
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
    const m = await X(`(()=>{const r=S.space.r[1];return spLaunch(ents.get(${pad}),1,r[0]+32,r[1]+32,0)})()`);
    ok('launch accepted', m === '', m);
    await run(60); ok('still on the pad in the countdown', await X(`!!ents.get(${pad}).spGo&&S.space.fl.length===0`));
    await run(80); ok('in flight, units gone from the map', await X(`S.space.fl.length===1&&units.filter(u=>u.o===0&&U[u.type].sp).length===0`), await X(`S.space.fl[0].dur`));
    await run(1300);
    ok('landed on the Moon', await X(`units.filter(u=>u.o===0&&u.w0===1&&wAt(u.x,u.y)===1).length`) === 6);
    ok('Earth population does not count them', await X(`calcPop(P[0]),P[0].pop`) === pop0 - 6, [pop0, await X(`P[0].pop`)]);
    ok('world button shown', await X(`!document.getElementById('worldBtn').hidden`));
    // colony
    await X(`(()=>{const r=S.space.r[1],x=r[0]+30,y=r[1]+26;mkBld('hab',0,x,y,true);mkBld('solar',0,x+4,y,true);const ts=spHeTiles(1);let best=ts[0],bd=1e9;for(const t of ts){const d=Math.hypot(t[0]-x,t[1]-y);if(d<bd){bd=d;best=t}}for(let rr=2;rr<8;rr++)for(let a=0;a<12;a++){const X=(best[0]+Math.cos(a)*rr)|0,Y=(best[1]+Math.sin(a)*rr)|0;if(canPlace('he3depot',X,Y,0)){mkBld('he3depot',0,X,Y,true);for(const u of units)if(u.o===0&&u.type==='wbot'){u.task={k:'gather',rt:'he3',tx:best[0],ty:best[1]};u.path=null}return 1}}return 0})()`);
    await run(1600);
    const he = await X(`spSt(0).he3[1]`);
    ok('Helium-3 mined into the colony stock, not the treasury', he > 5 && await X(`P[0].res.he3`) === 0, he);
    if (!(he > 5)) console.log('DIAG', JSON.stringify(await X(`({w:units.filter(u=>u.o===0&&u.type==='wbot').map(u=>[u.x|0,u.y|0,u.w0,u.task&&u.task.k,u.task&&u.task.tx,u.task&&u.task.ty,u.carry,u.gar||0,!!u.path]),d:blds.filter(b=>b.type==='he3depot').map(b=>[b.x,b.y,b.built]),r:S.space.r[1],over:S.over||0,t:S.t|0})`)));
    ok('colony cap from domes', await X(`[spCap(0,1),spPop(0,1)]`).then(v => v[0] === 18 && v[1] === 6), await X(`[spCap(0,1),spPop(0,1)]`));
    ok('habitat trains a trooper but not a villager', await X(`(()=>{const h=blds.find(b=>b.type==='hab');return unitOk(P[0],'trooper',h)&&!unitOk(P[0],'villager',h)&&!unitOk(P[0],'smg',h)})()`));
    ok('power ok with one array', await X(`spPower(0,1)`).then(v => v.ok), await X(`spPower(0,1)`));
    // home leg
    const pad2 = await X(`(()=>{const r=S.space.r[1];for(let rr=3;rr<20;rr++)for(let a=0;a<16;a++){const x=(r[0]+32+Math.cos(a)*rr)|0,y=(r[1]+36+Math.sin(a)*rr)|0;if(canPlace('spaceport',x,y,0))return mkBld('spaceport',0,x,y,true).id}return 0})()`);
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
    const eh = await X(`(()=>{const e=blds.find(b=>b.o===1&&b.type==='tc');const m=spStrike(0,e.x+1,e.y+1);return [m,e.hp]})()`);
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
    const put = (t, dx, dy) => X(`(()=>{const r=S.space.r[1],cx=r[0]+32,cy=r[1]+32;for(let rr=0;rr<8;rr++)for(let a=0;a<12;a++){const x=(cx+${dx}+Math.cos(a)*rr)|0,y=(cy+${dy}+Math.sin(a)*rr)|0;if(canPlace('${t}',x,y,0))return mkBld('${t}',0,x,y,true).id}return 0})()`);
    const hab = await put('hab', 0, -4), sol = await put('solar', 5, -5), las = await put('laser', -4, 4), dome = await put('dome', 5, 1), pad = await put('spaceport', -9, 0);
    ok('colony placed', hab && sol && las && dome && pad);
    await X(`(()=>{const r=S.space.r[1];for(let i=0;i<3;i++){const s=spSpot(r[0]+32+i,r[1]+38,0);mkUnit('wbot',0,s.x,s.y).w0=1}})()`);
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
    ok('governor mines, builds robots and ships home', (g[0] > 0 || g[2] > 0 || g[3] > 0) && g[1] > 3, g);
    await run(3000);
    ok('Helium-3 came home by itself', await X(`P[0].res.he3`) > 0, await X(`[P[0].res.he3|0,Math.floor(spSt(0).he3[1])]`));
    // an enemy lands and attacks
    await X(`(()=>{const r=S.space.r[1];for(let i=0;i<6;i++){const s=spSpot(r[0]+20+i,r[1]+44,1);const u=mkUnit(i<4?'trooper':'rover',1,s.x,s.y);u.w0=1;u.task={k:'amove',x:r[0]+32,y:r[1]+30}}S.sbx={ai:1,me:1}})()`);
    const hp0 = await X(`blds.filter(b=>b.o===0&&wAt(b.x,b.y)===1).reduce((a,b)=>a+b.hp,0)`);
    await X(`spView(0);1`); await run(900);
    ok('the colony is attacked', await X(`blds.filter(b=>b.o===0&&wAt(b.x,b.y)===1).reduce((a,b)=>a+b.hp,0)`) < hp0);
    ok('the world button flags it', await X(`!!S.space.alert&&S.space.alert.k===1`) , await X(`document.getElementById('worldBtn').className`));
    ok('lasers shoot back', await X(`units.filter(u=>u.o===1&&u.w0===1).length<6||units.some(u=>u.o===1&&u.w0===1&&u.hp<uMaxHp(u)*.8)`), await X(`units.filter(u=>u.o===1&&u.w0===1).map(u=>Math.round(u.hp))`));
  }
  if (part === 'd') { /* review fixes: colony training with Earth full, saving in a countdown, lasers without power */
    await start();
    await X(`P[0].res={food:9e4,wood:9e4,gold:9e4,stone:9e4,iron:9e3,oil:9e3,he3:0};(()=>{const r=S.space.r[1];for(let y=r[1];y<r[1]+r[2];y++)for(let x=r[0];x<r[0]+r[2];x++)explored[y*W+x]=1})();1`);
    const put = (t, dx, dy) => X(`(()=>{const r=S.space.r[1],cx=r[0]+32,cy=r[1]+32;for(let rr=0;rr<8;rr++)for(let a=0;a<12;a++){const x=(cx+${dx}+Math.cos(a)*rr)|0,y=(cy+${dy}+Math.sin(a)*rr)|0;if(canPlace('${t}',x,y,0))return mkBld('${t}',0,x,y,true).id}return 0})()`);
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
  }
  console.log('errs', errs.length, errs.slice(0, 4)); console.log(fails ? 'FAILS ' + fails : 'ALL OK'); await b.close();
})();
