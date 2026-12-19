/* ---------- v120: the big update ----------
   State that must survive a save lives in S.v120 (plain data). Hooks into the older code are one-liners that call the
   functions here: v120Hit (hit), v120Fog/v120Los (computeFog), v120Place (canPlace), v120Tick (main loop),
   V120DRAW (render), v120Tap (tap), v120Command (command), v120Act (act), v120Panel/v120UnitBtns (renderPanel),
   v120Kill (kill). The computer's use of all this is in p10zg_ai120.js. */
function V(){const v=S.v120||(S.v120={});for(const k of ['smoke','flare','eyes','plans','calls'])if(!v[k])v[k]=[];for(const k of ['emb','embBy','cd','cb'])if(!v[k])v[k]={};return v}
let aim120=null,queueOn=false,qBusy=0,shiftQ=false;/* v128: set while the placing preview checks a dragged canal, where each piece will touch the one before it */let canalChain=0;
const dist2=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const bcx=b=>b.x+b.w/2,bcy=b=>b.y+b.h/2;

/* ---- who can do what ---- */
const ARTY={mangonel:0,fieldgun:1,artillery:1,howitzer:1,rocket:1,spg:1,railgun:1};
const GUNSHIP={dreadnought:1,destroyer:1,ironclad:1,shipline:1,cruiser:1,battleship:1};
const AB120={
 smoke:{n:'Smoke screen',ic:'st_hold',cd:40,rng:9,aim:1,d:'Tap a spot within 9 tiles. Smoke hides whoever is inside it from distant fire for 20 seconds.'},
 flare:{n:'Flare',ic:'bell',cd:35,rng:11,aim:1,d:'Tap a spot within 11 tiles. Lights it up for 14 seconds, day or night.'},
 bombard:{n:'Bombard',ic:'amove',cd:30,rng:0,aim:1,d:'Tap a spot. The guns pound that ground for 25 seconds, hitting everything there.'},
 depth:{n:'Depth charges',ic:'st_agg',cd:18,d:'Blasts every enemy submarine within 4 tiles.'},
 setdown:{n:'Set down',ic:'unload',cd:3,d:'Lands the soldiers on the ground below.'}};
function abils120(u){const d=ud(u),t=u.type,out=[];if(u.o<0)return out;
 if(d.lift)out.push('setdown');
 if(d.eng||ARTY[t]||GUNSHIP[t])out.push('smoke');
 if((ARTY[t]||GUNSHIP[t]||d.rail&&d.atk)&&uRng(u)>=8)out.push('bombard');
 if(ARTY[t]||COVER_U[t]||t==='sniper')out.push('flare');abils121(u,out);
 if(d.sonar||t==='torpboat'||t==='cruiser')out.push('depth');
 return out}
const cd120=(u,k)=>Math.max(0,((u.c120&&u.c120[k])||0)-S.t);
function setCd(u,k){(u.c120||(u.c120={}))[k]=S.t+AB120[k].cd}
function jammed(x,y,o){for(const u of units){const j=ud(u).jam;if(j&&!u.gar&&isEnemy(u.o,o)&&Math.hypot(u.x-x,u.y-y)<j)return true}return false}
const inSmoke=(x,y)=>{const L=S.v120&&S.v120.smoke;if(!L)return false;for(const q of L)if(q.until>S.t&&Math.hypot(q.x-x,q.y-y)<q.r)return true;return false};

/* cast an ability. x,y only for the aimed ones. Returns true if it happened. */
function cast120(u,k,x,y){const A=AB120[k];if(!A||abils120(u).indexOf(k)<0||cd120(u,k)>0||u.gar)return false;const v=V(),me=u.o===0;
 if(A.aim){if(x==null)return false;x=clamp(x,1,W-2);y=clamp(y,1,H-2)}
 if(k==='smoke'||k==='flare'){if(Math.hypot(x-u.x,y-u.y)>A.rng+.5){if(me)toast('Too far: '+A.n.toLowerCase()+' reaches '+A.rng+' tiles.','bad');return false}
  if(k==='smoke'){v.smoke.push({x,y,r:3,until:S.t+20});for(let j=0;j<5;j++)fx.push({k:'smoke',x:x+(Math.random()-.5)*3,y:y+(Math.random()-.5)*3,t:0,life:2.5,s:2})}
  else{v.flare.push({x,y,r:7,until:S.t+14,o:u.o});fx.push({k:'ring',x,y,t:0,life:1.2,c:'#fff3b0'})}
  sfx(k==='smoke'?'thud':'ready',x,y);setCd(u,k);return true}
 if(k==='bombard'){if(peaceO(u.o)){if(me)toast('Ceasefire! No fighting until it ends.','bad');return false}u.bomb={x,y,until:S.t+25,next:0,back:u.task&&u.task.k==='atk'?u.task:null};u.task=null;u.path=null;setCd(u,k);return true}
 if(k==='depth'){if(peaceO(u.o))return false;let n=0;for(const e of units.slice()){if(e.type!=='submarine'||!isEnemy(u.o,e.o)||e.dead)continue;if(Math.hypot(e.x-u.x,e.y-u.y)<4.5){hit(e,240,u.o,u.id);n++}}
  for(let j=0;j<4;j++){const a=j*1.57+Math.random();fx.push({k:'sink',x:u.x+Math.cos(a)*2.4,y:u.y+Math.sin(a)*2.4,t:0,life:1.4,c:'#ffffff'})}sfx('boom',u.x,u.y);setCd(u,k);if(me)toast(n?'Depth charges away: '+n+' submarine'+(n>1?'s':'')+' hit.':'Depth charges away. Nothing down there.',n?'good':'');return true}
 if(k==='setdown'){const ids=(u.cargo||[]).filter(id=>ents.has(id));if(!ids.length){if(me)toast('Nobody aboard.','bad');return false}if(!landSpots(u,1).length){if(me)toast('No open ground below to set down on.','bad');return false}unloadShip(u);setCd(u,k);fx.push({k:'dust',x:u.x,y:u.y,t:0,life:1,s:1.4});return true}
 return cast121(u,k,x,y)}

/* ---- damage hook: smoke and flame ---- */
function v120Hit(t,d,ao,aid){const a=aid&&ents.get(aid);
 /* a drone is small and high: only anti-aircraft guns, missiles and other aircraft hit it properly */if(t.k==='u'&&t.type==='drone'&&!t.gnd&&!(a&&a.k==='u'&&(a.air||a.type==='aagun'))&&!(a&&a.k==='b'&&a.type==='sam'))return 0;
 if(!a)return v121Hit(t,d,ao,null);
 if(a.k==='u'&&U[a.type].flame&&t.k==='b'){const D=B[t.type];if(D.arr||D.gar||t.type==='trench'||t.type==='bunker'){d*=3;if(Math.random()<.3)fx.push({k:'smoke',x:bcx(t),y:bcy(t),t:0,life:1.4,s:1.2})}}
 const L=S.v120&&S.v120.smoke;if(L&&L.length){const tx=t.k==='b'?bcx(t):t.x,ty=t.k==='b'?bcy(t):t.y,ax=a.k==='b'?bcx(a):a.x,ay=a.k==='b'?bcy(a):a.y;if(Math.hypot(tx-ax,ty-ay)>2.6&&(inSmoke(tx,ty)||inSmoke(ax,ay)))d*=.3}
 return v121Hit(t,d,ao,a)}

