// a unit that has stayed within half a tile of one spot for `lim` seconds while not working or swinging is stuck
// tiles this unit found it can't reach: skipped for 90 s so it (and the AI) stop sending it back there
function noReach(u,i){u._nr=u._nr||{};u._nr[i]=S.t+90}
// a second tile of the same gold/stone/berry patch is unreachable too: give up on the whole patch for a while (it is walled or fenced off by trees)
function noReachPatch(u,i,rt){noReach(u,i);if(rt===RT.wood||u.nav)return;const st=[i],seen=new Set([i]);while(st.length&&seen.size<60){const j=st.pop(),x=j%W,y=(j/W)|0;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const xx=x+dx,yy=y+dy;if(xx<0||yy<0||xx>=W||yy>=H)continue;const k=yy*W+xx;if(seen.has(k)||resT[k]!==rt)continue;seen.add(k);st.push(k);u._nr[k]=S.t+150}}}
// nearest resource tile this unit has not found unreachable lately; searches from (x,y) if given, else from the unit
function nearestResFor(u,rt,maxR,x,y){if(x==null){x=u.x;y=u.y}const nr=u._nr;if(!nr)return nearestRes(rt,x,y,maxR,false,u.nav);const hid=[];let n=-1;
 for(let k=0;k<6;k++){n=nearestRes(rt,x,y,maxR,false,u.nav);if(n<0||!(nr[n]>S.t))break;hid.push([n,resT[n]]);resT[n]=0;n=-1}
 for(const [j,v] of hid)resT[j]=v;return n}
function stalled(u,key,dt,lim){const a=u['_sa'+key];if(!a||Math.hypot(u.x-a.x,u.y-a.y)>.5||u.work||u.swing>0||S.t-a.at>1){u['_sa'+key]={x:u.x,y:u.y,t:0,at:S.t};return false}a.at=S.t;a.t+=dt;if(a.t>lim){u['_sa'+key]=null;return true}return false}

/* ---------- resources ---------- */
function hasOpen(i,nav){const x=i%W,y=(i/W)|0;for(let k=0;k<8;k++){const nx=x+DX[k],ny=y+DY[k];if(nx>=0&&ny>=0&&nx<W&&ny<H){const j=ny*W+nx;if(block[j]===0&&(nav?(ter[j]===1||ter[j]===2)&&!iced(j):(ter[j]!==1||iced(j))&&ter[j]!==4))return true}}return false}
function nearestRes(rt,x,y,maxR,human,nav){x|=0;y|=0;let best=-1,bd=1e9;for(let r=0;r<=maxR;r++){if(best>=0&&r>bd+1.5)break;
 for(let yy=y-r;yy<=y+r;yy++){if(yy<0||yy>=H)continue;const edge=Math.abs(yy-y)===r;for(let xx=x-r;xx<=x+r;xx+=(edge?1:2*r||1)){if(xx<0||xx>=W)continue;const i=yy*W+xx;
  if(resT[i]!==rt||resA[i]<=0)continue;if(human&&!explored[i])continue;if(!hasOpen(i,nav))continue;const d=Math.hypot(xx-x,yy-y);if(d<bd){bd=d;best=i}}}}return best}
function deplete(i){resT[i]=0;resA[i]=0;if(block[i]===1)block[i]=0}
function nearestDrop(o,res,x,y,nav){let best=null,bd=1e9;for(const b of blds){if(b.o!==o||b.built<1)continue;if(nav&&b.type!=='dock')continue;const d0=B[b.type].drop;if(!d0||d0.indexOf(res)<0)continue;const d=rectDist(x,y,b.x,b.y,b.w,b.h);if(d<bd){bd=d;best=b}}return best}
function freeField(o,x,y,maxD=60){let best=null,bd=maxD;for(const b of blds){if(b.o!==o||b.type!=='field'||b.badT>S.t)continue;b.slots=b.slots.filter(id=>{const w=ents.get(id);return w&&w.task&&w.task.k==='field'&&w.task.id===b.id});if(b.slots.length>=5)continue;const d=rectDist(x,y,b.x,b.y,b.w,b.h);if(d<bd){bd=d;best=b}}return best}
function nearestHunt(u,x,y,r){let best=null,bd=r;for(const a of animals){if(a.dead||a.food<=0)continue;if(a.type==='bear'&&!a.carc)continue;/* v136: nobody walks up to a live bear unless told to */if(a.noR&&a.noR[u.o]>S.t)continue;if(a.o>=0&&a.o!==u.o)continue;const d=Math.hypot(a.x-x,a.y-y);if(d<bd){bd=d;best=a}}return best}
function autoGather(u,types,near){let best=-1,bd=1e9,bt=null;const c=ec(near);for(const t of types){if(t==='hunt')continue;const i=nearestRes(RT[t],c.x,c.y,10,u.o===0,false);if(i>=0){const d=Math.hypot(i%W-c.x,((i/W)|0)-c.y);if(d<bd){bd=d;best=i;bt=t}}}
 if(best<0)return false;u.task={k:'gather',rt:bt,tx:best%W,ty:(best/W)|0};return true}

/* ---------- animals ---------- */
function hitAnimal(a,d,aid){if(a.carc||a.dead)return;a.hp-=d;const at=aid&&ents.get(aid);if(a.type==='pirate')pirateHit(a,at);
 if(a.type==='deer'||a.type==='sheep'){a.fl=3;if(at){const dx=a.x-at.x,dy=a.y-at.y,l=Math.hypot(dx,dy)||1;a.fx=dx/l;a.fy=dy/l}}
 if((a.type==='boar'||a.type==='wolf'||a.type==='bandit'||a.type==='bear')&&at)a.tgt=at.id;
 if(a.hp<=0){a.carc=true;a.path=null;a.tgt=0}}
