/* ================= v135 ================= */
/* Ancient ruins on Mars and their artefacts, lava tubes, the Observatory, oil pipelines, shipwrecks and the Salvage Ship, town decorations.
   State lives in S.v135: arts (artefacts: x, y, c carrier id, s the ruin it came from), al (artefacts handed in, per player),
   tubes (lava tube mouths: x, y, w world), sw (wrecks on the sea bed: x, y, g gold, tr old treasure wreck, by the salvage ship working it, n seconds worked),
   swDone (the old wrecks were laid). The ruins themselves are sacred sites of kind 'ruin' in S.v134.sites (h seconds held, ho by whom, a artefact dug up).
   Per building: x35t (an Observatory's next survey), x35p (a refinery joined by pipe; rebuilt every second, not saved).
   v135Tick runs once a second, straight after v134Tick; ai135 with the other computer steps, every five seconds. */
function v35(){const v=S.v135||(S.v135={});for(const k of ['arts','tubes','sw'])if(!Array.isArray(v[k]))v[k]=[];if(!v.al)v.al={};return v}
const ART35_T=60,TUBE35=4.5,OBS35_R=11,OBS35_T=40,OBS35_CD=150,PIPE35=.45,SALV35=8;
const ALIEN35=[['Living Metal','your buildings, vehicles, ships and aircraft slowly mend themselves'],['Star Charts','research is a quarter faster, for good'],['Matter Forge','a steady flow of gold and iron']];
const DECO35=['fountain','statue','clocktower','flagpole','flowerbed'];
SITE34.ruin=['Ancient Ruins','research is 20% faster'];
Object.assign(B,{
 observ:{n:'Observatory',w:3,h:3,hp:1500,cost:{wood:250,stone:200,gold:300},tm:55,ph:5,los:8,obs:1,d:'A great telescope under a copper dome. Survey: tap any spot on the map, on any world, and a wide circle of it is in plain view for 40 seconds. Its astronomers speed your research by 5%, and they warn you, and show you where, when an enemy missile is launched. One is enough.'},
 pipe:{n:'Oil Pipeline',w:1,h:1,hp:200,cost:{wood:4,gold:3},tm:3,ph:7,los:0,flat:1,any:1,nocap:1,drag:1,pipe:1,d:'Drag to lay a line of pipe from an Oil Refinery to a Fuel Depot, Town Centre, Factory or Airfield. A refinery joined up this way pumps half as much oil again. Soldiers walk over it, but roads and rails cannot cross it, so lead it round them. An enemy who breaks one piece cuts the line.'},
 fountain:{n:'Fountain',w:2,h:2,hp:500,cost:{stone:120,gold:30},tm:20,ph:1,los:2,nocap:1,deco:1,d:'A stone fountain for the town square. It does nothing at all but look handsome.'},
 statue:{n:'Statue',w:2,h:2,hp:600,cost:{stone:100,gold:60},tm:20,ph:1,los:2,nocap:1,deco:1,d:'A bronze king on his horse. It does nothing at all but look handsome.'},
 clocktower:{n:'Clock Tower',w:1,h:1,hp:900,cost:{stone:200,gold:120},tm:35,ph:2,los:4,nocap:1,deco:1,d:'A tall tower with a clock on every side. It does nothing at all but look handsome.'},
 flagpole:{n:'Flagpole',w:1,h:1,hp:150,cost:{wood:30},tm:8,ph:0,los:2,any:1,nocap:1,deco:1,d:'Your colours on a tall white pole: plant it anywhere. It does nothing at all but look handsome.'},
 flowerbed:{n:'Flower Garden',w:1,h:1,hp:120,cost:{wood:15,food:15},tm:8,ph:0,los:1,nocap:1,deco:1,d:'A little garden of flowers. It does nothing at all but look handsome.'}});
U.salvage={n:'Salvage Ship',hp:480,atk:0,at:'p',rng:0,arm:[3,8],spd:1.6,los:8,cost:{wood:240,gold:160},tm:30,ph:6,tag:'shp',rate:1,nav:1,salv:1,look:'cog',d:'A working ship with a crane and a diving bell. Left alone it steams to the nearest wreck on the sea bed (within 30 tiles), works over it for a few seconds and brings up gold: a share of what a sunken ship cost, or the treasure of an old wreck.'};
B.dock.train.push('salvage');for(const [ph,l] of ERA_TRAIN.dock)if(ph>=6)l.push('salvage');
BUILD_TABS.eco.splice(BUILD_TABS.eco.indexOf('refinery')+1,0,'pipe');BUILD_TABS.eco.splice(BUILD_TABS.eco.indexOf('market')+1,0,'observ');
BUILD_TABS.dec=DECO35.slice();

const own35=(o,t)=>blds.some(b=>b.o===o&&b.type===t&&b.built>=1&&!b.dead);
const foot35=u=>{const d=ud(u);return !!d&&u.o>=0&&!u.dead&&!u.gar&&!d.air&&!d.nav&&(isSold33(u)&&d.tag!=='sie'||!!d.hum)};
/* research in hand at every building of one player moves on by amt seconds */
function lore35(o,amt){for(const b of blds){if(b.o!==o||b.dead||b.built<1||!b.queue||!b.queue.length)continue;const q=b.queue[0].t?b.queue[0]:(typeof univMul==='function'&&univMul(b.o)>1?b.queue.find(z=>z.t):null);if(q&&q.t&&TECH[q.t]&&(q.p||0)<TECH[q.t].tm)q.p=(q.p||0)+amt}}

