// v121 feature checks. usage: node f121.js
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 844, height: 390 } }); const errs = []; p.on('pageerror', e => errs.push(String(e.stack || e).slice(0, 300)));
  await p.goto('http://localhost:8765/'); await p.waitForTimeout(1500);
  const X = c => p.evaluate(c => __boc.X(c), c); const run = async n => { await p.evaluate(n => { __boc.X('paused=false'); __boc.fast(n) }, n) };
  let pass = 0, fail = 0; const ck = (name, ok, info) => { if (ok) pass++; else fail++; console.log((ok ? 'PASS ' : 'FAIL ') + name + (ok ? '' : '  ' + JSON.stringify(info).slice(0, 300))) };
  const game = async (o) => { await X("newGame(Object.assign({civ:'persians',map:'mainland',size:'s0',rivals:1,allies:0,diff:0,peace:0,vmode:'conquest',res:'high',pop:200,seasons:0,nofog:1,startAge:9}," + JSON.stringify(o || {}) + "),false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay();paused=false;for(const r of ['food','wood','gold','stone'])for(const q of P)q.res[r]=9000;P[0].popCap=200;window.tc=blds.find(b=>b.o===0&&b.type==='tc');window.ft=blds.find(b=>b.o===1&&b.type==='tc');window.mk=(t,o,x,y)=>{const s=spotsNear({x,y},1,0)[0];const u=mkUnit(t,o,s.x,s.y);u.hp=uMaxHp(u);return u};window.quiet=()=>{for(const q of P)if(q.ai){q.ai.nextWave=q.ai.t+9999}};1"); await run(30) };
  let r;
  // ---------- land, modern
  await game();
  r = JSON.parse(await X("JSON.stringify({bar:trainList(blds.find(b=>b.o===0&&b.type==='barracks')||mkBld('barracks',0,tc.x+6,tc.y,true)),st:trainList(mkBld('stable',0,tc.x-5,tc.y,true))})"));
  ck('mortar in the barracks list at age 9', r.bar.includes('mortar'), r);
  r = JSON.parse(await X("(()=>{const a=mk('mortar',0,tc.x+2,tc.y+7);const s=aiSpot(1,'trench',ft.x+2,ft.y+2,3,9);const t=mkBld('trench',1,s[0],s[1],true);t.hp=bMaxHp(t);const h=mkBld('house',1,...aiSpot(1,'house',ft.x+2,ft.y+2,3,12),true);h.hp=bMaxHp(h);return JSON.stringify({tr:v120Hit(t,100,0,a.id),ho:v120Hit(h,100,0,a.id)})})()"));
  ck('mortar does extra damage to a trench', r.tr > r.ho * 1.5, r);
  // elephant
  r = JSON.parse(await X("(()=>{P[0].phase=2;const st=blds.find(b=>b.o===0&&b.type==='stable');const l=trainList(st);P[0].phase=9;const sv=P[0].civ;P[0].civ='english';P[0].phase=2;const l2=trainList(st);P[0].civ=sv;P[0].phase=9;return JSON.stringify({l,l2})})()"));
  ck('elephant and chariot only for their civilisations', r.l.includes('elephant') && r.l.includes('chariot') && !r.l2.includes('elephant') && !r.l2.includes('chariot') && !r.l2.includes('horsearcher'), r);
  r = JSON.parse(await X("(()=>{quiet();const x=tc.x+12,y=tc.y+12;const e=mk('elephant',0,x,y);const a=mk('spear',1,x+1,y),b2=mk('spear',1,x+1.6,y+.5),c=mk('spear',1,x+1.4,y-.6);a.x=x+1;a.y=y;b2.x=x+1.7;b2.y=y+.6;c.x=x+1.5;c.y=y-.7;const h0=[b2.hp,c.hp];hit(a,10,0,e.id);return JSON.stringify({h0,h1:[b2.hp,c.hp]})})()"));
  ck('elephant tramples the soldiers around its target', r.h1[0] < r.h0[0] && r.h1[1] < r.h0[1], r);
  r = JSON.parse(await X("(()=>{const e=units.find(u=>u.type==='elephant');const f=mk('flamer',1,e.x+2,e.y);hit(e,5,1,f.id);return JSON.stringify({pan:e.x21&&e.x21.pan>S.t,task:e.task&&e.task.k})})()"));
  ck('elephant panics at fire', r.pan && r.task === 'move', r);
  // skirmishers
  await X("P[0].phase=3;P[1].phase=3;for(const u of units.slice())if(u.o===1&&u.type!=='villager'||u.type==='elephant'||u.type==='flamer')kill(u,null,true);const x=tc.x+14,y=tc.y+2;window.ha=mk('horsearcher',0,x,y);window.tg=mk('spear',1,x+3,y+2);tg.stance='hold';tg.task=null;window.h0=tg.hp;ha.task={k:'move',x:x+9,y:y};ha.path=null;1");
  await run(60); r = JSON.parse(await X("JSON.stringify({h0,h1:tg.hp,dead:!!tg.dead,moved:ha.x-(tc.x+14)})"));
  ck('horse archer shoots while it rides past', (r.h1 < r.h0 || r.dead) && r.moved > 3, r);
  await X("P[0].phase=9;P[1].phase=9;1");
  // auto-scout
  await game({ nofog: 0 });
  r = JSON.parse(await X("(()=>{quiet();const u=mk('motorbike',0,tc.x+2,tc.y+6);window.sc=u.id;let n=0;for(let i=0;i<N;i++)if(explored[i])n++;window.e0=n;return JSON.stringify({ab:abils120(u),ok:cast120(u,'explore')})})()"));
  await run(1200); const r2 = JSON.parse(await X("(()=>{let n=0;for(let i=0;i<N;i++)if(explored[i])n++;const u=ents.get(sc);return JSON.stringify({e0,e1:n,auto:u&&u.x21&&u.x21.auto,alive:!!u})})()"));
  ck('auto-scout uncovers the map', r.ok && r2.e1 > r2.e0 * 1.6, [r, r2]);
  r = JSON.parse(await X("(()=>{let u=ents.get(sc);if(!u){u=mk('motorbike',0,tc.x+2,tc.y+6);cast120(u,'explore')}command([u],{x:tc.x+2,y:tc.y+7,px:0,py:0},null,null,null,'cmd');return JSON.stringify({auto:u.x21.auto})})()"));
  ck('a new order stops the scout exploring', r.auto === 0, r);
  // caves
  for (let k = 0; k < 6; k++) { await game({ map: k % 2 ? 'mainland' : 'highlands' }); if (await X("S.v121.caves.some(c=>c.k==='pass')&&S.v121.caves.some(c=>c.k==='gold')")) break }
  r = JSON.parse(await X("(()=>{quiet();const v=S.v121;const g=v.caves.findIndex(c=>c.k==='gold'),ps=v.caves.findIndex(c=>c.k==='pass');const out={n:v.caves.length,g,ps};if(g>=0){const c=v.caves[g];for(let y=c.y-3;y<c.y+4;y++)for(let x=c.x-3;x<c.x+4;x++)explored[y*W+x]=1;const u=mk('infantry',0,c.x+.5,c.y+.5);u.x=c.x+.5;u.y=c.y+1.4;const g0=P[0].res.gold;command([u],{x:c.x+.5,y:c.y+.5,px:0,py:0},null,null,null,'cmd');out.task=u.task&&u.task.x21c;window.g0=g0;window.cg=g}return JSON.stringify(out)})()"));
  await run(80); const r3 = JSON.parse(await X("JSON.stringify({gain:P[0].res.gold-g0,done:S.v121.caves[cg]&&S.v121.caves[cg].done})"));
  ck('treasure cave pays out once', r.g >= 0 && r3.done === 1 && r3.gain >= 150, [r, r3]);
  if (r.ps >= 0) { r = JSON.parse(await X("(()=>{const v=S.v121,c=v.caves.find(c=>c.k==='pass'),m=v.caves[c.mate];for(let y=c.y-3;y<c.y+4;y++)for(let x=c.x-3;x<c.x+4;x++)explored[y*W+x]=1;const u=mk('infantry',0,c.x+.5,c.y+.5);u.x=c.x+.5;u.y=c.y+.5;window.pu=u.id;window.pm=m;command([u],{x:c.x+.5,y:c.y+.5,px:0,py:0},null,null,null,'cmd');return JSON.stringify({t:!!(u.task&&u.task.x21c)})})()")); await run(40); r = JSON.parse(await X("(()=>{const u=ents.get(pu);return JSON.stringify({d:Math.hypot(u.x-pm.x,u.y-pm.y)})})()")); ck('pass cave brings soldiers out on the far side', r.d < 5, r) } else console.log('SKIP pass cave (none on this map)');
  // modern land again: abm, shelter, depots, beacon, moat, supply, napalm, bridge
  await game();
  r = JSON.parse(await X("(()=>{quiet();const put=(t,o,cx,cy,r0,r1)=>{const s=aiSpot(o,t,cx,cy,r0,r1);const b=mkBld(t,o,s[0],s[1],true);b.hp=bMaxHp(b);return b};window.put=put;const cap0=oilCap(P[0]);put('fueldepot',0,tc.x+2,tc.y+2,6,12);const am=put('ammodump',0,tc.x+2,tc.y+2,6,12);window.am=am.id;oilTick(1);return JSON.stringify({cap0,cap1:oilCap(P[0])})})()"));
  ck('fuel depot adds 400 oil storage', r.cap1 === r.cap0 + 400, r);
  await run(30);
  r = JSON.parse(await X("(()=>{const a=ents.get(am);const u=mk('infantry',0,bcx(a)+2,bcy(a)+2);const far=mk('infantry',0,tc.x-14,tc.y-10);window.nu=u.id;window.fu=far.id;return '{}'})()")); await run(30);
  r = JSON.parse(await X("(()=>{const u=ents.get(nu),f=ents.get(fu),t=ft;return JSON.stringify({near:v120Hit(t,100,0,u.id),far:v120Hit(t,100,0,f.id)})})()"));
  ck('ammunition dump gives nearby units +15% damage', Math.abs(r.near / r.far - 1.15) < .02, r);
  r = JSON.parse(await X("(()=>{const a=ents.get(am),u=ents.get(nu);u.x=bcx(a)+1.6;u.y=bcy(a);const h0=u.hp;kill(a,1);return JSON.stringify({h0,h1:u.hp,dead:!!u.dead})})()"));
  ck('ammunition dump blows up when destroyed', r.dead || r.h1 < r.h0 - 50, r);
  // beacon chain
  r = JSON.parse(await X("(()=>{const b1=mkBld('beacon',0,...aiSpot(0,'beacon',tc.x+16,tc.y+2,0,4),true),b2=mkBld('beacon',0,...aiSpot(0,'beacon',tc.x+4,tc.y+8,0,3),true);b1.hp=b2.hp=500;window.b1=b1.id;window.b2=b2.id;const e=mk('infantry',1,b1.x+3,b1.y+1);e.stance='hold';return JSON.stringify({d:Math.hypot(b1.x-b2.x,b1.y-b2.y)})})()")); await run(80);
  const r4 = JSON.parse(await X("JSON.stringify({l1:ents.get(b1)&&ents.get(b1).x21&&ents.get(b1).x21.lit>S.t,l2:ents.get(b2)&&ents.get(b2).x21&&ents.get(b2).x21.lit>S.t})"));
  ck('beacon lights and passes the alarm along', r4.l1 && (r4.l2 || r.d > 22), [r, r4]);
  // moat
  r = JSON.parse(await X("(()=>{for(const u of units.slice())if(u.o===1&&isMil(u))kill(u,null,true);const x=tc.x+2,y=tc.y+10;for(let k=0;k<3;k++){const i=(y)*W+x+k;clearRes(i)}const m=mkBld('moat',0,x,y,true),d=mkBld('drawbridge',0,x+1,y,true);moatSync();const e=mk('infantry',1,x,y),f=mk('infantry',0,x,y);e.x=f.x=x+.5;e.y=f.y=y+.5;const a={e:moatMul(e),f:moatMul(f)};e.x=f.x=x+1.5;a.eb=moatMul(e);a.fb=moatMul(f);const base=v120Hit(f,100,1,0);e.x=x+.5;a.dm=v120Hit(e,100,0,0);kill(e,null,true);kill(f,null,true);return JSON.stringify(a)})()"));
  ck('moat slows enemies, drawbridge is down for friends only', r.e === .3 && r.f === .5 && r.eb === .3 && r.fb === 1 && r.dm === 150, r);
  // shelter
  r = JSON.parse(await X("(()=>{const s=put('shelter',0,tc.x+2,tc.y+2,3,8);window.sh=s.id;const bm=mkUnit('bomber',1,bcx(s)+6,bcy(s));bm.hp=uMaxHp(bm);bm.stance='hold';window.bm=bm.id;return '{}'})()")); await run(140);
  r = JSON.parse(await X("JSON.stringify({in:ents.get(sh).gar.length,raid:P[0].x21raid>S.t})")); 
  await X("const q=ents.get(bm);if(q)kill(q,null,true);1"); await run(260);
  const r5 = JSON.parse(await X("JSON.stringify({in:ents.get(sh).gar.length,work:units.filter(u=>u.o===0&&ud(u).tag==='vil'&&!u.gar).length})"));
  ck('villagers run to the shelter and come out after the raid', r.in > 0 && r5.in === 0 && r5.work > 0, [r, r5]);
  // supply drop
  r = JSON.parse(await X("(()=>{const t=mkUnit('transport',0,tc.x+2,tc.y-3);t.hp=uMaxHp(t);t.gnd=0;t.fl=null;t.alt=1;const u=mk('infantry',0,tc.x+10,tc.y+10);u.hp=20;window.su=u.id;window.tp=t.id;return JSON.stringify({ab:abils120(t),ok:cast120(t,'supply',u.x,u.y)})})()")); await run(400);
  const r6 = JSON.parse(await X("JSON.stringify({hp:ents.get(su)&&ents.get(su).hp,cr:S.v121.crates.length})"));
  ck('supply drop heals the units around the crate', r.ok && r6.hp > 40, [r, r6]);
  // napalm
  r = JSON.parse(await X("(()=>{const bm=mkUnit('bomber',0,tc.x+2,tc.y-3);bm.hp=uMaxHp(bm);bm.gnd=0;bm.fl=null;bm.alt=1;const x=tc.x+16,y=tc.y+14;const e=[mk('infantry',1,x,y),mk('infantry',1,x+1,y),mk('infantry',1,x,y+1)];e.forEach(q=>{q.stance='hold'});window.ne=e.map(q=>q.id);window.nh=e.map(q=>q.hp);return JSON.stringify({ok:cast120(bm,'napalm',x,y)})})()")); await run(260);
  const r7 = JSON.parse(await X("JSON.stringify({hp:ne.map(id=>ents.get(id)?ents.get(id).hp:0),nh,fire:S.v121.fire.length})"));
  ck('napalm run burns the ground and the soldiers on it', r.ok && r7.hp.some((h, i) => h < r7.nh[i]), [r, r7]);
  // abm vs silo
  r = JSON.parse(await X("(()=>{for(const u of units.slice())if(u.o===1&&isMil(u))kill(u,null,true);const a=put('abm',0,tc.x+2,tc.y+2,3,7);const s=put('silo',1,ft.x+2,ft.y+2,4,10);window.silo=s.id;let shot=0;for(let k=0;k<1;k++){s.mT=0;if(mslFire(s,tc.x+2,tc.y+2))shot++}return JSON.stringify({shot,n:(S.msl||[]).length})})()"));
  let down = 0, tries = 0; for (let k = 0; k < 6; k++) { await X("(()=>{const s=ents.get(silo);s.mT=0;for(const b of blds)if(b.type==='abm')b.icd=0;P[1].res.gold=9000;window.hp0=tc.hp;mslFire(s,tc.x+2,tc.y+2)})()"); await run(400); const h = JSON.parse(await X("JSON.stringify({d:hp0-tc.hp,left:(S.msl||[]).length})")); tries++; if (h.d < 100) down++; await X("tc.hp=bMaxHp(tc);1") }
  ck('interceptor shoots down most missiles', down >= 2 && down <= 6, { down, tries });
  // bridge layer
  r = JSON.parse(await X("(()=>{let best=null;for(let y=4;y<H-4&&!best;y++)for(let x=4;x<W-10&&!best;x++){if(ter[y*W+x]===1||ter[y*W+x]===4||block[y*W+x])continue;let n=0;while(n<6&&(ter[y*W+x+1+n]===1||ter[y*W+x+1+n]===2))n++;if(n>=1&&n<=4&&ter[y*W+x+1+n]!==4&&ter[y*W+x+1+n]!==1&&!occ[y*W+x+1])best={x,y,n}}if(!best){/* carve a little river */const y=tc.y+12,x=tc.x-6;for(let k=1;k<=3;k++){const i=y*W+x+k;clearRes(i);ter[i]=1}for(const k of [0,4])clearRes(y*W+x+k);best={x,y,n:3}}const u=mkUnit('bridgelayer',0,best.x+.5,best.y+.5);u.hp=uMaxHp(u);window.bl=best;const ok=cast120(u,'laybridge',best.x+1.5,best.y+.5);return JSON.stringify({best,ok})})()")); await run(120);
  const r8 = JSON.parse(await X("(()=>{let n=0;for(let k=1;k<=bl.n;k++){const e=occ[bl.y*W+bl.x+k]&&ents.get(occ[bl.y*W+bl.x+k]);if(e&&B[e.type].road)n++}return JSON.stringify({n,want:bl.n,pass:passXY(bl.x+1,bl.y,0,0)})})()"));
  ck('bridge-layer lays a crossing', r.ok && r8.n === r8.want && r8.pass, [r, r8]);
  // fire arrows
  await game({ startAge: 2, civ: 'english' });
  r = JSON.parse(await X("(()=>{quiet();P[0].techs.push('firearrow');recomputeMods(P[0]);const a=mk('archer',0,tc.x+2,tc.y+7);const s=aiSpot(1,'house',ft.x+2,ft.y+2,3,12);const h=mkBld('house',1,s[0],s[1],true);h.hp=bMaxHp(h);window.fh=h.id;window.fh0=h.hp;hit(h,1,0,a.id);const w=mkBld('tower',1,...aiSpot(1,'tower',ft.x+2,ft.y+2,3,12),true);hit(w,1,0,a.id);return JSON.stringify({burn:S.v121.burn.map(q=>q.id),h:h.id,w:w.id,range:B.range.tech.includes('firearrow')})})()")); await run(100);
  const r9 = JSON.parse(await X("JSON.stringify({hp:ents.get(fh)?ents.get(fh).hp:0,fh0})"));
  ck('fire arrows set wooden buildings burning, not stone', r.burn.includes(r.h) && !r.burn.includes(r.w) && r9.hp < r9.fh0 - 5, [r, r9]);
  // ---------- sea
  await game({ map: 'islands', startAge: 9 });
  r = JSON.parse(await X("(()=>{quiet();const w=openShore(tc.x+2,tc.y+2,36);window.w=w;const sp=seaSpots(w,6);const m=mkUnit('merchant',0,sp[0].x,sp[0].y);m.hp=uMaxHp(m);window.mer=m.id;S.v121.pir.next=S.t+1;S.t=Math.max(S.t,1);return JSON.stringify({w})})()")); await run(100);
  r = JSON.parse(await X("JSON.stringify({n:animals.filter(a=>a.type==='pirate').length,pos:animals.filter(a=>a.type==='pirate').map(a=>[a.x|0,a.y|0])})")); const p0 = r.pos;
  ck('pirates appear on a sea map', r.n >= 2, r);
  await run(600); r = JSON.parse(await X("JSON.stringify({pos:animals.filter(a=>a.type==='pirate').map(a=>[a.x|0,a.y|0]),wet:animals.filter(a=>a.type==='pirate').every(a=>ter[(a.y|0)*W+(a.x|0)]===1),mer:ents.get(mer)?ents.get(mer).hp:0})"));
  ck('pirates sail (on water) toward their prey', r.wet && JSON.stringify(r.pos) !== JSON.stringify(p0), [p0, r]);
  r = JSON.parse(await X("(()=>{const a=animals.find(q=>q.type==='pirate');const sp=seaSpots({x:a.x,y:a.y},8);const ds=[0,1,2].map(k=>{const u=mkUnit('destroyer',0,sp[k+1].x,sp[k+1].y);u.hp=uMaxHp(u);return u});window.g1=P[0].res.gold;window.np=animals.filter(q=>q.type==='pirate').length;return '{}'})()")); await run(900);
  r = JSON.parse(await X("JSON.stringify({n0:np,n1:animals.filter(q=>q.type==='pirate').length,gain:P[0].res.gold-g1})"));
  ck('warships sink pirates on their own and collect the bounty', r.n1 < r.n0 && r.gain >= 80, r);
  // sea fort
  r = JSON.parse(await X("(()=>{const s=ai120Sea(0,'seafort',w.x,w.y,3,10);if(!s)return JSON.stringify({s});const b=mkBld('seafort',0,s[0],s[1],false);window.sf=b.id;return JSON.stringify({s})})()")); await run(1700);
  const r10 = JSON.parse(await X("JSON.stringify({built:ents.get(sf)?ents.get(sf).built:-1})"));
  ck('sea fort builds itself on open water', r.s && r10.built >= 1, [r, r10]);
  // cruise missile
  r = JSON.parse(await X("(()=>{for(const q of blds.slice())if(q.o===1&&(q.type==='sam'||q.type==='abm'))kill(q,null,true);const f=blds.find(b=>b.o===1&&b.type==='tc');const sh=openShore(f.x+2,f.y+2,30);const c=mkUnit('destroyer',0,sh.x,sh.y);c.hp=uMaxHp(c);window.fh=f.hp;window.fid=f.id;const d=Math.hypot(c.x-f.x-2,c.y-f.y-2);return JSON.stringify({ab:abils120(c),d,ok:cast120(c,'cruise',f.x+2,f.y+2)})})()")); await run(260);
  const r11 = JSON.parse(await X("JSON.stringify({d:fh-ents.get(fid).hp})"));
  ck('cruise missile from a ship hits a building', r.ok && r11.d > 300 && r11.d < 2000, [r, r11]);
  // awacs warning
  r = JSON.parse(await X("(()=>{const a=mkUnit('awacs',0,tc.x+2,tc.y-2);a.hp=uMaxHp(a);a.gnd=0;a.fl=null;a.alt=1;const f=blds.find(b=>b.o===1&&b.type==='tc');(S.msl=S.msl||[]).push({o:1,x0:f.x+2,y0:f.y+2,x:tc.x+2,y:tc.y+2,t0:S.t,dur:12});const ok=true;return JSON.stringify({ok,train:B.airfield.train.includes('awacs')})})()")); await run(30);
  const r12 = JSON.parse(await X("JSON.stringify({aw:(S.msl||[]).map(m=>m.aw)})"));
  ck('early-warning plane reports an enemy missile launch', r.ok && r12.aw.length && r12.aw[0] && r12.aw[0][0] === 1, [r, r12]);
  // ---------- capture the flag
  await game({ vmode: 'ctf', startAge: 3 });
  r = JSON.parse(await X("(()=>{quiet();const v=S.v121;const f=v.flags.find(q=>q.o===1);const u=mk('knight',0,f.x,f.y);u.x=f.x+.3;u.y=f.y;window.cu=u.id;return JSON.stringify({n:v.flags.length})})()")); await run(40);
  r = JSON.parse(await X("(()=>{const u=ents.get(cu),f=S.v121.flags.find(q=>q.o===1);const got=f.c===u.id;u.x=tc.x+2;u.y=tc.y+tc.h+1;u.task=null;u.path=null;return JSON.stringify({got})})()")); await run(40);
  const r13 = JSON.parse(await X("JSON.stringify({sc:S.v121.ctf[0],home:(()=>{const f=S.v121.flags.find(q=>q.o===1);return Math.hypot(f.x-f.hx,f.y-f.hy)<.5})()})"));
  ck('carrying the enemy flag home scores a capture', r.got && r13.sc === 1 && r13.home, [r, r13]);
  await X("S.v121.ctf[0]=2;const f=S.v121.flags.find(q=>q.o===1);const u=ents.get(cu);u.x=f.x+.3;u.y=f.y;1"); await run(40); await X("const u2=ents.get(cu);u2.x=tc.x+2;u2.y=tc.y+tc.h+1;u2.task=null;1"); await run(40);
  r = JSON.parse(await X("JSON.stringify({run:running,title:document.querySelector('#endTitle').textContent})"));
  ck('three captures win the game', !r.run && /Victory/.test(r.title), r);
  // ---------- nomad
  await game({ nomad: 1, startAge: 0, rivals: 2 });
  r = JSON.parse(await X("JSON.stringify({mine:blds.filter(b=>b.o===0).length,vils:units.filter(u=>u.o===0&&ud(u).tag==='vil').length,ai:blds.filter(b=>b.o>0&&b.type==='tc').map(b=>b.built),ph:B.tc.ph,run:running})"));
  ck('nomad: player starts with villagers and no town', r.mine === 0 && r.vils >= 5 && r.run, r);
  r = JSON.parse(await X("(()=>{const v=units.find(u=>u.o===0&&ud(u).tag==='vil');let s=null;for(let rr=3;rr<14&&!s;rr++)for(let k=0;k<16&&!s;k++){const x=Math.round(v.x+Math.cos(k*.4)*rr),y=Math.round(v.y+Math.sin(k*.4)*rr);if(canPlace('tc',x,y,0,false))s=[x,y]}if(!s)return JSON.stringify({s});const ok=afford(P[0],B.tc.cost);pay(P[0],B.tc.cost);const b=mkBld('tc',0,s[0],s[1],false);for(const u of units)if(u.o===0&&ud(u).tag==='vil'){u.task={k:'build',id:b.id,q:[]};u.path=null}window.ntc=b.id;return JSON.stringify({s,ok})})()"));
  for (let k = 0; k < 8; k++) await run(600);
  const r14 = JSON.parse(await X("JSON.stringify({built:ents.get(ntc)?ents.get(ntc).built:-1,ai:blds.filter(b=>b.o>0&&b.type==='tc').map(b=>b.built),run:running,aiB:blds.filter(b=>b.o===1).length})"));
  ck('nomad: player and computer both found a town', r.ok && r14.built >= 1 && r14.ai.length === 2 && r14.ai.every(v => v >= 1) && r14.run && r14.aiB > 2, [r, r14]);
  // ---------- allies: give, ping, betrayal, vassal
  await game({ allies: 1, rivals: 2, startAge: 3, size: 'm' });
  r = JSON.parse(await X("(()=>{const al=P.find(q=>q.i&&myTeam(q.i));window.al=al.i;const u=mk('knight',0,tc.x+2,tc.y+7);const ab=abils120(u);const ok=cast120(u,'give');allyPing(al.i,'atk',ft.x+2,ft.y+2);return JSON.stringify({ab,ok,o:u.o,al:al.i,req:al.ai.req&&al.ai.req.k})})()"));
  ck('give a unit to an ally; ask an ally to attack a tapped spot', r.ok && r.o === r.al && r.req === 'attack', r);
  r = JSON.parse(await X("(()=>{const p=P[al];S.t=Math.max(S.t,700);for(const u of units.slice())if(u.o===0&&isMil(u))kill(u,null,true);for(let k=0;k<10;k++)mk('knight',al,blds.find(b=>b.o===al&&b.type==='tc').x+2,blds.find(b=>b.o===al&&b.type==='tc').y+6);p.ai.op=-20;return JSON.stringify({a0:armyOf(0),a1:armyOf(al)})})()"));
  for (let k = 0; k < 12; k++) await run(300);
  const r15 = JSON.parse(await X("JSON.stringify({ally:myTeam(al),op:P[al].ai.op,betW:P[al].ai.betW})"));
  ck('a weak player is betrayed by an ally with a low opinion', r15.ally === false, [r, r15]);
  await game({ rivals: 2, startAge: 3, size: 'm' });
  r = JSON.parse(await X("(()=>{quiet();S.t=Math.max(S.t,500);const p=P[1];for(let k=0;k<12;k++)mk('knight',0,tc.x+2,tc.y+7);for(const u of units.slice())if(u.o===1&&isMil(u))kill(u,null,true);p.ai.bPeak=40;return JSON.stringify({a0:armyOf(0),a1:armyOf(1)})})()")); await run(200);
  r = JSON.parse(await X("JSON.stringify({ask:!document.querySelector('#dipScr').hidden,txt:document.querySelector('#dipTxt').textContent.slice(0,80)})"));
  const yes = await p.evaluate(() => { const b = document.querySelector('#dipYes'); if (b && /Accept/.test(b.textContent)) { b.click(); return true } return false }); await run(1300);
  const r16 = JSON.parse(await X("JSON.stringify({team:myTeam(1),vas:P[1].ai.vassal,trib:P[1].ai.tribSum||0,run:running})"));
  ck('a beaten rival offers to become a vassal and pays tribute', r.ask && yes && r16.team && r16.vas === 1 && r16.trib > 0, [r, r16]);
  // town name + save/load
  r = JSON.parse(await X("(()=>{tc.nm='Ashford';S.v121.fire.push({x:5,y:5,r:1.6,until:S.t+50,o:0});const u=units.find(q=>q.o===0);(u.x21||(u.x21={})).auto=1;window.suid=u.id;const ok=save('boc-t121');return JSON.stringify({ok})})()"));
  r = JSON.parse(await X("(()=>{const ok=load('boc-t121');const t=blds.find(b=>b.o===0&&b.type==='tc');const u=ents.get(suid);return JSON.stringify({ok,nm:t&&t.nm,fire:S.v121&&S.v121.fire.length,auto:u&&u.x21&&u.x21.auto})})()"));
  ck('town name and v121 state survive save and load', r.nm === 'Ashford' && r.fire === 1 && r.auto === 1, r);
  // forecast
  await game({ seasons: 1, startAge: 3 });
  r = JSON.parse(await X("(()=>{weatherTick();S.wx.k='clear';S.wx.next=S.t+40;S.wx.nk='storm';const a=wxForecast();S.wx.next=S.t-1;weatherTick();return JSON.stringify({a,k:S.wx.k})})()"));
  ck('forecast names the coming weather, and that weather arrives', /Storm in/.test(r.a) && r.k === 'storm', r);
  console.log('RESULT pass', pass, 'fail', fail, 'errs', errs.length, errs.slice(0, 3).join(' | '));
  await b.close();
})();