function updAnimal(a,dt){if(a.type==='pirate')return pirateUpd(a,dt);if(a.carc||a.dead)return;a.mv=0;if(a.cd>0)a.cd-=dt;
 const spd=a.type==='deer'?(a.fl>0?2.6:a.mg?1.25:.6):a.type==='boar'?(a.tgt?1.8:a.mg?1.15:.5):a.type==='wolf'?(a.tgt?2.2:.55):a.type==='bandit'?(a.tgt?1.2:.6):a.type==='bear'?(a.tgt?1.75:.4):.5;
 if((a.type==='wolf'||a.type==='bandit'||a.type==='bear')&&!a.tgt&&a.cd<=0&&!peaceWolf()){a.cd=.5;let best=null,bd=a.type==='bandit'?6:a.type==='bear'?3.6:4.5;for(const u of units){if(u.gar||ud(u).tag==='shp'||ud(u).tag==='sie')continue;const dx=u.x-a.x,dy=u.y-a.y;if(dx>bd||dx<-bd||dy>bd||dy<-bd)continue;const d=Math.hypot(dx,dy)-(ud(u).tag==='vil'?1:0);if(d<bd){bd=d;best=u}}if(best)a.tgt=best.id}
 if((a.type==='boar'||a.type==='wolf'||a.type==='bandit'||a.type==='bear')&&a.tgt){const t=ents.get(a.tgt);if(!t||t.dead||t.gar||Math.hypot(t.x-a.x,t.y-a.y)>(a.type==='bear'?7:9)){a.tgt=0}else{const d=Math.hypot(t.x-a.x,t.y-a.y);if(d<.75){if(a.cd<=0){a.cd=a.type==='wolf'?1.2:a.type==='bandit'?1.3:a.type==='bear'?1.6:1.5;hit(t,Math.max(1,(a.type==='wolf'?5:a.type==='bandit'?7:a.type==='bear'?13:6)-uArm(t,'m')),-1,0)}a.face=t.x<a.x?-1:1;return}a.dx=(t.x-a.x)/d;a.dy=(t.y-a.y)/d}}
 else if(a.fl>0){a.fl-=dt;a.dx=a.fx||1;a.dy=a.fy||0}
 else if(a.mg&&migStep(a)){/* v133: on the move to new grazing */}
 else{a.th-=dt;if(a.th<=0){a.th=2+Math.random()*4;if(Math.random()<.55){a.dx=0;a.dy=0}else{let ang=Math.random()*Math.PI*2;if(Math.hypot(a.x-a.hx,a.y-a.hy)>4)ang=Math.atan2(a.hy-a.y,a.hx-a.x);a.dx=Math.cos(ang);a.dy=Math.sin(ang)}}}
 if(!a.dx&&!a.dy)return;const nx=a.x+a.dx*spd*dt,ny=a.y+a.dy*spd*dt;
 if(passXY(Math.floor(nx),Math.floor(ny),-1,false)){a.x=nx;a.y=ny;a.mv=1;a.an+=dt*spd*5;if(Math.abs(a.dx)>.1)a.face=a.dx<0?-1:1}else{a.dx=-a.dx+(Math.random()-.5);a.dy=-a.dy+(Math.random()-.5);const l=Math.hypot(a.dx,a.dy)||1;a.dx/=l;a.dy/=l;a.fx=a.dx;a.fy=a.dy}}

/* ---------- targeting ---------- */
function canHitTarget(u,e){if(e.k==='u'&&e.air&&!e.gnd){if(e.type==='drone'&&!(u.air||u.type==='aagun'))return false;const d=ud(u);return !!uRng(u)&&d.gun!==2&&(d.tag!=='sie'||d.gun===1)}if(e.k==='u'&&e.nav&&!uRng(u)&&!u.nav)return false;if(u.nav&&e.k==='u'&&!e.nav&&!uRng(u))return false;return true}
function nearestEnemy(u,r,withBld){if(peaceO(u.o))return null;let best=null,bd=r;const rr=uRng(u)+1;for(const e of units){if(!isEnemy(u.o,e.o)||e.gar)continue;if((e.type==='spy'||U[e.type].sneak)&&!(e.exposed>S.t)&&Math.abs(e.x-u.x)+Math.abs(e.y-u.y)>2)continue;if(camoOn(e))continue;if(!canHitTarget(u,e))continue;const dx=e.x-u.x;if(dx>bd||dx<-bd)continue;const d=Math.hypot(dx,e.y-u.y);if(d<bd){if(d>rr&&e.noR&&e.noR[u.o]>S.t)continue;bd=d;best=e}}if(best)return best;
 if(!withBld)return null;for(const b of blds){if(!isEnemy(u.o,b.o)||B[b.type].flat||B[b.type].wall)continue;const d=rectDist(u.x,u.y,b.x,b.y,b.w,b.h);if(d<bd){if(d>rr&&b.noR&&b.noR[u.o]>S.t)continue;bd=d;best=b}}return best}
