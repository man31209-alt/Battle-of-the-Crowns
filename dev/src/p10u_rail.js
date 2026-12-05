// ---- trains ----
// A Railway Station sits beside the track. Two stations joined by an unbroken line of rails are "linked".
// Goods trains (built at a station) shuttle between the two farthest linked stations and earn gold on every run.
// Troop trains: soldiers go inside a station, the player picks a linked station, and a train carries them there.
// A train is a unit, but it never path-finds: it runs along a list of rail tiles (u.rt.route).
const railRing=b=>{const out=[];for(let y=b.y-1;y<=b.y+b.h;y++)for(let x=b.x-1;x<=b.x+b.w;x++){if(x>=b.x&&x<b.x+b.w&&y>=b.y&&y<b.y+b.h)continue;if(x<0||y<0||x>=W||y>=H)continue;const i=y*W+x;if(roadM&&roadM[i]===2)out.push(i)}return out};
const RDX=[1,-1,0,0,1,1,-1,-1],RDY=[0,0,1,-1,1,-1,1,-1];
const RLC=new Map();
function railLinks(st){const hit=RLC.get(st.id);if(hit&&hit.t===S.tick&&hit.s===S)return hit.l;if(RLC.size>60)RLC.clear();if(roadDirty)roadSync();const out=[],start=railRing(st);RLC.set(st.id,{t:S.tick,s:S,l:out});if(!start.length)return out;
 const prev=new Map(),q=[];for(const i of start){prev.set(i,-1);q.push(i)}
 for(let h=0;h<q.length&&h<6000;h++){const c=q[h],cx=c%W,cy=(c/W)|0;for(let k=0;k<8;k++){const x=cx+RDX[k],y=cy+RDY[k];if(x<0||y<0||x>=W||y>=H)continue;const i=y*W+x;if(roadM[i]!==2||prev.has(i))continue;prev.set(i,c);q.push(i)}}
 for(const b of blds){if(b===st||b.o!==st.o||b.type!=='station'||b.built<1)continue;let end=-1,bl=1e9;for(const i of railRing(b)){if(!prev.has(i))continue;let n=0,c=i;while(c!==-1&&n<4000){c=prev.get(c);n++}if(n<bl){bl=n;end=i}}
  if(end<0)continue;const path=[];let c=end;while(c!==-1){path.push(c);c=prev.get(c)}path.reverse();if(path.length>=3)out.push({b,path,len:path.length})}
 out.sort((a,b)=>b.len-a.len);return out}
const trainSt=u=>{let best=null,bd=7;for(const b of blds){if(b.o!==u.o||b.type!=='station'||b.built<1)continue;const d=Math.hypot(b.x+1-u.x,b.y+1-u.y);if(d<bd){bd=d;best=b}}return best};
function trainPlace(u){const r=u.rt,n=r.route.length-1,s=clamp(r.s,0,n),i=Math.min(n-1,Math.floor(s)),f=s-i,a=r.route[i],b=r.route[i+1];const ax=a%W+.5,ay=((a/W)|0)+.5,bx=b%W+.5,by=((b/W)|0)+.5;
 u.x=ax+(bx-ax)*f;u.y=ay+(by-ay)*f;const dx=(bx-ax)*r.dir;if(Math.abs(dx)>.01)u.face=dx<0?-1:1}
function trainRoute(u){const st=(u.rt&&ents.get(u.rt.a))||trainSt(u);if(!st||st.dead||st.type!=='station'){u.rt=null;return false}const L=railLinks(st);if(!L.length){u.rt=null;if(u.o===0)toastOnce('trainline','The train has nowhere to go. Join this station to a second station with railway track.',60);return false}
 u.rt={route:L[0].path,s:0,dir:1,a:st.id,b:L[0].b.id,wait:2,cut:0};trainPlace(u);return true}
