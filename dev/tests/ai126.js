// does the computer reach the Robotic age, research the new techs and build great machines by itself?
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); const errs = []; p.on('pageerror', e => errs.push(String(e.stack || e).slice(0, 300)));
  await p.goto('http://localhost:8765/'); await p.waitForTimeout(3500);
  const X = c => p.evaluate(c => __boc.X(c), c); const run = n => p.evaluate(n => { __boc.X('paused=false'); __boc.fast(n) }, n);
  const game = (o) => X(`newGame(Object.assign({civ:'english',map:'mainland',size:'s',rivals:2,allies:0,diff:3,peace:99,vmode:'conquest',res:'high',pop:200,seasons:0},${JSON.stringify(o || {})}),false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay();paused=false;1`);
  const st = `JSON.stringify(P.filter(q=>q.i).map(q=>({ph:q.phase,alive:q.alive,nt:['aitarget','reactive','automation'].filter(t=>q.techs.includes(t)),boss:units.filter(u=>u.o===q.i&&U[u.type].boss).map(u=>u.type),bots:['robot','robodog','ugv','ucav'].map(t=>units.filter(u=>u.o===q.i&&u.type===t).length),gold:Math.round(q.res.gold)})))+' t'+Math.round(S.t)+' seen '+JSON.stringify(window.SEEN||{})`;
  const top = `(()=>{window.SEEN=window.SEEN||{};for(const u of units)if(u.o&&U[u.type].boss)SEEN[u.type]=1;for(const q of P)if(q.i){for(const r of ['food','wood','gold','stone'])if(q.res[r]<6000)q.res[r]=6000;if(q.res.oil!=null)q.res.oil=Math.max(q.res.oil,600)}for(const u of units.slice())if(u.o===0&&u.type!=='villager')0;P[0].res.food=9999})()`;
  for (const [sa, n] of [[3, 8], [9, 12]]) {
    await game({ startAge: sa }); console.log('--- start age', sa);
    for (let i = 0; i < n; i++) { await X(top); await run(1200); await X(top); if (i % 2 === 1 || i === n - 1) console.log(await X(st)); if (!(await X('running'))) { console.log('ended'); break } }
  }
  console.log('errs', errs.length, errs[0] || ''); await b.close();
})();
