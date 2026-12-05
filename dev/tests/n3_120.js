// The Long Shadow ch.3: place three rigs like a player would (pay, self-build), keep the autopilot off, see when the goal is met
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 844, height: 390 } }); const errs = []; p.on('pageerror', e => errs.push(String(e.stack || e).slice(0, 200)));
  await p.goto('http://localhost:8765/'); await p.waitForTimeout(1500);
  const X = c => p.evaluate(c => __boc.X(c), c); const run = async n => { await p.evaluate(n => { __boc.X('paused=false'); __boc.fast(n) }, n) };
  await X("MISS.find(m=>m.id==='n3').start()"); await p.waitForTimeout(300); await p.evaluate(() => { const g = document.querySelector('#storyGo'); g && g.onclick && g.onclick() }); await p.waitForTimeout(900);
  await X("document.querySelectorAll('.screen').forEach(e=>e.hidden=true);if(typeof beginPlay==='function')beginPlay();paused=false");
  console.log(await X("(()=>{const tc=blds.find(b=>b.o===0&&b.type==='tc');let n=0;const res=JSON.stringify(P[0].res);for(let k=0;k<5;k++){let s=null,bd=1e9;for(let y=6;y<H-6;y++)for(let x=6;x<W-6;x++){if(!canPlace('oilrig',x,y,0,false))continue;const d=Math.hypot(x-tc.x,y-tc.y);if(d<bd){bd=d;s={x,y}}}if(!s||!afford(P[0],B.oilrig.cost))break;pay(P[0],B.oilrig.cost);mkBld('oilrig',0,s.x,s.y,false);n++}return 'rigs placed '+n+' start res '+res})()"));
  for (let k = 0; k < 40; k++) { await run(800); const r = await X("'t'+Math.round(S.t)+' rigs '+blds.filter(b=>b.o===0&&b.type==='oilrig'&&b.built>=1).length+' oil '+Math.round(P[0].res.oil||0)+' mil '+units.filter(u=>u.o===0&&isMil(u)).length+' foe ships near rigs '+units.filter(u=>u.o===1&&u.nav).length+' run '+running+(running?'':' '+document.querySelector('#endTitle').textContent)"); if (k % 4 === 0 || /false/.test(r)) console.log(r); if (/false/.test(r)) break }
  console.log('errs', errs.length, errs[0] || ''); await b.close();
})();
