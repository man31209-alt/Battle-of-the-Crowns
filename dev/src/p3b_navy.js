
/* ---------- navies: transports that carry armies, fire ships, demolition ships ---------- */
const isTransport=u=>!!(u&&U[u.type]&&U[u.type].cap);
function shoreNear(x,y,maxR=14){let best=null,bd=1e9;const x0=Math.max(1,Math.floor(x-maxR)),x1=Math.min(W-2,Math.ceil(x+maxR)),y0=Math.max(1,Math.floor(y-maxR)),y1=Math.min(H-2,Math.ceil(y+maxR));
 for(let yy=y0;yy<=y1;yy++)for(let xx=x0;xx<=x1;xx++){const i=yy*W+xx;if(ter[i]!==1||block[i])continue;let coast=false;for(let k=0;k<4;k++){const j=(yy+DY[k])*W+xx+DX[k];if(ter[j]!==1&&ter[j]!==4&&!block[j]){coast=true;break}}if(!coast)continue;const d=Math.hypot(xx+.5-x,yy+.5-y);if(d<bd){bd=d;best={x:xx+.5,y:yy+.5}}}return best}
/* where a transport moors to take a soldier aboard: a shore tile on the ship's own sea whose beach is on the soldier's own land, as near the soldier as possible */
function moorFor(u,s,maxR){const m=seaMap(),sc=m.c[(s.y|0)*W+(s.x|0)],lcm=landComp(),lc=lcm[(u.y|0)*W+(u.x|0)];let best=null,bd=1e9;const x0=Math.max(1,Math.floor(u.x-maxR)),x1=Math.min(W-2,Math.ceil(u.x+maxR)),y0=Math.max(1,Math.floor(u.y-maxR)),y1=Math.min(H-2,Math.ceil(u.y+maxR));
 for(let yy=y0;yy<=y1;yy++)for(let xx=x0;xx<=x1;xx++){const i=yy*W+xx;if(ter[i]!==1||block[i]||(sc&&m.c[i]!==sc))continue;let coast=false;for(let k=0;k<4;k++){const j=(yy+DY[k])*W+xx+DX[k];if(ter[j]!==1&&ter[j]!==4&&!block[j]&&(!lc||lcm[j]===lc)){coast=true;break}}if(!coast)continue;const d=Math.hypot(xx+.5-u.x,yy+.5-u.y)+.3*Math.hypot(xx+.5-s.x,yy+.5-s.y);if(d<bd){bd=d;best={x:xx+.5,y:yy+.5}}}return best||shoreNear(u.x,u.y,maxR)}
