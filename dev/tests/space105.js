const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({viewport:{width:844,height:390}});const errs=[];p.on('pageerror', e => errs.push(String(e.stack||e).slice(0,300)));await p.goto('http://localhost:8765/'); await p.waitForTimeout(1500);
  const X = c => p.evaluate(c => __boc.X(c), c);
  await X(`MISS.find(m=>m.id==='space').start()`);await p.waitForTimeout(2500);
  for(let k=0;k<70;k++){await p.evaluate(()=>{__boc.X('if(typeof dipQ!=="undefined"&&dipQ&&!document.querySelector("#dipScr").hidden){const q=dipQ;dipQ=null;document.querySelector("#dipScr").hidden=true;q.no&&q.no()};paused=false');if(!window._inv){window._inv=1}__boc.X('for(const u of units)if(u.o===0)u.hp=uMaxHp(u);for(const b of blds)if(b.o===0)b.hp=bMaxHp(b)');__boc.fast(600)});
   const r=await X(`(()=>{const q=P[1],w=blds.find(b=>b.o===1&&b.type==='wonder');return 't'+Math.round(S.t)+' rival res '+['food','wood','stone','gold'].map(k=>k[0]+Math.round(q.res[k])).join(' ')+' u'+units.filter(u=>u.o===1).length+' vil'+units.filter(u=>u.o===1&&U[u.type].tag==='vil').length+' wonder '+(w?Math.round(w.built*100)+'%':'none')+' me u'+units.filter(u=>u.o===0).length+' run '+running+(running?'':' '+document.querySelector('#endTitle').textContent+': '+document.querySelector('#endSub').textContent.slice(0,60))})()`);
   if(k%4===3||/run false/.test(r))console.log(r);if(/run false/.test(r))break}
  console.log('errs',errs.length); await b.close()})();
