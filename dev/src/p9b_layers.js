function WATERFX(){if(!S)return;const t=performance.now()/1000;const cs=[toWorld(0,0),toWorld(VW,0),toWorld(0,VH),toWorld(VW,VH)];
 const x0=Math.max(0,Math.floor(Math.min(...cs.map(c=>c.x)))),x1=Math.min(W-1,Math.ceil(Math.max(...cs.map(c=>c.x)))),y0=Math.max(0,Math.floor(Math.min(...cs.map(c=>c.y)))),y1=Math.min(H-1,Math.ceil(Math.max(...cs.map(c=>c.y))));
 if((x1-x0)*(y1-y0)>9000)return;
 // organic wave flecks
 ctx.strokeStyle='rgba(198,232,236,.22)';ctx.lineWidth=1.05;ctx.lineCap='round';ctx.beginPath();
 for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const i=y*W+x;if(ter[i]!==1&&ter[i]!==2)continue;const h=(x*73856093^y*19349663)>>>0;if(h%7)continue;const ph=(t*.42+(h%100)/100)%1;const ox=((h>>>8)%100)/100-.5,oy=((h>>>16)%100)/100-.5;const p=PJ(x+.5+ox*.55,y+.5+oy*.55,0);const w=3.2+((h>>>4)%5)*.55;const a=Math.sin(ph*Math.PI);if(a<.25)continue;ctx.moveTo(p[0]-w*a,p[1]+.4);ctx.quadraticCurveTo(p[0]+ox*2,p[1]-1.4*a,p[0]+w*a,p[1]-.2)}ctx.stroke();ctx.lineCap='butt';
 if(SETS.gfx===0)return;const land=(x,y)=>x>=0&&y>=0&&x<W&&y<H&&ter[y*W+x]!==1&&ter[y*W+x]!==2;
 // sun glints
 ctx.fillStyle='#fff8e0';for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const i=y*W+x;if(ter[i]!==1&&ter[i]!==2)continue;const h=(x*2654435761^y*40503)>>>0;if(h%6)continue;const k=Math.sin(t*1.9+(h%628)/100);if(k<.88)continue;const p=PJ(x+(h%7)/7,y+(h%11)/11,0);ctx.globalAlpha=(k-.88)*5;ctx.fillRect(p[0]-1.6,p[1]-.4,3.2,.9)}ctx.globalAlpha=1;
 // irregular foam wisps lapping the shore
 for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const i=y*W+x;if(ter[i]!==1&&ter[i]!==2)continue;
  for(const [dx,dy] of [[1,0],[0,1],[-1,0],[0,-1]]){if(!land(x+dx,y+dy))continue;const h=((x+dx*3)*73856093^(y+dy*5)*19349663)>>>0;if(h%2)continue;const ph=(t*.28+(h%100)/100)%1,reach=.38+.12*Math.sin(ph*Math.PI);const j=((h>>>9)%100)/100-.5;
   const p=PJ(x+.5+dx*reach+dy*j*.35,y+.5+dy*reach+dx*j*.35,0);ctx.globalAlpha=.18+.32*Math.sin(ph*Math.PI);ctx.fillStyle='rgba(244,250,248,.9)';ctx.beginPath();ctx.ellipse(p[0],p[1],3.4+((h>>>3)%4),1.15,dx?0.2:-0.4,0,7);ctx.fill()}}
 ctx.globalAlpha=1;
 if(typeof SHOREFX==='function')SHOREFX()}
function TERRITORY(cull){ctx.lineWidth=1.6;ctx.setLineDash([5,4]);for(let o=0;o<P.length;o++){ctx.strokeStyle=PCOL[o];ctx.globalAlpha=.75;ctx.beginPath();let n=0;
 for(const e of terrEdges){if(e[4]!==o)continue;if(!explored[Math.min(N-1,e[1]*W+e[0])]&&o!==0)continue;const a=PJ(e[0],e[1],0),b=PJ(e[2],e[3],0);if(!cull(a[0],a[1],0)&&!cull(b[0],b[1],0))continue;ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);n++}if(n)ctx.stroke()}ctx.setLineDash([]);ctx.globalAlpha=1}
