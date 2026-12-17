
/* ---------- state ---------- */
let ter,resT,resA,block,occ,explored,vis,terr,treeK,gS,par,seen,closed;
let elevL=null,cliffM=null;
function alloc(w,h){W=w;H=h;N=w*h;ter=new Uint8Array(N);elevL=new Uint8Array(N);cliffM=new Uint8Array(N);resT=new Uint8Array(N);resA=new Float32Array(N);block=new Uint8Array(N);occ=new Int32Array(N);explored=new Uint8Array(N);vis=new Uint8Array(N);terr=new Uint8Array(N);treeK=new Uint8Array(N);
 gS=new Float32Array(N);par=new Int32Array(N);seen=new Int32Array(N);closed=new Int32Array(N);fogCv.width=W;fogCv.height=H;fogImg=fogCtx.createImageData(W,H)}
let S=null,P=[],units=[],blds=[],animals=[],ents=new Map(),projs=[],fx=[],rubble=[];
let sel=[],placing=null,running=false,paused=false,boxMode=false,cmdMode=null;
const cam={x:0,y:0,z:1};
/* v132: gOrg=[x,y,size,pixel budget] when the ground picture covers one world of the map (each world has its own), null when it covers the whole map */let groundCv=document.createElement('canvas'),gOrg=null;const fogCv=document.createElement('canvas');const fogCtx=fogCv.getContext('2d');let fogImg=null;

