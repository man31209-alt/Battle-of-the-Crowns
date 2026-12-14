const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); const errs = []; p.on('pageerror', e => errs.push(String(e.stack || e).slice(0, 300)));
  await p.goto('http://localhost:8765/'); await p.waitForTimeout(5000); await p.screenshot({ path: 'title.png' });
  const X = c => p.evaluate(c => __boc.X(c), c); let fails = 0; const ok = (n, v, x) => { if (!v) fails++; console.log((v ? 'ok   ' : 'FAIL ') + n + (v ? '' : '  ' + JSON.stringify(x))) };
  const cards = await p.evaluate(() => [...document.querySelectorAll('#civs [data-c] img')].filter(i => /^data:image\/webp/.test(i.src)).length); ok('title: nation cards show a painted town centre', cards >= 15, cards);
  await X(`newGame(Object.assign({},SETUP,{size:'s',rivals:1,startAge:0}),false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay();paused=false;1`); await p.waitForTimeout(6000);
  const a = JSON.parse(await X(`JSON.stringify([ICON.b_house,ICON.b_barracks,ICON.b_factory,ICON.b_market].map(x=>x.slice(11,15)).concat([picLim()]))`));
  ok('Village age: house and barracks icons are painted, the factory is a plain tile', a[0] === 'webp' && a[1] === 'webp' && a[2] === 'png;' && a[4] === 1, a);
  await X(`P[0].phase=6;1`); await p.waitForTimeout(9000);
  const c = JSON.parse(await X(`JSON.stringify([ICON.b_factory,ICON.b_silo].map(x=>x.slice(11,15)).concat([picLim()]))`));
  ok('Industrial age: the factory icon is now painted, the silo still waits', c[0] === 'webp' && c[1] === 'png;', c);
  await X(`(()=>{const v=units.find(u=>u.o===0&&ud(u).tag==='vil');sel=[v.id];panelDirty=true;lastSig='';renderPanel()})()`); await p.waitForTimeout(500); await p.screenshot({ path: 'menu6.png' });
  await p.evaluate(() => { const b = document.querySelector('#encBtn'); }); await X(`showEnc();1`); await p.waitForTimeout(9000);
  const d = JSON.parse(await X(`JSON.stringify([ICON.b_silo.slice(11,15),ICON.b_hab?ICON.b_hab.slice(11,15):0,picAll])`));
  ok('Encyclopedia: opening it paints every icon', d[0] === 'webp' && d[2] === 1, d);
  console.log('RESULT fails', fails, 'errs', errs); await b.close();
})();
