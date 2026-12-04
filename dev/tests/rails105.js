const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({viewport:{width:844,height:390}});const errs=[];p.on('pageerror', e => errs.push(String(e.stack||e).slice(0,300)));await p.goto('http://localhost:8765/'); await p.waitForTimeout(1500);
  const X = c => p.evaluate(c => __boc.X(c), c);const D=+process.argv[2]||30,NT=+process.argv[3]||1;
  await X(`MISS.find(m=>m.id==='rails').start()`);await p.waitForTimeout(2500);await p.evaluate(()=>{__boc.X('paused=false');__boc.fast(20*150)});
  console.log(await X(`(()=>{const tc=blds.find(b=>b.o===0&&b.type==='tc');const res=JSON.stringify(P[0].res).replace(/\\.\\d+/g,'');
   const ok=(x,y)=>x>1&&y>1&&x<W-2&&y<H-2&&canPlace('rail',x,y,0,false);
   // station A near the town; flood over rail-buildable ground; station B at the reachable spot nearest to D tiles away
   let A=null;for(let r=5;r<14&&!A;r++)for(let a=-r;a<=r&&!A;a++)for(let c=-r;c<=r&&!A;c++){const x=tc.x+a,y=tc.y+c;if(canPlace('station',x,y,0,true)&&ok(x+2,y))A=mkBld('station',0,x,y,true)}
   if(!A)return 'no A';const s0=(A.y)*W+A.x+2;const prev=new Int32Array(W*H).fill(-1);prev[s0]=s0;const q=[s0];let Bs=null,bd=1e9,bt=-1;for(let h=0;h<q.length;h++){const i=q[h],x=i%W,y=(i/W)|0;const d=Math.hypot(x-A.x,y-A.y);if(Math.abs(d-${D})<bd&&d>8){for(const [sx,sy] of [[x+1,y],[x-2,y],[x,y+1],[x,y-2]])if(canPlace('station',sx,sy,0,false)&&!(sx<=x&&x<sx+2&&sy<=y&&y<sy+2)){bd=Math.abs(d-${D});bt=i;Bs=[sx,sy];break}}for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const xx=x+dx,yy=y+dy,j=yy*W+xx;if(prev[j]>=0||!ok(xx,yy))continue;prev[j]=i;q.push(j)}}
   if(!Bs)return 'no B';let L=0;for(let i=bt;;i=prev[i]){mkBld('rail',0,i%W,(i/W)|0,true);L++;if(i===s0)break}Bs=mkBld('station',0,Bs[0],Bs[1],true);roadDirty=true;const best={};
   window._A=A.id;const links=railLinks(A).length;const qn=[];for(let k=0;k<${NT};k++){sel=[A.id];act("train:train");qn.push(A.queue.length)}return 'track '+L+' tiles, stations '+Math.round(Math.hypot(A.x-Bs.x,A.y-Bs.y))+' apart, links '+links+' queue '+qn+' res '+res+' trainCost '+JSON.stringify(U.train.cost)+' tm '+U.train.tm})()`));
  for(let k=0;k<20;k++){await p.evaluate(()=>{__boc.X('paused=false');__boc.fast(20*40)});const r=await X(`'t'+Math.round(S.t)+' rail gold '+Math.round(P[0].st.rail||0)+' trains '+units.filter(u=>u.o===0&&u.type==='train').length+' run '+running+(running?'':' '+document.querySelector('#endTitle').textContent)`);if(k%3===2||/false/.test(r))console.log(r);if(/false/.test(r))break}
  console.log('errs',errs.length,errs[0]||''); await b.close()})();
