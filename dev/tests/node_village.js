const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({viewport:{width:844,height:390},deviceScaleFactor:2}); const errs=[];
  p.on('pageerror', e => errs.push(String(e.stack||e).slice(0,300)));
  await p.goto('http://localhost:8765/'); await p.waitForTimeout(1500);
  const X = c => p.evaluate(c => __boc.X(c), c);
  for(const [age,civ,tag] of [[0,'japanese','a'],[7,'english','b']]){
   await X(`newGame({civ:'${civ}',map:'mainland',size:'s',rivals:1,diff:0,peace:600,vmode:'conquest',res:'high',pop:200,startAge:${age},nofog:1,quick:1,seasons:0,wild:true},false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay()`);
   console.log(await X(`(()=>{const v=(S.sites||[]).filter(s=>s.kind==='village');if(!v.length)return 'no villages';window._v=v[0];cam.z=1.5;centerOn(v[0].x+2,v[0].y+2);paused=true;return JSON.stringify(v.map(s=>[s.x,s.y,s.o]))})()`));
   await p.waitForTimeout(1500);await p.screenshot({path:'vil100_'+tag+'0.png'});
   await X(`window._v.o=0;window._v.cp=0`);await p.waitForTimeout(1500);await p.screenshot({path:'vil100_'+tag+'1.png'});}
  console.log('errs',errs.length,errs.slice(0,3).join('|')); await b.close();
})();
