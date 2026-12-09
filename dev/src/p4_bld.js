/* the queue entry a unit is being trained from, while spawn() runs for it (null for rescues, rebuilds and gifts) */let trainQ=null;

/* ---------- buildings ---------- */
/* the unit type a player of this age gets in place of an older one (follows ERA_CONV and that player's upgrades) */
function eraType(p,t){for(const [ph,from,to0] of ERA_CONV){if(p.phase<ph)continue;if(from.indexOf(t)>=0||(U[t]&&U[t].uu&&from.indexOf(U[t].tag==='cav'?'UUC':'UUF')>=0)){let to=to0,n=0;while(p.upg&&p.upg[to]&&n++<12)to=p.upg[to];if(U[to])t=to}}return t}
/* nations change their name with the age: [Industrial and Great War, World War and Modern] */
const CIV_ERA={english:['British Empire','United Kingdom'],french:['French Empire','French Republic'],germans:['German Empire','German Federation'],castilians:['Kingdom of Spain','Spanish Republic'],byzantines:['Kingdom of Greece','Hellenic Republic'],saracens:['Sultanate of Egypt','Arab Republic'],
 vikings:['Kingdom of Denmark','Nordic Alliance'],celts:['Kingdom of Ireland','Irish Republic'],japanese:['Empire of Japan','State of Japan'],chinese:['Qing Empire','Republic of China'],mongols:['Mongol Khanate','Mongolian Republic'],scots:['Kingdom of Scotland','Scottish Republic'],
 poles:['Polish Commonwealth','Polish Republic'],rus:['Russian Empire','Soviet Union'],ottomans:['Ottoman Empire','Turkish Republic'],persians:['Persian Empire','Imperial State of Iran'],koreans:['Korean Empire','Republic of Korea'],malians:['Mali Empire','Republic of Mali'],ethiopians:['Ethiopian Empire','Ethiopian Empire']};
