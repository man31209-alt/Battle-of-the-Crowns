const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const errs=[];
  for (const age of [6,7,8,9]) {
  const p = await b.newPage({viewport:{width:844,height:390}});
  p.on('pageerror', e => errs.push('age'+age+' '+String(e.stack||e).slice(0,300)));
  await p.goto('http://localhost:8765/'); await p.waitForTimeout(1200);
  const X = c => p.evaluate(c => __boc.X(c), c);
  await X(`newGame({civ:'english',map:'${age%2?'islands':'mainland'}',size:'s',rivals:2,diff:2,peace:0,vmode:'conquest',res:'high',pop:200,startAge:${age},quick:1,seasons:1},false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay();aiInit(P[0],2);P[0]._auto=1`);
  if(age>=7) await X(`(()=>{const tc=blds.find(b=>b.o===0&&b.type==='tc');const ok=(x,y)=>{const i=y*W+x;return x>2&&y>2&&x<W-2&&y<H-2&&ter[i]===0&&!block[i]&&!occ[i]&&!resT[i]};let n=0;for(let r=9;r<16&&n<12;r++)for(let k=0;k<20&&n<12;k++){const a=k/20*6.283,x=Math.round(tc.x+2+Math.cos(a)*r),y=Math.round(tc.y+2+Math.sin(a)*r);if(ok(x,y)){mkBld(['wire','trench','rail',${age>=8?"'minefield'":"'wire'"}][n%4],0,x,y,true);n++}}roadSync()})()`);
  for(let k=0;k<6;k++) await p.evaluate(()=>{__boc.X('paused=false');__boc.fast(500)});
  const SIG=`JSON.stringify({t:Math.round(S.t),u:units.length,b:blds.length,ph:P.map(p=>p.phase),res:P.map(p=>R4.map(r=>Math.round(p.res[r])).join('/')+'/'+Math.round(p.res.oil||0)),types:[...new Set(blds.map(b=>b.type))].sort().join(','),civN:P.map(p=>p.civN||''),fuel:units.filter(u=>u.fuel!=null).length,rail:roadM?Array.from(roadM).filter(v=>v===2).length:0,mines:blds.filter(b=>b.type==='minefield').length,techs:P.map(p=>p.techs.length)})`;
  const a=await X(SIG); await X('save()'); const ok=await X('load()'); const c=await X(SIG);
  console.log('age',age,ok,a===c?'SAME':'DIFF\n '+a+'\n '+c);
  for(let k=0;k<4;k++) await p.evaluate(()=>{__boc.X('paused=false');__boc.fast(500)});
  console.log('  after', await X(`JSON.stringify({t:Math.round(S.t),u:units.length,nan:units.filter(u=>!(u.x===u.x)||!(u.hp===u.hp)||(u.cd!==u.cd)).length,neg:P.filter(p=>R4.some(r=>p.res[r]<0)).length})`));
  await p.close(); }
  console.log('errs',errs.length,errs.slice(0,3).join('|')); await b.close();
})();