/* ---- ancient ruins on Mars: sacred sites of their own kind, laid out once the worlds exist ---- */
function clear35(x,y,lc,home){for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const i=(y+dy)*W+x+dx;if(ter[i]!==0||block[i]||occ[i]||resT[i])return false}return !home||lc[y*W+x]===home}
function ruinGen(v){const sp=S.space;sp.ruin=1;if(S.mission||S.tut||S.hb||S.editor)return;const r=sp.r[2];if(!r)return;const [x0,y0,q]=r,want=q<60?2:3,c=q/2,lc=landComp(),home=lc[(y0+(q>>1))*W+x0+(q>>1)],sites=v34().sites;let n=0;
 for(let far=Math.max(9,q/4);far>=6&&n<want;far-=3)for(let k=0;k<600&&n<want;k++){const x=x0+5+((Math.random()*(q-10))|0),y=y0+5+((Math.random()*(q-10))|0);if(!clear35(x,y,lc,home))continue;if(Math.hypot(x-x0-c,y-y0-c)<Math.min(12,q/4))continue;if(sites.some(s=>Math.hypot(s.x-x,s.y-y)<far))continue;if(blds.some(b=>Math.hypot(bcx(b)-x,bcy(b)-y)<7))continue;sites.push({x,y,k:'ruin',o:-1,c:0});n++}}
function ruin35Tick(v){const sites=v34().sites;for(let i=0;i<sites.length;i++){const s=sites[i];if(s.k!=='ruin')continue;
  if(!v.shR&&!P[0].ai&&!S.mission&&explored[s.y*W+s.x]){v.shR=1;toast('Ancient ruins on Mars! Keep a soldier standing among the stones: research is 20% faster while you hold them, and in a minute your people will dig up an artefact.','good',{x:s.x+.5,y:s.y+.5})}
  if(s.o<0||s.c){continue}s.h=(s.ho===s.o?(s.h||0):0)+1;s.ho=s.o;
  if(!s.a&&s.h>=ART35_T){s.a=1;v.arts.push({id:S.nid++,x:s.x+.5,y:s.y+1.3,c:0,s:i});const at={x:s.x+.5,y:s.y+1.3};if(s.o===0&&!P[0].ai)toast('Your people have dug an artefact out of the ruins! Walk a soldier or an astronaut over it, then take it to a Research Lab.','good',at);else if(!P[0].ai&&explored[s.y*W+s.x])toast('The '+P[s.o].civN+' have dug an artefact out of the ruins on Mars.','bad',at)}}}
/* ---- artefacts: picked up by whoever walks over them, lost with the carrier, handed in at a Research Lab ---- */
function art35Tick(v){for(const a of v.arts.slice()){let u=a.c?ents.get(a.c):null;if(a.c&&(!u||u.dead||u.gar)){a.c=0;u=null}
  if(!u){let best=null,bd=1.4;for(const w of units){if(Math.abs(w.x-a.x)>1.4||Math.abs(w.y-a.y)>1.4||!foot35(w))continue;const d=Math.hypot(w.x-a.x,w.y-a.y);if(d<bd){bd=d;best=w}}
   if(best){a.c=best.id;u=best;if(best.o===0&&!P[0].ai){toast('Artefact picked up. Take it to a Research Lab.','good',{x:a.x,y:a.y});sfx('ready')}}else continue}
  a.x=u.x;a.y=u.y;const p=P[u.o];let lab=null,bd=1e9;for(const b of blds){if(b.o!==u.o||b.dead||b.built<1||!B[b.type].lab)continue;const d=rectDist(u.x,u.y,b.x,b.y,b.w,b.h);if(d<bd){bd=d;lab=b}}
  if(lab&&bd<=1.7){v.arts.splice(v.arts.indexOf(a),1);const n=v.al[u.o]=(v.al[u.o]||0)+1,A=ALIEN35[n-1];if(!A)p.res.gold+=800;
   if(u.o===0&&!p.ai){toast(A?'The Research Lab has read the artefact. '+A[0]+': '+A[1]+'.':'Another artefact for the Research Lab: its metal is worth 800 gold.','good',{x:u.x,y:u.y});sfx('ready')}else if(!P[0].ai&&A)toast('The '+p.civN+' have learned '+A[0]+' from an artefact of Mars.','bad');
   if(typeof chron==='function'&&A)chron(p.civN+' learned '+A[0]+' from an artefact of Mars.')}
  else if(p.ai&&lab&&(!u.task||u.x34s)&&(!S.space||wAt(lab.x,lab.y)===wAt(u.x,u.y))){u.x34s=0;u.task={k:'move',x:lab.x+lab.w/2,y:lab.y+lab.h+.6};u.path=null}}
 for(const k in v.al){const o=+k,n=v.al[k],p=P[o];if(!n||!p||p.alive===false)continue;
  if(n>=1){for(const b of blds){if(b.o!==o||b.dead||b.built<1)continue;const mx=bMaxHp(b);if(b.hp<mx)b.hp=Math.min(mx,b.hp+mx*.003)}for(const u of units){if(u.o!==o||u.dead||!isMotor(u.type))continue;const mx=uMaxHp(u);if(u.hp<mx)u.hp=Math.min(mx,u.hp+mx*.004)}}
  if(n>=2)lore35(o,.25);if(n>=3){p.res.gold+=1;p.res.iron=(p.res.iron||0)+.5}}}

