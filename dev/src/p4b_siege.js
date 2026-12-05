
/* ---------- real sieges: siege towers, ladders, ram crews, splintering gates ---------- */
let overM=null,overFor=null;
function overMap(){if(overFor!==S||!overM||overM.length!==N){overFor=S;overM=new Uint8Array(N)}return overM}
const isWallB=g=>g&&B[g.type]&&B[g.type].wall&&!B[g.type].gate&&g.type!=='wire';
const mvNav=u=>u.air?3:u.nav?1:U[u.type].amph?4:U[u.type].doze?5:(P[u.o]&&P[u.o].m.ladders&&ud(u).tag==='inf'?2:0);
function towerDock(u,t,dt){const w=ents.get(t.id);if(!w||w.dead||!isWallB(w)){undock(u);u.task=null;return}
 const d=rectDist(u.x,u.y,w.x,w.y,w.w,w.h);if(d<1.25){if(u.dockW!==w.id){undock(u);u.dockW=w.id;const m=overMap();m[w.y*W+w.x]=u.o+1;
   for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const g=ents.get(occ[(w.y+dy)*W+w.x+dx]);if(isWallB(g))m[g.y*W+g.x]=u.o+1}
   if(u.o===0)toast('Siege tower in place! Your soldiers can now climb over this wall.','good',{x:u.x,y:u.y});sfx('creak',u.x,u.y)}u.path=null;return}
 if(!u.path||!u.path.length){if(u.rp>0||pathBusy(u))return;t.n=(t.n||0)+1;if(t.n>8){u.task=null;return}u.rp=.8;pathRect(u,w.x,w.y,w.x,w.y,true)}
 if(stalled(u,'dk',dt,10)){w.noR=w.noR||{};w.noR[u.o]=S.t+90;u.task=null;u.path=null;return}step(u,dt)}
function undock(u){if(!u.dockW)return;const w=ents.get(u.dockW);const m=overMap();if(w){m[w.y*W+w.x]=0;for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const g=ents.get(occ[(w.y+dy)*W+w.x+dx]);if(isWallB(g)&&m[g.y*W+g.x]===u.o+1)m[g.y*W+g.x]=0}}u.dockW=0}
function siegeTick(){const m=overMap();for(const u of units){if(u.type!=='stower'||!u.dockW)continue;if(u.dead||!u.task||u.task.k!=='dock'){undock(u)}}
 for(const b of blds){if(!isWallB(b)||!m[b.y*W+b.x])continue;if(!units.some(u=>u.type==='stower'&&u.dockW===b.id))m[b.y*W+b.x]=0}}
/* ladder and bridge visuals */
function climbFx(g,u,p){if(u.nav)return;const i=(u.y|0)*W+(u.x|0);if(!block[i])return;const w=ents.get(occ[i]);if(!isWallB(w))return;
 g.strokeStyle='#7a5634';g.lineWidth=1.4;const h=(ZMX[w.type]||56)*.8;g.beginPath();g.moveTo(p[0]-5,p[1]+4);g.lineTo(p[0]-3,p[1]-h);g.moveTo(p[0]+3,p[1]+4);g.lineTo(p[0]+5,p[1]-h);g.stroke();g.lineWidth=1;for(let k=0;k<6;k++){const y=p[1]+2-k*(h+2)/6;g.beginPath();g.moveTo(p[0]-4.6+k*.3,y);g.lineTo(p[0]+3.4+k*.3,y);g.stroke()}}
function bridgeFx(g,u,p){if(!u.dockW)return;const w=ents.get(u.dockW);if(!w)return;const q=PJ(w.x+.5,w.y+.5,(ZMX[w.type]||56)*.9);g.strokeStyle='#5a3b20';g.lineWidth=4;g.beginPath();g.moveTo(p[0],p[1]-62);g.lineTo(q[0],q[1]);g.stroke();g.strokeStyle='#8a6a42';g.lineWidth=2.4;g.beginPath();g.moveTo(p[0],p[1]-62);g.lineTo(q[0],q[1]);g.stroke()}
/* splintered gates */
function gateDamageFx(g,b){if(!B[b.type].gate||b.built<1)return;const f=b.hp/bMaxHp(b);if(f>.65)return;const c=PJ(b.x+b.w/2,b.y+b.h/2,(ZMX[b.type]||60)*.3);const n=f<.3?7:4;
 g.strokeStyle=B[b.type].wood?'#3a2412':'#2a2620';g.lineWidth=1.2;for(let k=0;k<n;k++){const a=(b.id*37+k*71)%360/57.3,r=4+((b.id+k*13)%9);g.beginPath();g.moveTo(c[0]+Math.cos(a)*2,c[1]+Math.sin(a)*2);g.lineTo(c[0]+Math.cos(a)*r+((k%3)-1)*2,c[1]+Math.sin(a)*r*.7);g.lineTo(c[0]+Math.cos(a)*(r+4),c[1]+Math.sin(a)*(r+4)*.7);g.stroke()}
 g.fillStyle='#8a6a42';for(let k=0;k<n;k++){const sx=c[0]+(((b.id+k*29)%19)-9),sy=c[1]+16+(((b.id+k*7)%7));g.save();g.translate(sx,sy);g.rotate(k*1.3);g.fillRect(-3,-.7,6,1.4);g.restore()}}
/* lasting rubble */
function drawRubble(r){const c=PJ(r.x+r.w/2,r.y+r.h/2,0);const fade=Math.min(1,(600-r.t)/60);ctx.globalAlpha=fade;footprint(ctx,r.x+.1,r.y+.1,r.w-.2,r.h-.2);ctx.fillStyle='rgba(72,58,42,.55)';ctx.fill();
 const n=6+r.w*r.h*2;for(let k=0;k<n;k++){const h=(r.x*73+r.y*37+k*101)%997;const px=r.x+.2+(h%100)/100*(r.w-.4),py=r.y+.2+((h*7)%100)/100*(r.h-.4);const p=PJ(px,py,0);
  if(k%4===0){ctx.save();ctx.translate(p[0],p[1]-1);ctx.rotate((h%31)/5);ctx.fillStyle='#5a3b20';ctx.fillRect(-7,-1.2,14,2.4);ctx.restore()}else{ctx.fillStyle=['#8a8478','#6a645a','#a8a294'][k%3];ctx.beginPath();ctx.ellipse(p[0],p[1]-1.5,2.5+(h%3),1.6+(h%2),0,0,7);ctx.fill()}}ctx.globalAlpha=1}
