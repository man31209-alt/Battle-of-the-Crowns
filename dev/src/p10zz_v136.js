/* ================= v136 ================= */
/* Kennel and war dogs, the Falconer, bears, the drone swarm, the War Memorial, the Guard House and its constables,
   the Ice Moon (a third world, reached only from Mars) and the Tower Defence mode.
   State lives in S.v136: birds (falcons in the air: x0,y0 from, x,y over, t0, o), sw (drone swarms: o, x,y, px,py last place, tx,ty aim, n drones,
   until, vid victim, acc losses carried), gh (per Guard House id: ids of its constables, t next one), bark (next time the dogs may bark), td (Tower Defence).
   v136Tick runs once a second, straight after v135Tick; ai136 every five seconds. */
function v36(){const v=S.v136||(S.v136={});for(const k of ['birds','sw'])if(!Array.isArray(v[k]))v[k]=[];if(!v.gh)v.gh={};return v}
const FALC36_R=6,FALC36_T=18,MEMO36_R=13,MEMO36_N=15,GH36_R=9,SW36_N=8,SW36_T=50,SW36_SPD=4.4,BEAR36=['blackforest','frozen','alpine','nordic','highlands','mountainpass','jungle','volcano'];
Object.assign(B,{
 kennel:{n:'Kennel',w:2,h:2,hp:900,cost:{wood:140},tm:25,ph:0,los:5,train:['falconer','wardog'],d:'Breeds War Dogs and keeps the Falconer\'s birds. War Dogs are cheap and fast, and their noses find spies, soldiers lying in ambush and buried mines. The Falconer sends his bird ahead to show you ground you cannot see.'},
 memorial:{n:'War Memorial',w:2,h:2,hp:1200,cost:{stone:250,gold:150},tm:40,ph:2,los:4,nocap:1,memo:1,d:'A stone to the fallen. It can be raised once 15 of your people have died. Soldiers trained within 13 tiles of it have grown up on its stories: they start as Veterans. One is enough.'},
 guardhouse:{n:'Guard House',w:2,h:2,hp:1400,cost:{wood:120,stone:160},tm:35,ph:1,los:7,ghs:1,d:'The town watch. Two constables come with it, free, and walk the rounds of the town; a lost one is replaced after a while. Enemy spies within 9 tiles of the house are unmasked, and break-ins and plots near it fail. One to a town.'}});
Object.assign(U,{
 wardog:{n:'War Dog',hp:55,atk:8,at:'m',rng:0,arm:[0,1],spd:2.6,los:8,cost:{food:45},tm:10,ph:1,tag:'inf',rate:1,sniff:5,dog:1,artH:.6,look:'scout',d:'A big fighting dog: cheap, fast and brave, but soon killed. It finds anyone hiding within 5 tiles (spies, snipers, soldiers lying in ambush), shows you buried mines before your men walk onto them, and barks when an enemy comes near the town.'},
 falconer:{n:'Falconer',hp:45,atk:3,at:'m',rng:0,arm:[0,1],spd:1.5,los:8,cost:{food:60,gold:20},tm:16,ph:0,tag:'inf',rate:1.6,falc:1,look:'spear',d:'A scout from the first age. Fly the falcon: tap a spot within 22 tiles and for 18 seconds you see a circle of ground under the bird, and anyone lying in wait there. He is no fighter.'},
 constable:{n:'Constable',hp:80,atk:8,at:'m',rng:0,arm:[1,1],spd:1.4,los:8,cost:{},tm:1,ph:1,tag:'inf',rate:1.4,look:'spear',wat:1,custom:1,d:'One of the town watch, from a Guard House. He walks the rounds, unmasks spies within 7 tiles and goes for them. He cannot be trained: the Guard House sends another if he falls.'}});
AB120.falcon={n:'Fly the falcon',ic:'patrol',cd:50,rng:22,aim:1,d:'Tap a spot within 22 tiles. The falcon flies there, and for 18 seconds you see a circle of ground under it and anyone hiding there.'};
CALL.swarm={n:'Drone swarm',cost:{gold:380},cd:130,ph:10,ic:'u_swarm'};
BUILD_TABS.mil.splice(BUILD_TABS.mil.indexOf('stable')+1,0,'kennel');BUILD_TABS.mil.push('memorial');BUILD_TABS.def.splice(BUILD_TABS.def.indexOf('outpost')+1,0,'guardhouse');

/* ---- placement rules ---- */
function why36(t,x,y,o){const d=B[t];if(!d||!S||S.editor||S.sandbox)return '';
 if(d.memo){if(blds.some(b=>b.o===o&&B[b.type].memo&&!b.dead))return 'one memorial is enough';const n=P[o]&&P[o].st?P[o].st.lost|0:0;if(n<MEMO36_N)return 'there is no battle to remember yet: it can be raised once '+MEMO36_N+' of your people have fallen ('+n+' so far)'}
 if(d.ghs){const n=blds.filter(b=>b.o===o&&B[b.type].ghs&&!b.dead).length;if(n>=Math.max(1,towns33(o).length))return 'one guard house to a town'}
 return ''}
{const c0=v120Place;v120Place=function(t,x,y,o){if(why36(t,x,y,o))return false;return c0(t,x,y,o)};const w0=v120Why;v120Why=function(t,x,y){return why36(t,x,y,0)||w0(t,x,y)}}