function civEra(p){const e=CIV_ERA[p.civ],n=!e||p.phase<6?CIVS[p.civ].n:e[p.phase>=8?1:0];if(p.civN!==n)p.civN=n}
function eraOut(p,t){for(const [ph,from] of ERA_CONV)if(p.phase>=ph&&(from.indexOf(t)>=0||(U[t]&&U[t].uu&&from.indexOf(U[t].tag==='cav'?'UUC':'UUF')>=0)))return true;return false}
function trainList(b){const d=B[b.type];if(!d.train)return[];const p=P[b.o],civ=CIVS[p.civ];const tl=eraPick(ERA_TRAIN[b.type],p.phase)||d.train.filter(t=>t==='UU'||t==='HERO'||!eraOut(p,t));return [...new Set(tl.map(t=>{t=t==='UU'?civ.uu:t==='HERO'?civ.hero:t;let n=0;while(p.upg&&p.upg[t]&&n++<12)t=p.upg[t];return t}))].filter(t=>U[t]&&!(U[t].custom&&P[b.o].ai)&&!(U[t].civs&&!U[t].civs[p.civ]))}
/* era shift: runs whenever a player's phase is not the one we last handled (age-up, load, scenarios, test hooks) */
const SOFT34={inf:1,arc:1,vil:1,mon:1,spy:1,kng:1};const soft34=(p,u)=>p.soft&&u.k==='u'&&(SOFT34[ud(u).tag]||/* a downed pilot and an Astronaut are on foot too, though tagged as traders */ud(u).pilot||ud(u).hum)&&!ud(u).air?p.soft:1;
function eraShift(p){if(!p)return;civEra(p);if(p._era===p.phase)return;const first=p._era==null;p._era=p.phase;if(p.phase<4)return;let nU=0,nB=0;
 // free line upgrades from the age before last
 for(let k=0;k<6;k++){let any=0;for(const id in TECH){const t=TECH[id];if(!t.upg||t.ph<5||t.ph>p.phase-1||p.techs.indexOf(id)>=0||(t.req&&p.techs.indexOf(t.req)<0))continue;p.techs.push(id);p.upg=p.upg||{};p.upg[t.upg.from]=t.upg.to;for(const u of units)if(u.o===p.i&&u.type===t.upg.from){const f=u.hp/uMaxHp(u);u.type=t.upg.to;u._sp=null;u.hp=f*uMaxHp(u)}for(const b of blds)if(b.o===p.i)for(const q of b.queue)if(q.u===t.upg.from)q.u=t.upg.to;for(const b of blds)if(b.o===p.i&&b.queue.some(q=>q.t===id)){b.queue=b.queue.filter(q=>q.t!==id);for(const r in t.cost)p.res[r]+=t.cost[r]}any=1}if(!any)break}
 let nT=0;if(p.phase>=5){const hb=blds.filter(b=>b.o===p.i).map(b=>[b,b.hp/bMaxHp(b)]),hu=units.filter(u=>u.o===p.i).map(u=>[u,u.hp/uMaxHp(u)]);for(const id in TECH){const t=TECH[id];if(t.up||t.upg||t.ph>p.phase-4||p.techs.indexOf(id)>=0)continue;p.techs.push(id);nT++;for(const b of blds)if(b.o===p.i&&b.queue.some(q=>q.t===id)){b.queue=b.queue.filter(q=>q.t!==id);for(const r in t.cost)p.res[r]+=t.cost[r]}}if(nT){recomputeMods(p);for(const [b,f] of hb)b.hp=Math.max(1,f*bMaxHp(b));for(const [u,f] of hu)u.hp=Math.max(1,f*uMaxHp(u))}}
 const res=t=>{let n=0;while(p.upg&&p.upg[t]&&n++<12)t=p.upg[t];return t};
 for(const [ph,from,to0] of ERA_CONV){if(p.phase<ph)continue;const to=res(to0),D=U[to];if(!D)continue;const hit=t=>from.indexOf(t)>=0||(U[t]&&U[t].uu&&from.indexOf(U[t].tag==='cav'?'UUC':'UUF')>=0);
  for(const u of units){if(u.o!==p.i||u.dead||!hit(u.type)||ud(u).hero||!!U[u.type].nav!==!!D.nav)continue;const f=u.hp/uMaxHp(u);u.type=to;u._sp=null;u.r=RAD[D.tag]||.3;u.hp=Math.max(1,f*uMaxHp(u));if(u.task&&(u.task.k==='gather'||u.task.k==='dock'))u.task=null;nU++}
  for(const b of blds)if(b.o===p.i)for(const q of b.queue)if(q.u&&hit(q.u))q.u=to}
 for(const [ph,from,to] of ERA_BLD){if(p.phase<ph||!B[to])continue;for(const b of blds){if(b.o!==p.i||b.type!==from)continue;const f=b.hp/bMaxHp(b);b.type=to;b.hp=Math.max(1,f*bMaxHp(b));b.cd=0;nB++}}
 if(nT&&p.i===0&&!first)toast(nT+' old skill'+(nT>1?'s are':' is')+' now common knowledge (learned free).','good');if(nT&&typeof panelDirty!=='undefined')panelDirty=true;if(nU||nB){evictSprites(p.i);if(typeof panelDirty!=='undefined')panelDirty=true;if(p.i===0&&!first)toast('Your realm moves with the times: '+(nU?nU+' old unit'+(nU>1?'s':'')+' re-equipped':'')+(nU&&nB?', ':'')+(nB?nB+' old building'+(nB>1?'s':'')+' rebuilt':'')+'.','good')}}
let eraSwN=0;function eraTick(){if(typeof P==='undefined'||!P)return;for(const p of P)if(p&&p.alive!==false&&p._era!==p.phase)eraShift(p);if(++eraSwN%4===0&&typeof eraSweep==='function')for(const p of P)if(p&&p.alive!==false)eraSweep(p)}