/* ---------- helpers ---------- */
const costOf=(p,c,kind,key)=>{const o={};let f=1;if(kind==='u'){const d=U[key];f=(p.m.cost[key]||1)*(p.m.cost.all||1);if(d.tag==='shp'&&!d.air)f*=p.m.shipCost}else if(kind==='t')f=p.m.techCost;for(const r in c)o[r]=Math.round(c[r]*f);return stratCost(p,o,kind,key)};
const afford=(p,c)=>R4.every(r=>(p.res[r]||0)>=(c[r]||0))&&(!c.iron||(p.res.iron||0)>=c.iron)&&(!c.horse||(p.res.horse||0)>=c.horse)&&(!c.oil||(p.res.oil||0)>=c.oil);
const pay=(p,c)=>{for(const r in c)p.res[r]-=c[r]};
const refund=(p,c,f=1)=>{for(const r in c)p.res[r]+=Math.floor(c[r]*f)};
const ec=e=>e.k==='b'?{x:e.x+e.w/2,y:e.y+e.h/2}:{x:e.x,y:e.y};
function rectDist(px,py,x,y,w,h){const dx=Math.max(x-px,0,px-(x+w)),dy=Math.max(y-py,0,py-(y+h));return Math.hypot(dx,dy)}
const edist=(u,e)=>e.k==='b'?rectDist(u.x,u.y,e.x,e.y,e.w,e.h):Math.hypot(u.x-e.x,u.y-e.y)-(e.r||.3);
const ud=u=>U[u.type];
const isMil=u=>{const d=ud(u),t=d.tag;return t!=='vil'&&t!=='mon'&&t!=='trd'&&t!=='kng'&&!(u.type==='fishboat')&&t!=='ani'&&!d.wat/* v133: a watchman is town staff, not army */};
const canFight=u=>ud(u).atk>0&&u.type!=='fishboat';
const isEnemy=(a,b)=>a!==b&&a>=0&&b>=0&&!(P[a]&&P[b]&&P[a].team!=null&&P[a].team===P[b].team)&&!(S&&S.truceT&&S.truceT[a*4+b]>S.t);
const myTeam=o=>o===0||(o>0&&P[o]&&P[0]&&P[o].team!=null&&P[o].team===P[0].team);
const peace=()=>S&&S.t<S.peace;/* v128: in the kids' sandbox each side can be let off the ceasefire on its own (S.sbx.me: you may attack, S.sbx.ai: the computer may). peaceO(o) asks whether player o must hold fire. */const peaceO=o=>peace()&&!(S.sbx&&(P[o]&&P[o].ai?S.sbx.ai:S.sbx.me));
function rankMul(u){return u.rank===3?1.3:u.rank===2?1.2:u.rank===1?1.1:1}
const heroEra=u=>{const d=U[u.type];if(!d||!d.hero)return 0;const ph=P[u.o]?P[u.o].phase:0;return ph>=8?3:ph>=6?2:ph>=4?1:0};
function uMaxHp(u){const d=ud(u),m=P[u.o].m;let h=d.hp;if(d.hero)h*=1+.3*heroEra(u);if(d.uu&&m.eliteUU)h*=1.25;if(d.tag==='vil')h+=m.vhp;if(m.hp[d.tag])h*=1+m.hp[d.tag];return Math.round(h*rankMul(u))}
const bMaxHp=b=>Math.round(B[b.type].hp*P[b.o].m.bhp*(b.lvl&&UPG[b.type]&&UPG[b.type].hp?1+UPG[b.type].hp:1));
const cpMax=b=>Math.round(B[b.type].hp*.5);
function uAtk(u){const d=ud(u),m=P[u.o].m;let a=d.atk*(d.hero?1+.35*heroEra(u):1)+(d.tag==='vil'||d.tag==='sie'?0:m.atk[d.at])+(d.gun?m.gunAtk||0:0);if(d.uu&&m.eliteUU)a*=1.25;a*=rankMul(u);if(u.aura==='atk')a*=1.2;if(u.insp>S.t)a*=1.2;if(u.hungry>=3)a*=.85;if(blessOn(u.o))a*=1.15;if(u.ab&&u.ab.until>S.t){if(u.ab.k==='charge')a*=1.5;else if(u.ab.k==='digin')a*=1.4;else if(u.ab.k==='volley')a*=1.4}return a}
function uArm(u,k){const d=ud(u),m=P[u.o].m,i=k==='m'?0:1;let a=d.arm[i];if(d.tag==='vil')a+=m.varm[i];else if(d.tag!=='sie'&&d.tag!=='shp'&&d.tag!=='trd')a+=m.arm[i];else if(m.marm&&d.tag!=='trd')a+=m.marm[i];/* v127: Reactive Armour covers machines too */if(d.tag==='shp')a+=m.armT.shp;a+=u.rank||0;if(u.aura==='arm')a+=2;if(u.ab&&u.ab.until>S.t){if(u.ab.k==='wall')a+=k==='m'?4:6;else if(u.ab.k==='cover'||u.ab.k==='digin')a+=k==='m'?3:6}return a}
function uRng(u){const d=ud(u),m=P[u.o].m;if(d.hero&&heroEra(u)>=3)return 7;if(!d.rng)return 0;return d.rng+(d.at==='p'&&d.tag!=='sie'?m.rng:0)+(d.tag==='arc'?m.arcRng:0)+(d.gun?m.gunRng||0:0)+(u.ab&&u.ab.k==='brace'&&u.ab.until>S.t?3:0)}
function uSpd(u){const d=ud(u),m=P[u.o].m;let s=d.spd;if(u.slow21>S.t)s*=.55;if(d.amph&&!d.hov&&swims(u))s*=.6;if(P[u.o].dry&&isMotor(u.type))s*=.75;if(S&&S.wx&&S.wx.k!=='clear'){if(d.tag==='shp'){if(S.wx.k==='storm')s*=.7}else s*=.9}if(u.flee>S.t)s*=1.1;if(d.tag==='vil')s*=1+m.vspd;if(m.spd[d.tag])s*=1+m.spd[d.tag];if(u.aura==='spd')s*=1.15;if(u.ab&&u.ab.until>S.t){if(u.ab.k==='charge')s*=1.6;else if(u.ab.k==='wall'||u.ab.k==='cover')s*=.5;else if(u.ab.k==='brace'||u.ab.k==='digin')s=0}if(u.slow>S.t)s*=.55;if(moatN)s*=moatMul(u);if(u.x21&&u.x21.flag)s*=.8;return s}
function uRate(u){const d=ud(u);return d.rate*(d.tag==='inf'?P[u.o].m.infRate:1)*(d.gun===1?P[u.o].m.gunRate||1:1)}
function gRate(u,k){const p=P[u.o],m=p.m;let r=RATE[k]*(1+(m.rate[k]||0))*seasonRate(k)*festMul(u.o);const d=ud(u);
 if(d.tag==='vil'){}else if(d.cit){r*=(k==='berry'||k==='farm'?.5:.75)*(1+m.citGather)*(d.gm&&u.w0>0?d.gm:1)}else if(d.hunter&&k==='hunt')r*=1.6;else if(d.tag==='shp')r*=1;else r*=.5;
 if(u.aura==='gat')r*=1.15;return r*(p.ai?p.ai.bonus:1)}
