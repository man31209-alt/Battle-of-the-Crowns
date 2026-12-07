/* ---------- v121: mortar, early-warning plane, elephants, chariots, horse archers, bridge-layer, pirates, caves, forecast,
   betrayal and vassals, auto-scout, interceptor, cruise missile, napalm, supply drop, shelter, depots, beacons, sea fort,
   moat and drawbridge, fire arrows and Greek fire, capture the flag, nomad start, ally pings and gifts, town names.
   State lives in S.v121 (saved with the game). Unit extras live in u.x21, building extras in b.x21. ---------- */
Object.assign(U,{
 mortar:{n:'Mortar Team',hp:110,atk:30,at:'p',rng:10,arm:[1,4],spd:1,los:10,cost:{food:70,gold:110},tm:24,ph:7,tag:'inf',rate:3.6,bon:{bld:25,inf:4,arc:4},splash:1.3,gun:2,lob:1,look:'musketeer',d:'Lobs shells over walls and into trenches and bunkers, where they do extra damage. Slow, and helpless up close.'},
 awacs:{n:'Early-Warning Plane',hp:320,atk:0,at:'p',rng:0,arm:[2,8],spd:3.4,los:20,cost:{wood:240,gold:520},tm:38,ph:9,tag:'shp',rate:1,nav:1,air:1,circ:1,look:'galley',d:'Unarmed. Send it somewhere and it circles there. Its radar shows enemy aircraft from far off, warns you the moment a missile is launched and helps your interceptors hit.'},
 elephant:{n:'War Elephant',hp:330,atk:17,at:'m',rng:0,arm:[4,5],spd:1.1,los:6,cost:{food:220,gold:140},tm:36,ph:2,tag:'cav',rate:2.3,bon:{inf:6,bld:12},tramp:1,civs:{persians:1,saracens:1,malians:1},look:'knight',d:'Tramples every foot soldier around the one it hits. Fire and bad wounds make it panic, and a panicking elephant runs through its own side.'},
 chariot:{n:'War Chariot',hp:75,atk:5,at:'p',rng:4,arm:[0,2],spd:2.1,los:8,cost:{food:70,wood:50},tm:18,ph:0,tag:'cav',rate:1.9,skirm:1,civs:{byzantines:1,saracens:1,ottomans:1,persians:1,malians:1},look:'scout',d:'A fast early archer on wheels. Keeps shooting while it moves.'},
 horsearcher:{n:'Horse Archer',hp:85,atk:7,at:'p',rng:5,arm:[1,2],spd:2.2,los:9,cost:{food:80,gold:60},tm:20,ph:2,tag:'cav',rate:1.7,skirm:1,civs:{japanese:1,chinese:1,koreans:1,rus:1,ottomans:1},look:'scout',d:'Shoots from the saddle without stopping. Ride past the enemy and it fires as it goes.'},
 bridgelayer:{n:'Bridge-Layer',hp:520,atk:0,at:'m',rng:0,arm:[8,25],spd:1.3,los:6,cost:{wood:260,gold:220},tm:32,ph:7,tag:'sie',rate:1,blay:1,look:'ram',d:'Carries a folding bridge. Use Lay bridge and tap a river: it drives to the bank and drops a crossing up to five tiles long.'},
 assassin:{n:'Assassin',hp:70,atk:14,at:'m',rng:0,arm:[1,2],spd:1.6,los:11,cost:{gold:200},tm:30,ph:1,tag:'inf',rate:1.4,sneak:1,look:'spy',d:'Enemies do not notice the assassin unless they come within two tiles. Towers never do.'}});
Object.assign(B,{
 abm:{n:'Missile Interceptor',w:2,h:2,hp:1600,cost:{stone:300,gold:450},tm:55,ph:9,los:10,abm:16,d:'Shoots down most strategic and cruise missiles aimed within 16 tiles of it. One shot every 30 seconds.'},
 shelter:{n:'Air-Raid Shelter',w:2,h:2,hp:2400,cost:{stone:200,wood:80},tm:35,ph:7,los:4,gar:14,shel:1,d:'When enemy bombers or a missile come near, villagers close by run inside on their own and come back out when the sky is clear.'},
 fueldepot:{n:'Fuel Depot',w:2,h:2,hp:900,cost:{wood:150,gold:120},tm:35,ph:7,los:5,depot:'fuel',d:'Stores 400 more oil. Keep it away from your town: it burns everything around it when it is destroyed.'},
 ammodump:{n:'Ammunition Dump',w:2,h:2,hp:800,cost:{wood:150,gold:150},tm:35,ph:7,los:5,depot:'ammo',d:'Your units within 7 tiles do 15% more damage. It goes up in one enormous blast when it is destroyed.'},
 beacon:{n:'Beacon Tower',w:1,h:1,hp:500,cost:{wood:40,stone:40},tm:20,ph:0,los:9,beacon:1,d:'Lights its fire when enemy soldiers come near. Other beacons within 22 tiles light in turn, and you are told where the enemy was seen.'},
 seafort:{n:'Sea Fort',w:2,h:2,hp:2600,cost:{stone:450,gold:250},tm:70,ph:5,los:13,arr:{n:2,r:11,a:40,kind:'ball',cd:4,fix:1,bon:{shp:60}},water:1,deepok:1,any:1,nocap:1,d:'A gun fort built on open water to guard a strait. It builds itself from a barge.'},
 moat:{n:'Moat',w:1,h:1,hp:400,cost:{wood:8},tm:6,ph:1,los:0,flat:1,any:1,nocap:1,moat:1,drag:1,d:'A ditch full of water: click and drag to dig a whole line. Nobody on foot, on horseback or on wheels can cross it: not the enemy and not you. Put a drawbridge in it for your own side. Attackers have to fill it in first.'},
 drawbridge:{n:'Drawbridge',w:1,h:1,hp:900,cost:{wood:60},tm:10,ph:1,los:1,flat:1,any:1,nocap:1,moat:1,dbr:1,d:'Put it in line with your moat. Left alone it is down for you and your allies and lifts when an enemy comes near. Tap it to keep it raised (nobody crosses) or lowered (anybody crosses).'}});
Object.assign(TECH,{
 firearrow:{n:'Fire Arrows',ph:1,cost:{food:150,gold:100},tm:40,ic:'arrow',d:'Archers and arrow towers set ships and wooden buildings alight: they go on burning for a few seconds after each hit.',fx:m=>{m.fireArr=1}},
 greekfire:{n:'Greek Fire',ph:2,cost:{food:200,gold:250},tm:50,ic:'arrow',d:'Your war galleys spray liquid fire. Enemy ships they hit burn fiercely.',fx:m=>{m.greek=1}}});
B.range.tech.push('firearrow');B.dock.tech.push('greekfire');TECH_OUT.firearrow=6;TECH_OUT.greekfire=6;
B.stable.train.push('chariot','horsearcher','elephant');B.airfield.train.push('awacs');B.factory.train.push('bridgelayer');
for(const [ph,l] of ERA_TRAIN.barracks)if(ph>=7)l.push('mortar');
for(const c of ERA_CONV)if(c[0]===6&&c[1].indexOf('scout')>=0)c[1].push('chariot','horsearcher','elephant');
BUILD_TABS.def.splice(BUILD_TABS.def.indexOf('outpost')+1,0,'beacon','moat','drawbridge');BUILD_TABS.def.push('seafort','abm','shelter');BUILD_TABS.eco.splice(BUILD_TABS.eco.indexOf('oilrig')+1,0,'fueldepot','ammodump');
U.drone.circ=1;
Object.assign(AB120,{
 explore:{n:'Explore',ic:'patrol',cd:1,d:'Rides off on its own to uncover the map. Give it any order to stop.'},
 laybridge:{n:'Lay bridge',ic:'unload',cd:60,aim:1,d:'Tap the water you want to cross. The bridge-layer drives to the bank and lays up to five tiles of bridge.'},
 cruise:{n:'Cruise missile',ic:'amove',cd:80,rng:34,aim:1,cost:{gold:200},d:'Tap an enemy building you have seen within 34 tiles. A small missile, good for one building. 200 gold.'},
 napalm:{n:'Napalm run',ic:'st_agg',cd:70,aim:1,d:'Tap the ground. The bomber flies over and lays a strip of fire that burns for 18 seconds. It burns your own soldiers too.'},
 leaflet:{n:'Leaflet drop',ic:'hero',cd:90,aim:1,cost:{gold:150},d:'Tap enemy soldiers. The plane showers them with leaflets, and up to three foot soldiers there change sides: the most badly hurt first. Heroes and anyone near a hero or banner stay loyal, and machines cannot read. 150 gold.'},
 supply:{n:'Supply drop',ic:'unload',cd:60,aim:1,cost:{food:100,gold:60},d:'Tap a spot. The plane parachutes a crate there: your units within 4 tiles heal for 45 seconds. 100 food, 60 gold.'},
 give:{n:'Give to ally',ic:'hero',cd:1,d:'Hands the selected units to your ally.'}});
const SCOUTS={scout:1,lightcav:1,motorbike:1,armcar:1,drone:1,chariot:1,horsearcher:1};
const CRUISERS={submarine:1,destroyer:1};
const STONEB={wall:1,gate:1,gatev:1,tower:1,castle:1,btower:1,bunker:1,keep:1,seafort:1,coastgun:1,abm:1,shelter:1};

function V1(){const v=S.v121||(S.v121={});for(const k of ['caves','crates','fire','burn','flags'])if(!v[k])v[k]=[];if(!v.pir)v.pir={next:0,leave:0};if(!v.ctf)v.ctf={};return v}
const X21=e=>e.x21||(e.x21={});
const groundU=u=>!u.gar&&!u.dead&&!u.nav&&!(u.air&&!u.gnd);
const aiAllies=()=>P.filter(p=>p.i&&p.ai&&p.alive!==false&&myTeam(p.i));

