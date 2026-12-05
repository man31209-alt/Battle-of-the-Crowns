// tap a resource with nothing selected: a card says what it is and how much is left
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 844, height: 390 }, deviceScaleFactor: 2, hasTouch: true });
  const errs = []; p.on('pageerror', e => errs.push(String(e.stack || e).slice(0, 300)));
  await p.goto('http://localhost:8765/'); await p.waitForTimeout(1500);
  const X = c => p.evaluate(c => __boc.X(c), c);
  await X("newGame({civ:'english',map:'mainland',size:'s',rivals:1,allies:0,diff:0,peace:1,vmode:'conquest',res:'std',pop:200,seasons:0,nofog:1,startAge:3},false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay();paused=false;S.peace=99999");
  for (const t of [2, 1, 3, 4, 6]) {
    const r = await X("(()=>{const tc=blds.find(b=>b.o===0&&b.type==='tc');let best=-1,bd=1e9;for(let i=0;i<W*H;i++)if(resT[i]===" + t + "){const d=Math.hypot(i%W-tc.x,((i/W)|0)-tc.y);if(d<bd){bd=d;best=i}}if(best<0)return null;const x=best%W+.5,y=((best/W)|0)+.5;cam.z=1.3;const q=PJ(x,y,0);cam.x=q[0]-VW/2/cam.z;cam.y=q[1]-VH/2/cam.z;sel=[];return {i:best,a:resA[best]}})()");
    if (!r) { console.log('type', t, 'none on map'); continue }
    await p.waitForTimeout(250);
    await X("(()=>{sel=[];tap(VW/2,VH/2+" + (t === 1 ? 0 : 0) + ",'smart',false);renderPanel()})()"); await p.waitForTimeout(250);
    const txt = await p.evaluate(() => { const e = document.querySelector('#panel'); return e && !e.hidden ? e.textContent.replace(/\s+/g, ' ').slice(0, 220) : 'HIDDEN' });
    console.log('type', t, 'amount', r.a, '->', txt);
    if (t === 2) await p.screenshot({ path: '/tmp/claude-0/sp/res120.png' });
  }
  // tapping empty ground closes it; selecting a villager and tapping gold still gathers
  await X("(()=>{const tc=blds.find(b=>b.o===0&&b.type==='tc');const q=PJ(tc.x-6,tc.y-6,0);cam.x=q[0]-VW/2/cam.z;cam.y=q[1]-VH/2/cam.z})()");
  console.log('pick before', await X("resPick"), 'after tap elsewhere', await X("(()=>{let i=((toWorld(VW/2,VH/2).y|0)*W+(toWorld(VW/2,VH/2).x|0));const had=resT[i];tap(VW/2,VH/2,'smart',false);renderPanel();return resPick+' (tile res '+had+') hidden '+document.querySelector('#panel').hidden})()"));
  console.log(await X("(()=>{const v=units.find(u=>u.o===0&&u.type==='villager');let best=-1,bd=1e9;for(let i=0;i<W*H;i++)if(resT[i]===2){const d=Math.hypot(i%W-v.x,((i/W)|0)-v.y);if(d<bd){bd=d;best=i}}const x=best%W+.5,y=((best/W)|0)+.5;const q=PJ(x,y,0);cam.x=q[0]-VW/2/cam.z;cam.y=q[1]-VH/2/cam.z;sel=[v.id];tap(VW/2,VH/2,'smart',false);return 'villager task '+JSON.stringify(v.task&&{k:v.task.k,rt:v.task.rt})+' resPick '+resPick})()"));
  console.log('errs', errs.length, errs[0] || ''); await b.close();
})();
