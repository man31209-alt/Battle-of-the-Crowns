// usage: node imp.js [shot.png]  -- Imperial age smoke test: advance, upgrade arquebusiers, new units fight, save/load
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 844, height: 390 }, deviceScaleFactor: 2 });
  const errs = [];
  p.on('pageerror', e => errs.push((e.stack || String(e)).slice(0, 300)));
  await p.goto('http://localhost:8765/');
  await p.waitForTimeout(1500);
  const X = c => p.evaluate(c => __boc.X(c), c);
  await X(`newGame({civ:'french',map:'coast',size:'s',rivals:1,diff:1,peace:0,vmode:'conquest',res:'high',pop:200,seasons:0},false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay()`);
  await p.waitForTimeout(1000);
  console.log('setup', await X(`(()=>{const p=P[0];p.phase=4;recomputeMods(p);for(const r of R4)p.res[r]=30000;const tc=blds.find(b=>b.o===0&&b.type==='tc');
    for(const [t,dx,dy] of [['range',6,0],['workshop',6,4],['smith',-5,0],['temple',-5,4],['market',0,-5],['barracks',6,-4],['stable',-5,-4],['house',10,0],['house',10,3],['tower',-2,-2],['tower',-2,6],['castle',-10,0]])mkBld(t,0,tc.x+dx,tc.y+dy,true);
    for(let k=0;k<3;k++){const q=freeAround(tc);mkUnit('arquebus',0,q.x,q.y)}
    const ok=techOk(p,'imperial');tc.queue.push({t:'imperial',p:0});return 'techOk '+ok+' ready '+phaseReady(p,'imperial')+' count '+phaseCount(p,4)})()`));
  await p.evaluate(() => __boc.fast(3000));
  console.log('phase', await X(`P[0].phase+' '+PHASE[P[0].phase]+' bhp '+P[0].m.bhp.toFixed(2)`));
  console.log('upgrade', await X(`(()=>{const p=P[0];const r=blds.find(b=>b.o===0&&b.type==='range');const ok=techOk(p,'t_musket');r.queue.push({t:'t_musket',p:0});return 'techOk '+ok+' trainList '+trainList(r).join(',')})()`));
  await p.evaluate(() => __boc.fast(1400));
  console.log('after', await X(`(()=>{const p=P[0];const r=blds.find(b=>b.o===0&&b.type==='range');return 'units '+units.filter(u=>u.o===0).map(u=>u.type).filter(t=>/arq|musk/.test(t)).join(',')+' | trainList '+trainList(r).join(',')+' | techs '+['flintlock','drill','enclosure','jointstock'].map(t=>t+':'+techOk(p,t)).join(' ')})()`));
  console.log('units', await X(`(()=>{const tc=blds.find(b=>b.o===0&&b.type==='tc');const out=[];for(const t of ['dragoon','dragoon','fieldgun','musketeer']){const q=freeAround(tc);const u=mkUnit(t,0,q.x+4,q.y+8);out.push(t+':'+unitOk(P[0],t)+' atk '+uAtk(u).toFixed(1)+' rng '+uRng(u)+' rate '+uRate(u).toFixed(2))}
    P[0].techs.push('flintlock');recomputeMods(P[0]);const m=units.find(u=>u.o===0&&u.type==='musketeer');out.push('flintlock: rng '+uRng(m)+' rate '+uRate(m).toFixed(2));
    for(let k=0;k<8;k++){const q=freeAround(tc);mkUnit(k<4?'knight':'militia',1,q.x+9,q.y+12)}
    document.getElementById('toasts')&&(document.getElementById('toasts').style.display='none');cam.z=1.6;centerOn(tc.x+6,tc.y+10);vis.fill(1);explored.fill(1);return out.join(' | ')})()`));
  for (let k = 0; k < 4; k++) { await p.evaluate(() => __boc.fast(40)); await p.waitForTimeout(250); if (k === 2 && process.argv[2]) await p.screenshot({ path: process.argv[2] }); }
  await p.evaluate(() => __boc.fast(500));
  console.log('fight', await X(`'enemy left '+units.filter(u=>u.o===1&&(u.type==='militia'||u.type==='knight')).length+' mine '+units.filter(u=>u.o===0&&/musk|drag|fieldgun/.test(u.type)).length`));
  console.log('save/load', await X(`(()=>{const a=units.filter(u=>u.o===0).map(u=>u.type).sort().join(',');save('t82');const ok=load('t82');const b2=units.filter(u=>u.o===0).map(u=>u.type).sort().join(',');return 'same '+(a===b2)+' phase '+P[0].phase+' upg '+JSON.stringify(P[0].upg)+' gunRng '+P[0].m.gunRng})()`).catch(e => 'save err ' + e.message.slice(0, 300)));
  await p.evaluate(() => __boc.fast(100));
  console.log('errors', errs.length, errs.slice(0, 4));
  await b.close();
})();
