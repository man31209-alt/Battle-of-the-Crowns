
/* ---------- fog ---------- */
function computeFog(){if(S&&(S.spectate||(S.opts&&S.opts.nofog&&!S.hot))){vis.fill(1);explored.fill(1);return}if(S&&S.opts&&S.opts.reveal&&!S.hot)explored.fill(1);vis.fill(0);const mark=(cx,cy,r)=>{const r2=r*r+r;const x0=Math.max(0,Math.floor(cx-r)),x1=Math.min(W-1,Math.ceil(cx+r)),y0=Math.max(0,Math.floor(cy-r)),y1=Math.min(H-1,Math.ceil(cy+r));
 for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const dx=x+.5-cx,dy=y+.5-cy;if(dx*dx+dy*dy<=r2){const i=y*W+x;vis[i]=1;explored[i]=1}}};
 const nl=1-.2*nightF();for(const u of units)if(myTeam(u.o)&&!u.gar){const off=S.space&&wAt(u.x,u.y)>0;/* v131: no night or fog off Earth */mark(u.x,u.y,ud(u).los*(off?1:nl*(S.wx&&S.wx.k==='fog'?.6:1)))}
 for(const b of blds)if(myTeam(b.o))mark(b.x+b.w/2,b.y+b.h/2,(v120Los(b)+Math.max(b.w,b.h)/2)*(S.wx&&S.wx.k==='fog'&&!(S.space&&wAt(b.x,b.y)>0)?.7:1));v120Fog(mark);
 for(const a of animals)if(a.o===0)mark(a.x,a.y,3);
 const d=fogImg.data;for(let i=0;i<N;i++){d[i*4+3]=vis[i]?0:explored[i]?118:255}fogCtx.putImageData(fogImg,0,0)}

/* ---------- AI ---------- */
const AIPERS={balanced:{n:'Balanced',w:1,g:1,s:1,v:1},rusher:{n:'Aggressive',w:.6,g:.8,s:.7,v:.85},boomer:{n:'Builder',w:1.35,g:1,s:1.3,v:1.25},turtle:{n:'Defender',w:1.45,g:1.15,s:1.2,v:1.05},expander:{n:'Expansionist',w:1.2,g:1,s:1.1,v:1.2}};
/* v124: how far from the town centre each style spreads its buildings, and how many towers it is content with */
const AISPREAD={balanced:1.15,rusher:.9,boomer:1.45,turtle:.95,expander:1.6};const aiTowCap=ai=>ai.pers==='turtle'?4+ai.diff*2:ai.pers==='rusher'?1+ai.diff:2+ai.diff;
/* v124: on the easier levels a computer player does not race ahead of the human through the ages; it waits a while, then goes anyway */
let aiFreeLand=false;
function aiPaceHold(p){const ai=p.ai,h=P[0];if(!ai||!h||h.ai||!S||S.spectate||S.demo||S.mission||S.sandbox||ai.diff>=3||h.alive===false)return false;if(p.phase+1<=h.phase+[0,1,2][ai.diff])return false;if(ai.pacePh!==p.phase){ai.pacePh=p.phase;ai.paceS=S.t}return S.t-ai.paceS<[480,360,240][ai.diff]}
/* v124: a place for a second town: well away from every town centre, on the same land, with something to gather */
function aiTownSpot(p,home){const lc=landComp();let me=0;/* the town centre itself is not walkable ground: read the land it stands on from a tile beside it */for(let r=1;r<8&&!me;r++)for(let k=0;k<8&&!me;k++){const x=Math.round(home.x+DX[k]*r),y=Math.round(home.y+DY[k]*r);if(x>=0&&y>=0&&x<W&&y<H)me=lc[y*W+x]}if(!me)return null;const tcs=blds.filter(b=>b.type==='tc'||b.type==='castle');let best=null,bs=0;for(let k=0;k<90;k++){const a=Math.random()*6.283,r=26+Math.random()*22,x=Math.round(home.x+Math.cos(a)*r),y=Math.round(home.y+Math.sin(a)*r);if(x<8||y<8||x>W-9||y>H-9)continue;const i=y*W+x;if(ter[i]||block[i]||lc[i]!==me)continue;if(tcs.some(t=>Math.hypot(t.x+2-x,t.y+2-y)<(isEnemy(p.i,t.o)?34:22)))continue;let s=0;for(let yy=y-7;yy<=y+7;yy+=1)for(let xx=x-7;xx<=x+7;xx+=1){const j=yy*W+xx;if(resT[j]&&resT[j]<5)s+=resT[j]===1?1:3;if(ter[j]===1)s-=.4}if(s>bs){bs=s;best=[x,y]}}return bs>=12?best:null}
const aiEasyCap=p=>10+6*p.phase;/* v135: the most soldiers an Easy computer keeps: 10 in the Village age, 6 more each age */
/* v136: change the level during a game. Every computer player's pace is re-set from the same tables aiInit uses;
   a wave or raid already counting down keeps its share of the wait, so a switch never launches an attack on the spot. */
const AIDIFF={nw:[1200,620,430,330],gap:[450,250,180,140],wave:[4,8,11,14],vil:[22,34,46,55],bonus:[.72,1.05,1.3,1.6],raid:[0,300,200,150]};
function diffCan(){return!!(S&&!S.over&&!S.mission&&!S.tut&&!S.demo&&!S.daily&&!S.hb&&!S.stand&&!S.conq&&!S.spectate&&P.some(p=>p&&p.ai&&p.i!==0))}
function aiSetDiff(d){d=Math.max(0,Math.min(3,d|0));if(!diffCan()||d===S.diff)return false;if(S.diffLo==null)S.diffLo=S.diff;S.diffLo=Math.min(S.diffLo,d);S.diff=d;
 for(const p of P){const ai=p&&p.ai;if(!ai||p.i===0)continue;const o=Math.max(0,Math.min(3,ai.diff|0)),q=AIPERS[ai.pers]||AIPERS.balanced;if(o===d)continue;ai.diff=d;
  ai.gap=Math.round(AIDIFF.gap[d]*q.g);ai.vilT0=Math.round(AIDIFF.vil[d]*q.v);ai.bonus=AIDIFF.bonus[d];ai.wave=Math.max(3,Math.round(ai.wave*AIDIFF.wave[d]/AIDIFF.wave[o]));
  /* an overdue wave waits the minimum too */ai.nextWave=ai.t+Math.max(d<o?ai.gap*.5:20,Math.round(Math.max(0,ai.nextWave-ai.t)*AIDIFF.nw[d]/AIDIFF.nw[o]));
  if(!d)ai.nextRaid=1e9;else if(!o||ai.nextRaid>1e8)ai.nextRaid=ai.t+AIDIFF.raid[d]+Math.random()*80;else if(ai.nextRaid>ai.t)ai.nextRaid=ai.t+Math.max(20,Math.round((ai.nextRaid-ai.t)*AIDIFF.raid[d]/AIDIFF.raid[o]))}
 return true}
function aiInit(p,diff){const all=Object.keys(AIPERS),used=P.filter(q=>q&&q!==p&&q.ai&&q.ai.pers).map(q=>q.ai.pers),free=all.filter(k=>used.indexOf(k)<0),pk=free.length?free:all;/* v124: every computer player in a game gets a different style while there are styles left */const pers=pk[Math.floor(Math.random()*pk.length)],q=AIPERS[pers];
 p.ai={diff,pers,t:0,nextWave:S.peace+Math.round([1200,620,430,330][diff]*q.w),gap:Math.round([450,250,180,140][diff]*q.g),wave:Math.round([4,8,11,14][diff]*q.s),vilT:Math.round([22,34,46,55][diff]*q.v),bonus:[.72,1.05,1.3,1.6][diff]/* v135: Easy gathers slower, attacks later and keeps a small army (aiEasyCap) */,waves:new Set(),saving:false,target:-1,
  autoRep0:p.autoRep=true,nextRaid:diff?S.peace+[0,520,380,300][diff]*(pers==='rusher'?.7:pers==='turtle'?1.6:1)+Math.random()*90:1e9,raid:[],raidT:0,waveN:0,regroup:0}}
