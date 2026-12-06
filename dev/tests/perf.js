const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 900, height: 420 } }); p.on('pageerror', e => console.log('ERR', String(e).slice(0, 200)));
  await p.goto('http://localhost:8765/'); await p.waitForTimeout(3000); const X = c => p.evaluate(c => __boc.X(c), c);
  for (const sz of (process.argv[2] || 's,m,l').split(',')) { for (const map of (process.argv[3]||'mainland').split(',')) {
    const t0 = Date.now(); await X(`newGame({civ:'english',map:'${map}',size:'${sz}',rivals:${process.argv[4]||3},allies:0,diff:1,peace:0,vmode:'conquest',res:'std',pop:200,seasons:1},false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay();paused=false`); const gen = Date.now() - t0;
    const t1 = Date.now(); await p.evaluate(() => __boc.fast(20 * 60 * 6)); const sim = Date.now() - t1;
    await p.waitForTimeout(500); const fr = await p.evaluate(() => new Promise(r => { let n = 0; const t = performance.now(); const f = () => { if (++n >= 40) r((performance.now() - t) / 40); else requestAnimationFrame(f) }; requestAnimationFrame(f) }));
    console.log(sz, map, 'W', await X('W'), 'gen ms', gen, 'sim 6min ms', sim, 'frame ms', fr.toFixed(1), 'units', await X('units.length'), 'ground', await X('groundCv.width'), 'starts', await X(`blds.filter(b=>b.type==='tc').map(b=>b.x+','+b.y).join(' ')`)) } }
  await b.close() })();