/* ---- the falcon ---- */
{const a0=abils120;abils120=function(u){const out=a0(u);if(u.o>=0&&ud(u).falc)out.push('falcon');return out};
 const c0=cast120;cast120=function(u,k,x,y){if(k!=='falcon')return c0(u,k,x,y);if(abils120(u).indexOf(k)<0||cd120(u,k)>0||u.gar)return false;const r=falcon36(u,x,y);if(r&&u.o===0&&S.mission&&S.mission.did)S.mission.did.falc=1;return r}}
function falcon36(u,x,y){const A=AB120.falcon,me=u.o===0;if(x==null||y==null||x<1||y<1||x>=W-1||y>=H-1)return false;if(S.space&&wAt(x,y)!==wAt(u.x,u.y)){if(me)toast('The falcon cannot fly to another world.','bad');return false}
 if(Math.hypot(x-u.x,y-u.y)>A.rng){if(me)toast('Too far: the falcon flies '+A.rng+' tiles.','bad');return false}
 setCd(u,'falcon');V().eyes.push({x,y,r:FALC36_R,until:S.t+FALC36_T,o:u.o});v36().birds.push({x0:u.x,y0:u.y,x,y,t0:S.t,o:u.o});computeFog();if(me)toast('The falcon is up: you see the ground under it for '+FALC36_T+' seconds.','good',{x,y});return true}
function bird36Tick(v){for(let i=v.birds.length-1;i>=0;i--){const b=v.birds[i];if(S.t>b.t0+FALC36_T){v.birds.splice(i,1);continue}
  /* nobody hides from a hawk overhead */for(const e of units){if(e.gar||e.dead||!isEnemy(b.o,e.o))continue;const dx=e.x-b.x,dy=e.y-b.y;if(dx>FALC36_R||dx<-FALC36_R||dy>FALC36_R||dy<-FALC36_R||dx*dx+dy*dy>FALC36_R*FALC36_R)continue;if(e.wh)e.wh=0;e.wx=S.t+2;if(e.hid>S.t)e.hid=0;e.nose=S.t+2;if(e.type==='sniper'||e.type==='spy'||U[e.type].sneak)e.exposed=Math.max(e.exposed||0,S.t+2)}}}

/* ---- war dogs: mines and barking (finding people who hide is the sniff rule the Robot Dog already has) ---- */
function dog36Tick(v){let barkAt=null;for(const u of units){if(!ud(u).dog||u.dead||u.gar)continue;
  for(const b of blds){if(!B[b.type].mine||b.dead||b.built<1||!isEnemy(b.o,u.o))continue;if(Math.abs(b.x+.5-u.x)>4.5||Math.abs(b.y+.5-u.y)>4.5)continue;(b.rev||(b.rev={}))[u.o]=S.t+10}
  if(u.o!==0||barkAt||(v.bark||0)>S.t||peaceO(0))continue;const tc=towns33(0).find(t=>Math.hypot(bcx(t)-u.x,bcy(t)-u.y)<16);if(!tc)continue;
  for(const e of units){if(e.gar||e.dead||e.air||!isEnemy(0,e.o)||!(isMil(e)||e.type==='spy'))continue;if(Math.abs(e.x-u.x)>9||Math.abs(e.y-u.y)>9)continue;if(vis[(e.y|0)*W+(e.x|0)]&&!(e.type==='spy'))continue;barkAt=e;break}}
 if(barkAt){v.bark=S.t+45;toast('Your dogs are barking: someone is near the town.','bad',{x:barkAt.x,y:barkAt.y});pings.push({x:barkAt.x,y:barkAt.y,t:S.t})}}

/* ---- bears: a few on forest and cold maps ---- */
function bearGen(starts){if(!S||S.editor)return;const snow=S.biome==='snow',wood=BEAR36.indexOf(S.mapType)>=0||(S.opts&&S.opts.mforest==='thick');if(!snow&&!wood)return;
 const n=1+Math.round(W/56),far=(x,y)=>(starts||[]).every(s=>Math.hypot(s[0]+2-x,s[1]+2-y)>=22);let made=0;
 for(let g=0;g<400&&made<n;g++){const x=4+Math.random()*(W-8),y=4+Math.random()*(H-8),i=(y|0)*W+(x|0);if(ter[i]!==0||block[i]||resT[i]||!far(x,y))continue;if(S.space&&wAt(x,y)!==0)continue;if(animals.some(a=>a.type==='bear'&&Math.hypot(a.x-x,a.y-y)<14))continue;mkAnimal('bear',x,y);made++}}
{const p0=placeSites;placeSites=function(starts){p0(starts);try{bearGen(starts)}catch(e){if(typeof console!=='undefined')console.error('bearGen',e)}}}

/* ---- War Memorial: soldiers trained near it start as Veterans ---- */
function memoNear(b){for(const m of blds)if(m.o===b.o&&B[m.type].memo&&m.built>=1&&!m.dead&&Math.hypot(bcx(m)-bcx(b),bcy(m)-bcy(b))<=MEMO36_R)return true;return false}
{const s0=spawn;spawn=function(b,type){const u=s0(b,type);try{if(u&&u.k==='u'&&isMil(u)&&!ud(u).hero&&(u.xp||0)<RANKXP[1]&&memoNear(b))gainXp(u,RANKXP[1]-(u.xp||0))}catch(e){}return u}}