function aiSpot(o,type,cx,cy,r0,r1){const d=B[type];for(let r=r0;r<=r1;r++){const cand=[];const X=Math.round(cx),Y=Math.round(cy);for(let y=Y-r;y<=Y+r;y++)for(let x=X-r;x<=X+r;x++){if(Math.max(Math.abs(x-X),Math.abs(y-Y))!==r)continue;cand.push([x-(d.w>>1),y-(d.h>>1)])}
 for(let k=cand.length-1;k>0;k--){const j=Math.floor(Math.random()*(k+1));const t=cand[k];cand[k]=cand[j];cand[j]=t}
 for(const [x,y] of cand)if(canPlace(type,x,y,o,!d.flat&&!d.water)&&!(d.water&&d.w>1&&seaSeals(x,y,d.w,d.h)))return[x,y]}return null}
function aiBuild(p,type,cx,cy,r0,r1){for(const [ph,from,to] of ERA_BLD)if(type===from&&p.phase>=ph)type=to;if(B[type].ph>p.phase)return false;if(p.ai&&r1>10&&AISPREAD[p.ai.pers]&&type!=='tc')r1=Math.round(r1*AISPREAD[p.ai.pers]);const c=B[type].cost;if(!afford(p,c))return false;if(p.ai&&p.ai.saving&&!['house','farmstead','storehouse','field','tc','dock'].includes(type)){const np=PHASE_UP[p.phase],pc=np&&TECH[np].cost;if(pc&&R4.some(r=>(c[r]||0)>0&&p.res[r]-(c[r]||0)<(pc[r]||0)))return false}const s=aiSpot(p.i,type,cx,cy,r0,r1);if(!s)return false;
 const ws=units.filter(u=>u.o===p.i&&canBuild(u)&&!u.gar&&(!u.task||u.task.k!=='build')&&!p.ai.waves.has(u.id));if(!ws.length)return false;
 ws.sort((a,b)=>Math.hypot(a.x-s[0],a.y-s[1])-Math.hypot(b.x-s[0],b.y-s[1]));const v=ws.find(u=>ud(u).tag==='vil'&&(!u.task||u.task.k==='gather'&&u.task.rt!=='gold'))||ws[0];
 pay(p,c);const b=mkBld(type,p.i,s[0],s[1],false);const prev=v.task&&v.task.k!=='build'?v.task:null;if(prev&&prev.ph!=='ret')prev.ph=null;v.task={k:'build',id:b.id,q:[],prev};v.path=null;
 if(B[type].w>=3){const helper=ws.find(u=>u!==v&&ud(u).tag==='vil'&&Math.hypot(u.x-s[0],u.y-s[1])<14);if(helper){const pv=helper.task&&helper.task.k!=='build'?helper.task:null;helper.task={k:'build',id:b.id,q:[],prev:pv};helper.path=null}}return b}
function aiAssign(p,v,home,vils){const d=ud(v);
 const cnt={food:0,wood:0,gold:0,stone:0};for(const u of vils){const t=u.task;if(!t)continue;const tt=t.k==='build'&&t.prev?t.prev:t;if(tt.k==='gather')cnt[tt.rt==='fish'?'food':tt.rt]++;else if(tt.k==='field'||tt.k==='hunt')cnt.food++}
 const ratio=p.phase===0?{food:.47,wood:.43,gold:.05,stone:.05}:p.phase===1?{food:.38,wood:.37,gold:.17,stone:.08}:{food:.34,wood:.32,gold:.26,stone:.08};const R=p.res;
 /* saving for an age: lean the workers toward whatever the age still lacks */
 const np=p.phase>=2&&p.ai&&p.ai.saving&&PHASE_UP[p.phase],pc=np&&TECH[np].cost;let ratio2=ratio;if(pc){const sh={};let tot=0;for(const r of R4)tot+=sh[r]=Math.max(0,(pc[r]||0)-R[r]);if(tot>300){ratio2={};for(const r of R4)ratio2[r]=.45*ratio[r]+.55*sh[r]/tot}}
 const n=Math.max(1,vils.length),adj=r=>cnt[r]-ratio2[r]*n+(R[r]>900+(pc&&pc[r]||0)?3:0)-(R[r]<100?2:0);let order=R4.slice().sort((a,b)=>adj(a)-adj(b));
 if(d.tag!=='vil'){order=order.filter(r=>r!=='food');if(d.hunter){const a=nearestHunt(v,home.x,home.y,20);if(a){v.task={k:'hunt',id:a.id};return}return}}
 for(const r of order){if(r==='food'){const f=freeField(p.i,home.x,home.y);if(f&&f.built>=1){v.task={k:'field',id:f.id};return}
   const bi=nearestResFor(v,4,15,home.x,home.y);if(bi>=0){v.task={k:'gather',rt:'food',tx:bi%W,ty:(bi/W)|0};return}
   const a=nearestHunt(v,home.x,home.y,15);if(a){v.task={k:'hunt',id:a.id};return}
   if(f&&f.built<1){v.task={k:'build',id:f.id,q:[]};return}continue}
  const drops=blds.filter(b=>b.o===p.i&&b.built>=1&&b.type==='storehouse');let i=-1;
  for(const b of drops){const j=nearestResFor(v,RT[r],9,b.x+1,b.y+1);if(j>=0){i=j;break}}
  if(i<0)i=nearestResFor(v,RT[r],r==='wood'?24:30,home.x,home.y);if(i<0&&r!=='wood'&&p.phase>=3)i=nearestResFor(v,RT[r],52,home.x,home.y);
  if(i>=0){v.task={k:'gather',rt:r,tx:i%W,ty:(i/W)|0};return}}}
// Walkable regions: every tile a land unit could stand on right now (ice, floods, forests and ore piles counted;
// buildings and walls ignored, since those are what attackers go for) is numbered by the connected piece of land it belongs to; redone every 5 s of game time. Attack waves only
// pick targets on their own piece of land, so soldiers wait for a transport instead of being sent again and again at
// houses or boats across the water.
let landC=null,landCT=-99,landCFor=null;
function landComp(){if(landC&&landCFor===S&&landC.length===N&&S.t-landCT<5)return landC;landCFor=S;landCT=S.t;if(!landC||landC.length!==N)landC=new Int16Array(N);const c=landC;c.fill(0);let id=0;const st=[];
 const ic=typeof iceM!=='undefined'&&S.frozen&&iceM?iceM:null,fl=S.flood>S.t;const ok=i=>ter[i]!==4&&block[i]!==1&&((ter[i]!==1&&!(ter[i]===2&&fl))||(ic&&ic[i]));
 for(let s0=0;s0<N;s0++){if(c[s0]||!ok(s0))continue;id++;c[s0]=id;st.push(s0);while(st.length){const i=st.pop(),x=i%W;if(x>0&&!c[i-1]&&ok(i-1)){c[i-1]=id;st.push(i-1)}if(x<W-1&&!c[i+1]&&ok(i+1)){c[i+1]=id;st.push(i+1)}if(i>=W&&!c[i-W]&&ok(i-W)){c[i-W]=id;st.push(i-W)}if(i<N-W&&!c[i+W]&&ok(i+W)){c[i+W]=id;st.push(i+W)}}}return c}
