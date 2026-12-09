const { chromium } = require('playwright');
const port = process.argv[2] || 8766;
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); const errs = []; p.on('pageerror', e => errs.push(String(e.stack || e).slice(0, 300)));
  await p.goto(`http://localhost:${port}/`); await p.waitForTimeout(3500);
  const X = c => p.evaluate(c => __boc.X(c), c); const run = n => p.evaluate(n => { __boc.X('paused=false'); __boc.fast(n) }, n);
  await X(`newGame({civ:'english',map:'mainland',size:'l',rivals:3,allies:0,diff:0,peace:9999,vmode:'conquest',res:'high',pop:200,seasons:1,startAge:9,space:1},false);S.sandbox=true;S.sbx={me:0,ai:0};document.querySelectorAll('.screen').forEach(s=>s.hidden=true);if(!running)beginPlay();paused=false;1`); await run(100);
  const T = async (label, code) => { const t0 = Date.now(); let r; try { r = await Promise.race([X(code), new Promise((_, j) => setTimeout(() => j(new Error('HUNG >60s')), 60000))]) } catch (e) { r = e.message } console.log(label, Date.now() - t0, 'ms', r) };
  const worst = async (label, ms) => console.log(label, 'worst frame', (await p.evaluate(ms => new Promise(r => { let mx = 0, l = performance.now(); const e = l + ms; const f = () => { const t = performance.now(); mx = Math.max(mx, t - l); l = t; if (t > e) r(mx); else requestAnimationFrame(f) }; requestAnimationFrame(f) }), ms)).toFixed(0), 'ms');
  await T('to moon', `(spView(1),S.space.view)`); await worst('on moon', 1500);
  await T('save on the moon, then load', `(save('boc-t1'),load('boc-t1'),S.space.view)`); await worst('after load', 1500);
  await T('to earth (not painted yet)', `(spView(0),S.space.view)`); await worst('on earth', 3000);
  await T('to mars', `(spView(2),S.space.view)`); await worst('on mars', 2000);
  await T('back to earth', `(spView(0),S.space.view)`); await worst('on earth', 1500);
  console.log('errs', errs.slice(0, 5)); await b.close();
})();
