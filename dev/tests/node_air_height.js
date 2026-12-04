const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({viewport:{width:844,height:390},deviceScaleFactor:2}); const errs=[];
  p.on('pageerror', e => errs.push(String(e.stack||e).slice(0,300)));
  await p.goto('http://localhost:8765/'); await p.waitForTimeout(1500);
  const X = c => p.evaluate(c => __boc.X(c), c);
  await X(`newGame({civ:'english',map:'blackforest',size:'s',rivals:1,diff:0,peace:600,vmode:'conquest',res:'high',pop:200,startAge:9,nofog:1,quick:1,seasons:0},false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay()`);
  console.log(await X(`(()=>{let best=null,bn=0;for(let y=6;y<H-6;y+=2)for(let x=6;x<W-6;x+=2){let n=0;for(let dy=-3;dy<=3;dy++)for(let dx=-3;dx<=3;dx++)if(resT[(y+dy)*W+x+dx]===1)n++;if(n>bn){bn=n;best={x,y}}}window._f=best;const ts=['jet','fighter','bomber','heli','transport'].filter(t=>U[t]);ts.forEach((t,k)=>{const u=mkUnit(t,0,best.x-3+k*1.6,best.y+2-k*.8);u.hp=uMaxHp(u)*.6;u.dmgT=S.t;u.fuel=999;u.stance='hold';u.task=null});cam.z=1.3;centerOn(best.x,best.y);paused=true;return JSON.stringify([best,bn,ts])})()`));
  await p.waitForTimeout(700);await p.screenshot({path:'air99.png'});
  // tap test on a plane's body
  console.log('tap',await X(`(()=>{const u=units.find(u=>u.type==='jet'||u.type==='fighter');const q=PJ(u.x,u.y,0);const hit=unitAt({x:u.x,y:u.y,px:q[0],py:q[1]-airAlt(u)});return hit&&hit.type})()`).catch(e=>String(e).slice(0,150)));
  console.log('errs',errs.length,errs[0]||'');await b.close();
})();
