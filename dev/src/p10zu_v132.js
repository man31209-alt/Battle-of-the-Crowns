/* ===== v132: the Moon and Mars at full size, the colony build menu, fourteen more colony buildings and the Astronaut =====
   The world size and the ground pictures are in p10zs_space.js (spaceEmbed, spGenWorld, spPaint, spUse); the menu is spMenu/spTabN there.
   Here: the new buildings and unit, what they do once a second (sp132), the missile battery, the radar, the computer's use of them, and lesson t15. */
Object.assign(U,{
 astro:{n:'Astronaut',hp:70,atk:3,at:'m',rng:0,arm:[1,3],spd:1.45,los:7,cost:{food:90,gold:60},tm:14,ph:9,tag:'trd',cit:1,rate:1.6,sp:1,spw:1,hum:1,gm:1.45,bk:1.1,look:'villager',d:'A human colony worker. On the Moon and Mars an Astronaut builds and mines half as fast again as a Worker Robot, but is far easier to kill. Goes by rocket, and is healed at a Med Bay.'}});
U.wbot.spw=1;U.trooper.hum=1;
Object.assign(B,{
 regmine:{n:'Regolith Mine',w:2,h:2,hp:1100,cost:{wood:180,gold:160},tm:40,ph:9,los:4,sp:2,any:1,rmine:1,d:'Digs stone, gold and iron out of the ground by itself, slowly, and sends them straight to your treasury. Needs power. Four to a world.'},
 icedrill:{n:'Ice Drill',w:2,h:2,hp:900,cost:{wood:140,gold:140},tm:35,ph:9,los:4,sp:2,any:1,idrill:1,d:'Brings up ice by itself: rocket fuel for launches from this world, with nobody sent to dig. Needs power. Stops when 300 is in store.'},
 cstore:{n:'Colony Storehouse',w:2,h:2,hp:1200,cost:{wood:160,stone:80},tm:30,ph:9,los:4,sp:2,any:1,drop:['he3','stone','gold','iron','ice'],cst:1,d:'Another place to bring in everything that is mined. Each one lets a rocket home carry 150 more Helium-3: 300 without, 750 with three.'},
 splab:{n:'Research Lab',w:3,h:3,hp:1300,cost:{wood:250,gold:350},tm:55,ph:9,los:5,sp:2,any:1,lab:1,d:'While it has power, everything you research, on any world, is 10% quicker. Up to three labs count.'},
 reactor:{n:'Reactor',w:3,h:3,hp:1600,cost:{wood:300,stone:300,gold:500},tm:70,ph:9,los:5,sp:2,any:1,react:12,nopw:1,d:'Powers twelve colony buildings, as much as three Solar Arrays, and keeps going through the night on the Moon and the dust storms of Mars.'},
 medbay:{n:'Med Bay',w:2,h:2,hp:900,cost:{wood:150,gold:150},tm:35,ph:9,los:5,sp:2,any:1,med:1,d:'Heals Space Troopers and Astronauts close by, as the Rover Garage mends machines. Needs power.'},
 spbeacon:{n:'Landing Beacon',w:1,h:1,hp:500,cost:{wood:60,gold:90},tm:20,ph:9,los:6,sp:2,any:1,bcn:1,nopw:1,d:'Rockets to this world come down beside it by themselves, with no Launch Pad needed, and enemy landing guns miss twice as often. A rocket still needs a Launch Pad to fly home.'},
 sptrack:{n:'Paved Track',w:1,h:1,hp:250,cost:{stone:3},tm:3,ph:9,los:0,flat:1,road:1,any:1,nocap:1,sp:2,nopw:1,d:'A colony road: units move 35% faster on it, and choose it when finding their way. Drag to lay.'},
 spbarracks:{n:'Trooper Barracks',w:3,h:3,hp:1500,cost:{wood:220,stone:120,gold:150},tm:50,ph:9,los:6,sp:2,any:1,train:['trooper','astro'],cpop:4,d:'Trains Space Troopers and Astronauts on the spot, and houses 4.'},
 robotworks:{n:'Robot Works',w:3,h:3,hp:1500,cost:{wood:260,gold:260},tm:55,ph:9,los:6,sp:2,any:1,train:['wbot','rover','robot','robodog'],rwk:1,d:'Builds Worker Robots, Armed Rovers, war robots and robot dogs, a third quicker than the Habitat Dome.'},
 spwall:{n:'Colony Wall',w:1,h:1,hp:2000,cost:{stone:6},tm:6,ph:9,los:2,wall:1,any:1,nocap:1,sp:2,nopw:1,d:'A wall round a colony. Drag to lay.'},
 spgate:{n:'Airlock Gate',w:3,h:1,hp:3600,cost:{stone:80,gold:40},tm:22,ph:9,los:4,wall:1,gate:1,any:1,nocap:1,sp:2,nopw:1,d:'A gate three wall pieces long. Your own side and your allies pass through; the enemy has to break it down.'},
 spmissile:{n:'Missile Battery',w:2,h:2,hp:1400,cost:{stone:200,gold:350},tm:50,ph:9,los:8,sp:2,any:1,mbat:1,d:'Fires a missile every eight seconds at enemy ground units and buildings up to 15 tiles away. A long reach, but slow: Laser Turrets are better close in. Needs power.'},
 spradar:{n:'Radar Dish',w:2,h:2,hp:900,cost:{wood:150,gold:200},tm:40,ph:9,los:18,sp:2,any:1,rdr:1,d:'Sees a long way, and warns you of every enemy rocket bound for this world and shows where it will come down. Needs power.'}});
