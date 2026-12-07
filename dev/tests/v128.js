// checks for v128: freezes, road walkers, drag-built moats and canals, drawbridge choice, aircraft patrol and fuel, kids sandbox, sea fort eras
const { chromium } = require('playwright');
(async () => {
  const part = process.argv[2] || 'all';
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); const errs = []; p.on('pageerror', e => errs.push(String(e.stack || e).slice(0, 300)));
  await p.goto('http://localhost:8765/'); await p.waitForTimeout(3500);
  const X = c => p.evaluate(c => __boc.X(c), c); const run = n => p.evaluate(n => { __boc.X('paused=false'); __boc.fast(n) }, n);
  let pass = 0, fail = 0; const ck = (n, ok, d) => { ok ? pass++ : fail++; console.log((ok ? 'PASS ' : 'FAIL ') + n + (ok ? '' : '  ' + JSON.stringify(d))) };
  const game = (o) => X(`newGame(Object.assign({civ:'english',map:'mainland',size:'s',rivals:1,allies:0,diff:1,peace:99,vmode:'conquest',res:'std',pop:200,seasons:0},${JSON.stringify(o || {})}),false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay();paused=false;for(const r in P[0].res)P[0].res[r]=99999;1`);
  let r;
  if (part === 'all' || part === 'a') {
    // ---- A: the ground is repainted in patches ----
    await game({ startAge: 9, size: 'm' }); await run(20);
    await X(`(()=>{const rg=renderGround;window.RG=[0,0];renderGround=function(s,rc){window.RG[rc?1:0]++;return rg(s,rc)};return 1})()`);
    r = await X(`(()=>{const tc=blds.find(b=>b.o===0&&b.type==='tc');let best=null,bd=1e9;for(let y=4;y<H-4;y++)for(let x=4;x<W-4;x++){let n=0;for(let yy=y-3;yy<=y+3;yy++)for(let xx=x-3;xx<=x+3;xx++)if(resT[yy*W+xx]===1)n++;if(n<30)continue;const d=Math.hypot(x-tc.x,y-tc.y);if(d<bd){bd=d;best={x,y}}}const f=freeAround(tc);const u=mkUnit('dozer',0,f.x,f.y);u.task={k:'move',x:best.x+.5,y:best.y+.5};u.path=null;let t=0;for(let i=0;i<N;i++)if(resT[i]===1)t++;window.DZ={id:u.id,t,w:groundCv.width};return [best,bd,t]})()`);
    await run(1600);
    r = await X(`(()=>{let t=0;for(let i=0;i<N;i++)if(resT[i]===1)t++;return {felled:DZ.t-t,full:RG[0],patch:RG[1],same:groundCv.width===DZ.w}})()`);
    ck('bulldozer fells trees and the ground is repainted in patches, never the whole map', r.felled >= 1 && r.full === 0 && r.patch > 0 && r.same, r);
    r = await X(`(()=>{const tc=blds.find(b=>b.o===0&&b.type==='tc');let best=null,bd=1e9;for(let y=6;y<H-6;y++)for(let x=6;x<W-6;x++){const i=y*W+x;if(ter[i]!==1)continue;if(ter[i-1]===1||block[i-1]||resT[i-1])continue;let n=0;while(n<6&&ter[i+n]===1)n++;if(n>4||ter[i+n]===4||block[i+n])continue;const d=Math.hypot(x-tc.x,y-tc.y);if(d<bd){bd=d;best={x,y,n}}}if(!best)return null;const u=mkUnit('bridgelayer',0,best.x-1.5,best.y+.5);RG[0]=RG[1]=0;const n=layBridge(u,best.x+.5,best.y+.5);return [n,best.n]})()`);
    await run(120);
    if (r) { const g = await X(`RG`); ck('bridge-layer lays its bridge without repainting the ground', r[0] >= 1 && g[0] === 0, [r, g]) } else console.log('SKIP bridge (no narrow water on this map)');
    // a canal piece repaints only its own patch
    r = await X(`(()=>{RG[0]=RG[1]=0;for(let y=6;y<H-6;y++)for(let x=6;x<W-6;x++){if(canPlace('canal',x,y,0,false)){const c=mkBld('canal',0,x,y,true);return [x,y,c.id]}}return null})()`);
    await run(60); { const g = await X(`[RG,ter[${r[1]}*W+${r[0]}]]`); ck('a finished canal piece becomes water and repaints one patch', g[1] === 1 && g[0][0] === 0 && g[0][1] >= 1, g) }
    // ---- A: road walkers ----
    r = await X(`(()=>{const tc=blds.find(b=>b.o===0&&b.type==='tc');const y=tc.y+7;let n=0,m=0;for(let x=tc.x-12;x<tc.x+16;x++){if(canPlace('road',x,y,0,false)){mkBld('road',0,x,y,true);n++}if(canPlace('rail',x,y+3,0,false)){mkBld('rail',0,x,y+3,true);m++}}centerOn(tc.x,y);cam.z=1;return [n,m]})()`);
    await run(40); await p.waitForTimeout(2500); await X(`for(let k=0;k<40;k++){folkSpawn();folkUpdate(.5)}1`);
    r = await X(`(()=>{const w=FOLK.filter(f=>f.kind==='walk');return {n:w.length,own:w.every(f=>f.o===0),road:w.every(f=>roadM[(f.y|0)*W+(f.x|0)]===1),painted:w.every(f=>!!folkSprite(f))}})()`);
    ck('road walkers are painted townspeople on roads only, none on the railway', r.n > 0 && r.own && r.road && r.painted, r);
    await p.screenshot({ path: '/tmp/claude-0/sp/v128_roads.png' });
  }
  if (part === 'all' || part === 'b') {
    // ---- B: moats and canals by drag, drawbridge choice ----
    await game({ startAge: 6 }); await run(20); await X(`P[1].ai=null;1`);
    r = await X(`(()=>{const tc=blds.find(b=>b.o===0&&b.type==='tc');for(let y=tc.y+6;y<tc.y+14;y++)for(let x=tc.x-6;x<tc.x+6;x++){let ok=true;for(let k=0;k<6;k++)if(!canPlace('moat',x+k,y,0,false))ok=false;if(!ok)continue;placing={type:'moat',tx:x+5,ty:y,ax:x,ay:y};confirmPlace();const n=blds.filter(b=>b.o===0&&b.type==='moat').length;window.MT={x,y};return [n,lineDrag(B.moat),lineDrag(B.canal),lineDrag(B.drawbridge)]}return null})()`);
    ck('a moat is dug as a dragged line (six tiles in one go)', r && r[0] === 6 && r[1] && r[2] && !r[3], r);
    r = await X(`(()=>{/* a canal dragged from inland towards the water */for(let y=6;y<H-6;y++)for(let x=8;x<W-8;x++){const i=y*W+x;if(ter[i]!==1)continue;let ok=true;for(let k=1;k<=4;k++){const j=i-k;if(ter[j]===1||ter[j]===2||ter[j]===4||resT[j]||occ[j]||block[j]||!explored[j])ok=false}if(!ok||!canPlace('canal',x-1,y,0,false)||canPlace('canal',x-4,y,0,false))continue;placing={type:'canal',tx:x-1,ty:y,ax:x-4,ay:y};confirmPlace();return blds.filter(b=>b.o===0&&b.type==='canal').length}return -1})()`);
    ck('a canal dragged towards the water is dug along the whole line', r === 4 || r === -1, r); if (r === -1) console.log('  (no straight shore found for the canal drag on this map)');
    r = await X(`(()=>{const d=mkBld('drawbridge',0,MT.x+7,MT.y,true);window.DB=d.id;return d.built})()`);
    await run(40);
    r = await X(`(()=>{const d=ents.get(DB),i=d.y*W+d.x;const a=[block[i],pass(i,0,0),pass(i,1,0)];dbrSet(d,1);const u=[pass(i,0,0),pass(i,1,0)];dbrSet(d,2);const dn=[pass(i,0,0),pass(i,1,0)];const e=mkUnit('infantry',1,d.x+.5,d.y+.5);const mm=moatMul(e);kill(e,null,true);dbrSet(d,0);const z=[pass(i,0,0),pass(i,1,0),d.dbm,d.locked];return {a,u,dn,mm,z}})()`);
    ck('drawbridge: automatic lets only your side over, raised nobody, lowered anybody', r.a[0] === 3 && r.a[1] && !r.a[2] && !r.u[0] && !r.u[1] && r.dn[0] && r.dn[1] && r.mm === 1 && r.z[0] && !r.z[1] && !r.z[2] && !r.z[3], r);
    await X(`sel=[DB];panelDirty=true;lastSig='';renderPanel();1`);
    r = await p.evaluate(() => { const e = document.querySelector('[data-a="dbm:1"]'); const n = document.querySelectorAll('[data-a^="dbm:"]').length; if (e) e.click(); return n });
    { const g = await X(`[ents.get(DB).dbm,ents.get(DB).locked]`); ck('the drawbridge panel has Automatic / Raise / Lower and Raise works', r === 3 && g[0] === 1 && g[1] === true, [r, g]) }
    r = await X(`(()=>{save('boc-t128');const ok=load('boc-t128');const d=blds.find(b=>b.type==='drawbridge');return [ok,d&&d.dbm,d&&d.locked]})()`);
    ck('a raised drawbridge is still raised after save and load', r[0] && r[1] === 1 && r[2] === true, r);
  }
  if (part === 'all' || part === 'c') {
    // ---- C: flying time and the town patrol ----
    await game({ startAge: 9, peace: 0, size: 'm' }); await run(20); await X(`P[1].ai=null;for(const u of units.slice())if(u.o===1&&isMil(u))kill(u,null,true);1`);
    r = await X(`[AIRFUEL.biplane,AIRFUEL.fighter,AIRFUEL.bomber,AIRFUEL.transport,AIRFUEL.jet,AIRFUEL.heli,AIRFUEL.theli,AIRFUEL.awacs,AIRFUEL.drone,AIRFUEL.ucav,Object.keys(U).filter(k=>U[k].air&&!AIRFUEL[k]&&!U[k].glide&&!U[k].tether)]`);
    ck('every aircraft carries 45 minutes of fuel, drones 90', r.slice(0, 8).every(v => v === 4050) && r[8] === 8100 && r[9] === 8100 && r[10].length === 0, r);
    r = await X(`(()=>{const tc=blds.find(b=>b.o===0&&b.type==='tc');const ids=[];for(let k=0;k<4;k++){const u=mkUnit('jet',0,tc.x+2+k,tc.y-6);u.gnd=0;u.fl=null;u.alt=1;u.born=1;ids.push(u.id)}window.JT=ids;return townLoops(0).length})()`);
    await run(600);
    r = await X(`(()=>{const L=townLoops(0)[0];return {n:townLoops(0).length,us:JT.map(id=>{const u=ents.get(id);return {pl:!!u.pl,fl:!!u.fl,gnd:!!u.gnd,task:!!u.task,off:Math.abs(Math.hypot(u.x-L.x,u.y-L.y)-L.r)}})}})()`);
    ck('idle jets stay up and circle the town on its loop', r.n === 1 && r.us.every(u => u.pl && !u.fl && !u.gnd && !u.task && u.off < 2.2), r);
    r = await X(`(()=>{const L=townLoops(0)[0];let in0=0;for(const b of blds)if(b.o===0&&loopBld(b)&&Math.hypot(b.x+b.w/2-L.x,b.y+b.h/2-L.y)<L.r)in0++;return [in0,blds.filter(b=>b.o===0&&loopBld(b)).length]})()`);
    ck('the loop takes in every building of the town', r[0] === r[1] && r[1] > 0, r);
    // a second town far away gets its own loop and half the planes
    r = await X(`(()=>{explored.fill(1);const tc=blds.find(b=>b.o===0&&b.type==='tc');let best=null,bd=0;for(let y=8;y<H-12;y+=3)for(let x=8;x<W-12;x+=3){let ok=true;for(let yy=y;yy<y+8&&ok;yy++)for(let xx=x;xx<x+8;xx++)if(!canPlace('house',xx,yy,0,false)){ok=false;break}if(!ok)continue;const d=Math.hypot(x-tc.x,y-tc.y);let near=1e9;for(const q of blds)near=Math.min(near,Math.hypot(q.x-x,q.y-y));if(near<24)continue;if(d>bd){bd=d;best={x,y}}}if(!best)return null;for(let k=0;k<4;k++)mkBld('house',0,best.x+(k%2)*3,best.y+(k>>1)*3,true);LOOPS.clear();for(const id of JT)ents.get(id).pl=null;return [townLoops(0).length,bd]})()`);
    if (r) {
      await run(1400);
      const g = await X(`(()=>{const L=townLoops(0);const c=L.map(l=>JT.filter(id=>{const u=ents.get(id);return u.pl&&Math.hypot(u.pl.x-l.x,u.pl.y-l.y)<4}).length);return [L.length,c,JT.every(id=>!ents.get(id).gnd)]})()`);
      ck('a second town gets its own loop and the planes share themselves out', g[0] === 2 && g[1][0] === 2 && g[1][1] === 2 && g[2], [r, g]);
    } else console.log('SKIP second town (no room on this map)');
    // enemies met on the loop are attacked
    r = await X(`(()=>{const u=ents.get(JT[0]),q=u.pl;const a=q.a+2.2/q.r*3;const e=mkUnit('infantry',1,clamp(q.x+Math.cos(a)*q.r,2,W-3),clamp(q.y+Math.sin(a)*q.r,2,H-3));e.stance='pas';window.EN=e.id;return [e.hp]})()`);
    await run(500);
    r = await X(`(()=>{const e=ents.get(EN);return [!e||e.dead||e.hp<uMaxHp(e)]})()`);
    ck('patrolling planes attack an enemy they come across', r[0], r);
    await run(300);
    r = await X(`JT.map(id=>{const u=ents.get(id);return !!u.pl&&!u.gnd&&!u.fl})`);
    ck('and go back to the loop afterwards', r.every(v => v), r);
    // fuel runs out: land, refuel, climb back to the loop
    r = await X(`(()=>{const tc=blds.find(b=>b.o===0&&b.type==='tc');let s=null;for(let y=tc.y-16;y<tc.y+16&&!s;y++)for(let x=tc.x-16;x<tc.x+16;x++)if(canPlace('airfield',x,y,0,false)&&airGround(x,y)){s={x,y};break}if(!s)return null;const a=mkBld('airfield',0,s.x,s.y,true);airfieldTick();const u=ents.get(JT[1]);u.fuel=4;window.AF=a.id;return [!!a._st,u.fuel]})()`);
    if (r) {
      let landed = false, back = false; for (let k = 0; k < 40 && !back; k++) { await run(100); const g = await X(`(()=>{const u=ents.get(JT[1]);return [!!u.gnd,u.fuel,!!u.pl&&!u.gnd&&!u.fl&&!u.task]})()`); if (g[0]) landed = true; if (landed && g[2] && g[1] > 2000) back = true }
      ck('a plane out of fuel lands, refuels and climbs back to its patrol', landed && back, [landed, back]);
      // sent to the airfield, it lands and stays down
      r = await X(`(()=>{const u=ents.get(JT[2]),a=ents.get(AF);command([u],{x:a.x+a.w/2,y:a.y+a.h+1},null,null,null,'cmd');return [u.task&&u.task.k]})()`);
      let down = false; for (let k = 0; k < 20 && !down; k++) { await run(100); down = await X(`(()=>{const u=ents.get(JT[2]);return !!(u.gnd&&u.fl&&u.fl.st==='park')})()`) }
      await run(300); const st = await X(`(()=>{const u=ents.get(JT[2]);return !!(u.gnd&&u.fl&&u.fl.st==='park')})()`);
      ck('a plane sent to the airfield lands and stays parked', down && st, [r, down, st]);
    } else console.log('SKIP airfield tests (no room)');
    // the computer's planes do the same over its own town
    r = await X(`(()=>{const tc=blds.find(b=>b.o===1&&b.type==='tc');const u=mkUnit('jet',1,tc.x+3,tc.y-5);u.gnd=0;u.fl=null;u.alt=1;u.born=1;window.AJ=u.id;return 1})()`);
    await run(500);
    r = await X(`(()=>{const u=ents.get(AJ),L=townLoops(1)[0];return [!!u.pl,!u.gnd&&!u.fl,Math.abs(Math.hypot(u.x-L.x,u.y-L.y)-L.r)]})()`);
    ck("a computer player's idle plane circles its own town", r[0] && r[1] && r[2] < 2.2, r);
    // transports keep to the old rule (they do not circle), drones on a set orbit are left alone
    r = await X(`(()=>{const tc=blds.find(b=>b.o===0&&b.type==='tc');const mk=t=>{const u=mkUnit(t,0,tc.x+4,tc.y-8);u.gnd=0;u.fl=null;u.alt=1;u.born=1;return u};const t=mk('transport'),h=mk('theli'),a=mk('awacs');window.TP=[t.id,h.id,a.id];return [loopPlane(t),loopPlane(h),loopPlane(a)]})()`);
    await run(200); { const g = await X(`TP.map(id=>!!ents.get(id).pl)`); ck('transport planes and early-warning planes patrol too; the transport helicopter does not', r[0] && !r[1] && r[2] && g[0] && !g[1] && g[2], [r, g]) }
    await X(`sel=[JT[0]];1`); await p.waitForTimeout(600); await p.screenshot({ path: '/tmp/claude-0/sp/v128_patrol.png' });
  }
  if (part === 'all' || part === 'd') {
    // ---- D: kids sandbox ----
    await p.goto('http://localhost:8765/'); await p.waitForTimeout(3000);
    await p.evaluate(() => document.querySelectorAll('.screen').forEach(e => { if (e.id !== 'title') e.hidden = true }));
    await p.evaluate(() => document.querySelector('#sandBtn').click()); await p.waitForTimeout(300);
    r = await p.evaluate(() => ({ scr: !document.querySelector('#setupScr').hidden, h: document.querySelector('#setupH').textContent, sand: !document.querySelector('#suSand').hidden, diff: document.querySelector('#suDiffRow').hidden, vic: document.querySelector('#suVicRow').hidden, go: document.querySelector('#newBtn').textContent, maps: document.querySelectorAll('#mapType button').length, riv: document.querySelectorAll('#rivals button').length }));
    ck('Kids sandbox opens its own setup: map, size, rivals, allies and the two switches', r.scr && r.h === 'Kids sandbox' && r.sand && r.diff && r.vic && r.go === 'Start sandbox' && r.maps > 5 && r.riv === 3, r);
    await p.screenshot({ path: '/tmp/claude-0/sp/v128_sandbox.png' });
    await p.evaluate(() => { const c = (s, v) => document.querySelector(s + ' [data-v="' + v + '"]').click(); c('#mapType', 'lakes'); c('#rivals', '2'); c('#allies', '0'); c('#mapSize', 's'); c('#sbMe', '1'); c('#sbAi', '0'); c('#startAge', '5'); document.querySelector('#newBtn').click() });
    await p.waitForTimeout(2500);
    r = await X(`({sb:!!S.sandbox,sbx:S.sbx,n:P.length,map:S.mapType,pe:[peace(),peaceO(0),peaceO(1),peaceO(2)],hid:document.querySelector('#setupScr').hidden})`);
    ck('sandbox starts on the chosen map with the chosen number of kingdoms', r.sb && r.n === 3 && r.map === 'lakes' && r.hid, r);
    ck('you may attack, the computer may not', r.sbx.me === 1 && r.sbx.ai === 0 && r.pe[0] && !r.pe[1] && r.pe[2] && r.pe[3], r);
    await X(`paused=false;1`); await run(40);
    r = await X(`(()=>{const h0=hit;window.HL=[];hit=function(t,d,o){if(t&&t.o===0&&o>0)HL.push(o);return h0.apply(this,arguments)};const tc=blds.find(b=>b.o===1&&b.type==='tc');const tw=mkBld('tower',1,tc.x+7,tc.y+2,true);const f=mkUnit('musketeer',1,tc.x+8,tc.y+5);const a=mkUnit('musketeer',0,tc.x+9,tc.y+4),w=mkUnit('musketeer',0,tc.x+8,tc.y+3);w.stance='pas';a.task={k:'atk',id:f.id};window.SB={tw:tw.id,f:f.id,a:a.id,w:w.id,h:[a.hp,w.hp,f.hp]};return SB.h})()`);
    await run(300);
    r = await X(`(()=>{const a=ents.get(SB.a),w=ents.get(SB.w),f=ents.get(SB.f);return {foe:!f||f.dead||f.hp<SB.h[2],mine:[!!a,!!w],hits:HL.length}})()`);
    ck('with only "You can attack" on: your soldier hurts the enemy, and neither their tower nor their soldier fires back', r.foe && r.mine[0] && r.mine[1] && r.hits === 0, r);
    await X(`HL.length=0;sbxSet('ai',1);sbxSet('me',0);for(const id of [SB.a,SB.w]){const u=ents.get(id);if(u){u.hp=uMaxHp(u);SB.h[0]=SB.h[1]=u.hp}}{const f=ents.get(SB.f);if(!f||f.dead){const tc=blds.find(b=>b.o===1&&b.type==='tc');SB.f=mkUnit('musketeer',1,tc.x+8,tc.y+5).id}SB.h[2]=ents.get(SB.f).hp}1`);
    r = await X(`(()=>{const a=ents.get(SB.a);return [peaceO(0),peaceO(1),a&&!a.task,a&&nearestEnemy(a,20,true)===null]})()`);
    ck('switched round: your side holds fire at once', r[0] && !r[1] && r[2] && r[3], r);
    await run(300);
    r = await X(`(()=>{const a=ents.get(SB.a),w=ents.get(SB.w),f=ents.get(SB.f);return {hurt:HL.length>0,foe:f&&f.hp===SB.h[2]}})()`);
    ck('with only "The computer can attack" on: they fire, your soldiers do not', r.hurt && r.foe, r);
    await X(`paused=true;showSets();1`);
    r = await X(`(()=>{const a=P.filter(p=>p.ai).map(p=>p.ai.nextWave-p.ai.t);sbxSet('me',1);const v=V();v.calls.push({k:'art',o:1,x:5,y:5,t0:S.t,n:0},{k:'art',o:0,x:5,y:5,t0:S.t,n:0});sbxSet('ai',0);const n1=v.calls?S.v120.calls.length:-1;const o=S.v120.calls.map(c=>c.o);sbxSet('ai',1);sbxSet('me',0);return [a,n1,o]})()`);
    ck('with the computer let loose its first attack is minutes away, not hours', r[0].length && r[0].every(v => v < 1000), r[0]);
    ck('a side told to hold fire has its called strikes cancelled', r[1] === 1 && r[2][0] === 0, r);
    await X(`S.v120.calls.length=0;1`);
    r = await p.evaluate(() => { document.querySelector('#setScr').hidden = true; document.querySelector('#setBtn').click(); const n = document.querySelectorAll('[data-sbx]').length; return n });
    ck('the Settings button itself shows the sandbox switches', r === 4, r);
    r = await p.evaluate(() => { const n = document.querySelectorAll('[data-sbx]').length; const e = document.querySelector('[data-sbx="me:1"]'); e && e.click(); return [n, document.querySelector('[data-sbx="me:1"]').classList.contains('on')] });
    { const g = await X(`[S.sbx.me,S.sbx.ai,peaceO(0),peaceO(1)]`); ck('both switches are in Settings while you play, and work', r[0] === 4 && r[1] && g[0] === 1 && g[1] === 1 && !g[2] && !g[3], [r, g]) }
    await p.screenshot({ path: '/tmp/claude-0/sp/v128_sets.png' });
    r = await X(`(()=>{document.querySelector('#setScr').hidden=true;paused=false;const ok0=save('boc-t128');const ok=load('boc-t128');return [ok0,ok,S.sandbox,S.sbx]})()`);
    ck('the sandbox switches survive save and load', r[1] && r[2] && r[3] && r[3].me === 1 && r[3].ai === 1, r);
    // the ordinary New game screen is back to normal afterwards
    await X(`showTitle();1`); await p.evaluate(() => document.querySelector('#setupBtn').click()); await p.waitForTimeout(200);
    r = await p.evaluate(() => ({ h: document.querySelector('#setupH').textContent, sand: document.querySelector('#suSand').hidden, diff: !document.querySelector('#suDiffRow').hidden, go: document.querySelector('#newBtn').textContent }));
    ck('New game still shows the normal setup', r.h === 'New game' && r.sand && r.diff && r.go === 'Start game', r);
    await p.evaluate(() => document.querySelector('#setupBack').click());
    // a plain game is untouched by the switches
    await game({ peace: 5 }); r = await X(`[peace(),peaceO(0),peaceO(1),S.sbx]`); ck('an ordinary ceasefire still binds both sides', r[0] && r[1] && r[2] && !r[3], r);
  }
  if (part === 'all' || part === 'e') {
    // ---- E: the sea fort through the ages ----
    await game({ startAge: 5, map: 'islands', peace: 0 }); await run(20); await X(`P[1].ai=null;1`);
    r = await X(`(()=>{explored.fill(1);let s=null;for(let y=4;y<H-6&&!s;y++)for(let x=4;x<W-6;x++)if(canPlace('seafort',x,y,0,false)){s={x,y};break}const f=mkBld('seafort',0,s.x,s.y,true);window.SF=f.id;const out=[];for(const ph of [5,6,7,8,9,10]){P[0].phase=ph;const a=bArr(f);out.push([ph,a.r,a.a,a.n,a.bon.shp,B.seafort.n])}return out})()`).catch(e => String(e));
    ck('the sea fort gun grows with the ages (range, damage, barrels)', Array.isArray(r) && r[0][1] === 11 && r[1][1] === 12.5 && r[2][1] === 12.5 && r[3][1] === 14 && r[4][1] === 14 && r[5][1] === 16 && r[5][3] === 3 && r[5][2] > r[3][2] && r[3][2] > r[1][2] && r[1][2] > r[0][2] && r[0][5] === 'Sea Fort' && r[1][5] === 'Sea Battery' && r[3][5] === 'Sea Fortress' && r[5][5] === 'Sea Citadel', r);
    await p.waitForTimeout(500);
    r = await X(`(()=>{const out=[];for(const ph of [5,6,8,10]){P[0].phase=ph;sprC.clear();const er=eraOf(0);const L=[er==='e3'&&ph>=10?'b_seafort_e4':'',er?'b_seafort_'+er:'','b_seafort'].filter(Boolean);out.push([ph,artPick(L)[0]])}return out})()`).catch(e => String(e));
    ck('each age has its own sea fort painting', Array.isArray(r) && r[0][1] === 'b_seafort' && r[1][1] === 'b_seafort_e2' && r[2][1] === 'b_seafort_e3' && r[3][1] === 'b_seafort_e4', r);
    // it really shoots further and harder in the Robotic age
    r = await X(`(()=>{const f=ents.get(SF);P[0].phase=10;const e=mkUnit('destroyer',1,f.x+1,f.y+1);let q=null;for(let d=13;d<=15&&!q;d+=.5)for(let a=0;a<6.28;a+=.2){const x=f.x+1+Math.cos(a)*d,y=f.y+1+Math.sin(a)*d;if(x>2&&y>2&&x<W-2&&y<H-2&&ter[(y|0)*W+(x|0)]===1&&!block[(y|0)*W+(x|0)]){q={x,y,d};break}}if(!q){kill(e,null,true);return null}e.x=q.x;e.y=q.y;e.stance='pas';window.DS={id:e.id,hp:e.hp};centerOn(f.x,f.y);return q.d})()`);
    if (r) { await run(400); const g = await X(`(()=>{const e=ents.get(DS.id);return [!e||e.dead||e.hp<DS.hp]})()`); ck('in the Robotic age it hits a ship ' + r + ' tiles away (out of reach of the old cannon)', g[0], [r, g]) } else console.log('SKIP long shot (no open water at that range)');
    await p.waitForTimeout(800); await p.screenshot({ path: '/tmp/claude-0/sp/v128_seafort.png' });
  }
  ck('no page errors', errs.length === 0, errs);
  console.log(`RESULT pass ${pass} fail ${fail}`); await b.close();
})();