const canGather=(u,k)=>{const d=ud(u);if(d.tag==='vil')return k!=='fish';if(d.tag==='shp')return u.type==='fishboat'&&k==='fish';if(d.cit)return k!=='fish';if(d.hunter)return k==='hunt';return false};
/* training lessons: rivals never attack */function trHold(o){return !!(S&&S.mission&&S.mission.train&&isEnemy(o,0))}
const canBuild=u=>{const d=ud(u);return d.tag==='vil'||!!d.cit};
function costStr(c){const m={food:'cf',wood:'cw',gold:'cg',stone:'cs2',iron:'ci',horse:'ch'};return Object.keys(c).map(k=>`<i class="${m[k]}"></i>${c[k]}`).join('')}
function need(p,c){const out=[];for(const r in c){const d=c[r]-(p.res[r]||0);if(d>0)out.push(Math.ceil(d)+' more '+r)}return out.join(' and ')}
const land=i=>ter[i]!==1&&ter[i]!==4;
/* your gates open for you and for your team-mates */
const gateFriend=(g,o)=>g.dbm===2||g.o===o||(o>=0&&P[o]&&P[g.o]&&P[o].team!=null&&P[o].team===P[g.o].team);/* v128: a drawbridge held down (dbm 2) lets anybody across; held up it is locked */
const pass=(i,o,nav)=>{if(nav===3)return true;if(nav===5){/* a bulldozer drives through trees */if(ter[i]===0&&block[i]&&!occ[i]&&resT[i]===1)return true;nav=0}if(nav===4){if(ter[i]===4)return false;if(ter[i]===1||ter[i]===2)return block[i]===0;nav=0}if(nav===2){if(ter[i]===4||(ter[i]===1&&!(S&&S.frozen&&iceM&&iceM[i]))||(ter[i]===2&&S&&S.flood>S.t&&!(brM&&brM[i]===1)&&!(S.frozen&&iceM&&iceM[i])))return false;const b=block[i];if(b===0)return true;if(overM&&overM[i]&&!isEnemy(o,overM[i]-1))return true;const g=ents.get(occ[i]);if(g&&B[g.type].wall&&!B[g.type].gate&&g.type!=='wire'&&isEnemy(o,g.o))return true;if(b===3)return !!g&&gateFriend(g,o)&&!g.locked;return false}
 if(nav){if(!(ter[i]===1||ter[i]===2)||(S&&S.frozen&&iceM&&iceM[i]))return false;if(block[i]===0)return true;/* a water gate lets its own side's ships through */if(block[i]===3){const g=ents.get(occ[i]);return !!g&&g.built>=1&&gateFriend(g,o)&&!g.locked}return false}if((ter[i]===1&&!(S&&S.frozen&&iceM&&iceM[i]))||ter[i]===4||(ter[i]===2&&S&&S.flood>S.t&&!(brM&&brM[i]===1)&&!(S.frozen&&iceM&&iceM[i])))return false;const b=block[i];if(b===0)return true;if(overM&&overM[i]&&!isEnemy(o,overM[i]-1))return true;if(b===3){const g=ents.get(occ[i]);return !!g&&gateFriend(g,o)&&!g.locked}return false};
const passXY=(x,y,o,nav)=>x>=0&&y>=0&&x<W&&y<H&&pass(y*W+x,o,nav);

/* ---------- entities ---------- */
function mkUnit(type,o,x,y){const d=U[type];const u={id:S.nid++,k:'u',type,o,x,y,hp:1,path:null,task:null,carry:0,ct:null,cd:0,face:1,an:0,gar:0,th:Math.random(),rp:0,r:RAD[d.tag]||.3,swing:0,work:0,xp:0,rank:0,stance:d.tag==='sie'||d.tag==='mon'||d.tag==='trd'?'def':'agg',nav:d.nav?1:0,air:d.air?1:0,aura:null};
 u.hp=uMaxHp(u);units.push(u);ents.set(u.id,u);P[o].pop++;if(d.hero)P[o].hero=u.id;return u}