B.spgatev=Object.assign({},B.spgate,{w:1,h:3,hidden:1,rot:'spgate'});
B.hab.train.splice(1,0,'astro');
B.hab.d='The heart of a colony. Trains robots, astronauts, troopers and rovers, takes in what is mined, and houses 10. Holed below 40% health it houses nobody until it is repaired.';
if(typeof AI120_ONLY!=='undefined')AI120_ONLY.astro=1;
/* astronauts are trained at the town centre on Earth too, beside the Worker Robot */
{const t0=trainList;trainList=function(b){const l=t0(b);if(b.type==='tc'&&l.indexOf('wbot')>=0&&l.indexOf('astro')<0)l.push('astro');return l}}
/* the airlock gate has its own painting */
{const g0=gateName;gateName=function(b){return B[b.type].sp?'b_spgate':g0(b)}}
const SP_RMINE=4;
const spCount=(o,k,f)=>{let n=0;for(const b of blds)if(b.o===o&&!b.dead&&B[b.type][f]&&wAt(b.x,b.y)===k)n++;return n};
{const c0=v120Place;v120Place=function(t,x,y,o){if(B[t].rmine&&spOn()&&spCount(o,wAt(x,y),'rmine')>=SP_RMINE)return false;return c0(t,x,y,o)};const w0=v120Why;v120Why=function(t,x,y){if(B[t].rmine&&spOn()&&spCount(0,wAt(x,y),'rmine')>=SP_RMINE)return 'four Regolith Mines to a world is the most the ground will bear';return w0(t,x,y)}}
/* a Landing Beacon of the rocket's owner close to where it comes down */
function spBcnNear(o,x,y){for(const b of blds)if(b.o===o&&B[b.type].bcn&&b.built>=1&&!b.dead&&Math.hypot(b.x+.5-x,b.y+.5-y)<5)return true;return false}
/* ---- once a second ---- */
const SP_MRNG=15,SP_MCD=8;
function spMslTarget(b){const k=wAt(b.x,b.y),cx=b.x+b.w/2,cy=b.y+b.h/2;let best=null,bs=1e9;
 for(const u of units){if(u.dead||u.gar||u.air||!isEnemy(b.o,u.o)||u.w0!==k||(u.hid>S.t))continue;const d=Math.hypot(u.x-cx,u.y-cy);if(d<=SP_MRNG&&d<bs){bs=d;best={x:u.x,y:u.y}}}
 for(const e of blds){if(e.dead||!isEnemy(b.o,e.o)||B[e.type].flat||wAt(e.x,e.y)!==k)continue;const d=rectDist(cx,cy,e.x,e.y,e.w,e.h)+(B[e.type].wall?6:2);if(d-(B[e.type].wall?6:2)<=SP_MRNG&&d<bs){bs=d;best={x:e.x+e.w/2,y:e.y+e.h/2}}}return best}