function trainGone(u){u.dead=true;ents.delete(u.id);const i=units.indexOf(u);if(i>=0)units.splice(i,1);P[u.o].pop--;const k=sel.indexOf(u.id);if(k>=0){sel.splice(k,1);panelDirty=true}}
function trainUnload(u,b){const ids=(u.cargo||[]).filter(id=>ents.has(id));const at=b&&!b.dead?b:{x:u.x|0,y:u.y|0,w:1,h:1,o:u.o};for(const id of ids){const c=ents.get(id),p=freeAround(at)||{x:u.x,y:u.y};c.gar=0;c.x=p.x+(Math.random()-.5)*.5;c.y=p.y+(Math.random()-.5)*.5;c.path=null;c.task=null;c.home={x:c.x,y:c.y}}u.cargo=[]}
function trainRun(u,dt){if(U[u.type].rfree)return freeRun(u,dt);u.task=null;u.path=null;const r=u.rt;
 if(!r||!r.route||r.route.length<2){if(u.cargo&&u.cargo.length)trainUnload(u,null);if((u.rtT||0)>S.t)return;u.rtT=S.t+2.5;trainRoute(u);return}
 trainPlace(u);if(r.wait>0){r.wait-=dt;return}
 const n=r.route.length-1;let s=r.s+r.dir*uSpd(u)*dt;const look=r.route[clamp(Math.round(s+r.dir*.6),0,n)];
 if(roadDirty)roadSync();if(roadM[look]!==2){/* the line is cut ahead */r.wait=1.5;if(++r.cut>4){if(u.o===0)toastOnce('traincut','A train is stuck: the railway line is broken.',40);if(r.troop){trainUnload(u,null);trainGone(u);return}u.rt={a:r.a};u.rtT=S.t+3}return}
 r.cut=0;u.mv=1;u.an+=dt*8;
 if(s>=n||s<=0){r.s=clamp(s,0,n);trainPlace(u);const A=ents.get(r.a),Bb=ents.get(r.b),dest=r.dir>0?Bb:A;
  if(r.troop){trainUnload(u,dest);if(u.o===0)sfx('ready');fx.push({k:'smoke',x:u.x,y:u.y,t:0,life:1.2,s:.8});trainGone(u);return}
  if(!A||!Bb||A.dead||Bb.dead||A.o!==u.o||Bb.o!==u.o){u.rt={a:A&&!A.dead?r.a:r.b};u.rtT=S.t+1;return}
  const d=Math.min(70,Math.hypot(A.x-Bb.x,A.y-Bb.y)),g=Math.max(10,Math.round(.022*d*d*embMul(u.o)*(P[u.o].m.trade||1)));P[u.o].res.gold+=g;P[u.o].st.gath+=g;P[u.o].st.rail=(P[u.o].st.rail||0)+g;if(u.o===0&&isVisibleTo0(u))fx.push({k:'gold',x:u.x,y:u.y,t:0,life:1.2,v:g});
  r.dir=-r.dir;r.wait=4;r.runs=(r.runs||0)+1;/* a new, longer line? take it at the home station */if(r.dir>0&&r.runs%4===0){const L=railLinks(A);if(L.length&&L[0].b.id!==r.b){u.rt={route:L[0].path,s:0,dir:1,a:A.id,b:L[0].b.id,wait:3,cut:0,runs:r.runs}}}return}
 r.s=s;trainPlace(u);
 if(SETS.gfx>0&&P[u.o].phase<8&&(u.puff=(u.puff||0)-dt)<=0&&vis[(u.y|0)*W+(u.x|0)]){u.puff=.35;fx.push({k:'smoke',x:u.x,y:u.y-.5,t:0,life:1.3,s:.42})}}
// the player sends the soldiers waiting in a station to a linked station
function trainSend(st,destId){const L=railLinks(st).find(l=>l.b.id===destId);if(!L){if(st.o===0)toast('That station is no longer joined to this one.','bad');return false}const ids=st.gar.filter(id=>ents.has(id));if(!ids.length){if(st.o===0)toast('Send soldiers inside the station first: select them, then tap the station.','bad');return false}
 const a=L.path[0],u=mkUnit('train',st.o,a%W+.5,((a/W)|0)+.5);u.hp=uMaxHp(u);u.rt={route:L.path,s:0,dir:1,a:st.id,b:destId,wait:1.2,cut:0,troop:1};u.cargo=ids;for(const id of ids)ents.get(id).gar=u.id;st.gar=[];calcPop(P[st.o]);if(st.o===0){sfx('horn');panelDirty=true}return u}