/* ---- lava tubes on the Moon and Mars: colony buildings beside a mouth are under cover ---- */
function tubeGen(v){const sp=S.space;sp.tb=1;if(S.mission||S.tut||S.hb||S.editor)return;const lc=landComp(),sites=v34().sites;
 for(let k=1;k<sp.r.length;k++){const [x0,y0,q]=sp.r[k],want=q<60?2:3,c=q/2,home=lc[(y0+(q>>1))*W+x0+(q>>1)];let n=0;
  for(let far=Math.max(9,q/4);far>=6&&n<want;far-=3)for(let j=0;j<600&&n<want;j++){const x=x0+5+((Math.random()*(q-10))|0),y=y0+5+((Math.random()*(q-10))|0);if(!clear35(x,y,lc,home))continue;const dc=Math.hypot(x-x0-c,y-y0-c);if(dc<Math.min(9,q/5)||dc>q*.42)continue;if(v.tubes.some(t=>Math.hypot(t.x-x,t.y-y)<far)||sites.some(s=>Math.hypot(s.x-x,s.y-y)<8))continue;if(blds.some(b=>rectDist(x+.5,y+.5,b.x,b.y,b.w,b.h)<2))continue;v.tubes.push({x,y,w:k});n++}}}
function tubeSh(b){const v=S&&S.v135;if(!v||!v.tubes||!v.tubes.length)return false;const cx=b.x+b.w/2,cy=b.y+b.h/2;for(const t of v.tubes)if(Math.abs(t.x+.5-cx)<=TUBE35&&Math.hypot(t.x+.5-cx,t.y+.5-cy)<=TUBE35)return true;return false}
function why35(t,x,y,o){const v=S&&S.v135,d=B[t];if(v&&v.tubes)for(const q of v.tubes)if(x<=q.x&&q.x<x+d.w&&y<=q.y&&q.y<y+d.h)return 'the mouth of a lava tube has to stay open';
 if(d.obs&&blds.some(b=>b.o===o&&b.type===t&&!b.dead))return 'one Observatory is enough';return ''}
{const c0=v120Place;v120Place=function(t,x,y,o){if(why35(t,x,y,o))return false;return c0(t,x,y,o)};const w0=v120Why;v120Why=function(t,x,y){return why35(t,x,y,0)||w0(t,x,y)}}

/* ---- the Observatory ---- */
function obs35(b,x,y){if((b.x35t||0)>S.t)return 'The telescope is turning: '+Math.ceil(b.x35t-S.t)+' seconds.';if(x<1||y<1||x>=W-1||y>=H-1||S.space&&wAt(x,y)===SP_VOID)return 'Pick a spot on the map.';b.x35t=S.t+OBS35_CD;V().eyes.push({x,y,r:OBS35_R,until:S.t+OBS35_T,o:b.o});computeFog();return ''}
{const m0=mslFire;mslFire=function(b,x,y){const n=(S.msl||[]).length,r=m0(b,x,y);if((S.msl||[]).length>n&&!P[0].ai&&isEnemy(b.o,0)&&own35(0,'observ'))toast('The Observatory has seen a missile leave a silo of the '+P[b.o].civN+'. Tap to see where it will come down.','bad',{x,y});return r}}

/* ---- oil pipelines ---- */
const PIPE_SINK={fueldepot:1,tc:1,factory:1,airfield:1};
function ring35(b,f){for(let x=b.x;x<b.x+b.w;x++){f(x,b.y-1);f(x,b.y+b.h)}for(let y=b.y;y<b.y+b.h;y++){f(b.x-1,y);f(b.x+b.w,y)}}
function pipeAt(x,y,o){if(x<0||y<0||x>=W||y>=H)return null;const e=occ[y*W+x]&&ents.get(occ[y*W+x]);return e&&e.k==='b'&&e.o===o&&B[e.type].pipe&&e.built>=1&&!e.dead?e:null}
function pipe35Tick(){let any=false;for(const b of blds)if(B[b.type].pipe){any=true;break}
 for(const r of blds){if(r.type!=='refinery')continue;const was=r.x35p;r.x35p=0;if(r.built<1||r.dead)continue;const q=[],seen=new Set();if(any)ring35(r,(x,y)=>{const e=pipeAt(x,y,r.o);if(e&&!seen.has(e.id)){seen.add(e.id);q.push(e)}});
  while(q.length&&!r.x35p&&seen.size<600){const c=q.pop();for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const x=c.x+dx,y=c.y+dy;if(x<0||y<0||x>=W||y>=H)continue;const e=occ[y*W+x]&&ents.get(occ[y*W+x]);if(!e||e.k!=='b'||e.o!==r.o||e.dead||e.built<1)continue;if(PIPE_SINK[e.type]){r.x35p=1;break}if(B[e.type].pipe&&!seen.has(e.id)){seen.add(e.id);q.push(e)}}}
  if(r.x35p){const p=P[r.o];if(p&&p.alive!==false&&p.res.oil!=null)p.res.oil=Math.min(Math.max(p.res.oil,oilCap(p)),p.res.oil+PIPE35);if(!was&&r.o===0&&!P[0].ai)toast('The pipeline is joined up: this refinery pumps half as much oil again.','good',{x:bcx(r),y:bcy(r)})}
  else if(was&&r.o===0&&!P[0].ai&&r.built>=1&&!r.dead)toast('The pipeline is cut! The refinery is back to its old flow.','bad',{x:bcx(r),y:bcy(r)})}}