/* ---- Guard House and its constables ---- */
function guard36Tick(v){const live={};
 for(const b of blds){if(!B[b.type].ghs||b.dead||b.built<1)continue;live[b.id]=1;const g=v.gh[b.id]||(v.gh[b.id]={ids:[],t:S.t+3,o:b.o});
  if(g.o!==b.o){/* the house changed hands: its men go with it */for(const id of g.ids){const u=ents.get(id);if(u&&!u.dead&&u.o===g.o)kill(u,null,true)}g.ids=[];g.o=b.o;g.t=S.t+10}
  g.ids=g.ids.filter(id=>{const u=ents.get(id);return u&&!u.dead&&u.o===b.o});
  if(g.ids.length<2&&S.t>=g.t){const p=P[b.o];if(p&&p.alive!==false&&p.pop<p.popCap+2){const q=freeAround(b);if(q){const u=mkUnit('constable',b.o,q.x,q.y);if(u){u.hp=uMaxHp(u);u.home={x:q.x,y:q.y};g.ids.push(u.id);calcPop(p)}}}g.t=S.t+(g.ids.length<2?12:75)}
  for(const e of units){if(e.type!=='spy'||e.gar||e.dead||!isEnemy(b.o,e.o))continue;if(Math.hypot(e.x-bcx(b),e.y-bcy(b))>GH36_R)continue;if(!(e.exposed>S.t+1)&&b.o===0)say33(0,'The town watch has spotted a spy!','good',{x:e.x,y:e.y});e.exposed=Math.max(e.exposed||0,S.t+4)}}
 for(const id in v.gh){if(live[id])continue;for(const uid of v.gh[id].ids){const u=ents.get(uid);if(u&&!u.dead)kill(u,null,true)}delete v.gh[id]}}

/* ---- drone swarm: a Command Post call-in of the Robotic age ---- */
{const c0=callIn;callIn=function(b,k,x,y){if(k!=='swarm')return c0(b,k,x,y);const p=P[b.o],C=CALL.swarm,v=V(),me=b.o===0;if(!callOk(b,k))return false;
  if(peaceO(b.o)){if(me)toast('Ceasefire! No fighting until it ends.','bad');return false}
  if(S.space&&wAt(x,y)!==wAt(b.x,b.y)){if(me)toast('The swarm cannot cross to another world.','bad');return false}
  if(jammed(x,y,b.o)){if(me)toast('Jammed! An enemy radio jammer is covering that ground.','bad',{x,y});v.cd[b.id+k]=S.t+8;return false}
  pay(p,C.cost);v.cd[b.id+k]=S.t+C.cd;const sx=bcx(b),sy=bcy(b);v36().sw.push({o:b.o,x:sx,y:sy,px:sx,py:sy,tx:x,ty:y,n:SW36_N,until:S.t+SW36_T,vid:0,acc:0,t1:S.t});
  if(me)toast('Drone swarm away: '+SW36_N+' drones, good for '+SW36_T+' seconds.','good',{x,y});else if(isEnemy(0,b.o)&&vis[(y|0)*W+(x|0)])toast('An enemy drone swarm is coming in!','bad',{x,y});return true}}
function swarm36Tick(v){for(let i=v.sw.length-1;i>=0;i--){const s=v.sw[i];s.px=s.x;s.py=s.y;s.t1=S.t;
  if(S.t>=s.until||s.n<=0){fx.push({k:'dust',x:s.x,y:s.y,t:0,life:.8,s:.8});v.sw.splice(i,1);continue}
  if(jammed(s.x,s.y,s.o)){fx.push({k:'boom',x:s.x,y:s.y,t:0,life:.6,s:.7});if(s.o===0)toast('Jammed: the swarm has lost its signal and fallen.','bad',{x:s.x,y:s.y});else if(isEnemy(0,s.o)&&vis[(s.y|0)*W+(s.x|0)])toast('Our jamming has brought an enemy drone swarm down.','good',{x:s.x,y:s.y});v.sw.splice(i,1);continue}
  let e=s.vid?ents.get(s.vid):null;if(e&&(peaceO(s.o)||e.dead||!isEnemy(s.o,e.o)||e.gar||Math.hypot((e.k==='b'?bcx(e):e.x)-s.tx,(e.k==='b'?bcy(e):e.y)-s.ty)>9))e=null;
  if(!e&&!peaceO(s.o)){let bd=1e9;for(const u of units){if(u.dead||u.gar||u.air&&!u.gnd||!isEnemy(s.o,u.o)||U[u.type].sneak&&!(u.exposed>S.t))continue;if(Math.hypot(u.x-s.tx,u.y-s.ty)>7)continue;const d=Math.hypot(u.x-s.x,u.y-s.y);if(d<bd){bd=d;e=u}}
   if(!e)for(const b of blds){if(b.dead||!isEnemy(s.o,b.o)||B[b.type].flat||B[b.type].wall)continue;if(Math.hypot(bcx(b)-s.tx,bcy(b)-s.ty)>7)continue;const d=Math.hypot(bcx(b)-s.x,bcy(b)-s.y);if(d<bd){bd=d;e=b}}
   s.vid=e?e.id:0}
  const gx=e?(e.k==='b'?bcx(e):e.x):s.tx,gy=e?(e.k==='b'?bcy(e):e.y):s.ty,d=Math.hypot(gx-s.x,gy-s.y);if(d>.05){const m=Math.min(d,SW36_SPD);s.x+=(gx-s.x)/d*m;s.y+=(gy-s.y)/d*m}
  if(e&&Math.hypot(gx-s.x,gy-s.y)<(e.k==='b'?Math.max(e.w,e.h)/2+1:1.3)){hit(e,s.n*(e.k==='b'?9:7),s.o,0);fx.push({k:'dust',x:gx,y:gy,t:0,life:.35,s:.4})}
  /* anything that can shoot at aircraft thins it out */let loss=0;for(const u of units){if(u.dead||u.gar||!isEnemy(s.o,u.o))continue;const r=uRng(u);if(!r)continue;const dx=u.x-s.x,dy=u.y-s.y;if(dx>r+1||dx<-r-1||dy>r+1||dy<-r-1||dx*dx+dy*dy>(r+1)*(r+1))continue;if(!canHitTarget(u,{k:'u',air:1,type:'swarm'}))continue;loss+=u.type==='aagun'||ud(u).bon&&ud(u).bon.air?1.4:.05}
  for(const b of blds){const a=B[b.type].arr;if(!a||b.dead||b.built<1||!isEnemy(s.o,b.o))continue;if(Math.hypot(bcx(b)-s.x,bcy(b)-s.y)>(a.r||7)+1)continue;loss+=a.air?1.5:.05}
  s.acc=(s.acc||0)+Math.min(loss,3);while(s.acc>=1&&s.n>0){s.acc--;s.n--;fx.push({k:'boom',x:s.x+(Math.random()-.5),y:s.y+(Math.random()-.5),t:0,life:.4,s:.4})}}}