function OVERLAYS(selSet){for(const u of units){if(!(u.flee>S.t)||u.gar||(u.o!==0&&!vis[(u.y|0)*W+(u.x|0)]))continue;const p=PJ(u.x,u.y,0);ctx.strokeStyle='#3a2a1a';ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(p[0]+8,p[1]-30);ctx.lineTo(p[0]+8,p[1]-46);ctx.stroke();ctx.fillStyle='#f4f2ea';ctx.fillRect(p[0]+8,p[1]-46,9,6)}for(const u of units){if(!u.cargo||!u.cargo.length||(u.o!==0&&!vis[(u.y|0)*W+(u.x|0)]))continue;const p=PJ(u.x,u.y,0);ctx.fillStyle='rgba(20,14,8,.85)';ctx.beginPath();ctx.arc(p[0]+16,p[1]-30,7,0,7);ctx.fill();ctx.strokeStyle=PCOL[u.o];ctx.lineWidth=1.5;ctx.stroke();ctx.fillStyle='#fff';ctx.font='800 10px Alegreya Sans,sans-serif';ctx.textAlign='center';ctx.fillText(u.cargo.length,p[0]+16,p[1]-26.5);ctx.textAlign='left'}const now=S.t;
 for(const b of blds){if(b.o!==0&&!vis[(b.y|0)*W+(b.x|0)])continue;const c=PJ(b.x+b.w/2,b.y+b.h/2,0);const top=c[1]-(ZMX[b.type]||100)*.62;
  if(b.cp<cpMax(b)-1&&b.built>=1){const f=clamp(b.cp/cpMax(b),0,1),w=Math.min(72,b.w*22);ctx.fillStyle='rgba(0,0,0,.65)';ctx.fillRect(c[0]-w/2-1,top+5,w+2,5);ctx.fillStyle=PCOL[b.o];ctx.fillRect(c[0]-w/2,top+6,w*f,3);ctx.fillStyle=b.capBy!=null?PCOL[b.capBy]:'#888';ctx.fillRect(c[0]-w/2+w*f,top+6,w*(1-f),3)}
  if(b.gar.length&&(!isEnemy(0,b.o)||vis[b.y*W+b.x])){ctx.fillStyle='rgba(20,14,8,.85)';ctx.beginPath();ctx.arc(c[0]+18,top-2,8,0,7);ctx.fill();ctx.fillStyle='#f6ecd5';ctx.font='800 10px Alegreya Sans,sans-serif';ctx.textAlign='center';ctx.fillText(b.gar.length,c[0]+18,top+1.5)}
  launchDraw(ctx,b,c,top);
  if(b.type==='wonder'&&b.built>=1&&S.wonderWin){const left=Math.max(0,600-(now-b.wonderT));ctx.fillStyle='rgba(20,14,8,.85)';ctx.fillRect(c[0]-26,top-30,52,16);ctx.fillStyle=PCOL[b.o];ctx.font='800 11px Alegreya Sans,sans-serif';ctx.textAlign='center';ctx.fillText(Math.floor(left/60)+':'+String(Math.floor(left%60)).padStart(2,'0'),c[0],top-18)}}
 for(const u of units){if(u.gar)continue;if(u.o!==0&&!vis[(u.y|0)*W+(u.x|0)])continue;const p=PJ(u.x,u.y,0);
  if(u.rank>=3){const y=p[1]-40;ctx.fillStyle='#f2cf6a';ctx.strokeStyle='#5a3a10';ctx.lineWidth=.8;ctx.beginPath();for(let k=0;k<10;k++){const a=-Math.PI/2+k*Math.PI/5,r=k%2?2.2:5;ctx.lineTo(p[0]+Math.cos(a)*r,y+Math.sin(a)*r)}ctx.closePath();ctx.fill();ctx.stroke()}
  else if(u.rank){ctx.fillStyle=u.rank===2?'#f2cf6a':'#d8d8d8';const y=p[1]-38;for(let k=0;k<u.rank;k++){ctx.beginPath();ctx.moveTo(p[0]-4,y+k*3);ctx.lineTo(p[0],y+k*3-2.5);ctx.lineTo(p[0]+4,y+k*3);ctx.lineTo(p[0]+4,y+k*3+1.3);ctx.lineTo(p[0],y+k*3-1.2);ctx.lineTo(p[0]-4,y+k*3+1.3);ctx.fill()}}
  if(ud(u).hero){ctx.strokeStyle=PCOL[u.o];ctx.globalAlpha=.35+.15*Math.sin(performance.now()/300);ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(p[0],p[1],7*HW*.7,7*HH*.7,0,0,7);ctx.stroke();ctx.globalAlpha=1}}}