function spawn(b,type){const nav=!!U[type].nav;const p=freeAround(b,null,null,U[type].air?3:nav);
 if(type==='sheep'){const a=mkAnimal('sheep',p.x,p.y,b.o);a.hx=p.x;a.hy=p.y;P[b.o].st.trained++;return a}
 const u=mkUnit(type,b.o,p.x,p.y);P[b.o].st.trained++;if(b.o===0)sfx('ready');u.home={x:p.x,y:p.y};if(S.space){const k=wAt(b.x,b.y);if(k>0){u.w0=k;calcPop(P[b.o])}}/* v131: born in a colony, so not one of Earth's people */
 const r=b.rally;if(r&&!nav){if(r.rt&&canGather(u,r.rt==='food'?'berry':r.rt)&&resT[r.ty*W+r.tx]===RT[r.rt])u.task={k:'gather',rt:r.rt,tx:r.tx,ty:r.ty};
  else if(r.bid&&ents.has(r.bid)&&canBuild(u)){const e=ents.get(r.bid);if(e.o===u.o){if(e.type==='field'&&e.built>=1)u.task={k:'field',id:e.id};else if(e.built<1)u.task={k:'build',id:e.id,q:[]};else if(B[e.type].gar)u.task={k:'gar',id:e.id}}}
  else u.task={k:'move',x:r.x,y:r.y}}
 else if(!r&&!nav&&b.o===0&&ud(u).tag==='vil'&&SETS.autowork!==0&&!S.tut&&!(S.mission&&S.mission.train))autoWork(u,b);
 else if(nav&&type==='fishboat'){const i=nearestRes(5,b.x+1,b.y+1,20,false,true);if(i>=0)u.task={k:'gather',rt:'fish',tx:i%W,ty:(i/W)|0}}
 else if(nav&&r){u.task={k:'move',x:r.x,y:r.y}}
 return u}
function phaseCount(p,ph){let n=0;for(const b of blds){if(b.o!==p.i||b.built<1)continue;const d=B[b.type];if(d.wall||d.flat||b.type==='outpost'||b.type==='palisade')continue;if(ph===0||d.ph>=1)n++}return n}
function phaseReady(p,id){const t=TECH[id];if(!t.up)return true;return phaseCount(p,t.ph)>=t.need}
function applyTech(p,id){const t=TECH[id];if(t.upg){p.upg=p.upg||{};p.upg[t.upg.from]=t.upg.to;for(const u of units){if(u.o!==p.i||u.type!==t.upg.from)continue;const f=u.hp/uMaxHp(u);u.type=t.upg.to;u._sp=null;u.hp=f*uMaxHp(u)}for(const b of blds)if(b.o===p.i)for(const q of b.queue)if(q.u===t.upg.from)q.u=t.upg.to;if(p.i===0){toast(TECH[id].n+' upgrade complete!','good');sfx('ready')}panelDirty=true;lastSig='';}
 if(t.up){const bb=blds.filter(b=>b.o===p.i).map(b=>[b,b.hp/bMaxHp(b)]);evictSprites(p.i);p.phase=t.up;recomputeMods(p);for(const [b,f] of bb)b.hp=f*bMaxHp(b);eraShift(p);if(p.i===0){toast('You have entered the '+PHASE[p.phase]+' Phase!','good');sfx('fanfare');chron(`Our realm entered the ${PHASE[p.phase]} Phase.`)}else{if(isEnemy(0,p.i))chron(`Word came that the ${p.civN} had entered the ${PHASE[p.phase]} Phase.`);if(vis0(p))toast(p.civN+' entered the '+PHASE[p.phase]+' Phase','bad')}panelDirty=true;return}
 const before=blds.filter(b=>b.o===p.i).map(b=>[b,b.hp/bMaxHp(b)]);const ub=units.filter(u=>u.o===p.i).map(u=>[u,u.hp/uMaxHp(u)]);
 p.techs.push(id);recomputeMods(p);for(const [b,f] of before)b.hp=f*bMaxHp(b);for(const [u,f] of ub)u.hp=f*uMaxHp(u);
 if(p.i===0)sfx('ready');panelDirty=true}
