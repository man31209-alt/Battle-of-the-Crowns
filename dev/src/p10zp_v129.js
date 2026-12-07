/* ================= v129 =================
   Helipad (helicopters are trained there), forward airstrip, C-17, armoured personnel carrier, medical and heavy-lift helicopters,
   air tanker, assault glider, observation balloon, hovercraft, minelayer; transport helicopters set down anywhere (fieldLand in
   p10zo_v128.js); pads on roofs and sea forts; Land all / Scramble all; nine control groups; looping routes; colour-blind colours.
   Landing sites are decided by airSite/padB (p10n_abil.js); who fits aboard what by liftRoom (p10zf_v120.js). */
Object.assign(U,{
 c17:{n:'C-17 Transport',hp:1100,atk:0,at:'p',rng:0,arm:[3,10],spd:3.3,los:12,cost:{wood:500,gold:1100},tm:70,ph:9,tag:'shp',rate:1,nav:1,air:1,lift:50,liftV:10,rwy:1,look:'galley',d:'A giant jet freighter: up to 50 soldiers and 10 vehicles. It loads on the ground at an airfield or forward airstrip. Land it at another one and press Set down to unload, or use Airdrop in the air to parachute the soldiers and two vehicles at a time.'},
 mheli:{n:'Medical Helicopter',hp:340,atk:0,at:'p',rng:0,arm:[2,8],spd:3,los:10,cost:{wood:180,gold:380},tm:32,ph:9,tag:'shp',rate:1,nav:1,air:1,lift:4,medic:1,fland:1,look:'galley',d:'Unarmed. Set it down near the fighting and it treats every wounded soldier within 5 tiles. It can also carry four men home.'},
 hheli:{n:'Heavy-Lift Helicopter',hp:520,atk:0,at:'p',rng:0,arm:[2,9],spd:2.6,los:10,cost:{wood:260,gold:520},tm:38,ph:9,tag:'shp',rate:1,nav:1,air:1,lift:10,liftV:1,liftX:1,fland:1,look:'galley',d:'Carries one vehicle or gun slung underneath, or ten soldiers, and sets them down anywhere.'},
 tanker:{n:'Air Tanker',hp:520,atk:0,at:'p',rng:0,arm:[2,8],spd:3.1,los:12,cost:{wood:300,gold:600},tm:44,ph:9,tag:'shp',rate:1,nav:1,air:1,tank:1,look:'galley',d:'Unarmed. Your aircraft and your allies\' aircraft flying within 5 tiles of it are refuelled in the air, so they can stay up.'},
 glider:{n:'Assault Glider',hp:160,atk:0,at:'p',rng:0,arm:[0,3],spd:2.6,los:8,cost:{wood:140},tm:16,ph:8,tag:'shp',rate:1,nav:1,air:1,lift:8,rwy:1,fland:1,glide:1,look:'galley',d:'Cheap and used once. Load eight soldiers at the airfield, send it anywhere over land, and it lands them there. The glider itself is left behind.'},
 balloon:{n:'Observation Balloon',hp:160,atk:0,at:'p',rng:0,arm:[0,3],spd:.8,los:17,cost:{wood:120,gold:80},tm:22,ph:6,tag:'shp',rate:1,nav:1,air:1,tether:1,look:'galley',d:'Slow and unarmed, but it sees a very long way. Your guns and artillery within 8 tiles of it shoot 2 tiles farther.'},
 apc:{n:'Armoured Personnel Carrier',hp:440,atk:8,at:'p',rng:5,arm:[7,22],spd:2.4,los:10,cost:{wood:140,gold:260},tm:28,ph:8,tag:'sie',rate:.5,bon:{inf:2,arc:2},gun:1,lift:8,look:'ram',d:'Carries eight soldiers under armour. Send soldiers to it to board, drive it where they are needed and use Set down. It fits in a C-17 as one vehicle when it is empty.'},
 hover:{n:'Hovercraft',hp:520,atk:8,at:'p',rng:5,arm:[4,14],spd:2.6,los:10,cost:{wood:260,gold:420},tm:36,ph:9,tag:'sie',rate:.5,bon:{inf:2,arc:2},gun:1,amph:1,hov:1,lift:10,liftV:4,look:'cog',d:'Rides over water and land alike, at full speed on both. Carries ten soldiers and four vehicles straight up the beach.'},
 minelayer:{n:'Minelayer',hp:380,atk:0,at:'p',rng:0,arm:[3,8],spd:1.9,los:9,cost:{wood:200,gold:160},tm:28,ph:7,tag:'shp',rate:1,nav:1,mlay:1,look:'cog',d:'Lays sea mines as it sails: use Lay mine and one is dropped where the ship is (it costs what a sea mine costs).'}});
