/* v136 part E: computer players use the Kennel, dogs, the Falconer, the Guard House, the War Memorial and the drone swarm. node v136e.js */
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); const errs = []; p.on('pageerror', e => errs.push(String(e.stack || e).slice(0, 400)));
  await p.goto('http://localhost:8765/?seed=' + (process.env.SEED || 7)); await p.waitForTimeout(3000);
  const X = c => p.evaluate(c => __boc.X(c), c); const J = async c => JSON.parse(await X(c)); const run = n => p.evaluate(n => { __boc.X('paused=false'); __boc.fast(n) }, n);
  let pass = 0, fail = 0; const ck = (n, v, x) => { v ? pass++ : fail++; console.log((v ? 'PASS ' : 'FAIL ') + n + (v ? '' : '  ' + JSON.stringify(x))) };
  const start = (age, extra) => X(`newGame({civ:'english',map:'mainland',size:'s',rivals:1,diff:1,peace:${extra || 0},vmode:'conquest',res:'high',pop:200,startAge:${age},seasons:0},false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay();paused=false;1`);
  const rich = () => X(`P[1].res.food=Math.max(P[1].res.food,6000);P[1].res.wood=Math.max(P[1].res.wood,6000);P[1].res.gold=Math.max(P[1].res.gold,6000);P[1].res.stone=Math.max(P[1].res.stone,6000);1`);
  await start(2, 60);
  let st = null, seenFal = 0, seenBird = 0;
  for (let i = 0; i < 60; i++) { await rich(); if (i === 12) await X(`P[1].st.lost=20;1`); await run(400); st = await J(`JSON.stringify({t:Math.round(S.t),k:blds.filter(b=>b.o===1&&b.type==='kennel'&&b.built>=1).length,g:blds.filter(b=>b.o===1&&b.type==='guardhouse'&&b.built>=1).length,mm:blds.filter(b=>b.o===1&&b.type==='memorial'&&b.built>=1).length,dog:units.filter(u=>u.o===1&&u.type==='wardog').length,fal:units.filter(u=>u.o===1&&u.type==='falconer').length,con:units.filter(u=>u.o===1&&u.type==='constable').length,bird:S.v136.birds.filter(q=>q.o===1).length,ph:P[1].phase})`); seenFal = Math.max(seenFal, st.fal); seenBird = Math.max(seenBird, st.bird); if (st.k && st.g && st.mm && st.dog && seenFal && st.con >= 2) break }
  ck('a computer builds a Kennel and trains dogs and a Falconer', st.k >= 1 && st.dog >= 1 && seenFal >= 1, st);
  ck('it builds a Guard House and gets its two constables', st.g === 1 && st.con >= 2, st);
  ck('it raises a War Memorial once it has lost fifteen', st.mm === 1, st);
  // the falcon: stand the falconer within reach of the player's town
  const f1 = await J(`(()=>{const f=units.find(u=>u.o===1&&u.type==='falconer')||mkUnit('falconer',1,blds.find(b=>b.o===1&&b.type==='tc').x-2,blds.find(b=>b.o===1&&b.type==='tc').y-2);const tc=blds.find(b=>b.o===0&&b.type==='tc');const s=spotsNear({x:tc.x-14,y:tc.y+2},1,false)[0];f.x=s.x;f.y=s.y;f.task=null;f.path=null;f.hp=uMaxHp(f);V().cd={};S.peace=0;for(let k=0;k<4;k++)ai136(P[1]);return JSON.stringify({bird:S.v136.birds.filter(q=>q.o===1).length,cd:cd120(f,'falcon')>0})})()`);
  ck('its Falconer flies the bird over an enemy town', f1.bird >= 1 && f1.cd, f1);
  // the swarm
  await start(10, 0); await run(100);
  const s1 = await J(`(()=>{const tc=blds.find(b=>b.o===1&&b.type==='tc');let cp=null;for(let r=5;r<26&&!cp;r++)for(let a=0;a<50&&!cp;a++){const x=tc.x+Math.round(Math.cos(a)*r),y=tc.y+Math.round(Math.sin(a)*r);if(canPlace('cmdpost',x,y,1,false))cp=mkBld('cmdpost',1,x,y,true)}P[1].res.gold=9000;P[1].phase=Math.max(P[1].phase,10);const sp=spotsNear({x:cp.x+6,y:cp.y+4},6,false);const ids=[];for(const q of sp){const u=mkUnit('spear',0,q.x,q.y);u.hp=uMaxHp(u);u.stance='hold';ids.push(u.id)}window.__m=ids;let n=0;for(let k=0;k<12&&!S.v136.sw.length;k++){ai136(P[1]);n++}return JSON.stringify({cp:!!cp,calls:n,sw:S.v136.sw.map(s=>[s.o,s.n]),ok:callOk(cp,'swarm'),types:ids.map(id=>ents.get(id).type)})})()`);
  for (let i = 0; i < 2; i++) await run(400);
  const s2 = await J(`JSON.stringify({left:window.__m.filter(id=>ents.get(id)&&!ents.get(id).dead).length,hurt:window.__m.filter(id=>{const u=ents.get(id);return !u||u.dead||u.hp<uMaxHp(u)}).length})`);
  ck('a computer in the Robotic age sends a drone swarm at a knot of enemy troops', s1.sw.length === 1 && s1.sw[0][0] === 1 && s2.hurt >= 1, { s1, s2 });
  // a long computer-against-computer stretch with everything on: no errors
  await start(9, 0); await X(`P[0].ai||aiInit(P[0],1);1`).catch(() => 0); for (let i = 0; i < 20; i++) { await rich(); await run(400) }
  const lg = await J(`JSON.stringify({t:Math.round(S.t),nan:units.filter(u=>isNaN(u.x)||isNaN(u.y)||isNaN(u.hp)).length,res:Object.values(P[1].res).filter(v=>isNaN(v)||v<0).length})`);
  ck('a long stretch of computer play with the new pieces has no faults', lg.nan === 0 && lg.res === 0 && errs.length === 0, { lg, errs });
  console.log('RESULT pass', pass, 'fail', fail, 'errs', JSON.stringify(errs.slice(0, 4))); await b.close();
})();