function pipeDraw(b,c){ctx.save();if(b.built<1)ctx.globalAlpha*=.5;const arm=(dx,dy)=>{const x=b.x+dx,y=b.y+dy;if(b.id!=null){if(x<0||y<0||x>=W||y>=H)return;const e=occ[y*W+x]&&ents.get(occ[y*W+x]);if(!e||e.k!=='b'||e.o!==b.o||!(B[e.type].pipe||PIPE_SINK[e.type]||e.type==='refinery'))return}const p=PJ(b.x+.5+dx*.52,b.y+.5+dy*.52,0);for(const [col,lw,up] of [['#23282e',7,2],['#7d8791',4.5,3],['rgba(255,255,255,.5)',1.2,4.4]]){ctx.strokeStyle=col;ctx.lineWidth=lw;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(c[0],c[1]-up);ctx.lineTo(p[0],p[1]-up);ctx.stroke()}};
 arm(1,0);arm(-1,0);arm(0,1);arm(0,-1);ctx.fillStyle='#23282e';ctx.beginPath();ctx.ellipse(c[0],c[1]-3,5.5,4,0,0,6.283);ctx.fill();ctx.fillStyle='#98a2ac';ctx.beginPath();ctx.ellipse(c[0],c[1]-3.6,3.6,2.6,0,0,6.283);ctx.fill();ctx.restore()}

/* ---- shipwrecks and the Salvage Ship ---- */
function wreck35(e,by){const d=U[e.type];if(!d||!d.nav||d.hov||e.type==='fishboat'||by==null||by<0)return;const i=(e.y|0)*W+(e.x|0);if(ter[i]!==1&&ter[i]!==2)return;const c=d.cost||{},g=Math.round(((c.wood||0)+(c.gold||0))*.3);if(g<30)return;const v=v35();v.sw.push({id:S.nid++,x:e.x,y:e.y,g,t:S.t});if(v.sw.length>30){const k=v.sw.findIndex(w=>!w.tr&&!w.by);if(k>=0)v.sw.splice(k,1)}}
{const k0=v120Kill;v120Kill=function(e,by,silent){if(e.k==='u'&&!silent&&S&&!S.editor)wreck35(e,by);return k0(e,by,silent)}}
function swGen(v){v.swDone=1;if(S.mission||S.tut||S.hb||S.editor)return;const want={s:2,m:3,l:4}[String(S.size||'m')[0]]||3,E=S.space?S.space.E:W;
 for(let k=0;k<900&&v.sw.length<want;k++){const x=3+((Math.random()*(E-6))|0),y=3+((Math.random()*(Math.min(H,E)-6))|0);let ok=true;for(let dy=-2;dy<=2&&ok;dy++)for(let dx=-2;dx<=2;dx++){const i=(y+dy)*W+x+dx;if(ter[i]!==1||occ[i]){ok=false;break}}if(!ok||v.sw.some(w=>Math.hypot(w.x-x,w.y-y)<14))continue;v.sw.push({id:S.nid++,x:x+.5,y:y+.5,g:300+((Math.random()*6)|0)*50,t:S.t,tr:1})}}
