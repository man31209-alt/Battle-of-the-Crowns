const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();const p = await b.newPage({ viewport: { width: 844, height: 390 } });
  const errs = [];p.on('pageerror', e => errs.push((e.stack || String(e)).slice(0, 300)));
  await p.goto('http://localhost:8765/');await p.waitForTimeout(1500);
  const X = c => p.evaluate(c => __boc.X(c), c);
  await X(`newGame({civ:'english',map:'coast',size:'m',rivals:2,diff:2,peace:0,vmode:'conquest',res:'high',pop:200,seasons:0},false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay()`);
  await p.waitForTimeout(800);
  for (let k = 0; k < 14; k++) {
    await X(`for(const q of P)if(q.ai){if(S.t>300&&q.phase<9){q.phase=9;for(const t of PHASE_UP)if(!q.techs.includes(t))q.techs.push(t);recomputeMods(q)}for(const r of R4)q.res[r]+=3000}`);
    await p.evaluate(() => __boc.fast(3000));
    console.log(await X(`Math.round(S.t/60)+'min '+P.filter(q=>q.ai).map(q=>{const c={};for(const u of units)if(u.o===q.i&&U[u.type].ph>=8)c[u.type]=(c[u.type]||0)+1;return 'P'+q.i+' ph'+q.phase+' af'+blds.filter(b=>b.o===q.i&&b.type==='airfield').length+' fac'+blds.filter(b=>b.o===q.i&&b.type==='factory').length+' rad'+blds.filter(b=>b.o===q.i&&b.type==='radar').length+' sam'+blds.filter(b=>b.o===q.i&&b.type==='sam').length+' '+JSON.stringify(c)}).join(' | ')+' planesBusy '+units.filter(u=>u.air&&u.task).length+'/'+units.filter(u=>u.air).length+' myBlds '+blds.filter(b=>b.o===0).length`));
  }
  console.log('errors', errs.length, errs.slice(0, 3));await b.close();
})();