/* ---- once a second ---- */
/* ---- the Ice Moon: a fourth world, reached only from Mars ---- */
/* A game saved with three worlds gets the fourth laid into the empty corner of the map: the map is already wide enough, so nothing moves.
   Done through the save data, as spaceEmbed does, so that every cache is rebuilt. */
let ice36Tried=0;
function ice36Up(now){const sp=S.space;if(!sp||sp.r.length!==3||S.editor||(!running&&!now)||ice36Tried===S)return false;ice36Tried=S;const E=sp.E||sp.r[0][2],x0=E+SP_GAP,y0=E+SP_GAP;if(x0+E>W||y0+E>H||sp.r[1][2]!==E)return false;
 let d;try{d=JSON.parse(JSON.stringify(saveData()))}catch(e){return false}if(typeof d.ter!=='string'||typeof d.rt!=='string'||!d.ra)return false;
 const g=spGenWorld(3,E,(S.seed|0)+131),ter=d.ter.split(''),rt=d.rt.split('');for(let y=0;y<E;y++)for(let x=0;x<E;x++){const i=(y0+y)*W+x0+x,j=y*E+x;ter[i]=String(g.T[j]);rt[i]=g.R[j].toString(36);d.ra[i]=Math.round(g.A[j])}
 d.ter=ter.join('');d.rt=rt.join('');d.S.space.r.push([x0,y0,E]);const keep=sel.slice(),view=sp.view|0;
 spKeep=1;let ok=false;try{ok=loadData(d)}finally{spKeep=0}if(!ok)return false;sel=keep.filter(id=>ents.has(id));lastSig='';panelDirty=true;wldA=null;if(S.space)S.space.view=view;spUse();
 if(!P[0].ai)toast('Astronomers have charted an Ice Moon beyond Mars. Rockets can reach it from a Launch Pad on Mars.','good');return true}
/* a loaded game is upgraded at once, before anything new has happened in it; the tick is the fallback */
{const l0=load;load=function(){const r=l0.apply(this,arguments);if(r)try{ice36Up(1)/* also from the title screen, where the game is not running yet */}catch(e){}return r}}
function ice36Tick(v){if(!S.space)return;if(S.space.r.length===3)ice36Up()}
/* the computer goes on from Mars: an expedition from its Mars pad, paid for as its others are */
function aiIce36(p){const ai=p.ai,o=p.i;if(!S.space||!S.space.r[3]||!ai||ai.diff<1||p.phase<10||!ai.sp)return;const a=ai.sp,has=spWorlds(o),/* a landing that lost its workers and has no Habitat cannot build: send another */live=has[3]&&(units.some(u=>u.o===o&&!u.dead&&spWk(u)&&u.w0===3)||blds.some(b=>b.o===o&&!b.dead&&b.type==='hab'&&wAt(b.x,b.y)===3));if(live||!has[2]||S.t<(a.exp||0)||S.space.fl.some(f=>f.o===o&&f.k1===3))return;
 const pad=blds.find(b=>b.o===o&&b.type==='spaceport'&&!b.dead&&b.built>=1&&wAt(b.x,b.y)===2&&!b.spGo&&(b.spCd||0)<=S.t);if(!pad)return;const c={wood:500,gold:900,food:300};if(!aiSpare(p,c,1.25))return;pay(p,c);
 const r=S.space.r[3];let ang=o*2.2+3,s=null;for(let j=0;j<8;j++,ang+=.8){const x=r[0]+r[2]/2+Math.cos(ang)*r[2]*.27,y=r[1]+r[2]/2+Math.sin(ang)*r[2]*.27;s=spSpot(x,y,o);if(!spFlakN(o,s.x,s.y))break}
 S.space.fl.push({o,k0:2,x0:pad.x+2,y0:pad.y+2,pad0:pad.id,k1:3,x1:s.x,y1:s.y,pad1:0,cargo:[{t:'wbot'},{t:'wbot'},{t:'wbot'},{t:'trooper'},{t:'trooper'},{t:'trooper'}].concat(ai.diff>=2?[{t:'rover'}]:[]),he:0,t0:S.t,dur:spDur(o,2,3)});pad.spCd=S.t+spCdT(o);pad.spUp=S.t;a.exp=S.t+240;try{spSpy(o,3,S.space.fl[S.space.fl.length-1])}catch(e){}}