/* ---- fog: flares, satellite passes, jammed radar ---- */
function v120Fog(mark){const v=S.v120;if(!v)return;for(const q of v.flare||[])if(q.until>S.t&&myTeam(q.o))mark(q.x,q.y,q.r);for(const q of v.eyes||[])if(q.until>S.t&&myTeam(q.o))mark(q.x,q.y,q.r)}
function v120Los(b){const l=B[b.type].los;return b.type==='radar'&&jammed(bcx(b),bcy(b),b.o)?6:l}

/* ---- placement rules for the new buildings ---- */
function v120Place(type,x,y,o){const d=B[type];
 if(d.dam&&ter[y*W+x]!==2)return false;
 if(d.canal){const i=y*W+x;if(ter[i]===1||ter[i]===2||ter[i]===4)return false;if(resT[i])return false;let wet=false;for(let k=0;k<4;k++){const xx=x+DX[k],yy=y+DY[k];if(xx<0||yy<0||xx>=W||yy>=H)continue;const j=yy*W+xx;if(ter[j]===1||ter[j]===2)wet=true;const e=occ[j]&&ents.get(occ[j]);if(e&&e.k==='b'&&B[e.type].canal)wet=true}if(!wet&&!canalChain)return false}
 if(d.deeponly){for(let yy=y-2;yy<y+d.h+2;yy++)for(let xx=x-2;xx<x+d.w+2;xx++){if(xx<0||yy<0||xx>=W||yy>=H)continue;if(ter[yy*W+xx]!==1)return false}}
 if(d.smine){for(const b of blds)if(B[b.type].smine&&Math.abs(b.x-x)<2&&Math.abs(b.y-y)<2)return false}
 return true}
function v120Why(type,x,y){const d=B[type];if(d.dam&&ter[y*W+x]!==2)return 'a dam goes on a ford (the pale shallow water you can wade through)';if(d.canal)return 'a canal piece must touch water or another canal piece, on open ground';if(d.deeponly)return 'an oil rig needs open water at least two tiles from any shore';if(d.smine)return 'sea mines need a tile of water between them';return ''}

/* ---- sea mines ---- */
function seaMineTick(){for(const b of blds.slice()){if(!B[b.type].smine||b.built<1||b.dead)continue;const cx=b.x+.5,cy=b.y+.5;let trip=null,sw=null;
  for(const u of units){if(u.gar||u.air||!isEnemy(b.o,u.o))continue;if(!(u.nav||ud(u).amph))continue;const d=Math.hypot(u.x-cx,u.y-cy);if(ud(u).sweep){if(d<5.5){b.rev=b.rev||{};b.rev[u.o]=S.t+12;if(d<3.2)sw=u}continue}if(d<.85){trip=u;break}}
  if(sw&&!trip){b.dug=(b.dug||0)+1;if(b.dug>=8){fx.push({k:'sink',x:cx,y:cy,t:0,life:1.2,c:'#ffffff'});if(sw.o===0)toast('Our minesweeper has cleared a sea mine.','good',{x:cx,y:cy});else if(b.o===0)toast('An enemy minesweeper is clearing our sea mines.','bad',{x:cx,y:cy});kill(b,null,true)}continue}
  if(!trip||peaceO(b.o))continue;for(const u of units.slice()){if(u.gar||u.air||u.dead||!isEnemy(b.o,u.o)||!(u.nav||ud(u).amph))continue;const d=Math.hypot(u.x-cx,u.y-cy);if(d<1.9)hit(u,440*(1-d/2.8),b.o,b.id)}
  fx.push({k:'boom',x:cx,y:cy,t:0,life:.9,s:1.8});fx.push({k:'sink',x:cx,y:cy,t:0,life:1.6,c:'#ffffff'});sfx('boom',cx,cy);if(trip.o===0)toast('Mines! One of our ships has struck a sea mine.','bad',{x:cx,y:cy});else if(b.o===0)toast('An enemy ship struck our sea mine.','good',{x:cx,y:cy});kill(b,null,true)}}

/* ---- bombardment: guns pound a patch of ground ---- */
function shellAt(o,aid,x,y,du,db,r){for(const e of units.slice()){if(e.gar||e.air&&!e.gnd||e.dead||!isEnemy(o,e.o))continue;const d=Math.hypot(e.x-x,e.y-y);if(d<r)hit(e,du*(1-d/(r*1.6)),o,aid)}
 for(const b of blds.slice()){if(b.dead||!isEnemy(o,b.o))continue;const dx=Math.max(b.x-x,0,x-(b.x+b.w)),dy=Math.max(b.y-y,0,y-(b.y+b.h));if(Math.hypot(dx,dy)<r*.7)hit(b,db,o,aid)}
 fx.push({k:'boom',x,y,t:0,life:.8,s:1.5});fx.push({k:'dust',x,y,t:0,life:1,s:1.2});sfx('boom',x,y)}
function bombTick(){for(const u of units){const b=u.bomb;if(!b)continue;/* the gunners keep to their fire mission: a target that wanders into view does not pull them off it (a new order from the player does) */if(u.task&&!u.task.bomb&&u.task.k==='atk'){u.task=null;u.path=null}if(u.dead||u.gar||S.t>b.until||(u.task&&!u.task.bomb)||peaceO(u.o)){u.bomb=null;if(u.task&&u.task.bomb){u.task=null;u.path=null}if(!u.task&&b.back&&ents.get(b.back.id)&&!u.dead){u.task=b.back;u.path=null}continue}
  const d=Math.hypot(b.x-u.x,b.y-u.y),r=uRng(u)+.5;if(d>r){if(!u.task){/* cannot get any closer (a ship and an inland target): give up rather than sit there */if((b.tries=(b.tries||0)+1)>3&&S.t>(b.tryT||0)){u.bomb=null;if(u.o===0)toast('Out of range: the guns cannot reach that spot from here.','bad',{x:b.x,y:b.y});continue}b.tryT=S.t+2;u.task={k:'move',x:b.x,y:b.y,bomb:1};u.path=null}b.until=Math.max(b.until,S.t+8);continue}
  if(u.task){u.task=null;u.path=null}if(S.t<b.next)continue;const D=ud(u);b.next=S.t+Math.max(1.6,D.rate*.8);faceTo(u,b.x,b.y);u.swing=.3;
  const a=Math.random()*6.283,rr=Math.random()*1.5;shellAt(u.o,u.id,b.x+Math.cos(a)*rr,b.y+Math.sin(a)*rr,uAtk(u)*.9,(uAtk(u)+((D.bon&&D.bon.bld)||0))*.7,1.8);fx.push({k:'smoke',x:u.x,y:u.y,t:0,life:1,s:.8})}}