/* extra abilities: called from abils120 */
function abils121(u,out){const d=ud(u),t=u.type;
 if(u.o===0&&(SCOUTS[t]||(isMil(u)&&!d.rail&&!u.air)))out.push('explore');/* v124: every soldier and warship can be sent exploring */
 if(d.blay)out.push('laybridge');
 if(CRUISERS[t]&&P[u.o].phase>=9)out.push('cruise');
 if(t==='bomber')out.push('napalm');
 if(t==='transport'){out.push('supply');out.push('leaflet')}
 if(u.o===0&&!d.hero&&u.type!=='king'&&P[0].king!==u.id&&aiAllies().length&&(!S.mission||S.mission.train))out.push('give')}
function payAb(u,A){if(!A.cost)return true;const p=P[u.o];if(!afford(p,A.cost)){if(u.o===0)toast('Need '+need(p,A.cost),'bad');return false}pay(p,A.cost);return true}
/* called from cast120 for the abilities above. Returns true if it happened. */
function cast121(u,k,x,y){const A=AB120[k],me=u.o===0,v=V1();
 if(k==='explore'){const q=X21(u);q.auto=q.auto?0:1;q.bad=null;if(q.auto&&u.task&&!u.task.x21a){u.task=null;u.path=null}if(me)toast(q.auto?'Exploring. Give it any order to stop.':'Exploring stopped.');return true}
 if(k==='give'){const al=aiAllies();if(!al.length)return false;const tc=a=>blds.find(b=>b.o===a.i&&b.type==='tc');al.sort((a,b)=>{const ta=tc(a),tb=tc(b);return (ta?Math.hypot(ta.x-u.x,ta.y-u.y):1e9)-(tb?Math.hypot(tb.x-u.x,tb.y-u.y):1e9)});const to=al[0];if(u.gar||(u.cargo&&u.cargo.length))return false;if(U[u.type].boss&&bossHas(to)){if(me)toast('The '+to.civN+' already have a great war machine.','bad');return false}giveUnit(u,to.i);return true}
 if(peaceO(u.o)&&(k==='cruise'||k==='napalm'||k==='leaflet')){if(me)toast('Ceasefire! No fighting until it ends.','bad');return false}
 if(k==='laybridge'){const i=(y|0)*W+(x|0);if(ter[i]!==1&&ter[i]!==2){if(me)toast('Tap the water you want to bridge.','bad');return false}X21(u).bl={x:(x|0)+.5,y:(y|0)+.5,t:S.t+40};u.task={k:'move',x,y,x21b:1};u.path=null;return true}
 if(k==='cruise'){const d=Math.hypot(x-u.x,y-u.y);if(d>A.rng){if(me)toast('Too far: a cruise missile reaches '+A.rng+' tiles.','bad');return false}if(me&&!explored[(y|0)*W+(x|0)]){toast('Pick a spot you have seen.','bad');return false}
  if(jammed(x,y,u.o)){if(me)toast('Jammed! An enemy radio jammer is covering that ground.','bad',{x,y});return false}if(!payAb(u,A))return false;
  (S.msl=S.msl||[]).push({o:u.o,x0:u.x,y0:u.y,x,y,t0:S.t,dur:3+d*.09,small:1});sfx('rocket',u.x,u.y);fx.push({k:'smoke',x:u.x,y:u.y,t:0,life:1.6,s:1.2});if(u.type==='submarine')u.exposed=S.t+6;setCd(u,k);return true}
 if(k==='napalm'||k==='supply'||k==='leaflet'){if(u.gnd||(u.alt!=null&&u.alt<1)){if(me)toast('The plane has to be in the air first. Send it somewhere, then use this.','bad');return false}if(!payAb(u,A))return false;
  X21(u).run={k,x,y,ang:Math.atan2(y-u.y,x-u.x),t0:S.t};u.task={k:'move',x,y,x21r:1};u.path=null;setCd(u,k);return true}
 return false}
function giveUnit(u,to){const from=u.o;u.o=to;u.hp=Math.min(u.hp,uMaxHp(u));u._sp=null;u.task=null;u.path=null;u.oq=null;if(u.x21)u.x21.auto=0;const k=sel.indexOf(u.id);if(k>=0)sel.splice(k,1);calcPop(P[from]);calcPop(P[to]);if(P[to].ai){chatAdd(P[to],2);if(P[to].ai.waves&&isMil(u))P[to].ai.waves.add(u.id)}fx.push({k:'ring',x:u.x,y:u.y,t:0,life:.8,c:PCOL[to]});panelDirty=true;lastSig='';
 if(from===0&&S.t-(giveUnit.t||-9)>2){giveUnit.t=S.t;toast('Handed over to the '+P[to].civN+'.','good')}}

/* ---- damage hook (called from v120Hit with the attacker a, which may be null) ---- */
let tramp21=0;
function ignite(e,o,secs,dps){const L=V1().burn;const q=L.find(z=>z.id===e.id);if(q){q.until=Math.max(q.until,S.t+secs);q.dps=Math.max(q.dps,dps)}else if(L.length<160)L.push({id:e.id,until:S.t+secs,o,dps})}
function panic21(u,from){const q=X21(u);if(q.pan>S.t)return;q.pan=S.t+6;let dx=u.x-(from?from.x:u.x+1),dy=u.y-(from?from.y:u.y);const l=Math.hypot(dx,dy)||1;u.task={k:'move',x:clamp(u.x+dx/l*7,1,W-2),y:clamp(u.y+dy/l*7,1,H-2),x21p:1};u.path=null;if(u.o===0&&S.t-(panic21.t||-99)>12){panic21.t=S.t;toast('An elephant panics and runs!','bad',{x:u.x,y:u.y})}}
function v121Hit(t,d,ao,a){const v=S.v121;
 if(t.k==='u'&&U[t.type].sneak&&S.mission&&S.mission.soft!=null)d*=S.mission.soft;
 if(t.k==='u'&&moatM&&moatM.length===N){const mo=moatM[(t.y|0)*W+(t.x|0)];if(mo&&groundU(t)&&isEnemy(mo-1,t.o))d*=1.5}
 if(!a)return d;
 if(a.k==='u'){const D=U[a.type];
  if(D.lob&&t.k==='b'&&(t.type==='trench'||t.type==='bunker'||t.type==='btower'||(t.gar&&t.gar.length)))d*=1.6;
  if(a.x21&&a.x21.amm>S.t)d*=1.15;
  if(D.tramp&&t.k==='u'&&!tramp21){tramp21=1;try{for(const e of units.slice()){if(e===t||e.dead||!groundU(e)||!isEnemy(a.o,e.o))continue;const tg=ud(e).tag;if(tg!=='inf'&&tg!=='arc'&&tg!=='vil')continue;if(Math.abs(e.x-t.x)<1.4&&Math.abs(e.y-t.y)<1.4)hit(e,Math.max(2,d*.5),ao,0)}}finally{tramp21=0}}
  if(t.k==='u'&&t.type==='elephant'&&(D.flame||t.hp-d<uMaxHp(t)*.25&&!X21(t).pan0)){if(!D.flame)X21(t).pan0=1;panic21(t,a)}
  const m=P[a.o]&&P[a.o].m;
  if(m&&m.fireArr&&D.tag==='arc'&&!D.gun)fireHit(t,ao);
  if(m&&m.greek&&D.nav&&!D.air&&!D.gun&&t.k==='u'&&t.nav&&!t.air){ignite(t,ao,8,9);d*=1.25}}
 else if(a.k==='b'){const m=P[a.o]&&P[a.o].m;if(m&&m.fireArr&&P[a.o].phase<5&&B[a.type].arr&&!B[a.type].arr.kind)fireHit(t,ao)}
 return d}
function fireHit(t,ao){if(t.k==='b'){if(STONEB[t.type]||B[t.type].flat||B[t.type].wall||P[t.o]&&P[t.o].phase>=6)return;ignite(t,ao,6,Math.max(3,bMaxHp(t)*.004))}else if(t.k==='u'&&t.nav&&!t.air&&U[t.type].ph<6)ignite(t,ao,6,4)}
function burnTick(){const v=V1(),L=v.burn;for(let i=L.length-1;i>=0;i--){const q=L[i],e=ents.get(q.id);if(!e||e.dead||q.until<=S.t||(e.k==='u'&&e.gar)){L.splice(i,1);continue}const x=e.k==='b'?bcx(e):e.x,y=e.k==='b'?bcy(e):e.y;hit(e,q.dps,q.o,0);if(Math.random()<.7)fx.push({k:'smoke',x:x+(Math.random()-.5),y:y+(Math.random()-.5),t:0,life:1.1,s:.8})}
 /* napalm */
 for(let i=v.fire.length-1;i>=0;i--){const z=v.fire[i];if(z.until<=S.t){v.fire.splice(i,1);continue}
  for(const u of units.slice()){if(!groundU(u))continue;if(Math.abs(u.x-z.x)>z.r||Math.abs(u.y-z.y)>z.r)continue;if(Math.hypot(u.x-z.x,u.y-z.y)>z.r)continue;hit(u,14,z.o,0);if(u.type==='elephant'&&!u.dead)panic21(u,z)}
  for(const b of blds){if(b.dead||B[b.type].flat||STONEB[b.type])continue;if(rectDist(z.x,z.y,b.x,b.y,b.w,b.h)<z.r*.8)ignite(b,z.o,4,Math.max(4,bMaxHp(b)*.004))}
  if(Math.random()<.5)fx.push({k:'smoke',x:z.x+(Math.random()-.5)*2,y:z.y+(Math.random()-.5)*2,t:0,life:1.6,s:1.3})}
 /* panicking elephants hurt their own side */
 for(const u of units){if(u.type!=='elephant'||!u.x21||!(u.x21.pan>S.t)||u.dead)continue;for(const e of units.slice()){if(e===u||e.o!==u.o||!groundU(e))continue;if(Math.abs(e.x-u.x)<1.2&&Math.abs(e.y-u.y)<1.2)hit(e,8,-1,0)}}}