function salv35Tick(v){if(v.sw.length)v.sw=v.sw.filter(w=>w.tr||w.by||S.t-w.t<900);for(const w of v.sw)if(w.by){const a=ents.get(w.by);if(!a||a.dead||!ud(a).salv){w.by=0;w.n=0}}
 if(!v.sw.length)return;for(const u of units){if(!ud(u).salv||u.dead||u.gar)continue;let w=v.sw.find(q=>q.by===u.id);
  if(!w){if(u.task)continue;let bd=30;for(const q of v.sw){if(q.by||q.sk===u.id)continue;const d=Math.hypot(q.x-u.x,q.y-u.y);if(d<bd){bd=d;w=q}}if(!w)continue;w.by=u.id;w.n=0}
  const d=Math.hypot(w.x-u.x,w.y-u.y);if(d<=1.9){w.f=0;if(u.task&&u.task.k==='move'&&Math.hypot(u.task.x-w.x,u.task.y-w.y)<2){u.task=null;u.path=null}w.n=(w.n||0)+1;if(Math.random()<.5)fx.push({k:'ring',x:w.x,y:w.y,t:0,life:.6,c:'#bfe6ff'});
   if(w.n>=SALV35){const p=P[u.o];p.res.gold+=w.g;if(p.st)p.st.gath=(p.st.gath||0)+w.g;if(u.o===0&&S.mission&&S.mission.did)S.mission.did.salv=1;v.sw.splice(v.sw.indexOf(w),1);if(u.o===0&&!p.ai){toast((w.tr?'Treasure from an old wreck: +':'Salvage brought up: +')+w.g+' gold.','good',{x:w.x,y:w.y});sfx('ready')}}}
  else if(!u.task){/* gone a long way off on other orders, or no way through by sea (a wreck in a lake): give the wreck up */w.f=(w.f||0)+1;if(d>45||w.f>5){w.by=0;w.n=0;if(w.f>5)w.sk=u.id;w.f=0;continue}u.task={k:'move',x:w.x,y:w.y};u.path=null}}}

function v135Tick(){if(!S||S.editor)return;const v=v35();if(S.space){if(!S.space.ruin)ruinGen(v);if(!S.space.tb)tubeGen(v);ruin35Tick(v)}if(v.arts.length||Object.keys(v.al).length)art35Tick(v);
 if(!v.swDone&&S.t>.4)swGen(v);salv35Tick(v);pipe35Tick();for(const p of P)if(p&&p.alive!==false&&own35(p.i,'observ'))lore35(p.i,.05);
 if(S.tick%100===83)for(const p of P){if(!p||!p.ai||p.alive===false||typeof trHold==='function'&&trHold(p.i))continue;try{ai135(p)}catch(e){if(typeof console!=='undefined')console.error('ai135',e)}}}
{const t0=v134Tick;v134Tick=function(){t0();v135Tick()}}

/* ---- how computer players use it all ---- */
/* the computer builds its colony beside a lava tube when one is close: half the power, and shelter from orbital strikes */
{const sb0=spAiBuild;spAiBuild=function(p,type,k,cx,cy,r0,r1){const v=S&&S.v135;if(v&&v.tubes&&v.tubes.length&&!B[type].pipe&&B[type].w<=3){let best=null,bd=24;for(const t of v.tubes){if(wAt(t.x,t.y)!==k)continue;const d=Math.hypot(t.x-cx,t.y-cy);if(d<bd){bd=d;best=t}}if(best&&blds.filter(b=>b.o===p.i&&!b.dead&&tubeSh(b)).length<5){const b=sb0(p,type,k,best.x,best.y,1,4);if(b)return b}}return sb0(p,type,k,cx,cy,r0,r1)}}
function ai135(p){const ai=p.ai,o=p.i,a=ai.v135||(ai.v135={n:o}),v=v35();a.n++;const sav=!!ai.saving,cnt=t=>blds.filter(b=>b.o===o&&b.type===t&&!b.dead).length;
 /* soldiers already on Mars hold the nearest ruin */
 if(S.space&&a.n%4===1){const sites=v34().sites;for(let i=0;i<sites.length;i++){const s=sites[i];if(s.k!=='ruin'||s.o===o||s.o>=0&&allied33(o,s.o))continue;const k=wAt(s.x,s.y);let n=units.filter(u=>u.o===o&&!u.dead&&u.x34s===i+1).length;if(n>=2)continue;
   const free=units.filter(u=>u.o===o&&!u.dead&&!u.gar&&isSold33(u)&&!u.task&&!u.x34s&&ud(u).tag!=='sie'&&wAt(u.x,u.y)===k);if(free.length<3){/* too few soldiers on that world: a Trooper Barracks there trains some for the ruin */const tb=blds.find(b=>b.o===o&&b.type==='spbarracks'&&b.built>=1&&!b.dead&&!b.queue.length&&wAt(b.x,b.y)===k);if(tb&&U.trooper&&unitOk(p,'trooper',tb,1)){const c=costOf(p,U.trooper.cost,'u','trooper');if(afford(p,c)&&aiSpare(p,c,1.2)){pay(p,c);tb.queue.push({u:'trooper',p:0,cost:c})}}continue}free.sort((x,y)=>Math.hypot(x.x-s.x,x.y-s.y)-Math.hypot(y.x-s.x,y.y-s.y));for(const u of free){if(n>=2)break;u.x34s=i+1;u.task={k:'move',x:s.x+.5+(n?.9:-.9),y:s.y+1.4};u.path=null;u.stance=u.stance||'def';n++}break}}
 const tc=towns33(o)[0];if(!tc)return;const cx=bcx(tc),cy=bcy(tc);
 if(a.n%6===2&&!sav&&p.phase>=5&&!cnt('observ')&&aiSpare(p,B.observ.cost,1.6))aiBuild(p,'observ',cx,cy,5,18);
 /* a rich town dresses itself up, one piece at a time */
 if(a.n%8===4&&!sav&&p.phase>=2&&p.res.gold>1500&&p.res.stone>700){for(const [t,max] of [['fountain',1],['statue',1],['clocktower',1],['flagpole',2],['flowerbed',3]]){if(cnt(t)>=max)continue;if(afford(p,B[t].cost)&&aiBuild(p,t,cx,cy,3,11))break}}
 /* pipe from a refinery to the nearest place that takes oil */
 if(a.n%5===3&&p.phase>=7&&!sav)for(const r of blds){if(r.o!==o||r.type!=='refinery'||r.built<1||r.dead||r.x35p||(a.pt&&a.pt[r.id]>S.t))continue;(a.pt||(a.pt={}))[r.id]=S.t+180;aiPipe(p,r);break}
 /* a salvage ship when there is something on the sea bed near a dock */
 if(a.n%7===5&&!sav&&p.phase>=6&&v.sw.length&&!units.some(u=>u.o===o&&ud(u).salv&&!u.dead)){const dk=blds.find(b=>b.o===o&&b.type==='dock'&&b.built>=1&&!b.dead&&!b.queue.length&&v.sw.some(w=>Math.hypot(w.x-bcx(b),w.y-bcy(b))<40));if(dk&&unitOk(p,'salvage',dk)&&afford(p,U.salvage.cost)){pay(p,U.salvage.cost);dk.queue.push({u:'salvage',p:0})}}}
