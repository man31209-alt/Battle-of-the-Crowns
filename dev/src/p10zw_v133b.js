/* ================= v133, part 2 ================= */
/* School, Bakery, Watchmen, Palace, Treasury Vault, Sally Port, Siege Camp, Spy Plane, mayors, plunder,
   spy tricks (heist, forged orders, wiretap) and four kinds of diplomacy (peace treaty, non-aggression pact, coup, protectorate).
   State lives in S.v133 beside part 1: has (what each player owns, rebuilt every second), tcs (town id -> owner, to notice a town falling),
   pt/nap/prot (treaty, pact and protectorate by rival), tap (wiretaps: 'a>b' -> until), loot (spy id -> a heist in progress).
   v133bTick runs once a second from v133Tick; ai133b with the other computer steps. */
function v3b(){const v=v33();if(!v.has)v.has={};if(!v.tcs)v.tcs={};if(!v.pt)v.pt={};if(!v.nap)v.nap={};if(!v.prot)v.prot={};if(!v.tap)v.tap={};if(!v.loot)v.loot={};return v}
const has33=(o,k)=>!!(S&&S.v133&&S.v133.has&&S.v133.has[o]&&S.v133.has[o][k]);
const isSold33=u=>{const d=ud(u);return !!d&&d.tag!=='vil'&&!d.air&&!d.nav&&d.atk>0&&!u.gar&&u.type!=='spy'};
const near33=(o,x,y,r,f)=>{let n=0;for(const u of units)if(u.o===o&&!u.dead&&f(u)&&Math.hypot(u.x-x,u.y-y)<r)n++;return n};
const watch33=(o,x,y,r)=>units.some(u=>ud(u).wat&&!u.dead&&!u.gar&&!isEnemy(u.o,o)&&Math.hypot(u.x-x,u.y-y)<r)||/* v136: a Guard House keeps the same watch over the ground round it */blds.some(b=>B[b.type].ghs&&b.built>=1&&!b.dead&&!isEnemy(b.o,o)&&Math.hypot(b.x+b.w/2-x,b.y+b.h/2-y)<r+2);
const towns33=o=>blds.filter(b=>b.o===o&&!b.dead&&b.built>=1&&(b.type==='tc'||b.type==='castle')&&!(S.space&&wAt(b.x,b.y)!==0)).sort((a,b)=>a.id-b.id);
const say33=(o,msg,kind,at)=>{if(o===0&&!P[0].ai)toast(msg,kind,at)};

Object.assign(B,{
 school:{n:'School',w:2,h:2,hp:900,cost:{wood:180,gold:60},tm:35,ph:1,los:5,d:'Villagers trained while you have a School have learned their letters and their trade: they gather everything 10% faster for life. One is enough.'},
 bakery:{n:'Bakery',w:2,h:2,hp:800,cost:{wood:160,stone:40},tm:30,ph:1,los:5,d:'Bakes the harvest into bread: every farm brings in a fifth more food, so fewer farms feed the same town. One is enough.'},
 vault:{n:'Treasury Vault',w:2,h:2,hp:2400,cost:{stone:250,gold:150},tm:45,ph:1,los:4,d:'When one of your towns falls the enemy carries off a share of your gold. With a vault most of it stays locked away, and ordinary spies steal half as much. A spy who breaks into the vault itself can still pull off a heist.'},
 palace:{n:'Palace',w:4,h:4,hp:4200,cost:{wood:400,stone:400,gold:500},tm:100,ph:2,pop:15,los:9,pal:1,d:'The seat of your crown, and you may have only one. +15 population and a steady income of gold that grows with every age. If it falls, a quarter of your gold goes with it.'},
 sally:{n:'Sally Port',w:1,h:1,hp:1500,cost:{stone:40,wood:20},tm:10,ph:1,los:2,wall:1,any:1,nocap:1,sal:1,d:'A small hidden door in your wall. Your own soldiers and your allies walk through; to the enemy it is one more piece of wall.'},
 siegecamp:{n:'Siege Camp',w:3,h:3,hp:1000,cost:{wood:150,gold:50},tm:25,ph:1,los:7,any:1,camp:1,d:'A tent town pitched outside an enemy city: build it anywhere. Soldiers standing beside it put it up themselves. Your soldiers within 6 tiles heal, and siege engines are repaired twice as fast.'}});
BUILD_TABS.eco.splice(BUILD_TABS.eco.indexOf('market')+1,0,'school','bakery','vault','palace');
BUILD_TABS.mil.push('siegecamp');BUILD_TABS.def.splice(BUILD_TABS.def.indexOf('gate')+1,0,'sally');
Object.assign(U,{
 watchman:{n:'Watchman',hp:70,atk:7,at:'m',rng:0,arm:[1,1],spd:1.35,los:9,cost:{food:50,gold:30},tm:18,ph:1,tag:'inf',rate:1.4,look:'spear',wat:1,d:'A counter-spy. Left alone he walks the rounds of the nearest town. Enemy spies within 7 tiles of him are unmasked, and plots hatched near him (coups, forged orders, wiretaps) are found out.'},
 spyplane:{n:'Spy Plane',hp:200,atk:0,at:'p',rng:0,arm:[1,6],spd:3.8,los:14,cost:{wood:150,gold:300},tm:30,ph:7,tag:'shp',rate:1,nav:1,air:1,look:'galley',photo:1,d:'High and unarmed. It photographs the ground it flies over, and what it has photographed stays in view for two minutes after it has gone.'}});
B.market.train.push('watchman');B.airfield.train.push('spyplane');

/* ---- School and Bakery: hooks on the gather rate and on a new villager ---- */
{const g0=gRate;gRate=function(u,k){let r=g0(u,k);if(u.sch)r*=1.1;if(k==='farm'&&has33(u.o,'bakery'))r*=1.2;return r};
 const m0=mkUnit;mkUnit=function(t,o,x,y,a,b,c){const u=m0(t,o,x,y,a,b,c);if(u&&t==='villager'&&S&&S.t>1&&has33(o,'school'))u.sch=1;return u}}
/* ---- Palace: only one; Sally Port: lets its own side through once built ---- */
{const c0=v120Place;v120Place=function(t,x,y,o){if(B[t].pal&&blds.some(b=>b.o===o&&B[b.type].pal&&!b.dead))return false;return c0(t,x,y,o)};const w0=v120Why;v120Why=function(t,x,y){return (B[t].pal&&blds.some(b=>b.o===0&&B[b.type].pal&&!b.dead)&&'you already have a palace: a kingdom has only one')||w0(t,x,y)};
 const o0=onBuilt;onBuilt=function(b,s){o0(b,s);if(B[b.type].sal)block[b.y*W+b.x]=3}}

