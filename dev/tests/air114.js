const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 844, height: 390 } });
  const errs = []; p.on('pageerror', e => errs.push(String(e.stack || e).slice(0, 300)));
  await p.goto('http://localhost:8765/'); await p.waitForTimeout(1500);
  const X = c => p.evaluate(c => __boc.X(c), c);
  const map = process.argv[2] || 'mainland';
  await X("newGame({civ:'english',map:'" + map + "',size:'s',rivals:1,allies:0,diff:2,peace:0,vmode:'conquest',res:'high',pop:200,seasons:0,nofog:1,startAge:8},false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay();paused=false");
  // give the computer an airfield and a transport plane beside its town
  console.log(await X("(()=>{const tc=blds.find(b=>b.o===1&&b.type==='tc');const s=aiSpot(1,'airfield',tc.x,tc.y,4,14);if(!s)return 'no spot';mkBld('airfield',1,s[0],s[1],true);const u=mkUnit('transport',1,s[0]+1.5,s[1]+1.5);P[1].res.food=5000;P[1].res.gold=5000;P[1].popCap=Math.max(P[1].popCap,80);return 'airfield at '+s+' plane '+u.id+' phase '+P[1].phase})()"));
  let first = null;
  for (let k = 0; k < 30; k++) {
    await p.evaluate(() => { __boc.X('paused=false'); __boc.fast(200) });
    const r = await X("(()=>{const t=units.find(u=>u.o===1&&u.type==='transport');const my=blds.find(b=>b.o===0&&b.type==='tc');const near=my?units.filter(u=>u.o===1&&!u.air&&!u.nav&&Math.hypot(u.x-my.x-2,u.y-my.y-2)<9).length:-1;return JSON.stringify({t:Math.round(S.t),run:running,drops:P[1].ai.drops||0,plane:t?t.x.toFixed(0)+','+t.y.toFixed(0)+' '+(t.task?t.task.k:'-')+' fuel '+Math.round(t.fuel||0)+' rtb '+(t.rtb||0):'gone',near,over:P[1].ai.overseas,food:Math.round(P[1].res.food)})})()");
    await X('P[1].res.food=3000;P[1].res.gold=3000'); const j = JSON.parse(r); if (j.drops && !first) { first = j.t; await p.screenshot({ path: '/tmp/claude-0/sp/air114.png' }) }
    if (k % 4 === 0 || !j.run) console.log(r);
    if (!j.run || j.drops >= 4) { console.log('END', r); break }
  }
  console.log('first drop at', first, 'errs', errs.length, errs[0] || '');
  await b.close();
})();
