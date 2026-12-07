const { chromium } = require('playwright');
(async () => {
  const mode = process.argv[2] || 'doze';
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
  await p.goto('http://localhost:8765/'); await p.waitForTimeout(3500);
  const X = c => p.evaluate(c => __boc.X(c), c);
  await X(`newGame({civ:'english',map:'mainland',size:'m',rivals:1,allies:0,diff:1,peace:99,vmode:'conquest',res:'std',pop:200,seasons:0,startAge:9},false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay();paused=false;for(const r in P[0].res)P[0].res[r]=99999;1`);
  await p.waitForTimeout(1500);
  const cdp = await p.context().newCDPSession(p); await cdp.send('Profiler.enable');
  await p.evaluate(() => { window.LT = []; new PerformanceObserver(l => { for (const e of l.getEntries()) LT.push(Math.round(e.duration)) }).observe({ entryTypes: ['longtask'] }) });
  let r;
  if (mode === 'doze') r = await X(`(()=>{const tc=blds.find(b=>b.o===0&&b.type==='tc');let best=null,bd=1e9;for(let y=4;y<H-4;y++)for(let x=4;x<W-4;x++){let n=0;for(let yy=y-3;yy<=y+3;yy++)for(let xx=x-3;xx<=x+3;xx++)if(resT[yy*W+xx]===1)n++;if(n<30)continue;const d=Math.hypot(x-tc.x,y-tc.y);if(d<bd){bd=d;best={x,y}}}const f=freeAround(tc);const us=[];for(let k=0;k<(${process.argv[3] || 1});k++){const u=mkUnit('dozer',0,f.x+k,f.y);us.push(u)}for(const u of us){u.task={k:'move',x:best.x+.5,y:best.y+.5};u.path=null}centerOn(best.x,best.y);window.DZ=us.map(u=>u.id);return [best,bd]})()`).catch(e => String(e));
  if (mode === 'bridge') r = await X(`(()=>{const tc=blds.find(b=>b.o===0&&b.type==='tc');let best=null,bd=1e9;for(let y=6;y<H-6;y++)for(let x=6;x<W-6;x++){const i=y*W+x;if(ter[i]!==1)continue;if(ter[i-1]===1||block[i-1]||resT[i-1])continue;let n=0;while(n<6&&ter[i+n]===1)n++;if(n>4||ter[i+n]===4||block[i+n])continue;const d=Math.hypot(x-tc.x,y-tc.y);if(d<bd){bd=d;best={x,y,n}}}if(!best)return 'no water';const u=mkUnit('bridgelayer',0,best.x-1.5,best.y+.5);window.DZ=[u.id];centerOn(best.x,best.y);window.BL=best;return [best,bd]})()`).catch(e => String(e));
  console.log('setup', JSON.stringify(r));
  await cdp.send('Profiler.start');
  if (mode === 'bridge') { await p.waitForTimeout(3000); console.log('laid', await X(`layBridge(ents.get(DZ[0]),BL.x+.5,BL.y+.5)`).catch(e => String(e))) }
  await p.waitForTimeout(+process.argv[4] || 40000);
  const { profile } = await cdp.send('Profiler.stop');
  const self = {}; const dt = profile.timeDeltas, ids = profile.samples; const byId = {}; for (const n of profile.nodes) byId[n.id] = n;
  for (let i = 0; i < ids.length; i++) { const n = byId[ids[i]]; const k = n.callFrame.functionName + ':' + n.callFrame.lineNumber; self[k] = (self[k] || 0) + dt[i] }
  console.log(Object.entries(self).sort((a, b) => b[1] - a[1]).slice(0, 14).map(e => e[0] + ' ' + Math.round(e[1] / 1000) + 'ms').join('\n'));
  console.log('longtasks', JSON.stringify(await p.evaluate(() => LT.sort((a, b) => b - a).slice(0, 15))), await p.evaluate(() => LT.length));
  console.log(JSON.stringify(await X(`[DZ.map(id=>{const u=ents.get(id);return u?[Math.round(u.x),Math.round(u.y),u.task&&u.task.k]:0})]`).catch(e => String(e))));
  await b.close();
})();