/* ---- once a second: who owns what ---- */
function has33Tick(v){const h={};for(const b of blds){if(b.dead||b.built<1||b.o<0)continue;const d=B[b.type];if(b.type==='school'||b.type==='bakery'||b.type==='vault'||d.pal){(h[b.o]||(h[b.o]={}))[d.pal?'palace':b.type]=1}if(d.sal&&block[b.y*W+b.x]!==3)block[b.y*W+b.x]=3}v.has=h}

/* ---- towns that fall are plundered; the palace pays and its loss costs ---- */
/* when a town or palace was last struck by an enemy, so a town pulled down by its own owner is not plundered */
{const k0=kill;kill=function(e,by,silent){/* pulled down or cleared away, not brought down in battle: no plunder */if(silent&&e&&e.k==='b'&&S&&S.v133&&S.v133.tcd)delete S.v133.tcd[e.id];return k0(e,by,silent)}}
{const n0=noteFoe;noteFoe=function(t,ao,key){n0(t,ao,key);if(t&&t.k==='b'&&ao>=0&&S&&S.v133&&(t.type==='tc'||t.type==='castle'||B[t.type].pal)&&isEnemy(ao,t.o))(S.v133.tcd||(S.v133.tcd={}))[t.id]=[S.t,ao]}}
function plunder33(v){const now={};for(const b of blds){if(b.dead||b.built<1||b.o<0)continue;if(b.type==='tc'||b.type==='castle'||B[b.type].pal)now[b.id]=b.o}
 for(const id in v.tcs){const was=v.tcs[id];if(now[id]===was)continue;const vic=P[was];if(!vic)continue;let by=now[id];if(by==null){/* destroyed: only a town brought down in battle counts, not one its owner pulled down */const h=v.tcd&&v.tcd[id];if(!h||!(S.t-h[0]<30))continue;by=h[1]}if(by==null||!P[by]||by===was||!isEnemy(by,was))continue;
  const e=ents.get(+id),pal=v.pal&&v.pal[id];const share=pal?.25:has33(was,'vault')?.05:.15,g=Math.min(pal?900:500,Math.floor(Math.max(0,vic.res.gold)*share));if(g<5)continue;vic.res.gold-=g;P[by].res.gold+=g;
  const at=e?{x:bcx(e),y:bcy(e)}:null;if(by===0)say33(0,pal?`Their palace has fallen: ${g} gold from the royal treasury is yours.`:`The town is ours: your soldiers carry off ${g} gold.`,'good',at);else if(was===0)say33(0,pal?`Your palace has fallen. The ${P[by].civN} carry off ${g} gold.`:has33(0,'vault')?`A town has fallen, but the vault held: only ${g} gold was lost.`:`A town has fallen and the ${P[by].civN} carry off ${g} gold. A Treasury Vault would have kept most of it.`,'bad',at);
  if(typeof chron==='function'&&(by===0||was===0))chron(by===0?`We plundered ${g} gold from a fallen ${pal?'palace':'town'} of the ${vic.civN}.`:`The ${P[by].civN} plundered ${g} gold from our fallen ${pal?'palace':'town'}.`)}
 v.tcs=now;if(v.tcd)for(const id in v.tcd)if(now[id]==null)delete v.tcd[id];v.pal={};const paid={},keep=v.palK||(v.palK={}),kp={};/* the palace a kingdom already had is the one it keeps */for(const b of blds)if(!b.dead&&B[b.type].pal&&b.built>=1&&keep[b.o]===b.id)kp[b.o]=b.id;for(const b of blds.slice().sort((a,b)=>a.id-b.id))if(!b.dead&&B[b.type].pal&&b.built>=1){v.pal[b.id]=1;const p=P[b.o];if(kp[b.o]==null)kp[b.o]=keep[b.o]=b.id;if(kp[b.o]!==b.id){/* a second palace won by coup or treaty is pulled down: one to a kingdom */if(b.o===0)say33(0,'A kingdom can hold only one palace. The one you took over has been pulled down.','',{x:bcx(b),y:bcy(b)});delete v.pal[b.id];delete now[b.id];kill(b,null,true);if(p)calcPop(p);continue}paid[b.o]=1;if(p&&p.alive!==false)p.res.gold+=.3+.12*(p.phase||0)}}

/* ---- Watchmen: unmask spies, walk the rounds ---- */
function watch33Tick(){for(const u of units){if(!ud(u).wat||u.dead||u.gar)continue;for(const e of units)if(e.type==='spy'&&isEnemy(u.o,e.o)&&!e.gar&&Math.hypot(e.x-u.x,e.y-u.y)<7){if(!(e.exposed>S.t+1)&&u.o===0)say33(0,'Your watchman has spotted a spy!','good',{x:e.x,y:e.y});e.exposed=Math.max(e.exposed||0,S.t+4);if(!u.task)u.task={k:'atk',id:e.id}}
  if(u.task||u.path&&u.path.length){u.x33i=S.t;continue}if(S.t-(u.x33i||0)<5+(u.id%4))continue;u.x33i=S.t;const home=towns33(u.o).sort((a,b)=>Math.hypot(bcx(a)-u.x,bcy(a)-u.y)-Math.hypot(bcx(b)-u.x,bcy(b)-u.y))[0];if(!home)continue;
  const near=blds.filter(b=>b.o===u.o&&!b.dead&&!B[b.type].flat&&!B[b.type].wall&&Math.hypot(bcx(b)-bcx(home),bcy(b)-bcy(home))<14);if(!near.length)continue;const b=near[(Math.random()*near.length)|0],sp=spotsNear({x:bcx(b)+(Math.random()<.5?-1:1)*(b.w/2+1),y:bcy(b)+(Math.random()<.5?-1:1)*(b.h/2+1)},1,false)[0];if(sp){u.task={k:'move',x:sp.x,y:sp.y,x33:1};u.path=null}}}

/* ---- Siege camp: soldiers pitch it; it heals ---- */
function camp33Tick(){for(const b of blds){if(!B[b.type].camp||b.dead)continue;const cx=bcx(b),cy=bcy(b);
  if(b.built<1){if(near33(b.o,cx,cy,5.5,isSold33)>=2){if(!b.started){b.started=1;evict(b)}const tm=B[b.type].tm,mx=bMaxHp(b);b.built=Math.min(1,b.built+1/tm);b.hp=Math.min(mx,b.hp+mx/tm);if(b.built>=1)onBuilt(b)}continue}
  for(const u of units){if(u.dead||u.gar||isEnemy(u.o,b.o)||u.o<0||ud(u).air||Math.hypot(u.x-cx,u.y-cy)>6.5)continue;const mx=uMaxHp(u);if(u.hp<mx&&S.t-(u.dmgT||-9)>4)u.hp=Math.min(mx,u.hp+(ud(u).tag==='sie'?3:1.5))}}}