/* ---- command post: barrage, air strike, satellite ---- */
const CALL={art:{n:'Artillery barrage',cost:{gold:220},cd:75,ph:8,ic:'u_howitzer'},air:{n:'Air strike',cost:{gold:320},cd:110,ph:8,ic:'u_bomber'},sat:{n:'Satellite pass',cost:{gold:250},cd:90,ph:9,ic:'b_radar'}};
function callOk(b,k){const p=P[b.o],C=CALL[k];return b.built>=1&&p.phase>=C.ph&&((V().cd[b.id+k]||0)<=S.t)&&afford(p,C.cost)}
function callIn(b,k,x,y){const p=P[b.o],C=CALL[k],v=V(),me=b.o===0;if(!callOk(b,k))return false;if(k!=='sat'&&peaceO(b.o)){if(me)toast('Ceasefire! No fighting until it ends.','bad');return false}
 if(jammed(x,y,b.o)){if(me)toast('Jammed! An enemy radio jammer is covering that ground.','bad',{x,y});v.cd[b.id+k]=S.t+8;return false}
 pay(p,C.cost);v.cd[b.id+k]=S.t+C.cd;
 if(k==='sat'){v.eyes.push({x,y,r:12,until:S.t+20,o:b.o});if(me)toast('Satellite overhead: we can see the ground there for 20 seconds.','good',{x,y});return true}
 const ang=Math.random()*6.283;v.calls.push({k,o:b.o,x,y,t0:S.t,n:0,ang,src:b.id});
 for(const q of P){if(q.i===b.o||q.ai)continue;if(isEnemy(q.i,b.o)&&vis[(y|0)*W+(x|0)])toast(k==='art'?'Incoming artillery!':'Enemy bombers overhead!','bad',{x,y})}
 /* a code-breaking station hears the order go out: its side gets out from under */for(const q of P){if(q.alive===false||!isEnemy(q.i,b.o))continue;const cs=blds.find(c=>c.o===q.i&&c.type==='cipher'&&c.built>=1&&!jammed(bcx(c),bcy(c),c.o));if(!cs)continue;if(!q.ai){if(!vis[(y|0)*W+(x|0)])toast('Signals: '+(k==='art'?'an artillery barrage':'an air strike')+' has been ordered on this spot.','bad',{x,y});pings.push({x,y,t:S.t});continue}
  for(const u of units){if(u.o!==q.i||u.air||u.gar||u.nav||u.dead)continue;const dx=u.x-x,dy=u.y-y,L=Math.hypot(dx,dy);if(L>3.4)continue;const a=L>.2?Math.atan2(dy,dx):Math.random()*6.283,s=spotsNear({x:clamp(x+Math.cos(a)*6,2,W-3),y:clamp(y+Math.sin(a)*6,2,H-3)},1,0)[0];if(!s)continue;const bk=u.task&&u.task.k==='atk'?u.task:null;u.task={k:'move',x:s.x,y:s.y};u.path=null;if(bk)u.oq120=bk}}
 if(me)toast(C.n+' called in.','good',{x,y});sfx('ready');return true}
function strikeTick(){const v=V();if(!v.calls.length)return;for(const c of v.calls){const el=S.t-c.t0;
  if(c.k==='art'){const due=Math.floor((el-3)/.5)+1;while(c.n<Math.min(9,due)){c.n++;const a=Math.random()*6.283,r=Math.random()*2.4;shellAt(c.o,c.src,c.x+Math.cos(a)*r,c.y+Math.sin(a)*r,150,280,1.7)}if(c.n>=9)c.done=1}
  else{const due=Math.floor((el-5)/.28)+1;while(c.n<Math.min(6,due)){const f=(c.n-2.5)*1.3;c.n++;shellAt(c.o,c.src,c.x+Math.cos(c.ang)*f,c.y+Math.sin(c.ang)*f,230,420,1.8)}if(el>9)c.done=1}}
 v.calls=v.calls.filter(c=>!c.done)}

/* ---- repair ship and supply truck ---- */
function fixTick(){for(const u of units){const d=ud(u);if(u.gar||u.dead)continue;
  if(d.fixer){let n=0;for(const s of units){if(s===u||!s.nav||s.air||s.gar||isEnemy(u.o,s.o)||Math.hypot(s.x-u.x,s.y-u.y)>5.5)continue;const mx=uMaxHp(s);if(s.hp<mx){s.hp=Math.min(mx,s.hp+mx*.018);n++}}if(n&&S.tick%60<20)fx.push({k:'ring',x:u.x,y:u.y,t:0,life:.7,c:'#7ae87a'})}
  else if(u.type==='wagon'&&P[u.o].phase>=7){for(const s of units){if(s.gar||s.nav||s.air||!isMotor(s.type)||isEnemy(u.o,s.o)||Math.hypot(s.x-u.x,s.y-u.y)>5)continue;const mx=uMaxHp(s);if(s.hp<mx&&S.t-(s.dmgT||-99)>6)s.hp=Math.min(mx,s.hp+mx*.012)}
   /* helicopters and drones overhead top up their tanks */for(const s of units)if(s.air&&isVtol(s)&&s.o===u.o&&s.fuel!=null&&Math.hypot(s.x-u.x,s.y-u.y)<4)s.fuel=Math.max(s.fuel,AIRFUEL[s.type]||s.fuel)}}}

/* ---- transport helicopter ---- */
const canLift=u=>{const t=ud(u).tag;return !u.nav&&!u.air&&(t==='inf'||t==='arc'||t==='vil'||t==='mon'||t==='spy'||ud(u).eng||ud(u).pilot)};
/* v129: carriers take soldiers (lift) and, some of them, vehicles (liftV). liftX: one kind or the other, not both. */
const RAILU={train:1,atrain:1,railgun:1};
const isVeh=u=>{const d=ud(u);return !u.nav&&!u.air&&!RAILU[u.type]&&!d.boss&&!d.hov&&u.type!=='stower'&&(d.tag==='sie'||u.type==='motorbike')&&!(u.cargo&&u.cargo.length)};
function liftLoad(h){let s=0,v=0;for(const id of h.cargo||[]){const c=ents.get(id);if(!c)continue;if(ud(c).tag==='sie'||c.type==='motorbike')v++;else s++}for(const q of units)if(q.lift===h.id&&!q.gar){if(isVeh(q))v++;else s++}return{s,v}}
/* places left for a unit like u (counting those already on their way; u itself too if it is one of them) */
function liftRoom(h,u){const d=ud(h),L=liftLoad(h),veh=isVeh(u);if(h===u||(veh?!d.liftV:!canLift(u)))return -1;if(d.liftX){if(veh)return L.s?-1:d.liftV-L.v;return L.v?-1:d.lift-L.s}return veh?d.liftV-L.v:d.lift-L.s}
const liftText=h=>{const d=ud(h),L=liftLoad(h);return d.liftV?(d.liftX?(L.v?L.v+'/'+d.liftV+' vehicle':L.s+'/'+d.lift+' aboard'):L.s+'/'+d.lift+' men, '+L.v+'/'+d.liftV+' vehicles'):L.s+'/'+d.lift+' aboard'};
function liftTick(){for(const u of units){if(!u.lift)continue;const h=ents.get(u.lift),t=u.task;if(!h||h.dead||h.o!==u.o||u.gar||h.gar/* v129: the carrier has itself gone aboard something */||liftRoom(h,u)<0||(t&&!t.lift)){if(t&&t.lift){u.task=null;u.path=null}u.lift=0;continue}
  h.idl=0;const d=Math.hypot(h.x-u.x,h.y-u.y);/* v129: a helicopter on a roof is boarded from the foot of the building */const rb=h.fl&&h.fl.b&&!h.fl.car?ents.get(h.fl.b):null,R9=rb&&rb.k==='b'&&!isAirB(rb)?Math.max(rb.w,rb.h)/2+1.8:ud(h).rwy?2.6:1.9;if(d<R9&&(ud(h).rwy?h.gnd&&h.fl&&h.fl.st==='park':h.gnd||!h.fl||h.fl.st==='park')){(h.cargo||(h.cargo=[])).push(u.id);u.gar=h.id;u.lift=0;u.task=null;u.path=null;const k=sel.indexOf(u.id);if(k>=0)sel.splice(k,1);if(u.o===0)panelDirty=true;fx.push({k:'ring',x:h.x,y:h.y,t:0,life:.5,c:'#9fd0ff'});continue}
  if(!t||Math.abs(t.x-h.x)>.6||Math.abs(t.y-h.y)>.6){if(!t&&d<3.2&&(u._lw=(u._lw||0)+1)>12){u.lift=0;u._lw=0;continue}u.task={k:'move',x:h.x,y:h.y,lift:h.id};u.path=null}}}

