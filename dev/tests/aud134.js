const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); const errs = []; p.on('pageerror', e => errs.push(String(e.stack || e).slice(0, 300)));
  await p.goto('http://localhost:8765/'); await p.waitForTimeout(3500);
  const X = c => p.evaluate(c => __boc.X(c), c); const run = n => p.evaluate(n => { __boc.X('paused=false'); __boc.fast(n) }, n);
  let fails = 0; const ok = (n, v, x) => { if (!v) fails++; console.log((v ? 'ok   ' : 'FAIL ') + n + (x !== undefined ? '  ' + JSON.stringify(x) : '')) };
  await X(`newGame({civ:'english',map:'mainland',size:'s',rivals:1,allies:0,diff:1,peace:9999,vmode:'conquest',res:'std',pop:200,seasons:0,startAge:9},false);document.querySelectorAll('.screen').forEach(s=>s.hidden=true);if(!running)beginPlay();paused=false;1`); await run(40);
  // coastal battery against a soldier and a ship-tag target
  const d = await X(`(()=>{const A=B.coastgun.arr;const m=mkUnit('militia',1,5,5),inf=dmgTo(A.a,'p',A.bon,m)*soft34({soft:A.soft},m);const sh=Object.keys(U).find(k=>U[k].tag==='shp');return [inf,uMaxHp(m),A.soft,sh]})()`);
  ok('coastal gun no longer one-shots a soldier', d[0] < d[1] * .6 && d[2] === .25, d);
  // combat drone with no fuel and no airfield keeps its health
  const h = await X(`(()=>{const t=blds.find(b=>b.o===0&&b.type==='tc');const u=mkUnit('ucav',0,t.x+8,t.y+8);u.fuel=0;window.__u=u.id;return [u.hp,!!VTOL.ucav]})()`); await run(200);
  const h2 = await X(`(()=>{const u=ents.get(window.__u);return u&&!u.dead?u.hp:-1})()`); ok('combat drone out of fuel is not destroyed', h[1] && h2 >= h[0], [h[0], h2]);
  // computer batch carries its cost
  await X(`P[1].res={food:9e4,wood:9e4,gold:9e4,stone:9e4,iron:9e3,oil:9e3};1`); await run(1200);
  const q = await X(`(()=>{let n=0,c=0;for(const b of blds)if(b.o===1)for(const it of b.queue)if(it.u&&it.n>1){n++;if(it.cost)c++}return [n,c]})()`); ok('computer batches of five carry their cost', q[0] === q[1], q);
  // release with nowhere to go: prisoner kept, no truce
  const r = await X(`(()=>{P[0].prisoners=[{type:'knight',o:1,rank:0,kills:0}];for(const b of blds.slice())if(b.o===1&&(b.type==='tc'||b.type==='castle'))kill(b,null,true);const home=!!prHome(P[0].prisoners[0]);showAllies();const bt=document.querySelector('[data-release]');if(bt)bt.click();return [home,!!bt,P[0].prisoners.length]})()`);
  ok('release with no town keeps the prisoner', r[0] === false && r[1] && r[2] === 1, r);
  // a real shot: the gun fires at a horseman with a militia beside him; each takes his own scale
  const sp = await X(`(()=>{const t=blds.find(b=>b.o===0&&b.type==='tc');const g=mkBld('coastgun',0,t.x+8,t.y+8,true);const c=mkUnit('knight',1,g.x+6,g.y+1),m2=mkUnit('militia',1,g.x+6.3,g.y+1.2);c.task=null;m2.task=null;g.cd=0;window.__s=[c.id,m2.id,c.hp,m2.hp];S.sbx=null;return 1})()`);
  await X(`(()=>{P[0].team=0;P[1].team=1;if(S.truce)S.truce={};S.peace=0;S.opts&&(S.opts.peace=0);return 1})()`); await run(160);
  const s2 = await X(`(()=>{const [a,b,h1,h2]=window.__s,c=ents.get(a),m=ents.get(b);return ['horseman lost',Math.round(h1-(c&&!c.dead?c.hp:0)),'man on foot beside him: hp',m&&!m.dead?Math.round(m.hp):0,'of',m?Math.round(uMaxHp(m)):0]})()`);
  console.log('shot at horseman with militia beside', JSON.stringify(s2));
  console.log('RESULT fails', fails, 'errs', errs.slice(0, 3)); await b.close();
})();