const vis0=p=>true;
function recomputeMods(p){p.m=newMods();p.m.bhp+=[0,0,.1,.25,.35,.45,.55,.65,.75,.85,.95][p.phase||0];CIVS[p.civ].mods(p.m);for(const k of p.techs)(TECH[k].fx&&TECH[k].fx(p.m))}
function inQueue(o,id){return blds.some(b=>b.o===o&&b.queue.some(q=>q.t===id))}
function techOk(p,id){const t=TECH[id];if(t.up)return p.phase===t.ph&&!inQueue(p.i,id);return p.phase>=t.ph&&p.techs.indexOf(id)<0&&!inQueue(p.i,id)&&(!t.req||p.techs.indexOf(t.req)>=0)&&!(TECH_OUT[id]&&p.phase>=TECH_OUT[id])&&!(t.upg&&eraOut(p,t.upg.from))}
function unitOk(p,type,b){const d=U[type];if(p.phase<d.ph)return false;if(d.boss&&bossHas(p))return false;/* v126: one great machine at a time */if(type==='train'){/* one goods train for each station */let st=0,tr=0;for(const x of blds)if(x.o===p.i&&x.type==='station'){if(x.built>=1)st++;tr+=x.queue.filter(q=>q.u==='train').length}for(const u of units)if(u.o===p.i&&u.type==='train'&&!(u.rt&&u.rt.troop))tr++;if(tr>=Math.max(1,st))return false}if(d.hero){if(p.hero&&ents.has(p.hero))return false;if(blds.some(x=>x.o===p.i&&x.queue.some(q=>q.u===type)))return false}return true}
function qTime(q){const p=1;if(q.u){return U[q.u].tm*Math.pow(q.n||1,.8)}return TECH[q.t].tm}
function updBld(b,dt){const d=B[b.type],p=P[b.o];
 if(b.built<1)return;
 if(d.income&&p.alive!==false){if(!p._facN||(S.tick+b.id)%40===0)p._facN=blds.filter(x=>x.o===b.o&&B[x.type].income&&x.built>=1).length||1;const g=d.income*(p.m.factory||1)*dt/Math.sqrt(p._facN);p.res.gold+=g;p.st.gath+=g}
 if(b.queue.length){const q=b.queue[0];const tm=qTime(q)/(q.u?p.m.train*(b.lvl&&UPG[b.type]&&UPG[b.type].train||1):1);
  if(q.p<tm)q.p+=(b.npw?dt*.5:dt)*(q.t?univMul(b.o):1);/* v131: a colony short of power works at half speed */
  if(q.t&&q.p>=tm){/* v132: outside the guard, so research pushed past its time by a Research Lab still finishes */b.queue.shift();applyTech(p,q.t)}
  if(q.u&&q.p>=tm){const n=q.n||1;const spk=S.space?wAt(b.x,b.y):0;const room=q.u==='sheep'?n:spk>0?spCap(b.o,spk)-spHere(b.o,spk):p.popCap-p.pop;/* v131: a colony has its own limit */if(room>=1){const k=Math.min(n-(q.done||0),room);trainQ=q;try{for(let i=0;i<k;i++)spawn(b,q.u)}finally{trainQ=null}q.done=(q.done||0)+k;if(q.done>=n)b.queue.shift()}else if(b.o===0)toastOnce(spk>0?'dome'+spk:'house',spk>0?'The colony is full: build a Living Dome.':'You need more houses! Population is full.',20)}}
 if(b.queue.length>1&&b.queue[0].u)univSide(b,p,dt);/* v133: with a University a building goes on researching while it trains */
 if(d.gate&&b.built>=1){if((S.tick+b.id)%4===0){let near=false;if(!b.locked)for(const u of units){if(u.gar||u.air||!gateFriend(b,u.o))continue;if(rectDist(u.x,u.y,b.x,b.y,b.w,b.h)<1.5){near=true;break}}if(near&&!b.openT)sfx(stoneGate(b.type)?'chain':'creak',b.x+b.w/2,b.y+b.h/2);b.openT=near?1:0}b.open=(b.open||0)+clamp((b.openT||0)-(b.open||0),-dt*(stoneGate(b.type)?1.1:1.8),dt*(stoneGate(b.type)?1.1:1.8))}
 if(b.cp<cpMax(b)&&(!b.capT||S.t-b.capT>1.5))b.cp=Math.min(cpMax(b),b.cp+(3+b.gar.length*2)*dt);
 if(b.gar.length){const h=(d.heal||1)*p.m.heal*dt;for(const id of b.gar){const u=ents.get(id);if(u&&u.hp<uMaxHp(u))u.hp=Math.min(uMaxHp(u),u.hp+h)}}
 if(!peaceO(b.o)&&b.built>=1&&(S.tick+b.id)%20===0&&((d.wall&&p.m.spikes)||(p.m.boil&&(b.type==='tower'||b.type==='castle'||stoneGate(b.type)))))scald(b,p);
 const A=d.arr&&bArr(b);/* v128: the gun a building fires steps up with its owner's age (ERA_ARR) */if(A&&!peaceO(b.o)&&(!d.wall||b.gar.length)&&!b.npw/* v131: no power, no laser */){b.cd-=dt;if(b.cd<=0){const r=A.r+p.m.rng+(b.lvl&&UPG[b.type]&&UPG[b.type].rng||0)+Math.max(b.w,b.h)/2+((b.type==='tower'||b.type==='castle')?(p.m.towerRng||0):0);const c=ec(b);let e=null,bd=r;
  for(const u of units){if(!isEnemy(b.o,u.o)||u.gar||(A.air&&!u.air)||((u.type==="spy"||U[u.type].sneak)&&!(u.exposed>S.t))||camoOn(u))continue;const dd=Math.hypot(u.x-c.x,u.y-c.y);if(dd<bd){bd=dd;e=u}}
  if(e){const n=A.fix?A.n:Math.min(14,(b.lvl&&UPG[b.type]&&UPG[b.type].arr||0)+A.n+(A.n?p.m.towerArr*(b.type==='tower'||b.type==='sentry'?1:0):0)+b.gar.filter(id=>{const g=ents.get(id);return g&&ud(g).tag!=='vil'||b.type==='tc'}).length),a=A.a+p.m.atk.p;
   for(let k=0;k<n;k++)shoot(c.x+(Math.random()-.5)*b.w*.6,c.y-.8-(Math.random()*.4),e,dmgTo(a,'p',A.bon||null,e),b.o,b.id,A.kind||'arrow',A.kind==='ball'?.8:0);/* v134: a great gun (soft) is poor against men on foot; worked out for each man the shell lands on */if(A.soft&&projs.length)projs[projs.length-1].soft=A.soft;b.cd=A.cd||2}else b.cd=.4}}}
