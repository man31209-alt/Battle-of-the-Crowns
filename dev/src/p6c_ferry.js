
/* ---------- AI sea crossings: computer players ferry armies by transport cog ---------- */
let isleFor=null,isle=null;
function isleMap(){if(isleFor===S&&isle&&isle.length===N)return isle;isleFor=S;isle=new Int32Array(N).fill(-1);let id=0;const q=new Int32Array(N);
 for(let s=0;s<N;s++){if(isle[s]>=0||ter[s]===1||ter[s]===4)continue;let h=0,t=0;q[t++]=s;isle[s]=id;while(h<t){const i=q[h++],x=i%W,y=(i/W)|0;for(let k=0;k<4;k++){const nx=x+DX[k],ny=y+DY[k];if(nx<0||ny<0||nx>=W||ny>=H)continue;const j=ny*W+nx;if(isle[j]>=0||ter[j]===1||ter[j]===4)continue;isle[j]=id;q[t++]=j}}id++}
 return isle}
function isleAt(x,y){const m=isleMap();x=clamp(Math.floor(x),0,W-1);y=clamp(Math.floor(y),0,H-1);let v=m[y*W+x];if(v>=0)return v;for(let r=1;r<4;r++)for(let k=0;k<8;k++){const xx=x+DX[k]*r,yy=y+DY[k]*r;if(xx>=0&&yy>=0&&xx<W&&yy<H&&m[yy*W+xx]>=0)return m[yy*W+xx]}return -1}
const bIsle=b=>isleAt(b.x+b.w/2,b.y+b.h/2);
function coastPoint(isl,tx,ty){const m=isleMap(),sea=seaMap();let best=null,bd=1e9;for(let y=1;y<H-1;y+=1)for(let x=1;x<W-1;x+=1){const i=y*W+x;if(m[i]!==isl||block[i])continue;let wet=false;for(let k=0;k<4;k++){const j=(y+DY[k])*W+x+DX[k];if(ter[j]===1&&sea.c[j]===sea.big){wet=true;break}}if(!wet)continue;const d=Math.hypot(x-tx,y-ty);if(d<bd){bd=d;best={x:x+.5,y:y+.5}}}return best}
function ferryTick(){if(!S||S.editor)return;airborneTick();for(const p of P){if(!p.ai||p.alive===false)continue;const ai=p.ai;const tc=blds.find(b=>b.o===p.i&&(b.type==='tc'||b.type==='castle'));if(!tc)continue;const hi=bIsle(tc);
 if(ai.ferT==null||S.t>=ai.ferT){ai.ferT=S.t+30;const foes=blds.filter(b=>isEnemy(p.i,b.o)&&(b.type==='tc'||b.type==='castle'));ai.overseas=foes.length>0&&foes.every(b=>bIsle(b)!==hi);
  if(ai.overseas){const t=foes.sort((a,b)=>Math.hypot(a.x-tc.x,a.y-tc.y)-Math.hypot(b.x-tc.x,b.y-tc.y))[0];ai.ferTgt={id:t.id,isl:bIsle(t),pt:coastPoint(bIsle(t),t.x+t.w/2,t.y+t.h/2)}}}
 if(!ai.overseas||!ai.ferTgt||!ai.ferTgt.pt)continue;
 const cogs=units.filter(u=>u.o===p.i&&u.type==='cog'),dock=blds.find(b=>b.o===p.i&&b.type==='dock'&&b.built>=1);
 if(dock&&!dock.queue.length&&cogs.length<ferWant(p)&&p.phase>=0){const c=costOf(p,U.cog.cost,'u','cog');if(afford(p,c)&&p.pop<p.popCap){pay(p,c);dock.queue.push({u:'cog',p:0})}}
 const waiting=[...ai.waves].map(id=>ents.get(id)).filter(u=>u&&!u.gar&&!u.nav&&!u.air&&!ud(u).amph&&!(u.noFer>S.t)&&isleAt(u.x,u.y)===hi);
 /* the fleet sails together: loaded transports wait for each other, then go with the warships */{const rd=cogs.filter(c=>c.fer&&c.fer.st==='load'&&c.fer.rdy&&(c.cargo||[]).some(id=>ents.has(id)));if(rd.length){const first=Math.min(...rd.map(c=>c.fer.rdy)),more=cogs.some(c=>c.fer&&c.fer.st==='load'&&!c.fer.rdy&&waiting.some(u=>u.task&&u.task.k==='board'&&u.task.id===c.id));if(!more||S.t-first>45)fleetGo(p,ai,rd,dock||tc)}}
 for(const c of cogs){const f=c.fer||(c.fer={st:'load',t0:S.t});const cargo=(c.cargo||[]).filter(id=>ents.has(id)).length;
  if(f.st==='go'){if(!cargo&&!c.task){f.st='back';const home=dock||tc;c.task={k:'move',x:home.x+home.w/2,y:home.y+home.h/2};c.path=null}else if(cargo&&(!c.task||S.t-(f.g0||S.t)>140)){/* could not get ashore there: try another beach on the same island */f.g0=S.t;f.tries=(f.tries||0)+1;const T=ents.get(ai.ferTgt.id),sp=10+f.tries*8,alt=T?coastPoint(ai.ferTgt.isl,T.x+2+(Math.random()-.5)*sp,T.y+2+(Math.random()-.5)*sp):null,q=alt||ai.ferTgt.pt;c.task={k:'land',x:q.x,y:q.y};c.path=null}continue}
  if(f.st==='back'){if(!c.task){f.st='load';f.t0=S.t;c.moor=null}continue}
  if(!c.moor){const sp=(dock&&shoreNear(dock.x+1,dock.y+1,14))||shoreNear(c.x,c.y,20);if(sp){c.moor={x:sp.x,y:sp.y};c.moorT=S.t}}if(c.moor&&!c.task&&Math.hypot(c.x-c.moor.x,c.y-c.moor.y)>2.2){if(S.t-(c.moorT||0)>40){const sp=shoreNear(c.x,c.y,20);if(sp){c.moor={x:sp.x,y:sp.y};c.moorT=S.t}}c.task={k:'move',x:c.moor.x,y:c.moor.y};c.path=null}if(!waiting.length&&!cargo)continue;
  const room=U.cog.cap-cargo;const boarding=waiting.filter(u=>u.task&&u.task.k==='board'&&u.task.id===c.id).length;let free=room-boarding;
  for(const u of waiting){if(free<=0)break;if(u.task&&u.task.k==='board')continue;u.task={k:'board',id:c.id};u.path=null;free--}
  if(!cargo)f.t0=S.t;const still=waiting.some(u=>!(u.task&&u.task.k==='board'));
  if(cargo>0&&!f.rdy&&(room<=0||(!boarding&&!still)||S.t-f.t0>40))f.rdy=S.t;if(!cargo)f.rdy=0}}}