/* ---- moat and drawbridge: a speed map. moatM[i] = owner+1 of the ditch, dbM[i] = 1 where a drawbridge is ---- */
let moatM=null,dbM=null,moatN=0;
function moatSync(){if(!moatM||moatM.length!==N){moatM=new Uint8Array(N);dbM=new Uint8Array(N)}else if(moatN){moatM.fill(0);dbM.fill(0)}moatN=0;for(const b of blds){const d=B[b.type];if(!d.moat||b.built<1||b.dead)continue;const i=b.y*W+b.x;moatM[i]=b.o+1;if(d.dbr)dbM[i]=b.dbm===2?2:1;moatN++;if(occ[i]===b.id)block[i]=d.dbr?3:2}}
/* v128: the owner chooses: 0 automatic, 1 held up, 2 held down */
function dbrSet(b,m){b.dbm=m||undefined;b.locked=m===1||undefined;if(dbM)dbM[b.y*W+b.x]=m===2?2:1;for(const u of units)if(!u.air&&!u.nav&&u.path){u.path=null;/* not the unit's fault: do not use up its tries */if(u.task&&u.task.n)u.task.n=0}}
/* v124: an enemy moat or drawbridge in the way of a blocked attacker: it fills the ditch in (or breaks the bridge) to get across */
function moatNear(u,r){let best=null,bd=r;for(const b of blds){if(!B[b.type].moat||b.dead||b.built<1||!isEnemy(u.o,b.o))continue;const d=rectDist(u.x,u.y,b.x,b.y,1,1)-(B[b.type].dbr?.6:0);if(d<bd){bd=d;best=b}}return best}
function moatMul(u){if(!moatN||u.nav||u.air)return 1;const i=(u.y|0)*W+(u.x|0),m=moatM[i];if(!m)return 1;const fr=!isEnemy(m-1,u.o);if(dbM[i])return fr||dbM[i]===2?1:.3;return fr?.5:.3}
function moatFill(){if(!moatN)return;for(const u of units){if(!ud(u).doze||u.gar||u.dead)continue;for(const b of blds.slice()){if(!B[b.type].moat||b.dead||!isEnemy(u.o,b.o))continue;if(Math.abs(b.x+.5-u.x)<1.4&&Math.abs(b.y+.5-u.y)<1.4){kill(b,u.o);fx.push({k:'dust',x:b.x+.5,y:b.y+.5,t:0,life:.8,s:1})}}}}

/* ---- units that shoot on the move ---- */
function skirmTick(){for(const u of units){const D=ud(u);if(!D.skirm||u.gar||u.dead||!u.mv||peaceO(u.o))continue;if((u.skT||0)>S.t)continue;const t=u.task;if(!t||(t.k!=='move'&&t.k!=='amove'&&t.k!=='patrol'))continue;const e=nearestEnemy(u,uRng(u),false);if(!e)continue;shoot(u.x,u.y-.35,e,dmgTo(uAtk(u),D.at,D.bon,e),u.o,u.id);u.skT=S.t+D.rate*1.25;u.face=e.x<u.x?-1:1}}

/* ---- auto-scout ---- */
function scoutTick(){for(const u of units){const q=u.x21;if(!q||!q.auto||u.o!==0||u.dead)continue;if(u.gar||u.gnd&&u.fl){continue}if(u.task){if(u.task.auto&&!u.task.x21a){/* v124: an explorer that stops to fight goes on exploring afterwards */continue}if(!u.task.x21a&&!u.task.orb){q.auto=0;panelDirty=true;lastSig=''}else if(u.task.x21a&&explored[(u.task.y|0)*W+(u.task.x|0)]&&Math.hypot(u.task.x-u.x,u.task.y-u.y)<(ud(u).los-2)){u.task=null;u.path=null}else continue}
  if(u.air&&u.orb)u.orb=null;const nv=mvNav(u),wat=nv===1,amph=nv===4,lc=nv===3||wat||amph?null:landComp(),me=lc?lc[(u.y|0)*W+(u.x|0)]:0;let best=null,bs=1e9;const bad=q.bad||(q.bad=[]);
  for(let k=0;k<70;k++){const r=k<30?6+Math.random()*14:Math.random()*Math.max(W,H),a=Math.random()*6.283;let x=k<30?u.x+Math.cos(a)*r:2+Math.random()*(W-4),y=k<30?u.y+Math.sin(a)*r:2+Math.random()*(H-4);x=clamp(x|0,2,W-3);y=clamp(y|0,2,H-3);const i=y*W+x;if(explored[i])continue;if(wat?(ter[i]!==1||block[i]):amph?(ter[i]===4||block[i]):nv!==3&&(ter[i]===1||ter[i]===4||block[i]||lc[i]!==me))continue;if(bad.some(z=>Math.abs(z[0]-x)<3&&Math.abs(z[1]-y)<3))continue;const s=Math.hypot(x-u.x,y-u.y);if(s<bs){bs=s;best=[x,y]}}
  if(!best){q.miss=(q.miss||0)+1;if(q.miss>4){q.auto=0;q.miss=0;toast('Nothing more to find that this '+(SCOUTS[u.type]?'scout':ud(u).n.toLowerCase())+' can reach.','good',{x:u.x,y:u.y});panelDirty=true;lastSig=''}continue}q.miss=0;
  if(q.last&&Math.hypot(q.last[0]-u.x,q.last[1]-u.y)<1.2){bad.push(q.goal||best);if(bad.length>40)bad.shift()}q.last=[u.x,u.y];q.goal=best;u.task={k:'move',x:best[0]+.5,y:best[1]+.5,x21a:1};u.path=null}}

/* ---- early-warning plane, missile interceptor ---- */
function awacsTick(){const v=V();for(const u of units){if(u.type!=='awacs'||u.dead||u.gnd||u.fl)continue;for(const e of units){if(!e.air||e.gnd||e.dead||!isEnemy(u.o,e.o))continue;if(Math.abs(e.x-u.x)<26&&Math.abs(e.y-u.y)<26&&v.eyes.length<60)v.eyes.push({x:e.x,y:e.y,r:3,until:S.t+1.2,o:u.o,q:1})}
  for(const m of S.msl||[]){if(!isEnemy(u.o,m.o)||(m.aw&&m.aw[u.o]))continue;(m.aw||(m.aw={}))[u.o]=1;if(myTeam(u.o)){toast('Early warning: enemy missile inbound '+where(m.x,m.y)+'!','bad',{x:m.x,y:m.y});pings.push({x:m.x,y:m.y,t:S.t});sfx('siren')}}}}
function abmTick(){const L=S.msl;if(!L||!L.length)return;for(let i=L.length-1;i>=0;i--){const m=L[i];if(m.abm)continue;const k=(S.t-m.t0)/m.dur;if(k<.45)continue;m.abm=1;
  for(const b of blds){const R=B[b.type].abm;if(!R||b.built<1||b.dead||!isEnemy(m.o,b.o)||(b.icd||0)>S.t)continue;if(Math.hypot(bcx(b)-m.x,bcy(b)-m.y)>R)continue;b.icd=S.t+30;const px=m.x0+(m.x-m.x0)*k,py=m.y0+(m.y-m.y0)*k;fx.push({k:'smoke',x:bcx(b),y:bcy(b),t:0,life:1.2,s:1});sfx('rocket',bcx(b),bcy(b));
   if(Math.random()<.7+(m.aw&&m.aw[b.o]?.18:0)){fx.push({k:'boom',x:px,y:py,t:0,life:.9,s:1.5,air:1});sfx('boom',px,py);if(myTeam(b.o))toast('Our interceptor shot the missile down!','good',{x:m.x,y:m.y});else if(m.o===0)toast('The enemy intercepted our missile.','bad');const ai=P[b.o].ai;if(ai)ai.abmHits=(ai.abmHits||0)+1;L.splice(i,1)}else if(myTeam(b.o))toast('Our interceptor missed!','bad',{x:m.x,y:m.y});break}}}

/* ---- bomber and transport runs: napalm, supply crate ---- */
function runTick(){const v=V1();for(const u of units){const q=u.x21;if(!q)continue;
  if(q.run){const r=q.run;const near=Math.hypot(r.x-u.x,r.y-u.y)<2.4;/* v127: a run ordered right over the target still happens */if(u.dead||!(u.task?u.task.x21r:near&&S.t-(r.t0||-9)<1)){q.run=null;continue}/* a new order or Stop cancels the run; only arriving at once counts as getting there */if(near){q.run=null;u.task=null;u.path=null;
    if(r.k==='napalm'){for(let j=-2;j<=2;j++){const x=clamp(r.x+Math.cos(r.ang)*j*1.7,1,W-2),y=clamp(r.y+Math.sin(r.ang)*j*1.7,1,H-2);v.fire.push({x,y,r:1.6,until:S.t+18,o:u.o});fx.push({k:'boom',x,y,t:0,life:.9+Math.random()*.3,s:1.4})}sfx('boom',r.x,r.y);u.wx=S.t+4;/* the strike gives a stealth bomber away */const ai=P[u.o].ai;if(ai)ai.naps=(ai.naps||0)+1}
    else if(r.k==='leaflet')leafletHit(r,u);
    else{v.crates.push({x:r.x,y:r.y,o:u.o,until:S.t+45,t0:S.t});fx.push({k:'ring',x:r.x,y:r.y,t:0,life:1,c:'#7ae87a'});if(u.o===0)toast('Supplies are down.','good',{x:r.x,y:r.y})}}}
  if(q.bl){const b=q.bl;if(u.dead||S.t>b.t||!u.task&&Math.hypot(b.x-u.x,b.y-u.y)>4.5){q.bl=null;if(u.o===0&&!u.dead)toast('The bridge-layer could not reach the bank.','bad',{x:u.x,y:u.y});continue}
   if(u.task&&!u.task.x21b){q.bl=null;continue}if(Math.hypot(b.x-u.x,b.y-u.y)<3.2||!u.task){q.bl=null;u.task=null;u.path=null;const n=layBridge(u,b.x,b.y);if(u.o===0)toast(n?'Bridge laid: '+n+' tiles.':'Too wide here: the bridge reaches five tiles.',n?'good':'bad',{x:b.x,y:b.y});if(!n&&u.c120)u.c120.laybridge=S.t+3}}}
 for(let i=v.crates.length-1;i>=0;i--)if(v.crates[i].until<=S.t)v.crates.splice(i,1)}