Object.assign(B,{
 helipad:{n:'Helipad',w:2,h:2,hp:1200,cost:{wood:200,gold:150},tm:35,ph:9,los:6,train:['heli','theli','mheli','hheli'],hpad:1,d:'Helicopters are built here, and land here to refuel and be repaired. Build one wherever you want helicopters based; it needs no runway.'},
 fstrip:{n:'Forward Airstrip',w:2,h:2,hp:700,cost:{wood:160},tm:22,ph:7,los:6,airb:1,fstrip:1,any:1,nocap:1,d:'A cheap dirt runway you can lay near the front. Aircraft land, refuel and are repaired here, and a C-17 can load and unload. It builds no aircraft. It needs a clear run of ground along one side.'}});
U.theli.fland=1;U.theli.d='Carries six soldiers. Send soldiers to it to board, fly it anywhere over land, and it sets down where you send it. Use Set down to let them out.';
U.heli.d=(U.heli.d||'').replace('Airfield','Helipad');
Object.assign(VTOL,{mheli:1,hheli:1,balloon:1});
Object.assign(AIRFUEL,{c17:4050,mheli:4050,hheli:4050,tanker:8100});
Object.assign(AI120_ONLY,{c17:1,mheli:1,hheli:1,tanker:1,glider:1,balloon:1,apc:1,hover:1,minelayer:1});
B.airfield.train=B.airfield.train.filter(t=>t!=='heli'&&t!=='theli');B.airfield.train.push('glider','c17','tanker');
B.airfield.d='A whole air base in one building: hangars, control tower, apron and two runways laid out in front (the outlined ground must be clear). Builds aeroplanes, which land here on their own, two at a time. Helicopters are built at the Helipad.';
B.factory.train.push('apc');B.dock.train.push('hover','minelayer');B.workshop.train.push('balloon');
for(const [ph,l] of ERA_TRAIN.workshop)if(ph>=6)l.push('balloon');
/* the dock's era lists replace its plain list from the Renaissance on, so the new ships go into those too */for(const [ph,l] of ERA_TRAIN.dock)if(ph>=7)l.push('minelayer');{const top=ERA_TRAIN.dock[ERA_TRAIN.dock.length-1];if(top[0]<9)ERA_TRAIN.dock.push([9,top[1].concat('hover')])}
BUILD_TABS.mil.splice(BUILD_TABS.mil.indexOf('airfield')+1,0,'helipad','fstrip');
Object.assign(AB120,{
 airdrop:{n:'Airdrop',ic:'unload',cd:20,d:'Parachutes every soldier aboard, and two vehicles, onto the ground below. The other vehicles need a runway.'},
 laymine:{n:'Lay mine',ic:'amove',cd:10,d:'Drops a sea mine where the ship is. Costs the same as building one.'}});
{const a0=abils121;abils121=function(u,out){a0(u,out);const d=ud(u);if(d.rwy&&d.lift&&!d.glide)out.push('airdrop');if(d.mlay)out.push('laymine')}}
function airdrop129(u){const me=u.o===0&&!P[0].ai,ids=(u.cargo||[]).filter(id=>ents.has(id));if(!ids.length){if(me)toast('Nobody aboard.','bad');return false}
 if(u.gnd||(u.alt!=null&&u.alt<1)){if(me)toast('An airdrop is made from the air. On the ground, use Set down.','bad');return false}
 const sp=landSpots(u,ids.length+24).filter(q=>ter[(q.y|0)*W+(q.x|0)]!==2).slice(0,ids.length);if(!sp.length){if(me)toast('No open ground below to drop on.','bad');return false}
 let nv=0,k=0;const keep=[];for(const id of ids){const c=ents.get(id);if(isVehT(c)&&nv>=2){keep.push(id);continue}if(isVehT(c))nv++;const q=sp[k++%sp.length];c.gar=0;c.x=q.x;c.y=q.y;c.path=null;c.task=null;c.drop=S.t+1.6;fx.push({k:'chute',x:q.x,y:q.y,t:0,life:1.6})}
 u.cargo=keep;if(me){sfx('ackS');panelDirty=true;if(keep.length)toast(keep.length+' vehicle'+(keep.length>1?'s':'')+' still aboard: drop again in 20 seconds, or land.')}return true}