function sp132(){const sp=S.space,labs={};
 for(const b of blds){if(b.dead||b.built<1)continue;const d=B[b.type];if(d.sp!==2)continue;const k=wAt(b.x,b.y);if(k<1||k===SP_VOID)continue;const p=P[b.o];if(!p||p.alive===false)continue;const on=!b.npw;
  if(d.rmine){if(on){p.res.stone=(p.res.stone||0)+.6;p.res.gold=(p.res.gold||0)+.3;p.res.iron=(p.res.iron||0)+.15}}
  else if(d.idrill){if(on){const st=spSt(b.o);if((st.ice[k]||0)<300)st.ice[k]=Math.min(300,(st.ice[k]||0)+(k===3?1:.5))}}
  else if(d.lab){if(on)labs[b.o]=(labs[b.o]||0)+1}
  else if(d.med){if(on)for(const u of units){if(u.dead||u.gar||u.o!==b.o||!U[u.type].hum)continue;const m=uMaxHp(u);if(u.hp>=m||rectDist(u.x,u.y,b.x,b.y,b.w,b.h)>6)continue;u.hp=Math.min(m,u.hp+10)}}
  else if(d.rwk){if(on&&b.queue&&b.queue.length&&b.queue[0].u&&b.queue[0].p>0)b.queue[0].p+=.33}
  else if(d.mbat){if(on&&!peaceO(b.o)&&(b.mT||0)<=S.t){const t=spMslTarget(b);if(t){const cx=b.x+b.w/2,cy=b.y+b.h/2,dur=1+Math.hypot(t.x-cx,t.y-cy)*.1;(sp.ms||(sp.ms=[])).push({o:b.o,x0:cx,y0:cy,x:t.x,y:t.y,t0:S.t,t:S.t+dur});b.mT=S.t+SP_MCD;b.mF=S.t;sfx('boom',cx,cy)}}}}
 for(const o in labs){const n=Math.min(3,labs[o]);for(const b of blds)if(b.o===+o&&!b.dead&&b.queue&&b.queue.length&&b.queue[0].t&&b.queue[0].p>0)b.queue[0].p+=.1*n}
 /* radar: enemy rockets bound for a world where it stands */
 for(const f of sp.fl){if(f.dn||f.pod||f.k1<1)continue;/* f.rd holds one bit per owner already warned, so a dish that gets its power back still sees a rocket on its way */const seen={};for(const b of blds){if(!B[b.type].rdr||b.dead||b.built<1||b.npw||seen[b.o]||((f.rd|0)>>b.o&1)||!isEnemy(b.o,f.o)||wAt(b.x,b.y)!==f.k1)continue;seen[b.o]=1;f.rd=(f.rd|0)|(1<<b.o);
   if(b.o===0&&!P[0].ai&&!S.spectate){for(let y=(f.y1|0)-5;y<=(f.y1|0)+5;y++)for(let x=(f.x1|0)-5;x<=(f.x1|0)+5;x++)if(x>=0&&y>=0&&x<W&&y<H&&wAt(x,y)===f.k1)explored[y*W+x]=1;f.spy=1;toast('Radar on '+wName(f.k1)+': a rocket of the '+P[f.o].civN+' is coming in, '+Math.max(1,Math.ceil(f.t0+f.dur-S.t))+' seconds out. Tap to see where it will land.','bad',{x:f.x1,y:f.y1})}
   else if(P[b.o].ai&&!peaceO(b.o)){/* the computer sends its guard to meet the landing */for(const u of units)if(u.o===b.o&&!u.dead&&!u.gar&&u.w0===f.k1&&isMil(u)&&(!u.task||u.task.k==='amove')){u.task={k:'amove',x:f.x1,y:f.y1};u.path=null}}}}
 /* missiles in flight */
 if(sp.ms&&sp.ms.length)sp.ms=sp.ms.filter(m=>{if(S.t<m.t)return true;spMslHit(m);return false})}
