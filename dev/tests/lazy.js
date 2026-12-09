const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 844, height: 390 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto(`http://localhost:8765/`); await p.waitForTimeout(3000);
  const X = c => p.evaluate(c => __boc.X(c), c);
  const start = sp => X(`(()=>{newGame({civ:'english',map:'continents',size:'l',rivals:3,allies:0,diff:2,peace:3000,vmode:'conquest',res:'std',pop:200,seasons:0,startAge:9,space:${sp}},false);document.querySelectorAll('.screen').forEach(s=>s.hidden=true);beginPlay();paused=false;return 1})()`);
  const sum = `(()=>{const g=groundCv.getContext('2d'),w=groundCv.width,d=g.getImageData(0,0,w,w).data;let s=0;for(let i=0;i<d.length;i+=97)s+=d[i];return [w,s]})()`;
  // non-space: groundAll repaints gradually to (nearly) the same picture
  await start(0); await p.waitForTimeout(1500);
  const a = await X(sum); await X(`(groundAll(),gLazy?gLazy.q.length:-1)`).then(v => console.log('queued blocks', v));
  let left = 1, t0 = Date.now(); while (left > 0 && Date.now() - t0 < 60000) { await p.waitForTimeout(500); left = await X(`gLazy?gLazy.q.length:0`) }
  const a2 = await X(sum); console.log('non-space before/after', a, a2, 'took', Date.now() - t0, 'ms', 'diff', (Math.abs(a[1] - a2[1]) / a[1] * 100).toFixed(3) + '%');
  // vein event marks a patch
  console.log('vein', await X(`(()=>{const n0=groundRc.length;const f=renderGround;let full=0;renderGround=function(s,rc){if(!rc)full++;return f(s,rc)};const src=String(typeof randomEvent==='function'?'has':'no');return src+' '+full})()`));
  // space
  await start(1); await p.waitForTimeout(800); const e0 = await X(sum);
  await p.evaluate(() => __boc.fast(100)); await p.waitForTimeout(800);
  const e1 = await X(sum); console.log('earth before/after embed', e0, e1, 'space', await X('!!S.space'));
  await p.screenshot({ path: 'lazy_earth.png' });
  await X(`(spView(1),1)`); await p.waitForTimeout(250); await p.screenshot({ path: 'lazy_moon0.png' }); console.log('moon queue at 250ms', await X(`spGcv(1).q.length`));
  t0 = Date.now(); left = 1; while (left > 0 && Date.now() - t0 < 90000) { await p.waitForTimeout(500); left = await X(`(spGcv(1).q||[]).length`) }
  console.log('moon painted in', Date.now() - t0, 'ms'); const m1 = await X(sum); await p.screenshot({ path: 'lazy_moon1.png' });
  await X(`(()=>{const e=spGcv(1);e.ok=0;spUse(1);return 1})()`); const m2 = await X(sum); console.log('moon lazy vs one-go', m1, m2, (Math.abs(m1[1] - m2[1]) / m2[1] * 100).toFixed(3) + '%');
  await X(`(spView(0),1)`); await p.waitForTimeout(500); const e2 = await X(sum); console.log('earth again', e2);
  // save/load round trip on the space map
  console.log('save', await X(`save()`), 'load', await X(`load()`), 'W', await X('W')); await p.waitForTimeout(1500); await p.screenshot({ path: 'lazy_loaded.png' });
  console.log('errs', errs.slice(0, 3)); await b.close();
})();