function crateTick(){const v=V1();for(const c of v.crates){if(S.t-c.t0<3)continue;for(const u of units){if(u.dead||u.gar||u.air&&!u.gnd||isEnemy(c.o,u.o))continue;if(Math.abs(u.x-c.x)>4||Math.abs(u.y-c.y)>4)continue;const mx=uMaxHp(u);if(u.hp<mx){u.hp=Math.min(mx,u.hp+mx*.03);if(S.tick%60===10)fx.push({k:'ring',x:u.x,y:u.y,t:0,life:.5,c:'#7ae87a'})}if(u.hungry)u.hungry=0}}}
/* lay road pieces from the bank nearest the vehicle, through the tapped water tile, to the far bank */
function layBridge(u,x,y){const tx=x|0,ty=y|0;let best=null;for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){/* walk back from the tapped tile to our bank, forward to the far bank */let bx=tx,by=ty,nb=0;while(nb<6){const i=by*W+bx;if(bx<1||by<1||bx>=W-1||by>=H-1)break;if(ter[i]!==1&&ter[i]!==2)break;bx-=dx;by-=dy;nb++}if(nb>=6)continue;if(ter[by*W+bx]===4)continue;let fx2=tx+dx,fy=ty+dy,nf=0;while(nf<6){const i=fy*W+fx2;if(fx2<1||fy<1||fx2>=W-1||fy>=H-1){nf=9;break}if(ter[i]!==1&&ter[i]!==2)break;fx2+=dx;fy+=dy;nf++}const len=nb+nf;if(len>5||ter[fy*W+fx2]===4)continue;const d=Math.hypot(bx-u.x,by-u.y);if(d>6)continue;if(!best||d<best.d)best={d,sx:bx+dx,sy:by+dy,dx,dy,len}}
 if(!best)return 0;let n=0;for(let k=0;k<best.len;k++){const px=best.sx+best.dx*k,py=best.sy+best.dy*k,i=py*W+px;if(occ[i]){const e=ents.get(occ[i]);if(e&&B[e.type].road){n++;continue}return n}if(ter[i]===2&&!block[i]&&!(S.flood>S.t)){/* a ford is already a crossing, but pave it so floods do not close it */}const b=mkBld('road',u.o,px,py,true);b.hp=bMaxHp(b);b.br=1;n++;fx.push({k:'dust',x:px+.5,y:py+.5,t:0,life:.7,s:.8})}
 if(typeof bridgeSync==='function')bridgeSync();if(typeof waterChanged==='function')waterChanged();sfx('thud',x,y);return n}

/* ---- air-raid shelter ---- */
function shelterTick(){for(const p of P){if(p.alive===false)continue;const sh=blds.filter(b=>b.o===p.i&&B[b.type].shel&&b.built>=1&&!b.dead);if(!sh.length)continue;let raid=false,at=null;
  for(const b of sh){for(const e of units){if(!e.air||e.gnd||e.dead||!isEnemy(p.i,e.o)||!ud(e).atk)continue;if(Math.abs(e.x-bcx(b))<13&&Math.abs(e.y-bcy(b))<13){raid=true;at=b;break}}if(!raid)for(const m of S.msl||[])if(isEnemy(p.i,m.o)&&Math.hypot(m.x-bcx(b),m.y-bcy(b))<9){raid=true;at=b;break}if(raid)break}
  if(raid){if(!(p.x21raid>S.t)&&p.i===0){toast('Air raid! Villagers are running for the shelter.','bad',{x:bcx(at),y:bcy(at)});sfx('siren')}p.x21raid=S.t+8;
   for(const u of units){if(u.o!==p.i||ud(u).tag!=='vil'||u.gar||u.dead||u.task&&u.task.k==='gar')continue;let best=null,bd=13;for(const b of sh){if(b.gar.length+units.filter(z=>z.task&&z.task.k==='gar'&&z.task.id===b.id).length>=B[b.type].gar)continue;const d=rectDist(u.x,u.y,b.x,b.y,b.w,b.h);if(d<bd){bd=d;best=b}}
    if(best){const prev=u.task&&u.task.k!=='gar'?u.task:null;if(prev)prev.ph=null;X21(u).back=prev;u.x21.sh=best.id;u.task={k:'gar',id:best.id,prev};u.path=null}}}
  else if(p.x21raid&&p.x21raid<=S.t){p.x21raid=0;for(const b of sh){const keep=[];for(const id of b.gar){const u=ents.get(id);if(!u)continue;if(u.x21&&u.x21.sh===b.id){u.gar=0;const q=freeAround(b);u.x=q.x;u.y=q.y;u.path=null;u.task=u.x21.back||null;u.x21.sh=0;u.x21.back=null}else keep.push(id)}b.gar=keep}
   for(const u of units)if(u.o===p.i&&u.x21&&u.x21.sh&&!u.gar){if(u.task&&u.task.k==='gar'){u.task=u.x21.back||null;u.path=null}u.x21.sh=0;u.x21.back=null}if(p.i===0)toast('All clear.','good')}}}

/* ---- depots ---- */
function depotTick(){const am=blds.filter(b=>B[b.type].depot==='ammo'&&b.built>=1&&!b.dead);if(!am.length)return;for(const u of units){if(u.dead||u.gar||!ud(u).atk)continue;for(const b of am){if(isEnemy(b.o,u.o)||P[b.o].team!==P[u.o].team&&b.o!==u.o)continue;if(Math.abs(u.x-bcx(b))<7&&Math.abs(u.y-bcy(b))<7){X21(u).amm=S.t+2;break}}}}
let blastBy=-1;/* v126: who set off the depot explosion now running (its damage is dealt as owner -1) */
function v121Kill(e,by,silent){if(e.k!=='b'||silent||by==null)return;const k=B[e.type].depot;if(!k||e.built<1)return;const x=bcx(e),y=bcy(e),R=k==='ammo'?4.6:3.4,du=k==='ammo'?320:180,db=k==='ammo'?900:420;const pb=blastBy;if(by>=0)blastBy=by;
 try{for(const u of units.slice()){if(!groundU(u))continue;const d=Math.hypot(u.x-x,u.y-y);if(d<R)hit(u,du*(1-d/R*.6),-1,0)}for(const b of blds.slice()){if(b===e||b.dead)continue;const d=rectDist(x,y,b.x,b.y,b.w,b.h);if(d<R)hit(b,db*(1-d/R*.6)*(B[b.type].wall?.4:1),-1,0)}}finally{blastBy=pb}
 for(let j=0;j<6;j++)fx.push({k:'boom',x:x+(j?Math.cos(j*1.1)*1.6:0),y:y+(j?Math.sin(j*1.1)*1.6:0),t:0,life:1+j*.08,s:j?1.4:2.4});fx.push({k:'smoke',x,y,t:0,life:3,s:2.4});sfx('boom',x,y);if(typeof impact==='function')impact(x,y,1.4);
 if(k==='fuel'){const v=V1();for(let j=0;j<4;j++)v.fire.push({x:clamp(x+Math.cos(j*1.57)*1.6,1,W-2),y:clamp(y+Math.sin(j*1.57)*1.6,1,H-2),r:1.6,until:S.t+14,o:-1})}
 if(e.o===0)toast('The '+B[e.type].n.toLowerCase()+' has blown up!','bad',{x,y})}

/* ---- beacons ---- */
function beaconTick(){const L=blds.filter(b=>B[b.type].beacon&&b.built>=1&&!b.dead);if(!L.length)return;const war=!peace();
 for(const b of L){const q=X21(b);if(q.lit>S.t&&q.src)continue;if(!war)continue;let seen=null;for(const e of units){if(e.dead||e.gar||!isEnemy(b.o,e.o)||!isMil(e)||e.air&&!e.gnd)continue;if(Math.abs(e.x-b.x)>8||Math.abs(e.y-b.y)>8)continue;if(typeof camoOn==='function'&&camoOn(e)||e.type==='spy'||ud(e).sneak)continue;seen=e;break}
  if(seen){const was=q.lit>S.t;q.lit=S.t+20;q.src=1;q.hop=S.t+1;if(!was&&myTeam(b.o)&&S.t-(beaconTick.t||-99)>25){beaconTick.t=S.t;toast('The beacons are lit! Enemy sighted '+where(seen.x,seen.y)+'.','bad',{x:seen.x,y:seen.y});pings.push({x:seen.x,y:seen.y,t:S.t});sfx('horn')}}else q.src=0}
 for(const b of L){const q=b.x21;if(!(q.lit>S.t)||q.hop>S.t)continue;for(const c of L){if(c===b||c.o!==b.o&&isEnemy(c.o,b.o))continue;const z=X21(c);if(z.lit>S.t)continue;if(Math.hypot(c.x-b.x,c.y-b.y)<=22){z.lit=q.lit;z.src=0;z.hop=S.t+1}}}}

/* ---- weather forecast ---- */
function wxForecast(){const w=S.wx;if(!w||typeof seasonsOn!=='function'||!seasonsOn())return '';if(w.k!=='clear'){const left=Math.max(0,Math.ceil(w.until-S.t));return (w.k==='storm'?'⛈ Storm':'🌧 Rain')+' · '+left+'s left'}
 if(!w.nk)w.nk=Math.random()<.3?'storm':'rain';const left=w.next-S.t;if(seasonIx()===3||left>75||left<0)return '';
 if(!w.told&&left<60){w.told=1;if(running&&!S.spectate)toast(w.nk==='storm'?'Forecast: a storm in about a minute. Ships and aircraft are slower in it.':'Forecast: rain in about a minute.')}
 return (w.nk==='storm'?'⛈ Storm':'🌧 Rain')+' in '+Math.ceil(left)+'s'}

