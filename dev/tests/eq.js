const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 844, height: 390 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto(`http://localhost:8765/`); await p.waitForTimeout(3000);
  const X = c => p.evaluate(c => __boc.X(c), c);
  for (const sp of [0, 1]) {
    await X(`(()=>{newGame({civ:'english',map:'continents',size:'l',rivals:3,allies:0,diff:2,peace:0,vmode:'conquest',res:'std',pop:200,seasons:1,startAge:9,space:${sp}},false);document.querySelectorAll('.screen').forEach(s=>s.hidden=true);beginPlay();paused=false;return 1})()`);
    await p.evaluate(() => __boc.fast(3000));
    console.log('space', sp, await X(`(()=>{const a=saveData(1),b=savePack(saveData());a.meta.when=b.meta.when=0;const ja=JSON.stringify(a,Object.keys(a).sort()),jb=JSON.stringify(b,Object.keys(b).sort());let same=1;for(const k in b)if(JSON.stringify(a[k])!==JSON.stringify(b[k])){same=0;console.log(k)}for(const k in a)if(!(k in b))same=0;const t0=performance.now();for(let i=0;i<10;i++)JSON.stringify(saveData(1));const t1=performance.now();for(let i=0;i<10;i++)JSON.stringify(savePack(saveData()));const t2=performance.now();return 'same='+same+' W='+W+' new '+((t1-t0)/10).toFixed(1)+'ms old '+((t2-t1)/10).toFixed(1)+'ms units '+units.length+' size '+JSON.stringify(a).length})()`));
  }
  console.log('errs', errs.slice(0, 3)); await b.close();
})();
