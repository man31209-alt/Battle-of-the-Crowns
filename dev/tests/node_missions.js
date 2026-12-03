const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({viewport:{width:844,height:390},deviceScaleFactor:2,hasTouch:true}); const errs=[];
  p.on('pageerror', e => errs.push(String(e.stack||e).slice(0,300)));
  await p.goto('http://localhost:8765/'); await p.waitForTimeout(1200);
  const X = c => p.evaluate(c => __boc.X(c), c);
  for(const id of ['line','drop','space']){
    await X(`MISS.find(m=>m.id==='${id}').start()`); await p.waitForTimeout(2500);
    console.log(id, await X(`JSON.stringify({m:S.mission,ph:P.map(p=>p.phase),mine:blds.filter(b=>b.o===0).length,foe:blds.filter(b=>b.o===1).length,u0:units.filter(u=>u.o===0).length,u1:units.filter(u=>u.o===1).length,tr:blds.filter(b=>b.type==='trench').length,w:blds.filter(b=>b.type==='wire').length,mf:blds.filter(b=>b.type==='minefield').length,tp:units.filter(u=>u.type==='transport').length})`));
    await X(`(()=>{const tc=blds.find(b=>b.o===${id==='drop'?1:0}&&b.type==='tc');cam.z=${id==='line'?0.62:0.7};centerOn(tc.x+2,tc.y+2);if('${id}'==='drop'){S.opts.nofog=1}})()`);
    await p.waitForTimeout(600); await p.screenshot({path:'miss_'+id+'_a.png'});
    await X(`S.speed=1;window.__f=1`); 
    // fast-forward ~4 game minutes
    await X(`(()=>{for(let i=0;i<${id==='line'?5400:2400};i++){tick&&tick()}})()`).catch(e=>console.log('ff err',String(e).slice(0,200)));
    await p.waitForTimeout(1500);
    console.log(' after', await X(`JSON.stringify({t:Math.round(S.t),m:S.mission&&S.mission.wave,u0:units.filter(u=>u.o===0).length,u1:units.filter(u=>u.o===1).length,over:!running,bar:document.getElementById('tutTxt').textContent+' | '+document.getElementById('tutSub').textContent})`));
    if(id==='line'){await X(`(()=>{const e=units.find(u=>u.o===1);const tc=blds.find(b=>b.o===0&&b.type==='tc');if(e){cam.z=1.1;centerOn((e.x+tc.x+2)/2,(e.y+tc.y+2)/2)}})()`)}
    await p.waitForTimeout(700); await p.screenshot({path:'miss_'+id+'_b.png'});
  }
  console.log('errs',errs.length,errs.slice(0,3).join('|')); await b.close();
})();