const isVehT=c=>ud(c).tag==='sie'||c.type==='motorbike';
function layMine129(u){const me=u.o===0&&!P[0].ai,p=P[u.o],c=costOf(p,B.seamine.cost,'b','smine');let at=null;const x0=u.x|0,y0=u.y|0;
 for(const [dx,dy] of [[0,0],[1,0],[-1,0],[0,1],[0,-1]]){const x=x0+dx,y=y0+dy;if(x<1||y<1||x>=W-1||y>=H-1)continue;if(canPlace('seamine',x,y,u.o,false)){at=[x,y];break}}
 if(!at){if(me)toast('No room for a mine here: mines need a tile of open water between them.','bad');return false}if(!afford(p,c)){if(me)toast('Not enough to lay a mine.','bad');return false}
 pay(p,c);const b=mkBld('seamine',u.o,at[0],at[1],true);b.hp=B.seamine.hp;if(me)sfx('ackS');fx.push({k:'ring',x:at[0]+.5,y:at[1]+.5,t:0,life:.6,c:'#9fd0ff'});return true}
{const c0=cast120;cast120=function(u,k,x,y){const me=u.o===0&&!P[0].ai;
 if(k==='airdrop'||k==='laymine'){if(cd120(u,k)>0)return false;const r=k==='airdrop'?airdrop129(u):layMine129(u);if(r){setCd(u,k);if(u.o===0&&S.mission&&S.mission.did)S.mission.did[k]=1}return r}
 if(k==='setdown'&&ud(u).rwy&&!u.gnd&&(u.cargo||[]).length){if(me)toast(ud(u).glide?'The glider lets its men out when it lands. Send it where you want them.':'Land at an airfield or airstrip to unload, or use Airdrop.','bad');return false}
 return c0(u,k,x,y)}}