function mkAnimal(type,x,y,o=-1){const a={id:S.nid++,k:'a',type,o,x,y,hp:type==='bear'?170:type==='bandit'?60:type==='wolf'?45:type==='boar'?60:type==='deer'?20:12,food:type==='wolf'||type==='bandit'?0:type==='bear'?450:type==='boar'?300:type==='deer'?150:100,carc:false,face:1,an:0,path:null,cd:0,th:Math.random()*3,r:.32,fl:0,hx:x,hy:y};animals.push(a);ents.set(a.id,a);return a}
let roadM=null,roadDirty=true,brM=null;function roadSync(){roadDirty=false;bridgeSync();if(!roadM||roadM.length!==N)roadM=new Uint8Array(N);else roadM.fill(0);for(const b of blds)if(B[b.type].road&&b.built>=1)roadM[b.y*W+b.x]=b.type==='rail'?2:1}
/* sea walls: stone walls and gates may stand in water, up to 8 tiles out from dry land; they cost double there and builders work on them from the shore */
const seaTowerT=t=>t==='tower'||t==='btower'||t==='bunker';const seaWallT=t=>t==='wall'||t==='gate'||t==='gatev'||seaTowerT(t);
/* a tower in the water must stand beside a wall, gate or another tower */
function seaTowerOk(x,y,o){for(let k=0;k<8;k++){const xx=x+DX[k],yy=y+DY[k];if(xx<0||yy<0||xx>=W||yy>=H)continue;const b=ents.get(occ[yy*W+xx]);if(b&&b.k==='b'&&!isEnemy(o,b.o)&&(B[b.type].wall||seaTowerT(b.type)))return true}return false}
function seaOk(x,y){for(let r=1;r<=8;r++)for(let yy=y-r;yy<=y+r;yy++)for(let xx=x-r;xx<=x+r;xx++){if(Math.max(Math.abs(xx-x),Math.abs(yy-y))!==r||xx<0||yy<0||xx>=W||yy>=H)continue;const j=yy*W+xx;if(ter[j]!==1&&ter[j]!==4)return true}return false}
const seaB=b=>{for(let y=b.y;y<b.y+b.h;y++)for(let x=b.x;x<b.x+b.w;x++)if(ter[y*W+x]===1)return true;return false};
function seaCost(type,x,y){const d=B[type];if(!seaWallT(type))return d.cost;for(let yy=y;yy<y+d.h;yy++)for(let xx=x;xx<x+d.w;xx++)if(xx>=0&&yy>=0&&xx<W&&yy<H&&ter[yy*W+xx]===1){const o={};for(const r in d.cost)o[r]=d.cost[r]*2;return o}return d.cost}
function seaStand(b,u){const cx=b.x+b.w/2,cy=b.y+b.h/2,ul=typeof landAt==='function'?landAt(u.x,u.y):0;let best=null,bd=1e9;for(let y=Math.max(1,b.y-11);y<=Math.min(H-2,b.y+b.h+10);y++)for(let x=Math.max(1,b.x-11);x<=Math.min(W-2,b.x+b.w+10);x++){if(!passXY(x,y,u.o,0))continue;if(ul&&landAt(x+.5,y+.5)!==ul)continue;const d=Math.hypot(x+.5-cx,y+.5-cy);if(d<bd){bd=d;best={x:x+.5,y:y+.5}}}return best}
function stampB(b,on){const d=B[b.type];if(d.road)roadDirty=true;for(let y=b.y;y<b.y+b.h;y++)for(let x=b.x;x<b.x+b.w;x++){const i=y*W+x;occ[i]=on?b.id:0;if(d.moat)/* v124: a finished moat is as impassable as water; a drawbridge works like a gate */block[i]=on&&b.built>=1?(d.dbr?3:2):0;else if(!d.flat)block[i]=on?(d.gate?3:2):0}}
function mkBld(type,o,x,y,done){const d=B[type];const b={id:S.nid++,k:'b',type,o,x,y,w:d.w,h:d.h,hp:1,built:done?1:0,queue:[],rally:null,gar:[],cd:Math.random(),started:0,dmgT:0,cp:0,slots:[],wonderT:0};
 blds.push(b);ents.set(b.id,b);stampB(b,true);b.cp=cpMax(b);if(done){b.hp=bMaxHp(b);onBuilt(b,true)}terrDirty=true;return b}
function calcPop(p){let c=0;for(const b of blds)if(b.o===p.i&&b.built>=1&&B[b.type].pop)c+=B[b.type].pop+(b.lvl&&UPG[b.type]&&UPG[b.type].pop||0);p.popCap=Math.min(S.popMax,c);p.pop=units.filter(u=>u.o===p.i).length}
function onBuilt(b,silent){b.built=1;if(B[b.type].moat){stampB(b,true);if(typeof moatClear==='function')moatClear(b)}/* v124: a moat blocks from the moment it is finished */if(b.o===0&&!silent&&['castle','wonder','temple','market','dock'].includes(b.type)&&S&&S.t>5&&!(P[0].st['b_'+b.type]))chron(`The first ${B[b.type].n.toLowerCase()} of our realm was raised ${where(b.x+b.w/2,b.y+b.h/2)}.`);if(b.o===0&&S&&P[0])P[0].st['b_'+b.type]=1;if(B[b.type].road)roadDirty=true;if(B[b.type].wall)P[b.o].st.walls=(P[b.o].st.walls||0)+1;b.hp=Math.max(b.hp,1);calcPop(P[b.o]);terrDirty=true;if(!silent&&b.o===0&&!B[b.type].wall)sfx('built');
 if(b.type==='wonder'){b.wonderT=S.t;if(!silent)toast(P[b.o].phase>=8?(b.o===0?'Your':'The '+P[b.o].civN+'’s')+' rocket is on the pad!'+(S.wonderWin?(b.o===0?' Defend it for 10 minutes until launch to win.':' Destroy it within 10 minutes or they win the space race.'):''):(b.o===0?'Your':P[b.o].civN+'’s')+' Wonder is complete!'+(S.wonderWin?' Hold it for 10 minutes to win.':''),b.o===0?'good':'bad')}
 }