function nearestEnemyBld(u,r){let best=null,bd=r;for(const b of blds){if(!isEnemy(u.o,b.o)||B[b.type].flat)continue;const d=rectDist(u.x,u.y,b.x,b.y,b.w,b.h);if(d<bd){bd=d;best=b}}return best}
const capturer=u=>{const t=ud(u).tag;return (t==='inf'||t==='cav')&&!uRng(u)};
const capturable=b=>!B[b.type].nocap&&b.built>=1;
function convert(b,no){const old=b.o;if(no!==old)noteFoe(b,no,b.type==='tc'||b.type==='castle'||b.type==='wonder');/* v126: a capture counts as the last blow when the owner then falls */for(const it of b.queue){const pp=P[old];if(!pp)continue;const c=it.cost||(it.u?costOf(pp,U[it.u].cost,'u',it.u):costOf(pp,TECH[it.t].cost,'t'));refund(pp,c,it.done?1-it.done/(it.n||1):1)}b.queue=[];ejectAll(b);b.slots=[];b.rally=null;b.o=no;b.cp=Math.round(cpMax(b)*.3);b.hp=Math.min(b.hp,bMaxHp(b));
 P[no].st.captured=(P[no].st.captured||0)+1;calcPop(P[old]);calcPop(P[no]);terrDirty=true;
 if(old===0)toast('Your '+B[b.type].n.toLowerCase()+' was captured!','bad',ec(b));else if(no===0)toast(B[b.type].n+' captured!','good');
 if(b.type==='wonder')b.wonderT=S.t;const k=sel.indexOf(b.id);if(k>=0)panelDirty=true}

/* ---------- unit behaviour ---------- */
function updUnit(u,dt){
 if(u.gar)return;if(u.cd>0)u.cd-=dt;if(u.rp>0)u.rp-=dt;if(u.swing>0)u.swing-=dt;u.mv=0;if(U[u.type].rail){trainRun(u,dt);return}
 if(u.air&&flight(u,dt))return;
 if(ud(u).regen&&u.hp<uMaxHp(u))u.hp=Math.min(uMaxHp(u),u.hp+ud(u).regen*dt);
 if(u.aura==='heal'&&u.hp<uMaxHp(u))u.hp=Math.min(uMaxHp(u),u.hp+dt);
 const t=u.task;
 if(!t){if(u.path&&u.path.length){step(u,dt);return}idleThink(u,dt);return}
 switch(t.k){
 case 'move':{if(!u.path||!u.path.length){const d=Math.hypot(t.x-u.x,t.y-u.y);if(d<.35||(t.n||0)>3||(t.grp&&d<.8&&(t.n||0)>0)){u.task=null;u.path=null;u.home={x:u.x,y:u.y};return}if(u.rp>0||pathBusy(u))return;t.n=(t.n||0)+1;u.rp=.4;goPoint(u,t.x,t.y);if(!u.path.length){u.task=null}return}
  if(stalled(u,'mv',dt,8)){u.path=null;if(!(P[u.o]&&P[u.o].ai))t.n=Math.max(0,(t.n||0)-1);return}step(u,dt);return}
 case 'dock':{towerDock(u,u.task,dt);break}
  case 'spy':{doSpy(u,u.task,dt);break}
  case 'patrol':{u.th-=dt;if(u.th<=0){u.th=.4;const e=nearestEnemy(u,ud(u).los+.5,true);if(e){u.task={k:'atk',id:e.id,auto:1,resume:t};u.path=null;return}}
  if(!u.path||!u.path.length){const tx=t.leg?t.bx:t.ax,ty=t.leg?t.by:t.ay;const d=Math.hypot(tx-u.x,ty-u.y);if(d<.8||(t.n||0)>3){t.leg=t.leg?0:1;t.n=0;u.rp=Math.max(u.rp,.3);return}if(u.rp>0||pathBusy(u))return;t.n=(t.n||0)+1;u.rp=.4;goPoint(u,tx,ty);return}step(u,dt);return}
 case 'amove':{u.th-=dt;if(u.th<=0){u.th=.4;const e=nearestEnemy(u,ud(u).los+.5,true);if(e){u.task={k:'atk',id:e.id,auto:1,resume:t};u.path=null;return}}
  if(!u.path||!u.path.length){const d=Math.hypot(t.x-u.x,t.y-u.y);if(d<.6||(t.n||0)>3){u.task=null;u.home={x:u.x,y:u.y};return}if(u.rp>0||pathBusy(u))return;t.n=(t.n||0)+1;u.rp=.4;goPoint(u,t.x,t.y);return}if(stalled(u,'mv',dt,8)){u.path=null;if(!(P[u.o]&&P[u.o].ai))t.n=Math.max(0,(t.n||0)-1);return}step(u,dt);return}
 case 'atk':return doAttack(u,t,dt);
 case 'gather':return doGather(u,t,dt);
 case 'hunt':return doHunt(u,t,dt);
 case 'field':return doField(u,t,dt);
 case 'build':return doBuild(u,t,dt);
 case 'heal':{const e=ents.get(t.id);if(!e||e.dead||e.gar||e.hp>=uMaxHp(e)||e.o!==u.o){u.task=null;u.path=null;return}
  const d=Math.hypot(e.x-u.x,e.y-u.y);if(d<=4){u.path=null;u.work=1;u.an+=dt*3;faceTo(u,e.x,e.y);e.hp=Math.min(uMaxHp(e),e.hp+ud(u).heal*P[u.o].m.heal*dt);if(Math.random()<dt*2)fx.push({k:'heal',x:e.x,y:e.y,t:0,life:.8});return}
  if(!u.path||!u.path.length){if(u.rp>0||pathBusy(u))return;u.rp=.6;pathToEnt(u,e)}step(u,dt);return}
 case 'gar':{const b=ents.get(t.id);if(!b||b.dead||b.o!==u.o||b.gar.length>=(B[b.type].gar||0)||b.built<1){u.task=t.prev||null;return}
  if(rectDist(u.x,u.y,b.x,b.y,b.w,b.h)<=.85){u.gar=b.id;b.gar.push(u.id);u.path=null;u.task=t.prev||null;const k=sel.indexOf(u.id);if(k>=0){sel.splice(k,1);panelDirty=true}return}
  if(!u.path||!u.path.length){if(u.rp>0||pathBusy(u))return;u.rp=.4;pathRect(u,b.x,b.y,b.x+b.w-1,b.y+b.h-1,true);if(u.partial&&!u.path.length){u.task=null;return}}step(u,dt);return}
 case 'trade':return doTrade(u,t,dt);
 case 'relic':return doRelic(u,t,dt);
 case 'board':return doBoard(u,t,dt);
 case 'land':return doLand(u,t,dt);
 default:u.task=null}}