function landAt(x,y){const c=landComp();x=clamp(x|0,0,W-1);y=clamp(y|0,0,H-1);return c[y*W+x]}
function aiNearestEnemyBld(p,home,lc){let best=null,bd=1e9;const c=lc?landComp():null;for(const b of blds){if(!isEnemy(p.i,b.o)||B[b.type].flat||(b.noR&&b.noR[p.i]>S.t))continue;if(c){const q=c[b.y*W+b.x];if(q&&q!==lc)continue}const d=Math.hypot(b.x-home.x,b.y-home.y)+(B[b.type].wall?25:0)+(b.type==='tc'||b.type==='castle'?-6:0);if(d<bd){bd=d;best=b}}return best}
function aiTick(p){const ai=p.ai,o=p.i;ai.t+=1;if(ai.vilT0==null)ai.vilT0=ai.vilT;/* the late ages cost far more: a bigger workforce */ai.vilT=ai.vilT0+Math.max(0,p.phase-5)*(3+ai.diff*2);if(!ai.raid)ai.raid=[];if(ai.nextRaid==null)ai.nextRaid=ai.t+400;if(ai.regroup==null)ai.regroup=0;if(ai.waveN==null)ai.waveN=0;if(!ai.pers)ai.pers="balanced";
 const my=units.filter(u=>u.o===o),vils=my.filter(u=>ud(u).tag==='vil'),army=my.filter(u=>isMil(u)&&ud(u).tag!=='shp'),cits=army.filter(u=>ud(u).cit&&!ai.waves.has(u.id));
 const mb=blds.filter(b=>b.o===o);const has=(t,done)=>mb.filter(b=>b.type===t&&(!done||b.built>=1));const pending=t=>mb.some(b=>b.type===t&&b.built<1);
 const tcs=has('tc',1);const anchor=tcs[0]||has('castle',1)[0]||mb.find(b=>!B[b.type].wall);
 const home=anchor?{x:anchor.x+anchor.w/2,y:anchor.y+anchor.h/2}:vils[0]?{x:vils[0].x,y:vils[0].y}:null;if(!home)return;
 const R=p.res;const nextPh=PHASE_UP[p.phase];const gatherers=vils.length+cits.length;let phT=p.phase>=3?Math.min([46,50,52,54,56,58,60][p.phase-3]||999,ai.vilT-1):Math.min([16,26,40][p.phase],ai.vilT-1);/* a full population of soldiers must not block the next age */if(p.pop>=(S.popMax||200)-8&&gatherers>=26)phT=Math.min(phT,gatherers);
 const phQ=nextPh&&inQueue(o,nextPh);const hold=!!nextPh&&!phQ&&aiPaceHold(p);ai.saving=!!nextPh&&!phQ&&!hold&&gatherers>=phT-3;
 /* v124: towers of every kind count together (a Sentry Tower becomes a Watch Tower in the Kingdom age, and the old count started again from nothing); buildings go up around every town, not just the first */
 const nTow=mb.filter(b=>b.type==='tower'||b.type==='sentry'||b.type==='btower'||b.type==='bunker').length,towCap=aiTowCap(ai);const bh=tcs.length>1?(t=>({x:t.x+t.w/2,y:t.y+t.h/2}))(tcs[ai.t%tcs.length]):home;
 if(!tcs.length&&vils.length&&afford(p,B.tc.cost)&&!pending('tc'))aiBuild(p,'tc',home.x,home.y,0,10);
 /* the next age needs a number of buildings: put them up even while saving, or the age-up never comes */
 if(nextPh&&!phQ&&!hold&&TECH[nextPh].need&&home&&ai.t%3===0&&gatherers>=phT-8){const have=phaseCount(p,TECH[nextPh].ph),bld=mb.filter(b=>b.built<1&&!B[b.type].wall&&!B[b.type].flat&&b.type!=='outpost'&&(p.phase===0||B[b.type].ph>=1)).length;
  if(have+bld<TECH[nextPh].need&&bld<2){const sv=ai.saving;ai.saving=false;const fc=[['smith',1],['market',1],['temple',1],['workshop',1],['market',2],['workshop',2],['temple',2],['smith',2],['factory',2],['castle',2],['market',3],['shelter',2],['fueldepot',2],['ammodump',2],['factory',3],['radar',2],['castle',3],['market',4],['temple',3]].find(([t,n])=>B[t]&&B[t].ph<=p.phase&&has(t).length<n&&!pending(t)&&afford(p,B[t].cost));const ft=p.phase<1?'house':fc?fc[0]:nTow<towCap+4?'tower':'market';aiBuild(p,ft,bh.x,bh.y,6,22);ai.saving=sv}}
 if(nextPh&&!phQ&&!hold&&gatherers>=phT&&phaseReady(p,nextPh)&&tcs.length){const c=costOf(p,TECH[nextPh].cost,'t');if(afford(p,c)){pay(p,c);tcs[0].queue.push({t:nextPh,p:0})}}
 if(vils.length<ai.vilT)for(const tc of tcs){if(tc.queue.length<2&&!(phQ&&tc.queue.length)){const c=costOf(p,U.villager.cost,'u','villager');if(afford(p,c)&&!(ai.saving&&R.food<c.food+TECH[nextPh].cost.food*.5)){pay(p,c);tc.queue.push({u:'villager',p:0})}}}
 const queued=mb.reduce((a,b)=>a+b.queue.filter(q=>q.u).reduce((s,q)=>s+(q.n||1),0),0);const room=p.popCap-p.pop-queued;
 if(room<=5+(p.pop>40?5:0)&&p.popCap<S.popMax&&mb.filter(b=>b.type==='house'&&b.built<1).length<(p.pop>30?2:1))aiBuild(p,'house',bh.x,bh.y,4,15);
 if(gatherers>=4&&!pending('storehouse')){for(const r of ['wood','gold','stone']){if(r!=='wood'&&gatherers<(r==='gold'?10:13))continue;const ri2=nearestRes(RT[r],home.x,home.y,24,false,false);if(ri2<0)continue;const rx=ri2%W,ry=(ri2/W)|0;
  if(!mb.some(b=>B[b.type].drop&&B[b.type].drop.indexOf(r)>=0&&rectDist(rx+.5,ry+.5,b.x,b.y,b.w,b.h)<6)){if(aiBuild(p,'storehouse',rx,ry,1,5))break}}}
 if(gatherers>=5&&!pending('farmstead')&&!has('farmstead').length){const bi=nearestRes(4,home.x,home.y,14,false,false);if(bi>=0)aiBuild(p,'farmstead',bi%W,(bi/W)|0,1,4);else if(gatherers>=8)aiBuild(p,'farmstead',home.x,home.y,4,9)}
 const fields=has('field');const berries=nearestRes(4,home.x,home.y,14,false,false)>=0;const hunt=nearestHunt({o},home.x,home.y,14);const foodV=vils.filter(u=>u.task&&(u.task.k==='field'||u.task.k==='hunt'||u.task.rt==='food')).length;
 const fieldCap=fields.length*5;if(gatherers>=7&&!pending('field')&&fields.length<Math.ceil(ai.vilT*.5/5)+1&&(fieldCap<foodV-6||(!berries&&!hunt&&fieldCap<foodV+3))&&R.wood>=(ai.saving?100:150)){const fs=has('farmstead',1)[0];const near=fs&&fields.length>=2?{x:fs.x+1,y:fs.y+1}:home;aiBuild(p,'field',near.x,near.y,3,9)}
 /* where to put a dock: the nearest stretch of real water (not a pond) where one actually fits; looked for again every minute until found */
 {const un=has('dock').find(b=>b.built<.05);if(un){ai.dockSt=(ai.dockSt||0)+1;if(ai.dockSt>170){/* a foundation nobody has reached: give up on that spot */(ai.dockBad||(ai.dockBad=[])).push([un.x,un.y]);refund(p,B.dock.cost);kill(un,null,true);ai.dockWater=null;ai.dockT=0;ai.dockSt=0}}else ai.dockSt=0}
 if(!ai.dockWater&&!(ai.dockT>ai.t)){ai.dockT=ai.t+60;const hl=landAt(home.x,home.y);ai.dockWater=(()=>{const seen=new Map();const big=i0=>{if(seen.has(i0))return seen.get(i0);const q=[i0],vis=new Set([i0]);for(let h=0;h<q.length&&q.length<90;h++){const c=q[h],cx=c%W,cy=(c/W)|0;for(let k=0;k<4;k++){const x=cx+DX[k],y=cy+DY[k];if(x<0||y<0||x>=W||y>=H)continue;const j=y*W+x;if(ter[j]===1&&!vis.has(j)){vis.add(j);q.push(j)}}}const ok=q.length>=(ai.overseas?90:40);for(const j of q)seen.set(j,ok);return ok};
   for(let r=4;r<=44;r++)for(let k=0;k<64;k++){const a=k/64*6.28;const x=Math.round(home.x+Math.cos(a)*r),y=Math.round(home.y+Math.sin(a)*r);if(x<0||y<0||x>=W-1||y>=H-1||ter[y*W+x]!==1)continue;if((ai.dockBad||[]).some(q=>Math.abs(q[0]-x)+Math.abs(q[1]-y)<7))continue;if(big(y*W+x)&&canPlace('dock',x,y,o,false)){/* a builder must be able to walk there from home */let ok=false;for(let yy=y-1;yy<=y+2&&!ok;yy++)for(let xx=x-1;xx<=x+2&&!ok;xx++)if(xx>=0&&yy>=0&&xx<W&&yy<H&&ter[yy*W+xx]!==1&&landAt(xx+.5,yy+.5)===hl&&hl)ok=true;if(ok)return[x,y]}}return null})()}
 const wi=ai.dockWater;
 if(wi&&gatherers>=12&&!has('dock').length&&!pending('dock'))aiBuild(p,'dock',wi[0],wi[1],0,6);
 if(!peaceO(p.i)&&!trHold(o))aiAirWing(p,my,home);
 const docks=has('dock',1);if(docks.length){const boats=my.filter(u=>u.type==='fishboat').length,gal=my.filter(u=>u.type==='galley'||u.type==='torpboat'||u.type==='fireship'||u.type==='carrack'||u.type==='shipline'||u.type==='ironclad'||u.type==='dreadnought'||u.type==='submarine'||u.type==='destroyer'||u.type==='carrier').length;const dk=docks[0];
  if(!dk.queue.length&&boats<(ai.diff?5:3)){const c=costOf(p,U.fishboat.cost,'u','fishboat');if(afford(p,c)&&room>0){pay(p,c);dk.queue.push({u:'fishboat',p:0})}}
  else if(!dk.queue.length&&p.phase>=1&&gal<ai.diff+1+(ai.overseas&&p.phase>=4?2:0)&&!ai.saving){let st=p.phase>=8&&Math.random()<.2&&!my.some(u=>u.type==='carrier')?'carrier':p.phase>=9&&Math.random()<.5?'destroyer':p.phase>=8&&Math.random()<.35?'submarine':p.phase>=7&&Math.random()<.3?'torpboat':p.phase>=7&&Math.random()<.6?'dreadnought':p.phase>=6&&Math.random()<.6?'ironclad':p.phase>=5&&Math.random()<.6?'shipline':p.phase>=4&&Math.random()<.6?'carrack':Math.random()<.35?'fireship':'galley';const tl=trainList(dk).filter(t=>U[t].atk>0);if(tl.length&&tl.indexOf(st)<0)st=tl[Math.floor(Math.random()*tl.length)];const c=costOf(p,U[st].cost,'u',st);if(afford(p,c)&&room>0&&unitOk(p,st,dk)){pay(p,c);dk.queue.push({u:st,p:0})}}}
 if(!ai.saving||R.wood>600){
  if(gatherers>=10&&!has('barracks').length)aiBuild(p,'barracks',bh.x,bh.y,6,14);
  if(gatherers>=14&&!has('range').length)aiBuild(p,'range',bh.x,bh.y,6,15);
  if(gatherers>=17&&!has('stable').length)aiBuild(p,'stable',bh.x,bh.y,6,15);
  if(ai.pers==='rusher'&&gatherers>=7&&!has('barracks').length)aiBuild(p,'barracks',bh.x,bh.y,6,14);
  if(ai.pers==='turtle'&&gatherers>=9&&nTow<Math.min(towCap,2+ai.diff)&&R.wood>150)aiBuild(p,'sentry',bh.x+(Math.random()-.5)*16,bh.y+(Math.random()-.5)*16,6,10);
  if(gatherers>=12&&nTow<Math.min(towCap,ai.diff)&&R.wood>250)aiBuild(p,'sentry',bh.x+(Math.random()-.5)*14,bh.y+(Math.random()-.5)*14,5,10);
  if(p.phase>=1){for(const [t,g] of [['smith',20],['temple',24],['market',26],['workshop',28]]){if(gatherers>=g&&!has(t).length&&!pending(t)){aiBuild(p,t,bh.x,bh.y,6,16);break}}
   if(ai.diff>0&&!has('castle').length&&!pending('castle')&&R.stone>=700)aiBuild(p,'castle',bh.x,bh.y,7,15);
   if(ai.pers==='turtle'&&nTow<towCap&&R.stone>=250)aiBuild(p,'tower',bh.x+(Math.random()-.5)*18,bh.y+(Math.random()-.5)*18,6,12);
   if(ai.diff>=2&&nTow<Math.min(3,towCap)&&R.stone>=300)aiBuild(p,'tower',bh.x+(Math.random()-.5)*16,bh.y+(Math.random()-.5)*16,5,11);
   if(has('barracks').length<(ai.pers==='rusher'?3:2)&&R.wood>700)aiBuild(p,'barracks',bh.x,bh.y,7,17);
   /* v124: second towns. Expansionists found several, builders one early, everybody one in the later ages */
   {const want=ai.pers==='expander'?Math.min(4,1+p.phase):ai.pers==='boomer'?(p.phase>=2?2:1):ai.pers==='rusher'?(p.phase>=5?2:1):(p.phase>=4?2:1);if(tcs.length&&has('tc').length<want&&!pending('tc')&&gatherers>=16&&ai.t%4===0&&afford(p,B.tc.cost)){const ts=aiTownSpot(p,home);if(ts){/* a new town goes on unclaimed land: the usual 'inside my own borders' rule is lifted for this one order */aiFreeLand=true;try{aiBuild(p,'tc',ts[0],ts[1],0,5)}finally{aiFreeLand=false}}}}}
  if(p.phase>=7&&!pending('refinery')&&(!has('refinery').length||(has('refinery').length<3&&(p.res.oil||0)<60&&S.t-(p.ai.refT||0)>90))&&R.wood>=400&&R.stone>=400&&R.gold>=400){p.ai.refT=S.t;aiBuild(p,'refinery',bh.x,bh.y,7,18)}
  if(p.phase>=8&&!has('powerplant').length&&!pending('powerplant')&&R.stone>=600&&R.gold>=600)aiBuild(p,'powerplant',bh.x,bh.y,7,18);
  if(p.phase>=8&&has('airfield',1).length&&my.filter(u=>u.type==='transport').length<1&&ai.diff>=1&&R.gold>1400&&R.wood>500&&p.pop<p.popCap-6){const af=has('airfield',1).find(b=>!b.queue.length);const c=costOf(p,U.transport.cost,'u','transport');if(af&&afford(p,c)){pay(p,c);af.queue.push({u:'transport',p:0})}}
   if(p.phase>=7&&has('bunker').length<2+ai.diff&&!pending('bunker')&&R.stone>=350&&R.gold>=250)aiBuild(p,'bunker',bh.x,bh.y,4,11);
  if(p.phase>=9&&has('sam').length<1+ai.diff&&!pending('sam')&&R.stone>=350&&R.gold>=450)aiBuild(p,'sam',bh.x,bh.y,4,12);
  if(p.phase>=9&&ai.diff>=2&&!has('silo').length&&!pending('silo')&&R.stone>=550&&R.gold>=1100)aiBuild(p,'silo',bh.x,bh.y,5,14);
  if(p.phase>=8&&!has('radar').length&&!pending('radar')&&R.wood>=300&&R.stone>=250&&R.gold>=350)aiBuild(p,'radar',bh.x,bh.y,5,14);
  if(p.phase>=7&&!has('airfield').length&&!pending('airfield')&&R.wood>=450&&R.gold>=300)aiBuild(p,'airfield',bh.x,bh.y,7,18);
  if(p.phase>=6&&has('factory').length<1+ai.diff&&!pending('factory')&&R.wood>=500&&R.stone>=400&&R.gold>=300)aiBuild(p,'factory',bh.x,bh.y,7,18);
  if(p.phase>=4&&p.phase<7/* v124: from the Great War a Bombard Tower order becomes a Bunker, which has its own line and limit above */&&has('btower').length<1+ai.diff&&!pending('btower')&&R.stone>=320&&R.gold>=350)aiBuild(p,'btower',bh.x+(Math.random()-.5)*16,bh.y+(Math.random()-.5)*16,5,11);
  if(p.phase>=2&&ai.diff>=2&&S.wonderWin&&!has('wonder').length&&R.wood>1300&&R.stone>1200&&R.gold>1200)aiBuild(p,'wonder',home.x,home.y,6,30)
  /* a rival that never saves enough still enters the race in time: on Hard it commits to the wonder after a while whatever is in the treasury */
  if(p.phase>=2&&ai.diff>=2&&S.wonderWin&&!has('wonder').length&&ai.t>(S.mission&&S.mission.id==='space'?240:ai.diff>=3?1200:1500)){const c=B.wonder.cost;for(const r in c)if(p.res[r]<c[r])p.res[r]=c[r];aiBuild(p,'wonder',home.x,home.y,6,30)}}
 if(!ai.saving){for(const tid of ['loom','gather','axe','collar','stonem','goldm','treadmill','wheel','forge','fletch','scale','saw','plow','goldm2','nets','masonry','iron','bodkin','chain','barding','herbal','conscript','architecture','ladders','shipwright','caravan','blast','plate','bracer','crop','twoman','deepmine','hoardings','royal','banking','spikes','boil','murder','t_pike','t_maa','t_earcher','t_lightcav','t_long','t_cavalier','t_eliteuu','t_halberd','t_paladin','corned','matchlock','printing','bastion','carto','t_musket','flintlock','drill','enclosure','jointstock','t_rifle','t_artillery','rifling','steam','railways','reaper','hospitals','t_infantry','t_mg','t_howitzer','smokeless','trenches','concrete','assembly','fertilizer','t_assault','t_mtank','t_fighter','massprod','tractors','penicillin','t_modinf','t_mbt','t_jet','t_spg','t_rocket','guided','composite','nuclear','greenrev','computers','t_ifv','grid','aitarget','reactive','automation']){
  const t=TECH[tid];if(!techOk(p,tid))continue;if((tid==='loom'||tid==='treadmill')&&gatherers<12)continue;const bt=Object.keys(B).find(k=>B[k].tech&&B[k].tech.indexOf(tid)>=0);
  const b=has(bt,1).find(x=>!x.queue.length);if(!b)continue;const c=costOf(p,t.cost,'t');if(R4.every(r=>(R[r]||0)>=(c[r]||0)*1.3)){pay(p,c);b.queue.push({t:tid,p:0});break}}}
 if((ai.diff>0||army.length<aiEasyCap(p))&&(!ai.saving||army.length<6||R.food>1000)){const prod=mb.filter(b=>b.built>=1&&B[b.type].train&&b.type!=='corral'&&b.type!=='dock'&&b.type!=='market'&&b.type!=='temple'&&b.type!=='station'&&b.queue.length<1);let rm=room;
  for(const b of prod){if(rm<=0)break;if((b.type==='airfield'||b.type==='helipad')&&my.filter(u=>ud(u).air&&u.type!=='transport').length>=3+ai.diff*2)continue;let opts=trainList(b).filter(t=>unitOk(p,t,b)&&t!=='villager'&&!AI120_ONLY[t]&&!(b.type==='airfield'&&t==='transport'));if(!opts.length)continue;
   let pick=aiCounterPick(p,opts,b)||opts[Math.floor(Math.random()*opts.length)];if(b.type==='tc'){if(vils.length<ai.vilT*.6)continue;pick=p.phase>=5?(opts.find(t=>t!=='wagon')||pick):Math.random()<.5?'spear':'archer'}
   if((pick==='commando'||pick==='sniper'||pick==='bazooka'||pick==='aagun'||pick==='engineer')&&my.filter(u=>u.type===pick).length>=3+ai.diff*2){const alt=opts.filter(t=>t!==pick&&t!=='spy');if(!alt.length)continue;pick=alt[Math.floor(Math.random()*alt.length)]}
   if(b.type==='workshop'&&army.filter(u=>ud(u).tag==='sie'&&u.type!=='tank'&&u.type!=='mtank'&&u.type!=='mbt').length>=3)continue;if(b.type==='castle'&&!U[pick].boss/* v126: a Juggernaut stays picked */){const h=opts.find(t=>isHero(t));pick=h&&Math.random()<.4?h:opts.find(t=>U[t].uu)||pick}
   const n=b.type==='airfield'||b.type==='helipad'?1:ai.diff>0&&U[pick].tag!=='sie'&&!isHero(pick)&&rm>=5&&R.food>600?5:1;/* aircraft are bought one at a time: five at once was never affordable */const c0=costOf(p,U[pick].cost,'u',pick);const c={};for(const r in c0)c[r]=c0[r]*n;if(afford(p,c)&&!(ai.saving&&army.length>=6&&nextPh&&R4.some(r=>(c[r]||0)>0&&R[r]-c[r]<(TECH[nextPh].cost[r]||0)))){pay(p,c);b.queue.push({u:pick,p:0,n,cost:c/* v134: so a captured building refunds the whole batch, as the player's does */});rm-=n}}}
 /* saving for the next age with a market: sell what is spare for the gold (and buy the stone) the age needs */
 if(ai.saving&&nextPh&&ai.t%2===0&&has('market',1)[0]){const c=TECH[nextPh].cost,sh=r=>(c[r]||0)-R[r];
  if(sh('gold')>0||sh('stone')>0){for(let n=0;n<3;n++){const s=['wood','food','stone'].filter(r=>R[r]>(c[r]||0)+400&&(p.barter[r]>26||R[r]>(c[r]||0)+2500)).sort((a,b)=>(R[b]-(c[b]||0))-(R[a]-(c[a]||0)))[0];if(!s)break;barter(p,s,false)}
   if(sh('stone')>0&&sh('gold')<-p.barter.stone*1.3)barter(p,'stone',true)}}
 /* and move workers off what the age already has plenty of */
 if(ai.saving&&nextPh&&p.phase>=2&&ai.t%12===6){const c=TECH[nextPh].cost,short=R4.filter(r=>(c[r]||0)-R[r]>300),spare=R4.filter(r=>R[r]>(c[r]||0)+(r==='wood'?700:400)).sort((a,b)=>(R[b]-(c[b]||0))-(R[a]-(c[a]||0)))[0];
  if(short.length&&spare){let k=0;for(const v of vils){if(k>=3)break;const t=v.task;if(t&&((t.k==='gather'&&(t.rt===spare||(spare==='food'&&t.rt==='fish'&&!v.nav)))||(spare==='food'&&(t.k==='hunt'||t.k==='field')))&&t.ph!=='ret'){v.task=null;v.path=null;k++}}}}
 if(ai.t%12===0){const rich=R4.filter(r=>r!=='gold'&&R[r]>1400).sort((a,b)=>R[b]-R[a])[0],poor=R4.filter(r=>r!=='gold'&&R[r]<150)[0];const mk=has('market',1)[0];if(mk){if(rich)barter(p,rich,false);if(poor&&R.gold>500)barter(p,poor,true)}
  const rr=R4.filter(r=>R[r]>1000).sort((a,b)=>R[b]-R[a])[0],pr=R4.filter(r=>R[r]<150)[0];if(rr&&pr){let k=0;for(const v of vils){if(k>=2)break;const t=v.task;if(t&&((t.k==='gather'&&t.rt===rr)||(rr==='food'&&(t.k==='field'||t.k==='hunt')))&&t.ph!=='ret'){v.task=null;v.path=null;k++}}}}
 let threat=null,td=19;for(const e of units){if(!isEnemy(o,e.o)||e.gar||!(isMil(e)||U[e.type].wat)||U[e.type].sneak&&!(e.exposed>S.t))continue;const d=Math.hypot(e.x-home.x,e.y-home.y);if(d<td){td=d;threat=e}}
 for(const b of mb)if(b.capT&&S.t-b.capT<2){let bd2=9;for(const e of units){if(!isEnemy(o,e.o)||e.gar)continue;const d=rectDist(e.x,e.y,b.x,b.y,b.w,b.h);if(d<bd2){bd2=d;threat=e;td=0}}}
 if(threat&&!peaceO(p.i)){for(const u of army){if(u.gar||(ai.waves.has(u.id)&&td>8))continue;if(!canHitTarget(u,threat)||(threat.noR&&threat.noR[o]>S.t&&!(uRng(u)&&edist(u,threat)<=uRng(u)+1)))continue;if(u.task&&u.task.k==='atk'&&u.task.id===threat.id)continue;if(!u.task||u.task.auto||u.task.k==='move'||u.task.k==='gather'||u.task.k==='hunt'){if(u.task&&u.task.k==='gather')u.carry=0;u.task={k:'atk',id:threat.id,auto:1,def:1}}}}
 if(ai.diff>0&&threat&&!p.bell&&units.filter(e=>isEnemy(o,e.o)&&(isMil(e)||U[e.type].wat)&&Math.hypot(e.x-home.x,e.y-home.y)<12).length>=6&&tcs.length)ringBell(o,true);
 if(p.bell&&(!threat||td>16))ringBell(o,false);
 const all=[...vils,...cits];for(const v of all)if(!v.task&&!v.gar&&!ai.waves.has(v.id))aiAssign(p,v,home,all);
 for(const bt of my.filter(u=>u.type==='fishboat'&&!u.task)){const i=nearestResFor(bt,5,30);if(i>=0)bt.task={k:'gather',rt:'fish',tx:i%W,ty:(i/W)|0}}
 if(!trHold(o))for(const g of my.filter(u=>u.type==='galley'&&!u.task)){const e=nearestEnemy(g,25,true);if(e&&!(e.noR&&e.noR[o]>S.t))g.task={k:'atk',id:e.id,auto:1,def:1}}
 for(const id of [...ai.waves])if(!ents.has(id))ai.waves.delete(id);
 aiFort(p,ai,home,mb,army,R);aiTrade(p,ai,home,mb,my,R,room);aiStation(p,ai,mb,R);aiCoast(p,ai,mb);aiBridge(p,ai,home,my);if(!trHold(o)){aiMissile(p,ai);aiRaid(p,army,home)}aiRetreat(p,home);aiBreach(p);aiMode(p,army,home);if(p.i&&myTeam(p.i))aiAlly(p,army,home);
 if(!ai.diff&&ai.wave>aiEasyCap(p)-2)ai.wave=Math.max(3,aiEasyCap(p)-2);
 if(!peaceO(p.i)&&ai.t>=ai.nextWave&&army.length>=ai.wave&&ai.t>=ai.regroup){ai.nextWave=ai.t+ai.gap;ai.wave+=ai.diff?3:2;if(!ai.diff)ai.wave=Math.min(ai.wave,aiEasyCap(p)-2);ai.waveN=0;let k=0;for(const u of army){if(ud(u).cit&&k>=army.length*.7)continue;if(ai.raid.includes(u.id)||u.gar||(u.hillG&&S.hill&&S.hill.o===p.i)||(u.task&&u.task.k==='gar'))continue;ai.waves.add(u.id);ai.waveN++;k++;if(u.task&&u.task.k==='gather')u.carry=0;u.task=null}}
 for(const id of ai.waves){const u=ents.get(id);if(!u||u.gar||u.noWave>S.t)continue;if(u.task&&(u.task.k==='atk'||u.task.k==='board'||u.task.k==='dock'))continue;const lc=u.nav?0:landAt(u.x,u.y);const t=aiNearestEnemyBld(p,{x:u.x,y:u.y},lc);if(t)u.task={k:'atk',id:t.id,wave:1,dmg:ud(u).tag==='sie'?1:0};else{let e=null;if(!lc)e=nearestEnemy(u,999,false);else if(!peaceO(p.i)){let bd=1e9;for(const v of units){if(v.gar||v.dead||v.nav||!isEnemy(u.o,v.o)||landAt(v.x,v.y)!==lc||(v.noR&&v.noR[u.o]>S.t)||(v.type==='spy'&&!(v.exposed>S.t))||!canHitTarget(u,v))continue;const d=Math.hypot(v.x-u.x,v.y-u.y);if(d<bd){bd=d;e=v}}}if(e)u.task={k:'atk',id:e.id,wave:1}}}}

