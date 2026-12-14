const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage(); await p.goto('http://localhost:8765/'); await p.waitForTimeout(2500);
  const X = c => p.evaluate(c => __boc.X(c), c);
  for (const [k, size, rivals, allies, seed] of [['lakes','s',3,0,12],['nordic','s',3,0,12],['mediterranean','s',3,0,12],['goldrush','s',3,0,12],['fortress','s',1,0,11],['fortress','l',3,0,14]]) {
    console.log(k, size, await X(`(()=>{newGame({civ:'english',map:'${k}',size:'${size}',rivals:${rivals},allies:${allies},diff:1,peace:30,vmode:'conquest',res:'std',pop:200,seasons:0,seed:${seed},wild:true},false);document.querySelectorAll('.screen').forEach(s=>s.hidden=true);
     const tcs=blds.filter(b=>b.type==='tc');const fl=(a,mode)=>{const seen=new Uint8Array(N),q=[(a.y+2)*W+a.x-1];seen[q[0]]=1;while(q.length){const i=q.pop(),x=i%W,y=(i/W)|0;for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const xx=x+dx,yy=y+dy;if(xx<0||yy<0||xx>=W||yy>=H)continue;const j=yy*W+xx;if(seen[j])continue;const t=ter[j];if(t===1||t===4)continue;if(mode===0&&block[j])continue;if(mode===1&&block[j]&&resT[j]!==1)continue;if(mode===2&&block[j]&&resT[j]!==1&&!(occ[j]&&ents.get(occ[j])&&ents.get(occ[j]).k==='b'))continue;seen[j]=1;q.push(j)}}return seen};
     const out=[];for(let i=0;i<tcs.length;i++){const s=[0,1,2].map(m=>fl(tcs[i],m));for(let j=i+1;j<tcs.length;j++){const c=tcs[j],t=(c.y+2)*W+c.x-1;const pa=findPath(tcs[i].o,false,tcs[i].x-1,tcs[i].y+2,c.x-1,c.y-1,c.x+4,c.y+4,true);out.push(i+'-'+j+':'+s.map(z=>z[t]).join('')+(pa.partial?'P':'ok'))}}return out.join(' ')})()`));
  }
  await b.close();
})();