function evict(b){if(B[b.type].flat)return;for(const u of units){if(u.gar||u.nav)continue;if(u.x>b.x-.1&&u.x<b.x+b.w+.1&&u.y>b.y-.1&&u.y<b.y+b.h+.1){const p=freeAround(b,u.x,u.y,false);u.x=p.x;u.y=p.y;u.path=null}}}
/* v135: a ship must not be launched into a puddle beside the dock: true when fewer than 30 water tiles can be reached from this one */
function navPuddle(x,y,o){const seen=new Set([y*W+x]),q=[[x,y]];for(let k=0;k<q.length&&q.length<30;k++){const [cx,cy]=q[k];for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const nx=cx+dx,ny=cy+dy,i=ny*W+nx;if(nx<0||ny<0||nx>=W||ny>=H||seen.has(i)||!passXY(nx,ny,o,true))continue;seen.add(i);q.push([nx,ny])}}return q.length<30}
function freeAround(b,px,py,nav,anyW){let best=null,bd=1e9;for(let r=0;r<7&&!best;r++){for(let y=b.y-1-r;y<=b.y+b.h+r;y++)for(let x=b.x-1-r;x<=b.x+b.w+r;x++){if(x>b.x-1-r&&x<b.x+b.w+r&&y>b.y-1-r&&y<b.y+b.h+r)continue;if(!passXY(x,y,b.o,nav))continue;if(nav&&nav!==3&&!anyW&&navPuddle(x,y,b.o))continue;const d=Math.hypot(x+.5-(px??b.x+b.w/2),y+.5-(py??b.y+b.h+1));if(d<bd){bd=d;best={x:x+.5,y:y+.5}}}}
 if(!best&&nav&&nav!==3&&!anyW)return freeAround(b,px,py,nav,1);
 return best?{x:best.x+(Math.random()-.5)*.3,y:best.y+(Math.random()-.5)*.3}:{x:b.x+b.w/2,y:b.y+b.h+.5}}
function gainXp(u,v){if(!u||u.k!=='u'||!isMil(u)||ud(u).hero)return;u.xp+=v;const r=u.xp>=RANKXP[3]?3:u.xp>=RANKXP[2]?2:u.xp>=RANKXP[1]?1:0;if(r>(u.rank||0)){const f=u.hp/uMaxHp(u);u.rank=r;u.hp=f*uMaxHp(u);promote(u,r);if(u.o===0)fx.push({k:'promo',x:u.x,y:u.y,t:0,life:1.2})}}
function hit(t,d,ao,aid){if(t.dead)return;d=v120Hit(t,d,ao,aid);if(ao>=0){noteHit(t);noteFoe(t,ao)}if(t.k==='a')return hitAnimal(t,d,aid);noteP0Hit(t,ao);if(t.k==='b'&&t.type==='wire'){const a0=aid&&ents.get(aid);if(a0&&a0.k==='u'&&(isMotor(a0.type)||U[a0.type].eng))d*=8}t.hp-=d;t.dmgT=S.t;const a=aid&&ents.get(aid);if(a)gainXp(a,d*.3);
 if(t.o===0&&ao!==0&&ao>=0)alertAttack(t);
 if(t.k==='u'&&t.hp>0&&a&&a.k==='u'&&canFight(t)&&ud(t).tag!=='sie'&&t.stance!=='pas'&&(!t.task||t.task.auto)&&!(a.nav&&!uRng(t))&&!(a.noR&&a.noR[t.o]>S.t&&!(t.task&&t.task.id===aid))&&canHitTarget(t,a)&&!(t.task&&t.task.k==='atk'&&t.task.id===aid))t.task={k:'atk',id:aid,auto:1,resume:t.task&&t.task.resume};
 if(t.hp<=0){if(a){gainXp(a,12);noteKill(a)}kill(t,ao)}}
