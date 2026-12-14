/* ---------- training ground (v122): short practice lessons for the v120 and v121 units, buildings and orders ----------
   Each lesson is a campaign chapter (so it uses startChapter / MISS / missionWin) with a list of steps. A step is [text, done(m)].
   S.mission = {id, train:1, did:{ability:count}, step, ...}. The wrappers below count what the player does. The rival is kept at home,
   resources and aircraft fuel are topped up, and nothing here can be lost. */
{const c0=cast120;cast120=function(u,k,x,y){const r=c0(u,k,x,y);if(r&&u.o===0&&S&&S.mission&&S.mission.did){const m=S.mission;m.did[k]=(m.did[k]||0)+1;if(k==='setdown'&&m.hx!=null&&Math.hypot(u.x-m.hx,u.y-m.hy)>11)m.did.setfar=1}return r};
 const ci0=callIn;callIn=function(b,k,x,y){const r=ci0(b,k,x,y);if(r&&b.o===0&&S&&S.mission&&S.mission.did)S.mission.did['call_'+k]=1;return r};
 const g0=giveUnit;giveUnit=function(u,to){const mine=u.o===0;g0(u,to);if(mine&&S&&S.mission&&S.mission.did)S.mission.did.give=1};
 const p0=allyPing;allyPing=function(i,k,x,y){p0(i,k,x,y);if(S&&S.mission&&S.mission.did&&P[i]&&P[i].ai&&P[i].ai.req)S.mission.did.ping=1}}
const TR_O=x=>Object.assign({map:'mainland',size:'s',rivals:1,diff:0,peace:0,res:'high',vmode:'conquest',startAge:9,wild:false,seasons:0},x||{});
function trBase(){const m=S.mission,tc=blds.find(b=>b.o===0&&b.type==='tc');m.train=1;m.did={};m.step=0;m.hx=tc.x+2;m.hy=tc.y+2;for(const u of units.slice())if(u.o===0&&isMil(u)&&!ud(u).hero)kill(u,null,true);
 for(let y=tc.y-16;y<tc.y+20;y++)for(let x=tc.x-16;x<tc.x+20;x++)if(x>=0&&y>=0&&x<W&&y<H)explored[y*W+x]=1;return tc}
function trUnits(list,x,y,o){o=o||0;const sp=spotsNear({x,y},list.length+3,0),out=[];list.forEach((t,k)=>{const q=sp[k];if(!q||!U[t])return;const u=mkUnit(t,o,q.x,q.y);u.hp=uMaxHp(u);out.push(u)});calcPop(P[o]);return out}
function trAir(t,x,y){const u=mkUnit(t,0,clamp(x,3,W-4),clamp(y,3,H-4));u.hp=uMaxHp(u);u.gnd=0;u.fl=null;u.alt=1;return u}
/* a free w x h patch of open land near x,y (at least r0 away) */
function trSpot(x,y,w,h,r0){x=Math.round(x);y=Math.round(y);for(let r=r0||0;r<26;r++)for(let yy=y-r;yy<=y+r;yy++)for(let xx=x-r;xx<=x+r;xx++){if(Math.max(Math.abs(xx-x),Math.abs(yy-y))!==r)continue;if(xx<3||yy<3||xx+w>W-3||yy+h>H-3)continue;let ok=true;for(let b=0;b<h&&ok;b++)for(let a=0;a<w;a++){const i=(yy+b)*W+xx+a;if(ter[i]===1||ter[i]===2||ter[i]===4||occ[i]||block[i]||resT[i]){ok=false;break}}if(ok)return {x:xx,y:yy}}return null}
function trBld(t,o,x,y,r0){const d=B[t],s=trSpot(x,y,d.w+1,d.h+1,r0);if(!s)return null;const b=mkBld(t,o,s.x,s.y,true);b.hp=bMaxHp(b);return b}
/* practice huts: enemy houses that do nothing */
function trHuts(m,x,y,n){m.huts=[];for(let k=0;k<n;k++){const b=trBld('house',1,x+k*3,y,0);if(b){b.hp=Math.min(b.hp,70);m.huts.push(b.id)}}return m.huts.length}
const trHutsLeft=m=>(m.huts||[]).filter(id=>{const b=ents.get(id);return b&&!b.dead}).length;
const trHas=(t,n)=>blds.filter(b=>b.o===0&&b.type===t&&b.built>=1).length>=(n||1);
function trTech(...ts){const p=P[0];for(const t of ts){const q=B[t]&&B[t].tq;if(q&&p.techs.indexOf(q)<0)p.techs.push(q)}}
function trTick(m,L){const p=P[0];for(const q of P){if(q.ai){q.ai.nextWave=q.ai.t+600;if(q.ai.waves&&q.ai.waves.size)q.ai.waves=new Set()}}
 for(const u of units)if(u.air&&trHold(u.o)&&u.task&&(u.task.k==='attack'||u.task.k==='amove')){u.task=null;u.path=null}
 for(const r of ['food','wood','gold','stone'])if(p.res[r]<1500)p.res[r]=1500;if(p.res.oil!=null&&p.res.oil<300)p.res.oil=300;
 for(const u of units)if(u.o===0&&u.air&&u.fuel!=null&&AIRFUEL[u.type]&&u.fuel<AIRFUEL[u.type]*.5)u.fuel=AIRFUEL[u.type];
 if(L.keep)L.keep(m);
 while(m.step<L.steps.length&&L.steps[m.step][1](m)){m.step++;sfx('ready');if(m.step<L.steps.length)toast('Done! Next: '+L.steps[m.step][0],'good')}
 if(m.step>=L.steps.length)return 'win';
 return [`<b>Training · ${L.n}</b> · step ${m.step+1} of ${L.steps.length}`,L.steps[m.step][0]]}