/* ---------- placement ---------- */
function swapWall(type,x,y,o){if(!B[type].gate||x<0||y<0||x>=W||y>=H)return null;const w=ents.get(occ[y*W+x]);if(!w||w.k!=='b'||w.o!==o||w.built<1)return null;const wood=!!B[type].wood;if(B[type].sp?w.type!=='spwall'/* v132: an Airlock Gate goes into a Colony Wall */:wood?w.type!=='palisade':(w.type!=='wall'&&w.type!=='palisade'))return null;return w}
function canPlace(type,x,y,o,margin){const d=B[type];if(x<0||y<0||x+d.w>W||y+d.h>H)return false;if(type==='airfield'&&o===0&&!airGround(x,y))return false;if(!v120Place(type,x,y,o))return false;let landN=0;
 for(let yy=y;yy<y+d.h;yy++)for(let xx=x;xx<x+d.w;xx++){const i=yy*W+xx;if(d.gate&&swapWall(type,xx,yy,o))continue;if(block[i]||occ[i])return false;if(stripM&&stripM[i]&&!d.road)return false;if(d.water?ter[i]!==1:(ter[i]===1&&!(d.road&&bridgeOk(xx,yy))&&!(seaWallT(type)&&!(P[o]&&P[o].ai)&&seaOk(xx,yy)&&(!seaTowerT(type)||seaTowerOk(xx,yy,o)))))return false;if(ter[i]===4)return false;if(o===0&&!explored[i])return false;if(!d.any&&o!==0&&(aiFreeLand?(terr[i]&&terr[i]!==o+1):terr[i]!==o+1))return false}
 if(d.water){for(let yy=y-1;yy<=y+d.h;yy++)for(let xx=x-1;xx<=x+d.w;xx++){if(xx<0||yy<0||xx>=W||yy>=H)continue;const i=yy*W+xx;if(ter[i]!==1&&!block[i])landN++}if(!landN&&!d.deepok)return false}
 if(margin){for(let yy=y-1;yy<=y+d.h;yy++)for(let xx=x-1;xx<=x+d.w;xx++){if(xx<0||yy<0||xx>=W||yy>=H)return false;if(yy>=y&&yy<y+d.h&&xx>=x&&xx<x+d.w)continue;const i=yy*W+xx;if(block[i]>=2)return false;if(occ[i]&&!B[ents.get(occ[i]).type].flat)return false}}
 for(const u of units)if(u.o!==o&&!u.gar&&u.x>x&&u.x<x+d.w&&u.y>y&&u.y<y+d.h)return false;
 return true}