/* ---- once a second ---- */
function v129Tick(){if(!S||S.editor)return;
 for(const u of units.slice()){if(u.dead||u.gar)continue;const d=ud(u);
  if(d.glide&&u.gnd&&u.fl&&u.fl.fld&&u.fl.st==='park'){/* down: everybody out, and the glider has done its work */const ids=(u.cargo||[]).slice(),o=u.o;if(ids.length&&unloadShip(u)===false){/* no room round about: they climb out where the glider stands, if that is still open ground; if not, the glider waits and tries again */const gi=(u.y|0)*W+(u.x|0);if(block[gi]||ter[gi]===1||ter[gi]===4)continue;for(const id of ids){const c=ents.get(id);if(c&&c.gar===u.id){c.gar=0;c.x=u.x;c.y=u.y;c.path=null;c.task=null}}}fx.push({k:'dust',x:u.x,y:u.y,t:0,life:1,s:1.4});
   if(P[o].ai){let T=null,bd=30;for(const b of blds){if(!isEnemy(o,b.o)||b.dead||B[b.type].flat||B[b.type].wall)continue;const dd=Math.hypot(bcx(b)-u.x,bcy(b)-u.y);if(dd<bd){bd=dd;T=b}}if(T&&!peaceO(o))for(const id of ids){const c=ents.get(id);if(c&&!c.gar){p129wave(o,id);c.task={k:'atk',id:T.id,wave:1};c.path=null}}}
   u.cargo=[];kill(u,null,true);continue}
  if(d.medic&&u.gnd){/* v130: on a hospital roof it treats twice as fast and 7 tiles out */const hb=u.fl&&ents.get(u.fl.b),hos=hb&&hb.k==='b'&&hb.type==='temple'?1:0,mr=hos?7:5;for(const f of units){if(f.gar||f.dead||f.air||isEnemy(u.o,f.o)||f.o<0)continue;const t=ud(f).tag;if(t==='sie'||t==='shp'||t==='trd')continue;if(Math.abs(f.x-u.x)>mr||Math.abs(f.y-u.y)>mr)continue;const mx=uMaxHp(f);if(f.hp<mx){f.hp=Math.min(mx,f.hp+Math.max(3,mx*.04)*(hos?2:1));if(Math.random()<.35)fx.push({k:'ring',x:f.x,y:f.y,t:0,life:.5,c:'#7ae87a'})}}}
  if(d.tank&&!u.gnd&&!u.fl){for(const f of units){if(f===u||!f.air||f.gnd||f.dead||f.fl||isEnemy(u.o,f.o)||ud(f).tank)continue;const fm=AIRFUEL[f.type];if(!fm||f.fuel==null||f.fuel>fm*.9)continue;if(Math.abs(f.x-u.x)>5||Math.abs(f.y-u.y)>5)continue;f.fuel=fm;fx.push({k:'ring',x:f.x,y:f.y,t:0,life:.6,c:'#ffd24a'});
    /* it was on its way home only for fuel: back to work */if(f.rtb&&f.hp>=uMaxHp(f)*.35&&f.task&&f.task.rtb){f.rtb=0;f.task=f.back||null;f.back=null;f.path=null}}}
  if(d.tether){for(const f of units){if(f.o!==u.o||f.gar||f.air||f.nav)continue;if(!(ARTY[f.type]||ud(f).gun&&ud(f).tag==='sie'))continue;if(Math.abs(f.x-u.x)<=8&&Math.abs(f.y-u.y)<=8)f.obs=S.t+2.2}}}
 if(S.tick%100===3)for(const p of P){if(!p.ai||p.alive===false||trHold(p.i))continue;ai129p(p)}
 routeTick()}
function p129wave(o,id){const ai=P[o].ai;if(ai&&ai.waves)ai.waves.add(id)}
{const r0=uRng;uRng=function(u){const r=r0(u);return r&&u.obs>S.t?r+2:r}}
/* ---- Land all / Scramble all on an airfield, helipad or airstrip ---- */
const airBld=b=>isAirB(b)||!!B[b.type].hpad;
function landAll(b){let n=0;for(const u of units){if(u.o!==b.o||!u.air||u.dead||u.gar||u.gnd||u.fl||ud(u).tether||ud(u).glide)continue;if(airHome(u)!==b)continue;u.plb=0;u.pl=null;u.back=null;u.orb=null;u.rt9=null;u.rtb=1;u.task={k:'move',x:bcx(b),y:bcy(b),rtb:1};u.path=null;n++}return n}
function scrambleAll(b){let n=0;for(const u of units){if(u.o!==b.o||!u.air||u.dead||u.gar||!u.fl||u.fl.b!==b.id||u.fl.st!=='park'||u.task)continue;const d=ud(u);if(d.fland||d.tether||d.lift||!d.atk)continue;const a=n*1.3;u.task={k:'move',x:clamp(bcx(b)+Math.cos(a)*5,1,W-1),y:clamp(bcy(b)+Math.sin(a)*5,1,H-1),plb:1};u.path=null;n++}return n}
{const p0=v121Panel;v121Panel=function(b){let [html,sig]=p0(b);if(b.o===0&&b.built>=1&&airBld(b)){let up=0,dn=0;for(const u of units){if(u.o!==0||!u.air||u.dead||u.gar)continue;if(u.fl&&u.fl.b===b.id&&u.fl.st==='park'){if(ud(u).atk&&!ud(u).lift)dn++}else if(!u.gnd&&!u.fl&&!ud(u).tether&&!ud(u).glide&&airHome(u)===b)up++}
  html+=btn('v120:scramble','amove','Scramble all',null,dn>0,'',dn+' parked')+btn('v120:landall','unload','Land all',null,up>0,'',up+' flying');sig+='A'+up+'.'+dn}return [html,sig]};
 const a0=v121Act;v121Act=function(k,arg,s){const b=s.es.find(e=>e.k==='b');
  if(k==='scramble'&&b){const n=scrambleAll(b);if(n&&S.mission&&S.mission.did)S.mission.did.scramble=1;toast(n?n+' aircraft taking off to patrol.':'No armed aircraft parked here.',n?'':'bad');lastSig='';return true}
  if(k==='landall'&&b){const n=landAll(b);if(n&&S.mission&&S.mission.did)S.mission.did.landall=1;toast(n?n+' aircraft coming in to land.':'None of this field\'s aircraft are in the air.',n?'':'bad');lastSig='';return true}
  if(k==='loop'){routeLoop(s.es.filter(u=>u.k==='u'&&u.o===0));lastSig='';return true}
  return a0(k,arg,s)}}
