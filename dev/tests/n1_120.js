// The Long Shadow ch.1 played as intended: drone finds the silo, command post strikes it
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 844, height: 390 } }); const errs = []; p.on('pageerror', e => errs.push(String(e.stack || e).slice(0, 200)));
  await p.goto('http://localhost:8765/'); await p.waitForTimeout(1500);
  const X = c => p.evaluate(c => __boc.X(c), c); const run = async n => { await p.evaluate(n => { __boc.X('paused=false'); __boc.fast(n) }, n) };
  await X("MISS.find(m=>m.id==='n1').start()"); await p.waitForTimeout(300); await p.evaluate(() => { const g = document.querySelector('#storyGo'); g && g.onclick && g.onclick() }); await p.waitForTimeout(900);
  await X("document.querySelectorAll('.screen').forEach(e=>e.hidden=true);if(typeof beginPlay==='function')beginPlay();paused=false");
  console.log(await X("(()=>{const s=ents.get(S.mission.silo);const d=units.filter(u=>u.o===0&&u.type==='drone');for(const u of d){u.task={k:'move',x:s.x+1.5,y:s.y+1.5};u.path=null}return 'silo '+(s?s.x+','+s.y+' hp '+s.hp:'none')+' drones '+d.length+' cmdpost '+blds.filter(b=>b.o===0&&b.type==='cmdpost').length+' gold '+Math.round(P[0].res.gold)+' seen '+explored[s.y*W+s.x]})()"));
  for (let k = 0; k < 60; k++) { await run(200);
    const r = await X("(()=>{const s=ents.get(S.mission.silo),cp=blds.find(b=>b.o===0&&b.type==='cmdpost');if(!s)return 'silo gone run '+running+' '+document.querySelector('#endTitle').textContent;let c='';if(!vis[s.y*W+s.x]&&cp&&callIn(cp,'sat',s.x+1.5,s.y+1.5))c+='sat ';if(vis[s.y*W+s.x]&&cp){if(callIn(cp,'air',s.x+1.5,s.y+1.5))c+='air ';if(callIn(cp,'art',s.x+1.5,s.y+1.5))c+='art '}return 't'+Math.round(S.t)+' silo hp '+Math.round(s.hp)+' vis '+vis[s.y*W+s.x]+' drones '+units.filter(u=>u.o===0&&u.type==='drone').length+' called '+c+' gold '+Math.round(P[0].res.gold)+' run '+running})()");
    if (k % 3 === 0 || /gone|false/.test(r)) console.log(r); if (/gone|run false/.test(r)) break }
  console.log('errs', errs.length, errs[0] || ''); await b.close();
})();