/* how many transports a computer player keeps: more in later ages and on harder settings */
function ferWant(p){const d=p.ai.diff;return p.phase>=6?(d>=2?4:d>=1?3:2):(d>=1?2:1)}
/* the invasion fleet leaves: transports head for beaches side by side, warships go ahead to cover them, a carrier stands off, swimming tanks set out */
function fleetGo(p,ai,rd,home){const pt=ai.ferTgt.pt,T=ents.get(ai.ferTgt.id);rd.forEach((c,k)=>{const f=c.fer;f.st='go';f.rdy=0;f.g0=S.t;f.tries=0;const s=Math.ceil(k/2)*3*(k%2?1:-1),q=k&&T?(coastPoint(ai.ferTgt.isl,pt.x+s,pt.y-s)||pt):pt;c.task={k:'land',x:q.x,y:q.y};c.path=null});
 ai.fleets=(ai.fleets||0)+1;ai.fleetMax=Math.max(ai.fleetMax||0,rd.length);if(peace())return;
 let esc=0;for(const u of units){if(u.o!==p.i||!u.nav||u.air||u.gar||u.dead||!(U[u.type].atk>0)||u.type==='submarine'||u.type==='carrier'||u.type==='fishboat')continue;u.task={k:'move',x:pt.x,y:pt.y,amove:1};u.path=null;u.esc=S.t+200;esc++}ai.escMax=Math.max(ai.escMax||0,esc);
 const car=units.find(u=>u.o===p.i&&u.type==='carrier'&&!u.dead);if(car){const dx=home.x-pt.x,dy=home.y-pt.y,L=Math.hypot(dx,dy)||1,s=seaSpots({x:clamp(pt.x+dx/L*9,2,W-3),y:clamp(pt.y+dy/L*9,2,H-3)},1)[0];if(s){car.task={k:'move',x:s.x,y:s.y};car.path=null;car.esc=S.t+200;ai.carGo=(ai.carGo||0)+1}}
 if(T)for(const u of units)if(u.o===p.i&&ud(u).amph&&!u.gar&&!u.dead&&isleAt(u.x,u.y)!==ai.ferTgt.isl){ai.waves.add(u.id);u.task={k:'atk',id:T.id,wave:1};u.path=null}
 if(T&&T.o===0&&!S.spectate&&blds.some(b=>b.o===0&&b.type==='lighthouse'&&b.built>=1&&Math.hypot(bcx(b)-pt.x,bcy(b)-pt.y)<45))toast('The lighthouse keeper reports '+p.civN+' ships putting to sea: '+rd.length+' transport'+(rd.length>1?'s':'')+(esc?' with '+esc+' warship'+(esc>1?'s':''):'')+'.','bad',{x:rd[0].x,y:rd[0].y})}

