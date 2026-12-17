/* v136: computer level switch in the in-game menu. node v136d.js  (server on 8765) */
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); const errs = []; p.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  await p.goto('http://localhost:8765/?seed=5'); await p.waitForTimeout(2000); let pass = 0, fail = 0; const ck = (n, ok, x) => { ok ? pass++ : fail++; console.log((ok ? 'PASS ' : 'FAIL ') + n + (ok ? '' : '  ' + JSON.stringify(x))) };
  const X = c => p.evaluate(c => __boc.X(c), c);
  const start = d => X(`newGame({civ:'english',map:'mainland',size:'s',rivals:2,diff:${d},peace:0,vmode:'conquest',res:'std',pop:200,startAge:0,seasons:0},false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay();paused=false;1`);
  const snap = () => X(`JSON.stringify(P.filter(q=>q.ai&&q.i).map(q=>({d:q.ai.diff,gap:q.ai.gap,wave:q.ai.wave,bonus:q.ai.bonus,nw:q.ai.nextWave-q.ai.t,nr:q.ai.nextRaid>1e8?-1:q.ai.nextRaid-q.ai.t,v0:q.ai.vilT0,pers:q.ai.pers})))`).then(JSON.parse);
  await start(1); await p.evaluate(() => __boc.fast(60)); await p.waitForTimeout(300);
  const n0 = await snap();
  // through the real menu
  await p.click('#menuBtn'); await p.waitForTimeout(200);
  ck('the menu shows Computer level with Normal lit', await p.evaluate(() => !document.querySelector('#diffNow').hidden && document.querySelector('#diffNow .on').dataset.d === '1'));
  await p.click('#diffNow [data-d="0"]'); await p.waitForTimeout(150);
  const e0 = await snap(), sd = await X('S.diff+","+S.diffLo');
  ck('Easy is lit and stored', sd === '0,0' && await p.evaluate(() => document.querySelector('#diffNow .on').dataset.d === '0'), sd);
  ck('every computer is now Easy: slower gathering, smaller waves, no raids', e0.every((a, i) => a.d === 0 && a.bonus === .72 && a.gap > n0[i].gap && a.wave <= n0[i].wave && a.nr === -1 && a.nw > n0[i].nw), { n0, e0 });
  await p.click('#diffNow [data-d="3"]'); await p.waitForTimeout(150);
  const b0 = await snap();
  ck('Brutal: faster, bigger, raids back, nothing launches on the spot', b0.every((a, i) => a.d === 3 && a.bonus === 1.6 && a.gap < n0[i].gap && a.wave >= n0[i].wave && a.nr >= 20 && a.nw >= 20 && a.nw < e0[i].nw), { b0 });
  ck('lowest level used is remembered for the Hard award', await X('S.diffLo') === 0);
  // matches a game started at that level (same style): gap and villager target
  const same = JSON.parse(await X(`JSON.stringify(P.filter(q=>q.ai&&q.i).map(q=>{const s=AIPERS[q.ai.pers];return q.ai.gap===Math.round(140*s.g)&&q.ai.vilT0===Math.round(55*s.v)}))`));
  ck('pace equals a game started on Brutal', same.every(Boolean), same);
  await p.click('#resumeBtn'); const t0 = await X('S.t'); for (let i = 0; i < 12; i++) await p.evaluate(() => __boc.fast(400)); await p.waitForTimeout(400);
  ck('game plays on after the switch', await X('S.t>'+(t0+100)+'&&!S.over&&units.every(u=>isFinite(u.x)&&isFinite(u.y))'), await X('S.t'));
  // save and load keep it
  const sv = await X(`(()=>{const d=saveData();aiSetDiff(1);loadData(JSON.parse(JSON.stringify(d)));return S.diff+","+S.diffLo+","+P.filter(q=>q.ai&&q.i).map(q=>q.ai.diff).join("")})()`);
  ck('a save keeps the level', sv.startsWith('3,0,3'), sv);
  // not offered in a mission, lesson or Last Stand
  const hid = [];
  for (const [n, c] of [['mission', `S.mission={id:'x'}`], ['daily', `S.mission=null;S.daily=1`], ['Last Stand', `S.daily=0;S.stand={}`]]) { await X(c + ';1'); await p.click('#menuBtn'); await p.waitForTimeout(120); hid.push([n, await p.evaluate(() => document.querySelector('#diffNow').hidden && document.querySelector('#diffNowH').hidden), await X('aiSetDiff(0)')]); await p.click('#resumeBtn') }
  ck('hidden and refused in missions, daily and Last Stand', hid.every(h => h[1] === true && h[2] === false), hid);
  console.log('pass', pass, 'fail', fail, 'errs', errs.slice(0, 3)); await b.close();
})();
