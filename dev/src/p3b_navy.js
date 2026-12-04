
/* ---------- navies: transports that carry armies, fire ships, demolition ships ---------- */
const isTransport=u=>!!(u&&U[u.type]&&U[u.type].cap);
function shoreNear(x,y,maxR=14){let best=null,bd=1e9;const x0=Math.max(1,Math.floor(x-maxR)),x1=Math.min(W-2,Math.ceil(x+maxR)),y0=Math.max(1,Math.floor(y-maxR)),y1=Math.min(H-2,Math.ceil(y+maxR));
 for(let yy=y0;yy<=y1;yy++)for(let xx=x0;xx<=x1;xx++){const i=yy*W+xx;if(ter[i]!==1||block[i])continue;let coast=false;for(let k=0;k<4;k++){const j=(yy+DY[k])*W+xx+DX[k];if(ter[j]!==1&&ter[j]!==4&&!block[j]){coast=true;break}}if(!coast)continue;const d=Math.hypot(xx+.5-x,yy+.5-y);if(d<bd){bd=d;best={x:xx+.5,y:yy+.5}}}return best}
function landSpots(s,n){const out=[];for(let r=1;r<=4&&out.length<n;r++)for(let dy=-r;dy<=r&&out.length<n;dy++)for(let dx=-r;dx<=r&&out.length<n;dx++){if(Math.max(Math.abs(dx),Math.abs(dy))!==r)continue;const x=Math.floor(s.x)+dx,y=Math.floor(s.y)+dy;if(x<1||y<1||x>=W-1||y>=H-1)continue;const i=y*W+x;if(ter[i]===1||ter[i]===4||block[i])continue;out.push({x:x+.5,y:y+.5})}return out}
function unloadShip(s){const ids=(s.cargo||[]).filter(id=>ents.has(id));const sp=landSpots(s,ids.length);if(!sp.length){if(s.o===0)toast('Bring the transport next to the shore to unload.','bad');return false}
 ids.forEach((id,k)=>{const u=ents.get(id);const p=sp[k%sp.length];u.gar=0;u.x=p.x;u.y=p.y;u.path=null;u.task=null});s.cargo=[];if(s.o===0){sfx('ackS');panelDirty=true}return true}
/* loading docks: land units board transports only at a friendly Loading Dock (pier). They form up on the shore beside it and go aboard one at a time
   once the ship is moored there. Unloading still happens on any beach. */
const pierOk=(b,o)=>b.type==='pier'&&b.built>=1&&!b.dead&&gateFriend(b,o);
function pierFor(o,x,y){let best=null,bd=1e9;for(const b of blds){if(!pierOk(b,o))continue;const d=Math.hypot(b.x+1-x,b.y+1-y);if(d<bd){bd=d;best=b}}return best}
function pierMoor(b){let best=null,bs=-1;for(let y=b.y-1;y<=b.y+b.h;y++)for(let x=b.x-1;x<=b.x+b.w;x++){if(x>=b.x&&x<b.x+b.w&&y>=b.y&&y<b.y+b.h)continue;if(x<1||y<1||x>=W-1||y>=H-1)continue;const i=y*W+x;if(ter[i]!==1||block[i]||occ[i])continue;
  let s=0;for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++){const xx=x+dx,yy=y+dy;if(xx>=0&&yy>=0&&xx<W&&yy<H&&ter[yy*W+xx]===1&&!block[yy*W+xx])s++}if(s>bs){bs=s;best={x:x+.5,y:y+.5}}}return best}
const pierMoored=(s,b)=>rectDist(s.x,s.y,b.x,b.y,b.w,b.h)<=3.2;
function shipToPier(s,b){if(pierMoored(s,b))return;const m=pierMoor(b);if(m){s.task={k:'move',x:m.x,y:m.y};s.path=null}}
/* any player who already has transports or a dock but no loading dock (old saves, mission set-ups) is given one beside it */
/* would a building on these tiles wall ships into a small pocket of water? */
function seaSeals(x,y,w,h){const inF=(xx,yy)=>xx>=x&&xx<x+w&&yy>=y&&yy<y+h,seenS=new Set();
 for(let yy=y-1;yy<=y+h;yy++)for(let xx=x-1;xx<=x+w;xx++){if(inF(xx,yy)||xx<0||yy<0||xx>=W||yy>=H)continue;const s=yy*W+xx;if(ter[s]!==1||block[s]||seenS.has(s))continue;
  const q=[s],mine=new Set([s]);let open=false;while(q.length){const i=q.pop(),cx=i%W,cy=(i/W)|0;if(mine.size>=90){open=true;break}for(let k=0;k<4;k++){const nx=cx+DX[k],ny=cy+DY[k];if(nx<0||ny<0||nx>=W||ny>=H||inF(nx,ny))continue;const j=ny*W+nx;if(ter[j]!==1||block[j]||mine.has(j))continue;if(seenS.has(j)){open=true;break}mine.add(j);q.push(j)}if(open)break}
  if(!open)return true;for(const j of mine)seenS.add(j)}
 return false}
