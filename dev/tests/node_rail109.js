const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();const p = await b.newPage({viewport:{width:844,height:390},deviceScaleFactor:2});const errs=[];p.on('pageerror', e => errs.push(String(e.stack||e).slice(0,300)));await p.goto('http://localhost:8765/'); await p.waitForTimeout(1500);
  const X = c => p.evaluate(c => __boc.X(c), c);
  await X(`newGame({civ:'english',map:'mainland',size:'s',rivals:1,allies:0,diff:0,peace:60,vmode:'conquest',res:'high',pop:200,seasons:0,nofog:1,startAge:7},false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay();paused=false`);
  console.log(await X(`(()=>{const tc=blds.find(b=>b.o===0&&b.type==='tc');let A=null;const open=(x,y)=>{for(let yy=y-1;yy<=y+7;yy++)for(let xx=x-1;xx<=x+9;xx++){if(xx<1||yy<1||xx>=W-1||yy>=H-1||!canPlace('rail',xx,yy,0,false))return false}return true};for(let r=3;r<40&&!A;r++)for(let k=0;k<50&&!A;k++){const x=Math.round(tc.x+Math.cos(k)*r),y=Math.round(tc.y+Math.sin(k)*r);if(open(x,y))A={x,y}}if(!A)return 'noarea';
    const path=[];for(let i=0;i<=5;i++)path.push([A.x+i,A.y]);for(let i=1;i<=4;i++)path.push([A.x+5,A.y+i]);for(let i=4;i>=0;i--)path.push([A.x+i,A.y+4]);for(let i=5;i<=6;i++)path.push([A.x,A.y+i]);for(let i=1;i<=3;i++){path.push([A.x+i,A.y+6]);}
    window._ids=path.map(([x,y],k)=>mkBld('rail',0,x,y,k<8).id);cam.z=1.6;cam.x=PJ(A.x+3,A.y+3,0)[0]-VW/2/cam.z;cam.y=PJ(A.x+3,A.y+3,0)[1]-VH/2/cam.z;window._A=A;return 'ok '+path.length})()`));
  await p.waitForTimeout(600);await p.screenshot({path:'/tmp/claude-0/sp/rail109.png'});
  // resume test: select a villager, tap an unfinished piece
  console.log(await X(`(()=>{const v=units.find(u=>u.o===0&&U[u.type].tag==='vil');sel=[v.id];const b=ents.get(window._ids[10]);const q=PJ(b.x+.5,b.y+.5,0);const sx=(q[0]-cam.x)*cam.z,sy=(q[1]-cam.y)*cam.z;tap(sx,sy,'smart');return JSON.stringify(v.task&&{k:v.task.k,first:v.task.id===b.id,q:(v.task.q||[]).length})+' unfinished '+window._ids.filter(i=>ents.get(i).built<1).length})()`));
  await p.evaluate(()=>{for(let i=0;i<40;i++){__boc.X('paused=false');__boc.fast(100)}});
  console.log(await X(`'after 200s unfinished '+window._ids.filter(i=>ents.get(i)&&ents.get(i).built<1).length`),'errs',errs.length,errs[0]||'');
  await b.close()})();
