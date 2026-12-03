// usage: node ren.js [shot.png]  -- Renaissance age smoke test: advance, train the new units, fight, check for errors
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 844, height: 390 }, deviceScaleFactor: 2 });
  const errs = [];
  p.on('pageerror', e => errs.push((e.stack || String(e)).slice(0, 300)));
  await p.goto('http://localhost:8765/');
  await p.waitForTimeout(1500);
  const X = c => p.evaluate(c => __boc.X(c), c);
  await X(`newGame({civ:'english',map:'coast',size:'s',rivals:1,diff:1,peace:0,vmode:'conquest',res:'high',pop:200,seasons:1},false);beginPlay()`);
  await p.waitForTimeout(1000);
  console.log('setup', await X(`(()=>{const p=P[0];p.phase=3;recomputeMods(p);for(const r of R4)p.res[r]=20000;const tc=blds.find(b=>b.o===0&&b.type==='tc');
    const ok=techOk(p,'renaissance');tc.queue.push({t:'renaissance',p:0});return 'techOk '+ok+' ready '+phaseReady(p,'renaissance')+' count '+phaseCount(p,3)})()`));
  await p.evaluate(() => __boc.fast(2600));
  console.log('phase', await X(`P[0].phase+' '+PHASE[P[0].phase]+' bhp '+P[0].m.bhp`));
  console.log('units', await X(`(()=>{const tc=blds.find(b=>b.o===0&&b.type==='tc');const out=[];for(const t of ['arquebus','arquebus','arquebus','bombard','archer']){const q=freeAround(tc);const u=mkUnit(t,0,q.x,q.y);out.push(t+':'+unitOk(P[0],t)+' atk '+uAtk(u).toFixed(1)+' rng '+uRng(u)+' rate '+uRate(u).toFixed(2))}
    for(let k=0;k<6;k++){const q=freeAround(tc);mkUnit('militia',1,q.x+3,q.y+3)}{const q=freeAround(tc);const t=mkBld('btower',0,q.x-2,q.y);if(t){t.built=1;t.hp=bMaxHp(t)}}
    centerOn(tc.x+2,tc.y+2);cam.z=1.6;return out.join(' | ')})()`));
  for (let k = 0; k < 4; k++) { await p.evaluate(() => __boc.fast(60)); await p.waitForTimeout(250); if (k === 1 && process.argv[2]) await p.screenshot({ path: process.argv[2] }); }
  console.log('fight', await X(`'enemy militia left '+units.filter(u=>u.o===1&&u.type==='militia').length+' projs '+projs.length+' fx '+fx.length`));
  // techs and tower
  console.log('tech', await X(`(()=>{const p=P[0];const r=[];for(const t of ['printing','corned','matchlock','bastion','carto'])r.push(t+':'+techOk(p,t));p.techs.push('corned','matchlock');recomputeMods(p);const u=units.find(u=>u.o===0&&u.type==='arquebus');r.push('after atk '+uAtk(u).toFixed(1)+' rate '+uRate(u).toFixed(2));return r.join(' ')})()`));
  console.log('ui', 1);
  console.log('errors', errs.length, errs.slice(0, 4));
  await b.close();
})();