/* ---- Tower Defence: waves march down one road to the town; no soldiers, only defences ---- */
/* S.mission: wave, next (time of the next wave), lives, tc, sx,sy (where they come from), road (every square of the road, flat x,y list: nothing may be built on it),
   wp (way points, flat x,y list), ids (the attackers alive), k (kills). */
const TD36={waves:20,lives:25,gap:50};
function td36On(){return !!(S&&S.mission&&S.mission.id==='td')}
function td36Lay(m){const tc=ents.get(m.tc);if(!tc)return false;const r=findPath(1,0,m.sx,m.sy,tc.x,tc.y,tc.x+tc.w-1,tc.y+tc.h-1,true);if(!r||r.partial||r.pts.length<12)return false;
 m.road=[];m.wp=[];for(let i=0;i<r.pts.length;i++){const q=r.pts[i];/* a corner square too where the way steps aslant, so that two wall pieces cannot close it */if(i){const z=r.pts[i-1];if((q.x|0)!==(z.x|0)&&(q.y|0)!==(z.y|0))m.road.push(q.x|0,z.y|0)}m.road.push(q.x|0,q.y|0);if(i%5===4||i===r.pts.length-1)m.wp.push(q.x,q.y)}
 for(let i=0;i<m.road.length;i+=2)for(let dy=-4;dy<=4;dy++)for(let dx=-4;dx<=4;dx++){const x=m.road[i]+dx,y=m.road[i+1]+dy;if(x>=0&&y>=0&&x<W&&y<H)explored[y*W+x]=1}
 /* trees and stones standing on the road go, so that the way is open and plain to see */for(let i=0;i<m.road.length;i+=2){const j=m.road[i+1]*W+m.road[i];if(resT[j]){resT[j]=0;resA[j]=0;groundMark(m.road[i],m.road[i+1],1)}}
 if(typeof miniDirty!=='undefined')miniDirty=true;return true}
function td36Near(x,y,w,h,pad){const m=S.mission,rd=m&&m.road;if(!rd)return false;for(let i=0;i<rd.length;i+=2){const rx=rd[i],ry=rd[i+1];if(rx>=x-pad&&rx<x+w+pad&&ry>=y-pad&&ry<y+h+pad)return true}return false}
function td36Wave(m){const age=P[1].phase,pool=standPool(age).filter(k=>U[k].tag!=='sie'&&!U[k].boss),n=Math.min(36,4+Math.round(m.wave*1.3)),sp=spotsNear({x:m.sx+.5,y:m.sy+.5},n,0);if(!pool.length)return;
 for(let k=0;k<n;k++){const q=sp[k]||{x:m.sx+.5,y:m.sy+.5},u=mkUnit(pool[(k+m.wave)%pool.length],1,q.x,q.y);if(!u)continue;u.hp=uMaxHp(u);u.stance='pas';m.ids.push(u.id)}
 toast('Wave '+m.wave+' of '+TD36.waves+': '+n+' '+PHASE[age]+' attackers are on the road!','bad',{x:m.sx,y:m.sy});sfx('horn')}
function td36March(m){const tc=ents.get(m.tc),wp=m.wp,cx=bcx(tc),cy=bcy(tc),nw=wp.length/2;let got=0;
 for(let i=m.ids.length-1;i>=0;i--){const u=ents.get(m.ids[i]);if(!u||u.dead){m.ids.splice(i,1);m.k=(m.k||0)+1;got++;continue}
  if(u.tdj==null){/* after a load: take up the road again at the nearest way point */let bd=1e9,bj=0;for(let j=0;j<nw;j++){const d=Math.hypot(wp[j*2]-u.x,wp[j*2+1]-u.y);if(d<bd){bd=d;bj=j}}u.tdj=bj}
  while(u.tdj<nw&&Math.hypot(wp[u.tdj*2]-u.x,wp[u.tdj*2+1]-u.y)<2.6)u.tdj++;
  if(u.tdj>=nw||Math.hypot(cx-u.x,cy-u.y)<tc.w/2+2.2){m.ids.splice(i,1);m.lives=Math.max(0,m.lives-1);fx.push({k:'dust',x:u.x,y:u.y,t:0,life:.6,s:.7});kill(u,null,true);continue}
  u.stance='pas';const gx=wp[u.tdj*2],gy=wp[u.tdj*2+1];if(!u.task||u.task.k!=='move'||u.task.x!==gx||u.task.y!==gy){u.task={k:'move',x:gx,y:gy};u.path=null}}
 if(got){const p=P[0],w=m.wave;p.res.gold+=got*(4+w);p.res.wood+=got*(10+w);p.res.stone+=got*(18+2*w)}}
