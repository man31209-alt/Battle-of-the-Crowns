const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();const p = await b.newPage({viewport:{width:844,height:390},deviceScaleFactor:2});const errs=[];p.on('pageerror', e => errs.push(String(e.stack||e).slice(0,300)));await p.goto('http://localhost:8765/'); await p.waitForTimeout(1500);
  const X = c => p.evaluate(c => __boc.X(c), c);
  for(const [age,ty,nm] of [[1,'wall','stone'],[0,'palisade','wood'],[6,'wall','brick'],[8,'wall','conc']]){
  let r='';for(let tr=0;tr<6&&!/^ok/.test(r);tr++){await X(`newGame({civ:'english',map:'mainland',size:'s',rivals:1,allies:0,diff:0,peace:60,vmode:'conquest',res:'high',pop:200,seasons:0,nofog:1,startAge:${age}},false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay();paused=false`);
  r=await X(`(()=>{const tc=blds.find(b=>b.o===0&&b.type==='tc');let A=null;const open=(x,y)=>{for(let yy=y-1;yy<=y+8;yy++)for(let xx=x-1;xx<=x+10;xx++){if(xx<1||yy<1||xx>=W-1||yy>=H-1||!canPlace('${ty}',xx,yy,0,false))return false}return true};for(let r=3;r<40&&!A;r++)for(let k=0;k<50&&!A;k++){const x=Math.round(tc.x+Math.cos(k)*r),y=Math.round(tc.y+Math.sin(k)*r);if(open(x,y))A={x,y}}if(!A)return 'noarea';
    const path=[];for(let i=0;i<=6;i++)path.push([A.x+i,A.y]);for(let i=1;i<=5;i++)path.push([A.x+6,A.y+i]);for(let i=5;i>=2;i--)path.push([A.x+i,A.y+5]);for(let i=2;i<=4;i++)path.push([A.x+3,A.y+i]);path.push([A.x,A.y+3],[A.x,A.y+4],[A.x,A.y+5]);path.push([A.x+9,A.y+3]);
    path.forEach(([x,y])=>mkBld('${ty}',0,x,y,true));cam.z=1.7;cam.x=PJ(A.x+4,A.y+3,0)[0]-VW/2/cam.z;cam.y=PJ(A.x+4,A.y+3,0)[1]-VH/2/cam.z;return 'ok'})()`)}
  await p.waitForTimeout(700);await p.screenshot({path:'/tmp/claude-0/sp/wall111_'+nm+'.png',clip:{x:120,y:50,width:620,height:330}});console.log(nm,r)}
  console.log('errs',errs.length,errs[0]||'');await b.close()})();