/* ---- a route that repeats: with Queue orders on, the points you tapped are walked round and round ---- */
function routeLoop(us){const on=us.some(u=>u.rt9);if(on){for(const u of us)u.rt9=null;toast('Route stopped: they finish the leg they are on.');return}let n=0;
 for(const u of us){const q=(u.oq||[]).filter(e=>!e.hu&&!e.hb&&e.x!=null);const pts=[];if(u.task&&u.task.k==='move')pts.push({x:u.task.x,y:u.task.y});for(const e of q)pts.push({x:e.x,y:e.y});if(pts.length<2)continue;pts.unshift({x:u.x,y:u.y});u.rt9={p:pts.slice(0,9),i:1};u.oq=[];u.task={k:'move',x:pts[1].x,y:pts[1].y,rt9:1};u.path=null;n++}
 toast(n?'Route set: they go round it until you give another order.':'Give at least two move orders with Queue orders on first, then press Loop route.',n?'good':'bad')}
function routeTick(){for(const u of units){const r=u.rt9;if(!r)continue;if(u.dead||u.gar||!r.p||r.p.length<2){u.rt9=null;continue}if(u.task){if(!u.task.rt9&&!u.task.auto&&!u.task.rtb)u.rt9=null;continue}if(u.fl&&!u.gnd)continue;r.i=(r.i+1)%r.p.length;const q=r.p[r.i];u.task={k:'move',x:q.x,y:q.y,rt9:1};u.path=null}}
{const b0=v120UnitBtns;v120UnitBtns=function(es){let [html,sig]=b0(es);const us=es.filter(u=>u.k==='u'&&u.o===0);if(us.length){const on=us.some(u=>u.rt9),can=on||us.some(u=>(u.oq||[]).length>0);if(can){html+=btn('v120:loop','patrol',on?'Stop route':'Loop route',null,true,on?'ok':'');sig+=on?'R':'r'}}return [html,sig]}}
/* ---- pads painted on roofs and sea forts from the Modern age ---- */
function V129DRAW(cull,showAll){if(!S||S.editor)return;for(const b of blds){if(b.built<1||b.dead||B[b.type].hpad||!padB(b))continue;if(!showAll&&b.o!==0&&!vis[b.y*W+b.x])continue;const hgt=b.type==='seafort'?.9:b.type==='castle'?1.7:1.5,p=PJ(b.x+b.w/2,b.y+b.h/2,hgt);if(!cull(p[0],p[1],0))continue;
  ctx.save();ctx.globalAlpha=.85;ctx.strokeStyle='#f4f4ee';ctx.lineWidth=1.3;ctx.beginPath();ctx.ellipse(p[0],p[1],11,5.5,0,0,7);ctx.fillStyle='rgba(60,64,70,.7)';ctx.fill();ctx.stroke();ctx.fillStyle='#f4f4ee';ctx.fillRect(p[0]-3.4,p[1]-2.6,1.4,5.2);ctx.fillRect(p[0]+2,p[1]-2.6,1.4,5.2);ctx.fillRect(p[0]-3.4,p[1]-.6,6.8,1.2);ctx.restore()}}