/* ---- betrayal and vassals ---- */
function leaveTeam(i){const p=P[i];p.team=20+i;S.allies=Math.max(0,(S.allies||0)-1);for(const u of units)if(u.task&&u.task.k==='atk'){const e=ents.get(u.task.id);if(e&&!isEnemy(u.o,e.o))u.task=null}if(p.ai){p.ai.waves=new Set();p.ai.nextWave=Math.min(p.ai.nextWave||0,p.ai.t+40);p.ai.vassal=0}terrDirty=true;if(typeof computeFog==='function')computeFog()}
function realmTick(){if(S.mission||S.tut||S.spectate||S.hot||S.daily||S.conq||S.hb||!running)return;const ma=armyOf(0);
 for(const p of P){const ai=p.ai;if(!ai||!p.i||p.alive===false)continue;const ta=armyOf(p.i);
  if(myTeam(p.i)){/* an ally loses respect for a weak friend, and regains it when you are strong again */
   const foes=rivalsOf0().length;if(ai.vassal&&S.t>=(ai.tribT2||0)){ai.tribT2=S.t+60;const g=Math.min(80,Math.floor(Math.max(0,p.res.gold)*.12)),f=Math.min(80,Math.floor(Math.max(0,p.res.food)*.1));if(g+f>0){p.res.gold-=g;p.res.food-=f;P[0].res.gold+=g;P[0].res.food+=f;ai.tribSum=(ai.tribSum||0)+g+f}}
   if(!foes||S.t<600)continue;const weak=ma<ta*.5&&ta>=8;if((ai.rT||0)<=S.t){ai.rT=S.t+10;if(weak)chatAdd(p,persOf(p)==='rusher'?-3:persOf(p)==='turtle'?-1:-2);else if(chatOp(p)<45)chatAdd(p,1)}
   if(ai.betW){if(S.t>=ai.betW){ai.betW=0;if(chatOp(p)<15&&ma<ta*.6){leaveTeam(p.i);chatAdd(p,-30);toast('Betrayed! The '+p.civN+' have turned on you.','bad');sfx('lose');chron(`The ${p.civN} broke their oath and turned on us.`,true);(chatLog[p.i]||(chatLog[p.i]=[])).push(['them','The strong take what the weak cannot hold. Our friendship is over.'])}else{ai.betCd=S.t+420;toast('The '+p.civN+' think better of it. The alliance holds.','good')}}}
   else if(weak&&chatOp(p)<10&&S.t>(ai.betCd||0)){ai.betW=S.t+90;toast(leaderName(p)+' of the '+p.civN+' grows cold: “You are weak, and my patience is not endless.” Send a gift or raise an army, or the alliance will not last.','bad');(chatLog[p.i]||(chatLog[p.i]=[])).push(['them','You are weak, and my patience is not endless.'])}}
  else if(isEnemy(0,p.i)){const nb=blds.reduce((n,b)=>n+(b.o===p.i&&!B[b.type].flat&&!B[b.type].wall?1:0),0);ai.bPeak=Math.max(ai.bPeak||0,nb);
   if(S.t>480&&S.t>(ai.vasT||0)&&$('#dipScr').hidden&&ma>=8&&ma>=ta*3&&(nb<=ai.bPeak*.45||ta<=2&&nb<=ai.bPeak*.7)&&chatOp(p)>-70&&!peace()){ai.vasT=S.t+420;
    dipAsk(p,'“Enough. Spare my people and I will kneel: my soldiers will fight under your banner and my treasury will pay you tribute.”',()=>{joinTeam(p.i);ai.vassal=1;ai.tribT2=S.t+30;chatAdd(p,30);toast('The '+p.civN+' are now your vassals. They fight for you and pay tribute every minute.','good');sfx('win');chron(`The ${p.civN} knelt and became our vassals.`,true)},()=>{chatAdd(p,-10);toast('You refused. The '+p.civN+' will fight to the end.')},'Accept their oath','Refuse')}}}}

/* ---- ally pings: ask an ally to attack or defend a spot ---- */
function allyPing(i,k,x,y){const p=P[i];if(!p||!p.ai||!myTeam(i))return;if(chatOp(p)<0&&!p.ai.vassal){toast(leaderName(p)+': “Fight your own battles.”','bad');return}p.ai.req={k:k==='atk'?'attack':'defend',x,y,until:p.ai.t+120,sent:0};pings.push({x,y,t:S.t});fx.push({k:'ring',x,y,t:0,life:1.2,c:PCOL[i]});sfx('ackS');toast(leaderName(p)+': “'+(k==='atk'?'My soldiers march on it.':'We will hold that ground.')+'”','good',{x,y})}

/* ---- pirates: neutral raiders on sea maps. They are 'animals' of type pirate so every side can shoot them. ---- */
const PIR_PREY={merchant:1,fishboat:1,cog:1};
function pirWater(x,y){x|=0;y|=0;return x>0&&y>0&&x<W-1&&y<H-1&&ter[y*W+x]===1&&!block[y*W+x]}
function pirateTick(){const v=V1(),pr=v.pir;if(S.tut||S.editor||S.hb||S.opts&&S.opts.nopirates)return;const L=animals.filter(a=>a.type==='pirate'&&!a.dead);
 if(!L.length){if(S.mission)return;if(!pr.next){pr.next=S.t+420+Math.random()*240;return}if(S.t<pr.next||peace())return;pr.next=S.t+420+Math.random()*300;const sm=seaMap();if(!sm.big||(sm.sz&&sm.sz[sm.big]<N*.12))return;
  /* a spot on the open sea far from every ship and building */let best=null;for(let k=0;k<160;k++){const x=3+Math.floor(Math.random()*(W-6)),y=3+Math.floor(Math.random()*(H-6));if(sm.c[y*W+x]!==sm.big||!pirWater(x,y))continue;let near=1e9;for(const u of units)if(u.nav&&!u.air){const d=Math.hypot(u.x-x,u.y-y);if(d<near)near=d}for(const b of blds)if(!B[b.type].flat){const d=Math.hypot(bcx(b)-x,bcy(b)-y);if(d<near)near=d}if(near>16&&(!best||near>best.n))best={x,y,n:near}}
  if(!best)return;if(!units.some(u=>PIR_PREY[u.type])&&!blds.some(b=>B[b.type].rig))return;const n=2+Math.min(3,Math.floor(S.t/900));const sp=seaSpots(best,n+3);for(let k=0;k<n&&k<sp.length;k++){const a=mkAnimal('pirate',sp[k].x,sp[k].y);a.hp=a.mhp=260+Math.min(240,S.t/6);a.food=0;a.r=.5}
  pr.leave=S.t+240;if(running&&!S.spectate)toast('Pirate sails have been sighted. They prey on trade ships, fishing boats and oil rigs that sail unguarded.','bad');return}
 const leave=!S.mission&&S.t>pr.leave;
 for(const a of L){if(a.carc){/* sunk */fx.push({k:'sink',x:a.x,y:a.y,t:0,life:1.6,c:'#ffffff'});sfx('boom',a.x,a.y);if(a.by!=null&&a.by>=0&&P[a.by]){P[a.by].res.gold+=80;if(a.by===0)toast('Pirate ship sunk! 80 gold of plunder recovered.','good',{x:a.x,y:a.y})}a.dead=true;ents.delete(a.id);const k=animals.indexOf(a);if(k>=0)animals.splice(k,1);continue}
  if(leave){if(!a.out){/* sail for the nearest map edge */const ex=a.x<W-a.x?2:W-3,ey=a.y<H-a.y?2:H-3;a.out=Math.abs(a.x-ex)<Math.abs(a.y-ey)?{x:ex,y:a.y}:{x:a.x,y:ey};a.tgt=0;a.path=null}if(Math.hypot(a.x-a.out.x,a.y-a.out.y)<3||S.t>pr.leave+90){a.dead=true;ents.delete(a.id);const k=animals.indexOf(a);if(k>=0)animals.splice(k,1)}continue}
  let t=a.tgt&&ents.get(a.tgt);if(t&&(t.dead||t.k==='u'&&t.gar))t=null;if(!t||S.t>(a.re||0)){a.re=S.t+6;let best=null,bs=1e9;const score=(x,y,o)=>{let g=0;for(const w of units)if(w.o===o&&w.nav&&!w.air&&ud(w).atk>0&&!PIR_PREY[w.type]&&Math.abs(w.x-x)<8&&Math.abs(w.y-y)<8)g++;return Math.hypot(x-a.x,y-a.y)+g*9};
   for(const u of units){if(!PIR_PREY[u.type]||u.dead||u.gar)continue;const s=score(u.x,u.y,u.o);if(s<bs){bs=s;best=u}}for(const b of blds){if(!B[b.type].rig||b.dead)continue;const s=score(bcx(b),bcy(b),b.o)+6;if(s<bs){bs=s;best=b}}
   if(a.hunt&&ents.get(a.hunt)&&!ents.get(a.hunt).dead&&S.t<a.huntT)best=ents.get(a.hunt);t=best;const nid=t?t.id:0;if(nid!==a.tgt){a.tgt=nid;a.path=null}}}}
