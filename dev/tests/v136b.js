/* v136 part B: the Ice Moon, a fourth world reached only from Mars. node v136b.js  (server on :8765) */
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); const errs = []; p.on('pageerror', e => errs.push(String(e.stack || e).slice(0, 400)));
  await p.goto('http://localhost:8765/?seed=' + (process.env.SEED || 7)); await p.waitForTimeout(3500);
  const X = c => p.evaluate(c => __boc.X(c), c); const J = async c => JSON.parse(await X(c)); const run = n => p.evaluate(n => { __boc.X('paused=false'); __boc.fast(n) }, n);
  let pass = 0, fail = 0; const ck = (n, v, x) => { v ? pass++ : fail++; console.log((v ? 'PASS ' : 'FAIL ') + n + (v ? '' : '  ' + JSON.stringify(x))) };
  const start = async (o) => { await X(`newGame(Object.assign({civ:'english',map:'mainland',size:'s',rivals:1,allies:0,diff:1,peace:90,vmode:'conquest',res:'std',pop:200,seasons:0,startAge:10,space:1},${JSON.stringify(o || {})}),false);document.querySelectorAll('.screen').forEach(s=>s.hidden=true);if(!running)beginPlay();paused=false;1`); await run(100) };
  const rich = (o = 0) => X(`P[${o}].res={food:9e4,wood:9e4,gold:9e4,stone:9e4,iron:9e3,oil:9e3,he3:0};1`);
  const put = (t, dx, dy, k, o = 0) => X(`(()=>{const r=S.space.r[${k}],cx=r[0]+(r[2]>>1),cy=r[1]+(r[2]>>1);for(let rr=0;rr<9;rr++)for(let a=0;a<12;a++){const x=(cx+${dx}+Math.cos(a)*rr)|0,y=(cy+${dy}+Math.sin(a)*rr)|0;if(canPlace('${t}',x,y,${o})&&!spWhy('${t}',x,y))return mkBld('${t}',${o},x,y,true).id}return 0})()`);
  const unit = (t, dx, dy, k, o = 0) => X(`(()=>{const r=S.space.r[${k}],s=spSpot(r[0]+(r[2]>>1)+${dx},r[1]+(r[2]>>1)+${dy},${o}),u=mkUnit('${t}',${o},s.x,s.y);u.w0=${k};return u.id})()`);

  await start(); await rich(); await X(`explored.fill(1);1`);
  const w = await J(`(()=>{const a=wld(),n=[0,0,0,0];for(let i=0;i<N;i++)if(a[i]<4)n[a[i]]++;const r=S.space.r[3],c={},amt={};for(let y=r[1];y<r[1]+r[2];y++)for(let x=r[0];x<r[0]+r[2];x++){const t=resT[y*W+x];if(t){c[t]=(c[t]||0)+1;amt[t]=Math.max(amt[t]||0,resA[y*W+x])}}const m=S.space.r[1],cm={};for(let y=m[1];y<m[1]+m[2];y++)for(let x=m[0];x<m[0]+m[2];x++){const t=resT[y*W+x];if(t)cm[t]=(cm[t]||0)+1}return JSON.stringify({n,E:S.space.E,len:S.space.r.length,ice:c[RT.ice]|0,gold:c[RT.gold]|0,iron:c[RT.iron]|0,he:c[RT.he3]|0,mIce:cm[RT.ice]|0,aIce:amt[RT.ice],base:RAMT[RT.ice],aGold:amt[RT.gold],bGold:RAMT[RT.gold],name:wName(3),mid:wAt(r[0]+5,r[1]+5)})})()`);
  ck('a new space game has four worlds of the same size that do not overlap', w.len === 4 && w.n.every(v => v === w.E * w.E) && w.mid === 3 && w.name === 'the Ice Moon', w);
  ck('the Ice Moon has more ice than the Moon, plus gold and iron, in lodes twice as rich', w.ice > w.mIce * 1.5 && w.gold > 10 && w.iron > 10 && w.aIce === w.base * 2 && w.aGold === w.bGold * 2, w);
  // rockets
  const ep = await X(`(()=>{const tc=blds.find(b=>b.o===0&&b.type==='tc');for(let r=5;r<26;r++)for(let a=0;a<50;a++){const x=tc.x+Math.round(Math.cos(a)*r),y=tc.y+Math.round(Math.sin(a)*r);if(canPlace('spaceport',x,y,0,false))return mkBld('spaceport',0,x,y,true).id}return 0})()`); const mp = await put('spaceport', 0, 0, 2); await put('hab', 6, 0, 2); await put('solar', -6, 0, 2);
  const l1 = await J(`(()=>{const e=ents.get(${ep}),m=ents.get(${mp});const u=mkUnit('trooper',0,e.x,e.y);e.gar.push(u.id);u.gar=e.id;const r=S.space.r[3];const a=spLaunch(e,3,r[0]+60,r[1]+60);for(let i=0;i<3;i++){const t=mkUnit(i?'trooper':'wbot',0,m.x,m.y);t.w0=2;m.gar.push(t.id);t.gar=m.id}sel=[m.id];lastSig='';panelDirty=true;return JSON.stringify({a,fl:S.space.fl.length})})()`);
  ck('a rocket from Earth is refused: only from Mars', /only from a Launch Pad on Mars/.test(l1.a) && l1.fl === 0, l1);
  await X(`spView(2);sel=[${mp}];lastSig='';panelDirty=true;1`); await p.waitForTimeout(700);
  const btnM = await p.evaluate(() => { const e = [...document.querySelectorAll('[data-a="v120:splaunch.3"]')][0]; return e ? { t: e.textContent, dis: e.disabled || e.classList.contains('off') || /\bno\b/.test(e.className) } : null });
  await X(`spView(0);sel=[${ep}];lastSig='';panelDirty=true;1`); await p.waitForTimeout(700);
  const btnE = await p.evaluate(() => { const e = [...document.querySelectorAll('[data-a="v120:splaunch.3"]')][0]; return e ? { t: e.textContent, dis: e.disabled || e.classList.contains('off') || /\bno\b/.test(e.className), cls: e.className } : null });
  ck('the Mars pad offers the Ice Moon; the Earth pad shows it greyed out', btnM && /Ice Moon/.test(btnM.t) && !btnM.dis && btnE && btnE.dis, { btnM, btnE });
  const l2 = await J(`(()=>{const m=ents.get(${mp}),r=S.space.r[3];const a=spLaunch(m,3,r[0]+(r[2]>>1),r[1]+(r[2]>>1));return JSON.stringify({a,fl:S.space.fl.map(f=>[f.k0,f.k1,Math.round(f.dur)])})})()`);
  for (let i = 0; i < 12; i++) await run(400);
  const l3 = await J(`JSON.stringify({on:units.filter(u=>u.o===0&&!u.dead&&!u.gar&&wAt(u.x,u.y)===3).map(u=>u.type),fl:S.space.fl.length,has:spWorlds(0)})`);
  ck('a rocket from Mars lands its crew on the Ice Moon', l2.a === '' && l3.on.length === 3 && l3.has[3] === 1, { l2, l3 });
  // colony: power and ice
  await put('hab', 0, 6, 3); const sol = await put('solar', 6, 6, 3); await put('icedrill', -6, 6, 3); await put('icedrill', -10, 0, 2); await put('solar', -6, -6, 2); await put('solar', 6, -8, 2); await put('solar', 0, -10, 3);
  const pw = await J(`(()=>{S.space.dust=0;const a=spPower(0,3),m=spPower(0,2);const i0=[spSt(0).ice[3]||0,spSt(0).ice[2]||0];return JSON.stringify({a,m,i0})})()`);
  for (let i = 0; i < 3; i++) await run(400);
  const ic = await J(`JSON.stringify({i3:spSt(0).ice[3],i2:spSt(0).ice[2],npw:blds.filter(b=>b.o===0&&wAt(b.x,b.y)===3&&b.npw).map(b=>b.type)})`);
  ck('solar arrays give half power on the Ice Moon', pw.a.s > 0 && pw.a.f === 0.5 && pw.m.f === 1 && pw.a.s === pw.a.full / 2, pw);
  ck('an Ice Drill there brings up ice twice as fast as on Mars', ic.i3 - pw.i0[0] > 0 && Math.abs((ic.i3 - pw.i0[0]) - 2 * (ic.i2 - pw.i0[1])) <= 2, { ic, pw });
  // view and ground
  await X(`spView(3);1`); await p.waitForTimeout(2500);
  const vw = await J(`JSON.stringify({v:S.space.view,ok:!!spGcv(3).ok,tex:!!GTEX.ice,col:spMiniCol((S.space.r[3][1]+9)*W+S.space.r[3][0]+9),btn:document.getElementById('worldBtn').textContent})`);
  ck('the world button reaches the Ice Moon and its ground is painted', vw.v === 3 && vw.ok && vw.col[2] > 200, vw);
  await p.screenshot({ path: 'ice136.png' });
  // save and load
  const sv = await J(`(()=>{const n0=units.length,b0=blds.length;const d=JSON.parse(JSON.stringify(saveData()));const ok=loadData(d);return JSON.stringify({ok,len:S.space.r.length,n:units.length===n0,b:blds.length===b0,w:wAt(S.space.r[3][0]+5,S.space.r[3][1]+5),ice:Math.round(spSt(0).ice[3])})})()`);
  ck('a save keeps the four worlds, the colony and its ice', sv.ok && sv.len === 4 && sv.n && sv.b && sv.w === 3 && sv.ice > 0, sv);
  // an older save with three worlds gains the fourth
  const up = await J(`(()=>{const r=S.space.r[3];for(const u of units.slice())if(wAt(u.x,u.y)===3)kill(u,null,true);for(const b of blds.slice())if(wAt(b.x,b.y)===3)kill(b,null,true);for(let y=r[1];y<r[1]+r[2];y++)for(let x=r[0];x<r[0]+r[2];x++){const i=y*W+x;ter[i]=4;resT[i]=0;resA[i]=0}S.space.r.pop();wldA=null;S.space.view=0;return JSON.stringify({len:S.space.r.length,n:units.length,b:blds.length,t:S.t})})()`).catch(e => ({ err: String(e) }));
  await run(60);
  const up2 = await J(`(()=>{const r=S.space.r[3];let ice=0;if(r)for(let y=r[1];y<r[1]+r[2];y++)for(let x=r[0];x<r[0]+r[2];x++)if(resT[y*W+x]===RT.ice)ice++;return JSON.stringify({len:S.space.r.length,n:units.length,b:blds.length,ice,w:r?wAt(r[0]+5,r[1]+5):-1,t:S.t})})()`);
  ck('a game saved with three worlds gains the Ice Moon and loses nothing', up.len === 3 && up2.len === 4 && up2.ice > 50 && up2.w === 3 && up2.b >= up.b && up2.n >= up.n - 2 /* others keep building and training meanwhile */, { up, up2 });
  // the computer
  await rich(1);
  const mp1 = await put('spaceport', 20, 20, 2, 1); await put('hab', 26, 20, 2, 1); await put('solar', 20, 26, 2, 1);
  const ai1 = await J(`(()=>{P[1].phase=10;const ai=P[1].ai;ai.sp=ai.sp||{n:0,exp:0};ai.sp.exp=0;if(ai.diff<1)ai.diff=1;aiIce36(P[1]);return JSON.stringify({fl:S.space.fl.filter(f=>f.o===1).map(f=>[f.k0,f.k1]),has:spWorlds(1)})})()`);
  ck('a computer with a Mars pad sends an expedition on to the Ice Moon', ai1.fl.length === 1 && ai1.fl[0][0] === 2 && ai1.fl[0][1] === 3, ai1);
  let ai2 = null; for (let i = 0; i < 40; i++) { await rich(1); await run(400); ai2 = await J(`JSON.stringify({b:blds.filter(b=>b.o===1&&!b.dead&&wAt(b.x,b.y)===3).map(b=>b.type+(b.built>=1?'':'*')),u:units.filter(u=>u.o===1&&!u.dead&&wAt(u.x,u.y)===3).length,t:Math.round(S.t)})`); if (ai2.b.filter(t => !/\*/.test(t)).length >= 3) break }
  ck('and builds a colony there', ai2.b.filter(t => !/\*/.test(t)).length >= 3 && ai2.b.some(t => /^hab/.test(t)), ai2);
  console.log('RESULT pass', pass, 'fail', fail, 'errs', JSON.stringify(errs.slice(0, 4))); await b.close();
})();