function aiPipe(p,r){const o=p.i;let sink=null,bd=17;for(const b of blds){if(b.o!==o||!PIPE_SINK[b.type]||b.built<1||b.dead)continue;const d=Math.hypot(bcx(b)-bcx(r),bcy(b)-bcy(r));if(d<bd){bd=d;sink=b}}if(!sink)return false;
 const goal=new Set();ring35(sink,(x,y)=>{if(x>=0&&y>=0&&x<W&&y<H)goal.add(y*W+x)});const x0=Math.max(1,Math.min(r.x,sink.x)-4),x1=Math.min(W-2,Math.max(r.x+r.w,sink.x+sink.w)+4),y0=Math.max(1,Math.min(r.y,sink.y)-4),y1=Math.min(H-2,Math.max(r.y+r.h,sink.y+sink.h)+4);
 const okT=(x,y)=>x>=x0&&x<=x1&&y>=y0&&y<=y1&&(!!pipeAt(x,y,o)||canPlace('pipe',x,y,o)),from=new Map(),q=[];ring35(r,(x,y)=>{if(okT(x,y)&&!from.has(y*W+x)){from.set(y*W+x,-1);q.push(y*W+x)}});let end=-1;
 for(let h=0;h<q.length&&h<1500&&end<0;h++){const i=q[h];if(goal.has(i)){end=i;break}const x=i%W,y=(i/W)|0;for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const j=(y+dy)*W+x+dx;if(from.has(j)||!okT(x+dx,y+dy))continue;from.set(j,i);q.push(j)}}
 if(end<0)return false;const path=[];for(let i=end;i>=0;i=from.get(i))path.push(i);const need=path.filter(i=>!pipeAt(i%W,(i/W)|0,o)).length,c=B.pipe.cost,tot={};for(const k in c)tot[k]=c[k]*need;if(!afford(p,tot))return false;pay(p,tot);
 for(const i of path){const x=i%W,y=(i/W)|0;if(!pipeAt(x,y,o)&&canPlace('pipe',x,y,o))mkBld('pipe',o,x,y,true)}return true}

/* ---- panel: the Observatory's survey, what a lab has learned, the pipe, the shelter of a lava tube ---- */
{const p0=v121Panel;v121Panel=function(b){let [html,sig]=p0(b);if(b.o!==0||b.built<1)return [html,sig];const d=B[b.type],v=S.v135;
  if(d.obs){const cd=(b.x35t||0)>S.t;html+=btn('v120:obsurvey','o_station','Survey',null,!cd,'',cd?Math.ceil(b.x35t-S.t)+' s':'');if(aim120&&aim120.ob)html+='<div class="hint">Tap the spot to look at. Use the world button to look at the Moon or Mars.</div>';sig+='OB'+(cd?Math.ceil(b.x35t-S.t):0)+(aim120&&aim120.ob?1:0)}
  if(d.lab&&v&&v.al&&v.al[0]){const n=v.al[0];html+='<div class="hint">Learned from artefacts: '+ALIEN35.slice(0,n).map(A=>A[0]).join(', ')+'.</div>';sig+='AL'+n}
  if(b.type==='refinery'){html+='<div class="hint">'+(b.x35p?'Joined by pipeline: pumping half as much oil again.':'Lay an Oil Pipeline from here to a Fuel Depot, Town Centre, Factory or Airfield and it pumps half as much oil again.')+'</div>';sig+='PP'+(b.x35p?1:0)}
  if(d.sp&&v&&v.tubes&&v.tubes.length&&tubeSh(b)){html+='<div class="hint">Under cover in a lava tube: it needs half the power, and an orbital strike does it a quarter of the harm.</div>';sig+='TB'}
  return [html,sig]};
 const a0=v121Act;v121Act=function(k,arg,s){if(k!=='obsurvey')return a0(k,arg,s);const b=s.es.find(e=>e.k==='b'&&e.o===0&&B[e.type].obs);if(!b)return true;if((b.x35t||0)>S.t)toast('The telescope is turning: '+Math.ceil(b.x35t-S.t)+' seconds.','bad');else{aim120=aim120&&aim120.ob?null:{ob:1,id:b.id};if(aim120)toast('Tap the spot the telescope should look at.','good')}lastSig='';panelDirty=true;return true};
 const t0=v121Tap;v121Tap=function(a,w){if(!a.ob)return t0(a,w);const b=ents.get(a.id);if(!b||b.dead||b.o!==0||b.k!=='b'||!B[b.type]||!B[b.type].obs||b.built<1)return true;const m=obs35(b,w.x,w.y);if(m){toast(m,'bad');if(/Pick/.test(m))aim120=a}else{toast('The telescope is looking: that ground is in view for '+OBS35_T+' seconds.','good');if(S.mission&&S.mission.did)S.mission.did.obs=1}lastSig='';panelDirty=true;return true}}