/* ---- Spy plane: photographs stay in view ---- */
function photo33Tick(v){const E=S.v120&&S.v120.eyes;if(!E)return;for(const u of units){if(!ud(u).photo||u.dead||u.gnd||u.gar)continue;const q=u.x33p;if(q&&Math.hypot(u.x-q[0],u.y-q[1])<5)continue;u.x33p=[u.x,u.y];E.push({x:u.x,y:u.y,r:8,until:S.t+120,o:u.o});
   if(u.o!==0&&isEnemy(u.o,0)&&S.t>(v.phT||0)&&blds.some(b=>b.o===0&&!b.dead&&Math.hypot(bcx(b)-u.x,bcy(b)-u.y)<9)){v.phT=S.t+150;say33(0,'An enemy spy plane is photographing your town.','bad',{x:u.x,y:u.y})}}}

/* ---- Mayors: a town that runs itself ---- */
function mayor33Tick(){const p=P[0];if(!p||p.ai||p.alive===false)return;for(const tc of blds){if(tc.o!==0||!tc.x33m||tc.dead||tc.built<1||tc.type!=='tc')continue;const cx=bcx(tc),cy=bcy(tc),said=[];const vils=units.filter(u=>u.o===0&&!u.dead&&!u.gar&&ud(u).tag==='vil'&&Math.hypot(u.x-cx,u.y-cy)<17);
  if(vils.length<10&&!tc.queue.length&&p.pop<p.popCap&&trainList(tc).includes('villager')){const c=costOf(p,U.villager.cost,'u','villager');if(afford(p,c)){pay(p,c);tc.queue.push({u:'villager',p:0,n:1});said.push('ordered a new villager')}}
  const idle=vils.filter(u=>!u.task&&!(u.path&&u.path.length));
  for(const b of blds){if(b.o!==0||b.dead||B[b.type].flat||Math.hypot(bcx(b)-cx,bcy(b)-cy)>17)continue;if(b.built>=1&&b.hp>=bMaxHp(b)*.85)continue;if(units.some(u=>u.o===0&&u.task&&u.task.k==='build'&&u.task.id===b.id))continue;const w=idle.shift()||vils.find(u=>u.task&&u.task.k==='gather');if(!w)break;const prev=w.task&&w.task.k==='gather'?w.task:null;w.task={k:'build',id:b.id,q:[],prev};w.path=null;if(!said.rep){said.rep=1;said.push('sent a villager to mend the '+B[b.type].n.toLowerCase())}}
  if(idle.length){const R=p.res,ord=['food','wood','gold','stone'].sort((a,b)=>(R[a]||0)-(R[b]||0));let put=0;for(const u of idle){if(autoGather(u,[ord[0]],tc)||autoGather(u,[ord[1]],tc)||autoGather(u,ord,tc)){put++;continue}/* nothing close by: look further out */for(const t of ord){const i=nearestRes(RT[t],cx,cy,20,true,false);if(i>=0){u.task={k:'gather',rt:t,tx:i%W,ty:(i/W)|0};u.path=null;put++;break}}}if(put)said.push('put '+put+' idle villager'+(put>1?'s':'')+' to work')}
  /* v135: the mayor says what he did, at most once a minute */if(MAY35.S!==S){for(const k in MAY35)delete MAY35[k];MAY35.S=S}if(said.length&&S.t-(MAY35[tc.id]||-99)>60){MAY35[tc.id]=S.t;toast('🎩 The mayor '+said.slice(0,2).join(' and ')+'.','',{x:cx,y:cy})}}}
const MAY35={};
{const p0=v121Panel;v121Panel=function(b){const r=p0(b);if(b.o===0&&b.built>=1&&b.type==='tc'){r[0]+=btn('v120:mayor','hero',b.x33m?'Mayor: on':'Mayor: off',null,true,b.x33m?'ok':'');r[1]+='m'+(b.x33m?1:0)}return r};
 const a0=v121Act;v121Act=function(k,arg,s){if(k==='mayor'){const b=s.es.find(e=>e.k==='b');if(b){b.x33m=b.x33m?0:1;toast(b.x33m?'This town has a mayor. He keeps ten villagers at work, sends idle hands to whatever you are shortest of, and has damage repaired.':'The mayor steps down. This town waits for your orders again.');lastSig='';panelDirty=true}return true}return a0(k,arg,s)}}

/* ---- Spy tricks ---- */
Object.assign(AB120,{forge:{n:'Forged orders',ic:'amove',cd:120,d:'Enemy soldiers within 7 tiles of the spy get false orders and march home for 20 seconds.'},wiretap:{n:'Wiretap',ic:'bell',cd:150,d:'Within 5 tiles of an enemy Town Centre or Castle (Industrial age on): for 4 minutes you see that rival\'s soldiers wherever they are and hear when they will attack.'}});
{const a0=abils120;abils120=function(u){const out=a0(u);if(u.type==='spy'&&u.o>=0){out.push('forge');if(P[u.o]&&P[u.o].phase>=6)out.push('wiretap')}return out};
 const c0=cast120;cast120=function(u,k,x,y){if(k!=='forge'&&k!=='wiretap')return c0(u,k,x,y);if(abils120(u).indexOf(k)<0||cd120(u,k)>0||u.gar)return false;return k==='forge'?forge33(u):tap33(u)};
 const s0=spyStrike;spyStrike=function(u,b){if(b.type==='vault'||B[b.type].pal)return heist33(u,b);const thief=P[u.o],vic=P[b.o],g0=thief.res.gold;s0(u,b);const got=thief.res.gold-g0;if(got>1&&has33(b.o,'vault')){const back=Math.floor(got/2);thief.res.gold-=back;vic.res.gold+=back;if(u.o===0)say33(0,'Their vault kept half of it from your spy.','bad');else if(b.o===0)say33(0,'Your vault kept half of it safe.','good')}}}
function forge33(u){const got=[];for(const e of units){if(!isEnemy(u.o,e.o)||e.o<0||!isSold33(e)||Math.hypot(e.x-u.x,e.y-u.y)>7)continue;got.push(e);if(got.length>=14)break}
 if(!got.length){say33(u.o,'No enemy soldiers within 7 tiles to send the forged orders to.','bad');return false}setCd(u,'forge');const vo=got[0].o;
 if(watch33(vo,u.x,u.y,9)){u.exposed=S.t+20;say33(u.o,'A watchman saw through the forgery, and your spy is unmasked!','bad',{x:u.x,y:u.y});say33(vo,'Your watchman caught a spy handing out forged orders!','good',{x:u.x,y:u.y});return true}
 for(const e of got){const h=towns33(e.o)[0];if(!h)continue;const sp=spotsNear({x:bcx(h),y:bcy(h)+h.h/2+2},1,false)[0]||{x:bcx(h),y:bcy(h)};e.x33f=S.t+20;e.x33fx=sp.x;e.x33fy=sp.y;e.task={k:'move',x:sp.x,y:sp.y};e.path=null}
 say33(u.o,`Forged orders! ${got.length} enemy soldiers turn for home.`,'good',{x:u.x,y:u.y});say33(vo,'Forged orders! Some of your soldiers are marching home on a spy\'s word. They will not listen for 20 seconds.','bad',{x:got[0].x,y:got[0].y});sfx('horn');return true}