function idleThink(u,dt){const d=ud(u);u.th-=dt;if(u.th>0)return;u.th=.5+Math.random()*.3;
 if(d.tag==='mon'){let best=null,bd=d.los;for(const e of units){if(e.o!==u.o||e.gar||e===u||e.hp>=uMaxHp(e)||ud(e).tag==='shp'||ud(e).tag==='sie')continue;const dd=Math.hypot(e.x-u.x,e.y-u.y);if(dd<bd){bd=dd;best=e}}if(best)u.task={k:'heal',id:best.id};return}
 if(!canFight(u)||u.stance==='pas'||!isMil(u))return;
 const r=u.stance==='hold'?uRng(u)+(uRng(u)?.5:1):d.los+.5;const e=nearestEnemy(u,r,d.tag==='sie'||(capturer(u)&&u.stance==='agg'));
 if(e){if(!u.home)u.home={x:u.x,y:u.y};u.task={k:'atk',id:e.id,auto:1}}
 else if(u.stance==='def'&&u.home&&Math.hypot(u.home.x-u.x,u.home.y-u.y)>1.5){u.task={k:'move',x:u.home.x,y:u.home.y}}}
function doAttack(u,t,dt){const e=ents.get(t.id);if(e&&e.k==='u'&&e.o!==u.o&&camoOn(e)){u.path=null;u.task=t.resume||null;if(t.resume)t.resume.n=0;/* v127: carry on with the patrol or march */return}
 const done=()=>{u.path=null;u.task=null;if(t.after&&ents.has(t.after)){u.task={k:'atk',id:t.after,wave:t.wave,auto:t.auto};return}
  if(t.resume){u.task=t.resume;t.resume.n=0;return}
  if(t.auto||t.wave){const n=nearestEnemy(u,ud(u).los+2,!!t.wave||ud(u).tag==='sie');if(n){u.task={k:'atk',id:n.id,auto:1,wave:t.wave};return}}
  if(u.stance==='def'&&u.home)u.task={k:'move',x:u.home.x,y:u.home.y}};
 if(!e||e.dead||(e.k==='u'&&e.gar)||(e.k!=='a'&&!isEnemy(u.o,e.o))||(e.k==='a'&&e.carc)){return done()}
 if(peaceO(u.o)&&e.k!=='a'){u.task=null;u.path=null;return}
 if(!canHitTarget(u,e))return done();
 const hg=hiGround(u,e);const rng=uRng(u)+(uRng(u)>0&&hg>0?1:0),d=edist(u,e),reach=(rng>0?rng:.35)+u.r*.8;const D=ud(u);
 // out of reach and not getting any closer for a while (target behind walls, on a cliff, across water)? pick something reachable instead
 if(d>reach){if(stalled(u,'a',dt,t.auto||t.wave?6:12)){{e.noR=e.noR||{};e.noR[u.o]=S.t+45;
   if(t.wave){u._wf=(u._wf||0)+1;if(u._wf>=3){u._wf=0;u._wfN=(u._wfN||0)+1;u.noWave=S.t+90*Math.min(6,u._wfN);u.path=null;u.task=null;return}}
   if(t.auto||t.wave){const n=nearestEnemy(u,D.los+3,true);u.path=null;if(n&&n!==e&&!(n.noR&&n.noR[u.o]>S.t)){u.task={k:'atk',id:n.id,auto:1,wave:t.wave,resume:t.resume};return}u.task=t.resume||null;if(t.resume)t.resume.n=0;return}
   u.path=null;u.rp=0;t.st=(t.st||0)+1;if(t.st>=3||P[u.o].ai){u.task=null;return}}}}
 if(d<=reach){u.path=null;u._wf=0;u._wfN=0;const c=ec(e);faceTo(u,c.x,c.y);
  if(u.cd<=0){u.cd=uRate(u);u.swing=.3;
   if(e.k==='b'&&capturer(u)&&capturable(e)&&!t.dmg){const cap=Math.max(.6,2.6*rankMul(u)*(u.aura==='atk'?1.2:1)-e.gar.length*.35)*uRate(u);e.cp-=cap;e.capT=S.t;e.capBy=u.o;if(e.o===0)alertAttack(e);gainXp(u,1.5);if(e.cp<=0)convert(e,u.o);return}
   let dm=dmgTo(uAtk(u),D.at,D.bon,e)*(hg>0?1.25:hg<0?.85:1);/* v126: woods are cover against shooting, and troops lying in wait there hit hard the first time */if(u.wh){dm*=1.5;u.wh=0;if(u.o===0||e.o===0)fx.push({k:'ring',x:u.x,y:u.y,t:0,life:.6,c:'#7ac060'})}u.wx=S.t+4;if(rng>0&&wxWet())dm*=.85;if(!(rng>0)&&e.k==='u'){if(D.tag==='cav'&&(u.chg||0)>3){dm*=1.8;fx.push({k:'dust',x:e.x,y:e.y,t:0,life:.6,s:.6});if(u.o===0)sfx('thud',e.x,e.y)}else if(e.task&&e.task.k==='atk'&&e.task.id!==u.id)dm*=1.2;else if(e.flee>S.t||(e.task&&e.task.k==='move'))dm*=1.25}u.chg=0;
   if(rng>0){if(u.type==='sniper')u.exposed=S.t+1.2;else if(u.type==='submarine')u.exposed=S.t+2.2;else if(u.type==='mgun'&&e.k==='u'&&!e.air)e.slow=S.t+2.5;const k=D.multi||1;for(let i=0;i<k;i++)shoot(u.x,u.y-.35,e,dm,u.o,u.id,D.gun||(D.hero&&heroEra(u)>=3)?(D.gun===2?'ball':'shot'):u.type==='treb'||u.type==='mangonel'?'rock':u.type==='jinete'?'jav':'arrow',abOn(u,'volley')?Math.max(D.splash||0,.9):D.splash)}else{hit(e,dm,u.o,u.id);sfx(e.k==='b'?'thud':'clang',u.x,u.y);if(ud(u).demo){demoBlast(u,e);return}}}return}
 if(u.stance==='hold'){if(t.auto){u.path=null;u.task=t.resume||null}return}
 const leash=u.stance==='def'&&u.home?Math.hypot(u.x-u.home.x,u.y-u.home.y)>7:false;
 if((t.auto&&!t.def&&d>D.los+6)||leash)return done();
 t.rt=(t.rt||0)-dt;
 if(!u.path||!u.path.length||(t.rt<=0&&e.k!=='b')){if(u.rp<=0&&!pathBusy(u)){pathToEnt(u,e);u.rp=.5+Math.random()*.5;t.rt=1.2+Math.random()*.4+Math.min(4,d*.06);
   if(u.partial&&u.path.length<2){if(u.nav&&!u.air&&P[u.o]&&P[u.o].ai&&!(e.k==='b'&&B[e.type].wall)){/* a computer warship shut out by a wall or gate in the water batters it down */let sw=null,sd=9;for(const b of blds){if(!isEnemy(u.o,b.o)||!B[b.type].wall||!seaB(b))continue;const q=rectDist(u.x,u.y,b.x,b.y,b.w,b.h)+(B[b.type].gate?-2:0);if(q<sd){sd=q;sw=b}}if(sw){u.task={k:'atk',id:sw.id,after:t.id,wave:t.wave,auto:t.auto,dmg:1};u.path=null;return}}let w=nearestEnemyBld(u,2.6);/* nothing else in the way (or only the target itself): look for a moat to fill in */if((!w||w===e)&&!u.nav&&!u.air)w=moatNear(u,2.6)||w;/* a unit already sent at a moat does not detour back to the building it came from */if(w&&w!==e&&!u.nav&&!(e.k==='b'&&B[e.type].moat&&w.id===t.after)){u.task={k:'atk',id:w.id,after:t.id,wave:t.wave,auto:t.auto,dmg:1};return}
    if(!u.path.length){t.stuck=(t.stuck||0)+1;if(t.stuck>4){e.noR=e.noR||{};e.noR[u.o]=S.t+45;if(t.wave){u._wf=(u._wf||0)+1;if(u._wf>=3){u._wf=0;u._wfN=(u._wfN||0)+1;u.noWave=S.t+90*Math.min(6,u._wfN)}}u.task=t.resume||null;return}}else u._wf=0}}}
 step(u,dt)}
