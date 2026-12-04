const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({viewport:{width:844,height:390}});const errs=[];p.on('pageerror', e => errs.push(String(e.stack||e).slice(0,300)));await p.goto('http://localhost:8765/'); await p.waitForTimeout(1500);
  const X = c => p.evaluate(c => __boc.X(c), c);
  await X(`newGame({civ:'english',map:'fortress',size:'m',rivals:1,allies:1,diff:0,peace:1,vmode:'conquest',res:'high',pop:200,startAge:2,nofog:1,quick:1,seasons:0},false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay();paused=false`);
  await p.evaluate(()=>__boc.fast(20));
  console.log(await X(`(()=>{const al=P.findIndex((q,i)=>i&&!isEnemy(0,i)&&q.team===P[0].team),en=P.findIndex((q,i)=>i&&isEnemy(0,i));const g=blds.find(b=>b.o===0&&B[b.type].gate);const v=g.h>g.w;const out=v?[g.x+ (g.x<blds.find(b=>b.o===0&&b.type==='tc').x?-3:3),g.y+1.5]:[g.x+1.5,g.y+(g.y<blds.find(b=>b.o===0&&b.type==='tc').y?-3:3)];const tc=blds.find(b=>b.o===0&&b.type==='tc');
   const a=mkUnit('knight',al,out[0],out[1]),e=mkUnit('knight',en,out[0]+(v?0:.8),out[1]+(v?.8:0));a.task={k:'move',x:tc.x+2,y:tc.y+6};e.task={k:'move',x:tc.x+2,y:tc.y+6};window._a=a.id;window._e=e.id;window._tc=[tc.x+2,tc.y+6];return 'ally '+al+' enemy '+en+' gate '+g.type+' passA '+pass(g.y*W+g.x,al,0)+' passE '+pass(g.y*W+g.x,en,0)})()`));
  await p.evaluate(()=>__boc.fast(500));await p.waitForTimeout(500);
  console.log(await X(`(()=>{const a=ents.get(window._a),e=ents.get(window._e),[x,y]=window._tc;return 'ally dist '+(a?Math.hypot(a.x-x,a.y-y).toFixed(1):'dead')+' enemy dist '+(e?Math.hypot(e.x-x,e.y-y).toFixed(1):'dead')})()`));
  console.log('errs',errs.length,errs.slice(0,3).join('|')); await b.close()})();