function forge33Tick(){for(const e of units){if(!e.x33f)continue;if(e.x33f<=S.t||e.dead){e.x33f=0;continue}if(!e.task||e.task.k!=='move'||Math.abs(e.task.x-e.x33fx)>.6||Math.abs(e.task.y-e.x33fy)>.6){if(Math.hypot(e.x-e.x33fx,e.y-e.x33fy)>2){e.task={k:'move',x:e.x33fx,y:e.x33fy};e.path=null}}}}
function tap33(u){const b=blds.find(b=>isEnemy(u.o,b.o)&&b.o>=0&&!b.dead&&b.built>=1&&(b.type==='tc'||b.type==='castle')&&rectDist(u.x,u.y,b.x,b.y,b.w,b.h)<5);if(!b){say33(u.o,'The spy must be within 5 tiles of an enemy Town Centre or Castle to tap its line.','bad');return false}
 setCd(u,'wiretap');const v=v3b(),vic=P[b.o];if(watch33(b.o,u.x,u.y,9)){u.exposed=S.t+20;say33(u.o,'A watchman found the tap, and your spy is unmasked!','bad',{x:u.x,y:u.y});say33(b.o,'Your watchman found a spy tapping the telephone line!','good',{x:u.x,y:u.y});return true}
 v.tap[u.o+'>'+b.o]=S.t+240;if(u.o===0&&vic.ai){const ai=vic.ai,m=Math.max(1,Math.round((ai.nextWave-ai.t)/60)),n=units.filter(e=>e.o===vic.i&&isSold33(e)).length;say33(0,`The line is tapped. The ${vic.civN} have ${n} soldiers under arms${ai.saving?' and are saving for the next age: no attack soon':truceOn(0,vic.i)||myTeam(vic.i)?'':`; their next attack is ordered for about ${m} minute${m>1?'s':''} from now`}. For 4 minutes you see their soldiers wherever they go.`,'good',{x:u.x,y:u.y})}
 sfx('ackS');return true}
function tap33Tick(v){const E=S.v120&&S.v120.eyes;for(const k in v.tap){if(v.tap[k]<=S.t){delete v.tap[k];continue}const [a,b]=k.split('>').map(Number);if(!P[a]||!P[b]||P[b].alive===false){delete v.tap[k];continue}
  if(myTeam(a)&&E){let n=0;for(const e of units){if(e.o!==b||!isSold33(e))continue;E.push({x:e.x,y:e.y,r:2.5,until:S.t+1.3,o:a});if(++n>=60)break}}
  else if(P[a].ai&&b===0&&!P[0].ai){/* a computer that listens in strikes while your army is away */const ai=P[a].ai,home=towns33(0)[0];if(home&&!truceOn(0,a)&&!ai.saving){let sx=0,sy=0,n=0;for(const e of units)if(e.o===0&&isSold33(e)){sx+=e.x;sy+=e.y;n++}if(n>=5&&Math.hypot(sx/n-bcx(home),sy/n-bcy(home))>34&&ai.nextWave>ai.t+25)ai.nextWave=ai.t+25}}}}
function heist33(u,b){if((u.spyCd||0)>S.t){say33(u.o,`Your spy must lie low for ${Math.ceil(u.spyCd-S.t)} more seconds.`,'bad');return}const v=v3b(),vic=P[b.o];if(v.loot[u.id]){say33(u.o,'Your spy is already carrying a haul. Get him home with it first.','bad');return}u.spyCd=S.t+90;u.exposed=S.t+25;
 if(watch33(b.o,u.x,u.y,7)){say33(u.o,'Watchmen were guarding the vault. Your spy got nothing and is unmasked!','bad',{x:u.x,y:u.y});say33(b.o,'Your watchmen stopped a break-in at the '+B[b.type].n.toLowerCase()+'!','good',{x:u.x,y:u.y});return}
 const g=Math.min(700,Math.floor(Math.max(0,vic.res.gold)*.3));if(g<10){say33(u.o,'The vault was all but empty.','bad');return}vic.res.gold-=g;v.loot[u.id]={g,from:b.o,o:u.o};u.x33l=g;
 say33(u.o,`Heist! Your spy has ${g} gold from the ${vic.civN} ${B[b.type].n.toLowerCase()}. Get him home to a Town Centre to bank it: if he is caught, they take it back.`,'good',{x:u.x,y:u.y});say33(b.o,`A break-in! A ${P[u.o].civN} spy is running with ${g} gold from your ${B[b.type].n.toLowerCase()}. Catch him before he gets home!`,'bad',{x:u.x,y:u.y});sfx('crash',b.x,b.y);
 if(P[u.o].ai){const h=towns33(u.o)[0];if(h){u.task={k:'move',x:bcx(h),y:bcy(h)+h.h/2+1.5};u.path=null}}}
function heist33Tick(v){for(const id in v.loot){const L=v.loot[id],u=ents.get(+id);if(!u||u.dead||u.o!==L.o){if(P[L.from]){P[L.from].res.gold+=L.g;say33(L.from,`The thief is caught: ${L.g} gold is back in the vault.`,'good');say33(L.o,`Your spy was caught on the way home, and the ${L.g} gold with him.`,'bad')}delete v.loot[id];continue}
  u.exposed=Math.max(u.exposed||0,S.t+3);if(towns33(u.o).some(h=>rectDist(u.x,u.y,h.x,h.y,h.w,h.h)<5)){P[u.o].res.gold+=L.g;u.x33l=0;say33(u.o,`The spy is home: ${L.g} gold banked.`,'good',{x:u.x,y:u.y});say33(L.from,`The thief got away with ${L.g} gold.`,'bad');if(typeof chron==='function'&&(u.o===0||L.from===0))chron(u.o===0?`Our spy carried ${L.g} gold home from a ${P[L.from].civN} vault.`:`A ${P[u.o].civN} thief escaped with ${L.g} gold from our vault.`);delete v.loot[id]}}}