/* movement and gunnery every tick (called from updAnimal) */
function pirateUpd(a,dt){if(a.carc||a.dead)return;a.mv=0;if(a.cd>0)a.cd-=dt;let gx=null,gy=null;const t=a.tgt&&ents.get(a.tgt);
 if(a.out){gx=a.out.x;gy=a.out.y}else if(t&&!t.dead){const tx=t.k==='b'?bcx(t):t.x,ty=t.k==='b'?bcy(t):t.y,d=Math.hypot(tx-a.x,ty-a.y);if(d<5.5){if(a.cd<=0&&!peace()){a.cd=2.4;shoot(a.x,a.y-.4,t,t.k==='b'?26:Math.max(4,18-uArm(t,'p')),-1,a.id,'ball');const wasAlive=!t.dead;a.loot=t.id}a.face=tx<a.x?-1:1;return}gx=tx;gy=ty}
 if(gx==null)return;if(!a.path||!a.path.length||S.t>(a.pT||0)){a.pT=S.t+3;const r=findPath(-1,1,a.x,a.y,gx|0,gy|0,gx|0,gy|0,true);a.path=r.pts.slice(0,40)}
 const p=a.path[0];if(!p)return;const dx=p.x-a.x,dy=p.y-a.y,l=Math.hypot(dx,dy);if(l<.3){a.path.shift();return}const sp=1.9*dt,nx=a.x+dx/l*sp,ny=a.y+dy/l*sp;if(pirWater(nx,ny)){a.x=nx;a.y=ny;a.mv=1;a.an+=dt*3;if(Math.abs(dx)>.05)a.face=dx<0?-1:1}else a.path=null}
/* everybody's warships and shore guns answer pirates that come close */
function pirateGuard(){const L=animals.filter(a=>a.type==='pirate'&&!a.dead&&!a.carc);if(!L.length||peace())return;for(const u of units){if(u.dead||u.gar||u.task||!canFight(u)||!ud(u).atk||PIR_PREY[u.type]||u.air&&u.gnd)continue;const r=Math.max(uRng(u)+2,u.nav?9:0);if(!r)continue;for(const a of L){if(Math.abs(a.x-u.x)<r&&Math.abs(a.y-u.y)<r){u.task={k:'atk',id:a.id,auto:1};u.path=null;break}}}
 for(const b of blds){const ar=B[b.type].arr;if(!ar||ar.air||b.built<1||b.dead||(b.pcd||0)>S.t)continue;if(ar.n===0&&!(b.gar&&b.gar.length))continue;for(const a of L){if(Math.hypot(a.x-bcx(b),a.y-bcy(b))<=ar.r){b.pcd=S.t+(ar.cd||2);a.by=b.o;shoot(bcx(b),bcy(b)-.6,a,ar.a*1.5,b.o,b.id,ar.kind||'arrow');break}}}}
function pirateHit(a,at){if(at){a.by=at.o;if(at.k==='u'&&at.nav){a.hunt=at.id;a.huntT=S.t+12;a.re=0}}}
/* loot: a pirate that sinks a trader takes some of its owner's gold */
function pirateLoot(e){if(!e||e.o<0||!P[e.o])return;for(const a of animals)if(a.type==='pirate'&&a.loot===e.id){const g=Math.min(60,Math.floor(Math.max(0,P[e.o].res.gold)*.1));P[e.o].res.gold-=g;if(e.o===0)toast('Pirates sank our '+(e.k==='u'?ud(e).n.toLowerCase():B[e.type].n.toLowerCase())+(g?' and made off with '+g+' gold.':'.'),'bad',{x:a.x,y:a.y});a.loot=0;return}}

/* ---- caves: treasure caves and one pair that runs through a mountain ---- */
function caveGen(){const v=V1();v.caveDone=1;if(S.mission||S.tut||S.editor||S.hb)return;const m=[];for(let y=3;y<H-3;y++)for(let x=3;x<W-3;x++){const i=y*W+x;if(ter[i]!==0&&ter[i]!==3)continue;if(block[i]||occ[i]||resT[i])continue;let mt=-1;for(let k=0;k<4;k++){const j=(y+DY[k])*W+x+DX[k];if(ter[j]===4){mt=j;break}}if(mt<0)continue;m.push([x,y,mt])}
 if(m.length<6)return;const tcs=blds.filter(b=>b.type==='tc'),far=(x,y,r)=>tcs.every(t=>Math.hypot(t.x+2-x,t.y+2-y)>r)&&v.caves.every(c=>Math.hypot(c.x-x,c.y-y)>9),lc=landComp();
 /* the pass: two mouths 7-18 tiles apart with mostly mountain between them */
 for(let k=0;k<400;k++){const a=m[(Math.random()*m.length)|0],b=m[(Math.random()*m.length)|0],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(d<7||d>18||!far(a[0],a[1],9)||!far(b[0],b[1],9))continue;let mo=0;const n=Math.ceil(d);for(let s=1;s<n;s++){const x=Math.round(a[0]+(b[0]-a[0])*s/n),y=Math.round(a[1]+(b[1]-a[1])*s/n);if(ter[y*W+x]===4)mo++}if(mo<n*.6)continue;
  v.caves.push({x:a[0],y:a[1],m:a[2],k:'pass',mate:1},{x:b[0],y:b[1],m:b[2],k:'pass',mate:0});break}
 const want={s:2,m:3,l:4}[String(S.size||'m')[0]]||3;for(let k=0;k<300&&v.caves.filter(c=>c.k==='gold').length<want;k++){const a=m[(Math.random()*m.length)|0];if(!far(a[0],a[1],14))continue;v.caves.push({x:a[0],y:a[1],m:a[2],k:'gold',amt:150+50*Math.floor(Math.random()*6)})}}
function caveAt(w){const v=S.v121;if(!v||!v.caves)return -1;for(let i=0;i<v.caves.length;i++){const c=v.caves[i];const mx=c.m%W+.5,my=(c.m/W|0)+.5;if(Math.hypot(c.x+.5-w.x,c.y+.5-w.y)<1.1||Math.hypot(mx-w.x,my-w.y)<.9)return i}return -1}
function caveSay(i){const c=S.v121.caves[i];if(!explored[c.y*W+c.x])return false;toast(c.k==='gold'?(c.done?'An empty cave. Whatever was here is gone.':c.seen?'A cave with something glinting inside.':'A cave. Send a soldier in to see what is there.'):(c.known?'A cave that runs right through the mountain. Soldiers on foot who go in here come out on the far side.':'A cave. It goes a long way back. Send a soldier in to see where it leads.'),'',{x:c.x+.5,y:c.y+.5});return true}
function caveTick(){const v=V1();if(!v.caves.length)return;for(const u of units){const q=u.x21;if(u.dead||u.gar||u.nav||u.air)continue;
  if(q&&q.cave!=null){const c=v.caves[q.cave];if(!c){q.cave=null;continue}const d=Math.hypot(c.x+.5-u.x,c.y+.5-u.y);if(d<1.3){q.cave=null;u.task=null;u.path=null;caveEnter(u,c)}else if(u.task?!u.task.x21c:d>2.6)q.cave=null;continue}
  /* anybody who walks right past an untouched treasure cave finds it */if(S.tick%20===10)for(const c of v.caves)if(c.k==='gold'&&!c.done&&Math.abs(c.x+.5-u.x)<1.1&&Math.abs(c.y+.5-u.y)<1.1&&P[u.o]&&(P[u.o].ai||0)){caveEnter(u,c);break}}}
function caveEnter(u,c){const v=V1();if(c.k==='gold'){if(c.done){if(u.o===0)toast('The cave is empty.');return}c.done=1;P[u.o].res.gold+=c.amt;fx.push({k:'ring',x:c.x+.5,y:c.y+.5,t:0,life:1,c:'#f2cf6a'});if(u.o===0){toast('Treasure! Your '+ud(u).n.toLowerCase()+' found '+c.amt+' gold in the cave.','good',{x:c.x+.5,y:c.y+.5});sfx('win');chron(`We found ${c.amt} gold hidden in a cave ${where(c.x,c.y)}.`)}return}
 if(!canLift(u)){if(u.o===0)toast('Only soldiers on foot fit through the cave.','bad');return}const m=v.caves[c.mate];if(!m)return;const sp=spotsNear({x:m.x+.5,y:m.y+.5},5,0).filter(s=>Math.hypot(s.x-m.x,s.y-m.y)<4);const s=sp[u.id%Math.max(1,sp.length)]||{x:m.x+.5,y:m.y+.5};fx.push({k:'dust',x:u.x,y:u.y,t:0,life:.7,s:.8});u.x=s.x;u.y=s.y;u.path=null;fx.push({k:'dust',x:u.x,y:u.y,t:0,life:.7,s:.8});
 if(u.o===0){if(!c.known){c.known=m.known=1;toast('The cave runs right through the mountain! Your soldiers come out on the far side.','good',{x:m.x+.5,y:m.y+.5});chron(`Our soldiers found a cave through the mountain ${where(c.x,c.y)}.`)}cam.x+=0}}

