const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 844, height: 390 } });
  await p.goto(`http://localhost:${process.argv[2]}/`); await p.waitForTimeout(3000);
  const X = c => p.evaluate(c => __boc.X(c), c);
  for (const [size, space] of [['m', 0], ['l', 0], ['l', 1]]) {
    await X(`(()=>{newGame({civ:'english',map:'mainland',size:'${size}',rivals:3,allies:0,diff:2,peace:0,vmode:'conquest',res:'std',pop:200,seasons:1,startAge:9,space:${space}},false);document.querySelectorAll('.screen').forEach(s=>s.hidden=true);beginPlay();paused=false;return 1})()`);
    await p.evaluate(() => __boc.fast(100));
    const r = await X(`(()=>{const f=renderGround;let n=0,t=0,full=0;renderGround=function(s,rc){const a=performance.now();f(s,rc);t+=performance.now()-a;n++;if(!rc)full++};const tc=blds.find(b=>b.o===0);const a=performance.now();for(let i=0;i<20;i++)f(S.seed,[tc.x+6,tc.y+6,tc.x+9,tc.y+9]);const one=(performance.now()-a)/20;window.__g=()=>[n,t,full];return [W,one]})()`);
    const t0 = Date.now(); for (let i = 0; i < 12; i++) { await p.evaluate(() => __boc.fast(500)); await p.waitForTimeout(300) }
    const g = await p.evaluate(() => window.__g());
    console.log(size, 'space', space, 'W', r[0], 'one 4x4 patch', r[1].toFixed(1) + 'ms', '| in 5 game-min: patches', g[0], 'total', g[1].toFixed(0) + 'ms', 'full repaints', g[2]);
  }
  await b.close();
})();