function doGather(u,t,dt){if(t.ph==='ret')return doReturn(u,t,dt);
 const rt=RT[t.rt];let i=t.ty*W+t.tx;
 if(resT[i]!==rt||resA[i]<=0){const n=nearestRes(rt,t.tx,t.ty,9,false,u.nav);if(n<0){if(u.carry>0&&u.ct===RTN[rt]){t.ph='ret';t.end=1;return}u.task=null;return}t.tx=n%W;t.ty=(n/W)|0;i=n;u.path=null}
 if(rectDist(u.x,u.y,t.tx,t.ty,1,1)<=(u.nav?1.1:.8)){u.path=null;faceTo(u,t.tx+.5,t.ty+.5);const ctn=RTN[rt];if(u.ct!==ctn){u.carry=0;u.ct=ctn}
  const kind=rt===4?'berry':rt===5?'fish':t.rt;const a=Math.min(gRate(u,kind)*guildNear(u.o,t.tx,t.ty)*dt,resA[i]);u.carry+=a;resA[i]-=a;u.work=1;u.an+=dt*7;
  if(resA[i]<=.001)deplete(i);
  const cap=P[u.o].m.carry*(u.nav?2:1);if(u.carry>=cap){u.carry=cap;t.ph='ret';u.path=null}return}
 // stood still for a while without reaching it? switch to another patch of the same resource
 if(stalled(u,'g',dt,6)){{t.skip=t.skip||[];t.skip.push(i);if(u.partial&&(t.pf=(t.pf||0)+1)>=2)noReachPatch(u,i,rt);else noReach(u,i);let best=-1,bd=1e9;const R=12,x0=u.x|0,y0=u.y|0;
   for(let y=Math.max(0,y0-R);y<Math.min(H,y0+R);y++)for(let x=Math.max(0,x0-R);x<Math.min(W,x0+R);x++){const j=y*W+x;if(resT[j]!==rt||resA[j]<=0||t.skip.includes(j)||u._nr[j]>S.t)continue;const dd=Math.hypot(x+.5-u.x,y+.5-u.y);if(dd<bd){bd=dd;best=j}}
   u.path=null;if(best>=0){t.tx=best%W;t.ty=(best/W)|0}else if(u.carry>0){t.ph='ret';t.end=1}else u.task=null;return}}
 if(!u.path||!u.path.length){if(u.rp>0||pathBusy(u))return;u.rp=.4;pathRect(u,t.tx,t.ty,t.tx,t.ty,true);
  if(u.partial&&u.path.length<1){t.bad=(t.bad||0)+1;if(t.bad>3){if((t.pf=(t.pf||0)+1)>=2)noReachPatch(u,i,rt);else noReach(u,i);const n=nearestResFor(u,rt,10);if(n>=0&&n!==i){t.tx=n%W;t.ty=(n/W)|0;t.bad=0}else u.task=null}}}
 step(u,dt)}