MISS.push({id:'td',grp:'stand',n:'Tower Defence',get d(){return 'The enemy marches down one road to your town, wave after wave, and walks past anything that does not stop it. You have no soldiers: only villagers, and whatever they build beside the road. Every attacker that reaches the town costs a life. Hold for '+TD36.waves+' waves with lives to spare.'},
 start(){launch({civ:SETUP.civ,map:'mainland',size:'s',rivals:1,diff:1,peace:0,vmode:'conquest',res:'high',pop:200,color:SETUP.color,roof:SETUP.roof,seasons:0},()=>{const foe=P[1],p=P[0],ft=blds.find(b=>b.o===1&&b.type==='tc'),tc=blds.find(b=>b.o===0&&b.type==='tc');
   const m={id:'td',wave:0,next:90,lives:TD36.lives,tc:tc.id,sx:ft?bcx(ft)|0:W-8,sy:ft?bcy(ft)|0:H-8,ids:[],k:0,nosup:1};foe.ai=null;for(const u of units.slice())if(u.o===1)kill(u,null,true);for(const b of blds.slice())if(b.o===1)kill(b,null,true);foe.alive=true;
   for(const u of units.slice())if(u.o===0&&isMil(u))kill(u,null,true);for(const q of [p,foe]){q.phase=1;recomputeMods(q)}for(let k=0;k<4;k++){const q=freeAround(tc);mkUnit('villager',0,q.x,q.y)}p.res.stone+=500;p.res.wood+=300;calcPop(p);S.mission=m;
   if(!td36Lay(m)){/* no way across this map: come in from the nearest open ground instead */let ok=false;for(let a=0;a<6.3&&!ok;a+=.4){const x=clamp(Math.round(bcx(tc)+Math.cos(a)*W*.36),3,W-4),y=clamp(Math.round(bcy(tc)+Math.sin(a)*W*.36),3,H-4);if(!passXY(x,y,1,0))continue;m.sx=x;m.sy=y;ok=td36Lay(m)}}
   toast('Build towers beside the road before the first wave. Nothing can be built on the road itself.','good',{x:m.sx,y:m.sy})})},
 tick(){const m=S.mission,tc=ents.get(m.tc);if(!tc||m.lives<=0){const w=m.wave;endGame(false,'The town was overrun on wave '+w+' of '+TD36.waves+', after '+fmt(S.t)+'. '+(m.k||0)+' attackers fell on the road.');$('#endTitle').textContent='Tower Defence: wave '+w;return true}
  if(!m.wp){if(!td36Lay(m))return true}
  if(S.t>=(m.mt||0)){m.mt=S.t+1;td36March(m)}
  if(m.wave>=TD36.waves&&!m.ids.length&&m.lives>0){const s=m.lives>=20?3:m.lives>=10?2:1;if(!STARS.td||STARS.td.s<s){STARS.td={s};try{localStorage.setItem('boc-stars',JSON.stringify(STARS))}catch(e){}}missionWin('All '+TD36.waves+' waves are broken on the road, with '+m.lives+' of '+TD36.lives+' lives left. '+(m.k||0)+' attackers fell.');return true}
  if(m.wave<TD36.waves&&S.t>=m.next){m.wave++;m.next=S.t+TD36.gap;if(m.wave>1&&m.wave%3===1){for(const q of [P[1],P[0]])if(q.phase<PHASE.length-1){const id=PHASE_UP[q.phase];if(!q.techs.includes(id))q.techs.push(id);applyTech(q,id)}for(const r of R4)P[0].res[r]+=200;toast('A new age: 200 of every resource arrives, and your defences can be brought up to date.','good')}td36Wave(m)}
  objBar('<b>Tower Defence</b> · wave '+m.wave+'/'+TD36.waves+' · lives '+m.lives,(m.wave<TD36.waves?'Next wave in '+fmt(Math.max(0,m.next-S.t))+((m.wave+1)%3===1&&m.wave>0&&P[0].phase<PHASE.length-1?' · it brings a new age':''):'The last wave is on the road')+' · no soldiers: build beside the road');return true}});
/* no soldiers in this mode, and nothing on the road */
{const t0=trainList;trainList=function(b){const l=t0(b);return td36On()&&b.o===0?l.filter(t=>U[t]&&U[t].tag==='vil'):l}}
const td36Blk=(type,x,y)=>{if(!td36On())return false;const d=B[type];return !!(d&&td36Near(x,y,d.w||1,d.h||1,d.wall||d.flat?0:1))};
{const w0=v120Why;v120Why=function(type,x,y){if(td36Blk(type,x,y))return 'the road must stay open: build beside it';return w0(type,x,y)};const c0=v120Place;v120Place=function(t,x,y,o){if(o===0&&td36Blk(t,x,y))return false;return c0(t,x,y,o)}}
function td36Draw(cull){const m=S.mission,rd=m&&m.road;if(!rd||rd.length<4)return;ctx.save();ctx.lineJoin='round';ctx.lineCap='round';for(const st of [['rgba(70,50,28,.5)',30],['rgba(196,164,112,.62)',24]]){ctx.strokeStyle=st[0];ctx.lineWidth=st[1];ctx.beginPath();for(let i=0;i<rd.length;i+=2){const q=PJ(rd[i]+.5,rd[i+1]+.5,0);if(i)ctx.lineTo(q[0],q[1]);else ctx.moveTo(q[0],q[1])}ctx.stroke()}
 const q=PJ(m.sx+.5,m.sy+.5,0);if(cull(q[0],q[1],60)){ctx.fillStyle='rgba(200,40,30,.85)';ctx.beginPath();ctx.moveTo(q[0],q[1]-34);ctx.lineTo(q[0]+20,q[1]-26);ctx.lineTo(q[0],q[1]-18);ctx.fill();ctx.strokeStyle='#3a2a1a';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(q[0],q[1]);ctx.lineTo(q[0],q[1]-34);ctx.stroke()}ctx.restore()}
{const g0=V134GROUND;V134GROUND=function(cull,showAll){if(td36On())try{td36Draw(cull)}catch(e){}return g0(cull,showAll)}}
/* ---- lesson: the Kennel, the War Dog, the Falconer and the Guard House ---- */
{const L={id:'t20',n:'Dogs, Falcons and the Watch',o:TR_O({startAge:2,rivals:1}),
 intro:'New for your kingdom: a Kennel that trains War Dogs and Falconers, and a Guard House whose constables keep watch over the town by themselves.',goal:'Follow the steps at the top of the screen.',
 outro:'There is more. Once fifteen of your people have fallen you may raise a War Memorial: soldiers trained near it start as Veterans. Bears now live in the forests: villagers leave them alone, and so should you until you have a few soldiers. In the Robotic age a Command Post can send a Drone swarm. Beyond Mars lies the Ice Moon, reached only by rocket from a Launch Pad on Mars, with the richest ice, gold and iron there is. And on the missions screen there is a new way to play: Tower Defence.',
 setup(){trBase();const p=P[0].res;p.gold=Math.max(p.gold,3000);p.wood=Math.max(p.wood,3000);p.stone=Math.max(p.stone,3000);p.food=Math.max(p.food,3000)},
 steps:[['Select a villager and build a Kennel (Military tab).',()=>blds.some(b=>b.o===0&&b.type==='kennel'&&b.built>=1)],
  ['Select the Kennel and train a War Dog and a Falconer.',()=>units.some(u=>u.o===0&&u.type==='wardog')&&units.some(u=>u.o===0&&u.type==='falconer')],
  ['Select the Falconer, press Fly the falcon and tap a spot well away from the town. For 18 seconds you see the ground under the bird.',()=>!!S.mission.did.falc],
  ['An enemy spy is hiding near your town (tap the message to look). He passes for one of your own people. Send the War Dog there: it sniffs him out within 5 tiles.',()=>{const s=ents.get(S.mission.spy);return !!S.mission.spy&&(!s||s.dead||s.exposed>S.t)}],
  ['Build a Guard House (Defence tab). Two constables come out and walk the rounds by themselves.',()=>blds.some(b=>b.o===0&&b.type==='guardhouse'&&b.built>=1)&&units.filter(u=>u.o===0&&u.type==='constable').length>=2]]};
 TRAIN.push(L);L.tick=m=>{if(m.step===3&&!m.spy){const q=trSpot(m.hx+11,m.hy+7,1,1,0),s=mkUnit('spy',1,q.x+.5,q.y+.5);s.hp=uMaxHp(s);s.stance='pas';m.spy=s.id;m.spx=s.x;m.spy2=s.y;toast('The spy is somewhere here. Send the War Dog.','good',{x:s.x,y:s.y})}return trTick(m,L)};
 MISS.push({id:L.id,camp:1,n:L.n,d:L.goal,start(){startChapter(L)},tick(){const m=S.mission,r=L.tick(m);if(r==='win'){missionWin(L.outro);return true}objBar(r[0],r[1]);return false}})}