function kill(e,by,silent){if(e.dead)return;if(!silent)noteKey(e,by);e.dead=true;ents.delete(e.id);v120Kill(e,by,silent);if(e.k==='b'&&e.br)bridgeGone(e);if(e.k==='u'&&e.type==='train'&&!silent&&by!=null&&by>=0)trainLoot(e,by);if(!silent)noteAIKill(e,by);if(e.k==='u'){const cap=!silent&&tryCapture(e,by);if(e.vn&&!cap)vetDeath(e);noteDeath(e);noteFallen(e)}
 if(e.k==='u'){units.splice(units.indexOf(e),1);P[e.o].pop--;P[e.o].st.lost++;if(by!=null&&by>=0&&P[by])P[by].st.kills++;if(P[e.o].hero===e.id)P[e.o].hero=0;
  if(e.gar){const b=ents.get(e.gar);if(b)b.gar=b.gar.filter(i=>i!==e.id)}
  if(e.cargo)for(const id of e.cargo){const c=ents.get(id);if(c){c.gar=0;if(!silent)noteKey(c,by);/* v127: a builder or king lost aboard counts as the killer's blow */kill(c,by,true)}}if(e.k==='u'&&(e.air||(ud(e).tag==='sie'&&ud(e).ph>=7))){fx.push({k:'boom',x:e.x,y:e.y,t:0,life:.8,s:1.3,air:e.air?1:0});sfx('boom',e.x,e.y)}fx.push({k:e.nav&&!e.air?'sink':'die',x:e.x,y:e.y,t:0,life:e.nav&&!e.air?2:1.2,c:PCOL[e.o]});if(!silent)sfx('die',e.x,e.y)}
 else if(e.k==='b'){blds.splice(blds.indexOf(e),1);stampB(e,false);ejectAll(e);
  if(!B[e.type].flat){if(!silent){sfx('crash',e.x+e.w/2,e.y+e.h/2);impact(e.x+e.w/2,e.y+e.h/2,B[e.type].wall?4:7,B[e.type].wall?8:18,debCol(e),e.o===0?45:0);if(e.o===0&&['tc','castle','wonder','market','temple'].includes(e.type))chron(`Our ${B[e.type].n.toLowerCase()} ${where(e.x+e.w/2,e.y+e.h/2)} was destroyed${by!=null&&P[by]?' by the '+P[by].civN:''}.`);else if(e.o!==0&&by===0&&['tc','castle','wonder'].includes(e.type))chron(`Our army destroyed the ${P[e.o].civN} ${B[e.type].n.toLowerCase()} ${where(e.x+e.w/2,e.y+e.h/2)}.`)}rubble.push({x:e.x,y:e.y,w:e.w,h:e.h,t:0});fx.push({k:'dust',x:e.x+e.w/2,y:e.y+e.h/2,t:0,life:1.4,s:e.w})}
  if(by!=null&&by>=0&&P[by]&&by!==e.o)P[by].st.razed++;if(!silent&&by!==e.o)P[e.o].st.blost=(P[e.o].st.blost||0)+1;
  if(e.o===0&&!silent&&by!==0)toast(B[e.type].n+' destroyed','bad');calcPop(P[e.o]);terrDirty=true}
 const k=sel.indexOf(e.id);if(k>=0){sel.splice(k,1);panelDirty=true}}
function ejectAll(b){for(const id of b.gar){const u=ents.get(id);if(u){u.gar=0;const p=freeAround(b,null,null,u.nav);u.x=p.x;u.y=p.y;u.path=null}}b.gar=[]}
function dmgTo(atk,at,bon,t){
 if(t.k==='b'){let d=at==='m'?Math.max(1,atk*.5):atk*.12;if(bon&&bon.bld)d+=bon.bld;return d}
 if(t.k==='a')return atk;
 let d=Math.max(1,atk-uArm(t,at));if(bon){const tg=t.k==='u'&&ud(t).air?'air':ud(t).tag;/* v125: aircraft are not ships */if(bon[tg])d+=bon[tg];if(bon.inf&&tg==='her'&&0)d+=bon.inf}return d}
const BOOM={atrain:.8,railgun:2.1,fieldgun:.7,artillery:.9,howitzer:1.3,spg:1.35,rocket:1.6,bomber:1.8,tank:.8,mtank:.9,mbt:1.05,bazooka:.8,ifv:.5,heli:.7,jet:.75,fighter:.4,destroyer:1.2,dreadnought:1.35,ironclad:.8,carrier:.4,submarine:1,bombard:.6,armcar:.35};
function shoot(x,y,t,d,o,aid,kind,splash){{const s0=aid&&ents.get(aid),ty=s0&&s0.k==='u'?s0.type:'',mod=s0&&(s0.k==='u'?U[ty].ph>=7:P[s0.o]&&P[s0.o].phase>=7);sfx(kind==='rock'?'sling':kind==='shot'?(ty==='mgun'||ty==='gatling'||ty==='smg'||ty==='armcar'||ty==='fighter'||ty==='biplane'||(s0&&s0.k==='b'&&mod)?'mg':'gun'):kind==='ball'?(ty==='bazooka'||ty==='rocket'||ty==='heli'||ty==='bomber'||(s0&&s0.type==='sam')?'rocket':mod?'shell':'cannon'):'bow',x,y)}if(kind==='shot'||kind==='ball')fx.push({k:'smoke',x,y:y+.3,t:0,life:kind==='ball'?1.6:1,s:kind==='ball'?1:.45});const c=ec(t);const dist=Math.hypot(c.x-x,c.y-y);const sh=aid&&ents.get(aid);if(kind==='shot'||kind==='ball')fireStamp(sh,c.x,c.y);const shell=kind==='ball'&&sh&&(sh.k==='u'?U[sh.type].ph>=7:P[sh.o]&&P[sh.o].phase>=7)?1:0;projs.push({shell,boom:sh&&sh.k==='u'?BOOM[sh.type]||0:sh&&sh.k==='b'&&(sh.type==='sam'||sh.type==='bunker')?.6:0,x0:x,y0:y,tid:t.id,tx:c.x,ty:c.y,d,o,aid,kind,t:0,dur:Math.max(.12,dist/(kind==='rock'?7:kind==='shot'?30:kind==='ball'?(shell?24:16):12)),splash})}

