
/* ---------- AI sea crossings: computer players ferry armies by transport cog ---------- */
let isleFor=null,isle=null;
function isleMap(){if(isleFor===S&&isle&&isle.length===N)return isle;isleFor=S;isle=new Int32Array(N).fill(-1);let id=0;const q=new Int32Array(N);
 for(let s=0;s<N;s++){if(isle[s]>=0||ter[s]===1||ter[s]===4)continue;let h=0,t=0;q[t++]=s;isle[s]=id;while(h<t){const i=q[h++],x=i%W,y=(i/W)|0;for(let k=0;k<4;k++){const nx=x+DX[k],ny=y+DY[k];if(nx<0||ny<0||nx>=W||ny>=H)continue;const j=ny*W+nx;if(isle[j]>=0||ter[j]===1||ter[j]===4)continue;isle[j]=id;q[t++]=j}}id++}
 return isle}
function isleAt(x,y){const m=isleMap();x=clamp(Math.floor(x),0,W-1);y=clamp(Math.floor(y),0,H-1);let v=m[y*W+x];if(v>=0)return v;for(let r=1;r<4;r++)for(let k=0;k<8;k++){const xx=x+DX[k]*r,yy=y+DY[k]*r;if(xx>=0&&yy>=0&&xx<W&&yy<H&&m[yy*W+xx]>=0)return m[yy*W+xx]}return -1}
const bIsle=b=>isleAt(b.x+b.w/2,b.y+b.h/2);
function coastPoint(isl,tx,ty){const m=isleMap();let best=null,bd=1e9;for(let y=1;y<H-1;y+=1)for(let x=1;x<W-1;x+=1){const i=y*W+x;if(m[i]!==isl||block[i])continue;let wet=false;for(let k=0;k<4;k++)if(ter[(y+DY[k])*W+x+DX[k]]===1){wet=true;break}if(!wet)continue;const d=Math.hypot(x-tx,y-ty);if(d<bd){bd=d;best={x:x+.5,y:y+.5}}}return best}
function ferryTick(){if(!S||S.editor)return;for(const p of P){if(!p.ai||p.alive===false)continue;const ai=p.ai;const tc=blds.find(b=>b.o===p.i&&(b.type==='tc'||b.type==='castle'));if(!tc)continue;const hi=bIsle(tc);
 if(ai.ferT==null||S.t>=ai.ferT){ai.ferT=S.t+30;const foes=blds.filter(b=>isEnemy(p.i,b.o)&&(b.type==='tc'||b.type==='castle'));ai.overseas=foes.length>0&&foes.every(b=>bIsle(b)!==hi);
  if(ai.overseas){const t=foes.sort((a,b)=>Math.hypot(a.x-tc.x,a.y-tc.y)-Math.hypot(b.x-tc.x,b.y-tc.y))[0];ai.ferTgt={id:t.id,isl:bIsle(t),pt:coastPoint(bIsle(t),t.x+t.w/2,t.y+t.h/2)}}}
 if(!ai.overseas||!ai.ferTgt||!ai.ferTgt.pt)continue;
 const cogs=units.filter(u=>u.o===p.i&&u.type==='cog'),dock=blds.find(b=>b.o===p.i&&b.type==='dock'&&b.built>=1);
 if(dock&&!dock.queue.length&&cogs.length<(ai.diff>=1?2:1)&&p.phase>=0){const c=costOf(p,U.cog.cost,'u','cog');if(afford(p,c)&&p.pop<p.popCap){pay(p,c);dock.queue.push({u:'cog',p:0})}}
 const waiting=[...ai.waves].map(id=>ents.get(id)).filter(u=>u&&!u.gar&&!u.nav&&!(u.noFer>S.t)&&isleAt(u.x,u.y)===hi);
 for(const c of cogs){const f=c.fer||(c.fer={st:'load',t0:S.t});const cargo=(c.cargo||[]).filter(id=>ents.has(id)).length;
  if(f.st==='go'){if(!cargo&&!c.task){f.st='back';const home=dock||tc;c.task={k:'move',x:home.x+home.w/2,y:home.y+home.h/2};c.path=null}else if(cargo&&!c.task){c.task={k:'land',x:ai.ferTgt.pt.x,y:ai.ferTgt.pt.y};c.path=null}continue}
  if(f.st==='back'){if(!c.task){f.st='load';f.t0=S.t}continue}
  if(!waiting.length&&!cargo){if(!c.task&&dock&&Math.hypot(c.x-dock.x-1,c.y-dock.y-1)>5){c.task={k:'move',x:dock.x+1,y:dock.y+1};c.path=null}continue}
  const room=U.cog.cap-cargo;const boarding=waiting.filter(u=>u.task&&u.task.k==='board'&&u.task.id===c.id).length;let free=room-boarding;
  for(const u of waiting){if(free<=0)break;if(u.task&&u.task.k==='board')continue;u.task={k:'board',id:c.id};u.path=null;free--}
  if(!cargo)f.t0=S.t;const still=waiting.some(u=>!(u.task&&u.task.k==='board'));
  if(cargo>0&&(room<=0||(!boarding&&!still)||S.t-f.t0>40)){f.st='go';c.task={k:'land',x:ai.ferTgt.pt.x,y:ai.ferTgt.pt.y};c.path=null}}}}