/* ---- Diplomacy: peace treaty, non-aggression pact, coup, protectorate ---- */
CHAT_ASKS.push(['peace','📜','Offer a peace treaty'],['pact','✍️','Non-aggression pact'],['protect','🛡','Offer protection'],['coup','🗡','Stir up a coup (500 gold)']);
Object.assign(CHAT_YOU,{peace:['This war helps neither of us. Let us sign a peace.'],pact:['Let us swear not to attack one another for a time.'],protect:['Put yourself under my protection. Pay me a little, and my army answers when you are attacked.'],coup:['(You send gold to your friends inside their second town.)']});
const endTruce33=i=>{if(!S.truceT)return;const v=v3b(),keep=Math.max(v.pt[i]>S.t?v.pt[i]:0,v.nap[i]>S.t?v.nap[i]:0,v.prot[i]?Math.max(S.truceT[i]||0,S.t+60):0);/* a treaty, pact or protection still standing keeps the peace */S.truceT[i]=S.truceT[i*4]=keep};
function peaceMake33(p,secs){const v=v3b();setTruce(0,p.i,secs);v.pt[p.i]=S.t+secs;chatAdd(p,15);if(typeof chron==='function')chron(`We signed a peace with the ${p.civN}.`,true)}
function coupTown33(o){const ts=towns33(o).filter(b=>b.type==='tc');if(ts.length<2)return null;const m=ts[0];return ts.slice(1).sort((a,b)=>Math.hypot(bcx(b)-bcx(m),bcy(b)-bcy(m))-Math.hypot(bcx(a)-bcx(m),bcy(a)-bcy(m)))[0]}
function coupDo33(by,tc){const o=tc.o,cx=bcx(tc),cy=bcy(tc);let n=0;for(const b of blds.slice()){if(b.o!==o||b.dead||Math.hypot(bcx(b)-cx,bcy(b)-cy)>13)continue;convert(b,by);/* a coup is not a battle: nothing is plundered */if(S.v133&&S.v133.tcs&&S.v133.tcs[b.id]!=null)S.v133.tcs[b.id]=by;n++}terrDirty=true;if(typeof computeFog==='function')computeFog();return n}
{const c0=chatSay;chatSay=function(p,kind,typed){if(kind!=='peace'&&kind!=='pact'&&kind!=='protect'&&kind!=='coup')return c0(p,kind,typed);
  const ai=p.ai,me=P[0],v=v3b(),ally=myTeam(p.i),ma=armyOf(0),ta=armyOf(p.i),log=chatLog[p.i]||(chatLog[p.i]=[]),op=chatOp(p);log.push(['you',typed||chatPick(CHAT_YOU[kind])]);let r='',note='';
  if(ai.chatT==null||S.t-ai.chatT>120){ai.chatT=S.t;ai.chatN=0}ai.chatN++;if(ai.chatN>10){log.push(['them','Enough talk for now. I have a realm to run.']);return}
  if(ally)r=kind==='coup'?'':'We are allies already. What more would you have?';
  else if(kind==='peace'){const pend=ai.pcT>S.t;
   if(v.pt[p.i]>S.t)r='We have a treaty. I keep my word.';
   else if(pend){const g=ai.pcG;if(me.res.gold<g)r=`The price is ${g} gold, and you do not have it.`;else{me.res.gold-=g;p.res.gold+=g;ai.pcT=0;peaceMake33(p,1200);r='Paid, and signed. Twenty minutes of peace.';note=`Peace treaty: you paid ${g} gold. It holds for 20 minutes.`}}
   else if(S.t<(ai.peaceT||0))r='We have spoken of this. My answer has not changed yet.';
   else{ai.peaceT=S.t+180;const k=ma/(ta+1);
    if(k>=1.5){const g=Math.min(600,Math.floor(Math.max(0,p.res.gold)*.5)),tw=k>=2.5?coupTown33(p.i):null;p.res.gold-=g;me.res.gold+=g;let nb=0;if(tw)nb=coupDo33(0,tw);peaceMake33(p,1200);r=tw?'You have beaten us. Take the gold, and the town with it. Only let there be peace.':'You have the stronger army. Take this gold, and let there be peace.';note=`Peace treaty: they pay you ${g} gold${tw?` and hand over a town (${nb} buildings)`:''}. It holds for 20 minutes.`}
    else if(k>=.7){if(op>=-5){peaceMake33(p,1200);r='Neither of us is winning. Peace, then, with no payment either way.';note='Peace treaty signed. It holds for 20 minutes.'}else r='Peace? With you? Not while I can still fight.'}
    else{const g=Math.round(Math.min(900,300+ta*6)/50)*50;if(op<-60)r='You will get peace when your towns are ash.';else{ai.pcT=S.t+90;ai.pcG=g;r=`Peace has a price when you are losing: ${g} gold. Offer again and it is done.`;note='Tap “Offer a peace treaty” again within 90 seconds to pay and sign.'}}}}
  else if(kind==='pact'){const on=v.nap[p.i]>S.t;
   if(on){if(ai.napB>S.t){ai.napB=0;v.nap[p.i]=0;endTruce33(p.i);chatAdd(p,-50);for(const q of P)if(q.ai&&q.i!==p.i&&q.alive!==false)chatAdd(q,-20);ai.nextWave=Math.min(ai.nextWave,ai.t+45);r='Oath-breaker! Every court will hear of this.';note='You broke the pact. Every leader thinks less of you.'}else{ai.napB=S.t+30;r=`Our pact has ${Math.ceil((v.nap[p.i]-S.t)/60)} minutes to run.`;note='Tap again within 30 seconds to BREAK the pact. Every leader will think less of you.'}}
   else if(truceOn(0,p.i))r='We are at peace already. Ask me when it runs out.';
   else if(S.t<(ai.napT||0))r='I have given you my answer on that.';
   else{ai.napT=S.t+180;const busy=P.some(q=>q.i&&q.i!==p.i&&q.alive!==false&&isEnemy(p.i,q.i));if(op>=10||(op>=-10&&busy)){setTruce(0,p.i,900);v.nap[p.i]=S.t+900;chatAdd(p,8);r='Agreed. Fifteen minutes in which neither of us marches on the other. Break it and the world will know.';note='Non-aggression pact signed: 15 minutes.'}else r=chatPick(['I see no reason to tie my own hands.','A pact with you is worth nothing to me yet.','Earn my trust first.'])}}
  else if(kind==='protect'){
   if(v.prot[p.i]){delete v.prot[p.i];endTruce33(p.i);chatAdd(p,-10);r='Then we stand alone again. So be it.';note='You have ended your protection of them.'}
   else if(S.t<(ai.protT||0))r='I have answered you on that.';
   else{ai.protT=S.t+180;if(ta<ma*.6&&op>-40){v.prot[p.i]={since:S.t,pay:S.t+60,due:0,cd:0};setTruce(0,p.i,1500);chatAdd(p,15);r='We are too few to stand alone. Protect us, and you shall have gold every minute.';note='They are your protectorate. They pay you each minute; when they are attacked you must send soldiers.';if(typeof chron==='function')chron(`The ${p.civN} placed themselves under our protection.`,true)}else r=ta>=ma*.6?'Protection? My army is a match for yours. Look to your own walls.':'I would sooner trust a wolf.'}}
  else if(kind==='coup'){const tw=coupTown33(p.i);
   if(S.t<(v.coupT||0))note=`Your friends inside need time: wait ${Math.ceil((v.coupT-S.t)/60)} more minute(s).`;
   else if(!tw)note='They have only one town, and it is loyal. A coup needs a second town to turn.';
   else if(me.res.gold<500)note='A coup costs 500 gold.';
   else{me.res.gold-=500;v.coupT=S.t+240;const cx=bcx(tw),cy=bcy(tw),gar=near33(p.i,cx,cy,12,isSold33);
    if(watch33(p.i,cx,cy,14)){ai.v133w=1;chatAdd(p,-30);r='My watchmen have your plotters in chains. You will pay for this.';note='The coup was found out by their watchmen. 500 gold lost.';ai.nextWave=Math.min(ai.nextWave,ai.t+60)}
    else{const ch=clamp(.35+(gar===0?.25:gar>=4?-.2:0)+(ma>ta?.15:0)+(truceOn(0,p.i)?-.15:0),.1,.8);if(Math.random()<ch){const n=coupDo33(0,tw);chatAdd(p,-40);r='Traitors! You have stolen a town from under me. This means blood.';note=`The coup succeeded: the town and ${n} buildings are yours.`;sfx('win');if(typeof chron==='function')chron(`A coup we paid for turned a town of the ${p.civN} to our side.`,true)}else{chatAdd(p,-30);r='Your plot has failed, and I know who paid for it.';note='The coup failed. 500 gold lost.'}ai.nextWave=Math.min(ai.nextWave,ai.t+60);ai.v133w=1}}}
  if(r)log.push(['them',r]);if(note)log.push(['note',note]);if(log.length>40)log.splice(0,log.length-40)}}
