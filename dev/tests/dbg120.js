const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const [map, ticks] = [process.argv[2] || 'fourcorners', +(process.argv[3] || 14000)];
  const p = await b.newPage({ viewport: { width: 844, height: 390 } }); await p.goto('http://localhost:8765/'); await p.waitForTimeout(1500);
  p.on('pageerror', e => console.log('ERR', String(e.stack || e).slice(0, 300)));
  const X = c => p.evaluate(c => __boc.X(c), c);
  await X("newGame({civ:'english',map:'" + map + "',size:'s',rivals:1,allies:0,diff:2,peace:0,vmode:'conquest',res:'high',pop:200,seasons:1,nofog:1,startAge:9},false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay();paused=false;aiInit(P[0],1);P[0]._auto=1");
  for (let k = 0; k < ticks / 500; k++) { await p.evaluate(() => { __boc.X('paused=false;for(const q of P)for(const r of ["food","wood","gold","stone"])q.res[r]=Math.max(q.res[r],4000)'); __boc.fast(500) });
    const w = await X("JSON.stringify(units.filter(u=>!u.nav&&!u.air&&!u.gar&&!ud(u).amph&&ter[(u.y|0)*W+(u.x|0)]===1&&!(brM&&brM[(u.y|0)*W+(u.x|0)])).map(u=>[u.type,u.o,u.x.toFixed(1),u.y.toFixed(1),u.task&&u.task.k,u.ref,u.lift,u.tun,S.frozen?'ice':'']))"); if (w !== '[]') console.log('WET', k, w) }
  console.log(await X(process.argv[4] || "JSON.stringify(P.map(p=>{const o=p.i;const tl=t=>{const b=blds.find(b=>b.o===o&&b.type===t&&b.built>=1);return b?trainList(b).join(','):'none'};return {res:Object.keys(p.res).map(k=>k+Math.round(p.res[k])).join(' '),pop:p.pop+'/'+p.popCap,saving:p.ai.saving,fac:tl('factory'),air:tl('airfield'),dock:tl('dock'),cogs:units.filter(u=>u.o===o&&u.type==='cog').length,waves:p.ai.waves.size,v:p.ai.v120&&p.ai.v120.n,blds:[...new Set(blds.filter(b=>b.o===o).map(b=>b.type))].join(',')}}))"));
  await b.close();
})();
