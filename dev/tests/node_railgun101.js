const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({viewport:{width:844,height:390},deviceScaleFactor:2});const errs=[];p.on('pageerror', e => errs.push(String(e.stack||e).slice(0,300)));await p.goto('http://localhost:8765/'); await p.waitForTimeout(1500);
  const X = c => p.evaluate(c => __boc.X(c), c);
  await X(`newGame({civ:'english',map:'mainland',size:'s',rivals:1,diff:2,peace:0,vmode:'conquest',res:'high',pop:200,startAge:7,nofog:1,quick:1,seasons:0},false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay()`);
  console.log(await X(`(()=>{const p=P[1];p.techs.push('railways');for(const r of R4)p.res[r]=9000;const ai=p.ai;window._ai=ai;p.ai=null;const tc=blds.find(b=>b.o===1&&b.type==='tc'),me=blds.find(b=>b.o===0&&b.type==='tc');const sx=Math.sign(me.x-tc.x)||1;
   let s=null;const okRun=(x0,y)=>{for(let k=0;k<22;k++)if(!canPlace('rail',x0+k*sx,y,1,0)||ter[y*W+x0+k*sx]===1)return false;return canPlace('station',x0-2*sx-(sx<0?-1:0),y-2,1,0)};
   for(let r=5;r<30&&!s;r++)for(let dy=-r;dy<=r&&!s;dy++){const x0=tc.x+(sx>0?5:-2),y=tc.y+dy;if(y<8||y>H-6)continue;if(okRun(x0,y))s={x:x0,y}}
   if(!s)return 'no run';window._s=s;for(let k=0;k<22;k++)mkBld('rail',1,s.x+k*sx,s.y,true);roadDirty=true;roadSync();const a=mkBld('station',1,s.x-2*sx-(sx<0?-1:0),s.y-2,true);a.hp=bMaxHp(a);window._a=a.id;calcPop(p);a.queue.push({u:'atrain',p:0});return JSON.stringify({s,sx,links:railLinks(a).length})})()`));
  for(let k=0;k<8;k++){await p.evaluate(()=>{__boc.X("paused=false;for(const r of R4)P[1].res[r]=9000;aiArmTrain(P[1],window._ai,ents.get(window._a))");__boc.fast(300);__boc.X("aiArmTrain(P[1],window._ai,ents.get(window._a))")});
    console.log(k,await X(`JSON.stringify({q:ents.get(window._a).queue.map(q=>q.u),arm:units.filter(u=>u.o===1&&U[u.type].rfree).map(u=>[u.type,Math.round(u.x),Math.round(u.y),u.task&&u.task.k,u.rt?u.rt.s+'/'+u.rt.route.length:''])})`))}
  const g=await X(`(()=>{const u=units.find(u=>u.o===1&&u.type==='railgun');if(u){cam.z=1.4;centerOn(u.x,u.y)}return !!u})()`);await p.waitForTimeout(500);if(g)await p.screenshot({path:'v101_rg.png'});
  console.log('errs',errs.length,errs.slice(0,3).join('|')); await b.close()})();