function wallLine(ax,ay,bx,by){const out=[[ax,ay]];let x=ax,y=ay;const dx=Math.abs(bx-ax),dy=-Math.abs(by-ay),sx=Math.sign(bx-ax),sy=Math.sign(by-ay);let err=dx+dy,n=0;
 while((x!==bx||y!==by)&&n++<300){const e2=2*err;let mx=false,my=false;if(e2>=dy){err+=dy;mx=true}if(e2<=dx){err+=dx;my=true}if(mx&&my)out.push([x+sx,y]);if(mx)x+=sx;if(my)y+=sy;out.push([x,y])}
 return out}
function selWorkers(){return sel.map(id=>ents.get(id)).filter(u=>u&&u.k==='u'&&u.o===0&&canBuild(u))}
function assignBuild(ws,ids){if(!ids.length)return;for(const v of ws){if(v.task&&v.task.k==='build'&&ents.has(v.task.id)){const q=v.task.q||(v.task.q=[]);for(const id of ids)if(id!==v.task.id&&!q.includes(id))q.push(id);continue}const prev=v.task&&(v.task.k==='gather'||v.task.k==='field'||v.task.k==='hunt')?v.task:null;if(prev&&prev.ph!=='ret')prev.ph=null;
 let best=ids[0],bd=1e9;for(const id of ids){const e=ents.get(id);const d=rectDist(v.x,v.y,e.x,e.y,e.w,e.h);if(d<bd){bd=d;best=id}}
 v.task={k:'build',id:best,q:ids.filter(i=>i!==best),prev};v.path=null}}