function v136Tick(){if(!S||S.editor)return;const v=v36();if(v.birds.length)bird36Tick(v);dog36Tick(v);guard36Tick(v);if(v.sw.length)swarm36Tick(v);if(typeof ice36Tick==='function')ice36Tick(v);
 if(S.tick%100===63)for(const p of P){if(!p||!p.ai||p.alive===false||typeof trHold==='function'&&trHold(p.i))continue;try{ai136(p)}catch(e){if(typeof console!=='undefined')console.error('ai136',e)}}}
{const t0=v134Tick;v134Tick=function(){t0();v136Tick()}}

/* ---- how computer players use it ---- */
function ai136(p){const ai=p.ai,o=p.i,a=ai.v136||(ai.v136={n:o}),sav=!!ai.saving,cnt=t=>blds.filter(b=>b.o===o&&b.type===t&&!b.dead).length;a.n++;
 if(S.mission&&!S.mission.train)return;const tc=towns33(o)[0];if(!tc)return;const cx=bcx(tc),cy=bcy(tc),my=units.filter(u=>u.o===o&&!u.dead);
 if(a.n%6===1&&!sav&&ai.diff>=1&&p.phase>=1&&!cnt('kennel')&&cnt('barracks')&&aiSpare(p,B.kennel.cost,1.5))aiBuild(p,'kennel',cx,cy,4,15);
 if(a.n%4===2&&!sav){const k=blds.find(b=>b.o===o&&b.type==='kennel'&&b.built>=1&&!b.dead&&!b.queue.length);if(k){const tl=trainList(k),dogs=my.filter(u=>ud(u).dog).length,fal=my.filter(u=>ud(u).falc).length;
   const want=p.phase<=4&&!fal&&tl.includes('falconer')?'falconer':dogs<2+ai.diff&&p.phase<9&&tl.includes('wardog')?'wardog':null;if(want&&unitOk(p,want,k)){const c=costOf(p,U[want].cost,'u',want);if(afford(p,c)&&aiSpare(p,c,1.2)){pay(p,c);k.queue.push({u:want,p:0,cost:c})}}}}
 /* the falcon goes up over the nearest enemy the army is marching on, or over the nearest enemy town */
 if(a.n%2===0)for(const f of my){if(!ud(f).falc||f.gar||cd120(f,'falcon')>0)continue;let best=null,bd=AB120.falcon.rng;for(const b of blds){if(!isEnemy(o,b.o)||b.dead||B[b.type].flat)continue;const d=Math.hypot(bcx(b)-f.x,bcy(b)-f.y);if(d<bd){bd=d;best={x:bcx(b),y:bcy(b)}}}
   if(!best)for(const e of units){if(!isEnemy(o,e.o)||e.dead||e.gar)continue;const d=Math.hypot(e.x-f.x,e.y-f.y);if(d<bd&&d>6){bd=d;best={x:e.x,y:e.y}}}
   if(best)cast120(f,'falcon',best.x,best.y);else if(!f.task){/* he walks toward the nearest enemy town so the bird is of use */let t=null,td=1e9;for(const b of blds){if(b.type!=='tc'||b.dead||!isEnemy(o,b.o)||S.space&&wAt(b.x,b.y)!==wAt(f.x,f.y))continue;const d=Math.hypot(bcx(b)-f.x,bcy(b)-f.y);if(d<td){td=d;t=b}}if(t&&td>30){const s=spotsNear({x:(f.x+bcx(t))/2,y:(f.y+bcy(t))/2},1,false)[0];if(s){f.task={k:'move',x:s.x,y:s.y};f.path=null}}}}
 if(a.n%7===3&&!sav&&ai.diff>=1&&p.phase>=2&&!cnt('guardhouse')&&aiSpare(p,B.guardhouse.cost,1.6))aiBuild(p,'guardhouse',cx,cy,3,12);
 if(a.n%9===5&&!sav&&p.phase>=2&&!cnt('memorial')&&(p.st.lost|0)>=MEMO36_N&&aiSpare(p,B.memorial.cost,1.7)){const br=blds.find(b=>b.o===o&&(b.type==='barracks'||b.type==='stable'||b.type==='range')&&b.built>=1&&!b.dead)||tc;aiBuild(p,'memorial',bcx(br),bcy(br),2,8)}
 /* drone swarm on a knot of enemy troops or guns that the computer can see */
 if(a.n%3===1&&p.phase>=10&&ai.diff>=1&&!peaceO(o)){const cp=blds.find(b=>b.o===o&&b.type==='cmdpost'&&b.built>=1&&!b.dead&&callOk(b,'swarm'));if(cp){const foes=units.filter(e=>isEnemy(o,e.o)&&!e.gar&&!e.air&&!e.dead&&isMil(e)&&!e.nav&&(!S.space||wAt(e.x,e.y)===wAt(cp.x,cp.y)));let best=null,bs=0;
   for(let k=0;k<10&&foes.length;k++){const e=foes[Math.floor(Math.random()*foes.length)];let seen=false;for(const u of my)if(Math.abs(u.x-e.x)<10&&Math.abs(u.y-e.y)<10){seen=true;break}if(!seen)for(const b of blds)if(b.o===o&&Math.abs(bcx(b)-e.x)<10&&Math.abs(bcy(b)-e.y)<10){seen=true;break}if(!seen)continue;let sc=0;for(const f of foes)if(Math.hypot(f.x-e.x,f.y-e.y)<4)sc+=ud(f).tag==='sie'?2:1;if(sc>bs){bs=sc;best=e}}
   if(best&&bs>=3)callIn(cp,'swarm',best.x,best.y)}}
 if(typeof aiIce36==='function')aiIce36(p,a)}

