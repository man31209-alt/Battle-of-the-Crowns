// usage: node ind.js [shot.png]  -- Industrial age smoke test: advance, upgrades, factory income, new units fight, save/load
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 844, height: 390 }, deviceScaleFactor: 2 });
  const errs = [];
  p.on('pageerror', e => errs.push((e.stack || String(e)).slice(0, 300)));
  await p.goto('http://localhost:8765/');
  await p.waitForTimeout(1500);
  const X = c => p.evaluate(c => __boc.X(c), c);
  await X(`newGame({civ:'germans',map:'coast',size:'s',rivals:1,diff:1,peace:0,vmode:'conquest',res:'high',pop:200,seasons:0},false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay()`);
  await p.waitForTimeout(1000);
  console.log('setup', await X(`(()=>{const p=P[0];p.phase=5;p.techs.push('t_musket');p.upg=p.upg||{};p.upg.arquebus='musketeer';recomputeMods(p);for(const r of R4)p.res[r]=30000;const tc=blds.find(b=>b.o===0&&b.type==='tc');
    for(const [t,dx,dy] of [['range',6,0],['workshop',6,4],['smith',-5,0],['temple',-5,4],['market',0,-5],['barracks',6,-4],['stable',-5,-4],['house',10,0],['house',10,3],['tower',-2,-2],['tower',-2,6],['castle',-10,0],['tower',5,8],['tower',8,8],['tower',-3,9]])mkBld(t,0,tc.x+dx,tc.y+dy,true);
    for(let k=0;k<3;k++){const q=freeAround(tc);mkUnit('musketeer',0,q.x,q.y)}{const q=freeAround(tc);mkUnit('fieldgun',0,q.x,q.y)}
    const ok=techOk(p,'industrial');tc.queue.push({t:'industrial',p:0});return 'techOk '+ok+' ready '+phaseReady(p,'industrial')+' count '+phaseCount(p,5)})()`));
  await p.evaluate(() => __boc.fast(3400));
  console.log('phase', await X(`P[0].phase+' '+PHASE[P[0].phase]+' bhp '+P[0].m.bhp.toFixed(2)`));
  console.log('upgrade', await X(`(()=>{const p=P[0];const r=blds.find(b=>b.o===0&&b.type==='range'),w=blds.find(b=>b.o===0&&b.type==='workshop');const a=techOk(p,'t_rifle'),c=techOk(p,'t_artillery');r.queue.push({t:'t_rifle',p:0});w.queue.push({t:'t_artillery',p:0});
    const tc=blds.find(b=>b.o===0&&b.type==='tc');const f=mkBld('factory',0,tc.x+10,tc.y-5,true);mkBld('factory',0,tc.x+14,tc.y-5,true);window.__g0=p.res.gold;return 'rifle '+a+' artillery '+c+' factory '+!!f})()`));
  await p.evaluate(() => __boc.fast(1600));
  console.log('after', await X(`(()=>{const p=P[0];const r=blds.find(b=>b.o===0&&b.type==='range'),w=blds.find(b=>b.o===0&&b.type==='workshop');return 'units '+units.filter(u=>u.o===0).map(u=>u.type).filter(t=>/musk|rifl|field|artil/.test(t)).join(',')+' | range '+trainList(r).join(',')+' | workshop '+trainList(w).join(',')+' | factory gold in 80s: '+Math.round(p.res.gold-window.__g0)+' | techs '+['rifling','steam','railways','reaper','hospitals'].map(t=>t+':'+techOk(p,t)).join(' ')})()`));
  console.log('units', await X(`(()=>{const tc=blds.find(b=>b.o===0&&b.type==='tc');const out=[];for(const t of ['cuirassier','cuirassier','gatling','rifleman','artillery']){const q=freeAround(tc);const u=mkUnit(t,0,q.x+4,q.y+9);out.push(t+':'+unitOk(P[0],t)+' atk '+uAtk(u).toFixed(1)+' rng '+uRng(u)+' rate '+uRate(u).toFixed(2))}
    for(let k=0;k<12;k++){const q=freeAround(tc);mkUnit(k<4?'knight':k<8?'militia':'xbow',1,q.x+10,q.y+13)}
    document.getElementById('toasts')&&(document.getElementById('toasts').style.display='none');cam.z=1.5;centerOn(tc.x+7,tc.y+11);vis.fill(1);explored.fill(1);return out.join(' | ')})()`));
  for (let k = 0; k < 4; k++) { await p.evaluate(() => __boc.fast(40)); await p.waitForTimeout(250); if (k === 2 && process.argv[2]) await p.screenshot({ path: process.argv[2] }); }
  await p.evaluate(() => __boc.fast(500));
  console.log('fight', await X(`'enemy left '+units.filter(u=>u.o===1&&/militia|knight|xbow/.test(u.type)).length+' mine '+units.filter(u=>u.o===0&&/rifl|cuir|gatl|artil/.test(u.type)).length`));
  console.log('save/load', await X(`(()=>{const a=units.filter(u=>u.o===0).map(u=>u.type).sort().join(',');save('t83');const ok=load('t83');const b2=units.filter(u=>u.o===0).map(u=>u.type).sort().join(',');return 'same '+(a===b2)+' phase '+P[0].phase+' upg '+JSON.stringify(P[0].upg)})()`).catch(e => 'save err ' + e.message.slice(0, 300)));
  await p.evaluate(() => __boc.fast(100));
  console.log('errors', errs.length, errs.slice(0, 4));
  await b.close();
})();