const TRAIN=[
 {id:'t1',n:'Castle defences',o:TR_O({startAge:3}),
  intro:'Moats, drawbridges, beacon towers and fire arrows, plus the three old-world riders: war elephants, war chariots and horse archers.',
  goal:'Follow the steps at the top of the screen. Nothing can go wrong here: resources never run out and the rival stays at home.',outro:'That is the medieval kit. Elephants, chariots and horse archers are only trained by some civilisations: look in the stable.',
  setup(){const m=S.mission,tc=trBase();trTech('moat','drawbridge','beacon');trUnits(['elephant','elephant','horsearcher','horsearcher','horsearcher','chariot','chariot'],tc.x+2,tc.y+8);trHuts(m,tc.x-4,tc.y+15,2);trBld('range',0,tc.x+8,tc.y+2,4);
   toast('Your riders wait south of the town. The two practice huts are a little further south.','good')},
  steps:[['Select your elephants and riders (drag a box round them) and tap the red practice huts to knock them down.',m=>trHutsLeft(m)===0],
   ['Select a villager, open Build, choose the defence tab, pick Moat and drag a line at least three tiles long, the way you lay a wall.',()=>trHas('moat',3)],
   ['Build a Drawbridge at the end of the moat or on it. Only your side can cross it.',()=>trHas('drawbridge')],
   ['Tap the finished drawbridge and press Raise bridge. Now nobody can cross, not even you, until you lower it or set it back to Automatic.',()=>blds.some(b=>b.o===0&&b.type==='drawbridge'&&b.dbm===1)],
   ['Build a Beacon Tower. Beacons light up in a chain when an enemy comes near.',()=>trHas('beacon')],
   ['Tap the Archery Range and research Fire Arrows. Arrows then set wooden buildings alight.',()=>!!(P[0].m&&P[0].m.fireArr)]]},
 {id:'t2',n:'Engineers',o:TR_O(),
  intro:'The bridge-layer, the mortar team and tunnels.',goal:'Follow the steps at the top of the screen.',outro:'Bridges for the tanks, tunnels for the infantry, mortars for whatever hides behind a wall.',
  setup(){const m=S.mission,tc=trBase();trTech('tunnel');/* a short stream to bridge */const s=trSpot(tc.x-2,tc.y+12,7,3,0);if(s){const y=s.y+1;for(let k=2;k<=4;k++){const i=y*W+s.x+k;clearRes(i);ter[i]=1}m.rx=s.x+3.5;m.ry=y+.5;if(typeof renderGround==='function')renderGround(S.seed);
    const u=mkUnit('bridgelayer',0,s.x+.5,y+.5);u.hp=uMaxHp(u)}trUnits(['mortar','mortar','infantry','infantry','infantry'],tc.x+6,tc.y+7);trHuts(m,tc.x+10,tc.y+16,1);
   if(m.rx)pings.push({x:m.rx,y:m.ry,t:S.t});toast('The bridge-layer is parked beside a small stream south of the town.','good',m.rx?{x:m.rx,y:m.ry}:null)},
  keep(m){if(!m.tun&&m.did.tunnel)m.tun=1},
  steps:[['Select the Bridge-Layer, press Lay bridge, then tap the water of the stream.',m=>!!m.did.laybridge],
   ['Select the Mortar Teams and tap the red practice hut. Mortars lob shells over walls.',m=>trHutsLeft(m)===0],
   ['Select a villager, open Build and put up two Tunnel Entrances, some way apart.',()=>trHas('tunnel',2)],
   ['Select the infantry and tap one Tunnel Entrance. They come out of the other. Only foot soldiers fit.',m=>!!m.tun]]},
 {id:'t3',n:'Air support',o:TR_O(),
  intro:'Napalm runs, supply drops and the transport helicopter.',goal:'Follow the steps at the top of the screen. The aircraft never run out of fuel here. A warplane with no orders patrols a loop round your town by itself.',outro:'Napalm burns your own men too, so mind where you put it.',
  setup(){const m=S.mission,tc=trBase();trAir('bomber',tc.x+2,tc.y-4);trAir('transport',tc.x+6,tc.y-4);const h=trAir('theli',tc.x-3,tc.y+7);m.h=h.id;const us=trUnits(['infantry','infantry','infantry','infantry','infantry','infantry'],tc.x-3,tc.y+10);us.forEach(u=>{u.hp=uMaxHp(u)*.4});
   toast('A bomber and a transport plane circle over the town. The helicopter and six tired soldiers are south-west of it.','good')},
  steps:[['Select the Bomber, press Napalm run and tap some empty ground away from the town.',m=>!!m.did.napalm],
   ['Select the Transport plane, press Supply drop and tap beside your wounded soldiers. The crate heals them.',m=>!!m.did.supply],
   ['Select the soldiers and tap the Transport Helicopter to send them aboard (it carries six).',m=>{const h=ents.get(m.h);return !h||(h.cargo||[]).length>=3}],
   ['Select the helicopter, fly it well away from the town, then press Set down.',m=>{const h=ents.get(m.h);return !h||!!m.did.setfar}]]},
 {id:'t4',n:'The command post',o:TR_O(),
  intro:'Artillery barrages, air strikes and satellite passes called from the Command Post, and the recon drone.',goal:'Follow the steps at the top of the screen.',outro:'In a real game each call costs gold and takes a while to be ready again.',
  setup(){const m=S.mission,tc=trBase();const b=trBld('cmdpost',0,tc.x+7,tc.y+6,3);m.cp=b&&b.id;trUnits(['drone'],tc.x+2,tc.y+7);trHuts(m,tc.x-2,tc.y+17,2);if(b)pings.push({x:bcx(b),y:bcy(b),t:S.t});
   toast('The Command Post stands beside your town. Two practice huts are to the south.','good',b?{x:bcx(b),y:bcy(b)}:null)},
  steps:[['Tap the Command Post, press Artillery barrage and tap the red practice huts to the south.',m=>!!m.did.call_art],
   ['Press Satellite pass and tap any dark part of the map to see it for twenty seconds.',m=>!!m.did.call_sat],
   ['Press Air strike and tap the practice huts again.',m=>!!m.did.call_air],
   ['Select the Recon Drone and send it anywhere. It circles there and shows you the ground.',()=>units.some(u=>u.o===0&&u.type==='drone'&&u.orb)]]},
 {id:'t5',n:'The home front',o:TR_O(),
  intro:'Air-raid shelters, missile interceptors, fuel and ammunition depots, and naming your town.',goal:'Follow the steps at the top of the screen.',outro:'Keep the depots away from your houses: when one is destroyed it takes its neighbours with it.',
  setup(){trBase();trTech('shelter','abm','fueldepot','ammodump');toast('Your villagers are ready. Everything here is in the Build menu.','good')},
  steps:[['Select a villager, open Build and put up an Air-Raid Shelter (defence tab). Villagers run inside when enemy aircraft come.',()=>trHas('shelter')],
   ['Build a Missile Interceptor. It tries to shoot down missiles aimed at your town.',()=>trHas('abm')],
   ['Build a Fuel Depot (economy tab). It stores more oil.',()=>trHas('fueldepot')],
   ['Build an Ammunition Dump. Your soldiers near it hit harder.',()=>trHas('ammodump')],
   ['Tap your Town Centre, press Name and give the town a name.',()=>blds.some(b=>b.o===0&&b.nm)]]},
 {id:'t6',n:'Scouts and caves',o:TR_O({startAge:3}),
  intro:'Scouts that explore on their own, and the caves scattered over the land.',goal:'Follow the steps at the top of the screen.',outro:'In a real game some caves hide gold, some hide trouble, and some run right through a mountain.',
  setup(){const m=S.mission,tc=trBase(),v=V1();trUnits(['scout','spear','spear'],tc.x+2,tc.y+7);const s=trSpot(tc.x+3,tc.y+14,3,3,0);if(s){v.caves.push({x:s.x+1,y:s.y+1,m:(s.y+1)*W+s.x+1,k:'gold',amt:400});m.cv=v.caves.length-1;pings.push({x:s.x+1.5,y:s.y+1.5,t:S.t})}
   toast('A scout and two spearmen wait south of the town. There is a cave a little further south.','good',s?{x:s.x+1.5,y:s.y+1.5}:null)},
  steps:[['Select the Scout and press Explore. It rides off to uncover the map by itself; any order stops it. Every soldier and warship has the same button.',m=>!!m.did.explore],
   ['Select a spearman and tap the cave mouth south of the town to send him in.',m=>{const c=V1().caves[m.cv];return !c||!!c.done}]]},
 {id:'t7',n:'War at sea',o:TR_O({map:'islands'}),
  intro:'Pirates, cruise missiles and depth charges.',goal:'Follow the steps at the top of the screen.',outro:'Pirates only bother ships that sail unguarded. An escort keeps them off.',
  setup(){const m=S.mission,tc=trBase();const w=openShore(tc.x+2,tc.y+2,40);if(!w){m.step=99;return}const sp=seaSpots(w,10);const mk=(t,q)=>{const u=mkUnit(t,0,q.x,q.y);u.hp=uMaxHp(u);return u};mk('destroyer',sp[0]);mk('destroyer',sp[1]);mk('torpboat',sp[2]);
   /* the pirate starts out of gun range, on the same sea */let pq=sp[sp.length-1];{const big=seaSpots(w,140);let bd=0;for(const q of big){const d=Math.hypot(q.x-sp[0].x,q.y-sp[0].y);if(d>bd&&d<30){bd=d;pq=q}}}const a=mkAnimal('pirate',pq.x,pq.y);if(a){a.hp=a.mhp=320;a.food=0;a.r=.5;m.pir=a.id;pings.push({x:a.x,y:a.y,t:S.t})}for(let y=(w.y|0)-14;y<w.y+14;y++)for(let x=(w.x|0)-14;x<w.x+14;x++)if(x>=0&&y>=0&&x<W&&y<H)explored[y*W+x]=1;
   pings.push({x:sp[0].x,y:sp[0].y,t:S.t});toast('Two destroyers and a torpedo boat are at your shore. A pirate ship is prowling nearby.','good',{x:sp[0].x,y:sp[0].y})},
  steps:[['Select your warships and tap the pirate ship (black sails) to sink it.',m=>!m.pir||!animals.some(a=>a.id===m.pir&&!a.dead)],
   ['Select a Destroyer, press Cruise missile and tap a spot on the map you have already seen.',m=>!!m.did.cruise],
   ['Select the Torpedo Boat and press Depth charges. In a real game this is how you hunt submarines.',m=>!!m.did.depth]]},
 {id:'t8',n:'Working with an ally',o:TR_O({allies:1,startAge:3}),
  intro:'Giving units to an ally and asking an ally to attack or defend a spot.',goal:'Follow the steps at the top of the screen.',outro:'An ally who thinks you are weak may refuse, or even turn on you. Gifts keep them friendly.',
  setup(){const tc=trBase();trUnits(['spear','spear','spear','spear'],tc.x+2,tc.y+7);toast('Four spearmen wait south of the town. Your ally is somewhere on the map.','good')},
  steps:[['Select one or more spearmen and press Give to ally. They join your ally\'s army.',m=>!!m.did.give],
   ['Open the 🤝 screen, choose Allies, press "Attack a spot I tap" (or Defend), then tap anywhere on the map.',m=>!!m.did.ping]]},
 {id:'t10',n:'Airlift',o:TR_O(),
  intro:'The personnel carrier, the C-17, the Helipad and its helicopters, and Scramble all.',goal:'Follow the steps at the top of the screen. The aircraft never run out of fuel here.',outro:'Build a Forward Airstrip near the front and the C-17 can land there to unload the vehicles it could not drop.',
  setup(){const m=S.mission,tc=trBase();const s=trSpot(tc.x+3,tc.y+11,14,11,7);let af=null;if(s){af=mkBld('airfield',0,s.x+4,s.y,true);af.hp=bMaxHp(af);airfieldTick();m.af=af.id}
   const hp=trBld('helipad',0,tc.x-7,tc.y+3,3);if(hp){const h=mkUnit('theli',0,hp.x+1,hp.y+1);h.hp=uMaxHp(h);m.h=h.id;m.hp=hp.id}
   if(af){const c=mkUnit('c17',0,af.x+af.w/2,af.y+af.h+.5);c.hp=uMaxHp(c);m.c=c.id;for(let k=0;k<2;k++){const j=mkUnit('jet',0,af.x+af.w/2,af.y+af.h+.5);j.hp=uMaxHp(j)}}
   const ax=af?af.x-3:tc.x+2,ay=af?af.y+2:tc.y+8;trUnits(['marine','marine','marine','marine','marine','marine','mbt','mbt'],ax,ay);const a=trUnits(['apc','infantry','infantry','infantry','infantry'],tc.x+2,tc.y+7)[0];m.apc=a&&a.id;calcPop(P[0]);
   if(af)pings.push({x:bcx(af),y:bcy(af),t:S.t});toast('An airfield with a C-17 and two jets, a Helipad with a helicopter, and a personnel carrier with four infantrymen by the town centre.','good')},
  steps:[['Select the four infantrymen and tap the Personnel Carrier: they climb in. Drive it somewhere and press Set down to let them out.',m=>!!m.did.setdown],
   ['Select the six marines and the two tanks and tap the C-17 standing at the airfield. They go aboard: it holds 50 soldiers and 10 vehicles.',m=>{const c=ents.get(m.c);return !c||(c.cargo||[]).length>=8}],
   ['Select the C-17, send it away from the town, and over open ground press Airdrop. The soldiers and two vehicles come down by parachute.',m=>!ents.get(m.c)||!!m.did.airdrop],
   ['Select the Transport Helicopter on the Helipad and send it to any spot in the town. It sets down where you send it; it does not have to go back to the pad.',m=>{const h=ents.get(m.h);if(!h)return true;/* it has to take off first; then any landing counts, on open ground or on a pad or roof */if(!h.gnd)m.hup=1;return !!(m.hup&&h.gnd&&h.fl&&h.fl.st==='park')}],
   ['Tap the airfield and press Scramble all. The jets take off and patrol round the town.',m=>!ents.get(m.af)||!!m.did.scramble],
   ['Now press Land all on the airfield to bring them home.',m=>!ents.get(m.af)||!!m.did.landall]]},
 {id:'t9',n:'The Robotic age',o:TR_O({startAge:10}),
  intro:'Leaflet drops, woods as cover, and the Titan, a great war machine.',goal:'Follow the steps at the top of the screen.',outro:'You may only have one great machine at a time. Castles build the Juggernaut and factories the Landship and the Titan.',
  setup(){const m=S.mission,tc=trBase();const s=trSpot(tc.x+16,tc.y-8,3,3,0)||{x:tc.x+12,y:tc.y-6};m.fx=s.x+1;m.fy=s.y+1;
   for(const u of trUnits(['infantry','infantry','infantry'],m.fx,m.fy,1)){u.stance='pas';u.hp=Math.round(uMaxHp(u)*.6)}
   const pl=trAir('transport',tc.x+4,tc.y-3);pl.task={k:'move',x:tc.x+6,y:tc.y-2};
   trUnits(['infantry','infantry','robodog'],tc.x+2,tc.y+7);{const q=trSpot(tc.x+7,tc.y+3,2,2,0)||{x:tc.x+7,y:tc.y+3};const u=mkUnit('titan',0,q.x+.5,q.y+.5);u.hp=uMaxHp(u);u.stance='pas';calcPop(P[0])}trHuts(m,tc.x-2,tc.y+17,1);
   /* the nearest clump of trees */let bd=1e9;for(let y=3;y<H-3;y++)for(let x=3;x<W-3;x++){if(resT[y*W+x]===1||occ[y*W+x]||block[y*W+x]||ter[y*W+x]===1||ter[y*W+x]===2)continue;const n=woodAt(x,y);if(n<3)continue;const d=Math.hypot(x-m.hx,y-m.hy)+(n<5?12:0);if(d<bd){bd=d;m.wx=x;m.wy=y}}
   if(m.wx!=null)pings.push({x:m.wx,y:m.wy,t:S.t});pings.push({x:m.fx,y:m.fy,t:S.t});
   toast('A transport plane circles your town. Three enemy infantrymen stand to the north-east.','good',{x:m.fx,y:m.fy})},
  keep(m){for(const u of units)if(u.o===1&&isMil(u)&&u.task&&(u.task.k==='atk'||u.task.k==='attack'||u.task.k==='amove')){u.task=null;u.path=null}},
  steps:[['Select the transport plane, press Leaflet drop and tap the enemy infantrymen to the north-east. Up to three foot soldiers change sides.',m=>!!m.did.leaflet],
   ['Send your foot soldiers into the nearest trees. Among trees they take less damage from shooting, and when they stand still the enemy cannot see them.',()=>units.some(u=>u.o===0&&u.wd)],
   ['Select the Titan and tap the red practice hut to the south to flatten it.',m=>trHutsLeft(m)===0]]},
 {id:'t11',n:'Formations',o:TR_O({startAge:3}),
  intro:'Shield wall, pike square and the other shapes your soldiers can fight in.',goal:'Follow the steps at the top of the screen.',outro:'Each age has its own formations: columns and volley ranks with muskets, spread out and the armoured spearhead with tanks. A formation\'s bonus counts for soldiers standing with at least two others of it. A control group remembers its formation.',
  setup(){const m=S.mission,tc=trBase();trUnits(['longsword','longsword','longsword','longsword','longsword','longsword','pikeman','pikeman','pikeman','pikeman','archer','archer','archer','archer'],tc.x+2,tc.y+8);toast('Fourteen soldiers stand south of the town centre.','good')},
  steps:[['Select your soldiers (drag a box round them, or press the army button), press Form and choose Shield Wall. It halves arrows and shot from the front, but they march slower.',m=>!!m.did.form_shield],
   ['Now tap open ground. They march there and close up into the wall, facing the way they went.',()=>units.filter(u=>u.o===0&&u.fm&&u.fm.k==='shield'&&u.fm.ok).length>=3],
   ['Press Form again and choose Pike Square: the answer to a cavalry charge. Then tap the ground once more.',m=>!!m.did.form_square&&units.filter(u=>u.o===0&&u.fm&&u.fm.k==='square').length>=3],
   ['Press Form, then Face…, and tap a spot to one side. The formation turns where it stands.',m=>!!m.did.face]]},
 {id:'t12',n:'Field craft',o:TR_O(),
  intro:'Ambush, riding on tanks, Retreat, sappers, the Recovery Vehicle and the Army screen.',goal:'Follow the steps at the top of the screen.',outro:'There is more in the Defence tab: tank traps, barrage balloons, camouflage nets and the counter-battery radar. A shot-down pilot bails out: walk him to an airfield and he flies again.',
  setup(){const m=S.mission,tc=trBase();trUnits(['infantry','infantry','infantry','infantry'],tc.x+2,tc.y+7);const t=trUnits([now30(P[0],'tank')],tc.x+6,tc.y+7)[0];m.tk=t&&t.id;const sp=trUnits(['sapper'],tc.x-2,tc.y+7)[0];m.sp=sp&&sp.id;
   const w=trSpot(tc.x+14,tc.y+6,3,1,0);if(w){m.walls=[];for(let k=0;k<3;k++){const b=mkBld('wall',1,w.x+k,w.y,true);b.hp=bMaxHp(b);m.walls.push(b.id)}m.wx=w.x+1.5;m.wy=w.y+.5;pings.push({x:m.wx,y:m.wy,t:S.t})}
   const f=trBld('factory',0,tc.x-8,tc.y+2,3);if(f){const a=trUnits(['arv'],f.x+1,f.y+f.h+2)[0];const q=spotsNear({x:f.x+1,y:f.y+f.h+7},1,0)[0];if(a&&q)v30().wrecks.push({id:S.nid++,x:q.x,y:q.y,type:now30(P[0],'tank'),o:0,t:S.t,rank:1,xp:0})}
   toast('Four infantrymen, a battle tank and a sapper by the town centre; a Recovery Vehicle by the factory, with the wreck of a tank near it; a short enemy wall to the east.','good')},
  keep(m){for(const u of units)if(u.o===1&&isMil(u))kill(u,null,true)},
  steps:[['Select the four infantrymen and press Ambush. They hold their fire until an enemy comes within 4 tiles, then all open up at once. Beside trees or at night they cannot be seen.',m=>!!m.did.ambush],
   ['With the infantrymen still selected, press Ride a tank… and tap your tank (with a mouse, a right-click on the tank does the same). They climb on and ride with it (four to a tank). They jump off if it is hit, or when you press Dismount.',m=>!!m.did.ride||!ents.get(m.tk)],
   ['Select the tank and press Retreat. Whatever you have selected breaks off and runs for the town centre.',m=>!!m.did.retreat],
   ['Select the Sapper and order him to attack the enemy wall to the east. He stops 3 tiles short, digs for 16 seconds, and the wall comes down.',m=>!!m.did.sap||!ents.get(m.sp)||!(m.walls||[]).some(id=>ents.has(id))],
   ['The Recovery Vehicle by the factory works by itself: left alone it drives to the wreck, tows it to the factory, and the tank is rebuilt for half price. Wait for it.',m=>!!m.did.recover||!units.some(u=>u.o===0&&ud(u).arv)||!v30().wrecks.some(w=>w.o===0)],
   ['Press Army (on the orders panel, or the Y key). It lists your army by kind, your groups, your templates and your last battles.',m=>!!m.did.army]]}];
TRAIN.forEach(L=>{L.tick=m=>trTick(m,L);MISS.push({id:L.id,camp:1,n:L.n,d:L.goal,start(){startChapter(L)},tick(){const m=S.mission,r=L.tick(m);if(r==='win'){missionWin(L.outro);return true}objBar(r[0],r[1]);return false}})});
CAMPS.push({n:'Training Ground',sub:'Short practice lessons for the newest units, buildings and orders. Play them in any order; nothing can be lost.',c:TRAIN,free:1});
{const b=document.getElementById('trainBtn');if(b)b.onclick=()=>showCampaign(CAMPS.length-1)}