/* ---- recon drone: circles the place it was sent to ---- */
function droneTick(){for(const u of units){if(!ud(u).circ||u.dead)continue;if(u.gnd||u.fl){if(u.task&&!u.task.orb&&!u.task.rtb)u.orb=null;continue}
  if(u.task&&u.task.rtb)continue;/* v125: flying home for fuel keeps the orbit */if(u.task&&!u.task.orb){u.orb={x:u.task.x,y:u.task.y,a:0};continue}if(!u.orb)continue;const h=airBase(u);if(h&&Math.hypot(u.orb.x-h.x,u.orb.y-h.y)<6){u.orb=null;continue}
  if(!u.task){u.orb.a+=.9;u.task={k:'move',x:clamp(u.orb.x+Math.cos(u.orb.a)*2.6,1,W-2),y:clamp(u.orb.y+Math.sin(u.orb.a)*2.6,1,H-2),orb:1};u.path=null}u.idl=0}}

/* ---- bulldozer ---- */
function dozeTick(){for(const u of units){if(!ud(u).doze||u.gar||u.dead)continue;
  for(const b of blds.slice()){if(b.dead||!isEnemy(u.o,b.o))continue;if(b.type!=='wire'&&b.type!=='trench'&&b.type!=='palisade')continue;if(Math.hypot(bcx(b)-u.x,bcy(b)-u.y)<1.7){hit(b,b.type==='palisade'?220:900,u.o,u.id);fx.push({k:'dust',x:bcx(b),y:bcy(b),t:0,life:.8,s:.9})}}
  /* trees under and just ahead of the blade go down */const mv=u.mv||u.path&&u.path.length;if(!mv&&!(u.task))continue;for(let yy=Math.floor(u.y-.45);yy<=Math.floor(u.y+.45);yy++)for(let xx=Math.floor(u.x-.45);xx<=Math.floor(u.x+.45);xx++){if(xx<1||yy<1||xx>=W-1||yy>=H-1)continue;const i=yy*W+xx;if(resT[i]===1&&!occ[i]){clearRes(i);if(typeof treeK!=='undefined')treeK[i]=0;fx.push({k:'dust',x:xx+.5,y:yy+.5,t:0,life:.9,s:1.1});groundMark(xx,yy,2)}}}}
let groundDirty120=0;
/* v128: a changed tile repaints only its own patch of ground. Repainting the whole map for every felled tree was the freeze behind the bulldozer. */
let groundRc=[];
function groundMark(x,y,pad){const r=[x-pad,y-pad,x+pad,y+pad];for(let k=0;k<groundRc.length;k++){const q=groundRc[k];if(r[0]<=q[2]+1&&r[2]>=q[0]-1&&r[1]<=q[3]+1&&r[3]>=q[1]-1){q[0]=Math.min(q[0],r[0]);q[1]=Math.min(q[1],r[1]);q[2]=Math.max(q[2],r[2]);q[3]=Math.max(q[3],r[3]);return}}groundRc.push(r)}
function groundFlush(){if(typeof renderGround!=='function')return;if(groundDirty120){groundDirty120=0;groundRc=[];groundAll();return}if(!groundRc.length)return;const rc=groundRc;groundRc=[];let a=0;for(const q of rc)a+=(q[2]-q[0]+1)*(q[3]-q[1]+1);if(a>W*H*.35){groundAll();return}for(const q of rc)renderGround(S.seed,q)}

/* ---- canals and dams ---- */
/* x,y given: the ground there changed (a canal); without them only the crossings changed (a bridge, a flood) and the ground painting is untouched */
function waterChanged(x,y){if(typeof isleFor!=='undefined')isleFor=null;if(typeof landCT!=='undefined')landCT=-99;if(typeof shoreDirty==='function')shoreDirty();if(x!==undefined)groundMark(x,y,6);for(const u of units)if(!u.air)u.path=null}
function canalTick(){for(const b of blds.slice()){if(!B[b.type].canal||b.built<1||b.dead)continue;const i=b.y*W+b.x;kill(b,null,true);ter[i]=1;resT[i]=0;resA[i]=0;if(typeof elevL!=='undefined')elevL[i]=0;
  for(const u of units){if(u.air||u.nav||u.gar||ud(u).amph)continue;if(Math.floor(u.x)===b.x&&Math.floor(u.y)===b.y){const q=spotsNear({x:b.x+.5,y:b.y+.5},1,0)[0];if(q){u.x=q.x;u.y=q.y;u.path=null}}}
  fx.push({k:'sink',x:b.x+.5,y:b.y+.5,t:0,life:1.4,c:'#ffffff'});waterChanged(b.x,b.y);if(b.o===0)toastOnce('canal','The sea flows into the new canal.',20)}}
function flood120(o,x,y){S.flood=Math.max(S.flood||0,S.t+60);waterChanged();const who=P[o]?P[o].civN:'Someone';toast(o===0?'The sluices are open: every ford is under water for a minute.':'A dam has burst! Every ford is under water for a minute.',o===0?'good':'bad',{x,y});sfx('boom',x,y)}
function damOpen(b){const v=V();if((v.cd[b.id+'dam']||0)>S.t){toast('The reservoir is still filling.','bad');return}v.cd[b.id+'dam']=S.t+180;flood120(b.o,bcx(b),bcy(b))}

/* ---- tunnels ---- */
function tunnelMate(b){const L=blds.filter(q=>q.o===b.o&&B[q.type].tun&&q.built>=1&&!q.dead).sort((a,c)=>a.id-c.id),i=L.indexOf(b);if(i<0)return null;return L[i^1]||null}
function tunnelTick(){for(const u of units){const T=u.tun;if(!T)continue;const t=u.task,b=ents.get(T.id),m=b&&!b.dead&&tunnelMate(b);if(!m||u.gar||(t&&!t.tun)){if(t&&t.tun){u.task=null;u.path=null}u.tun=null;continue}
  const d=Math.hypot(bcx(b)-u.x,bcy(b)-u.y);if(d<1.9||(!t&&d<3)){const q=spotsNear({x:bcx(m),y:bcy(m)},6,0).filter(s=>Math.hypot(s.x-bcx(m),s.y-bcy(m))<5);const s=q[(u.id%Math.max(1,q.length))]||{x:bcx(m),y:bcy(m)+1};fx.push({k:'dust',x:u.x,y:u.y,t:0,life:.7,s:.8});u.x=s.x;u.y=s.y;u.path=null;u.task=T.after||null;u.tun=null;if(u.o===0&&S.mission&&S.mission.did)S.mission.did.tunnel=1;fx.push({k:'dust',x:u.x,y:u.y,t:0,life:.7,s:.8});continue}
  if(!t){u.task={k:'move',x:bcx(b),y:bcy(b),tun:b.id};u.path=null}}}

/* ---- amphibious tanks: slower in the water ---- */
const swims=u=>!!ud(u).amph&&ter[(u.y|0)*W+(u.x|0)]===1;