const compass8=(a,b)=>{const dx=b.x-a.x,dy=b.y-a.y,sx=dx-dy,sy=dx+dy;return ['east','south-east','south','south-west','west','north-west','north','north-east'][((Math.round(Math.atan2(sy,sx*2)/(Math.PI/4))%8)+8)%8]};
function stationPanel(b){if(b.built<1)return ['',''];const L=railLinks(b);let h='';if(!L.length)h+=`<div class="hint">No other station on this line yet. Lay railway track from beside this station to a second station.</div>`;
 else{for(const l of L)h+=btn('rsend:'+l.b.id,'u_train','Troops '+compass8(b,l.b),null,b.gar.length>0,'',l.len+' tiles');h+=`<div class="hint">Goods trains earn gold on every run between stations. To move soldiers by rail, send them inside this station, then pick where they go.</div>`}
 return [h,'rl'+L.map(l=>l.b.id).join('.')+':'+b.gar.length]}
// draw: locomotive and two wagons strung along the route
function trainPieces(u){const r=u.rt,out=[];if(!r||!r.route||r.route.length<2){out.push({x:u.x,y:u.y,mx:u.face<0?-1:1,my:0,k:0});return out}const n=r.route.length-1;
 const at=s=>{s=clamp(s,0,n);const i=Math.min(n-1,Math.floor(s)),f=s-i,a=r.route[i],b=r.route[i+1];return [a%W+.5+((b%W)-(a%W))*f,((a/W)|0)+.5+(((b/W)|0)-((a/W)|0))*f]};
 for(let k=0;k<(u.type==='railgun'?2:r.troop?4:3);k++){const s=r.s-r.dir*k*1.02;if(k&&(s<0||s>n))continue;const p=at(s),q=at(s+r.dir*.5),q0=at(s-r.dir*.5);let mx=q[0]-q0[0],my=q[1]-q0[1];if(Math.abs(mx)+Math.abs(my)<.01){mx=r.dir;my=0}out.push({x:p[0],y:p[1],mx,my,k})}return out}
function drawTrain(g,u){const ps=trainPieces(u).map(q=>{const p=PJ(q.x,q.y,0);return Object.assign(q,{px:p[0],py:p[1]})}).sort((a,b)=>a.py-b.py);const e3=P[u.o].phase>=8;
 for(const q of ps){const sx=q.mx-q.my,sy=q.mx+q.my,f=sx<-.001?-1:1,back=sy<-.001;/* troop trains: flat wagons of guns or tanks with a covered wagon for the men; goods trains carry a flat wagon from the Great War */const flat=q.k&&(u.rt&&u.rt.troop?q.k!==2:q.k===2&&P[u.o].phase>=7),base=u.type==='atrain'?(q.k?'u_awagon':'u_atrain'):u.type==='railgun'&&q.k?'u_railgun':!q.k?'u_train':flat?'u_flatcar':'u_railcar',nm=e3?[base+'_e3',base]:[base];let c=artOn()?(back?artSprite(nm.map(n=>n+'_b'),u.o):null)||artSprite(nm,u.o):null;
  g.save();g.translate(q.px,q.py);g.fillStyle='rgba(0,0,0,.28)';g.beginPath();g.ellipse(0,0,19,6,0,0,7);g.fill();g.scale(f,1);
  if(c){/* sized by length, so the engine and its wagons match */const w=(u.type==='railgun'&&q.k?72:u.type==='atrain'?56:q.k?50:(e3?58:62))*(back?.86:1),Hh=w*c.height/c.width;g.drawImage(mipOf(c,Hh*cam.z*DPR),-w/2,-Hh*.8,w,Hh)}
  else{/* no painting yet: a simple engine or wagon */const col=PCOL[u.o]||'#888';g.fillStyle=q.k?'#5a4632':'#2c2c30';g.fillRect(-15,-17,30,13);g.fillStyle=col;g.fillRect(-15,-9,30,3);if(!q.k){g.fillStyle='#1c1c20';g.fillRect(7,-25,5,9);g.fillRect(-15,-24,11,8)}g.fillStyle='#15151a';for(const wx of [-10,0,10]){g.beginPath();g.arc(wx,-2.5,3.2,0,7);g.fill()}}
  g.restore()}}