function doReturn(u,t,dt){let b=t.drop&&ents.get(t.drop);
 if(!b||b.dead||b.built<1||b.o!==u.o){b=nearestDrop(u.o,u.ct||'food',u.x,u.y,u.nav);t.drop=b?b.id:0;u.path=null;
  if(!b){if(u.o===0)toastOnce('drop'+u.ct,u.nav?'Build a Dock so boats can drop off fish':`Build a ${u.ct==='food'?'Farmstead':'Storehouse'} near your workers to drop off ${u.ct}`);u.task=null;return}}
 if(rectDist(u.x,u.y,b.x,b.y,b.w,b.h)<=(u.nav?1.15:.85)){if(u.ct){P[u.o].res[u.ct]+=u.carry;P[u.o].st.gath+=u.carry}u.carry=0;t.ph=null;t.drop=0;u.path=null;
  if(t.end||(t.k==='hunt'&&!ents.has(t.id))||(t.k==='field'&&!ents.has(t.id)))u.task=null;return}
 if(!u.path||!u.path.length){if(u.rp>0||pathBusy(u))return;u.rp=.4;pathRect(u,b.x,b.y,b.x+b.w-1,b.y+b.h-1,true);
  if(u.partial&&!u.path.length){t.drop=0;t.rbad=(t.rbad||0)+1;
   // boxed in (a new building sealed a pocket of trees, etc.): hop to the nearest spot that can reach the drop, or give up
   if(t.rbad>4){t.rbad=0;if(!unboxTo(u,b)){u.task=null;u.path=null}}}else t.rbad=0}
 step(u,dt)}
// A unit left standing inside a wall, building or tree it cannot walk on (a siege tower left or was burnt while
// soldiers were up on the wall, or a game was loaded while they were) steps out to the nearest open ground.
function freeTick(){for(const u of units){if(u.dead||u.gar||u.cargoIn||u.nav)continue;const i=(u.y|0)*W+(u.x|0);
 if(!block[i]||pass(i,u.o,mvNav(u))){u._blk=0;continue}if((u._blk=(u._blk||0)+1)<2)continue;
 const cx=u.x|0,cy=u.y|0;let best=null,bd=1e9;for(let r=1;r<=5&&!best;r++)for(let y=cy-r;y<=cy+r;y++)for(let x=cx-r;x<=cx+r;x++){if(Math.max(Math.abs(x-cx),Math.abs(y-cy))!==r||!passXY(x,y,u.o,mvNav(u)))continue;const d=Math.hypot(x+.5-u.x,y+.5-u.y);if(d<bd){bd=d;best={x:x+.5,y:y+.5}}}
 if(best){u.x=best.x;u.y=best.y;u.path=null;u.mv=0;u._blk=0}}}
function unboxTo(u,b){const nv=mvNav(u),cx=u.x|0,cy=u.y|0,c=[];
 for(let y=cy-4;y<=cy+4;y++)for(let x=cx-4;x<=cx+4;x++){if((x===cx&&y===cy)||!passXY(x,y,u.o,u.nav))continue;c.push([Math.hypot(x-cx,y-cy),x,y])}
 c.sort((a,b2)=>a[0]-b2[0]);
 for(let k=0;k<Math.min(c.length,14);k++){const [,x,y]=c[k];const r=findPath(u.o,nv,x+.5,y+.5,b.x,b.y,b.x+b.w-1,b.y+b.h-1,true);
  if(!r.partial){u.x=x+.5;u.y=y+.5;u.path=null;u.rp=0;return true}}
 return false}
function doHunt(u,t,dt){if(t.ph==='ret')return doReturn(u,t,dt);const a=ents.get(t.id);
 if(!a||a.dead||a.food<=0){if(u.carry>0){t.ph='ret';t.end=1;return}const n=nearestHunt(u,u.x,u.y,10);if(n){t.id=n.id;return}u.task=null;return}
 const d=Math.hypot(a.x-u.x,a.y-u.y);
 // can't reach it (cliff, crowd, water)? after a while give up on this animal and look for another
 // (live animal: "reached" means in striking range, so a villager parked just outside it on a blocked tile also gives up)
 if(d>(a.carc?.8:(uRng(u)>0?uRng(u):.75))&&stalled(u,'h',dt,6)){a.noR=a.noR||{};a.noR[u.o]=S.t+120;const n=nearestHunt(u,u.x,u.y,10);u.path=null;if(n){t.id=n.id}else if(u.carry>0){t.ph='ret';t.end=1}else u.task=null;return}
 if(!a.carc){const rng=uRng(u);if(d<=(rng>0?rng:.75)){u.path=null;faceTo(u,a.x,a.y);if(u.cd<=0){u.cd=Math.max(1,uRate(u)*.8);u.swing=.3;const dm=Math.max(4,uAtk(u));if(rng>0)shoot(u.x,u.y-.35,a,dm,u.o,u.id,'arrow');else hitAnimal(a,dm,u.id)}return}
  if(!u.path||!u.path.length||u.rp<=0){if(u.rp<=0&&!pathBusy(u)){u.rp=.5;goPoint(u,a.x,a.y)}}step(u,dt);return}
 if(d<=.8){u.path=null;faceTo(u,a.x,a.y);if(u.ct!=='food'){u.carry=0;u.ct='food'}const am=Math.min(gRate(u,'hunt')*dt,a.food);u.carry+=am;a.food-=am;u.work=1;u.an+=dt*7;
  if(a.food<=.01){a.dead=true;ents.delete(a.id);animals.splice(animals.indexOf(a),1)}
  if(u.carry>=P[u.o].m.carry*(ud(u).hunter?2:1)||a.dead){t.ph='ret';u.path=null}return}
 if(!u.path||!u.path.length){if(u.rp>0||pathBusy(u))return;u.rp=.4;goPoint(u,a.x,a.y)}step(u,dt)}