/* treaties, pacts and protectorates as time passes; the computer's own offers and plots */
function dip33Tick(v){const me=P[0];if(!me||me.ai||me.alive===false||S.mission||S.tut||S.spectate)return;
 for(const k in v.prot){const p=P[k],q=v.prot[k];if(!p||p.alive===false||myTeam(p.i)){delete v.prot[k];continue}
  if(S.truceT&&S.truceT[p.i]<S.t+600)setTruce(0,p.i,1500);if(S.t>=q.pay){q.pay=S.t+60;const g=Math.min(30,Math.floor(Math.max(0,p.res.gold)*.1));if(g>0){p.res.gold-=g;me.res.gold+=g;q.sum=(q.sum||0)+g}}
  const tcs=towns33(p.i);let hot=null;for(const t of tcs){for(const f of P){if(f.i===p.i||f.i===0||f.alive===false||!isEnemy(f.i,p.i))continue;if(near33(f.i,bcx(t),bcy(t),12,isSold33)>=3){hot=t;break}}if(hot)break}
  if(q.due){const t0=ents.get(q.at),t=t0&&t0.o===p.i?t0:null;/* a town that has changed hands is no longer theirs to defend */if(!t||t.dead||near33(0,bcx(t),bcy(t),16,isSold33)>=3||!hot){if(t&&!t.dead&&hot)chatAdd(p,10);if(hot||t&&!t.dead)say33(0,hot?`Your soldiers stand with the ${p.civN}. They will remember it.`:`The attack on the ${p.civN} is over.`,'good');q.due=0;q.cd=S.t+180}else if(S.t>q.due){delete v.prot[k];endTruce33(p.i);chatAdd(p,-40);toastH(`${leaderImg(p,34)}<b>${leaderName(p)}</b><br>“You swore to protect us and no one came. We are done with you.”`,'bad');continue}}
  else if(hot&&S.t>q.cd){q.due=S.t+120;q.at=hot.id;pings.push({x:bcx(hot),y:bcy(hot),t:S.t});toastH(`${leaderImg(p,34)}<b>${leaderName(p)}</b><br>“We are attacked! You swore to protect us: send soldiers within two minutes.”`,'bad',{x:bcx(hot),y:bcy(hot)})}}
 if(S.tick%600!==303)return;/* every half minute */
 for(const p of P){if(!p.ai||p.i===0||p.alive===false||myTeam(p.i))continue;const ai=p.ai,op=chatOp(p),ma=armyOf(0),ta=armyOf(p.i);
  if(v.nap[p.i]>S.t&&op<-35){v.nap[p.i]=0;endTruce33(p.i);ai.nextWave=Math.min(ai.nextWave,ai.t+90);toastH(`${leaderImg(p,34)}<b>${leaderName(p)}</b><br>“Our pact is ash. Look to your borders.”`,'bad');continue}
  if(truceOn(0,p.i)||peace()||(typeof dipQ!=='undefined'&&dipQ))continue;
  if(S.t>900&&S.t>(ai.pOfT||0)&&op>=-20&&ta>ma*.7&&ta<ma*1.4&&Math.random()<.12){ai.pOfT=S.t+600;dipAsk(p,'“This war bleeds us both and neither of us is winning. Twenty minutes of peace, with no payment either way?”',()=>{peaceMake33(p,1200);toast('Peace treaty signed with the '+p.civN+'. It holds for 20 minutes.','good')},()=>{chatAdd(p,-5)},'Sign the peace','Fight on');return}
  if(S.t>(ai.nOfT||0)&&op>=30&&Math.random()<.15){ai.nOfT=S.t+600;dipAsk(p,'“We have no quarrel worth dying for. Shall we swear not to attack each other for fifteen minutes?”',()=>{setTruce(0,p.i,900);v.nap[p.i]=S.t+900;chatAdd(p,8);toast('Non-aggression pact signed with the '+p.civN+': 15 minutes.','good')},()=>{chatAdd(p,-4)},'Swear the pact','Refuse');return}
  if(!v.prot[p.i]&&S.t>(ai.prOfT||0)&&op>=0&&ta<ma*.5&&P.some(f=>f.i&&f.i!==p.i&&f.alive!==false&&isEnemy(f.i,p.i)&&towns33(p.i).some(t=>near33(f.i,bcx(t),bcy(t),14,isSold33)>=3))){ai.prOfT=S.t+600;dipAsk(p,'“We are under attack and too few to hold. Take us under your protection: we will pay you gold every minute, and you send soldiers when we call.”',()=>{v.prot[p.i]={since:S.t,pay:S.t+60,due:0,cd:0};setTruce(0,p.i,1500);chatAdd(p,15);toast('The '+p.civN+' are your protectorate.','good')},()=>{chatAdd(p,-8)},'Protect them','Refuse');return}
  /* a rival with gold to spare tries to turn one of your outlying towns */
  if(S.t>600&&S.t>(ai.cpT||0)&&p.res.gold>=900&&op<10&&!ai.saving&&Math.random()<.2){const tw=coupTown33(0);if(!tw)continue;ai.cpT=S.t+480;p.res.gold-=500;const cx=bcx(tw),cy=bcy(tw),at={x:cx,y:cy},nm=tw.nm?tw.nm:'one of your towns';
   if(watch33(0,cx,cy,14)){toast(`Your watchmen uncovered a ${p.civN} plot to seize ${nm}. The plotters are in chains.`,'good',at);chatAdd(p,-5)}
   else if(near33(0,cx,cy,12,isSold33)>=3)toast(`A ${p.civN} plot to seize ${nm} came to nothing: the garrison stayed loyal. A watchman there would catch the plotters.`,'good',at);
   else if(Math.random()<.45){const n=coupDo33(p.i,tw);toast(`A coup! ${p.civN} gold has turned ${nm} against you: ${n} buildings lost. Soldiers or a watchman in a town keep it loyal.`,'bad',at);sfx('horn');if(typeof chron==='function')chron(`A coup paid for by the ${p.civN} turned one of our towns.`,true)}
   else toast(`A ${p.civN} plot to seize ${nm} has failed. Soldiers or a watchman there would make sure of it next time.`,'good',at);return}}}