function placeWhy(type,x,y){const d=B[type];if(!v120Place(type,x,y,0))return v120Why(type,x,y);if(type==='airfield'&&!airGround(x,y))return 'the air base needs open, flat ground in front of the hangars for its apron and two runways (the outlined strip). Clear trees and buildings out of it';for(let yy=y;yy<y+d.h;yy++)for(let xx=x;xx<x+d.w;xx++){if(xx<0||yy<0||xx>=W||yy>=H)return'off the map';const i=yy*W+xx;if(!explored[i])return'unexplored ground';if(d.water&&ter[i]!==1)return'docks go on water next to the shore';if(!d.water&&ter[i]===1)return seaTowerT(type)?(seaTowerOk(xx,yy,0)?'too far out: sea walls reach 8 tiles from land':'in water a tower must stand beside a wall or gate'):seaWallT(type)?'too far out: sea walls reach 8 tiles from land':'water';if(ter[i]===4)return'rocky mountain';if(stripM&&stripM[i])return'the landing strip must stay clear';if(occ[i])return 'another building is in the way';if(block[i])return resT[i]===1?'trees are in the way: cut them down first':resT[i]===5?'fish are in the way: pick a spot beside them':resT[i]?'a deposit is in the way':'something is in the way';}/* v125: say why a dock is refused */if(d.water&&!d.deepok){let land=0,shut=0;for(let yy=y-1;yy<=y+d.h;yy++)for(let xx=x-1;xx<=x+d.w;xx++){if(xx<0||yy<0||xx>=W||yy>=H)continue;const i=yy*W+xx;if(ter[i]!==1){if(block[i])shut++;else land++}}if(!land)return shut?'the shore here is shut in (trees, rock or buildings): clear a way to the water first':'too far out: it must touch the shore'}return'something is in the way'}
/* keep placing: with the toggle on (or Shift held on a keyboard) the same building stays in hand after each one is placed */
let placeMore=false;function placeAgain(type){lastSig='';if(!(placeMore||(typeof keys!=='undefined'&&keys.has('shift'))))return null;if(!afford(P[0],B[type].cost)){toast('Out of '+Object.keys(B[type].cost).find(r=>P[0].res[r]<B[type].cost[r])+' for another '+B[type].n+'.','bad');return null}return {type,tx:null,ty:null,ax:null,ay:null,again:1}}
function confirmPlace(){if(!placing||placing.tx==null)return;const p=P[0],d=B[placing.type];const ws=selWorkers();
 if(lineDrag(d)){if(placing.ax==null){placing.ax=placing.tx;placing.ay=placing.ty}
  let tiles=wallLine(placing.ax,placing.ay,placing.tx,placing.ty);const ids=[];const what=d.road?'road':d.moat?'moat':d.canal?'canal':'wall';
  /* v128: a canal grows from the water, so a line dragged towards the sea is dug from its far end */if(d.canal&&tiles.length>1&&!canPlace(placing.type,tiles[0][0],tiles[0][1],0,false))tiles=tiles.slice().reverse();
  for(const [x,y] of tiles){if(!canPlace(placing.type,x,y,0,false)){if(d.canal&&ids.length)break;continue}const c=seaCost(placing.type,x,y);if(!afford(p,c)){toast('Not enough '+Object.keys(c).find(r=>p.res[r]<c[r])+' for the whole '+what,'bad');break}pay(p,c);const sw=swapWall(placing.type,x,y,0);if(sw)kill(sw,0,true);ids.push(mkBld(placing.type,0,x,y,false).id)}
  if(!ids.length){toast("Can't build there"+(d.canal||d.moat?': '+placeWhy(placing.type,placing.tx,placing.ty):''),'bad');placing.ax=placing.ay=null;lastSig='';return}assignBuild(ws,ids);if(typeof fav35Note==='function')fav35Note(placing.type);placing=placeAgain(placing.type);panelDirty=true;return}
 if(!canPlace(placing.type,placing.tx,placing.ty,0,false)){toast("Can't build there: "+placeWhy(placing.type,placing.tx,placing.ty),'bad');return}
 const sc=seaCost(placing.type,placing.tx,placing.ty);if(!afford(p,sc)){if(planAdd(placing.type,placing.tx,placing.ty)){placing=placeAgain(placing.type);panelDirty=true;lastSig=''}return}
 pay(p,sc);if(d.gate)for(let yy=placing.ty;yy<placing.ty+d.h;yy++)for(let xx=placing.tx;xx<placing.tx+d.w;xx++){const sw=swapWall(placing.type,xx,yy,0);if(sw)kill(sw,0,true)}
 const b=mkBld(placing.type,0,placing.tx,placing.ty,false);assignBuild(ws,[b.id]);if(typeof fav35Note==='function')fav35Note(placing.type);
 fx.push({k:'ring',x:b.x+b.w/2,y:b.y+b.h/2,t:0,life:.6,c:'#7fe06a'});placing=placeAgain(placing.type);panelDirty=true}