function scald(b,p){const dm=(b.type==='tower'||b.type==='castle'||stoneGate(b.type))&&p.m.boil?12:0,sp=B[b.type].wall&&p.m.spikes?2:0;const dmg=dm+sp;if(!dmg)return;
 for(const u of units){if(u.gar||!isEnemy(b.o,u.o))continue;if(rectDist(u.x,u.y,b.x,b.y,b.w,b.h)<.9){hit(u,dmg,b.o);if(Math.random()<.5)fx.push({k:'dust',x:u.x,y:u.y,t:0,life:.5,s:.3})}}}
function autoRepair(p){if(!p.autoRep||peace()&&false)return;let n=0;for(const b of blds){if(n>=3)break;if(b.o!==p.i||b.built<1||b.hp>=bMaxHp(b)*.96||B[b.type].flat||S.t-(b.dmgT||-99)<6)continue;
 const on=units.filter(u=>u.o===p.i&&u.task&&u.task.k==='build'&&u.task.id===b.id).length;if(on>=(b.w>=3?3:1))continue;let best=null,bd=18;
 for(const u of units){if(u.o!==p.i||u.gar||ud(u).tag!=='vil')continue;const t=u.task;if(t&&!(t.k==='gather'||t.k==='field'))continue;const d=rectDist(u.x,u.y,b.x,b.y,b.w,b.h);if(d<bd){bd=d;best=u}}
 if(best){assignBuild([best],[b.id]);n++}}}