function spMslHit(m){if(spShield(m.o,m.x,m.y))return;fx.push({k:'boom',x:m.x,y:m.y,t:0,life:.9,s:1.8});sfx('boom',m.x,m.y);const k=wAt(m.x,m.y);
 for(const u of units.slice()){if(u.dead||u.gar||u.air||!isEnemy(m.o,u.o)||u.w0!==k||Math.hypot(u.x-m.x,u.y-m.y)>1.8)continue;hit(u,110,m.o,0)}
 for(const b of blds.slice()){if(b.dead||!isEnemy(m.o,b.o)||B[b.type].flat||rectDist(m.x,m.y,b.x,b.y,b.w,b.h)>1.2)continue;hit(b,300,m.o,0)}}
{const s0=spSecond;spSecond=function(){s0();try{sp132()}catch(e){if(!sp132.err){sp132.err=1;console.error(e)}}}}
/* missiles are settled every second but must land on time: between the seconds they are only drawn */
{const d0=V131DRAW;V131DRAW=function(cull,showAll){const r=d0(cull,showAll);if(spOn()&&!S.editor&&S.space.ms)for(const m of S.space.ms){const q=clamp((S.t-m.t0)/(m.t-m.t0),0,1),x=m.x0+(m.x-m.x0)*q,y=m.y0+(m.y-m.y0)*q;if(wAt(x,y)!==(S.space.view|0))continue;if(!showAll&&m.o!==0&&!vis[(y|0)*W+(x|0)])continue;const z=18+Math.sin(q*Math.PI)*70,p=PJ(x,y,z);if(!cull(p[0],p[1],80))continue;const q0=Math.max(0,q-.08),x0=m.x0+(m.x-m.x0)*q0,y0=m.y0+(m.y-m.y0)*q0,p0=PJ(x0,y0,18+Math.sin(q0*Math.PI)*70);ctx.save();ctx.lineCap='round';ctx.strokeStyle='rgba(255,220,170,.55)';ctx.lineWidth=3.5;ctx.beginPath();ctx.moveTo(p0[0],p0[1]);ctx.lineTo(p[0],p[1]);ctx.stroke();ctx.fillStyle='#fff3d8';ctx.beginPath();ctx.arc(p[0],p[1],2.6,0,7);ctx.fill();ctx.fillStyle='rgba(255,150,60,.8)';ctx.beginPath();ctx.arc(p0[0],p0[1],2,0,7);ctx.fill();ctx.restore()}return r}}
/* ---- panel lines for the new buildings ---- */
{const p0=v121Panel;v121Panel=function(b){let [html,sig]=p0(b);if(!spOn()||b.o!==0||b.built<1)return [html,sig];const d=B[b.type];if(d.sp!==2)return [html,sig];const k=wAt(b.x,b.y),st=spSt(0),off=b.npw?' No power: it stands idle.':'';
  if(d.rmine){html+='<div class="hint">Digging: about 36 stone, 18 gold and 9 iron a minute, straight to your treasury.'+off+'</div>';sig+='RM'+(b.npw?1:0)}
  else if(d.idrill){const ic=Math.floor(st.ice[k]||0);html+='<div class="hint">Ice in store on '+wName(k)+': '+ic+' of 300. A launch from here uses '+SP_ICE+'.'+off+'</div>';sig+='ID'+ic+(b.npw?1:0)}
  else if(d.cst){html+='<div class="hint">A rocket home from '+wName(k)+' now carries up to '+spHeCap(0,k)+' Helium-3.</div>';sig+='CS'+spHeCap(0,k)}
  else if(d.lab){let n=0;for(const e of blds)if(e.o===0&&B[e.type].lab&&e.built>=1&&!e.dead&&!e.npw)n++;html+='<div class="hint">Research is '+Math.min(3,n)*10+'% quicker ('+n+' lab'+(n===1?'':'s')+' with power; three count).'+off+'</div>';sig+='LB'+n+(b.npw?1:0)}
  else if(d.react){const pw=spPower(0,k);html+='<div class="hint">Power on '+wName(k)+': '+pw.s+' of '+pw.d+' needed'+(pw.ok?'':' (short)')+'. The Reactor gives 12, day and night.</div>';sig+='RX'+pw.s+pw.d}
  else if(d.med){html+='<div class="hint">Heals Space Troopers and Astronauts within six tiles.'+off+'</div>';sig+='MD'+(b.npw?1:0)}
  else if(d.bcn){html+='<div class="hint">'+(blds.some(e=>e.o===0&&B[e.type].spad&&e.built>=1&&!e.dead&&wAt(e.x,e.y)===k)?'Rockets come down at your Launch Pad here; without a pad they would land beside this beacon.':'Rockets to '+wName(k)+' land beside this beacon.')+'</div>'}
  else if(d.mbat){const cd=Math.max(0,Math.ceil((b.mT||0)-S.t));html+='<div class="hint">'+(b.npw?'No power: it cannot fire.':cd?'Reloading: '+cd+' s.':'Ready. Fires by itself at enemy ground units and buildings within '+SP_MRNG+' tiles.')+'</div>';sig+='MB'+cd+(b.npw?1:0)}
  else if(d.rdr){html+='<div class="hint">Watching the sky over '+wName(k)+'.'+off+'</div>';sig+='RD'+(b.npw?1:0)}
  else if(d.rwk){html+='<div class="hint">Builds a third quicker than the Habitat Dome.'+off+'</div>';sig+='RW'+(b.npw?1:0)}
  return [html,sig]}}
