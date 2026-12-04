const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();const p = await b.newPage({viewport:{width:844,height:390},deviceScaleFactor:2});const errs=[];p.on('pageerror', e => errs.push(String(e.stack||e).slice(0,300)));await p.goto('http://localhost:8765/'); await p.waitForTimeout(1500);
  const X = c => p.evaluate(c => __boc.X(c), c);
  await X(`newGame({civ:'english',map:'mainland',size:'s',rivals:1,allies:0,diff:0,peace:60,vmode:'conquest',res:'high',pop:200,seasons:0,nofog:1},false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay();paused=false`);
  console.log(await X(`(()=>{const tc=blds.find(b=>b.o===0&&b.type==='tc');let A=null;const open=(x,y)=>{for(let yy=y-3;yy<=y+3;yy++)for(let xx=x-3;xx<=x+3;xx++){const i=yy*W+xx;if(xx<1||yy<1||xx>=W-1||yy>=H-1||ter[i]!==0||block[i]||occ[i]||resT[i])return false}return true};for(let r=6;r<40&&!A;r++)for(let k=0;k<50&&!A;k++){const x=Math.round(tc.x+Math.cos(k)*r),y=Math.round(tc.y+Math.sin(k)*r);if(open(x,y))A={x,y}}if(!A)return 'noarea';
   setRes(A.x,A.y,3);setRes(A.x+1,A.y,3);setRes(A.x,A.y+1,3);setRes(A.x+1,A.y+1,3);
   const pts=[[-1,0,0,0],[-1,1,0,1],[0,-1,0,0],[1,-1,1,0],[2,0,1,0],[2,1,1,1],[0,2,0,1],[1,2,1,1]];window._v=pts.map(([dx,dy,tx,ty])=>{const u=mkUnit('villager',0,A.x+dx+.5,A.y+dy+.5);u.task={k:'gather',rt:'stone',tx:A.x+tx,ty:A.y+ty};return u.id});cam.z=2.6;cam.x=PJ(A.x+1,A.y+1,0)[0]-VW/2/cam.z;cam.y=PJ(A.x+1,A.y+1,0)[1]-VH/2/cam.z;return 'ok'})()`));
  await p.evaluate(()=>{__boc.X('paused=false');__boc.fast(60)});await p.waitForTimeout(500);
  console.log(await X(`window._v.map(i=>{const u=ents.get(i);return (u.task?u.task.k:'-')+':'+u.face+(u._wb?'B':'F')+(u.work?'w':'')}).join(' ')`),errs.length,errs[0]||'');
  await p.screenshot({path:'/tmp/claude-0/sp/face109.png',clip:{x:200,y:60,width:450,height:300}});
  await b.close()})();