// the computer: a station at each end of its longest line, then goods trains for the gold
function aiStation(p,ai,mb,R){if(ai.t%30!==17||p.techs.indexOf('railways')<0)return;const o=p.i,sts=mb.filter(b=>b.type==='station');if(roadDirty)roadSync();
 if(sts.length<2){if(mb.some(b=>b.type==='station'&&b.built<1)||!afford(p,B.station.cost))return;const rails=mb.filter(b=>b.type==='rail'&&b.built>=1);if(rails.length<12)return;
  const bfs=s=>{const prev=new Map([[s,-1]]),q=[s];for(let h=0;h<q.length&&h<5000;h++){const c=q[h],cx=c%W,cy=(c/W)|0;for(let k=0;k<8;k++){const x=cx+RDX[k],y=cy+RDY[k];if(x<0||y<0||x>=W||y>=H)continue;const i=y*W+x;if(roadM[i]!==2||prev.has(i))continue;prev.set(i,c);q.push(i)}}return [q,prev]};
  let ends;if(sts.length){const rg=railRing(sts[0]);if(!rg.length)return;const [q]=bfs(rg[0]);ends=[q[q.length-1]]}else{const r0=rails[0],[q1]=bfs(r0.y*W+r0.x),far=q1[q1.length-1],[q2,pv]=bfs(far);if(q2.length<12)return;ends=[far,q2[q2.length-1]]}
  const sv=ai.saving;ai.saving=false;for(const e of ends){const ex=e%W,ey=(e/W)|0;let done=false;for(let r=1;r<=2&&!done;r++)for(let y=ey-r-1;y<=ey+r&&!done;y++)for(let x=ex-r-1;x<=ex+r&&!done;x++){/* the 2x2 footprint must touch the end of the line without sitting on track */if(ex<x-1||ex>x+2||ey<y-1||ey>y+2)continue;let onRail=false;for(let yy=y;yy<y+2;yy++)for(let xx=x;xx<x+2;xx++)if(xx<0||yy<0||xx>=W||yy>=H||roadM[yy*W+xx])onRail=true;if(onRail||!canPlace('station',x,y,o,0))continue;
    const ws=units.filter(u=>u.o===o&&ud(u).tag==='vil'&&!u.gar&&(!u.task||u.task.k==='gather'));if(!ws.length)break;ws.sort((a,b)=>Math.hypot(a.x-x,a.y-y)-Math.hypot(b.x-x,b.y-y));pay(p,B.station.cost);const b=mkBld('station',o,x,y,false),v=ws[0];v.task={k:'build',id:b.id,q:[],prev:v.task&&v.task.k!=='build'?v.task:null};v.path=null;done=true}
   if(done)break}ai.saving=sv;return}
 const built=sts.filter(b=>b.built>=1);if(built.length<2)return;const st=built.find(b=>railLinks(b).length);if(!st)return;const trains=units.filter(u=>u.o===o&&u.type==='train'&&!(u.rt&&u.rt.troop)).length+mb.reduce((a,b)=>a+b.queue.filter(q=>q.u==='train').length,0);
 aiArmTrain(p,ai,st);
 if(trains<1+(ai.diff>1?1:0)&&p.popCap-p.pop>0){const c=costOf(p,U.train.cost,'u','train');if(afford(p,c)&&!st.queue.length){pay(p,c);st.queue.push({u:'train',p:0})}}}