/* ---- the computer ---- */
/* what a colony builds once the v131 list is done */
function ai132Want(p,k,nb){const d=p.ai.diff;return nb('regmine',k)<1?'regmine':nb('spbarracks',k)<1?'spbarracks':nb('icedrill',k)<1?'icedrill':d>=1&&nb('medbay',k)<1?'medbay':d>=1&&nb('spmissile',k)<d?'spmissile':d>=1&&nb('spradar',k)<1?'spradar':d>=2&&nb('reactor',k)<1?'reactor':d>=2&&nb('robotworks',k)<1?'robotworks':nb('regmine',k)<2?'regmine':d>=1&&nb('splab',k)<1?'splab':nb('cstore',k)<1?'cstore':nb('spbeacon',k)<1?'spbeacon':null}
/* a paved track from the Habitat to the Launch Pad, an astronaut or two, and wounded people sent to the Med Bay */
function ai132(p){const o=p.i,ai=p.ai;if(!ai||!spOn())return;const a=ai.sp;if(!a)return;for(const k of [1,2,3]){const mine=blds.filter(b=>b.o===o&&!b.dead&&wAt(b.x,b.y)===k);if(!mine.length)continue;const hab=mine.find(b=>B[b.type].hab&&b.built>=1),pad=mine.find(b=>B[b.type].spad&&b.built>=1);
  if(hab&&pad&&!(a.trk&&a.trk[k])&&a.n%6===2&&(p.res.stone||0)>=120){(a.trk||(a.trk={}))[k]=1;let n=0;for(const [x,y] of wallLine((hab.x+1)|0,hab.y+hab.h,(pad.x+1)|0,pad.y+pad.h)){if(n>=40)break;if(wAt(x,y)!==k||!canPlace('sptrack',x,y,o,false)||!afford(p,B.sptrack.cost))continue;pay(p,B.sptrack.cost);mkBld('sptrack',o,x,y,false);n++}if(n)spBuilders(o,k)}
  const tb=mine.find(b=>b.type==='spbarracks'&&b.built>=1&&b.queue.length<1)||(hab&&hab.queue.length<1?hab:null);if(tb&&a.n%4===1&&units.filter(u=>u.o===o&&u.type==='astro'&&u.w0===k&&!u.dead).length<1+ai.diff&&unitOk(p,'astro',tb,1)){const c=costOf(p,U.astro.cost,'u','astro');if(afford(p,c)&&aiSpare(p,c,1.2)){pay(p,c);tb.queue.push({u:'astro',p:0,cost:c})}}
  const med=mine.find(b=>B[b.type].med&&b.built>=1&&!b.npw);if(med)for(const u of units){if(u.o!==o||u.dead||u.gar||u.w0!==k||!U[u.type].hum||u.task||u.hp>uMaxHp(u)*.5)continue;if(rectDist(u.x,u.y,med.x,med.y,med.w,med.h)>5){u.task={k:'move',x:med.x+med.w/2,y:med.y+med.h+1};u.path=null}}}}
{const a0=aiSpace2;aiSpace2=function(p,a,st,pad,tc){const r=a0(p,a,st,pad,tc);try{ai132(p)}catch(e){}return r}}
/* ---- Training Ground lesson: a colony at work ---- */
{const L={id:'t15',n:'A colony at work',o:TR_O({startAge:9,space:1}),
 intro:'The Moon is as large as Earth now, and a colony can be a town: a Reactor, mines that dig by themselves, Astronauts, paved tracks, walls and a Missile Battery.',goal:'Follow the steps at the top of the screen.',outro:'There is more in the three tabs: an Ice Drill fuels your rockets, a Colony Storehouse lets each rocket carry more Helium-3 home, a Research Lab speeds your research, a Med Bay heals troopers and astronauts, a Robot Works builds machines faster, a Landing Beacon brings rockets down where you have no pad, an Airlock Gate lets your own side through a Colony Wall, and a Radar Dish warns of enemy rockets.',
 setup(){trBase();P[0].res.oil=Math.max(P[0].res.oil||0,400);toast('Your Moon colony is being set down: wait a moment.','good')},
 steps:[['Press the round world button beside the minimap to look at your colony on the Moon.',m=>spOn()&&!!m.col&&(S.space.view|0)===1],
  ['Select a Worker Robot. The build menu opens straight away, in three tabs: Colony, Industry and Military. Build a Reactor (Colony tab): it powers twelve buildings, night and day.',()=>spOn()&&blds.some(b=>b.o===0&&b.type==='reactor'&&b.built>=1)],
  ['Build a Regolith Mine (Industry tab). It digs stone, gold and iron by itself.',()=>spOn()&&blds.some(b=>b.o===0&&b.type==='regmine'&&b.built>=1)],
  ['Select the Habitat Dome and train an Astronaut: a human worker who builds and mines faster than a robot, but is easier to kill.',()=>units.some(u=>u.o===0&&u.type==='astro'&&!u.dead)],
  ['Choose Paved Track (Colony tab) and drag a line of at least four tiles. Units move faster along it.',()=>blds.filter(b=>b.o===0&&b.type==='sptrack'&&b.built>=1).length>=4],
  ['Choose Colony Wall (Military tab) and drag a short line: three pieces will do.',()=>blds.filter(b=>b.o===0&&b.type==='spwall'&&b.built>=1).length>=3],
  ['Build a Missile Battery (Military tab). It fires by itself at enemy ground units and buildings up to 15 tiles away.',()=>blds.some(b=>b.o===0&&b.type==='spmissile'&&b.built>=1)]]};
 TRAIN.push(L);L.tick=m=>{if(spOn()&&!m.col){m.col=1;const r=S.space.r[1],cx=r[0]+(r[2]>>1),cy=r[1]+(r[2]>>1);for(let y=cy-26;y<=cy+26;y++)for(let x=cx-26;x<=cx+26;x++)if(wAt(x,y)===1)explored[y*W+x]=1;const put=(t,dx,dy)=>{for(let rr=0;rr<7;rr++)for(let a=0;a<12;a++){const x=(cx+dx+Math.cos(a)*rr)|0,y=(cy+dy+Math.sin(a)*rr)|0;if(canPlace(t,x,y,0)){const b=mkBld(t,0,x,y,true);b.hp=bMaxHp(b);return b}}return null};put('hab',0,0);put('solar',5,-2);put('dome',-1,5);for(let i=0;i<3;i++){const s=spSpot(cx+2+i,cy+4,0),u=mkUnit('wbot',0,s.x,s.y);u.w0=1}const p=P[0].res;p.gold=Math.max(p.gold,3000);p.wood=Math.max(p.wood,2500);p.stone=Math.max(p.stone,2000);p.food=Math.max(p.food,800);calcPop(P[0]);spLink();toast('Your Moon colony is ready: a Habitat, a Solar Array, a Living Dome and three Worker Robots.','good')}return trTick(m,L)};
 MISS.push({id:L.id,camp:1,n:L.n,d:L.goal,start(){startChapter(L)},tick(){const m=S.mission,r=L.tick(m);if(r==='win'){missionWin(L.outro);return true}objBar(r[0],r[1]);return false}})}