/* ---------- pathfinding (land and water) ---------- */
let stampN=1;const hp_=[],hf_=[];
function hpush(i,f){hp_.push(i);hf_.push(f);let k=hp_.length-1;while(k>0){const p=(k-1)>>1;if(hf_[p]<=hf_[k])break;let t=hp_[p];hp_[p]=hp_[k];hp_[k]=t;t=hf_[p];hf_[p]=hf_[k];hf_[k]=t;k=p}}
function hpop(){const top=hp_[0];const li=hp_.pop(),lf=hf_.pop();if(hp_.length){hp_[0]=li;hf_[0]=lf;let k=0;for(;;){const l=2*k+1,r=l+1;let m=k;if(l<hp_.length&&hf_[l]<hf_[m])m=l;if(r<hp_.length&&hf_[r]<hf_[m])m=r;if(m===k)break;let t=hp_[m];hp_[m]=hp_[k];hp_[k]=t;t=hf_[m];hf_[m]=hf_[k];hf_[k]=t;k=m}}return top}
let pathBudget=0;const PB_MAX=14000;function pathBusy(u){if(pathBudget>PB_MAX){u.rp=.05+Math.random()*.15;return true}return false}
/* v135: pieces of ground anybody can walk across (no trees, walls, gates or buildings in the way), numbered; redone every 5 seconds */
let walkC=null,walkCT=-99,walkCFor=null;
function walkComp(){if(walkC&&walkCFor===S&&walkC.length===N&&S.t-walkCT<5&&S.t>=walkCT)return walkC;walkCFor=S;walkCT=S.t;if(!walkC||walkC.length!==N)walkC=new Int32Array(N);const c=walkC;c.fill(0);const fl=S.flood>S.t,ok=i=>block[i]===0&&ter[i]!==1&&ter[i]!==4&&!(ter[i]===2&&fl);let id=0;const st=[];
 for(let i0=0;i0<N;i0++){if(c[i0]||!ok(i0))continue;id++;c[i0]=id;st.push(i0);while(st.length){const i=st.pop(),x=i%W;if(x>0&&!c[i-1]&&ok(i-1)){c[i-1]=id;st.push(i-1)}if(x<W-1&&!c[i+1]&&ok(i+1)){c[i+1]=id;st.push(i+1)}if(i>=W&&!c[i-W]&&ok(i-W)){c[i-W]=id;st.push(i-W)}if(i<N-W&&!c[i+W]&&ok(i+W)){c[i+W]=id;st.push(i+W)}}}return c}
function findPath(o,nav,sx,sy,gx0,gy0,gx1,gy1,adj){
 stampN++;hp_.length=0;hf_.length=0;sx=clamp(sx|0,0,W-1);sy=clamp(sy|0,0,H-1);const s=sy*W+sx;
 const hh=(x,y)=>{const dx=Math.max(gx0-x,0,x-gx1),dy=Math.max(gy0-y,0,y-gy1);return Math.max(dx,dy)+.414*Math.min(dx,dy)};
 gS[s]=0;seen[s]=stampN;par[s]=-1;hpush(s,hh(sx,sy)*1.05);let best=s,bestH=hh(sx,sy),found=-1,it=0;/* v133: on maps of walls and rings the way round is long, so the search may look further */const pf=(typeof MAP2!=='undefined'&&S&&MAP2[S.mapType]&&MAP2[S.mapType].far)||1,cap0=Math.min(N,pf>1?70000:26000,(1500+hh(sx,sy)*140)*pf);/* v135: when the start and the goal are on the same piece of open land the way exists, however long, so the search does not give up early (a walk round a lake or a forest used to stop half way) */let cap=cap0;if(!nav&&S&&gx1-gx0<12&&gy1-gy0<12){const lc=walkComp(),c0=lc[s];if(c0){let same=false;for(let y=Math.max(0,gy0-1);y<=Math.min(H-1,gy1+1)&&!same;y++)for(let x=Math.max(0,gx0-1);x<=Math.min(W-1,gx1+1);x++)if(lc[y*W+x]===c0){same=true;break}if(same)cap=Math.max(cap0,Math.min(N*2,60000))}}
 while(hp_.length&&it++<cap){const c=hpop();if(closed[c]===stampN)continue;closed[c]=stampN;const cx=c%W,cy=(c/W)|0;
  const inG=adj?(cx>=gx0-1&&cx<=gx1+1&&cy>=gy0-1&&cy<=gy1+1):(cx>=gx0&&cx<=gx1&&cy>=gy0&&cy<=gy1);
  if(inG&&(pass(c,o,nav)||(c===s&&adj))){found=c;break}
  const h0=hh(cx,cy);if(h0<bestH){bestH=h0;best=c}
  for(let k=0;k<8;k++){const dx=DX[k],dy=DY[k],nx=cx+dx,ny=cy+dy;if(nx<0||ny<0||nx>=W||ny>=H)continue;const ni=ny*W+nx;if(closed[ni]===stampN||!pass(ni,o,nav))continue;
   if(dx&&dy&&(!pass(cy*W+nx,o,nav)||!pass(ny*W+cx,o,nav)))continue;
   const g=gS[c]+(dx&&dy?1.414:1)*(!nav&&roadM&&roadM[ni]?(roadM[ni]===2?.5:.7):1)+(nav===2&&block[ni]?6:overM&&overM[ni]?2:0);if(seen[ni]!==stampN||g<gS[ni]){seen[ni]=stampN;gS[ni]=g;par[ni]=c;hpush(ni,g+hh(nx,ny)*1.05)}}}
 pathBudget+=it;
 const end=found>=0?found:best;const pts=[];let c=end;while(c!==-1&&c!==s){pts.push({x:c%W+.5,y:((c/W)|0)+.5});c=par[c]}pts.reverse();
 return{pts,partial:found<0}}
