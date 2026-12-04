const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({viewport:{width:844,height:390}});await p.goto('http://localhost:8765/'); await p.waitForTimeout(1500);
  const X = c => p.evaluate(c => __boc.X(c), c);
  await X(`MISS.find(m=>m.id==='space').start()`);await p.waitForTimeout(2500);
  console.log(await X(`(()=>{const tc=blds.find(b=>b.o===0&&b.type==='tc');const s=aiSpot(0,'wonder',tc.x,tc.y,5,30);const vs=units.filter(u=>u.o===0&&U[u.type].tag==='vil');const r=JSON.stringify(P[0].res);if(!s||!afford(P[0],B.wonder.cost))return 'cannot start: spot '+JSON.stringify(s)+' res '+r+' vils '+vs.length;pay(P[0],B.wonder.cost);const w=mkBld('wonder',0,s[0],s[1],false);window._w=w.id;sel=vs.slice(0,8).map(u=>u.id);assignBuild(vs.slice(0,8),[w.id]);return 'started with 8 of '+vs.length+' villagers, res '+r})()`));
  for(let k=0;k<60;k++){await p.evaluate(()=>{__boc.X('paused=false');__boc.fast(400)});const r=await X(`(()=>{const w=ents.get(window._w),e=blds.find(b=>b.o===1&&b.type==='wonder');return 't'+Math.round(S.t)+' mine '+(w?Math.round(w.built*100):'x')+'% rival '+(e?Math.round(e.built*100)+'%':'none')+' run '+running+(running?'':' '+document.querySelector('#endTitle').textContent+': '+document.querySelector('#endSub').textContent.slice(0,50))})()`);if(k%6===5||/false/.test(r))console.log(r);if(/false/.test(r))break}
  await b.close()})();