/* ---- capture the flag ---- */
VMODES.ctf='Capture the Flag';
function ctfSetup(){const v=V1();for(const p of P){if(v.flags.some(f=>f.o===p.i))continue;const tc=blds.find(b=>b.o===p.i&&b.type==='tc'&&b.built>=1);if(!tc)continue;const s=spotsNear({x:tc.x+2,y:tc.y+5.5},1,0)[0]||{x:tc.x+2,y:tc.y+5};v.flags.push({o:p.i,hx:s.x,hy:s.y,x:s.x,y:s.y,c:0,dropT:0});if(v.ctf[p.i]==null)v.ctf[p.i]=0}}
const CTF_WIN=3;
function ctfTick(){if(vmode()!=='ctf')return;const v=V1();if(v.flags.length<P.length&&S.tick%100===10||!v.flags.length)ctfSetup();
 for(const f of v.flags){const own=P[f.o];if(!own||own.alive===false){f.gone=1;continue}
  if(f.c){const u=ents.get(f.c);if(!u||u.dead||u.gar){f.c=0;f.dropT=S.t+25;if(u&&u.x21)u.x21.flag=0;if(f.o===0)toast('Our flag has been dropped! Touch it to send it home.','good',{x:f.x,y:f.y});else if(u&&u.o===0||!u&&f.lastO===0)toast('We dropped their flag!','bad',{x:f.x,y:f.y});continue}f.x=u.x;f.y=u.y;
   /* home? */const tc=blds.find(b=>b.o===u.o&&b.type==='tc'&&b.built>=1&&rectDist(u.x,u.y,b.x,b.y,b.w,b.h)<2.6);if(tc){v.ctf[u.o]=(v.ctf[u.o]||0)+1;f.c=0;f.x=f.hx;f.y=f.hy;f.dropT=0;u.x21.flag=0;u.task=null;const n=v.ctf[u.o];fx.push({k:'ring',x:u.x,y:u.y,t:0,life:1.4,c:PCOL[u.o]});sfx(myTeam(u.o)?'win':'lose');toast((u.o===0?'We':'The '+P[u.o].civN)+' captured the '+own.civN+' flag! ('+n+' of '+CTF_WIN+')',myTeam(u.o)?'good':'bad');chron(`${u.o===0?'We':'The '+P[u.o].civN} carried off the flag of the ${own.civN}.`);
     if(n>=CTF_WIN&&running){endGame(myTeam(u.o),u.o===0?'Three enemy flags hang in your hall.':myTeam(u.o)?'Your ally took the third flag.':'The '+P[u.o].civN+' captured three flags.');return}}
   else if(P[u.o].ai&&(!u.task||!u.task.x21f)){const h=blds.find(b=>b.o===u.o&&b.type==='tc'&&b.built>=1);if(h){u.task={k:'move',x:h.x+2,y:h.y+h.h+.8,x21f:1};u.path=null}}continue}
  const home=Math.hypot(f.x-f.hx,f.y-f.hy)<.5;if(!home&&f.dropT&&S.t>f.dropT){f.x=f.hx;f.y=f.hy;f.dropT=0;if(f.o===0)toast('Our flag is back home.','good');continue}
  for(const u of units){if(u.dead||!groundU(u)||!isMil(u)||Math.abs(u.x-f.x)>1.3||Math.abs(u.y-f.y)>1.3)continue;if(u.x21&&u.x21.flag)continue;
   if(isEnemy(u.o,f.o)&&!peace()){f.c=u.id;f.lastO=u.o;X21(u).flag=f.o+1;if(f.o===0){toast('The enemy has our flag! Stop the carrier before it gets home.','bad',{x:u.x,y:u.y});pings.push({x:u.x,y:u.y,t:S.t});sfx('horn')}else if(u.o===0)toast('We have the '+own.civN+' flag! Carry it back to your town centre.','good',{x:u.x,y:u.y});break}
   if(!isEnemy(u.o,f.o)&&!home){f.x=f.hx;f.y=f.hy;f.dropT=0;if(myTeam(f.o))toast('Flag recovered.','good');break}}}
 /* computer players send their fastest soldiers after a flag */
 if(S.tick%300===10&&!peace()&&S.t>300)for(const p of P){if(!p.ai||p.alive===false)continue;if(units.some(u=>u.o===p.i&&u.task&&u.task.x21q))continue;if(armyOf(p.i)<6)continue;let tf=null,bd=1e9;const tc=blds.find(b=>b.o===p.i&&b.type==='tc');if(!tc)continue;const lc=landComp(),hl=lc[(tc.y+tc.h)*W+tc.x+1];for(const f of v.flags){if(f.gone||f.c||!isEnemy(p.i,f.o)||lc[(f.y|0)*W+(f.x|0)]!==hl)continue;const d=Math.hypot(f.x-tc.x,f.y-tc.y);if(d<bd){bd=d;tf=f}}if(!tf)continue;
  const c=units.filter(u=>u.o===p.i&&groundU(u)&&isMil(u)&&canFight(u)&&ud(u).tag!=='sie'&&!(u.x21&&u.x21.flag)).sort((a,b)=>ud(b).spd-ud(a).spd).slice(0,3+p.ai.diff);for(const u of c){u.task={k:'move',x:tf.x,y:tf.y,x21q:1};u.path=null;if(p.ai.waves)p.ai.waves.delete(u.id)}}}
function ctfChip(){if(!S||vmode()!=='ctf'||!S.v121)return '';const v=S.v121;return '🚩 '+P.filter(p=>p.alive!==false).map(p=>(p.i===0?'You':p.civN)+' '+(v.ctf[p.i]||0)).join(' · ')+' (first to '+CTF_WIN+')'}

/* ---- nomad start: no town centre, you choose where to settle ---- */
function nomadStart(starts){for(const b of blds.slice())if(b.type==='tc')kill(b,null,true);for(const u of units.slice())if(u.type==='spear'&&!u.edP)kill(u,null,true);
 for(const p of P){p.res.wood+=320;p.res.stone+=300;p.res.gold+=200;calcPop(p)}
 /* computer players settle where they stand */starts.forEach((s,i)=>{if(!P[i].ai)return;const tc=mkBld('tc',i,s[0],s[1],false);for(const u of units)if(u.o===i&&ud(u).tag==='vil'){u.task={k:'build',id:tc.id,q:[]};u.path=null}});
 setTimeout(()=>{if(running)toast('Nomad start: you have no town yet. Choose a villager, open Build and found your Town Centre wherever you like.','good')},600)}
function nomadTick(){const on=!!(S.opts&&S.opts.nomad);B.tc.ph=on?0:1;if(!on)return;/* a computer player whose settlers were interrupted goes back to the job */if(S.tick%100===10)for(const p of P){if(!p.ai||p.alive===false)continue;const tc=blds.find(b=>b.o===p.i&&b.type==='tc');if(tc&&tc.built<1&&!units.some(u=>u.o===p.i&&u.task&&u.task.k==='build'&&u.task.id===tc.id))for(const u of units)if(u.o===p.i&&ud(u).tag==='vil'){u.task={k:'build',id:tc.id,q:[]};u.path=null}}}

/* ---- commands, taps, buttons ---- */
function v121Command(mine,w,hu,hb,ha,mode){for(const u of mine)if(u.x21){if(u.x21.auto&&!qBusy)u.x21.auto=0;u.x21.cave=null}
 const ci=caveAt(w);if(ci>=0&&!hu&&!hb&&explored[S.v121.caves[ci].y*W+S.v121.caves[ci].x]){const c=S.v121.caves[ci],lu=mine.filter(u=>!u.nav&&!u.air);if(lu.length){for(const u of lu){X21(u).cave=ci;u.task={k:'move',x:c.x+.5,y:c.y+.5,x21c:1};u.path=null}fx.push({k:'ring',x:c.x+.5,y:c.y+.5,t:0,life:.6,c:'#c9a26a'});sfx('ackS');return true}}
 return false}
function v121Tap(a,w){if(!a.ping)return false;allyPing(a.who,a.ping,w.x,w.y);return true}
function v121Act(k,arg,s){const b=s.es.find(e=>e.k==='b');
 if(k==='town'&&b){const r=typeof prompt==='function'?prompt('Name this town (leave empty to remove the name):',b.nm||''):null;if(r==null)return true;b.nm=safeName(r)||undefined;lastSig='';panelDirty=true;return true}
 return false}
function v121Panel(b){let html='',sig='';if(b.o!==0||b.built<1)return [html,sig];
 if(b.type==='tc'||b.type==='castle'){html+=btn('v120:town','hero',b.nm?'Rename town':'Name town',null,true);sig+='t'+(b.nm||'')}
 if(B[b.type].beacon){const lit=b.x21&&b.x21.lit>S.t;html+=`<div class="hint">${lit?'The fire is lit: the enemy has been sighted.':'Unlit. It lights when enemy soldiers come within 8 tiles, and passes the alarm to beacons within 22 tiles.'}</div>`;sig+=lit?'L':'u'}
 if(B[b.type].abm){const left=Math.max(0,Math.ceil((b.icd||0)-S.t));html+=`<div class="hint">${left?'Reloading: '+left+' s.':'Ready. Covers 16 tiles around it.'}</div>`;sig+='a'+left}
 if(B[b.type].depot==='fuel'){html+=`<div class="hint">Oil storage: ${Math.floor(P[0].res.oil||0)} of ${oilCap(P[0])}.</div>`;sig+='f'+Math.floor(P[0].res.oil||0)}
 return [html,sig]}
/* rows added to the allies screen: ask for help, send supplies */
function allyRows121(p){if(!p.ai)return '';return `<div class="row"><button class="seg1 on" data-pg="atk.${p.i}">Attack a spot I tap</button><button class="seg1 on" data-pg="def.${p.i}">Defend a spot I tap</button></div>`+(p.ai.vassal?`<span>Vassal. Tribute paid so far: ${p.ai.tribSum||0}.</span>`:'')}
function allyWire121(root,close){root.querySelectorAll('[data-pg]').forEach(b=>b.onclick=()=>{const [k,i]=b.dataset.pg.split('.');aim120={ping:k,who:+i};close();toast('Tap the spot on the map.','good')});}

/* ---- driver ---- */
function v121Tick(){if(!S||S.editor)return;const v=V1();
 if(!v.caveDone&&S.t>.2)caveGen();
 skirmTick();runTick();caveTick();abmTick();
 if(S.tick%20===10){nomadTick();moatSync();moatFill();burnTick();crateTick();awacsTick();shelterTick();depotTick();beaconTick();scoutTick();ctfTick();pirateGuard();hudChip();hint124()}
 if(S.tick%40===18){pirateTick()}
 if(S.tick%100===58)realmTick();
 if(S.tick%40===34&&typeof ai121==='function')ai121()}
let chipEl=null;
function hudChip(){if(!chipEl){chipEl=document.createElement('div');chipEl.id='x21Chip';chipEl.style.cssText='position:fixed;left:50%;transform:translateX(-50%);top:calc(env(safe-area-inset-top,0px) + 46px);z-index:6;background:rgba(20,16,10,.78);color:#f6ecd5;font:600 11px system-ui,sans-serif;padding:3px 9px;border-radius:10px;border:1px solid rgba(242,207,106,.45);pointer-events:none;white-space:nowrap';document.body.appendChild(chipEl)}
 const t=[wxForecast(),ctfChip()].filter(Boolean).join('   ');chipEl.hidden=!t||!running||!$('#end').hidden;if(t&&chipEl.textContent!==t)chipEl.textContent=t}