/* ---- refugees ---- */
function v120Kill(e,by,silent){v121Kill(e,by,silent);if(!silent)pirateLoot(e);if(e.k!=='b')return;
 if(B[e.type].dam&&!silent&&by!=null)flood120(-1,bcx(e),bcy(e));
 if(e.type==='tc'&&!silent&&by!=null&&by>=0&&by!==e.o&&!S.editor){const hl=landAt(bcx(e),e.y+e.h+.5);let best=null,bd=1e9;for(const b of blds){if(b.type!=='tc'||b.built<1||b.dead||b.o===by||b===e||b.o<0)continue;if(isEnemy(b.o,e.o)&&b.o!==e.o)continue;if(landAt(bcx(b),b.y+b.h+.5)!==hl)continue;const d=Math.hypot(b.x-e.x,b.y-e.y);if(d<bd){bd=d;best=b}}
  if(!best)return;const p=P[best.o],n=Math.min(5,Math.max(0,p.popCap-p.pop));if(n<=0)return;const sp=spotsNear({x:bcx(e),y:bcy(e)},n+4,0);let made=0;for(let k=0;k<n&&k<sp.length;k++){const u=mkUnit('villager',best.o,sp[k].x,sp[k].y);if(!u)continue;u.hp=uMaxHp(u);u.ref=1;u.task={k:'move',x:bcx(best)+(k-2)*.8,y:best.y+best.h+1.2};made++}
  calcPop(p);if(!made)return;if(best.o===0)toast(made+' refugees from the fallen '+(P[e.o]?P[e.o].civN+' ':'')+'town are walking to our town centre. They will work for us.','good',{x:bcx(e),y:bcy(e)});else if(e.o===0)toast('Our people are fleeing to the nearest friendly town.','bad',{x:bcx(e),y:bcy(e)})}}

/* ---- embargo ---- */
function embMul(o){const v=S&&S.v120;if(!v)return 1;let n=0;if(o===0){for(const k in v.embBy)if(v.embBy[k]&&P[k]&&P[k].alive!==false)n++}else if(v.emb[o])n=2;return Math.max(.4,1-.25*n)}
function embargoSet(o,on){const v=V(),p=P[o];if(!p||!p.ai)return;v.emb[o]=on?1:0;if(on){p.ai.op=chatOp(p)-25;if(!v.embBy[o]&&Math.random()<.7){v.embBy[o]=1;toast(p.civN+' answers with an embargo of its own: our traders earn a quarter less.','bad')}}}
function embargoTick(){const v=V();for(const p of P){if(!p.ai||p.i===0||p.alive===false||myTeam(p.i))continue;const op=chatOp(p);if(v.emb[p.i])p.ai.op=Math.max(-100,op-.4);
  if(!v.embBy[p.i]&&op<-55&&P[0].phase>=3&&Math.random()<.15){v.embBy[p.i]=1;toast(p.civN+' has declared an embargo against us: our traders earn a quarter less.','bad')}
  else if(v.embBy[p.i]&&op>-15&&!v.emb[p.i]){v.embBy[p.i]=0;toast(p.civN+' has lifted its embargo.','good')}}}

/* ---- code-breaking ---- */
function cipherTick(){const v=V();const mine=blds.filter(b=>b.type==='cipher'&&b.built>=1&&myTeam(b.o)&&!jammed(bcx(b),bcy(b),b.o));if(!mine.length)return;
 const say=(key,msg,at)=>{if((v.cb[key]||0)>S.t)return;v.cb[key]=S.t+90;toast('Signals: '+msg,'bad',at);if(at)pings.push({x:at.x,y:at.y,t:S.t})};
 for(const p of P){if(!p.ai||p.alive===false||!isEnemy(0,p.i))continue;const ai=p.ai;
  const cog=units.find(u=>u.o===p.i&&u.type==='cog'&&u.fer&&(u.fer.st==='load'||u.fer.st==='ready')&&(u.cargo||[]).length>=4);if(cog&&ai.ferTgt&&ents.get(ai.ferTgt.id)&&myTeam(ents.get(ai.ferTgt.id).o))say(p.i+'f',p.civN+' is loading an invasion fleet.',{x:cog.x,y:cog.y});
  const pl=units.find(u=>u.o===p.i&&(u.type==='transport'||u.type==='theli')&&u.dz&&ents.get(u.dz.id)&&myTeam(ents.get(u.dz.id).o));if(pl)say(p.i+'p',p.civN+' is sending airborne troops at us.',{x:pl.dz.x,y:pl.dz.y});
  let n=0,cx=0,cy=0;for(const id of ai.waves||[]){const u=ents.get(id);if(!u||u.gar||!u.task||u.task.k!=='atk')continue;const t=ents.get(u.task.id);if(t&&myTeam(t.o)){n++;cx+=u.x;cy+=u.y}}if(n>=6)say(p.i+'w',p.civN+' is marching on us with about '+(Math.round(n/5)*5||5)+' units.',{x:cx/n,y:cy/n});
  const silo=blds.find(b=>b.o===p.i&&b.type==='silo'&&b.built>=1&&(b.mT||0)<=S.t+10);if(silo&&afford(p,MSL.cost))say(p.i+'m',p.civN+' has a missile ready to fire.',{x:bcx(silo),y:bcy(silo)})}}

/* ---- building plans: lay it out now, pay when you can ---- */
function planAdd(type,x,y){const v=V();if(v.plans.length>=40){toast('That is enough plans for now (40).','bad');return false}v.plans.push({type,x,y});toast('Planned: '+B[type].n+'. Your villagers start it as soon as you can pay for it.','good');return true}
function planTick(){const v=V();if(!v.plans.length)return;const p=P[0];for(let k=0;k<v.plans.length;k++){const q=v.plans[k],d=B[q.type];if(!d||d.ph>p.phase&&false){v.plans.splice(k--,1);continue}
  if(!canPlace(q.type,q.x,q.y,0,false)){/* something is in the way: wait a while, then give up */q.bad=(q.bad||0)+1;if(q.bad>30){v.plans.splice(k--,1);toast('The planned '+d.n+' was dropped: its ground is no longer free.','bad',{x:q.x+.5,y:q.y+.5})}continue}q.bad=0;
  const c=seaCost(q.type,q.x,q.y);if(!afford(p,c))break;pay(p,c);const b=mkBld(q.type,0,q.x,q.y,false);v.plans.splice(k--,1);
  const ws=units.filter(u=>u.o===0&&canBuild(u)&&!u.gar&&(!u.task||u.task.k==='build')).sort((a,c2)=>Math.hypot(a.x-q.x,a.y-q.y)-Math.hypot(c2.x-q.x,c2.y-q.y)).slice(0,2);
  if(!ws.length){const any=units.filter(u=>u.o===0&&canBuild(u)&&!u.gar).sort((a,c2)=>Math.hypot(a.x-q.x,a.y-q.y)-Math.hypot(c2.x-q.x,c2.y-q.y))[0];if(any)ws.push(any)}assignBuild(ws,[b.id]);break}}
function planAt(w){const v=S.v120;if(!v||!v.plans)return -1;return v.plans.findIndex(q=>w.x>=q.x&&w.x<q.x+B[q.type].w&&w.y>=q.y&&w.y<q.y+B[q.type].h)}

/* ---- queued orders ---- */
function orderTick(){for(const u of units){if(u.o!==0||!u.oq||!u.oq.length||u.task||(u.fm&&u.fm.bnd)||u.gar||u.fl&&u.fl.st!=='park')continue;const o=u.oq.shift();const hu=o.hu&&ents.get(o.hu),hb=o.hb&&ents.get(o.hb);if((o.hu&&!hu)||(o.hb&&!hb))continue;
  const pj=PJ(o.x,o.y,0);qBusy=1;try{command([u],{x:o.x,y:o.y,px:pj[0],py:pj[1]},hu&&hu.k==='u'?hu:null,hb||null,hu&&hu.k==='a'?hu:null,'cmd')}finally{qBusy=0}}}