function doField(u,t,dt){if(t.ph==='ret')return doReturn(u,t,dt);const f=ents.get(t.id);
 if(!f||f.dead||f.o!==u.o){u.task=null;return}
 if(f.built<1){u.task={k:'build',id:f.id,q:[],thenField:1};return}
 f.slots=f.slots.filter(id=>{const w=ents.get(id);return w&&w.task&&w.task.k==='field'&&w.task.id===f.id});
 const isC=f.type==='corral';if(f.slots.indexOf(u.id)<0){if(f.slots.length>=(isC?3:5)){if(isC){u.task=null;return}const g=freeField(u.o,u.x,u.y,20);if(g&&g!==f){t.id=g.id;t.px=0;return}u.task=null;return}f.slots.push(u.id)}
 if(!t.px){const k=f.slots.indexOf(u.id);const sp=isC?[[-.45,.7],[2.45,1.2],[1,2.45]][k%3]:[[.6,.6],[2.4,.6],[1.5,1.5],[.6,2.4],[2.4,2.4]][k%5];t.px=f.x+sp[0];t.py=f.y+sp[1]}
 if(Math.hypot(u.x-t.px,u.y-t.py)<.3){u.path=null;if(u.ct!=='food'){u.carry=0;u.ct='food'}u.carry+=gRate(u,'farm')*(isC?1.1:nearMill(f)?1.15:1)*(nearWell(f)?1.1:1)*droughtMul(u.o)*guildNear(u.o,f.x,f.y)*dt;u.work=1;u.an+=dt*6;
  if(u.carry>=P[u.o].m.carry){t.ph='ret';u.path=null}return}
 // can't reach its spot in the field? if it is on or right beside the field, farm from where it stands; otherwise try another field
 if(stalled(u,'f',dt,6)){const inF=u.x>f.x-.6&&u.x<f.x+f.w+.6&&u.y>f.y-.6&&u.y<f.y+f.h+.6;if(inF){t.px=u.x;t.py=u.y;return}/* boxed in (a new building sealed a pocket)? hop to the nearest spot that can reach the field */if(u.partial&&(t.ub=(t.ub||0)+1)<=2&&unboxTo(u,f))return;f.slots=f.slots.filter(id=>id!==u.id);/* nobody can get to this field for now: leave it alone for a minute */f.badT=S.t+60;const g=freeField(u.o,u.x,u.y,20);if(g&&g!==f){t.id=g.id;t.px=0;t.ub=0}else u.task=null;u.path=null;return}
 if(!u.path||!u.path.length){if(u.rp>0||pathBusy(u))return;u.rp=.4;goPoint(u,t.px,t.py)}step(u,dt)}
function doBuild(u,t,dt){const b=ents.get(t.id);
 if(!b||b.dead||b.o!==u.o||(b.built>=1&&b.hp>=bMaxHp(b)))return nextBuild(u,t,b);
 let d=rectDist(u.x,u.y,b.x,b.y,b.w,b.h);const sea=d>.85&&seaWallT(b.type)&&seaB(b);
 if(sea){if(t.spId!==b.id){t.spId=b.id;t.sp=seaStand(b,u);u.path=null}if(!t.sp)return nextBuild(u,t,null);if(Math.hypot(u.x-t.sp.x,u.y-t.sp.y)<.9)d=0}
 if(d<=.85){u.path=null;u.work=1;u.an+=dt*7;const c=ec(b);faceTo(u,c.x,c.y);const mx=bMaxHp(b),tm=B[b.type].tm;const k=P[u.o].m.build*(ud(u).tag==='vil'?1:(ud(u).bk&&u.w0>0?ud(u).bk:.7)/* v132: an Astronaut is quick only where he is at home, off Earth */)*(S.sandbox&&u.o===0?4:1);
  if(b.built<1){if(!b.started){b.started=1;evict(b)}b.built=Math.min(1,b.built+k*dt/tm);b.hp=Math.min(mx,b.hp+mx*k*dt/tm);if(b.built>=1)onBuilt(b)}
  else{const add=Math.min(mx-b.hp,mx*k*dt/(tm*2)),f=add/mx*.5,pp=P[u.o],c=B[b.type].cost;if(R4.some(r=>c[r]&&pp.res[r]<c[r]*f)){if(u.o===0)toastOnce('rep','Not enough resources to keep repairing',15);return nextBuild(u,t,null)}for(const r in c)pp.res[r]-=c[r]*f;b.hp+=add}return}
 // can't get to the foundation (walled in, crowded, across water)? stop waiting; a computer player gives up a site no one can reach
 if(stalled(u,'b',dt,6)){{b.noR=b.noR||{};b.noR[u.o]=S.t+60;b.stallN=(b.stallN||0)+1;
   if(P[u.o].ai&&b.built<.05&&b.stallN>=4){refund(P[u.o],B[b.type].cost,1-b.built);kill(b,0,true);return}return nextBuild(u,t,b)}}
 if(!u.path||!u.path.length){if(u.rp>0||pathBusy(u))return;u.rp=.4;if(sea)goPoint(u,t.sp.x,t.sp.y);else pathRect(u,b.x,b.y,b.x+b.w-1,b.y+b.h-1,true);if(u.partial&&!u.path.length){t.bad=(t.bad||0)+1;if(t.bad>3)return nextBuild(u,t,null)}}
 step(u,dt)}