/* ---- drawing ---- */
function V136DRAW(cull,showAll){if(!S||S.editor||!S.v136)return;const v=S.v136,now=S.t;
 for(const b of v.birds||[]){const fl=Math.min(1,(now-b.t0)/2.2),ang=now*1.7+b.t0,cxw=b.x0+(b.x-b.x0)*fl+(fl>=1?Math.cos(ang)*2.2:0),cyw=b.y0+(b.y-b.y0)*fl+(fl>=1?Math.sin(ang)*2.2:0);if(!showAll&&b.o!==0&&!vis[(cyw|0)*W+(cxw|0)])continue;const q=PJ(cxw,cyw,0);if(!cull(q[0],q[1],80))continue;
  const y=q[1]-HW*2.6,fp=Math.sin(now*9)*3;ctx.strokeStyle='rgba(40,30,22,.9)';ctx.lineWidth=1.6;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(q[0]-6,y-fp);ctx.quadraticCurveTo(q[0]-2,y-1,q[0],y+1);ctx.quadraticCurveTo(q[0]+2,y-1,q[0]+6,y-fp);ctx.stroke();ctx.fillStyle='rgba(0,0,0,.18)';ctx.beginPath();ctx.ellipse(q[0],q[1],4,2,0,0,7);ctx.fill()}
 const sp=artSprite(['u_swarm'],-1);for(const s of v.sw||[]){const f=Math.max(0,Math.min(1,(now-(s.t1||now))/1)),x=(s.px==null?s.x:s.px)+(s.x-(s.px==null?s.x:s.px))*f,y=(s.py==null?s.y:s.py)+(s.y-(s.py==null?s.y:s.py))*f;if(!showAll&&s.o!==0&&!myTeam(s.o)&&!vis[(y|0)*W+(x|0)])continue;const q=PJ(x,y,0);if(!cull(q[0],q[1],90))continue;
  ctx.fillStyle='rgba(0,0,0,.2)';ctx.beginPath();ctx.ellipse(q[0],q[1],9,4,0,0,7);ctx.fill();const top=q[1]-HW*2.1+Math.sin(now*5+s.until)*1.5;
  if(sp){const w=HW*1.5*(.55+.45*s.n/SW36_N),h=sp.height*w/sp.width;ctx.drawImage(sp,q[0]-w/2,top-h/2,w,h)}else{ctx.fillStyle='#22262c';for(let k=0;k<s.n;k++){const a=k*2.4+now*3;ctx.beginPath();ctx.arc(q[0]+Math.cos(a)*7,top+Math.sin(a*1.3)*4,1.8,0,7);ctx.fill()}}
  ctx.fillStyle=PCOL[s.o]||'#fff';ctx.fillRect(q[0]-8,top-HW*.75,16*s.n/SW36_N,2)}
}
{const d0=V134DRAW;V134DRAW=function(cull,showAll){d0(cull,showAll);V136DRAW(cull,showAll)}}