/* ---- the taps and buttons ---- */
/* aimed abilities and call-ins: the next tap on the map is the target */
function v120Tap(w){if(!aim120)return false;const a=aim120;aim120=null;lastSig='';panelDirty=true;
 if(w.x<1||w.y<1||w.x>=W-1||w.y>=H-1){toast('Pick a spot on the map.','bad');return true}
 if(v121Tap(a,w))return true;
 if(a.call){const b=ents.get(a.id);if(!b||b.o!==0)return true;if(!explored[(w.y|0)*W+(w.x|0)]){toast('Pick a spot you have seen.','bad');return true}if(a.call!=='sat'&&!vis[(w.y|0)*W+(w.x|0)]){toast('The guns need a spotter: pick a spot you can see right now.','bad');return true}callIn(b,a.call,w.x,w.y);return true}
 const us=sel.map(id=>ents.get(id)).filter(u=>u&&u.k==='u'&&u.o===0);let n=0;for(const u of us)if(cast120(u,a.k,w.x,w.y)){n++;if(a.k!=='bombard')break}
 if(n){fx.push({k:'ring',x:w.x,y:w.y,t:0,life:.6,c:'#ffb04a'});if(us[0])voice('atk',us[0])}return true}
function v120Command(mine,w,hu,hb,ha,mode){for(const u of mine)if(u.bomb&&!(queueOn||shiftQ))u.bomb=null;
 if(v121Command(mine,w,hu,hb,ha,mode))return true;
 /* board a transport helicopter */
 if(hu&&hu.o===0&&ud(hu).lift&&!mine.includes(hu)){const lu=mine.filter(u=>!u.gar&&(canLift(u)||(ud(hu).liftV&&isVeh(u))));if(lu.length){if(ud(hu).rwy&&!hu.gnd){toast('The '+ud(hu).n+' loads on the ground. Land it at an airfield or airstrip first.','bad');return true}let n=0;for(const u of lu){if(u.lift===hu.id){n++;continue}if(liftRoom(hu,u)<=0)continue;u.lift=hu.id;u.task={k:'move',x:hu.x,y:hu.y,lift:hu.id};u.path=null;n++}if(!n){toast('No room aboard the '+ud(hu).n+' for these.','bad');return true}if(lu.length>n)toast('Only '+n+' fit; the rest stay.','bad');fx.push({k:'ring',x:hu.x,y:hu.y,t:0,life:.6,c:'#9fd0ff'});sfx('ackS');return true}}
 /* walk into a tunnel */
 if(hb&&hb.o===0&&B[hb.type].tun&&hb.built>=1){const lu=mine.filter(canLift);if(lu.length){if(!tunnelMate(hb)){toast('This entrance has no partner yet. Build a second tunnel entrance.','bad');return true}for(const u of lu){u.tun={id:hb.id};u.task={k:'move',x:bcx(hb),y:bcy(hb),tun:hb.id};u.path=null}fx.push({k:'ring',x:bcx(hb),y:bcy(hb),t:0,life:.6,c:'#c9a26a'});sfx('ackS');return true}}
 /* queue the order behind what they are already doing */
 if((queueOn||shiftQ)&&!qBusy){const bz=u=>!!(u.task||(u.fm&&u.fm.bnd))/* v130: the covering half of a bounding advance is busy too */,busy=mine.filter(bz),free=mine.filter(u=>!bz(u));if(!busy.length)return false;for(const u of busy){const q=u.oq||(u.oq=[]);if(q.length<8)q.push({x:w.x,y:w.y,hu:(hu||ha)?(hu||ha).id:0,hb:hb?hb.id:0})}fx.push({k:'ring',x:w.x,y:w.y,t:0,life:.6,c:'#c8a0ff'});sfx('click');if(free.length){qBusy=1;try{command(free,w,hu,hb,ha,mode)}finally{qBusy=0}}return true}
 if(!qBusy)for(const u of mine)if(u.oq)u.oq=null;
 return false}