/* ---- how computer players use it all ---- */
function ai133b(p){const ai=p.ai,o=p.i,v=ai.v133||(ai.v133={n:o,et:{}});const tc=towns33(o)[0];if(!tc)return;const sav=!!ai.saving;const nb=t=>blds.some(b=>b.o===o&&b.type===t&&!b.dead),cx=bcx(tc),cy=bcy(tc),R=p.res;
 if(v.n%4===1&&!sav){for(const [t,ph,k] of [['school',1,1.6],['bakery',1,1.6],['vault',2,1.8],['palace',3,1.6]]){if(p.phase<ph+(ai.diff>=1?0:1)||nb(t))continue;if(t==='bakery'&&blds.filter(b=>b.o===o&&b.type==='field').length<4)continue;if(aiSpare(p,B[t].cost,k)){aiBuild(p,t,cx,cy,5,17);break}}}
 /* a watchman once spies or plots have shown themselves, or from the City age */
 if(v.n%3===2&&!sav&&(ai.v133w||p.phase>=2)&&units.filter(u=>u.o===o&&ud(u).wat).length<(ai.diff>=2?2:1)){const m=blds.find(b=>b.o===o&&b.type==='market'&&b.built>=1&&!b.queue.length);if(m&&trainList(m).includes('watchman')){const c=costOf(p,U.watchman.cost,'u','watchman');if(afford(p,c)&&p.pop<p.popCap){pay(p,c);m.queue.push({u:'watchman',p:0,n:1})}}}
 /* a sally port in a long wall */
 if(v.n%9===5&&!sav&&!nb('sally')&&p.phase>=1){const ws=blds.filter(b=>b.o===o&&b.type==='wall'&&b.built>=1&&!b.dead);if(ws.length>=12&&afford(p,B.sally.cost)){const w=ws[(Math.random()*ws.length)|0],x=w.x,y=w.y;pay(p,B.sally.cost);kill(w,null,true);const b=mkBld('sally',o,x,y,true);b.hp=bMaxHp(b);onBuilt(b,true)}}
 if(peaceO(o))return;
 /* spies: heists on vaults and palaces, forged orders, wiretaps */
 for(const s of units){if(s.o!==o||s.type!=='spy'||s.dead||s.gar)continue;if(cd120(s,'forge')<=0&&units.filter(e=>isEnemy(o,e.o)&&e.o>=0&&isSold33(e)&&Math.hypot(e.x-s.x,e.y-s.y)<6).length>=4){cast120(s,'forge');continue}
  if(p.phase>=6&&cd120(s,'wiretap')<=0&&blds.some(b=>isEnemy(o,b.o)&&b.o>=0&&!b.dead&&(b.type==='tc'||b.type==='castle')&&rectDist(s.x,s.y,b.x,b.y,b.w,b.h)<5)){cast120(s,'wiretap');continue}
  if(!s.task&&!s.x33l&&(s.spyCd||0)<=S.t&&Math.random()<.4){const vs=blds.filter(b=>isEnemy(o,b.o)&&b.o>=0&&!b.dead&&b.built>=1&&(b.type==='vault'||B[b.type].pal));if(vs.length){const b=vs[(Math.random()*vs.length)|0];s.task={k:'spy',id:b.id};s.path=null}}}
 /* a siege camp where the army stands before an enemy town */
 if(v.n%2===0&&!sav&&p.phase>=1&&aiSpare(p,B.siegecamp.cost,1.3)){for(const e of blds){if(!isEnemy(o,e.o)||e.o<0||e.dead||(e.type!=='tc'&&e.type!=='castle'))continue;const ex=bcx(e),ey=bcy(e);const mine=units.filter(u=>u.o===o&&isSold33(u)&&Math.hypot(u.x-ex,u.y-ey)<17);if(mine.length<6)continue;if(blds.some(b=>b.o===o&&B[b.type].camp&&!b.dead&&Math.hypot(bcx(b)-ex,bcy(b)-ey)<26))continue;
   let sx=0,sy=0;for(const u of mine){sx+=u.x;sy+=u.y}sx/=mine.length;sy/=mine.length;const was=aiFreeLand;aiFreeLand=true;let spot=null;try{for(let r=1;r<8&&!spot;r++)for(let k=0;k<10&&!spot;k++){const a=k/10*6.283+r,x=Math.round(sx+Math.cos(a)*r-1),y=Math.round(sy+Math.sin(a)*r-1);if(Math.hypot(x+1.5-ex,y+1.5-ey)>9&&canPlace('siegecamp',x,y,o))spot=[x,y]}}finally{aiFreeLand=was}
   if(spot){pay(p,B.siegecamp.cost);mkBld('siegecamp',o,spot[0],spot[1],false);break}}}
 /* a spy plane, sent over an enemy town now and then */
 if(p.phase>=7){const planes=units.filter(u=>u.o===o&&ud(u).photo);if(!planes.length&&!sav&&v.n%6===3&&R.gold>900){const a=blds.find(b=>b.o===o&&b.type==='airfield'&&b.built>=1&&!b.queue.length);if(a&&trainList(a).includes('spyplane')){const c=costOf(p,U.spyplane.cost,'u','spyplane');if(afford(p,c)&&p.pop<p.popCap){pay(p,c);a.queue.push({u:'spyplane',p:0,n:1})}}}
  for(const u of planes){if(u.task||S.t<(u.x33t||0))continue;u.x33t=S.t+150;const ts=blds.filter(b=>isEnemy(o,b.o)&&b.o>=0&&!b.dead&&(b.type==='tc'||b.type==='castle'));if(!ts.length)continue;const t=ts[(Math.random()*ts.length)|0];u.task={k:'move',x:bcx(t),y:bcy(t)};u.path=null}}}