function losOk(o,nav,x0,y0,x1,y1){const d=Math.hypot(x1-x0,y1-y0),n=Math.ceil(d/.25);const q=nav?.4:.28;for(let k=1;k<n;k++){const t=k/n,x=x0+(x1-x0)*t,y=y0+(y1-y0)*t;
 if(!passXY(Math.floor(x+q),Math.floor(y+q),o,nav)||!passXY(Math.floor(x-q),Math.floor(y+q),o,nav)||!passXY(Math.floor(x+q),Math.floor(y-q),o,nav)||!passXY(Math.floor(x-q),Math.floor(y-q),o,nav))return false}return true}
function smooth(o,nav,x,y,pts){if(pts.length<2)return pts;const out=[];let cx=x,cy=y,i=0;while(i<pts.length){let j=Math.min(pts.length-1,i+14);for(;j>i;j--)if(losOk(o,nav,cx,cy,pts[j].x,pts[j].y))break;out.push(pts[j]);cx=pts[j].x;cy=pts[j].y;i=j+1}return out}
function pathRect(u,x0,y0,x1,y1,adj){const nv=mvNav(u);const r=findPath(u.o,nv,u.x,u.y,x0,y0,x1,y1,adj);u.path=smooth(u.o,nv,u.x,u.y,r.pts);u.partial=r.partial;
 if(!u.path.length&&!r.partial){const cx=Math.floor(u.x)+.5,cy=Math.floor(u.y)+.5;if(Math.hypot(cx-u.x,cy-u.y)>.05)u.path=[{x:cx,y:cy}]}}
function goPoint(u,x,y){const tx=clamp(x|0,0,W-1),ty=clamp(y|0,0,H-1);if(passXY(tx,ty,u.o,mvNav(u))){pathRect(u,tx,ty,tx,ty,false);if(!u.partial){if(u.path.length)u.path[u.path.length-1]={x,y};else u.path=[{x,y}]}}else pathRect(u,tx,ty,tx,ty,true)}
function pathToEnt(u,e){if(e.k!=='b'){const tx=e.x|0,ty=e.y|0;pathRect(u,tx,ty,tx,ty,true);if(!u.partial)u.path.push({x:e.x,y:e.y})}else pathRect(u,e.x,e.y,e.x+e.w-1,e.y+e.h-1,true)}
/* turn a unit toward a point as it appears on screen (the map is drawn as a diamond, so 'left' is x-y, not x); _wb = the point is behind the unit, up the screen */
function faceTo(u,x,y){const sx=(x-y)-(u.x-u.y),sy=(x+y)-(u.x+u.y);if(Math.abs(sx)>.06)u.face=sx<0?-1:1;u._wb=sy<-.3&&Math.abs(sx)<-sy*1.3}
function step(u,dt){if(!u.path||!u.path.length)return true;const p=u.path[0];const _gs=u.task&&u.task.gs;const dx=p.x-u.x,dy=p.y-u.y,d=Math.hypot(dx,dy),s=(_gs?Math.min(uSpd(u),_gs):uSpd(u))*(!u.nav&&roadM&&roadM[(u.y|0)*W+(u.x|0)]?(roadM[(u.y|0)*W+(u.x|0)]===2?1.9:1.35):1)*(!u.nav&&block[(u.y|0)*W+(u.x|0)]?.4:1)*dt;
 if(Math.abs(dx)>.04)u.face=dx<0?-1:1;u.an+=dt*uSpd(u)*5;u.mv=1;
 if(d<=s){u.x=p.x;u.y=p.y;u.path.shift();return !u.path.length}
 const nx=u.x+dx/d*s,ny=u.y+dy/d*s;
 if(!passXY(Math.floor(nx),Math.floor(ny),u.o,mvNav(u))&&passXY(Math.floor(u.x),Math.floor(u.y),u.o,mvNav(u))){u.path=null;return false}
 u.x=nx;u.y=ny;return false}
