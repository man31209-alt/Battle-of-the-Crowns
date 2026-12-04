const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--disable-background-timer-throttling', '--disable-renderer-backgrounding'] });
  await Promise.all([4,4,4,4,6,7].map(async (age,ix)=>{const p = await b.newPage({viewport:{width:844,height:390}});await p.goto('http://localhost:8765/'); await p.waitForTimeout(1500);
  const X = c => p.evaluate(c => __boc.X(c), c);
  await X(`newGame({civ:'english',map:'fourcorners',size:'s',rivals:1,allies:0,diff:2,peace:0,vmode:'conquest',res:'std',pop:200,seasons:0,nofog:1,startAge:${age}},false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay();paused=false`);
  let r='';for(let k=0;k<72;k++){await p.evaluate(()=>{__boc.X('paused=false');__boc.fast(500)});
    r=await X(`(()=>{const p=P[1],ai=p.ai;const g=units.filter(u=>u.o===1&&U[u.type].tag==='vil'&&u.task&&u.task.k==='gather').length;return 't'+Math.round(S.t)+' run '+running+' docks '+blds.filter(b=>b.o===1&&b.type==='dock').map(d=>d.built.toFixed(1))+' piers '+blds.filter(b=>b.o===1&&b.type==='pier').map(d=>d.built.toFixed(1))+' cogs '+units.filter(u=>u.o===1&&u.type==='cog').map(c=>c.fer?c.fer.st+(c.cargo||[]).length:'?')+' dockWater '+JSON.stringify(ai.dockWater)+' gath '+g+' wood '+Math.round(p.res.wood)+' saving '+ai.saving+' overseas '+ai.overseas+' ph '+p.phase+' mil '+units.filter(u=>u.o===1&&isMil(u)).length})()`);
    if(/run false/.test(r))break;if(k===20||k===45)console.log(ix,age,r)}
  console.log(ix,age,'END',r)}));await b.close()})();