/* ---- computer players ---- */
function ai129p(p){const ai=p.ai,o=p.i,d=ai.diff,v=ai.v129||(ai.v129={n:o});v.n++;const tc=blds.find(b=>b.o===o&&(b.type==='tc'||b.type==='castle')&&b.built>=1);if(!tc)return;
 const my=units.filter(u=>u.o===o&&!u.dead&&!u.gar),war=!peaceO(o),sea=!!ai.overseas;
 const cnt=t=>{let n=0;for(const u of units)if(u.o===o&&u.type===t)n++;for(const b of blds)if(b.o===o&&b.queue)for(const q of b.queue)if(q.u===t)n++;return n};
 const nb=t=>{let n=0;for(const b of blds)if(b.o===o&&b.type===t&&!b.dead)n++;return n};
 const train=(ut,max)=>{const D=U[ut];if(!D||D.ph>p.phase||ai.saving||p.popCap-p.pop<2||cnt(ut)>=max)return false;const b=blds.find(b=>b.o===o&&b.built>=1&&b.queue&&b.queue.length<2&&trainList(b).indexOf(ut)>=0);if(!b||!unitOk(p,ut,b))return false;const c=costOf(p,D.cost,'u',ut);if(!afford(p,c)||!aiSpare(p,c,1.3))return false;pay(p,c);b.queue.push({u:ut,p:0});return true};
 if(v.n%3===1){if(p.phase>=9&&nb('airfield')&&!nb('helipad')&&aiSpare(p,B.helipad.cost,1.5))aiBuild(p,'helipad',bcx(tc),bcy(tc),5,16);
  else if(d>=1&&p.phase>=7&&nb('airfield')&&!nb('fstrip')&&aiSpare(p,B.fstrip.cost,2)){/* a strip part of the way to the nearest enemy, if he is far off */let T=null,bd=1e9;for(const b of blds){if(!isEnemy(o,b.o)||b.type!=='tc')continue;const dd=Math.hypot(bcx(b)-bcx(tc),bcy(b)-bcy(tc));if(dd<bd){bd=dd;T=b}}if(T&&bd>55){const k=.38;aiBuild(p,'fstrip',Math.round(bcx(tc)+(bcx(T)-bcx(tc))*k),Math.round(bcy(tc)+(bcy(T)-bcy(tc))*k),0,9)}}}
 if(v.n%2===0){const planes=my.filter(u=>u.air&&ud(u).atk).length;
  (p.phase>=9&&d>=1&&train('mheli',1))||(p.phase===8&&d>=1&&train('glider',1))||(d>=1&&train('apc',d))||(p.phase>=6&&p.phase<9&&train('balloon',1))||(d>=2&&train('hheli',1))||(d>=2&&planes>=4&&train('tanker',1))||(d>=2&&p.res.gold>2600&&train('c17',1))||(sea&&d>=1&&train('hover',1))||(sea&&p.phase>=7&&train('minelayer',1))}
 for(const u of my){const D=ud(u);
  if(D.medic){/* fly to where our wounded are and sit down among them */if(u.task||(u.fl&&u.fl.st!=='park')||u.hp<uMaxHp(u)*.5)continue;let bx=0,by=0,n=0;for(const f of my){if(f.air||f.nav||ud(f).tag==='sie')continue;if(f.hp<uMaxHp(f)*.6){bx+=f.x;by+=f.y;n++}}if(n>=3){bx/=n;by/=n;if(Math.hypot(bx-u.x,by-u.y)>6){u.task={k:'move',x:bx,y:by};u.path=null}}continue}
  if(D.tether){if(u.task)continue;let bx=0,by=0,n=0;for(const f of my)if(ARTY[f.type]){bx+=f.x;by+=f.y;n++}if(n){bx/=n;by/=n;if(Math.hypot(bx-u.x,by-u.y)>7){u.task={k:'move',x:bx,y:by};u.path=null}}continue}
  if(D.mlay){if(u.task||!war)continue;const mines=blds.filter(b=>b.o===o&&B[b.type].smine).length;if(mines>=6+d*3)continue;if(u.ml9&&Math.hypot(u.ml9.x-u.x,u.ml9.y-u.y)<1.6){cast120(u,'laymine');u.ml9=null;continue}
   const dk=blds.find(b=>b.o===o&&b.type==='dock'&&b.built>=1);if(!dk)continue;for(let k=0;k<14;k++){const a=Math.random()*6.283,r=5+Math.random()*7,x=Math.round(bcx(dk)+Math.cos(a)*r),y=Math.round(bcy(dk)+Math.sin(a)*r);if(x<2||y<2||x>=W-2||y>=H-2)continue;if(ter[y*W+x]!==1||!canPlace('seamine',x,y,o,false))continue;u.ml9={x:x+.5,y:y+.5};u.task={k:'move',x:x+.5,y:y+.5};u.path=null;break}continue}}}
