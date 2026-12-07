const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); const errs = []; p.on('pageerror', e => errs.push(String(e.stack || e).slice(0, 300)));
  await p.goto('http://localhost:8765/'); await p.waitForTimeout(3500);
  const X = c => p.evaluate(c => __boc.X(c), c); const run = n => p.evaluate(n => { __boc.X('paused=false'); __boc.fast(n) }, n);
  await X(`newGame({civ:'english',map:'mainland',size:'s',rivals:2,allies:0,diff:2,peace:99,vmode:'conquest',res:'high',pop:200,seasons:0,startAge:10},false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay();paused=false;1`);
  for (let i = 0; i < 5; i++) { await run(1200); console.log(await X(`JSON.stringify(P.filter(q=>q.i).map(q=>({ph:q.phase,pop:q.pop,cap:q.popCap,army:units.filter(u=>u.o===q.i&&isMil(u)).length,bots:['robot','robodog','ugv','ucav','titan','bomber'].map(t=>units.filter(u=>u.o===q.i&&u.type===t).length)})))`)) }
  console.log('errs', errs.length, errs[0] || ''); await b.close();
})();