function safeName(s){return String(s||'').replace(/[<>&"'`]/g,'').trim().slice(0,18)}
function v120Act(v,s){const [k,arg]=v.split('.');const us=s.es.filter(u=>u.k==='u'&&u.o===0),b=s.es.find(e=>e.k==='b');if(v121Act(k,arg,s))return;
 if(k==='ab'){const A=AB120[arg];if(!A)return;if(A.aim){aim120=aim120&&aim120.k===arg?null:{k:arg};if(aim120)toast(A.d);lastSig='';return}let n=0,wait=1e9;for(const u of us){if(abils120(u).indexOf(arg)<0)continue;const c=cd120(u,arg);if(c>0){wait=Math.min(wait,c);continue}if(cast120(u,arg))n++}if(!n&&wait<1e9)toast(A.n+' is ready in '+Math.ceil(wait)+' s.','bad');lastSig='';panelDirty=true;return}
 if(k==='queue'){queueOn=!queueOn;toast(queueOn?'Queue on: each order you give is added after the last one. Tap again to turn it off.':'Queue off: a new order replaces the old one.');lastSig='';return}
 if(k==='name'){const u=us[0];if(!u)return;const r=typeof prompt==='function'?prompt('Name this '+ud(u).n.toLowerCase()+' (leave empty to remove the name):',u.nm||''):null;if(r==null)return;u.nm=safeName(r)||undefined;lastSig='';panelDirty=true;return}
 if(k==='call'&&b){if(aim120&&aim120.call===arg){aim120=null;lastSig='';return}const C=CALL[arg];if((V().cd[b.id+arg]||0)>S.t){toast(C.n+' is ready in '+Math.ceil(V().cd[b.id+arg]-S.t)+' s.','bad');return}if(!afford(P[0],C.cost)){toast('Need '+need(P[0],C.cost),'bad');return}aim120={call:arg,id:b.id};toast('Tap the target for the '+C.n.toLowerCase()+'. Tap the button again to cancel.','good');lastSig='';return}
 if(k==='dam'&&b){damOpen(b);lastSig='';return}
 if(k==='noplans'){V().plans=[];toast('Plans cleared.');lastSig='';return}}
/* extra buttons under a unit selection */
function v120UnitBtns(es){let html='',sig='';const ks={};for(const u of es){if(u.k!=='u'||u.o!==0)continue;for(const k of abils120(u)){const r=cd120(u,k);if(!(k in ks)||r<ks[k])ks[k]=r}}
 for(const k in ks){const A=AB120[k],r=ks[k],on=aim120&&aim120.k===k;let sub=r>0?Math.ceil(r)+'s':'Ready';if(k==='setdown'){const h=es.find(u=>ud(u).lift);sub=h?liftText(h):sub}html+=btn('v120:ab.'+k,A.ic,A.n,null,r<=0,on?'ok':'',sub);sig+=k+(r>0?Math.ceil(r):'')+(on?'!':'')+(k==='setdown'?sub:'')}
 if(es.some(u=>u.k==='u'&&u.o===0)){html+=btn('v120:queue','patrol','Queue orders',null,true,queueOn?'ok':'',queueOn?'on':'off');sig+=queueOn?'Q':'q'}
 if(es.length===1&&es[0].k==='u'&&es[0].o===0&&isMil(es[0])){html+=btn('v120:name','hero',es[0].nm?'Rename':'Name',null,true);sig+='n'+(es[0].nm||'')}
 const np=S.v120&&S.v120.plans?S.v120.plans.length:0;if(np&&es.some(canBuild)){html+=btn('v120:noplans','no','Clear plans',null,true,'',np+' planned');sig+='p'+np}
 if(aim120&&aim120.k)html+=`<div class="hint">${AB120[aim120.k].d}</div>`;
 return [html,sig]}
/* extra buttons under a building */
function v120Panel(b){let html='',sig='';if(b.o!==0||b.built<1)return [html,sig];const v=V();
 if(b.type==='cmdpost'){for(const k of ['art','air','sat'].concat(CALL.swarm?['swarm']:[])){const C=CALL[k];if(P[0].phase<C.ph){html+=btn('v120:call.'+k,C.ic,C.n,null,false,'',PHASE[C.ph]);continue}const left=Math.max(0,Math.ceil((v.cd[b.id+k]||0)-S.t)),on=aim120&&aim120.call===k,ok=!left&&afford(P[0],C.cost);html+=btn('v120:call.'+k,C.ic,C.n,left?null:C.cost,ok,on?'ok':'',left?left+'s':'');sig+=k+left+(ok?1:0)+(on?'!':'')}
  if(aim120&&aim120.call)html+='<div class="hint">Tap the target on the map.</div>'}
 if(B[b.type].dam){const left=Math.max(0,Math.ceil((v.cd[b.id+'dam']||0)-S.t));html+=btn('v120:dam','unload','Open sluices',null,!left,'',left?left+'s':'Floods fords');sig+='d'+left}
 if(B[b.type].tun){const m=tunnelMate(b);html+=`<div class="hint">${m?'Joined to the entrance '+where(bcx(m),bcy(m))+'. Send foot soldiers here to come out there.':'No partner yet: build a second entrance.'}</div>`;sig+=m?m.id:'x'}
 {const r=v121Panel(b);html+=r[0];sig+=r[1]}
 return [html,sig]}

/* ---- per-tick driver ---- */
/* things laid out at sea build themselves (a barge does the work): sea mines, oil rigs */
function seaBuildTick(){for(const b of blds){const d=B[b.type];if(!d.deepok||b.built>=1||b.dead)continue;if(!b.started)b.started=1;const mx=bMaxHp(b),k=1/Math.max(3,d.tm);b.built=Math.min(1,b.built+k);b.hp=Math.min(mx,b.hp+mx*k);if(b.built>=1){if(typeof onBuilt==='function')onBuilt(b);if(b.o===0&&d.rig)toast('The oil rig is pumping.','good',{x:bcx(b),y:bcy(b)})}
  for(const u of units)if(u.task&&u.task.k==='build'&&u.task.id===b.id){const q=u.task.q||[];u.task=q.length?{k:'build',id:q[0],q:q.slice(1),prev:u.task.prev}:(u.task.prev||null);u.path=null}}
 /* units that ran from a barrage go back to their fight */for(const u of units)if(u.oq120&&!u.task){const e=ents.get(u.oq120.id);if(e&&!e.dead){u.task=u.oq120;u.path=null}u.oq120=null}}
function v120Tick(){if(!S||S.editor)return;const v=V(),t=S.t;
 if(v.smoke.length)v.smoke=v.smoke.filter(q=>q.until>t);if(v.flare.length)v.flare=v.flare.filter(q=>q.until>t);if(v.eyes.length)v.eyes=v.eyes.filter(q=>q.until>t);
 seaMineTick();bombTick();strikeTick();if(S.tick%4===2){dozeTick();liftTick();tunnelTick()}
 if(S.tick%20===2){fixTick();seaBuildTick();droneTick();canalTick();planTick();orderTick();
  groundFlush();
  if(resPick>=0)panelDirty=true;  if(sel.length&&sel.some(id=>{const u=ents.get(id);return u&&u.c120}))panelDirty=true;if(sel.length===1){const b=ents.get(sel[0]);if(b&&b.k==='b'&&(b.type==='cmdpost'||B[b.type].dam))panelDirty=true}}
 if(S.tick%100===6){cipherTick();embargoTick()}
 if(S.tick%40===14&&typeof ai120==='function')ai120();
 v121Tick()}

/* ---- drawing ---- */
function V120GROUND(cull,showAll){const v=S&&S.v120;V121GROUND(cull,showAll);
 for(const b of blds){if(!B[b.type].canal)continue;if(!showAll&&b.o!==0&&!explored[b.y*W+b.x])continue;const c=PJ(b.x+.5,b.y+.5,0);if(!cull(c[0],c[1],0))continue;footprint(ctx,b.x,b.y,1,1);ctx.fillStyle='rgba(70,52,30,'+(.35+.4*b.built)+')';ctx.fill();ctx.strokeStyle='rgba(120,180,220,.8)';ctx.lineWidth=1;ctx.setLineDash([3,3]);ctx.stroke();ctx.setLineDash([])}
 if(v&&v.plans&&v.plans.length&&!S.spectate){for(const q of v.plans){const d=B[q.type];if(!d)continue;const c=PJ(q.x+d.w/2,q.y+d.h/2,0);if(!cull(c[0],c[1],0))continue;footprint(ctx,q.x,q.y,d.w,d.h);ctx.fillStyle='rgba(120,170,255,.16)';ctx.fill();ctx.strokeStyle='rgba(150,195,255,.95)';ctx.lineWidth=1.3;ctx.setLineDash([6,4]);ctx.stroke();ctx.setLineDash([]);ctx.fillStyle='rgba(225,238,255,.95)';ctx.font='600 9px system-ui,sans-serif';ctx.textAlign='center';ctx.fillText(d.n,c[0],c[1]+3)}ctx.textAlign='left'}}
function V120DRAW(cull){if(S&&resPick>=0){if(!resT[resPick]){resPick=-1;panelDirty=true;lastSig=''}else{footprint(ctx,resPick%W,(resPick/W)|0,1,1);ctx.strokeStyle='rgba(255,236,150,.95)';ctx.lineWidth=1.6;ctx.setLineDash([4,3]);ctx.stroke();ctx.setLineDash([])}}const v=S&&S.v120;if(!v)return;const T=performance.now()/1000;
 for(const q of v.smoke||[]){const c=PJ(q.x,q.y,0);if(!cull(c[0],c[1],40))continue;const left=q.until-S.t,al=Math.min(1,left/3)*.5;for(let k=0;k<9;k++){const a=k*.7+T*.12,r=(k%3)*q.r*.33*HW/1.2,px=c[0]+Math.cos(a)*r*1.3,py=c[1]+Math.sin(a)*r*.65-10-(k%4)*5;const g=ctx.createRadialGradient(px,py,2,px,py,30+k*2);g.addColorStop(0,'rgba(225,225,220,'+al+')');g.addColorStop(1,'rgba(225,225,220,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(px,py,32+k*2,0,7);ctx.fill()}}
 for(const q of v.flare||[]){if(!myTeam(q.o)&&!vis[(q.y|0)*W+(q.x|0)])continue;const left=q.until-S.t,c=PJ(q.x,q.y,60+left*4);if(!cull(c[0],c[1],80))continue;const g=ctx.createRadialGradient(c[0],c[1],1,c[0],c[1],26);g.addColorStop(0,'rgba(255,250,220,.95)');g.addColorStop(.3,'rgba(255,230,140,.5)');g.addColorStop(1,'rgba(255,230,140,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(c[0],c[1],26,0,7);ctx.fill();const gp=PJ(q.x,q.y,0);ctx.fillStyle='rgba(255,240,170,'+(.06+.03*Math.sin(T*9))+')';ctx.beginPath();ctx.ellipse(gp[0],gp[1],q.r*HW*.9,q.r*HH*.9,0,0,7);ctx.fill()}
 for(const q of v.eyes||[]){if(!myTeam(q.o))continue;const c=PJ(q.x,q.y,0);ctx.strokeStyle='rgba(120,220,255,'+(.35+.2*Math.sin(T*4))+')';ctx.lineWidth=1.2;ctx.setLineDash([8,6]);ctx.beginPath();ctx.ellipse(c[0],c[1],q.r*HW*.95,q.r*HH*.95,0,0,7);ctx.stroke();ctx.setLineDash([])}
 for(const c of v.calls||[]){const el=S.t-c.t0,p=PJ(c.x,c.y,0);if(myTeam(c.o)||vis[(c.y|0)*W+(c.x|0)]){ctx.strokeStyle='rgba(255,90,60,'+(.5+.3*Math.sin(T*10))+')';ctx.lineWidth=1.5;ctx.beginPath();ctx.ellipse(p[0],p[1],2.6*HW*.8,2.6*HH*.8,0,0,7);ctx.stroke()}
  if(c.k==='air'&&el>2.5&&el<9){/* the bombers cross the target */const f=(el-5.6)*7,x=c.x+Math.cos(c.ang)*f,y=c.y+Math.sin(c.ang)*f;for(const off of [-1.1,0,1.1]){const ox=x-Math.sin(c.ang)*off-Math.cos(c.ang)*Math.abs(off)*.8,oy=y+Math.cos(c.ang)*off-Math.sin(c.ang)*Math.abs(off)*.8;const s=PJ(ox,oy,0),a=PJ(ox,oy,95),h=PJ(ox+Math.cos(c.ang),oy+Math.sin(c.ang),95),an=Math.atan2(h[1]-a[1],h[0]-a[0]);ctx.fillStyle='rgba(0,0,0,.22)';ctx.beginPath();ctx.ellipse(s[0],s[1],13,5,an,0,7);ctx.fill();ctx.save();ctx.translate(a[0],a[1]);ctx.rotate(an);ctx.fillStyle='#4c5348';ctx.beginPath();ctx.moveTo(14,0);ctx.lineTo(-10,-2.4);ctx.lineTo(-13,0);ctx.lineTo(-10,2.4);ctx.closePath();ctx.fill();ctx.beginPath();ctx.moveTo(3,0);ctx.lineTo(-3,-15);ctx.lineTo(-6,-15);ctx.lineTo(-3,0);ctx.lineTo(-6,15);ctx.lineTo(-3,15);ctx.closePath();ctx.fill();ctx.restore()}}}
 /* queued orders of the selected units */
 if(!S.spectate)for(const id of sel){const u=ents.get(id);if(!u||u.k!=='u'||u.o!==0||!u.oq||!u.oq.length)continue;let prev=PJ(u.task&&u.task.x!=null?u.task.x:u.x,u.task&&u.task.y!=null?u.task.y:u.y,0);ctx.strokeStyle='rgba(200,160,255,.7)';ctx.lineWidth=1;ctx.setLineDash([4,4]);u.oq.forEach((o,k)=>{const p=PJ(o.x,o.y,0);ctx.beginPath();ctx.moveTo(prev[0],prev[1]);ctx.lineTo(p[0],p[1]);ctx.stroke();ctx.setLineDash([]);ctx.fillStyle='rgba(200,160,255,.95)';ctx.beginPath();ctx.arc(p[0],p[1],5,0,7);ctx.fill();ctx.fillStyle='#22123a';ctx.font='700 7px system-ui,sans-serif';ctx.textAlign='center';ctx.fillText(k+1,p[0],p[1]+2.5);ctx.setLineDash([4,4]);prev=p});ctx.setLineDash([]);ctx.textAlign='left'}}

/* ---- tap a resource to see what it is and how much is left ---- */
let resPick=-1;
const RES_INFO=[null,['Trees','wood','Villagers chop it and carry it to a storehouse or town centre.'],['Gold ore','gold','Villagers mine it. Gold pays for soldiers, research and the later ages.'],['Stone','stone','Villagers quarry it. Stone builds walls, towers and castles.'],['Berry bushes','food','Villagers pick them. A quick early source of food.'],['Fish','food','Fishing boats net them and bring the catch to a dock.'],['Iron ore','iron','A mine built on it supplies iron for armour, guns and ships.'],['Wild horses','horses','A pasture built here supplies horses for cavalry.']];
function resAtTap(w){const x=Math.floor(w.x),y=Math.floor(w.y);for(const [dx,dy] of [[0,0],[1,1],[1,0],[0,1]]){const xx=x+dx,yy=y+dy;if(xx<0||yy<0||xx>=W||yy>=H)continue;const i=yy*W+xx;if(resT[i]&&RES_INFO[resT[i]]&&(explored[i]||S.spectate)&&(dx+dy===0||resT[i]===1))return i}return -1}
/* a small banner just above the bottom edge: the one resource that was tapped, nothing else */
let resChipEl=null;
function resChipHide(){if(resChipEl)resChipEl.hidden=true}
function resCard(){if(resPick<0){resChipHide();return false}const i=resPick,t=resT[i],R=RES_INFO[t];if(!t||!R){resPick=-1;resChipHide();return false}const left=Math.ceil(resA[i]).toLocaleString('en-US');
 if(!resChipEl){resChipEl=document.createElement('div');resChipEl.id='resChip';resChipEl.style.cssText='position:fixed;left:50%;bottom:calc(10px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:30;display:flex;align-items:center;gap:8px;padding:5px 12px 5px 6px;border-radius:10px;background:linear-gradient(#f3e6c6,#e2cfa4);border:1.5px solid #6b4a25;box-shadow:0 2px 8px #0008;color:#3a2410;font:700 14px/1.1 system-ui,sans-serif;pointer-events:none;white-space:nowrap';document.body.appendChild(resChipEl)}
 const sig='res'+i+'.'+left;panel.hidden=true;resChipEl.hidden=false;if(sig===lastSig)return true;lastSig=sig;
 resChipEl.innerHTML=`<img src="${ICON[R[1]==='horses'?'horse':R[1]]||ICON.box}" alt="" style="width:26px;height:26px;border-radius:6px;background:#3a2a18;padding:2px"><span>${R[0]} · ${left} ${R[1]} left</span>`;return true}
/* ---- save file backup ---- */
function backupSave(){const out={};try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k.indexOf('boc')===0)out[k]=localStorage.getItem(k)}}catch(e){toast('Could not read the saved games.','bad');return}
 const blob=new Blob([JSON.stringify({app:'battle-of-the-crowns',v:1,when:Date.now(),data:out})],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(blob);const d=new Date();a.download='battle-of-the-crowns-backup-'+d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')+'.json';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500);toast('Backup file saved to your downloads ('+Object.keys(out).length+' items).','good')}
function backupApply(txt){let d;try{d=JSON.parse(txt)}catch(e){return 'That file is not a Battle of the Crowns backup.'}if(!d||d.app!=='battle-of-the-crowns'||!d.data||typeof d.data!=='object')return 'That file is not a Battle of the Crowns backup.';const ks=Object.keys(d.data).filter(k=>k.indexOf('boc')===0&&typeof d.data[k]==='string');if(!ks.length)return 'That backup is empty.';
 try{for(const k of ks)localStorage.setItem(k,d.data[k])}catch(e){return 'Not enough space on this device to restore everything.'}return ''}
function backupLoad(){const inp=document.createElement('input');inp.type='file';inp.accept='.json,application/json';inp.onchange=()=>{const f=inp.files&&inp.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{if(typeof confirm==='function'&&!confirm('Restore this backup? It replaces the saved games, campaign progress and settings on this device.'))return;const err=backupApply(String(r.result));if(err){toast(err,'bad');return}toast('Backup restored. Reloading…','good');setTimeout(()=>location.reload(),900)};r.readAsText(f)};inp.click()}
function backupRow(){return '<h3>Backup</h3><div class="row"><button class="big alt" id="bkSave">Save backup file</button><button class="big alt" id="bkLoad">Restore from file</button></div><p class="sub">Saved games, campaign stars, medals and settings live only in this browser. A backup file keeps them safe and lets you move them to another phone or computer.</p>'}
function backupWire(){const a=$('#bkSave'),b=$('#bkLoad');if(a)a.onclick=backupSave;if(b)b.onclick=backupLoad}
