const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 760 } }); const errs = [], reqs = []; p.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  p.on('request', r => { const u = r.url(); if (u.includes('/artn/') || u.includes('/art/')) reqs.push(u.includes('/artn/') ? 'n' : 'c') });
  const failed = []; p.on('response', r => { if (r.status() >= 400 && /art/.test(r.url())) failed.push(r.url().split('/').slice(-2).join('/')) });
  await p.goto('http://localhost:8765/?seed=11'); await p.waitForTimeout(3000);
  const X = c => p.evaluate(c => __boc.X(c), c); let pass = 0, fail = 0; const ok = (n, c, x) => { c ? pass++ : fail++; console.log(c ? 'ok  ' : 'FAIL', n, x === undefined ? '' : JSON.stringify(x)) };
  await X(`SETS.look=0;applySets();newGame({civ:'english',map:'coast',size:'s',rivals:1,allies:0,diff:1,peace:900,vmode:'conquest',res:'std',pop:200,seasons:0,startAge:2},false);document.querySelectorAll('.screen').forEach(s=>s.hidden=true);beginPlay();1`);
  await p.evaluate(() => { __boc.X('paused=false'); __boc.fast(10) }); await p.waitForTimeout(3000);
  const c0 = reqs.filter(x => x === 'n').length; ok('classic look loads no repaints', c0 === 0, c0);
  ok('classic has no colour filter', await X(`cv.style.filter===''`));
  reqs.length = 0; await X(`lookSet(1);1`); await p.waitForTimeout(4000);
  const n1 = reqs.filter(x => x === 'n').length; ok('natural look loads repaints mid-game', n1 > 5, n1);
  ok('natural sets the colour filter', await X(`cv.style.filter!==''`));
  ok('setting saved', await X(`SETS.look===1&&JSON.parse(localStorage.getItem(Object.keys(localStorage).find(k=>/set/i.test(k)&&localStorage.getItem(k).includes('look')))||'{}').look===1`).catch(e => false));
  await X(`for(let k=0;k<30;k++)render();1`); ok('units still alive and drawn', await X(`units.length>3`));
  // the settings screen has the switch
  await X(`showSets();1`); await p.waitForTimeout(300); ok('Look switch in Settings', await p.evaluate(() => !!document.querySelector('[data-look]')));
  await p.evaluate(() => { const e = document.querySelector('[data-look="0"]'); e && e.click() }); await p.waitForTimeout(2500);
  ok('clicking Classic switches back', await X(`SETS.look===0&&cv.style.filter===''`));
  reqs.length = 0; await X(`document.querySelectorAll('.screen').forEach(s=>s.hidden=true);paused=false;1`); await p.evaluate(() => __boc.fast(10)); await p.waitForTimeout(3000);
  ok('back in classic: no repaints requested', reqs.filter(x => x === 'n').length === 0);
  // space game in natural look
  await X(`lookSet(1);newGame({civ:'english',map:'mainland',size:'s',rivals:1,allies:0,diff:1,peace:900,vmode:'conquest',res:'std',pop:200,seasons:0,startAge:9,space:1},false);document.querySelectorAll('.screen').forEach(s=>s.hidden=true);beginPlay();1`);
  await p.evaluate(() => { __boc.X('paused=false'); __boc.fast(20) }); await p.waitForTimeout(5000);
  const sp = await X(`S.space?S.space.r.length:0`); ok('space worlds present', sp >= 2, sp);
  if (sp >= 2) { for (let k = 1; k < sp; k++) { await X(`spView(${k});1`).catch(() => 0); await p.waitForTimeout(2500); await X(`for(let j=0;j<10;j++)render();1`) } await X(`spView(0);1`).catch(() => 0); await X(`lookSet(0);1`); await p.waitForTimeout(1500); await X(`spView(1);1`).catch(() => 0); await p.waitForTimeout(2000) }
  ok('no failed art requests', failed.length === 0, failed.slice(0, 5)); ok('no page errors', errs.length === 0, errs.slice(0, 3));
  console.log('RESULT pass', pass, 'fail', fail); await b.close();
})();