/* ---- drawing ---- */
function V135GROUND(cull,showAll){if(!S||S.editor||!S.v135)return;const v=S.v135;
 for(const t of v.tubes||[]){if(!showAll&&!explored[t.y*W+t.x])continue;const q=PJ(t.x+.5,t.y+.5,0);if(!cull(q[0],q[1],90))continue;const im=artSprite(['e_tube_'+t.w],-1);if(im){const w=HW*2.6,h=im.height*w/im.width;ctx.drawImage(im,q[0]-w/2,q[1]-h*.55,w,h)}else{ctx.fillStyle='#0c0c10';ctx.beginPath();ctx.ellipse(q[0],q[1],HW*.8,HW*.4,0,0,6.283);ctx.fill()}}
 const wi=artSprite(['e_seawreck'],-1);for(const w of v.sw||[]){const i=(w.y|0)*W+(w.x|0);if(!showAll&&!(w.tr?explored[i]:vis[i]))continue;const q=PJ(w.x,w.y,0);if(!cull(q[0],q[1],80))continue;if(wi){const ww=HW*1.9,h=wi.height*ww/wi.width;ctx.drawImage(wi,q[0]-ww/2,q[1]-h*.6,ww,h)}else{ctx.strokeStyle='#3b2a18';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(q[0]-8,q[1]);ctx.lineTo(q[0]+4,q[1]-16);ctx.stroke()}}
 const ai=artSprite(['e_artefact'],-1);for(const a of v.arts||[]){if(a.c)continue;if(!showAll&&!explored[(a.y|0)*W+(a.x|0)])continue;const q=PJ(a.x,a.y,0);if(!cull(q[0],q[1],40))continue;if(ai){const w=HW*.8,h=ai.height*w/ai.width;ctx.drawImage(ai,q[0]-w/2,q[1]-h*.7,w,h)}else{ctx.fillStyle='#57e0d0';ctx.fillRect(q[0]-4,q[1]-8,8,8)}}}
{const g0=V120GROUND;V120GROUND=function(cull,showAll){g0(cull,showAll);V135GROUND(cull,showAll)}}
function V135DRAW(cull,showAll){if(!S||S.editor||!S.v135)return;const v=S.v135;ctx.font='700 9px system-ui,sans-serif';ctx.textAlign='center';const lab=(t,x,y)=>{ctx.lineWidth=2.5;ctx.strokeStyle='rgba(20,14,8,.85)';ctx.strokeText(t,x,y);ctx.fillStyle='#f6ecd5';ctx.fillText(t,x,y)};
 for(const t of v.tubes||[]){if(!showAll&&!explored[t.y*W+t.x])continue;const q=PJ(t.x+.5,t.y+.5,0);if(cull(q[0],q[1],90))lab('Lava tube',q[0],q[1]+HW*.85)}
 for(const w of v.sw||[]){if(!w.tr)continue;const i=(w.y|0)*W+(w.x|0);if(!showAll&&!explored[i])continue;const q=PJ(w.x,w.y,0);if(cull(q[0],q[1],80))lab('Old wreck',q[0],q[1]+HW*.6)}
 const ai=artSprite(['e_artefact'],-1);for(const a of v.arts||[]){const i=(a.y|0)*W+(a.x|0);if(!showAll&&!vis[i]&&!(a.c===0&&explored[i]))continue;const q=PJ(a.x,a.y,0);if(!cull(q[0],q[1],60))continue;if(a.c){if(ai){const w=HW*.5,h=ai.height*w/ai.width;ctx.drawImage(ai,q[0]-w/2,q[1]-HW*1.25-h,w,h)}lab('Artefact',q[0],q[1]-HW*1.25+9)}else lab('Artefact',q[0],q[1]+HW*.5)}}
{const d0=V134DRAW;V134DRAW=function(cull,showAll){d0(cull,showAll);V135DRAW(cull,showAll)}}

