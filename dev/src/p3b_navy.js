
/* ---------- navies: transports that carry armies, fire ships, demolition ships ---------- */
const isTransport=u=>!!(u&&U[u.type]&&U[u.type].cap);
function shoreNear(x,y,maxR=14){let best=null,bd=1e9;const x0=Math.max(1,Math.floor(x-maxR)),x1=Math.min(W-2,Math.ceil(x+maxR)),y0=Math.max(1,Math.floor(y-maxR)),y1=Math.min(H-2,Math.ceil(y+maxR));
 for(let yy=y0;yy<=y1;yy++)for(let xx=x0;xx<=x1;xx++){const i=yy*W+xx;if(ter[i]!==1||block[i])continue;let coast=false;for(let k=0;k<4;k++){const j=(yy+DY[k])*W+xx+DX[k];if(ter[j]!==1&&ter[j]!==4&&!block[j]){coast=true;break}}if(!coast)continue;const d=Math.hypot(xx+.5-x,yy+.5-y);if(d<bd){bd=d;best={x:xx+.5,y:yy+.5}}}return best}
function landSpots(s,n){const out=[];for(let r=1;r<=4&&out.length<n;r++)for(let dy=-r;dy<=r&&out.length<n;dy++)for(let dx=-r;dx<=r&&out.length<n;dx++){if(Math.max(Math.abs(dx),Math.abs(dy))!==r)continue;const x=Math.floor(s.x)+dx,y=Math.floor(s.y)+dy;if(x<1||y<1||x>=W-1||y>=H-1)continue;const i=y*W+x;if(ter[i]===1||ter[i]===4||block[i])continue;out.push({x:x+.5,y:y+.5})}return out}
function unloadShip(s){const ids=(s.cargo||[]).filter(id=>ents.has(id));const sp=landSpots(s,ids.length);if(!sp.length){if(s.o===0)toast('Bring the transport next to the shore to unload.','bad');return false}
 ids.forEach((id,k)=>{const u=ents.get(id);const p=sp[k%sp.length];u.gar=0;u.x=p.x;u.y=p.y;u.path=null;u.task=null});s.cargo=[];if(s.o===0){sfx('ackS');panelDirty=true}return true}
function doBoard(u,t,dt){const s=ents.get(t.id);if(!s||s.dead||s.o!==u.o||(s.cargo||[]).length>=U[s.type].cap){u.task=null;return}
 // within 2 tiles boards at once; a unit that has walked as close as the shore allows (a ship moored a little off the beach) boards from up to 3.3
 {const bd=Math.hypot(s.x-u.x,s.y-u.y);if(bd<2||(bd<3.3&&(t.n||0)>=2&&(!u.path||!u.path.length))){(s.cargo||(s.cargo=[])).push(u.id);u.gar=s.id;u.task=null;u.path=null;if(s.o===0)panelDirty=true;return}}
 if(!u.path||!u.path.length){if(u.rp>0||pathBusy(u))return;t.n=(t.n||0)+1;if(t.n>6){if(u.o===0)toastOnce('board','Some units cannot reach the transport. Move it next to the shore near them.');u.noFer=S.t+60;u.task=null;return}u.rp=.6;goPoint(u,s.x,s.y)}
 if(stalled(u,'bd',dt,12)){u.noFer=S.t+60;u.task=null;u.path=null;return}step(u,dt)}
function doLand(u,t,dt){if(!t.sx){const sp=shoreNear(t.x,t.y);if(!sp){if(u.o===0)toast('No shore near there to land.','bad');u.task=null;return}t.sx=sp.x;t.sy=sp.y}
 if(Math.hypot(t.sx-u.x,t.sy-u.y)<.9){u.path=null;u.task=null;unloadShip(u);return}
 if(!u.path||!u.path.length){if(u.rp>0||pathBusy(u))return;t.n=(t.n||0)+1;if(t.n>5){u.task=null;unloadShip(u);return}u.rp=.5;goPoint(u,t.sx,t.sy)}step(u,dt)}
function cargoFollow(){for(const s of units){if(!s.cargo||!s.cargo.length)continue;for(const id of s.cargo){const u=ents.get(id);if(u){u.x=s.x;u.y=s.y}}}}
function demoBlast(u,e){const x=e.k==='b'?e.x+e.w/2:e.x,y=e.k==='b'?e.y+e.h/2:e.y;for(const q of [...units,...blds]){if(q===e||!isEnemy(u.o,q.o))continue;const d=q.k==='b'?rectDist(x,y,q.x,q.y,q.w,q.h):Math.hypot(q.x-x,q.y-y);if(d<1.8)hit(q,60*(1-d/2),u.o,u.id)}
 for(let k=0;k<8;k++)fx.push({k:'dust',x:x+(Math.random()-.5)*1.5,y:y+(Math.random()-.5)*1.5,t:0,life:.9,s:.7});sfx('crash',x,y);kill(u,u.o)}

function hiGround(u,e){if(!elevL||u.nav)return 0;const c=e.k==='b'?{x:e.x+e.w/2,y:e.y+e.h/2}:e;const a=elevL[(u.y|0)*W+(u.x|0)],b=elevL[(c.y|0)*W+(c.x|0)];return a>b?1:a<b?-1:0}