function v133bTick(v){v3b();has33Tick(v);plunder33(v);watch33Tick();camp33Tick();photo33Tick(v);forge33Tick();tap33Tick(v);heist33Tick(v);if(S.tick%100===43)mayor33Tick();dip33Tick(v)}

/* a small door mark on your own side's sally ports, and a purse over a spy carrying loot */
function V133BDRAW(cull,showAll){if(!S||S.editor)return;for(const b of blds){if(!B[b.type].sal||b.dead||b.built<1||isEnemy(0,b.o)&&!showAll)continue;const p=PJ(b.x+.5,b.y+.5,0);if(!cull(p[0],p[1],40))continue;ctx.fillStyle='rgba(30,20,10,.85)';ctx.beginPath();ctx.moveTo(p[0]-4,p[1]+2);ctx.lineTo(p[0]-4,p[1]-7);ctx.arc(p[0],p[1]-7,4,Math.PI,0);ctx.lineTo(p[0]+4,p[1]+2);ctx.fill();ctx.fillStyle='#d9b35a';ctx.fillRect(p[0]+1.5,p[1]-4,1.5,1.5)}
 for(const u of units){if(!u.x33l||u.dead||(isEnemy(0,u.o)&&!showAll&&!vis[(u.y|0)*W+(u.x|0)]))continue;const p=PJ(u.x,u.y,0);if(!cull(p[0],p[1],40))continue;ctx.fillStyle='#f2cf6a';ctx.beginPath();ctx.arc(p[0],p[1]-30,4,0,6.283);ctx.fill();ctx.fillStyle='#7a5a1a';ctx.font='bold 7px sans-serif';ctx.textAlign='center';ctx.fillText('$',p[0],p[1]-27.5)}}

/* ---- lesson: the new town buildings, a watchman, a spy's trick, a pact and a mayor ---- */
{const L={id:'t17',n:'Crown, Coin and Spies',o:TR_O({startAge:2,rivals:1}),
 intro:'New ways to run a kingdom: a School and a Bakery for your villagers, a Palace for your crown, a Watchman to catch plotters, a spy who forges orders, a pact with a rival and a mayor to mind the town.',goal:'Follow the steps at the top of the screen.',outro:'There is more to try. A Treasury Vault keeps your gold when a town falls. A Sally Port is a hidden door in your wall. A Siege Camp heals your army outside an enemy town. In the chat with a leader you can also offer a peace treaty, offer your protection, or pay for a coup in a second town. From the Industrial age a spy can tap a rival\'s line, and from the Great War a Spy Plane photographs what it flies over.',
 setup(){trBase();const m=S.mission,p=P[0].res;p.gold=Math.max(p.gold,4000);p.wood=Math.max(p.wood,4000);p.stone=Math.max(p.stone,3000);p.food=Math.max(p.food,3000);const tc=blds.find(b=>b.o===0&&b.type==='tc');
  if(!blds.some(b=>b.o===0&&b.type==='market')){const s=trSpot(tc.x+7,tc.y+1,3,3,0);if(s){const b=mkBld('market',0,s.x,s.y,true);b.hp=bMaxHp(b);onBuilt(b,true)}}
  const e=blds.find(b=>b.o===1&&(b.type==='tc'||b.type==='castle'));if(e&&P[1].ai){P[1].ai.op=30;m.ex=e.x+2;m.ey=e.y+2;for(let y=e.y-14;y<=e.y+18;y++)for(let x=e.x-14;x<=e.x+18;x++)if(x>=0&&y>=0&&x<W&&y<H)explored[y*W+x]=1;const s=trSpot(e.x+2,e.y+15,1,1,0);if(s){m.sx=s.x+.5;m.sy=s.y+.5;const u=mkUnit('spy',0,m.sx,m.sy);u.hp=uMaxHp(u);m.spy=u.id}}},
 steps:[['Select a villager and build a School (Economy tab, after the Market). Villagers trained from now on work 10% faster.',()=>blds.some(b=>b.o===0&&b.type==='school'&&b.built>=1)],
  ['Build a Bakery (Economy tab). Every farm now brings in a fifth more food.',()=>blds.some(b=>b.o===0&&b.type==='bakery'&&b.built>=1)],
  ['Build a Palace (Economy tab). It holds 15 more people and pays gold, and you may have only one.',()=>blds.some(b=>b.o===0&&B[b.type].pal&&b.built>=1)],
  ['Select your Market and train a Watchman. He walks the rounds of the town and catches spies and plotters.',()=>units.some(u=>u.o===0&&u.type==='watchman')],
  ['Your spy is waiting beside enemy soldiers (tap the message to go there). Select the spy and press Forged orders: they will march home.',()=>units.some(u=>u.o===1&&u.x33f>S.t)],
  ['Open the chat with the other leader (the speech-bubble button, or press C) and press Non-aggression pact.',()=>!!(S.mission&&S.mission.nap||S.v133&&S.v133.nap&&S.v133.nap[1]>S.t)],
  ['Last, select your Town Centre and turn the Mayor on. He keeps villagers at work while you are busy elsewhere.',()=>blds.some(b=>b.o===0&&b.x33m)]]};
 TRAIN.push(L);L.tick=m=>{/* v135: a pact signed before its step would make the soldiers friends and the forged orders impossible; it counts, and is set aside */if(m.step<5&&S.v133&&S.v133.nap&&S.v133.nap[1]>S.t){m.nap=1;S.v133.nap[1]=0;if(S.truceT)S.truceT[1]=S.truceT[4]=0;toast('Pact noted: that step is already done. It is set aside for now so the lesson can go on.','good')}if(m.step===4&&m.sx!=null){/* the spy and the soldiers he is to fool are kept in place until it is done */let u=ents.get(m.spy);if(!u||u.dead){u=mkUnit('spy',0,m.sx,m.sy);u.hp=uMaxHp(u);m.spy=u.id}if(units.filter(g=>g.o===1&&!g.dead&&isSold33(g)&&Math.hypot(g.x-u.x,g.y-u.y)<6).length<4)for(let k=0;k<5;k++){const q=trSpot(u.x-2+k,u.y+4,1,1,0);if(q){const g=mkUnit('spear',1,q.x+.5,q.y+.5);g.hp=uMaxHp(g);g.stance='hold'}}if(!m.told){m.told=1;toast('Your spy is here, beside their soldiers.','good',{x:u.x,y:u.y})}}return trTick(m,L)};
 MISS.push({id:L.id,camp:1,n:L.n,d:L.goal,start(){startChapter(L)},tick(){const m=S.mission,r=L.tick(m);if(r==='win'){missionWin(L.outro);return true}objBar(r[0],r[1]);return false}})}
