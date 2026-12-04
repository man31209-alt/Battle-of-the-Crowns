const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();const p = await b.newPage({viewport:{width:844,height:390},deviceScaleFactor:2});const errs=[];p.on('pageerror', e => errs.push(String(e.stack||e).slice(0,300)));await p.goto('http://localhost:8765/'); await p.waitForTimeout(1500);
  const X = c => p.evaluate(c => __boc.X(c), c);
  await X(`newGame({civ:'english',map:'fourcorners',size:'s',rivals:1,allies:0,diff:0,peace:60,vmode:'conquest',res:'high',pop:200,seasons:0,nofog:1},false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay();paused=false`);
  console.log(await X(`(()=>{const tc=blds.find(b=>b.o===0&&b.type==='tc');let sp=null;for(let r=3;r<50&&!sp;r++)for(let k=0;k<90&&!sp;k++){const x=Math.round(tc.x+Math.cos(k)*r),y=Math.round(tc.y+Math.sin(k)*r);if(canPlace('pier',x,y,0,false)&&shoreNear(x,y)){sp=[x,y]}}if(!sp)return 'nospot';
   window._sp=sp;const sh=shoreNear(sp[0]+4,sp[1]+4,12)||shoreNear(sp[0],sp[1],12);const cog=mkUnit('cog',0,sh.x,sh.y);window._cog=cog.id;const ls=spotsNear({x:sp[0],y:sp[1]},60,0).slice(30);window._us=[];for(let i=0;i<10;i++){const q=ls[i%ls.length];window._us.push(mkUnit('militia',0,q.x,q.y).id)}
   // try boarding without a pier
   sel=window._us.slice();const us=sel.map(i=>ents.get(i));command(us,{x:cog.x,y:cog.y},cog,null,null,'smart');const noPier=us.filter(u=>u.task&&u.task.k==='board').length;
   const pr=mkBld('pier',0,sp[0],sp[1],true);window._pr=pr.id;command(us,{x:cog.x,y:cog.y},cog,null,null,'smart');
   cam.z=1.7;cam.x=PJ(sp[0]+1,sp[1]+1,0)[0]-VW/2/cam.z;cam.y=PJ(sp[0]+1,sp[1]+1,0)[1]-VH/2/cam.z;
   return 'boardingWithoutPier '+noPier+' withPier '+us.filter(u=>u.task&&u.task.k==='board').length+' cogTask '+JSON.stringify(cog.task)})()`));
  for(let k=0;k<8;k++){await p.evaluate(()=>{__boc.X('paused=false');__boc.fast(40)});if(k===2)await p.screenshot({path:'/tmp/claude-0/sp/pier110.png'});
    console.log(await X(`'t'+S.t.toFixed(0)+' aboard '+(ents.get(window._cog).cargo||[]).length+' boarding '+window._us.filter(i=>{const u=ents.get(i);return u.task&&u.task.k==='board'}).length+' moored '+pierMoored(ents.get(window._cog),ents.get(window._pr))`))}
  // destroy pier, unload elsewhere, try again
  console.log(await X(`(()=>{const cog=ents.get(window._cog);unloadShip(cog);kill(ents.get(window._pr),null,true);const us=window._us.map(i=>ents.get(i));command(us,{x:cog.x,y:cog.y},cog,null,null,'smart');return 'after pier destroyed: unloaded '+us.filter(u=>!u.gar).length+' boarding '+us.filter(u=>u.task&&u.task.k==='board').length})()`),'errs',errs.length,errs[0]||'');
  await b.close()})();
