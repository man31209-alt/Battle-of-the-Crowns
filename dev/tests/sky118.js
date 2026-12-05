const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 844, height: 390 }, deviceScaleFactor: 2 });
  const errs = []; p.on('pageerror', e => errs.push(String(e.stack || e).slice(0, 300)));
  await p.goto('http://localhost:8765/'); await p.waitForTimeout(1500);
  const X = c => p.evaluate(c => __boc.X(c), c);
  const run = async n => { await p.evaluate(n => { __boc.X('paused=false'); __boc.fast(n) }, n) };
  await X("MISS.find(m=>m.id==='drop').start();document.querySelectorAll('.screen').forEach(e=>e.hidden=true);if(typeof beginPlay==='function')beginPlay();paused=false"); await p.waitForTimeout(600);
  const st = () => X("units.filter(u=>u.o===0&&u.type==='transport').map(u=>(u.fl?u.fl.st:'fly')+' gnd '+(u.gnd||0)+' @'+u.x.toFixed(1)+','+u.y.toFixed(1)+' fuel '+Math.round(u.fuel||0)+' task '+(u.task?u.task.k:'-')).join(' | ')+' airfields '+blds.filter(b=>b.o===0&&b.type==='airfield').map(b=>b._st?b._st.n:'?')");
  await run(40); console.log('start    ', await st());
  await X("(()=>{const a=blds.find(b=>b.o===0&&b.type==='airfield')||blds.find(b=>b.o===0&&b.type==='tc');cam.z=1.2;const q=PJ(a.x+1.5,a.y+2,0);cam.x=q[0]-VW/2/cam.z;cam.y=q[1]-VH/2/cam.z})()"); await p.waitForTimeout(300); await p.screenshot({ path: '/tmp/claude-0/sp/sky118a.png' });
  // paradrop while parked: what happens?
  console.log('drop while parked ->', await X("(()=>{const t=units.find(u=>u.o===0&&u.type==='transport');const n0=units.length;const r=useAbil(t,'paradrop');return r+' new units '+(units.length-n0)+' at '+t.x.toFixed(1)+','+t.y.toFixed(1)})()"));
  // fly both to the enemy town and drop
  console.log(await X("(()=>{const e=blds.find(b=>isEnemy(0,b.o)&&b.type==='tc');for(const t of units.filter(u=>u.o===0&&u.type==='transport')){t.task={k:'move',x:e.x+1.5,y:e.y+5};t.path=null;t.abCd=0}window.__e=e.id;return 'enemy tc at '+e.x+','+e.y})()"));
  for (let k = 0; k < 10; k++) { await run(100); const s = await st(); if (k < 3 || k % 3 === 0) console.log('flying   ', s); if (!/task move/.test(s)) break }
  console.log('drop over target ->', await X("(()=>{P[0].res.food+=2000;P[0].res.gold+=2000;P[0].popCap=200;const out=[];for(const t of units.filter(u=>u.o===0&&u.type==='transport')){const n0=units.length;out.push(useAbil(t,'paradrop')+'/'+(units.length-n0))}return out.join(' ')})()"));
  for (let k = 0; k < 8; k++) { await run(100); const s = await st(); if (k % 2 === 1) console.log('after    ', s) }
  console.log('errs', errs.length, errs[0] || '');
  await b.close();
})();