function ringBell(o,on){const p=P[o];p.bell=on;if(on&&o===0)sfx(p.phase>=7?'siren':'alarm');
 if(on){const tcs=blds.filter(b=>b.o===o&&(b.type==='tc'||b.type==='castle'||b.type==='tower')&&b.built>=1);if(!tcs.length)return;
  for(const u of units){if(u.o!==o||ud(u).tag!=='vil'||u.gar)continue;let best=null,bd=20;for(const b of tcs){if(b.gar.length+units.filter(x=>x.task&&x.task.k==='gar'&&x.task.id===b.id).length>=(B[b.type].gar||0))continue;const d=rectDist(u.x,u.y,b.x,b.y,b.w,b.h);if(d<bd){bd=d;best=b}}
   if(best){const prev=u.task&&u.task.k!=='gar'?u.task:null;if(prev)prev.ph=null;u.task={k:'gar',id:best.id,prev};u.path=null}}
  if(o===0)toast('The town bell rings! Villagers take cover.','bad')}
 else{for(const b of blds){if(b.o!==o)continue;const keep=[];for(const id of b.gar){const u=ents.get(id);if(!u)continue;if(ud(u).tag==='vil'){u.gar=0;const q=freeAround(b);u.x=q.x;u.y=q.y;u.path=null}else keep.push(id)}b.gar=keep}
  for(const u of units)if(u.o===o&&u.task&&u.task.k==='gar'&&ud(u).tag==='vil')u.task=u.task.prev||null;if(o===0)toast('All clear. Back to work.')}}
function unload(b){ejectAll(b);panelDirty=true}
/* barter: price in gold for 100 units; buying raises the price, selling lowers it */
function barter(p,res,buy){const pr=p.barter[res];const fee=p.m.barter;if(buy){const cost=Math.round(pr*(1+.2*fee));if(p.res.gold<cost)return false;p.res.gold-=cost;p.res[res]+=100;p.barter[res]=Math.min(400,pr*1.06)}
 else{if(p.res[res]<100)return false;const gain=Math.round(pr*(1-.25*fee));p.res[res]-=100;p.res.gold+=gain;p.barter[res]=Math.max(20,pr*.94)}return true}

/* ---------- territory ---------- */
let terrDirty=true,terrEdges=[];
function computeTerritory(){terrDirty=false;terr.fill(0);const best=new Float32Array(N).fill(9);
 for(const b of blds){const d=B[b.type];if(!d.terr||b.built<1)continue;const cx=b.x+b.w/2,cy=b.y+b.h/2,r=d.terr;
  for(let y=Math.max(0,Math.floor(cy-r));y<=Math.min(H-1,Math.ceil(cy+r));y++)for(let x=Math.max(0,Math.floor(cx-r));x<=Math.min(W-1,Math.ceil(cx+r));x++){const f=Math.hypot(x+.5-cx,y+.5-cy)/r;if(f>1)continue;const i=y*W+x;if(f<best[i]){best[i]=f;terr[i]=b.o+1}}}
 terrEdges=[];for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x,o=terr[i];if(!o)continue;if(x+1>=W||terr[i+1]!==o)terrEdges.push([x+1,y,x+1,y+1,o-1]);if(x===0||terr[i-1]!==o)terrEdges.push([x,y,x,y+1,o-1]);if(y+1>=H||terr[i+W]!==o)terrEdges.push([x,y+1,x+1,y+1,o-1]);if(y===0||terr[i-W]!==o)terrEdges.push([x,y,x+1,y,o-1])}}

/* a new villager with no rally point picks the nearest useful work: the resource you hold least of that is in reach */
function autoWork(u,b){const p=P[u.o],cx=Math.round(bcx(b)),cy=Math.round(bcy(b)),R=14,near={},lc=landComp(),uc=lc[(u.y|0)*W+(u.x|0)],reach=(x,y)=>{if(!uc)return true;for(let a=-1;a<=1;a++)for(let c=-1;c<=1;c++){const xx=x+c,yy=y+a;if(xx>=0&&yy>=0&&xx<W&&yy<H&&lc[yy*W+xx]===uc)return true}return false};for(let y=Math.max(0,cy-R);y<=Math.min(H-1,cy+R);y++)for(let x=Math.max(0,cx-R);x<=Math.min(W-1,cx+R);x++){const i=y*W+x,rt=resT[i];if(!rt||rt>4||!explored[i])continue;const k=RTN[rt];if(!canGather(u,rt===4?'berry':k))continue;const dd=Math.hypot(x-cx,y-cy);if((!near[k]||dd<near[k].d)&&reach(x,y))near[k]={d:dd,x,y}}
 const ks=Object.keys(near);if(!ks.length)return;ks.sort((a,c)=>(p.res[a]+near[a].d*6)-(p.res[c]+near[c].d*6));const q=near[ks[0]];u.task={k:'gather',rt:ks[0],tx:q.x,ty:q.y};u.path=null}
