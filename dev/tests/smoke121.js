const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 844, height: 390 } }); const errs = []; p.on('pageerror', e => errs.push(String(e.stack || e).slice(0, 400)));
  await p.goto('http://localhost:8765/'); await p.waitForTimeout(1500);
  const X = c => p.evaluate(c => __boc.X(c), c); const run = async n => { await p.evaluate(n => { __boc.X('paused=false'); __boc.fast(n) }, n) };
  for (const [map, age, extra] of [['mainland', 9, ''], ['islands', 7, ''], ['highlands', 1, ",vmode:'ctf'"], ['mainland', 0, ',nomad:1']]) {
    await X("newGame({civ:'persians',map:'" + map + "',size:'s',rivals:2,allies:0,diff:1,peace:0,vmode:'conquest',res:'high',pop:200,seasons:1,nofog:1,startAge:" + age + extra + "},false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay();paused=false");
    for (let k = 0; k < 6; k++) await run(600);
    console.log(map, age, extra, await X("JSON.stringify({t:Math.round(S.t),u:units.length,b:blds.length,caves:(S.v121.caves||[]).map(c=>c.k).join(','),flags:(S.v121.flags||[]).length,tc:blds.filter(b=>b.type==='tc').map(b=>b.o+':'+b.built.toFixed(1)).join(' '),run:running,chip:(document.querySelector('#x21Chip')||{}).textContent})"), 'errs', errs.length, errs[0] || '');
  }
  await b.close();
})();