/* ---------- AI airborne assault: transport planes fly to an enemy town, drop paratroopers beside it, fly home ---------- */
function dropZone(o,b){const cx=b.x+b.w/2,cy=b.y+b.h/2,c=[];for(let r=3;r<=6;r++)for(let k=0;k<16;k++){const a=k*Math.PI/8,x=Math.floor(cx+Math.cos(a)*r),y=Math.floor(cy+Math.sin(a)*r);if(x<2||y<2||x>=W-2||y>=H-2)continue;const i=y*W+x;if(ter[i]===1||ter[i]===4||block[i])continue;
  /* stay out from under towers, bunkers and anti-air */let hot=0;for(const d of blds){if(!isEnemy(o,d.o)||d.built<1)continue;const D=B[d.type];if(!(D.arr||D.atk||d.type==='sam'||d.type==='bunker'))continue;if(Math.hypot(d.x+D.w/2-x,d.y+D.h/2-y)<6)hot++}c.push({x:x+.5,y:y+.5,hot})}
 if(!c.length)return null;c.sort((a,b)=>a.hot-b.hot);const best=c.filter(q=>q.hot===c[0].hot);return best[Math.floor(Math.random()*best.length)]}
function airborneTick(){if(peace())return;for(const p of P){if(!p.ai||p.alive===false||p.phase<8)continue;const ai=p.ai,planes=units.filter(u=>u.o===p.i&&u.type==='transport'&&!u.dead);
  /* an island power keeps a second plane */if(ai.overseas&&ai.diff>=1&&planes.length===1&&p.res.gold>1200&&p.res.wood>500&&p.pop<p.popCap-6){const af=blds.find(b=>b.o===p.i&&b.type==='airfield'&&b.built>=1&&!b.queue.length),c=costOf(p,U.transport.cost,'u','transport');if(af&&afford(p,c)){pay(p,c);af.queue.push({u:'transport',p:0})}}
  const needF=ai.overseas?450:650,needG=ai.overseas?300:450;
  for(const t of planes){if(t.rtb||t.gar||(t.x21&&t.x21.run))continue;/* v126: a plane on a supply or leaflet run finishes it first */const ready=(t.abCd||0)<=S.t+12&&p.res.food>=needF&&p.res.gold>=needG&&p.pop+5<=p.popCap;
   if(!ready){if(t.dz){t.dz=null}if(!t.gnd&&!t.fl&&(!t.task||t.task.k==='atk')){const b=airBase(t);if(b&&b.d>3){t.task={k:'move',x:b.x,y:b.y};t.path=null}else if(t.task)t.task=null}continue}
   let T=t.dz&&ents.get(t.dz.id);if(!T||T.dead||!isEnemy(p.i,T.o)){t.dz=null;const foes=blds.filter(b=>isEnemy(p.i,b.o)&&b.built>=1&&(b.type==='tc'||b.type==='castle'));const pool=foes.length?foes:blds.filter(b=>isEnemy(p.i,b.o)&&!B[b.type].flat&&!B[b.type].wall);if(!pool.length)continue;
    T=pool.sort((a,b)=>Math.hypot(a.x-t.x,a.y-t.y)-Math.hypot(b.x-t.x,b.y-t.y))[0];const z=dropZone(p.i,T);if(!z)continue;t.dz={id:T.id,x:z.x,y:z.y}}
   const d=Math.hypot(t.dz.x-t.x,t.dz.y-t.y);
   if(d<1.6){if((t.abCd||0)<=S.t){const before=new Set(units.map(u=>u.id));if(useAbil(t,'paradrop')){for(const u of units)if(!before.has(u.id)&&u.o===p.i){ai.waves.add(u.id);u.task={k:'atk',id:T.id,wave:1};u.path=null}ai.drops=(ai.drops||0)+1;if(T.o===0&&!(airborneTick.t>S.t)){airborneTick.t=S.t+60;toast('Enemy paratroopers are landing by our town!','bad',{x:t.dz.x,y:t.dz.y})}}
     t.dz=null;const b=airBase(t);if(b){t.task={k:'move',x:b.x,y:b.y};t.path=null}}}
   else if(!t.task||t.task.k!=='move'||Math.hypot(t.task.x-t.dz.x,t.task.y-t.dz.y)>.5){t.task={k:'move',x:t.dz.x,y:t.dz.y};t.path=null}}}}