/* ---- drawing ---- */
function V121GROUND(cull,showAll){if(!S)return;const T=performance.now()/1000;
 for(const b of blds){const d=B[b.type];if(!d.moat)continue;if(!showAll&&b.o!==0&&!explored[b.y*W+b.x])continue;const c=PJ(b.x+.5,b.y+.5,0);if(!cull(c[0],c[1],0))continue;if(typeof moatDraw==='function'){moatDraw(b,T);continue}footprint(ctx,b.x,b.y,1,1);
  if(b.built<1){ctx.fillStyle='rgba(70,52,30,'+(.3+.4*b.built)+')';ctx.fill();continue}
  ctx.fillStyle='#2f5d7c';ctx.fill();ctx.strokeStyle='rgba(40,28,16,.9)';ctx.lineWidth=2;ctx.stroke();ctx.fillStyle='rgba(190,225,245,'+(.12+.06*Math.sin(T*2+b.x+b.y))+')';ctx.beginPath();ctx.ellipse(c[0],c[1],HW*.45,HH*.4,0,0,7);ctx.fill();
  if(d.dbr){let up=b.dbm===1;if(!b.dbm)for(const u of units)if(isEnemy(b.o,u.o)&&!u.gar&&Math.abs(u.x-b.x)<4&&Math.abs(u.y-b.y)<4){up=true;break}footprint(ctx,b.x+.12,b.y+.12,.76,.76);ctx.fillStyle=up?'rgba(120,84,46,.45)':'#8a6238';ctx.fill();ctx.strokeStyle='#3d2a17';ctx.lineWidth=1;ctx.stroke();if(!up){ctx.strokeStyle='rgba(60,40,20,.7)';for(let k=1;k<4;k++){const a=PJ(b.x+.12+k*.19,b.y+.12,0),e=PJ(b.x+.12+k*.19,b.y+.88,0);ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(e[0],e[1]);ctx.stroke()}}else{const a=PJ(b.x+.5,b.y+.5,0);ctx.fillStyle='#8a6238';ctx.fillRect(a[0]-7,a[1]-22,14,20);ctx.strokeStyle='#3d2a17';ctx.strokeRect(a[0]-7,a[1]-22,14,20)}}}}
function V121DRAW(cull,showAll){const v=S&&S.v121;if(!v)return;const T=performance.now()/1000;
 /* caves */for(const c of v.caves||[]){if(!showAll&&!explored[c.y*W+c.x])continue;const mx=c.m%W,my=c.m/W|0,p=PJ((c.x+.5)*.62+(mx+.5)*.38,(c.y+.5)*.62+(my+.5)*.38,0);if(!cull(p[0],p[1],40))continue;const im=artSprite(['e_cave'],-1);if(im){const w=HW*1.5,h=im.height*w/im.width;ctx.drawImage(im,p[0]-w/2,p[1]-h*.82,w,h)}else{ctx.fillStyle='#6d6a64';ctx.beginPath();ctx.ellipse(p[0],p[1]-8,15,13,0,0,7);ctx.fill();ctx.fillStyle='#14110d';ctx.beginPath();ctx.ellipse(p[0],p[1]-5,8,9,0,0,7);ctx.fill()}
  if(c.k==='gold'&&!c.done&&vis[c.y*W+c.x]){c.seen=1;ctx.fillStyle='rgba(255,226,120,'+(.5+.4*Math.sin(T*5+c.x))+')';ctx.beginPath();ctx.arc(p[0]+2,p[1]-7,1.6,0,7);ctx.fill()}}
 /* napalm */for(const z of v.fire||[]){const c=PJ(z.x,z.y,0);if(!cull(c[0],c[1],50))continue;if(!showAll&&!vis[(z.y|0)*W+(z.x|0)])continue;const left=Math.min(1,(z.until-S.t)/3);for(let k=0;k<7;k++){const a=k*.9+z.x,r=(k%3)*z.r*.3*HW,px=c[0]+Math.cos(a)*r*1.2,py=c[1]+Math.sin(a)*r*.6,h=12+8*Math.sin(T*9+k*2+z.y);const g=ctx.createRadialGradient(px,py-h*.4,1,px,py-h*.4,h+6);g.addColorStop(0,'rgba(255,240,170,'+.85*left+')');g.addColorStop(.4,'rgba(255,140,30,'+.6*left+')');g.addColorStop(1,'rgba(200,40,0,0)');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(px,py-h*.4,h*.55+3,h+4,0,0,7);ctx.fill()}}
 /* burning ships and buildings */for(const q of v.burn||[]){const e=ents.get(q.id);if(!e||e.dead)continue;const x=e.k==='b'?bcx(e):e.x,y=e.k==='b'?bcy(e):e.y;if(!showAll&&!vis[(y|0)*W+(x|0)])continue;const c=PJ(x,y,e.k==='b'?26:12);if(!cull(c[0],c[1],40))continue;const h=9+5*Math.sin(T*10+q.id);const g=ctx.createRadialGradient(c[0],c[1],1,c[0],c[1],h+5);g.addColorStop(0,'rgba(255,235,160,.9)');g.addColorStop(.5,'rgba(255,130,30,.6)');g.addColorStop(1,'rgba(200,40,0,0)');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(c[0],c[1],h*.6+2,h+3,0,0,7);ctx.fill()}
 /* supply crates */for(const c of v.crates||[]){if(!showAll&&isEnemy(0,c.o)&&!vis[(c.y|0)*W+(c.x|0)])continue;const el=S.t-c.t0,alt=Math.max(0,60-el*20),p=PJ(c.x,c.y,alt);if(!cull(p[0],p[1],80))continue;if(alt>0){ctx.fillStyle='rgba(240,236,220,.95)';ctx.beginPath();ctx.arc(p[0],p[1]-16,10,Math.PI,0);ctx.fill();ctx.strokeStyle='rgba(60,50,40,.7)';ctx.lineWidth=.7;ctx.beginPath();ctx.moveTo(p[0]-10,p[1]-16);ctx.lineTo(p[0],p[1]-3);ctx.lineTo(p[0]+10,p[1]-16);ctx.stroke()}ctx.fillStyle='#8a6a3a';ctx.fillRect(p[0]-5,p[1]-7,10,8);ctx.strokeStyle='#3d2a17';ctx.lineWidth=1;ctx.strokeRect(p[0]-5,p[1]-7,10,8);ctx.fillStyle='#e8f3e0';ctx.fillRect(p[0]-1,p[1]-6,2,6);ctx.fillRect(p[0]-3,p[1]-4,6,2);
  if(alt<=0){const g=PJ(c.x,c.y,0);ctx.strokeStyle='rgba(122,232,122,'+(.3+.15*Math.sin(T*3))+')';ctx.lineWidth=1;ctx.setLineDash([5,5]);ctx.beginPath();ctx.ellipse(g[0],g[1],4*HW*.95,4*HH*.95,0,0,7);ctx.stroke();ctx.setLineDash([])}}
 /* beacon fires, town names */for(const b of blds){if(b.dead)continue;if(B[b.type].beacon&&b.x21&&b.x21.lit>S.t&&(showAll||b.o===0||vis[b.y*W+b.x])){const c=PJ(b.x+.5,b.y+.5,44);if(cull(c[0],c[1],60)){const h=10+5*Math.sin(T*11+b.id);const g=ctx.createRadialGradient(c[0],c[1],1,c[0],c[1],h+10);g.addColorStop(0,'rgba(255,245,190,.95)');g.addColorStop(.4,'rgba(255,150,40,.7)');g.addColorStop(1,'rgba(220,60,0,0)');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(c[0],c[1],h*.6+4,h+6,0,0,7);ctx.fill()}}
  if(b.nm&&(b.type==='tc'||b.type==='castle')&&(showAll||b.o===0||explored[b.y*W+b.x])){const c=PJ(b.x+b.w/2,b.y+b.h/2,96);if(cull(c[0],c[1],80)){ctx.font='700 11px Cinzel,serif';ctx.textAlign='center';const w=ctx.measureText(b.nm).width+12;ctx.fillStyle='rgba(20,16,10,.7)';ctx.fillRect(c[0]-w/2,c[1]-11,w,15);ctx.fillStyle='#f2cf6a';ctx.fillText(b.nm,c[0],c[1]);ctx.textAlign='left'}}}
 /* flags */for(const f of v.flags||[]){if(f.gone)continue;if(!showAll&&f.o!==0&&!explored[(f.y|0)*W+(f.x|0)]&&!f.c)continue;const p=PJ(f.x,f.y,f.c?30:0);if(!cull(p[0],p[1],60))continue;ctx.strokeStyle='#2a1c0e';ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(p[0],p[1]);ctx.lineTo(p[0],p[1]-26);ctx.stroke();const wv=Math.sin(T*4+f.o)*2;ctx.fillStyle=PCOL[f.o];ctx.beginPath();ctx.moveTo(p[0],p[1]-26);ctx.lineTo(p[0]+14,p[1]-23+wv);ctx.lineTo(p[0]+13,p[1]-15+wv);ctx.lineTo(p[0],p[1]-16);ctx.closePath();ctx.fill();ctx.strokeStyle='rgba(0,0,0,.5)';ctx.lineWidth=.7;ctx.stroke();
  if(!f.c&&Math.hypot(f.x-f.hx,f.y-f.hy)<.5){ctx.strokeStyle='rgba(255,255,255,.35)';ctx.setLineDash([3,3]);ctx.beginPath();ctx.ellipse(p[0],p[1],HW*.9,HH*.9,0,0,7);ctx.stroke();ctx.setLineDash([])}}
 /* auto-scout marker */if(!S.spectate)for(const id of sel){const u=ents.get(id);if(u&&u.k==='u'&&u.x21&&u.x21.auto&&u.task&&u.task.x21a){const a=PJ(u.x,u.y,0),b=PJ(u.task.x,u.task.y,0);ctx.strokeStyle='rgba(150,220,255,.6)';ctx.setLineDash([3,5]);ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke();ctx.setLineDash([])}}}