function nextBuild(u,t,b){u.path=null;let nb=null;
 if(t.q&&t.q.length){t.q=t.q.filter(id=>{const e=ents.get(id);return e&&e.built<1&&e.o===u.o});let bd=1e9;for(const id of t.q){const e=ents.get(id);const d=rectDist(u.x,u.y,e.x,e.y,e.w,e.h);if(d<bd){bd=d;nb=e}}}
 if(!nb){let bd=14;for(const e of blds){if(e.o!==u.o||e.built>=1||e.dead||(b&&e.id===b.id)||(e.noR&&e.noR[u.o]>S.t))continue;const d=rectDist(u.x,u.y,e.x,e.y,e.w,e.h);if(d<bd){bd=d;nb=e}}}
 if(nb){t.id=nb.id;t.bad=0;return}
 if(b&&!b.dead&&b.o===u.o&&canGather(u,'farm')){const ty=b.type;
  if(ty==='field'&&(ud(u).tag==='vil'||t.thenField)){u.task={k:'field',id:b.id};return}
  if(ty==='corral'&&ud(u).tag==='vil'&&b.slots.filter(id=>{const e=ents.get(id);return e&&e.task&&e.task.id===b.id}).length<3){u.task={k:'field',id:b.id};return}
  if(ty==='storehouse'&&autoGather(u,['wood','gold','stone'],b))return;
  if(ty==='farmstead'){if(autoGather(u,['food'],b))return;const f=freeField(u.o,b.x,b.y,8);if(f){u.task={k:'field',id:f.id};return}}}
 if(t.prev){u.task=t.prev;return}
 u.task=null}
function doTrade(u,t,dt){let a=ents.get(t.a),b=ents.get(t.b);if(!a||!b||a.dead||b.dead||a.o!==u.o||(b.o!==u.o&&!(t.sea&&!isEnemy(u.o,b.o)))){u.task=null;return}
 const dest=t.leg?a:b;if(rectDist(u.x,u.y,dest.x,dest.y,dest.w,dest.h)<=.9){const d=Math.hypot(a.x-b.x,a.y-b.y);const g=Math.max(5,Math.round(.03*d*d*embMul(u.o)*embTrade(u.o)*P[u.o].m.trade*(t.sea?(b.o!==u.o?1.4:1.1):1)));P[u.o].res.gold+=g;P[u.o].st.gath+=g;if(u.o===0&&isVisibleTo0(u))fx.push({k:'gold',x:u.x,y:u.y,t:0,life:1.2,v:g});t.leg=t.leg?0:1;u.path=null;return}
 if(!u.path||!u.path.length){if(u.rp>0||pathBusy(u))return;u.rp=.5;pathRect(u,dest.x,dest.y,dest.x+dest.w-1,dest.y+dest.h-1,true)}/* a cart that cannot get through gives up instead of pushing forever */if(stalled(u,'tr',dt,12)){u.task=null;u.path=null;u.noTr=S.t+90;if(u.o===0&&!P[0].ai)toastOnce('cartstuck','A trade cart cannot reach its market.');return}step(u,dt)}
const isVisibleTo0=u=>vis[(u.y|0)*W+(u.x|0)];
function separate(){const n=units.length;const cell=new Map();for(let i=0;i<n;i++){const a=units[i];if(a.gar)continue;const k=((a.x|0)>>1)*4096+((a.y|0)>>1);let l=cell.get(k);if(!l){l=[];cell.set(k,l)}l.push(a)}
 for(const [k,l] of cell){const cx=Math.floor(k/4096),cy=k%4096;const near=[];for(let dx=0;dx<=1;dx++)for(let dy=-1;dy<=1;dy++){if(dx===0&&dy<0)continue;const m=cell.get((cx+dx)*4096+cy+dy);if(m)near.push(m)}
  for(let i=0;i<l.length;i++){const a=l[i];for(const m of near){for(let j=(m===l?i+1:0);j<m.length;j++){const b=m[j];if(a.nav!==b.nav||a.air!==b.air||a.fl||b.fl)continue;
   const dx=b.x-a.x,dy=b.y-a.y;const mm=(a.r+b.r)*.8,d2=dx*dx+dy*dy;if(d2>=mm*mm)continue;
   const ia=!a.task&&b.task&&b.task.grp,ib=!b.task&&a.task&&a.task.grp;const wa=a.work||ud(a).tag==='sie'?.15:ia?.3:1,wb=b.work||ud(b).tag==='sie'?.15:ib?.3:1;let d=Math.sqrt(d2),nx,ny;if(d<1e-4){nx=Math.random()-.5;ny=Math.random()-.5;d=.01}else{nx=dx/d;ny=dy/d}
   const push=(mm-d)*.25;const ax=a.x-nx*push*wa,ay=a.y-ny*push*wa,bx=b.x+nx*push*wb,by=b.y+ny*push*wb;
   if(passXY(Math.floor(ax),Math.floor(ay),a.o,a.air?3:a.nav)){a.x=ax;a.y=ay}if(passXY(Math.floor(bx),Math.floor(by),b.o,b.air?3:b.nav)){b.x=bx;b.y=by}}}}}}

const peaceWolf=()=>S.t<60||S.sandbox;