/* raids on villagers, retreats when a wave is beaten, and breaching walls */
function aiRaid(p,army,home){const ai=p.ai;ai.raid=ai.raid.filter(id=>ents.has(id));
 if(!ai.raid.length&&!peaceO(p.i)&&ai.t>=ai.nextRaid){ai.nextRaid=ai.t+[0,300,200,150][ai.diff]*(ai.pers==='rusher'?.7:1)+Math.random()*80;
  const fast=army.filter(u=>!ai.waves.has(u.id)&&!ud(u).cit&&ud(u).tag!=='sie'&&!u.gar&&(ud(u).tag==='cav'||uRng(u)>0)).sort((a,b)=>uSpd(b)-uSpd(a)).slice(0,3+ai.diff);
  if(fast.length>=3){let best=null,bs=-1;for(const v of units){if(!isEnemy(p.i,v.o)||ud(v).tag!=='vil'||v.gar)continue;let dt=1e9;for(const b of blds)if(b.o===v.o&&(b.type==='tc'||b.type==='castle'||b.type==='tower'))dt=Math.min(dt,Math.hypot(b.x-v.x,b.y-v.y));
    const sc=Math.min(dt,25)-Math.hypot(v.x-home.x,v.y-home.y)*.15;if(sc>bs){bs=sc;best=v}}
   if(best){ai.raid=fast.map(u=>u.id);ai.raidT=ai.t;for(const u of fast){u.task={k:'atk',id:best.id,raid:1};u.path=null}}}}
 if(!ai.raid.length)return;const rs=ai.raid.map(id=>ents.get(id));let avgHp=0;for(const u of rs)avgHp+=u.hp/uMaxHp(u);avgHp/=rs.length;
 const over=ai.t-ai.raidT>75||avgHp<.45;for(const u of rs){if(over){if(!u.task||u.task.k!=='move'){u.task={k:'move',x:home.x+(Math.random()-.5)*4,y:home.y+(Math.random()-.5)*4};u.path=null}continue}
  if(!u.task||u.task.k!=='atk'){let tv=null,td=14;for(const v of units){if(!isEnemy(p.i,v.o)||v.gar||ud(v).tag!=='vil')continue;const d=Math.hypot(v.x-u.x,v.y-u.y);if(d<td){td=d;tv=v}}if(tv){u.task={k:'atk',id:tv.id,raid:1};u.path=null}}}
 if(over&&rs.every(u=>Math.hypot(u.x-home.x,u.y-home.y)<6||!u.task))ai.raid=[]}
