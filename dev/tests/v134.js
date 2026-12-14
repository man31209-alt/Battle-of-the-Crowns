/* v134: Fish Pond, Brickworks, Guildhall, Border Post, sacred sites, save/load (a); victory gardens, Scrap Yard, Sound Mirror (b);
   the computer (c, d).  node v134.js [a|b|c|d] [screenshot.png]  (server on :8765) */
const { chromium } = require('playwright');
const part = process.argv[2] || 'a';
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); const errs = []; p.on('pageerror', e => errs.push(String(e.stack || e).slice(0, 400))); p.on('console', m => { if (m.type() === 'error' && /ai134/.test(m.text())) errs.push(m.text().slice(0, 300)) });
  await p.goto('http://localhost:8765/?seed=' + (process.env.SEED || 7)); await p.waitForTimeout(3500);
  const X = c => p.evaluate(c => __boc.X(c), c); const run = n => p.evaluate(n => { __boc.X('paused=false'); __boc.fast(n) }, n);
  let fails = 0; const ok = (n, v, x) => { if (!v) fails++; console.log((v ? 'ok   ' : 'FAIL ') + n + (x !== undefined ? '  ' + JSON.stringify(x) : '')) };
  const start = async (o) => { await X(`newGame(Object.assign({civ:'english',map:'mainland',size:'s',rivals:1,allies:0,diff:1,peace:0,vmode:'conquest',res:'std',pop:200,seasons:0,startAge:2},${JSON.stringify(o || {})}),false);document.querySelectorAll('.screen').forEach(s=>s.hidden=true);if(!running)beginPlay();paused=false;for(let i=0;i<N;i++)explored[i]=1;1`); await run(40) };
  const rich = (o = 0) => X(`P[${o}].res=Object.assign(P[${o}].res,{food:9e4,wood:9e4,gold:9e4,stone:9e4});1`);
  const near = (t, o = 0, done = true, ox = 6, oy = 6) => X(`(()=>{const tc=blds.find(b=>b.o===${o}&&b.type==='tc');const was=aiFreeLand;aiFreeLand=true;try{for(let r=0;r<16;r++)for(let a=0;a<16;a++){const x=(tc.x+${ox}+Math.cos(a)*r)|0,y=(tc.y+${oy}+Math.sin(a)*r)|0;if(canPlace('${t}',x,y,${o},true)){const b=mkBld('${t}',${o},x,y,${done});if(${done}){b.hp=bMaxHp(b);onBuilt(b,true)}return b.id}}}finally{aiFreeLand=was}return 0})()`);
  const unit = (t, o, id, dx = 0, dy = 0) => X(`(()=>{const b=ents.get(${id});const sp=spotsNear({x:b.x+b.w/2+${dx},y:b.y+b.h+1.5+${dy}},1,false)[0];const u=mkUnit('${t}',${o},sp.x,sp.y);u.hp=uMaxHp(u);return u.id})()`);
  const tcOf = o => X(`blds.find(b=>b.o===${o}&&b.type==='tc').id`);
  const calm = () => X(`for(const q of P)if(q.ai){q.ai.nextWave=q.ai.t+1e6}1`);

  if (part === 'a') {
    await start({startAge:3}); await rich(); await calm(); const tc = await tcOf(0);
    await X(`for(const u of units.slice())if(u.o===0)kill(u,null,true);1`);
    /* Fish Pond */
    const p1 = await near('fishpond'); await X(`P[0].res.food=1000;1`); await run(400); const f1 = await X(`P[0].res.food`);
    ok('Fish Pond: steady food with nobody working it', f1 > 1003 && f1 < 1006, f1);
    await near('fishpond', 0, true, -6, 6); await near('fishpond', 0, true, 6, -6); const p4 = await near('fishpond', 0, true, -6, -6);
    ok('Fish Pond: three for each Town Centre, and the reason is given', p1 > 0 && p4 === 0 && /three fish ponds/.test(await X(`v120Why('fishpond',5,5)`)));
    /* Brickworks */
    const st = await X(`B.tower.cost.stone`); const t0 = await near('tower', 0, false, 9, 0); await X(`P[0].res.stone=1000;onBuilt(ents.get(${t0}));1`); const s0 = await X(`P[0].res.stone`);
    await near('brickworks'); await run(40); const t1 = await near('tower', 0, false, -9, 0); await X(`P[0].res.stone=1000;onBuilt(ents.get(${t1}));1`); const s1 = await X(`P[0].res.stone`);
    ok('Brickworks: a fifth of the stone comes back when a building is finished', s0 === 1000 && Math.abs(s1 - 1000 - st * .2) < .01, [st, s0, s1]);
    const v0 = await unit('villager', 0, tc);
    const rep = async () => { await X(`(()=>{const b=ents.get(${t1}),u=ents.get(${v0});b.hp=bMaxHp(b)*.3;u.x=b.x-.4;u.y=b.y+.5;u.path=null;u.task={k:'build',id:b.id,q:[]};})()`); await run(100); return X(`ents.get(${t1}).hp/bMaxHp(ents.get(${t1}))-.3`) };
    const r1 = await rep(); await X(`for(const b of blds.slice())if(b.type==='brickworks')kill(b,null,true);1`); await run(40); const r0 = await rep();
    ok('Brickworks: repairs go half as fast again', r0 > 0 && Math.abs(r1 / r0 - 1.5) < .12, [r0, r1]);
    /* Guildhall */
    const g = JSON.parse(await X(`(()=>{const u=ents.get(${v0});u.task=null;const a=gRate(u,'wood');u.g34t=S.t-200;const b=gRate(u,'wood');return JSON.stringify([a,b,isMaster34(u)])})()`));
    ok('No Guildhall: long service brings no bonus', g[0] === g[1] && !g[2], g);
    await near('guildhall'); await run(40);
    const g2 = JSON.parse(await X(`(()=>{const u=ents.get(${v0});u.g34k=null;const a=gRate(u,'wood');u.g34t=S.t-200;const b=gRate(u,'wood');const c=gRate(u,'gold'),d=gRate(u,'gold');u.task={k:'gather',rt:'gold'};const t1=unitTitle(u);u.g34t=S.t-200;const t2=unitTitle(u);u.task=null;return JSON.stringify([b/a,d/c,ents.get(${v0}).g34k,t1,t2])})()`));
    ok('Guildhall: a master works a fifth faster, and starts again in a new trade', Math.abs(g2[0] - 1.2) < .001 && g2[1] === 1 && g2[2] === 'gold' && g2[3] === 'Gold Miner' && g2[4] === 'Master Gold Miner', g2);
    /* Border Post */
    const bp = await X(`(()=>{const tc=blds.find(b=>b.o===0&&b.type==='tc');for(let r=14;r<26;r++)for(let a=0;a<16;a++){const x=(tc.x+Math.cos(a)*r)|0,y=(tc.y+Math.sin(a)*r)|0;if(canPlace('borderpost',x,y,0,true)){const b=mkBld('borderpost',0,x,y,true);b.hp=bMaxHp(b);onBuilt(b,true);return b.id}}return 0})()`);
    await run(40); ok('Border Post: can stand out beyond the town, and is quiet with nobody about', bp > 0 && !(await X(`ents.get(${bp}).x34w>S.t`)));
    const e1 = await X(`(()=>{const b=ents.get(${bp});const sp=spotsNear({x:b.x+2,y:b.y+2},1,false)[0];const u=mkUnit('spear',1,sp.x,sp.y);u.hp=uMaxHp(u);u.stance='hold';return u.id})()`);
    await X(`window.__t=[];const t0=toast;toast=function(m,k,a){window.__t.push(m);return t0(m,k,a)};1`); await run(40);
    ok('Border Post: warns when foreign soldiers pass', await X(`ents.get(${bp}).x34w>S.t&&window.__t.some(m=>/Border post:.*crossed our border/.test(m))`), await X(`window.__t.slice(-2)`));
    await X(`(()=>{const b=ents.get(${bp});b.x34w=0;peaceMake33(P[1],600);const e=ents.get(${e1});const sp=spotsNear({x:b.x+2,y:b.y+2},1,false)[0];e.x=sp.x;e.y=sp.y;e.task=null;e.path=null;window.__t.length=0;P[1].res.gold=500;P[0].res.gold=100;})()`); await run(40);
    ok('Border Post: a leader at peace with you pays when his men cross', await X(`!isEnemy(0,1)&&P[0].res.gold>=124&&P[1].res.gold<=476&&window.__t.some(m=>/in apology/.test(m))`), await X(`[P[0].res.gold,P[1].res.gold,window.__t.slice(-1)[0]]`));
    await X(`setTruce(0,1,0);S.v133.pt[1]=0;endTruce33(1);1`);
    await X(`kill(ents.get(${e1}),null,true);1`);
    /* sacred sites */
    const sites = JSON.parse(await X(`JSON.stringify(S.v134.sites)`)); ok('Sacred sites: an ordinary small map has two, on clear land away from the towns', sites.length === 2 && await X(`S.v134.sites.every(s=>!block[s.y*W+s.x]&&blds.every(b=>b.type!=='tc'||Math.hypot(b.x+2-s.x,b.y+2-s.y)>=12))`), sites);
    ok('Sacred sites: nothing may be built on one', await X(`(()=>{const s=S.v134.sites[0];return !canPlace('house',s.x,s.y,0,true)&&/sacred site/.test(v120Why('house',s.x,s.y))})()`));
    const hold = await X(`(()=>{const s=S.v134.sites[0];s.k='gold';const u=mkUnit('spear',0,s.x+.5,s.y+1.5);u.hp=uMaxHp(u);u.stance='hold';P[0].res.gold=1000;return u.id})()`); await run(200);
    ok('Sacred site: a soldier standing there holds it, and it pays', await X(`S.v134.sites[0].o===0&&P[0].res.gold>1003&&P[0].res.gold<1012`), await X(`[S.v134.sites[0].o,P[0].res.gold]`));
    const foe = await X(`(()=>{const s=S.v134.sites[0];const u=mkUnit('spear',1,s.x+1.5,s.y-.5);u.hp=9e5;u.stance='hold';ents.get(${hold}).hp=9e5;return u.id})()`);
    const pin = async n => { for (let i = 0; i < n; i++) { await X(`(()=>{const s=S.v134.sites[0],u=ents.get(${foe});u.x=s.x+1.5;u.y=s.y-.5;u.task=null;u.path=null;u.hp=9e5;const h=ents.get(${hold});if(h){h.hp=9e5;h.x=s.x+.5;h.y=s.y+1.5;h.task=null;h.path=null}})()`); await run(20) } };
    await pin(2); const gg = await X(`P[0].res.gold`); await pin(5);
    ok('Sacred site: fought over, it blesses nobody', await X(`isEnemy(0,1)&&S.v134.sites[0].c===1`) && Math.abs(await X(`P[0].res.gold`) - gg) < .01, [gg, await X(`P[0].res.gold`), await X(`isEnemy(0,1)`)]);
    await X(`kill(ents.get(${hold}),null,true);1`); await pin(2); ok('Sacred site: the last man standing takes it', await X(`S.v134.sites[0].o===1&&S.v134.sites[0].c===0`));
    await X(`kill(ents.get(${foe}),null,true);1`); await run(40); ok('Sacred site: left empty, it is nobody\'s', await X(`S.v134.sites[0].o===-1`));
    /* heal and lore */
    const hl = await X(`(()=>{const s=S.v134.sites[0];s.k='heal';const u=mkUnit('spear',0,s.x+.5,s.y+1.5);u.stance='hold';const tc=blds.find(b=>b.o===0&&b.type==='tc');const sp=spotsNear({x:tc.x+2,y:tc.y+6},1,false)[0];const w=mkUnit('spear',0,sp.x,sp.y);w.hp=uMaxHp(w)*.5;return w.id})()`); await run(400);
    ok('Healing Stones: soldiers far away slowly mend', await X(`ents.get(${hl}).hp/uMaxHp(ents.get(${hl}))`) > .56, await X(`ents.get(${hl}).hp/uMaxHp(ents.get(${hl}))`));
    /* save and load */
    const before = await X(`JSON.stringify([S.v134.sites.map(s=>[s.x,s.y,s.k,s.o]),ents.get(${v0}).g34k])`); const d = await X(`JSON.stringify(saveData())`); await X(`loadData(JSON.parse(${JSON.stringify(d)}));paused=false;1`); await run(10);
    ok('Save and load: sites, holders and trades survive', before === await X(`JSON.stringify([S.v134.sites.map(s=>[s.x,s.y,s.k,s.o]),ents.get(${v0}).g34k])`), before);
  }

  if (part === 'b') {
    /* the Great War age: gardens, scrap, the mirror */
    await start({startAge:7}); await rich(); await calm(); const tc = await tcOf(0);
    await X(`for(const u of units.slice())if(u.o===0)kill(u,null,true);1`);
    const nh = await X(`blds.filter(b=>b.o===0&&b.type==='house'&&b.built>=1).length`); for (let i = nh; i < 4; i++) await near('house', 0, true, 5 + i * 3, -6);
    const h = await X(`blds.filter(b=>b.o===0&&b.type==='house'&&b.built>=1).length`); await X(`P[0].res.food=1000;1`); await run(400); const f = await X(`P[0].res.food`);
    ok('Victory gardens: every house grows food from the Great War age', h >= 4 && Math.abs(f - 1000 - h * .05 * 20) < h * .05 * 3 + .5, [h, f]);
    await X(`P[0].phase=6;P[0].res.food=1000;1`); await run(200); ok('Victory gardens: not before the Great War age', Math.abs(await X(`P[0].res.food`) - 1000) < .01); await X(`P[0].phase=7;1`);
    const sy = await near('scrapyard'); await X(`P[0].res.iron=0;1`); await run(200); const i0 = await X(`P[0].res.iron`);
    ok('Scrap Yard: the scrap drive brings a trickle of iron', i0 > .3 && i0 < .8, i0);
    await X(`(()=>{const b=ents.get(${sy}),v=v30();v.wrecks.push({id:S.nid++,x:b.x+6,y:b.y+1,type:'tank',o:1,t:S.t,rank:0,xp:0},{id:S.nid++,x:b.x-5,y:b.y+1,type:'tank',o:0,t:S.t,rank:0,xp:0},{id:S.nid++,x:b.x+30,y:b.y+1,type:'tank',o:0,t:S.t,rank:0,xp:0});P[0].res.iron=0})()`); await run(60);
    const a1 = JSON.parse(await X(`JSON.stringify([Math.round(P[0].res.iron),v30().wrecks.length])`)); await run(160); const a2 = JSON.parse(await X(`JSON.stringify([Math.round(P[0].res.iron),v30().wrecks.length])`));
    ok('Scrap Yard: breaks up wrecks in reach one at a time, yours or theirs, and leaves far ones', a1[0] >= 25 && a1[0] <= 26 && a1[1] === 2 && a2[0] >= 50 && a2[0] <= 52 && a2[1] === 1, [a1, a2]);
    /* Sound Mirror */
    const sm = await near('soundmirror'); await run(30);
    const pl = await X(`(()=>{const b=ents.get(${sm});const t=['fighter','biplane','bomber'].find(k=>U[k]&&U[k].air);let x=b.x+26,y=b.y;x=Math.min(W-3,x);const u=mkUnit(t,1,x,y);u.hp=uMaxHp(u);u.gnd=0;u.fl=null;u.task={k:'move',x:x,y:y};return JSON.stringify([u.id,t,!!u.air,Math.hypot(u.x-bcx(b),u.y-bcy(b))])})()`); const pj = JSON.parse(pl);
    await X(`window.__t=[];const t0=toast;toast=function(m,k,a){window.__t.push(m);return t0(m,k,a)};1`); await run(25);
    ok('Sound Mirror: hears an enemy aircraft far beyond sight and shows it', pj[2] && pj[3] > 14 && await X(`(()=>{const e=ents.get(${pj[0]});return !!e&&!e.dead&&V().eyes.some(q=>q.o===0&&Math.hypot(q.x-e.x,q.y-e.y)<q.r+1)&&window.__t.some(m=>/sound mirror hears/.test(m))})()`), [pj, await X(`window.__t.slice(-2)`)]);
    const img = process.argv[3]; if (img) { await X(`(()=>{const b=ents.get(${sm});cam.x=b.x;cam.y=b.y;})()`); await p.waitForTimeout(600); await p.screenshot({ path: img }) }
  }

  if (part === 'c') {
    /* the computer */
    await start({startAge:3,diff:2,peace:3000}); await X(`P[1].res=Object.assign(P[1].res,{food:1200,wood:6e4,gold:6e4,stone:6e4});1`);
    for (let i = 0; i < 14; i++) { await run(1200); await X(`P[1].res=Object.assign(P[1].res,{food:1200,wood:6e4,gold:6e4,stone:6e4});1`) }
    const c = JSON.parse(await X(`JSON.stringify(['fishpond','brickworks','guildhall','borderpost'].map(t=>blds.filter(b=>b.o===1&&b.type===t&&!b.dead).length))`));
    ok('Computer: digs fish ponds', c[0] >= 1, c); ok('Computer: builds a Brickworks', c[1] >= 1); ok('Computer: builds a Guildhall', c[2] >= 1); ok('Computer: plants border posts', c[3] >= 2);
    ok('Computer: sends soldiers to hold a sacred site', await X(`units.some(u=>u.o===1&&u.x34s)||S.v134.sites.some(s=>s.o===1)`), await X(`JSON.stringify(S.v134.sites.map(s=>s.o))`));
    /* the player's men cross a computer's post in peacetime */
    const r = JSON.parse(await X(`(()=>{const b=blds.find(q=>q.o===1&&q.type==='borderpost'&&q.built>=1);if(!b)return '[0]';for(const u of units.slice())if(u.o===0&&isSold33(u))kill(u,null,true);const v=v3b();peaceMake33(P[1],600);b.x34w=0;const op=chatOp(P[1]);const sp=spotsNear({x:b.x+2,y:b.y+2},1,false)[0];const u=mkUnit('spear',0,sp.x,sp.y);u.stance='hold';window.__b=b.id;return JSON.stringify([1,op,isEnemy(0,1)])})()`));
    await run(40); const op2 = await X(`chatOp(P[1])`); ok('Computer: thinks less of you when your men cross its border in peacetime', r[0] && !r[2] && op2 < r[1], [r, op2]);
    /* its men cross yours in peacetime: gold in apology */
    const q = JSON.parse(await X(`(()=>{const tc=blds.find(b=>b.o===0&&b.type==='tc');let b=null;for(let rr=10;rr<24&&!b;rr++)for(let a=0;a<16&&!b;a++){const x=(tc.x+Math.cos(a)*rr)|0,y=(tc.y+Math.sin(a)*rr)|0;if(canPlace('borderpost',x,y,0,true)){b=mkBld('borderpost',0,x,y,true);b.hp=bMaxHp(b);onBuilt(b,true)}}const sp=spotsNear({x:b.x+2,y:b.y+2},1,false)[0];const u=mkUnit('spear',1,sp.x,sp.y);u.stance='hold';P[1].res.gold=500;P[0].res.gold=100;return JSON.stringify([b.id,isEnemy(0,1)])})()`));
    await run(40); ok('A leader at peace with you pays when his men cross your post', !q[1] && await X(`P[0].res.gold>=124&&P[0].res.gold<140`), await X(`[P[0].res.gold,P[1].res.gold]`));
  }

  if (part === 'd') {
    /* the computer in the Great War age */
    await start({startAge:7,diff:2}); await X(`P[1].res=Object.assign(P[1].res,{food:6e4,wood:6e4,gold:6e4,stone:6e4});1`);
    for (let i = 0; i < 12; i++) { await run(1200); await X(`P[1].res=Object.assign(P[1].res,{food:6e4,wood:6e4,gold:6e4,stone:6e4});1`) }
    const c = JSON.parse(await X(`JSON.stringify(['scrapyard','soundmirror'].map(t=>blds.filter(b=>b.o===1&&b.type===t&&!b.dead).length))`));
    ok('Computer: builds a Scrap Yard', c[0] >= 1, c); ok('Computer: builds a Sound Mirror', c[1] >= 1);
    const f0 = await X(`(()=>{P[1].res.food=1000;return blds.filter(b=>b.o===1&&b.type==='house'&&b.built>=1).length})()`);
    ok('Computer: its houses grow gardens too', f0 > 0 && await X(`has34(1,'house')>0&&P[1].phase>=7`), f0);
  }
  console.log(errs.length ? 'ERRS ' + JSON.stringify(errs) : 'no page errors'); console.log(fails || errs.length ? 'FAILS ' + fails : 'ALL OK'); await b.close();
})();