/* ---- nine control groups: 1-3 on the buttons, 4-9 on the keyboard (Ctrl+number saves, number selects) ---- */
{const g0=groupIds;groupIds=function(g){if(!S.groups)S.groups=[[],[],[]];while(S.groups.length<=g)S.groups.push([]);return g0(g)};
 const s0=saveGroup;saveGroup=function(g){if(S&&S.groups)while(S.groups.length<=g)S.groups.push([]);return s0(g)}}
/* ---- colour-blind team colours (Settings) ---- */
const PCOL_CB=['#0072b2','#e69f00','#cc79a7','#f0e442','#56b4e9','#ffffff','#1a1a1a','#d55e00'];let colLast=null;
{const a0=applyColors;applyColors=function(o){colLast=o;a0(o);if(SETS.cb)for(let i=0;i<PCOL.length;i++)PCOL[i]=PCOL_CB[i%PCOL_CB.length];sprC.clear();uC.clear();aC.clear();artC.clear();if(typeof farmC!=='undefined')farmC.clear();if(typeof PORT!=='undefined')PORT.clear()}}
{const s0=showSets;showSets=function(){s0();const on=SETS.cb?1:0;$('#setList').insertAdjacentHTML('beforeend','<h3>Team colours</h3><div class="seg wrap">'+[[0,'Normal'],[1,'Colour-blind friendly']].map(([v,t])=>`<button data-cb="${v}" class="${on===v?'on':''}">${t}</button>`).join('')+'</div><p class="sub">Colour-blind friendly gives each side a colour that stays easy to tell apart: blue, orange, pink, yellow.</p>');
  $('#setList').querySelectorAll('[data-cb]').forEach(b=>b.onclick=()=>{SETS.cb=+b.dataset.cb;applySets();applyColors(colLast);if(typeof miniDirty!=='undefined')miniDirty=true;lastSig='';panelDirty=true;showSets()})};
 for(const id of ['#setBtn','#setBtn2']){const b=$(id);if(b)b.onclick=()=>showSets()}}
/* number keys: 1-9 select a group (twice: jump to it), Shift+number saves the selection as that group */
addEventListener('keydown',e=>{if(!running||paused||!S||S.editor||e.ctrlKey||e.metaKey||e.altKey)return;const t=e.target&&e.target.tagName;if(t==='INPUT'||t==='TEXTAREA')return;const m=/^Digit([1-9])$/.exec(e.code||'');if(!m)return;if([...document.querySelectorAll('.screen')].some(x=>!x.hidden))return;const g=+m[1]-1;e.preventDefault();if(e.shiftKey)saveGroup(g);else tapGroup(g)});
Object.assign(AIRALT,{c17:104,tanker:100,mheli:66,hheli:72,glider:84,balloon:112});