/* ---- lesson: the Observatory, a pipeline, a decoration and the Salvage Ship ---- */
{const L={id:'t19',n:'Telescope, Pipeline and Salvage',o:TR_O({startAge:7,rivals:1}),
 intro:'New for your kingdom: an Observatory that can look at any spot on the map, an Oil Pipeline that makes a refinery pump more, decorations for your town, and a Salvage Ship that lifts gold from wrecks on the sea bed.',goal:'Follow the steps at the top of the screen.',
 outro:'There is more out in space. On Mars lie ancient ruins: keep a soldier standing in one and your research is a fifth faster, and after a minute your people dig up an artefact. Walk a soldier or an astronaut over it and take it to a Research Lab to learn something no one else has. On the Moon and Mars, colony buildings put up beside the mouth of a lava tube need half the power and shrug off most of an orbital strike.',
 setup(){trBase();const m=S.mission,p=P[0].res;p.gold=Math.max(p.gold,4000);p.wood=Math.max(p.wood,4000);p.stone=Math.max(p.stone,3000);p.food=Math.max(p.food,2000);const tc=blds.find(b=>b.o===0&&b.type==='tc'),v=v35();v.swDone=1;
  const r=trSpot(tc.x+9,tc.y-2,3,3,0);if(r){const b=mkBld('refinery',0,r.x,r.y,true);m.rx=b.x+1.5;m.ry=b.y+1.5;const f=trSpot(r.x+1,r.y+8,2,2,0);if(f)mkBld('fueldepot',0,f.x,f.y,true)}
  /* the nearest open water for a wreck and a ship */
  let best=null,bd=1e9;for(let y=4;y<H-4;y++)for(let x=4;x<W-4;x++){const d=Math.hypot(x-tc.x,y-tc.y);if(d>=bd)continue;let ok=true;for(let dy=-2;dy<=2&&ok;dy++)for(let dx=-2;dx<=2;dx++)if(ter[(y+dy)*W+x+dx]!==1){ok=false;break}if(ok){bd=d;best={x,y}}}
  if(best){const u=mkUnit('salvage',0,best.x+1.5,best.y+1.5);u.hp=uMaxHp(u);u.task={k:'move',x:best.x+1.5,y:best.y+1.5};m.wx=best.x+.5;m.wy=best.y+.5;for(let y=best.y-6;y<=best.y+6;y++)for(let x=best.x-6;x<=best.x+6;x++)if(x>=0&&y>=0&&x<W&&y<H)explored[y*W+x]=1}else m.noSea=1},
 steps:[['Select a villager and build an Observatory (Economy tab, after the Market).',()=>blds.some(b=>b.o===0&&b.type==='observ'&&b.built>=1)],
  ['Select the Observatory, press Survey and tap any spot on the map, however far away. It is in plain view for 40 seconds.',()=>!!S.mission.did.obs],
  ['Your Oil Refinery stands east of the town with a Fuel Depot below it. Select a villager, pick Oil Pipeline (Works tab) and drag a line of pipe from one to the other.',()=>blds.some(b=>b.o===0&&b.type==='refinery'&&b.x35p)],
  ['Open the Decor tab in the villager menu and build anything you like: a fountain, a statue, a clock tower, a flagpole or a flower garden.',()=>blds.some(b=>b.o===0&&B[b.type].deco&&b.built>=1)],
  ['A Salvage Ship of yours is at sea beside an old wreck (tap the message to look). Leave it alone: in a few seconds it brings up the treasure.',()=>!!(S.mission.noSea||S.mission.did.salv)]]};
 TRAIN.push(L);L.tick=m=>{if(m.step===4&&m.wx!=null&&!m.told){m.told=1;v35().sw.push({id:S.nid++,x:m.wx,y:m.wy,g:400,t:S.t,tr:1});toast('The wreck is here. A Salvage Ship works on it by itself.','good',{x:m.wx,y:m.wy})}if(m.step===2&&m.rx!=null&&!m.told2){m.told2=1;toast('The refinery is here.','good',{x:m.rx,y:m.ry})}return trTick(m,L)};
 MISS.push({id:L.id,camp:1,n:L.n,d:L.goal,start(){startChapter(L)},tick(){const m=S.mission,r=L.tick(m);if(r==='win'){missionWin(L.outro);return true}objBar(r[0],r[1]);return false}})}

/* ---- v135: the star tab of the villager menu lists the nine buildings this player builds most (kept on the phone, across games) ---- */
let FAV35=null;
function fav35Get(){if(!FAV35){try{FAV35=JSON.parse(localStorage.getItem('boc-fav')||'{}')||{}}catch(e){FAV35={}}}return FAV35}
function fav35Note(t){if(!B[t]||B[t].deco||B[t].sp)return;const f=fav35Get();f[t]=(f[t]||0)+1;try{localStorage.setItem('boc-fav',JSON.stringify(f))}catch(e){}}
function fav35List(){const f=fav35Get(),inTab={};for(const k of ['eco','mil','def'])for(const t of BUILD_TABS[k])inTab[t]=1;return Object.keys(f).filter(t=>inTab[t]&&B[t]).sort((a,b)=>f[b]-f[a]).slice(0,9)}
function fav35On(){return fav35List().length>=4}
Object.defineProperty(BUILD_TABS,'fav',{enumerable:false,configurable:true,get(){return fav35List()}});