/* the open sea is the largest body of water: fleets handed out by missions must start on it, never in a pond or a walled-off corner */
function seaMap(){const c=new Int32Array(N),sz=[0];let id=0;const q=new Int32Array(N);for(let s0=0;s0<N;s0++){if(c[s0]||ter[s0]!==1)continue;id++;let h=0,t=0;q[t++]=s0;c[s0]=id;while(h<t){const i=q[h++],x=i%W;if(block[i])continue;if(x>0&&!c[i-1]&&ter[i-1]===1){c[i-1]=id;q[t++]=i-1}if(x<W-1&&!c[i+1]&&ter[i+1]===1){c[i+1]=id;q[t++]=i+1}if(i>=W&&!c[i-W]&&ter[i-W]===1){c[i-W]=id;q[t++]=i-W}if(i<N-W&&!c[i+W]&&ter[i+W]===1){c[i+W]=id;q[t++]=i+W}}sz.push(t)}let big=0;for(let k=1;k<sz.length;k++)if(sz[k]>sz[big])big=k;return {c,big}}
function openShore(x,y,maxR=14){const m=seaMap();let best=null,bd=1e9;for(let yy=1;yy<H-1;yy++)for(let xx=1;xx<W-1;xx++){const i=yy*W+xx;if(m.c[i]!==m.big||block[i])continue;const d=Math.hypot(xx+.5-x,yy+.5-y);if(d>maxR||d>=bd)continue;let coast=false;for(let k=0;k<4;k++){const j=(yy+DY[k])*W+xx+DX[k];if(ter[j]!==1&&ter[j]!==4&&!block[j]){coast=true;break}}if(coast){bd=d;best={x:xx+.5,y:yy+.5}}}return best||shoreNear(x,y,maxR)}
function seaSpots(w,n){const m=seaMap(),a=spotsNear(w,n*4,1).filter(q=>m.c[(q.y|0)*W+(q.x|0)]===m.big);return a.length?a.slice(0,n):spotsNear(w,n,1)}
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
/* Loading Docks were removed in v115: clear any left in an old save */
function pierPurge(){if(!S)return;for(const b of blds.slice())if(b.type==='pier')kill(b,null,true)}
function doBoard(u,t,dt){const s=ents.get(t.id);if(!s||s.dead||s.o!==u.o||(s.cargo||[]).length>=U[s.type].cap){u.task=null;return}
 /* the ship moors at a shore tile; troops form up on the beach beside it and go aboard one at a time */
 if(!s.moor){const sp=moorFor(u,s,20);if(!sp){u.noFer=S.t+60;u.task=null;return}s.moor={x:sp.x,y:sp.y};s.moorT=S.t}
 let m=s.moor,moored=Math.hypot(s.x-m.x,s.y-m.y)<2.4;
 if(!moored&&!s.task){if(S.t-(s.moorT||0)>25){/* the ship cannot get there: board where she lies */const sp=moorFor(u,s,32)||shoreNear(s.x,s.y,20);if(sp){s.moor=m={x:sp.x,y:sp.y};s.moorT=S.t}}s.task={k:'move',x:m.x,y:m.y};s.path=null}
 if(t.px==null||t.mx!==m.x||t.my!==m.y){const sp=landSpots(m,18);if(!sp.length){u.noFer=S.t+60;u.task=null;return}s._qn=((s._qn||0)+1)%sp.length;const q=sp[s._qn];t.px=q.x;t.py=q.y;t.mx=m.x;t.my=m.y;t.n=0;t.at=0;u.path=null}
 const dm=Math.hypot(u.x-m.x,u.y-m.y);
 if(Math.hypot(t.px-u.x,t.py-u.y)<1.1||dm<(moored?3.2:1.8)||t.at){u.path=null;if(moored&&!(s.loadT>S.t)){s.loadT=S.t+.28;(s.cargo||(s.cargo=[])).push(u.id);u.gar=s.id;u.task=null;if(s.o===0)panelDirty=true}return}
 if(!u.path||!u.path.length){if(u.rp>0||pathBusy(u))return;t.n=(t.n||0)+1;if(t.n>6){if(dm<5){t.at=1;return}if(u.o===0)toastOnce('board','Some units cannot reach the ship.');u.noFer=S.t+60;u.task=null;return}u.rp=.6;goPoint(u,t.px,t.py)}
 if(stalled(u,'bd',dt,12)){if(dm<5){t.at=1;u.path=null;return}u.noFer=S.t+60;u.task=null;u.path=null;return}step(u,dt)}
function doLand(u,t,dt){if(!t.sx){const sp=shoreNear(t.x,t.y);if(!sp){if(u.o===0)toast('No shore near there to land.','bad');u.task=null;return}t.sx=sp.x;t.sy=sp.y}
 if(Math.hypot(t.sx-u.x,t.sy-u.y)<.9){u.path=null;u.task=null;unloadShip(u);return}
 if(!u.path||!u.path.length){if(u.rp>0||pathBusy(u))return;t.n=(t.n||0)+1;if(t.n>5){u.task=null;if(!u.fer)unloadShip(u);return}u.rp=.5;goPoint(u,t.sx,t.sy)}step(u,dt)}
function cargoFollow(){for(const s of units){if(!s.cargo||!s.cargo.length)continue;for(const id of s.cargo){const u=ents.get(id);if(u){u.x=s.x;u.y=s.y}}}}
function demoBlast(u,e){const x=e.k==='b'?e.x+e.w/2:e.x,y=e.k==='b'?e.y+e.h/2:e.y;for(const q of [...units,...blds]){if(q===e||!isEnemy(u.o,q.o))continue;const d=q.k==='b'?rectDist(x,y,q.x,q.y,q.w,q.h):Math.hypot(q.x-x,q.y-y);if(d<1.8)hit(q,60*(1-d/2),u.o,u.id)}
 for(let k=0;k<8;k++)fx.push({k:'dust',x:x+(Math.random()-.5)*1.5,y:y+(Math.random()-.5)*1.5,t:0,life:.9,s:.7});sfx('crash',x,y);kill(u,u.o)}

function hiGround(u,e){if(!elevL||u.nav)return 0;const c=e.k==='b'?{x:e.x+e.w/2,y:e.y+e.h/2}:e;const a=elevL[(u.y|0)*W+(u.x|0)],b=elevL[(c.y|0)*W+(c.x|0)];return a>b?1:a<b?-1:0}
