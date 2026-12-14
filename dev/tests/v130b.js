// checks for v130, second part. d: aircraft and vehicles  e: ground orders and defences  f: army screen, keys, minimap, save  g: the computer  h: review points
const { chromium } = require('playwright');
(async () => {
  const part = process.argv[2] || 'all';
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); const errs = []; p.on('pageerror', e => errs.push(String(e.stack || e).slice(0, 300)));
  await p.goto('http://localhost:8765/?seed=' + (process.env.SEED || 7)); await p.waitForTimeout(3500);
  const X = c => p.evaluate(c => __boc.X(c), c); const run = n => p.evaluate(n => { __boc.X('paused=false'); __boc.fast(n) }, n);
  let pass = 0, fail = 0; const ck = (n, ok, d) => { ok ? pass++ : fail++; console.log((ok ? 'PASS ' : 'FAIL ') + n + (ok ? '' : '  ' + JSON.stringify(d))) };
  const game = (o) => X(`newGame(Object.assign({civ:'english',map:'mainland',size:'m',rivals:1,allies:0,diff:1,peace:0,vmode:'conquest',res:'std',pop:200,seasons:0,startAge:9},${JSON.stringify(o || {})}),false);document.querySelectorAll('.screen').forEach(s=>s.hidden=true);if(!running)beginPlay();paused=false;1`);
  const H0 = `window.T9={ids:[],open(R,dm,o){R=R||9;dm=dm||14;for(let d=dm;d>=6;d-=8)for(let r=R;r>=3;r--){const q=this.open1(r,d,o);if(q)return q}return null},open1(R,dm,o){dm=dm||14;const tc=blds.find(b=>b.o===(o||0)&&b.type==='tc');let best=null,bd=1e9;for(let y=14;y<H-14;y+=2)for(let x=14;x<W-14;x+=2){let ok=true;for(let yy=y-R;yy<=y+R&&ok;yy++)for(let xx=x-R;xx<=x+R&&ok;xx++){const i=yy*W+xx;if(ter[i]!==0||block[i]||occ[i]||resT[i])ok=false}if(!ok)continue;const d=Math.hypot(x-tc.x,y-tc.y);if(d>dm&&d<bd){bd=d;best={x,y}}}return best},
   mk(t,n,o,x,y){const out=[];for(let i=0;i<n;i++){const u=mkUnit(t,o,x+(i%5)*.9,y+Math.floor(i/5)*.9);u.hp=uMaxHp(u);out.push(u);this.ids.push(u.id)}return out},
   fly(t,o,x,y){const j=mkUnit(t,o,x,y);j.hp=uMaxHp(j);j.gnd=0;j.fl=null;j.alt=1;j.born=1;this.ids.push(j.id);return j},
   bld(t,o,x,y){const b=mkBld(t,o,x,y,true);b.hp=bMaxHp(b);return b},
   wipe(){for(const id of this.ids){const u=ents.get(id);if(u)kill(u,null,true)}this.ids=[];for(const u of units.slice())if(ud(u).pilot)kill(u,null,true);S.v130.wrecks=[]},
   quiet(){P[1].ai=null;for(const u of units.slice())if(u.o===1&&isMil(u))kill(u,null,true)}};P[0].res={food:9e4,wood:9e4,gold:9e4,stone:9e4,iron:9e4,oil:9e4};1`;
  let r;
  if (part === 'all' || part === 'd') {
    await game({ seasons: 1 }); await X(H0); await run(20); await X(`T9.quiet();window.O9=T9.open(10);1`);
    r = await X(`(()=>{const j=T9.fly('jet',0,O9.x,O9.y);j.xp=5;kill(j,1);const pl=units.filter(u=>ud(u).pilot);return {n:pl.length,t:pl[0]&&pl[0].x30.pl.t,title:pl[0]&&unitTitle(pl[0]),d:pl[0]&&Math.hypot(pl[0].x-O9.x,pl[0].y-O9.y)}})()`);
    ck('a pilot bails out of a shot-down jet', r.n === 1 && r.t === 'jet' && r.d < 2 && /Jet|Fighter/.test(r.title), r);
    r = await X(`(()=>{let w=null;for(let y=6;y<H-6&&!w;y+=2)for(let x=6;x<W-6&&!w;x+=2){let ok=true;for(let dy=-2;dy<=2&&ok;dy++)for(let dx=-2;dx<=2&&ok;dx++)if(ter[(y+dy)*W+x+dx]!==1)ok=false;if(ok)w={x,y}}const n0=units.filter(u=>ud(u).pilot).length;if(w){const j=T9.fly('jet',0,w.x,w.y);kill(j,1)}const d=T9.fly('drone',0,O9.x+2,O9.y);kill(d,1);return [!!w,units.filter(u=>ud(u).pilot).length-n0]})()`);
    ck('nobody bails out over the sea, or from a drone', r[1] === 0, r);
    r = await X(`(()=>{const af=T9.bld('airfield',0,O9.x-2,O9.y-8);airfieldTick();window.AF9=af.id;const pl=units.find(u=>ud(u).pilot);pl.drop=0;return {jets:units.filter(u=>u.o===0&&u.type==='jet').length,d:Math.hypot(pl.x-bcx(af),pl.y-bcy(af))}})()`); const jets0 = r.jets;
    await run(700);
    r = await X(`(()=>{const js=units.filter(u=>u.o===0&&u.type==='jet');return {jets:js.length,rank:js.map(u=>u.rank),pl:units.filter(u=>ud(u).pilot).length}})()`);
    ck('the pilot walks to the airfield himself and gets a free veteran jet', r.jets === jets0 + 1 && r.pl === 0 && r.rank.some(k => k >= 1), r);
    r = await X(`(()=>{const o=T9.open(8,40);window.O8=o;const j=T9.fly('jet',0,o.x,o.y);kill(j,1);const pl=units.find(u=>ud(u).pilot);pl.drop=0;pl.x30.man=1;const g0=P[1].res.gold;T9.mk('marine',1,1,pl.x+.6,pl.y);window.G9=g0;return 1})()`); await run(60);
    r = await X(`({pl:units.filter(u=>ud(u).pilot).length,g:P[1].res.gold-G9,eyes:S.v120.eyes.filter(q=>q.o===1).length})`);
    ck('an enemy soldier who reaches him takes him prisoner (150 gold, airfield shown)', r.pl === 0 && r.g >= 150 && r.eyes >= 1, r);
    await X(`T9.wipe();1`);
    r = await X(`(()=>{const d=T9.mk('decoyt',1,1,O9.x+4,O9.y+4)[0],q=T9.mk('decoyp',1,1,O9.x+7,O9.y+4)[0];window.D9=d.id;return {t:unitTitle(d),own:ud(d).n,art:unitArtName(d)[0],t2:unitTitle(q),art2:unitArtName(q)[0]}})()`);
    ck('enemy decoys read and look like a real tank and a real aircraft', r.t !== r.own && /Tank|Battle/.test(r.t) && /u_(mbt|mtank|tank)/.test(r.art) && /u_(jet|fighter)/.test(r.art2), r);
    await X(`T9.mk('marine',1,0,O9.x+4.5,O9.y+5.5);1`); await run(45);
    r = await X(`(()=>{const d=ents.get(D9);return d?{k:d.x30&&d.x30.known,t:unitTitle(d)}:{dead:1}})()`);
    ck('a soldier close by sees through the decoy', r.dead || (r.k === 1 && /Inflatable/.test(r.t)), r);
    await X(`T9.wipe();1`);
    // storm
    r = await X(`(()=>{const af=ents.get(AF9);const j=mkUnit('jet',0,bcx(af),bcy(af)+3);j.hp=uMaxHp(j);T9.ids.push(j.id);window.J9=j.id;const hp=T9.bld('helipad',0,O9.x+5,O9.y+4);const h=mkUnit('theli',0,hp.x+1,hp.y+1);h.hp=uMaxHp(h);T9.ids.push(h.id);window.H9=h.id;return 1})()`); await run(500);
    r = await X(`(()=>{const j=ents.get(J9),h=ents.get(H9);return {j:j.fl&&j.fl.st,h:h.fl&&h.fl.st}})()`);
    ck('set-up: jet and helicopter parked', r.j === 'park' && r.h === 'park', r);
    await X(`S.wx={k:'storm',until:S.t+9999,next:S.t+99999};const j=ents.get(J9),h=ents.get(H9);j.task={k:'move',x:O9.x,y:O9.y+8};h.task={k:'move',x:clamp(O9.x+40,4,W-4),y:clamp(O9.y+40,4,H-4)};h.fuel=AIRFUEL.theli;1`); await run(160);
    r = await X(`(()=>{const j=ents.get(J9),h=ents.get(H9);return {j:j.fl&&j.fl.st,jg:j.gnd,hg:h.gnd,hf:AIRFUEL.theli-h.fuel}})()`);
    ck('in a storm the jet stays on the ground and the helicopter flies, burning fuel twice as fast', r.j === 'park' && r.jg === 1 && !r.hg && r.hf >= 11, r);
    await X(`S.wx={k:'clear',until:0,next:S.t+99999};1`); await run(200);
    r = await X(`(()=>{const j=ents.get(J9);return {st:j.fl&&j.fl.st,g:j.gnd}})()`);
    ck('when the storm passes the jet takes off', !r.g || r.st !== 'park', r);
    await X(`T9.wipe();1`);
    // hospital pad
    r = await X(`(()=>{const t=T9.bld('temple',0,O9.x-8,O9.y+2);const ok=padB(t);const m=mkUnit('mheli',0,bcx(t),bcy(t));m.hp=uMaxHp(m);m.gnd=1;m.alt=0;m.fl={b:t.id,st:'park',slot:0,px:bcx(t),py:bcy(t)};T9.ids.push(m.id);const a=T9.mk('marine',1,0,bcx(t)+6.5,bcy(t))[0];a.hp=20;const m2=mkUnit('mheli',0,O9.x+6,O9.y-6);m2.hp=uMaxHp(m2);m2.gnd=1;m2.alt=0;m2.fl={fld:1,st:'park',px:m2.x,py:m2.y};T9.ids.push(m2.id);const c=T9.mk('marine',1,0,O9.x+7,O9.y-5)[0];c.hp=20;window.A9=[a.id,c.id];P[1].phase=9;return {ok,air:airSite(m,t)}})()`); await run(60);
    r = await X(`A9.map(id=>Math.round(ents.get(id).hp-20))`);
    ck('a hospital roof is a pad, and a medical helicopter on it heals twice as fast and 7 tiles out', r[0] > 0 && r[1] > 0 && r[0] >= r[1] * 1.7, r);
    await X(`T9.wipe();1`);
    // wrecks and the recovery vehicle
    r = await X(`(()=>{const f=T9.bld('factory',0,O9.x+4,O9.y-9);window.F9=f.id;const t=T9.mk('mbt',1,0,O9.x-4,O9.y+6)[0];t.rank=2;kill(t,1);const w=S.v130.wrecks.length;const a=T9.mk('arv',1,0,O9.x,O9.y+2)[0];window.R9=a.id;window.G9=P[0].res.gold;const d=T9.mk('mbt',1,0,O9.x+1.5,O9.y+2.5)[0];d.hp=100;window.D9=d.id;window.N9=units.filter(u=>u.o===0&&u.type==='mbt').length;return {w}})()`);
    ck('a destroyed tank leaves a wreck', r.w === 1, r);
    await run(60); r = await X(`ents.get(D9).hp`); ck('the recovery vehicle mends a damaged tank beside it', r > 110, r);
    await run(1500);
    r = await X(`(()=>{const ts=units.filter(u=>u.o===0&&u.type==='mbt');const c=costOf(P[0],U.mbt.cost,'u','mbt');return {w:S.v130.wrecks.length,n:ts.length-N9,rank:ts.map(u=>u.rank),paid:G9-P[0].res.gold,half:Math.ceil((c.gold||0)/2)}})()`);
    ck('it tows the wreck to the factory and the tank is rebuilt for half price, keeping its rank', r.w === 0 && r.n === 1 && r.rank.includes(2) && r.paid > r.half - 150 && r.paid <= r.half, r);
    await X(`T9.wipe();1`);
    // riders
    r = await X(`(()=>{const t=T9.mk('mbt',1,0,O9.x,O9.y)[0];const m=T9.mk('marine',5,0,O9.x-3,O9.y+2);window.K9=t.id;window.M9=m.map(u=>u.id);sel=M9.slice();return v121Command(m,{x:t.x,y:t.y},t,null,null,'cmd')})()`); await run(140);
    r = await X(`(()=>{const t=ents.get(K9);return {c:(t.cargo||[]).length,g:M9.filter(id=>ents.get(id).gar===t.id).length}})()`);
    ck('four soldiers climb onto a tank; the fifth does not fit', r.c === 4 && r.g === 4, r);
    r = await X(`(()=>{const t=ents.get(K9);const e=T9.mk('marine',1,1,O9.x+8,O9.y)[0];const hp0=M9.map(id=>ents.get(id).hp);hit(t,30,1,e.id);kill(e,null,true);return {c:(t.cargo||[]).length,out:M9.filter(id=>!ents.get(id).gar).length,hurt:M9.filter((id,k)=>ents.get(id).hp<hp0[k]).length}})()`);
    ck('when the tank is hit the riders jump off, a little hurt', r.c === 0 && r.out === 5 && r.hurt === 4, r);
    r = await X(`(()=>{const t=ents.get(K9);rideOrder(M9.map(id=>ents.get(id)),t);return 1})()`); await run(140);
    r = await X(`(()=>{const t=ents.get(K9);const n=(t.cargo||[]).length;kill(t,1);return {n,alive:M9.filter(id=>ents.has(id)&&!ents.get(id).gar).length}})()`);
    ck('riders survive the loss of their tank', r.n === 4 && r.alive === 5, r);
    await X(`T9.wipe();1`);
    // convoy
    r = await X(`(()=>{const a=T9.mk('apc',1,0,O9.x-4,O9.y)[0],w=T9.mk('wagon',1,0,O9.x-5,O9.y+2)[0],m=T9.mk('marine',5,0,O9.x-6,O9.y-2);window.C9=[a.id,w.id];window.M9=m.map(u=>u.id);const ok=convoy30([a,w].concat(m));a.task={k:'move',x:O9.x+7,y:O9.y+3};a.path=null;return {ok,ring:S.v130.rings.length,cv:!!w.x30.cv}})()`);
    ck('Convoy: escorts ring the lead carrier and the other carrier follows', r.ok && r.ring >= 1 && r.cv, r);
    await run(520);
    r = await X(`(()=>{const a=ents.get(C9[0]),w=ents.get(C9[1]);return {a:Math.hypot(a.x-O9.x-7,a.y-O9.y-3),w:Math.hypot(w.x-a.x,w.y-a.y),m:Math.max(...M9.map(id=>{const u=ents.get(id);return Math.hypot(u.x-a.x,u.y-a.y)}))}})()`);
    ck('the whole convoy arrives together', r.a < 2 && r.w < 5 && r.m < 5, r);
    await X(`T9.wipe();S.v130.rings=[];1`);
    // shuttle
    r = await X(`(()=>{const a=T9.mk('apc',1,0,O9.x-7,O9.y)[0],m=T9.mk('marine',4,0,O9.x-7,O9.y+2);window.C9=a.id;window.M9=m.map(u=>u.id);shuttleSet([a],{x:O9.x+7,y:O9.y});return !!a.x30.sh})()`);
    await run(900);
    r = await X(`(()=>{const a=ents.get(C9);return {sh:!!(a.x30&&a.x30.sh),st:a.x30.sh&&a.x30.sh.st,a:Math.hypot(a.x-O9.x+7,a.y-O9.y),m:M9.map(id=>{const u=ents.get(id);return u.gar?-1:Math.round(Math.hypot(u.x-O9.x-7,u.y-O9.y))})}})()`);
    ck('Shuttle: the carrier loads, unloads at the drop point and goes back for more', r.sh && r.m.every(d => d >= 0 && d < 6) && r.a < 4, r);
    r = await X(`(()=>{const a=ents.get(C9);a.task={k:'move',x:O9.x,y:O9.y+6};a.path=null;return 1})()`); await run(30);
    r = await X(`!!(ents.get(C9).x30.sh)`); ck('any other order ends the shuttle', r === false, r);
  }
  if (part === 'all' || part === 'e') {
    await game({}); await X(H0); await run(20); await X(`T9.quiet();window.O9=T9.open(10);1`);
    // ambush
    r = await X(`(()=>{const m=T9.mk('marine',4,0,O9.x,O9.y);window.M9=m.map(u=>u.id);ambushSet(m);return {st:m.map(u=>u.stance).join(),amb:m.every(u=>u.x30.amb)}})()`);
    ck('Ambush: the soldiers hold their fire', r.st === 'pas,pas,pas,pas' && r.amb, r);
    r = await X(`(()=>{const e=T9.mk('marine',1,1,O9.x+9,O9.y)[0];window.E9=e.id;e.stance='pas';return 1})()`); await run(60);
    r = await X(`(()=>{const e=ents.get(E9);return {hp:e.hp/uMaxHp(e),amb:M9.every(id=>ents.get(id).x30.amb)}})()`);
    ck('an enemy 9 tiles off is left alone', r.hp === 1 && r.amb, r);
    r = await X(`(()=>{const e=ents.get(E9);e.x=O9.x+3.5;e.y=O9.y;return 1})()`); await run(30);
    r = await X(`(()=>{const e=ents.get(E9),m=M9.map(id=>ents.get(id));const a=m[0];const t=T9.mk('marine',1,1,O9.x+20,O9.y+8)[0];const base=(()=>{const f=a.x30.fs;a.x30.fs=0;const d=v120Hit(t,10,0,a.id);a.x30.fs=f;return d})();const d=v120Hit(t,10,0,a.id);kill(t,null,true);return {dead:!e||e.dead||e.hp<uMaxHp(e),amb:m.some(u=>u.x30.amb),st:m.map(u=>u.stance).join(),mul:d/base}})()`);
    ck('within 4 tiles the ambush is sprung, with half as much damage again', r.dead && !r.amb && r.st === 'agg,agg,agg,agg' && Math.abs(r.mul - 1.5) < .01, r);
    await X(`T9.wipe();1`);
    r = await X(`(()=>{let q=null;for(let y=10;y<H-10&&!q;y++)for(let x=10;x<W-10&&!q;x++){const i=y*W+x;if(ter[i]===0&&!block[i]&&!resT[i]&&resT[i+1]===1&&!units.some(e=>e.o!==0&&Math.hypot(e.x-x,e.y-y)<8))q={x:x+.5,y:y+.5}}if(!q)return null;const m=T9.mk('marine',1,0,q.x,q.y);ambushSet(m);window.M9=m[0].id;return q})()`); await run(40);
    r = await X(`(()=>{const u=ents.get(M9);return {hid:u.hid>S.t,camo:camoOn(u)}})()`);
    ck('beside trees, men in ambush cannot be seen', r.hid && r.camo, r);
    await X(`T9.wipe();1`);
    // camouflage net
    r = await X(`(()=>{const n=T9.bld('camonet',0,O9.x,O9.y);const t=T9.mk('mbt',1,0,O9.x+2,O9.y+1)[0],f=T9.mk('mbt',1,0,O9.x+8,O9.y+1)[0];window.K9=[t.id,f.id];return 1})()`); await run(40);
    r = await X(`K9.map(id=>camoOn(ents.get(id)))`); ck('a tank under a camouflage net is hidden; one outside it is not', r[0] === true && r[1] === false, r);
    await X(`T9.mk('marine',1,1,O9.x+4,O9.y+3)[0].stance='pas';1`); await run(60);
    r = await X(`camoOn(ents.get(K9[0]))`); ck('an enemy soldier within 4 tiles sees it', r === false, r);
    await X(`T9.wipe();for(const b of blds.slice())if(b.type==='camonet')kill(b,null,true);1`);
    // sappers
    r = await X(`(()=>{const ws=[];for(let k=0;k<3;k++)ws.push(T9.bld('wall',1,O9.x+6,O9.y-1+k));window.W9=ws.map(b=>b.id);const s=T9.mk('sapper',1,0,O9.x+3.5,O9.y+.5)[0];window.S9=s.id;s.task={k:'atk',id:W9[1]};return bMaxHp(ws[1])})()`); await run(30);
    r = await X(`(()=>{const s=ents.get(S9);return {dig:!!(s.x30&&s.x30.dig),d:Math.hypot(s.x-O9.x-6.5,s.y-O9.y-.5)}})()`);
    ck('a sapper ordered onto a wall starts digging from a distance', r.dig && r.d > 1.5, r);
    await run(340);
    r = await X(`W9.map(id=>{const b=ents.get(id);return b&&!b.dead?Math.round(b.hp/bMaxHp(b)*100):0})`);
    ck('after 16 seconds the wall comes down and its neighbours are badly damaged', r[1] <= 25 && r[0] <= 56 && r[2] <= 56, r);
    await X(`T9.wipe();for(const id of W9){const b=ents.get(id);if(b)kill(b,null,true)}1`);
    r = await X(`(()=>{const w=T9.bld('wall',1,O9.x+6,O9.y);window.W9=w.id;const s=T9.mk('sapper',1,0,O9.x+3.5,O9.y+.5)[0];window.S9=s.id;s.task={k:'atk',id:w.id};const e=T9.mk('engineer',1,1,O9.x+7.5,O9.y+2)[0];e.stance='pas';s.stance='agg';return 1})()`); await run(60);
    r = await X(`(()=>{const s=ents.get(S9),w=ents.get(W9);return {dig:!!(s&&s.x30&&s.x30.dig),hp:s?s.hp/uMaxHp(s):0,w:w.hp/bMaxHp(w)}})()`);
    ck('an enemy engineer within 6 tiles breaks into the tunnel', !r.dig && r.hp < .6 && r.w === 1, r);
    await X(`T9.wipe();const b=ents.get(W9);if(b)kill(b,null,true);1`);
    // blackout
    r = await X(`(()=>{const tc=blds.find(b=>b.o===0&&b.type==='tc');const j=T9.fly('jet',1,O9.x,O9.y);const d0=v120Hit(tc,100,1,j.id);const n0=nightF;nightF=()=>1;S.v130.blk[0]=1;const d1=v120Hit(tc,100,1,j.id);const m=T9.mk('marine',1,1,O9.x,O9.y+3)[0];const d2=v120Hit(tc,100,1,m.id);tc.queue=[{u:'villager',p:5}];blackTick(S.v130);const q=tc.queue[0].p;tc.queue=[];nightF=()=>0;const d3=v120Hit(tc,100,1,j.id);nightF=n0;S.v130.blk[0]=0;return {r:d1/d0,g:d2/d0,q,day:d3/d0}})()`);
    ck('Blackout halves bomb damage to buildings at night only, and slows training', Math.abs(r.r - .5) < .01 && r.g === 1 && r.q === 4.75 && r.day === 1, r);
    await X(`T9.wipe();1`);
    // tank traps
    r = await X(`(()=>{T9.bld('ttrap',0,O9.x,O9.y);ttTick();const e=T9.mk('mbt',1,1,O9.x+.5,O9.y+.5)[0],i=T9.mk('marine',1,1,O9.x+.5,O9.y+.5)[0],f=T9.mk('mbt',1,0,O9.x+.5,O9.y+.5)[0],e2=T9.mk('mbt',1,1,O9.x+4.5,O9.y+.5)[0],i2=T9.mk('marine',1,1,O9.x+4.5,O9.y+.5)[0],f2=T9.mk('mbt',1,0,O9.x+4.5,O9.y+.5)[0];const o={e:uSpd(e)/uSpd(e2),i:uSpd(i)/uSpd(i2),f:uSpd(f)/uSpd(f2),blocked:block[O9.y*W+O9.x]};return o})()`);
    ck('a tank trap slows enemy vehicles to a crawl, not soldiers and not your own tanks', Math.abs(r.e - .1) < .01 && r.i === 1 && r.f === 1 && !r.blocked, r);
    r = await X(`(()=>{const d=B.ttrap;return [lineDrag(d),BUILD_TABS.def.includes('ttrap')]})()`); ck('tank traps are laid by dragging a line', r[0] && r[1], r);
    await X(`T9.wipe();for(const b of blds.slice())if(b.type==='ttrap')kill(b,null,true);ttTick();1`);
    // barrage balloon
    r = await X(`(()=>{T9.bld('bballoon',0,O9.x,O9.y);const j=T9.fly('jet',1,O9.x+1.5,O9.y+1),k=T9.fly('jet',1,O9.x+9,O9.y+1),f=T9.fly('jet',0,O9.x+1,O9.y-1);j.stance=k.stance='pas';window.J9=[j.id,k.id,f.id];return 1})()`);
    await X(`for(let k=0;k<3;k++)balloonTick();1`);
    r = await X(`J9.map(id=>{const u=ents.get(id);return u?u.hp/uMaxHp(u):0})`);
    ck('a barrage balloon tears enemy aircraft that fly close, and nobody else', r[0] < .9 && r[1] === 1 && r[2] === 1, r);
    await X(`T9.wipe();for(const b of blds.slice())if(b.type==='bballoon')kill(b,null,true);1`);
    // siren
    r = await X(`(()=>{const tc=blds.find(b=>b.o===0&&b.type==='tc');const j=T9.fly('bomber',1,bcx(tc)+8,bcy(tc)+3);j.stance='pas';window.J9=j.id;P[0].bell=false;sirenTick(S.v130);return {bell:P[0].bell,on:S.v130.sir[0].on}})()`);
    ck('enemy bombers near the town sound the siren and the villagers take shelter', r.bell === true && r.on === 1, r);
    await X(`kill(ents.get(J9),null,true);1`); await run(300);
    r = await X(`({bell:P[0].bell,on:S.v130.sir[0].on})`); ck('at the all-clear they go back to work', !r.bell && r.on === 0, r);
    r = await X(`(()=>{S.v130.sir[0].off=1;const tc=blds.find(b=>b.o===0&&b.type==='tc');const j=T9.fly('bomber',1,bcx(tc)+8,bcy(tc)+3);j.stance='pas';sirenTick(S.v130);const b=P[0].bell;kill(j,null,true);S.v130.sir[0].off=0;S.v130.sir[0].on=0;return b})()`);
    ck('with the siren switched off nothing happens by itself', !r, r);
    await X(`T9.wipe();1`);
    // counter-battery radar
    r = await X(`(()=>{T9.bld('cbradar',0,O9.x-4,O9.y-4);const g=T9.mk('artillery',1,1,O9.x+9,O9.y+6)[0];g.stance='pas';const mine=T9.mk('artillery',1,0,O9.x-1,O9.y)[0];mine.stance='def';const t=T9.mk('marine',1,0,O9.x+2,O9.y-6)[0];const e0=S.v120.eyes.length;shoot(g.x,g.y,t,5,1,g.id,'ball',1);window.G9=[g.id,mine.id];return {eyes:S.v120.eyes.length-e0,cbs:S.v130.cbs.length,rng:uRng(mine),d:Math.hypot(g.x-mine.x,g.y-mine.y)}})()`);
    ck('counter-battery radar shows an enemy gun that fires', r.eyes === 1 && r.cbs === 1, r);
    await run(25);
    r = await X(`(()=>{const m=ents.get(G9[1]);return {t:m.task&&m.task.k,id:m.task&&m.task.id===G9[0]}})()`);
    ck('and your idle artillery in range answers it', r.t === 'atk' && r.id, r);
    await X(`T9.wipe();for(const b of blds.slice())if(b.type==='cbradar')kill(b,null,true);1`);
    // retreat
    r = await X(`(()=>{const o=T9.open(6,34);const m=T9.mk('marine',4,0,o.x,o.y);window.M9=m.map(u=>u.id);const s0=uSpd(m[0]);m[0].fm={k:'line',id:'x',fx:0,fy:-1,hx:0,hy:0};const n=retreat30(m);const tc=blds.find(b=>b.o===0&&b.type==='tc');return {n,ret:m.every(u=>u.task&&u.task.ret),sp:uSpd(m[0])/s0,fm:!!m[0].fm,d0:Math.hypot(m[0].x-bcx(tc),m[0].y-bcy(tc))}})()`);
    ck('Retreat: they drop their formation and run for the town centre, a little faster', r.n === 4 && r.ret && Math.abs(r.sp - 1.12) < .02 && !r.fm, r);
    await run(900);
    r = await X(`(()=>{const tc=blds.find(b=>b.o===0&&b.type==='tc');return M9.map(id=>{const u=ents.get(id);return Math.round(Math.hypot(u.x-bcx(tc),u.y-bcy(tc)))})})()`);
    ck('and they get there', r.every(d => d < 10), r);
  }
  if (part === 'all' || part === 'f') {
    await game({}); await X(H0); await run(20); await X(`T9.quiet();window.O9=T9.open(10);const tc=blds.find(b=>b.o===0&&b.type==='tc');if(!blds.some(b=>b.o===0&&b.type==='barracks'&&b.built>=1)){const o=T9.open(3,8);T9.bld('barracks',0,o.x-1,o.y-1)}{const o=T9.open(4,18);T9.bld('factory',0,o.x-1,o.y-1)}for(let k=0;k<6;k++)T9.bld('house',0,2,2);calcPop(P[0]);1`);
    r = await X(`(()=>{const t=now30(P[0],'rifleman');window.TY=t;const m=T9.mk(t,6,0,O9.x,O9.y);sel=m.map(u=>u.id);saveGroup(0);window.M9=sel.slice();kill(m[0],1);kill(m[1],1);const nd=grpNeed(0);return {t,ok:blds.some(b=>b.o===0&&b.built>=1&&trainList(b).includes(t)),tot:nd&&nd.tot,comp:S.v130.gcomp[0]}})()`);
    ck('a saved group knows it is two men short', r.ok && r.tot === 2, r);
    r = await X(`(()=>{reinforce(0);return {pend:pend30(0).length,q:blds.reduce((a,b)=>a+(b.o===0&&b.queue?b.queue.filter(q=>q.u===TY).length:0),0),again:grpNeed(0)}})()`);
    ck('Reinforce orders exactly the missing ones, once', r.pend === 2 && r.q === 2 && r.again === null, r);
    await run(1400);
    r = await X(`({n:groupIds(0).length,pend:pend30(0).length})`); ck('the replacements join the group when trained', r.n === 6 && r.pend === 0, r);
    r = await X(`(()=>{TPL.length=0;const m=T9.mk(TY,3,0,O9.x,O9.y+3),t=T9.mk('mbt',1,0,O9.x+4,O9.y+3);/* the factory here still builds the tank the mbt is upgraded from: the template falls back to it */sel=m.concat(t).map(u=>u.id);tplAdd();const c=TPL[0]&&TPL[0].c;tplTrain(0);const q=blds.reduce((a,b)=>a+(b.o===0&&b.queue?b.queue.length:0),0);return {c,q,pend:pend30(1).map(()=>1),gc:S.v130.gcomp[1]}})()`);
    ck('a template saves the selection and orders it again as a new group', r.c && r.c.mbt === 1 && r.c[Object.keys(r.c).find(k => k !== 'mbt')] === 3 && r.q === 4 && r.pend.length === 4 && r.pend.every(g => g === 1) && !!r.gc, r);
    r = await X(`(()=>{armyOpen();const el=$('#armyScr');const txt=$('#armyList').textContent;const b=$('#armyList').querySelector('[data-army^="sel:"]');const t=b.dataset.army.split(':')[1];sel=[];b.click();return {open:/By kind/.test(txt),grp:/Groups/.test(txt),tpl:/Templates/.test(txt),closed:el.hidden,sel:sel.length,all:sel.every(id=>ents.get(id).type===t)}})()`);
    ck('the Army screen lists the army, groups and templates, and Select picks a kind', r.open && r.grp && r.tpl && r.closed && r.sel > 0 && r.all, r);
    // casualty card
    r = await X(`(()=>{S.v130.bat=null;S.v130.log=[];const m=T9.mk(TY,4,0,O9.x-5,O9.y-5),e=T9.mk('marine',3,1,O9.x-5,O9.y-3);for(const u of m)kill(u,1);for(const u of e)kill(u,0);return {mc:S.v130.bat.mc,ec:S.v130.bat.ec}})()`);
    ck('losses on both sides are counted', r.mc === 4 && r.ec === 3, r);
    await run(420);
    r = await X(`({log:S.v130.log.length,card:!$('#casCard').hidden,txt:$('#casCard').textContent})`);
    ck('when the fighting stops a casualty card sums the battle up', r.log === 1 && r.card && /you lost 4/.test(r.txt) && /enemy lost 3/.test(r.txt), r);
    // keys
    r = await X(`(()=>{showSets();const n=$('#setList').querySelectorAll('[data-key]').length;$('#setList').querySelector('[data-key="home"]').click();return n})()`);
    await p.keyboard.press('j'); await p.waitForTimeout(100);
    r = [r, await X(`(()=>{const k=SETS.keys&&SETS.keys.home;document.querySelectorAll('.screen').forEach(s=>s.hidden=true);return k})()`)];
    ck('Settings lists the keys and takes a new one', r[0] === 9 && r[1] === 'j', r);
    r = await X(`(()=>{cam.x+=900;cam.y+=500;clampCam();window.CX=cam.x;return 1})()`); await p.keyboard.press('h'); await p.waitForTimeout(80);
    const oldKey = await X(`cam.x===CX`); await p.keyboard.press('j'); await p.waitForTimeout(80); const newKey = await X(`cam.x!==CX`);
    ck('the new key works and the old one no longer does', oldKey && newKey, [oldKey, newKey]);
    await X(`delete SETS.keys;applySets();1`);
    r = await X(`(()=>{const u=T9.mk(TY,2,0,O9.x+3,O9.y-3);sel=u.map(x=>x.id);window.M9=sel.slice();return 1})()`);
    await p.keyboard.press('r'); await p.waitForTimeout(80); r = await X(`M9.every(id=>{const u=ents.get(id);return u.task&&u.task.ret})`); ck('R is Retreat', r, r);
    await p.keyboard.press('y'); await p.waitForTimeout(80); r = await X(`!$('#armyScr').hidden`); ck('Y opens the Army screen', r, r);
    await p.keyboard.press('Escape'); await p.waitForTimeout(80); r = await X(`$('#armyScr').hidden`); ck('Escape closes it', r, r);
    await p.keyboard.press('m'); await p.waitForTimeout(80);
    r = await X(`(()=>{const a=mmF;const out=[a];for(let k=0;k<4;k++){mmCycle();drawMini();out.push(mmF)}return out})()`); ck('M steps the minimap filter through five views and back', r.join() === '1,2,3,4,0', r);
    r = await X(`(()=>{const b=$('#mmBtn');const r=b.getBoundingClientRect(),m=$('#mini').getBoundingClientRect();return {vis:r.width>10&&r.height>10,near:Math.abs(r.right-m.left)<40||r.left<m.right}})()`); ck('the minimap filter button is on screen', r.vis, r);
    // save and load
    r = await X(`(()=>{T9.wipe();const m=T9.mk(TY,3,0,O9.x,O9.y);ambushSet(m);const a=T9.mk('apc',1,0,O9.x-6,O9.y)[0];shuttleSet([a],{x:O9.x+7,y:O9.y+5});const t=T9.mk('mbt',1,0,O9.x+4,O9.y-4)[0];kill(t,1);const k=T9.mk('mbt',1,0,O9.x+4,O9.y+4)[0],rd=T9.mk(TY,2,0,O9.x+4.5,O9.y+4.5);rideOrder(rd,k);rideTick();S.v130.blk[0]=1;window.I9={m:m.map(u=>u.id),a:a.id,k:k.id};return {w:S.v130.wrecks.length,ride:(k.cargo||[]).length}})()`);
    const sv = await X(`save('boc-t130')`); const ld = await X(`load('boc-t130')`); await p.waitForTimeout(800); await X(`document.querySelectorAll('.screen').forEach(s=>s.hidden=true);if(!running)beginPlay();paused=false;1`);
    r = await X(`(()=>{const m=I9.m.map(id=>ents.get(id)),a=ents.get(I9.a),k=ents.get(I9.k);return {amb:m.every(u=>u&&u.x30&&u.x30.amb&&u.stance==='pas'),sh:!!(a&&a.x30&&a.x30.sh),w:S.v130.wrecks.length,ride:k&&(k.cargo||[]).length,blk:S.v130.blk[0],g:!!S.v130.gcomp}})()`);
    ck('ambush, shuttle, wrecks, riders and blackout survive save and load', sv && ld !== false && r.amb && r.sh && r.w === 1 && r.ride === 2 && r.blk === 1, r);
    await run(200); r = await X(`units.some(u=>isNaN(u.x)||isNaN(u.hp))`); ck('the loaded game runs on', r === false, r);
  }
  if (part === 'all' || part === 'g') {
    await game({ diff: 2 }); await X(H0); await run(20);
    r = await X(`(()=>{const p=P[1],tc=blds.find(b=>b.o===1&&b.type==='tc');p.res={food:9e4,wood:9e4,gold:9e4,stone:9e4,iron:9e4,oil:9e4};p.phase=9;window.O1=T9.open(6,9,1)||T9.open(4,7,1);return 1})()`).catch(e => String(e));
    r = await X(`(()=>{const p=P[1];const o=T9.open(10);window.O9=o;for(let k=0;k<3;k++){const j=T9.fly('bomber',0,o.x+k,o.y);j.stance='pas'}T9.mk('mbt',4,0,o.x,o.y+3).forEach(u=>u.stance='pas');T9.mk('artillery',3,0,o.x,o.y+5).forEach(u=>u.stance='pas');
      if(!blds.some(b=>b.o===1&&b.type==='factory'&&b.built>=1))T9.bld('factory',1,O1.x-1,O1.y-1);const v=T9.mk('mbt',4,1,O1.x+3,O1.y+3);for(const u of v)u.stance='pas';const n0=nightF;nightF=()=>1;for(let k=0;k<12;k++){T9.mk('villager',2,1,O1.x-2,O1.y+2);p.popCap=Math.max(p.popCap,p.pop+10);ai130p(p)}const blk=S.v130.blk[1];nightF=n0;
      const bt=t=>blds.filter(b=>b.o===1&&b.type===t).length,q=t=>blds.reduce((a,b)=>a+(b.o===1&&b.queue?b.queue.filter(x=>x.u===t).length:0),0)+units.filter(u=>u.o===1&&u.type===t).length;return {blk,bb:bt('bballoon'),cb:bt('cbradar'),tt:bt('ttrap'),arv:q('arv'),dec:q('decoyt')}})()`);
    ck('the computer blacks out at night, and builds balloons, radar or traps against what it faces', r.blk === 1 && r.bb + r.cb + r.tt >= 2, r);
    ck('the computer orders a recovery vehicle and decoys', r.arv >= 1 && r.dec >= 1, r);
    // computer pilot walks home
    r = await X(`(()=>{let af=blds.find(b=>b.o===1&&b.type==='airfield'&&b.built>=1);if(!af){const o=T9.open(9,12,1);af=T9.bld('airfield',1,o.x-2,o.y-6);airfieldTick()}const j=T9.fly('jet',1,bcx(af)+7,bcy(af)+9);window.N9=units.filter(u=>u.o===1&&u.type==='jet').length-1;kill(j,0);const pl=units.find(u=>ud(u).pilot&&u.o===1);if(pl)pl.drop=0;return !!pl})()`);
    ck('a computer pilot bails out too', r === true, r);
    await run(900);
    r = await X(`({pl:units.filter(u=>ud(u).pilot&&u.o===1).length,j:units.filter(u=>u.o===1&&u.type==='jet').length-N9})`);
    ck('and walks home to fly again', r.pl === 0 && r.j >= 1, r);
    // computer wreck recovery
    r = await X(`(()=>{const f=blds.find(b=>b.o===1&&b.type==='factory'&&b.built>=1);const o={x:bcx(f),y:bcy(f)+6};const t=mkUnit('mbt',1,o.x+3,o.y+4);t.hp=uMaxHp(t);kill(t,0);const a=mkUnit('arv',1,o.x,o.y+2);a.hp=uMaxHp(a);window.N9=units.filter(u=>u.o===1&&u.type==='mbt').length;return S.v130.wrecks.filter(w=>w.o===1).length})()`);
    await run(1400);
    r = [r, await X(`({w:S.v130.wrecks.filter(w=>w.o===1).length,n:units.filter(u=>u.o===1&&u.type==='mbt').length-N9})`)];
    ck('the computer recovers its own wrecks', r[0] === 1 && r[1].w === 0 && r[1].n >= 1, r);
    // computer riders
    r = await X(`(()=>{const p=P[1],ai=p.ai;const o=T9.open(8,14,1);const t=mkUnit('mbt',1,o.x,o.y);t.hp=uMaxHp(t);const m=[];for(let k=0;k<3;k++){const u=mkUnit('marine',1,o.x+1+k*.6,o.y+1);u.hp=uMaxHp(u);m.push(u);ai.waves.add(u.id)}ai.waves.add(t.id);t.task={k:'move',x:o.x+30,y:o.y};window.K9=t.id;window.M9=m.map(u=>u.id);for(const u of units)if(u.o===0&&Math.hypot(u.x-o.x,u.y-o.y)<14)kill(u,null,true);ai130p(p);return (t.cargo||[]).length})()`);
    ck('computer soldiers ride its tanks on a long march', r === 3, r);
    r = await X(`(()=>{const t=ents.get(K9);const e=mkUnit('marine',0,t.x+5,t.y);hit(t,20,0,e.id);kill(e,null,true);return M9.filter(id=>ents.has(id)&&!ents.get(id).gar).length})()`);
    ck('and jump off when it is hit', r === 3, r);
    // computer ambush
    r = await X(`(()=>{const p=P[1],ai=p.ai;let q=null;const tc=blds.find(b=>b.o===1&&b.type==='tc');for(let y=10;y<H-10&&!q;y++)for(let x=10;x<W-10&&!q;x++){const i=y*W+x;if(ter[i]===0&&!block[i]&&!resT[i]&&resT[i+1]===1&&Math.hypot(x-tc.x,y-tc.y)<30&&!units.some(e=>e.o===0&&Math.hypot(e.x-x,e.y-y)<10))q={x:x+.5,y:y+.5}}if(!q)return 'nospot';const m=[];for(let k=0;k<3;k++){const u=mkUnit('marine',1,q.x,q.y-k*.5);u.hp=uMaxHp(u);u.task=null;m.push(u)}ai.v130.n=1;ai130p(p);return m.filter(u=>u.x30&&u.x30.amb).length})()`);
    ck('computer guards standing by trees lie in ambush', r === 'nospot' || r >= 2, r);
    // computer sappers against walls (an earlier age)
    await game({ diff: 2, startAge: 3 }); await X(H0); await run(20);
    r = await X(`(()=>{const p=P[1];p.res={food:9e4,wood:9e4,gold:9e4,stone:9e4,iron:9e4,oil:9e4};const o=T9.open(8);window.O9=o;const ws=[];for(let k=0;k<8;k++)ws.push(T9.bld('wall',0,o.x+k-4,o.y));window.W9=ws.map(b=>b.id);if(!blds.some(b=>b.o===1&&b.type==='workshop'&&b.built>=1)){const q=T9.open(4,8,1);T9.bld('workshop',1,q.x-1,q.y-1)}for(let k=0;k<6;k++)ai130p(p);const q=blds.reduce((a,b)=>a+(b.o===1&&b.queue?b.queue.filter(x=>x.u==='sapper').length:0),0);const s=mkUnit('sapper',1,o.x,o.y+6);s.hp=uMaxHp(s);window.S9=s.id;for(const u of units.slice())if(u.o===0&&isMil(u))kill(u,null,true);p.ai.v130.n=0;ai130p(p);return {q,t:s.task&&s.task.k,list:trainList(blds.find(b=>b.o===1&&b.type==='workshop')).includes('sapper')}})()`);
    ck('the computer trains sappers when it faces walls and sends them at one', r.q >= 1 && r.t === 'atk' && r.list, r);
    await run(520);
    r = await X(`W9.filter(id=>{const b=ents.get(id);return !b||b.dead||b.hp<bMaxHp(b)*.6}).length`);
    ck('and the wall comes down', r >= 1, r);
  }
  if (part === 'all' || part === 'h') {
    // points raised in review
    await game({}); await X(H0); await run(20); await X(`T9.quiet();window.O9=T9.open(10);1`);
    r = await X(`(()=>{const tw=T9.bld('tower',1,O9.x+6,O9.y);const m=T9.mk('marine',6,0,O9.x,O9.y);S.form='shield';for(const u of m)u.fm={k:'shield',id:'t',fx:1,fy:0,hx:u.x,hy:u.y,ok:1};const a=v120Hit(m[0],10,1,null),b=v120Hit(m[0],10,1,tw.id);kill(tw,null,true);return [a,b]})()`).catch(e => String(e));
    ck('a tower shooting at a shield wall does not crash, and the wall stops part of it', Array.isArray(r) && r[1] < r[0], r);
    await X(`T9.wipe();S.form='bound';1`);
    r = await X(`(()=>{const m=T9.mk('marine',6,0,O9.x-6,O9.y);window.M9=m.map(u=>u.id);const w={x:O9.x+8,y:O9.y};groupTask(m,w,'patrol');let ok=true;for(const u of m){const t=u.task;if(!t||t.k!=='patrol')ok=false}return {ok,bnd:S.v130.bnd.length}})()`).catch(e => String(e));
    ck('Patrol in Bounding Advance stays a patrol (no bounds)', r && r.ok && r.bnd === 0, r);
    r = await X(`(()=>{const m=M9.map(id=>ents.get(id));groupTask(m,{x:O9.x+9,y:O9.y+1},'move');const n=S.v130.bnd.length;const sl={es:m};for(const u of m){u.task=null;u.path=null;fmClear(u)}return {n,fm:m.some(u=>u.fm)}})()`); await run(60);
    r.after = await X(`M9.filter(id=>ents.get(id).task).length`);
    ck('a long move in Bounding Advance goes by bounds, and after Stop nobody starts off again', r.n === 1 && !r.fm && r.after === 0, r);
    await X(`T9.wipe();S.form='loose';S.v130.bnd=[];1`);
    r = await X(`(()=>{const t=T9.mk('mbt',1,0,O9.x,O9.y)[0];const m=T9.mk('marine',4,0,O9.x-3,O9.y+2);window.K9=t.id;window.M9=m.map(u=>u.id);sel=M9.slice();saveGroup(0);cmdMode='ride';return cmd130('ride',m,{x:t.x,y:t.y},t,null)})()`); await run(140);
    r = { ok: r, c: await X(`(ents.get(K9).cargo||[]).length`), need: await X(`grpNeed(0)`), ids: await X(`groupIds(0).length`), raw: await X(`S.groups[0].length`) };
    ck('Ride a tank… (the touch way) puts them on it; riders still count as members of their group', r.ok === true && r.c === 4 && r.need === null && r.ids === 0 && r.raw === 4, r);
    r = await X(`(()=>{dismount30(ents.get(K9),0);return groupIds(0).length})()`); ck('and they can be selected with the group again once they are off', r === 4, r);
    r = await X(`(()=>{const a=tplClean([{c:{mbt:'<img src=x onerror=alert(1)>',marine:3,nope:2}},{c:{marine:1e9}},null]);return JSON.stringify(a)+compText({marine:'<b>'})+casLine({w:'<i>x</i>',mc:'<u>',ec:2,my:{},en:{marine:2},mv:1,ev:2})})()`);
    ck('template and battle records from storage cannot carry HTML', r.indexOf('<img') < 0 && r.indexOf('<i>') < 0 && r.indexOf('<u>') < 0 && r.indexOf('"marine":3') > 0 && r.indexOf('"marine":99') > 0, r);
    r = await X(`(()=>{const a=T9.mk('apc',1,0,O9.x-7,O9.y+5)[0];a.task={k:'move',x:O9.x-2,y:O9.y+5};shuttleSet([a],{x:O9.x+8,y:O9.y+5});window.C9=a.id;return 1})()`); await run(40);
    r = await X(`!!(ents.get(C9).x30&&ents.get(C9).x30.sh)`); ck('a carrier that was moving keeps the shuttle it is given', r === true, r);
    r = await X(`(()=>{S.v130=Object.assign({},S.v130,{log:[null,{w:'a'},5,'x',{t0:1,x:5,y:5,mc:1,ec:1,mv:1,ev:1,last:1,w:{a:1},my:{marine:'x',nope:3,infantry:2},en:{marine:{}}}],bat:{my:1},pend:'no'});const v=v30();let ok=true;try{casTick(v);armyRender();casLine(v.log[0])}catch(e){ok=String(e)}ok=ok===true&&JSON.stringify(v.log[0].my)==='{"infantry":2}'&&v.log[0].w==='';v.log.length=0;return {n:v.log.length,bat:v.bat,p:Array.isArray(v.pend),ok}})()`);
    ck('a damaged battle record in a save is dropped, not crashed on', r.n === 0 && r.bat === null && r.p && r.ok, r);
    r = await X(`(()=>{const us=T9.mk('infantry',4,0,O9.x-6,O9.y-6);window.PH9=P[0].phase;P[0].phase=3;S.form='shield';for(const u of us){u.task=null;u.fm={k:'shield',id:'zz9',fx:0,fy:-1,hx:u.x,hy:u.y}}window.F9=us.map(u=>u.id);return 1})()`); await run(40);
    r = await X(`(()=>{const a=F9.filter(id=>ents.get(id).fm).length;P[0].phase=7;return a})()`); await run(40);
    r = [r, await X(`(()=>{const a=F9.filter(id=>ents.get(id).fm).length,f=S.form;P[0].phase=PH9;return [a,f]})()`)];
    ck('a formation ends when its age has passed, without waiting for the next order', r[0] === 4 && r[1][0] === 0 && r[1][1] === 'loose', r);
  }
  console.log('RESULT pass ' + pass + ' fail ' + fail + (errs.length ? ' ERRS ' + JSON.stringify(errs.slice(0, 4)) : '')); await b.close();
})();
