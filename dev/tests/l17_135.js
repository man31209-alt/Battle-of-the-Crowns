const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); const errs = []; p.on('pageerror', e => errs.push(String(e.stack || e).slice(0, 300)));
  await p.goto('http://localhost:8765/'); await p.waitForTimeout(1500);
  const X = c => p.evaluate(c => __boc.X(c), c); const run = async n => { await p.evaluate(n => { __boc.X('paused=false'); __boc.fast(n) }, n) };
  await X("MISS.find(m=>m.id==='t17').start()"); await p.waitForTimeout(400); await p.evaluate(() => { const g = document.querySelector('#storyGo'); g && g.onclick && g.onclick() }); await p.waitForTimeout(900);
  await X("document.querySelectorAll('.screen').forEach(e=>e.hidden=true);if(typeof beginPlay==='function')beginPlay();paused=false;1"); await run(20);
  await X("v3b();setTruce(0,1,900);S.v133.nap[1]=S.t+900;1"); const e0 = await X("isEnemy(0,1)"); await run(40);
  const r = JSON.parse(await X("JSON.stringify([S.mission.nap,S.v133.nap[1],isEnemy(0,1),S.mission.step])"));
  console.log(e0, r, (e0 === false && r[0] === 1 && r[1] === 0 && r[2] === true) ? 'ok early pact is noted and set aside' : 'FAIL');
  // jump to the pact step: it should pass at once
  await X("S.mission.step=5;1"); await run(60); const s = await X("S.mission.step"); console.log(s > 5 ? 'ok pact step passes from the earlier signing' : 'FAIL step ' + s, 'errs', errs);
  await b.close();
})();