function aiRetreat(p,home){const ai=p.ai;if(!ai.waves.size||ai.waveN<6)return;const ws=[...ai.waves].map(id=>ents.get(id)).filter(Boolean);
 if(ws.length>=ai.waveN*.35)return;let cx=0,cy=0;for(const u of ws){cx+=u.x;cy+=u.y}cx/=ws.length;cy/=ws.length;let foe=0;for(const e of units)if(isEnemy(p.i,e.o)&&isMil(e)&&!e.gar&&Math.hypot(e.x-cx,e.y-cy)<10)foe++;
 if(foe<ws.length*1.5)return;for(const u of ws){u.task={k:'move',x:home.x+(Math.random()-.5)*5,y:home.y+(Math.random()-.5)*5};u.path=null}ai.waves.clear();ai.waveN=0;ai.regroup=ai.t+90}
function aiBreach(p){const ai=p.ai;if(!ai.waves.size||ai.t%3)return;for(const id of ai.waves){const u=ents.get(id);if(!u||!u.task||u.task.k!=='atk'||!u.partial||u.noWave>S.t)continue;const cur=ents.get(u.task.id);if(cur&&cur.k==='b'&&B[cur.type].wall)continue;
 let wb=null,wd=14;for(const b of blds){if(!isEnemy(p.i,b.o)||!B[b.type].wall||(b.noR&&b.noR[p.i]>S.t))continue;const d=rectDist(u.x,u.y,b.x,b.y,b.w,b.h)+(B[b.type].gate?-3:0);if(d<wd){wd=d;wb=b}}if(wb){u.task={k:'atk',id:wb.id,wave:1,breach:1};u.path=null}}}

/* the computer's air wing: aircraft wait parked at the field, scramble when the town is threatened, and otherwise fly
   out together (three or more, or alongside an army that is already fighting) instead of trickling off one by one */
function aiAirWing(p,my,home){const ai=p.ai,ready=my.filter(u=>u.air&&u.type!=='transport'&&u.type!=='theli'&&u.type!=='drone'&&!u.task&&!u.gar&&!u.rtb&&!(u.fl&&u.fl.st!=='park')&&!(AIRFUEL[u.type]&&u.fuel!=null&&u.fuel<AIRFUEL[u.type]*.5&&u.gnd));if(!ready.length)return;
 const near=(u,x,y,r)=>{let best=null,bd=r;for(const e of units){if(!isEnemy(p.i,e.o)||e.gar||camoOn(e)||!canHitTarget(u,e))continue;const d=Math.hypot(e.x-x,e.y-y);if(d<bd){bd=d;best=e}}return best};
 const hx=home.x+(home.w||0)/2,hy=home.y+(home.h||0)/2;
 /* scramble: raiders near the town */const raid=near(ready[0],hx,hy,15);
 if(raid){for(const u of ready){const e=near(u,hx,hy,15)||raid;if(canHitTarget(u,e))u.task={k:'atk',id:e.id};else{const b=nearestEnemyBld(u,999);if(b&&u.type==='bomber'&&Math.hypot(b.x-hx,b.y-hy)<15)u.task={k:'atk',id:b.id}}}return}
 /* support an army that is in a fight */let front=null;for(const id of ai.waves){const w=ents.get(id);if(w&&!w.gar&&w.task&&w.task.k==='atk'){const t=ents.get(w.task.id);if(t&&isEnemy(p.i,t.o)){front=t;break}}}
 const all=my.filter(u=>u.air&&u.type!=='transport').length;
 if(!front&&ready.length<Math.min(3,Math.max(1,all))){return}
 if(!front&&(ai.airT||0)>ai.t)return;ai.airT=ai.t+25;
 const fx0=front?(front.k==='b'?front.x+front.w/2:front.x):hx,fy0=front?(front.k==='b'?front.y+front.h/2:front.y):hy;
 for(const u of ready){let e=null;if(u.type==='bomber'){e=front&&front.k==='b'?front:null;if(!e){let bd=1e9;for(const b of blds){if(!isEnemy(p.i,b.o)||B[b.type].flat||B[b.type].wall)continue;const d=Math.hypot(b.x-fx0,b.y-fy0);if(d<bd){bd=d;e=b}}}}
  else e=near(u,fx0,fy0,front?14:999)||(front&&canHitTarget(u,front)?front:null)||near(u,fx0,fy0,999);
  if(!e)e=nearestEnemyBld(u,999);if(e)u.task={k:'atk',id:e.id}}}
