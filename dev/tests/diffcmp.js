// how do the difficulty levels compare? the player does nothing; we log the computer's growth and when it attacks
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const out = [];
  for (const diff of [0, 1, 2]) for (const seed of [7, 11]) {
    const p = await b.newPage({ viewport: { width: 900, height: 600 } }); await p.goto('http://localhost:8765/?seed=' + seed); await p.waitForTimeout(2000);
    const X = c => p.evaluate(c => __boc.X(c), c); const run = n => p.evaluate(n => { __boc.X('paused=false'); __boc.fast(n) }, n);
    await X(`newGame({civ:'english',map:'mainland',size:'m',rivals:1,diff:${diff},peace:0,vmode:'conquest',res:'std',pop:200,startAge:0,seasons:0},false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay();paused=false;1`);
    const row = { diff, seed, first: null, fell: null, at: {} };
    for (let m = 1; m <= 40; m++) {
      await run(1200); await X(`try{$('#dipScr').hidden=true;dipQ=null}catch(e){};1`);
      const s = JSON.parse(await X(`(()=>{const q=P[1],tc=blds.find(b=>b.o===0&&b.type==='tc');const army=units.filter(u=>u.o===1&&isMil(u)).length;const near=tc?units.filter(u=>u.o===1&&isMil(u)&&Math.hypot(u.x-tc.x,u.y-tc.y)<14).length:0;return JSON.stringify({ph:q.phase,army,vil:units.filter(u=>u.o===1&&ud(u).tag==='vil').length,bl:blds.filter(b=>b.o===1).length,near,tc:!!tc,run:running})})()`));
      if (row.first == null && s.near >= 3) row.first = m; if (row.fell == null && (!s.tc || !s.run)) row.fell = m;
      if ([10, 20, 30, 40].includes(m)) row.at[m] = `age ${s.ph} army ${s.army} vil ${s.vil} bld ${s.bl}`;
      if (row.fell != null && m >= row.fell + 1) break;
    }
    out.push(row); console.log(JSON.stringify(row)); await p.close();
  }
  await b.close();
})();