function pierGrant(){if(!S||S.editor)return;for(const p of P){if(p.alive===false||blds.some(b=>b.o===p.i&&b.type==='pier'))continue;const a=units.find(u=>u.o===p.i&&isTransport(u)&&!u.air)||blds.find(b=>b.o===p.i&&b.type==='dock');if(!a)continue;const ax=Math.floor(a.x),ay=Math.floor(a.y);let done=false;
  for(let r=1;r<=14&&!done;r++)for(let y=ay-r;y<=ay+r&&!done;y++)for(let x=ax-r;x<=ax+r&&!done;x++){if(Math.max(Math.abs(x-ax),Math.abs(y-ay))!==r)continue;if(canPlace('pier',x,y,p.i||1,false)&&!seaSeals(x,y,2,2)){mkBld('pier',p.i,x,y,true);if(p.i===0)for(let yy=y-2;yy<=y+3;yy++)for(let xx=x-2;xx<=x+3;xx++)if(xx>=0&&yy>=0&&xx<W&&yy<H)explored[yy*W+xx]=1;done=true}}}}
function doBoard(u,t,dt){const s=ents.get(t.id);if(!s||s.dead||s.o!==u.o||(s.cargo||[]).length>=U[s.type].cap){u.task=null;return}
 let pr=t.pier?ents.get(t.pier):null;if(!pr||!pierOk(pr,u.o)){pr=pierFor(u.o,u.x,u.y);t.pier=pr?pr.id:0;t.px=null}
 if(!pr){if(u.o===0)toastOnce('nopier','Troops board ships at a Loading Dock. Build one on the shore.',20);u.task=null;u.path=null;return}
 if(t.px==null){const sp=landSpots({x:pr.x+pr.w/2,y:pr.y+pr.h/2},18);if(!sp.length){u.noFer=S.t+60;u.task=null;return}pr._qn=((pr._qn||0)+1)%sp.length;const q=sp[pr._qn];t.px=q.x;t.py=q.y;u.path=null}
 const moored=pierMoored(s,pr);if(!moored&&!s.task)shipToPier(s,pr);
 if(Math.hypot(t.px-u.x,t.py-u.y)<1.1||rectDist(u.x,u.y,pr.x,pr.y,pr.w,pr.h)<(moored?3:1.6)||t.at){u.path=null;u.face=pr.x+1-pr.y-1<u.x-u.y?-1:1;if(moored&&!(s.loadT>S.t)){s.loadT=S.t+.28;(s.cargo||(s.cargo=[])).push(u.id);u.gar=s.id;u.task=null;if(s.o===0)panelDirty=true}return}
 if(!u.path||!u.path.length){if(u.rp>0||pathBusy(u))return;t.n=(t.n||0)+1;if(t.n>6){if(rectDist(u.x,u.y,pr.x,pr.y,pr.w,pr.h)<4){t.at=1;return}if(u.o===0)toastOnce('board','Some units cannot reach the Loading Dock.');u.noFer=S.t+60;u.task=null;return}u.rp=.6;goPoint(u,t.px,t.py)}
 if(stalled(u,'bd',dt,12)){if(rectDist(u.x,u.y,pr.x,pr.y,pr.w,pr.h)<4){t.at=1;u.path=null;return}u.noFer=S.t+60;u.task=null;u.path=null;return}step(u,dt)}
function doLand(u,t,dt){if(!t.sx){const sp=shoreNear(t.x,t.y);if(!sp){if(u.o===0)toast('No shore near there to land.','bad');u.task=null;return}t.sx=sp.x;t.sy=sp.y}
 if(Math.hypot(t.sx-u.x,t.sy-u.y)<.9){u.path=null;u.task=null;unloadShip(u);return}
 if(!u.path||!u.path.length){if(u.rp>0||pathBusy(u))return;t.n=(t.n||0)+1;if(t.n>5){u.task=null;if(!u.fer)unloadShip(u);return}u.rp=.5;goPoint(u,t.sx,t.sy)}step(u,dt)}
function cargoFollow(){for(const s of units){if(!s.cargo||!s.cargo.length)continue;for(const id of s.cargo){const u=ents.get(id);if(u){u.x=s.x;u.y=s.y}}}}
function demoBlast(u,e){const x=e.k==='b'?e.x+e.w/2:e.x,y=e.k==='b'?e.y+e.h/2:e.y;for(const q of [...units,...blds]){if(q===e||!isEnemy(u.o,q.o))continue;const d=q.k==='b'?rectDist(x,y,q.x,q.y,q.w,q.h):Math.hypot(q.x-x,q.y-y);if(d<1.8)hit(q,60*(1-d/2),u.o,u.id)}
 for(let k=0;k<8;k++)fx.push({k:'dust',x:x+(Math.random()-.5)*1.5,y:y+(Math.random()-.5)*1.5,t:0,life:.9,s:.7});sfx('crash',x,y);kill(u,u.o)}

function hiGround(u,e){if(!elevL||u.nav)return 0;const c=e.k==='b'?{x:e.x+e.w/2,y:e.y+e.h/2}:e;const a=elevL[(u.y|0)*W+(u.x|0)],b=elevL[(c.y|0)*W+(c.x|0)];return a>b?1:a<b?-1:0}
