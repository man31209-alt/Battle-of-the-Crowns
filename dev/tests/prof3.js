const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 844, height: 390 } });
  await p.goto(`http://localhost:${process.argv[2]}/`); await p.waitForTimeout(3000);
  const X = c => p.evaluate(c => __boc.X(c), c);
  const size = process.argv[3] || 'l';
  await X(`(()=>{newGame({civ:'english',map:'mainland',size:'${size}',rivals:3,allies:0,diff:2,peace:0,vmode:'conquest',res:'std',pop:200,seasons:1,startAge:9,space:1},false);document.querySelectorAll('.screen').forEach(s=>s.hidden=true);beginPlay();return 1})()`);
  const names = (process.argv[4] || 'saveData,spGenWorld,loadData,renderGround,computeFog,computeTerritory,makeIcons,setupHudIcons,makeNoise,defineEdges,spaceEmbed,spUse,calcPop,eraSweep').split(',');
  await X(`(()=>{window.__T={};${names.map(n => `try{const f=${n};${n}=function(){const a=performance.now();try{return f.apply(this,arguments)}finally{const t=window.__T['${n}']||(window.__T['${n}']=[0,0]);t[0]+=performance.now()-a;t[1]++}}}catch(e){window.__T['${n}']='x '+e.message}`).join(';')};return 1})()`);
  const r = await p.evaluate(() => { __boc.X('paused=false'); const a = performance.now(); __boc.fast(100); return [performance.now() - a, __boc.X('W'), window.__T] });
  console.log('total', r[0].toFixed(0), 'W', r[1]); for (const k in r[2]) console.log(k.padEnd(18), typeof r[2][k] === 'string' ? r[2][k] : r[2][k][0].toFixed(0) + 'ms x' + r[2][k][1]);
  await b.close();
})();
