/* v136 part A: kennel, war dog, falconer, bears, memorial, guard house, drone swarm (player side). node v136a.js */
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); const errs = []; p.on('pageerror', e => errs.push(String(e).slice(0, 300)));
  await p.goto('http://localhost:8765/?seed=7'); await p.waitForTimeout(2000); let pass = 0, fail = 0; const ck = (n, ok, x) => { ok ? pass++ : fail++; console.log((ok ? 'PASS ' : 'FAIL ') + n + (ok ? '' : '  ' + JSON.stringify(x))) };
  const X = c => p.evaluate(c => __boc.X(c), c); const J = async c => JSON.parse(await X(c));
  const fast = async n => { for (let i = 0; i < n; i++) await p.evaluate(() => __boc.fast(400)) };
  const start = (map, age, extra) => X(`newGame({civ:'english',map:'${map}',size:'s',rivals:1,diff:1,peace:30,vmode:'conquest',res:'high',pop:200,startAge:${age},seasons:0${extra || ''}},false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay();paused=false;
   window.__put=(t,o,r0)=>{const tc=blds.find(b=>b.o===o&&b.type==='tc');for(let r=r0||4;r<26;r++)for(let a=0;a<50;a++){const x=tc.x+Math.round(Math.cos(a)*r),y=tc.y+Math.round(Math.sin(a)*r);if(canPlace(t,x,y,o,false))return mkBld(t,o,x,y,true)}return null};1`);
  // ---- bears
  await start('blackforest', 1);
  const br = await J(`JSON.stringify({n:animals.filter(a=>a.type==='bear').length,hp:(animals.find(a=>a.type==='bear')||{}).hp,food:(animals.find(a=>a.type==='bear')||{}).food})`);
  ck('bears on a forest map', br.n >= 1 && br.hp === 170 && br.food === 450, br);
  const b2 = await J(`(()=>{const a=animals.find(a=>a.type==='bear'),v=units.find(u=>u.o===0&&ud(u).tag==='vil');const skip=nearestHunt(v,a.x,a.y,5)!==a;S.t=Math.max(S.t,61);v.x=a.x+1.5;v.y=a.y;v.task=null;v.path=null;window.__bear=a.id;window.__v=v.id;return JSON.stringify({skip,hp:v.hp})})()`);
  await fast(3);
  const b3 = await J(`(()=>{const a=ents.get(window.__bear),v=ents.get(window.__v);return JSON.stringify({tgt:a&&a.tgt,hp:v?v.hp:0,dead:!v||v.dead})})()`);
  ck('villagers do not pick a live bear, and it mauls one who strays close', b2.skip && (b3.dead || b3.hp < b2.hp), { b2, b3 });
  const b4 = await J(`(()=>{const a=ents.get(window.__bear);hitAnimal(a,500,0);const v=units.find(u=>u.o===0&&ud(u).tag==='vil');return JSON.stringify({carc:a.carc,food:a.food,hunt:nearestHunt(v,a.x,a.y,5)===a})})()`);
  ck('a dead bear is 450 food for the hunters', b4.carc && b4.food === 450 && b4.hunt, b4);
  await start('desert', 1); ck('no bears in the desert', await X(`animals.filter(a=>a.type==='bear').length`) === 0);
  // ---- kennel, dog, falconer
  await start('mainland', 2);
  const k1 = await J(`(()=>{const k=__put('kennel',0);const tl=trainList(k);k.queue.push({u:'wardog',p:0},{u:'falconer',p:0});window.__k=k.id;return JSON.stringify({tl,tab:BUILD_TABS.mil.includes('kennel')})})()`);
  await fast(8);
  const k2 = await J(`JSON.stringify({dog:units.filter(u=>u.o===0&&u.type==='wardog').length,fal:units.filter(u=>u.o===0&&u.type==='falconer').length})`);
  ck('the Kennel is in the Military tab and trains a War Dog and a Falconer', k1.tab && k1.tl.includes('wardog') && k1.tl.includes('falconer') && k2.dog === 1 && k2.fal === 1, { k1, k2 });
  const d1 = await J(`(()=>{const d=units.find(u=>u.type==='wardog'&&u.o===0);const m=mkBld('minefield',1,Math.round(d.x)+2,Math.round(d.y)+1,true);const s=mkUnit('spy',1,d.x+3,d.y);s.hp=uMaxHp(s);d.task=null;window.__m=m.id;window.__s=s.id;return JSON.stringify({m:!!m,rev:m.rev&&m.rev[0]||0})})()`);
  await fast(1);
  const d2 = await J(`(()=>{const m=ents.get(window.__m),s=ents.get(window.__s);return JSON.stringify({rev:m&&m.rev&&m.rev[0]>S.t,exp:s&&s.exposed>S.t})})()`);
  ck('a War Dog shows a buried mine and unmasks a spy', d2.rev && d2.exp, d2);
  const f1 = await J(`(()=>{for(const id of [window.__m,window.__s]){const e=ents.get(id);if(e)kill(e,null,true)}const f=units.find(u=>u.type==='falconer'&&u.o===0);const ab=abils120(f);const far=cast120(f,'falcon',f.x+40,f.y);let tx=f.x+15,ty=f.y;if(tx>W-3)tx=f.x-15;const i=(ty|0)*W+(tx|0);const v0=vis[i];const ok=cast120(f,'falcon',tx,ty);const again=cast120(f,'falcon',tx,ty);return JSON.stringify({ab,far,ok,again,v0,v1:vis[i],birds:S.v136.birds.length,cd:cd120(f,'falcon')})})()`);
  ck('the falcon shows a far spot, has a range and a cooldown', f1.ab.includes('falcon') && f1.far === false && f1.ok === true && f1.again === false && f1.v1 && f1.birds === 1 && f1.cd > 40, f1);
  // through the real panel: select the falconer, press the ability, tap the map
  const f2 = await J(`(()=>{const f=units.find(u=>u.type==='falconer'&&u.o===0);f.c120={};S.v136.birds=[];sel=[f.id];lastSig='';panelDirty=true;cam.x=f.x;cam.y=f.y;return JSON.stringify({x:f.x,y:f.y})})()`);
  await p.waitForTimeout(400);
  const btn = await p.$('[data-a="v120:ab.falcon"]'); ck('the Fly the falcon button is on the panel', !!btn);
  if (btn) { await btn.click(); await p.waitForTimeout(200); const pt = await J(`(()=>{const f=ents.get(sel[0]);const q=PJ(f.x+5,f.y+5,0);const r=cv.getBoundingClientRect();return JSON.stringify({x:r.left+(q[0]-0)*1,y:r.top+q[1]})})()`).catch(() => null);
    const tapped = await X(`(()=>{const f=ents.get(sel[0]);return v120Tap({x:f.x+5,y:f.y+5})})()`); ck('tapping the map sends the bird', tapped === true && await X('S.v136.birds.length') === 1, tapped) }
  await fast(6); ck('the bird comes home after 18 seconds', await X('S.v136.birds.length') === 0);
  // ---- memorial
  const m1 = await J(`(()=>{P[0].st.lost=3;const w0=why36('memorial',5,5,0);P[0].st.lost=15;const w1=why36('memorial',5,5,0);const m=__put('memorial',0,5);const w2=why36('memorial',5,5,0);const br=blds.find(b=>b.o===0&&b.type==='barracks')||__put('barracks',0,3);m.x=br.x+4;m.y=br.y;const u=spawn(br,'spear');const far=__put('barracks',0,22);const u2=far&&Math.hypot(far.x-m.x,far.y-m.y)>15?spawn(far,'spear'):null;const v=spawn(blds.find(b=>b.o===0&&b.type==='tc'),'villager');return JSON.stringify({w0,w1,w2,rank:u.rank,xp:u.xp,far:u2?u2.rank:-1,vil:v.rank})})()`);
  ck('a memorial needs 15 fallen, and only one', /15/.test(m1.w0) && m1.w1 === '' && /one memorial/.test(m1.w2), m1);
  ck('soldiers trained near it start as Veterans; far away and villagers do not', m1.rank === 1 && m1.xp >= 60 && m1.far <= 0 && !m1.vil, m1);
  // ---- guard house
  const g1 = await J(`(()=>{const g=__put('guardhouse',0,4);window.__g=g.id;return JSON.stringify({second:why36('guardhouse',5,5,0),tab:BUILD_TABS.def.includes('guardhouse')})})()`);
  await fast(5);
  const g2 = await J(`(()=>{const g=ents.get(window.__g),c=units.filter(u=>u.type==='constable'&&u.o===0);const s=mkUnit('spy',1,g.x+6,g.y+1);s.hp=uMaxHp(s);window.__s=s.id;return JSON.stringify({n:c.length,hp:c[0]&&c[0].hp,w:watch33(0,g.x+8,g.y,7),wfar:watch33(0,g.x+40,g.y+40,7),noTrain:!trainList(blds.find(b=>b.type==='barracks'&&b.o===0)).includes('constable')})})()`);
  await fast(1);
  const g3 = await J(`(()=>{const s=ents.get(window.__s);const e=s&&s.exposed>S.t;if(s&&!s.dead)kill(s,null,true);const g=ents.get(window.__g);kill(g,null,true);return JSON.stringify({e})})()`);
  await fast(1);
  ck('a Guard House sends two constables, guards the ground round it and unmasks a spy', g1.tab && /one guard house/.test(g1.second) && g2.n === 2 && g2.hp > 1 && g2.w && !g2.wfar && g2.noTrain && g3.e, { g1, g2, g3 });
  ck('its constables go when the house falls', await X(`units.filter(u=>u.type==='constable').length`) === 0);
  // ---- drone swarm
  await start('mainland', 10, ',peace:0');
  const s1 = await J(`(()=>{const cp=__put('cmdpost',0,5);P[0].res.gold=5000;const tx=cp.x+14,ty=cp.y+2;const es=[];for(let k=0;k<4;k++){const u=mkUnit('spear',1,tx+k*.6,ty);u.hp=uMaxHp(u);u.stance='hold';es.push(u.id)}window.__e=es;window.__cp=cp.id;window.__t=[tx,ty];const ok=callIn(cp,'swarm',tx,ty);return JSON.stringify({ok,n:S.v136.sw.length,gold:P[0].res.gold,cd:V().cd[cp.id+'swarm']>S.t,hp:es.map(id=>ents.get(id).hp)})})()`);
  await fast(4);
  const s2 = await J(`JSON.stringify({left:window.__e.filter(id=>ents.get(id)&&!ents.get(id).dead).length,sw:S.v136.sw.map(s=>[Math.round(s.x),Math.round(s.y),s.n])})`);
  ck('a drone swarm flies out from the Command Post and kills soldiers', s1.ok && s1.n === 1 && s1.gold === 4620 && s1.cd && s2.left < 4, { s1, s2 });
  const s3 = await J(`(()=>{S.v136.sw=[];const cp=ents.get(window.__cp);V().cd={};const [tx,ty]=window.__t;for(let k=0;k<3;k++){const u=mkUnit('aagun',1,tx+k,ty+1);u.hp=uMaxHp(u)}callIn(cp,'swarm',tx,ty);return JSON.stringify({n:S.v136.sw[0].n})})()`);
  await fast(5);
  const s4 = await J(`JSON.stringify({sw:S.v136.sw.map(s=>s.n)})`);
  ck('anti-aircraft guns shoot the swarm down', s3.n === 8 && (!s4.sw.length || s4.sw[0] <= 3), s4);
  const s5 = await J(`(()=>{S.v136.sw=[];for(const u of units.slice())if(u.o===1)kill(u,null,true);const cp=ents.get(window.__cp);V().cd={};const [tx,ty]=window.__t;const j=mkUnit('jammer',1,tx,ty);j.hp=uMaxHp(j);const g0=P[0].res.gold;const r1=callIn(cp,'swarm',tx,ty);const paid=g0-P[0].res.gold;V().cd={};const r2=callIn(cp,'swarm',tx-13,ty);S.v136.sw[0].tx=tx;S.v136.sw[0].ty=ty;return JSON.stringify({r1,paid,r2})})()`);
  await fast(4);
  ck('a jammer refuses the order over its ground, and brings a swarm down that flies into it', s5.r1 === false && s5.paid === 0 && s5.r2 === true && await X('S.v136.sw.length') === 0, s5);
  const menu = await J(`(()=>{const cp=ents.get(window.__cp);sel=[cp.id];lastSig='';panelDirty=true;return '1'})()`); await p.waitForTimeout(400);
  ck('Drone swarm is a button on the Command Post', !!(await p.$('[data-a="v120:call.swarm"]')));
  const sv = await J(`(()=>{V().cd={};const cp=ents.get(window.__cp);for(const u of units.slice())if(u.o===1)kill(u,null,true);callIn(cp,'swarm',cp.x+10,cp.y);const d=JSON.parse(JSON.stringify(saveData()));const ok=loadData(d);return JSON.stringify({ok,sw:S.v136&&S.v136.sw.length})})()`);
  ck('a save keeps a swarm in the air', sv.ok && sv.sw === 1, sv);
  await fast(2);
  console.log('RESULT pass', pass, 'fail', fail, 'errs', errs.slice(0, 4)); await b.close();
})();
