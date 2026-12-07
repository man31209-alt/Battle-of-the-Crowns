/* ---------- v130, part 1: formations ----------
   Thirteen more formations on top of Loose/Line/Box/Wedge, and formations now mean something:
   a unit standing with at least two of its formation mates (u.fm.ok) gets that formation's bonus.
   u.fm={k,id,fx,fy} is set when a formation order is given and cleared by any other order. */
Object.assign(FORMS,{shield:'Shield wall',square:'Pike square',column:'Column',skirm:'Skirmish screen',crescent:'Crescent',volley:'Volley ranks',circle:'Circle guard',spread:'Spread out',spear:'Armoured spearhead',bound:'Bounding advance',fline:'Line of battle',screen:'Escort screen',vee:'Flying V'});
/* what each one does, shown in the picker; lo/hi are the ages (player phase) it can be used in */
const FORM130={loose:{d:'No formation.'},line:{d:'Shooters +5% damage.'},box:{d:'Shooters and healers inside take 10% less.'},wedge:{d:'Cavalry +10% damage.'},
 shield:{d:'Arrows and shot from the front do 45% less. Slow.',hi:4},square:{d:'Cavalry do 40% less to it and are hurt charging it. Very slow.',hi:5},
 column:{d:'Marches 15% faster, 25% on a road. Takes 20% more damage.'},skirm:{d:'Shooters out in front fall back behind the line when the enemy closes.'},
 crescent:{d:'Wings forward to wrap round the enemy. Melee +10% damage.'},volley:{d:'Three ranks firing in turn: shooters +15% damage. A little slow.',lo:3,hi:7},
 circle:{d:'A ring round a king, hero, gun, wagon or carrier that moves with it. The one inside takes 15% less.'},
 spread:{d:'Wide gaps: shells, bombs and aircraft do 30% less.',lo:6},spear:{d:'Tanks in a wedge in front (10% less damage), carriers and infantry behind, guns last.',lo:7},
 bound:{d:'Half move while half cover (+15% damage), then they swap.',lo:6},
 fline:{d:'Warships in line ahead: +10% damage.',nav:1},screen:{d:'Small ships ringed round carriers and transports, which take 15% less.',nav:1},vee:{d:'Fighters in a V with the bombers inside: +10% against aircraft.',air:1}};
const formOk=(k,ph)=>{const f=FORM130[k];return !!f&&!(f.lo!=null&&ph<f.lo)&&!(f.hi!=null&&ph>f.hi)};
const FORM_LAND=['loose','line','box','wedge','shield','square','column','skirm','crescent','volley','circle','spread','spear','bound'];
for(const k of FORM_LAND)if(!FORM_K.includes(k))FORM_K.push(k);
function st130(){if(!S.v130)S.v130={};const v=S.v130;if(!v.bnd)v.bnd=[];if(!v.rings)v.rings=[];if(!v.gform)v.gform={};return v}
const fmId=()=>{const v=st130();v.seq=(v.seq||0)+1;return v.seq};
const fmRanged=u=>u.k==='u'?uRng(u)>1.5:u.k==='b'/* a tower or fort shooting counts as ranged */,FMTANK={tank:1,mtank:1,mbt:1,armcar:1,ifv:1,amtank:1,ugv:1,landship:1,titan:1,juggernaut:1,motorbike:1},fmVeh=u=>!!FMTANK[u.type];
const fmCore=u=>{const d=ud(u);return !!(d.king||d.hero||d.tag==='sie'||d.tag==='trd'||d.lift||d.heal||!isMil(u))};
/* slots are [across, back] in steps; row 0 is the front. Returns {slots,sp,cat} for the new formations, or null for the old four. */
function formPlan(form,grp){const n=grp.length,sl=[];let sp=.95,cat;const rows=(wd,gap)=>{for(let i=0;i<n;i++){const r=Math.floor(i/wd),c=i%wd,inRow=Math.min(wd,n-r*wd);sl.push([(c-(inRow-1)/2)*(gap||1),r*(gap||1)])}};
 const std=u=>{const d=ud(u);return d.tag==='sie'?3:fmRanged(u)||d.heal?2:1};
 if(form==='shield'){sp=.8;rows(Math.max(3,Math.ceil(n/2)));cat=std}
 else if(form==='column'){rows(2);cat=u=>{const d=ud(u);return d.tag==='sie'?2:fmRanged(u)||d.heal?1:0}}
 else if(form==='volley'){sp=.85;rows(Math.max(3,Math.ceil(n/3)));cat=u=>{const d=ud(u);return d.tag==='sie'?3:fmRanged(u)?0:d.heal?2:1}}
 else if(form==='bound'){rows(Math.max(3,Math.ceil(n/2)),1.3);cat=std}
 else if(form==='spread'){rows(Math.max(3,Math.ceil(Math.sqrt(n*2))),2.3);cat=std}
 else if(form==='skirm'){const rg=grp.filter(u=>fmRanged(u)&&ud(u).tag!=='sie').length,rest=n-rg,wr=Math.max(3,Math.min(rg,Math.ceil(Math.sqrt(rg*4))));
  for(let i=0;i<rg;i++){const r=Math.floor(i/wr),c=i%wr,inRow=Math.min(wr,rg-r*wr);sl.push([(c-(inRow-1)/2)*1.6,r*1.2])}const r0=Math.ceil(rg/wr)*1.2+2.4,wm=Math.max(3,Math.ceil(Math.sqrt(rest*3)));
  for(let i=0;i<rest;i++){const r=Math.floor(i/wm),c=i%wm,inRow=Math.min(wm,rest-r*wm);sl.push([c-(inRow-1)/2,r0+r])}cat=u=>{const d=ud(u);return d.tag==='sie'?3:fmRanged(u)?0:d.heal?2:1}}
 else if(form==='crescent'){const front=grp.filter(u=>!fmRanged(u)&&ud(u).tag!=='sie'&&!ud(u).heal).length||n,h=Math.max(1.5,(front-1)/2);
  for(let i=0;i<front;i++){const c=i-(front-1)/2;sl.push([c*1.05,(1-Math.pow(Math.abs(c)/h,2))*Math.max(1.2,h*.55)])}const rest=n-front,wm=Math.max(3,Math.ceil(Math.sqrt(rest*3))),r0=Math.max(1.2,h*.55)+1.4;
  for(let i=0;i<rest;i++){const r=Math.floor(i/wm),c=i%wm,inRow=Math.min(wm,rest-r*wm);sl.push([c-(inRow-1)/2,r0+r])}
  /* cavalry take the tips of the wings */cat=u=>{const d=ud(u);return d.tag==='sie'?4:fmRanged(u)||d.heal?3:d.tag==='cav'?0:1}}
 else if(form==='square'){const inn=grp.filter(u=>fmRanged(u)||ud(u).heal||ud(u).tag==='sie'||!isMil(u)).length,out=n-inn;let s=2;while(4*(s-1)<out||(s-2)*(s-2)<inn)s++;const h=(s-1)/2,per=[],mid=[];
  for(let y=0;y<s;y++)for(let x=0;x<s;x++)(x===0||y===0||x===s-1||y===s-1?per:mid).push([x-h,y]);
  /* fill the walls evenly, then the middle */const pick=per.length>out?per.filter((q,i)=>Math.floor(i*out/per.length)!==Math.floor((i-1)*out/per.length)||i===0).slice(0,out):per;
  mid.sort((a,b)=>Math.hypot(a[0],a[1]-h)-Math.hypot(b[0],b[1]-h));for(const q of pick)sl.push(q);for(const q of mid.slice(0,n-pick.length))sl.push(q);for(const q of per)if(sl.length<n&&!sl.includes(q))sl.push(q);
  return {slots:sl,sp,cat:u=>fmRanged(u)||ud(u).heal||ud(u).tag==='sie'||!isMil(u)?1:0,keep:1}}
 else if(form==='spear'){const tk=grp.filter(fmVeh).length;let r=0,i=0;while(i<tk){const inRow=Math.min(r+1,tk-i);for(let c=0;c<inRow;c++){sl.push([(c-(inRow-1)/2)*1.5,r*1.5]);i++}r++}const rest=n-tk,wm=Math.max(3,Math.ceil(Math.sqrt(rest*2))),r0=r*1.5+.6;
  for(let j=0;j<rest;j++){const rr=Math.floor(j/wm),c=j%wm,inRow=Math.min(wm,rest-rr*wm);sl.push([(c-(inRow-1)/2)*1.2,r0+rr*1.2])}cat=u=>{const d=ud(u);return fmVeh(u)?0:d.lift?1:d.tag==='sie'?3:2};return {slots:sl,sp,cat,keep:1}}
 else return null;return {slots:sl,sp,cat}}
/* hand the slots out: units sorted by kind take the slots in order (front rows first), and within a row whoever is nearest that side */
function fmAssign(grp,w,k,form,dx,dy,plan,extra){const rx=-dy,ry=dx,sp=plan.sp,slots=plan.slots,sorted=grp.slice().sort((a,b)=>plan.cat(a)-plan.cat(b));
 let cx=0,cy=0;for(const u of grp){cx+=u.x;cy+=u.y}cx/=grp.length;cy/=grp.length;const far=Math.hypot(w.x-cx,w.y-cy)>4,id=fmId();
 const order=plan.keep?slots.map((s,i)=>i):slots.map((s,i)=>i).sort((a,b)=>slots[a][1]-slots[b][1]||slots[a][0]-slots[b][0]);
 let i=0;while(i<sorted.length){const c0=plan.cat(sorted[i]),row=slots[order[i]][1],ids=[];while(i<sorted.length&&(plan.keep?plan.cat(sorted[i])===c0:slots[order[i]][1]===row)){ids.push(i);i++}
  const us=ids.map(j=>sorted[j]).sort((a,b)=>(a.x*rx+a.y*ry)-(b.x*rx+b.y*ry)),ss=ids.map(j=>slots[order[j]]).sort((a,b)=>a[0]-b[0]);
  us.forEach((u,n)=>{const s=ss[n];let tx=w.x+rx*s[0]*sp-dx*s[1]*sp,ty=w.y+ry*s[0]*sp-dy*s[1]*sp;tx=clamp(tx,1.5,W-1.5);ty=clamp(ty,1.5,H-1.5);
   if(!u.air&&!passXY(Math.floor(tx),Math.floor(ty),0,u.nav?1:0)){const alt=spotsNear({x:tx,y:ty},1,u.nav?1:0)[0];if(alt){tx=alt.x;ty=alt.y}}
   u.task={k,x:tx,y:ty,gs:0,fm:1};u.path=null;u.home={x:tx,y:ty};u.fm=Object.assign({k:form,id,fx:dx,fy:dy,hx:tx,hy:ty},extra&&extra(u)||{})})}
 /* the pace of the slowest, worked out with the formation's own speed (a column marches faster, a shield wall slower) */if(far){let gs=99;for(const u of grp)gs=Math.min(gs,uSpd(u));for(const u of grp)if(u.task)u.task.gs=gs}return id}
/* the old four keep their own lay-out (formationTask); this marks the units as being in formation */
function fmMark(grp,form,dx,dy){const id=fmId();for(const u of grp){if(u.task)u.task.fm=1;u.fm={k:form,id,fx:dx,fy:dy,hx:u.home?u.home.x:u.x,hy:u.home?u.home.y:u.y}}}
function fmDir(grp,w,face){if(face){const L=Math.hypot(face.x,face.y)||1;return [face.x/L,face.y/L]}let cx=0,cy=0;for(const u of grp){cx+=u.x;cy+=u.y}cx/=grp.length;cy/=grp.length;let dx=w.x-cx,dy=w.y-cy;const L=Math.hypot(dx,dy);
 if(L<.6){/* turning on the spot keeps the way they already face */const f=grp.find(u=>u.fm);if(f)return [f.fm.fx,f.fm.fy];return [0,-1]}return [dx/L,dy/L]}
/* land formations that are not one of the old four. Returns true when it has given the orders. */
function form130(grp,w,k,face){const form=S.form;if(!FORM130[form]||form==='loose')return false;const [dx,dy]=fmDir(grp,w,face),v=st130();
 if(form==='circle'){ringForm(grp,w,k,null);return true}
 const plan=formPlan(form,grp);if(!plan)return false;
 if(form==='bound'){const id=fmAssign(grp,w,k,form,dx,dy,plan);let cx=0,cy=0;for(const u of grp){cx+=u.x;cy+=u.y}cx/=grp.length;cy/=grp.length;
  if(k!=='patrol'&&Math.hypot(w.x-cx,w.y-cy)>9){/* long way: go by bounds */const A=[],Bh=[];grp.forEach((u,i)=>(i%2?Bh:A).push(u.id));for(const u of grp){u.fm.tx=u.task.x;u.fm.ty=u.task.y;u.fm.ord=k;u.fm.bnd=1}v.bnd.push({id,a:A,b:Bh,ph:0,t:S.t,k});boundStep(v.bnd[v.bnd.length-1],true)}return true}
 fmAssign(grp,w,k,form,dx,dy,plan);return true}
/* ---- circle guard: a ring round a unit that follows it ---- */
function ringForm(grp,w,k,core){const v=st130();if(!core){const cs=grp.filter(fmCore).sort((a,b)=>(ud(b).king?9:ud(b).hero?8:ud(b).lift?5:1)-(ud(a).king?9:ud(a).hero?8:ud(a).lift?5:1));core=cs[0]||null}
 const guards=grp.filter(u=>u!==core&&!(core&&fmCore(u)&&u!==core&&!isMil(u)));const inner=grp.filter(u=>u!==core&&!guards.includes(u)),id=fmId();
 const n=guards.length,r=Math.max(1.7,n*1.05/(Math.PI*2)),gs=Math.min(...grp.map(uSpd));
 if(core&&grp.includes(core)){core.task={k,x:w.x,y:w.y,gs,fm:1};core.path=null;core.home={x:w.x,y:w.y};core.fm={k:'circle',id,fx:0,fy:-1,core:1,hx:w.x,hy:w.y}}
 inner.forEach((u,i)=>{const a=i*2.4,tx=w.x+Math.cos(a)*.8,ty=w.y+Math.sin(a)*.8;u.task={k:k==='patrol'?k:'move',x:tx,y:ty,gs,fm:1};u.path=null;u.home={x:tx,y:ty};u.fm={k:'circle',id,fx:0,fy:-1,core:1,hx:tx,hy:ty}});
 ringPlace(guards,w,r,id,k,gs);/* on patrol each walks his own beat in the ring's shape; the ring does not chase the core */if(core&&k!=='patrol')v.rings.push({id,core:core.id,ids:guards.map(u=>u.id),r,x:w.x,y:w.y,k:k==='amove'?'amove':'move'});return id}
function ringPlace(guards,c,r,id,k,gs){const n=guards.length;if(!n)return;const us=guards.slice().sort((a,b)=>Math.atan2(a.y-c.y,a.x-c.x)-Math.atan2(b.y-c.y,b.x-c.x));
 us.forEach((u,i)=>{const a=-Math.PI+(i+.5)*Math.PI*2/n;let tx=clamp(c.x+Math.cos(a)*r,1.5,W-1.5),ty=clamp(c.y+Math.sin(a)*r,1.5,H-1.5);if(!u.air&&!passXY(Math.floor(tx),Math.floor(ty),0,u.nav?1:0)){const alt=spotsNear({x:tx,y:ty},1,u.nav?1:0)[0];if(alt){tx=alt.x;ty=alt.y}}
  u.task={k:k==='amove'||k==='patrol'?k:'move',x:tx,y:ty,gs:gs||0,fm:1};u.path=null;u.home={x:tx,y:ty};u.fm={k:u.nav&&!u.air?'screen':'circle',id,fx:Math.cos(a),fy:Math.sin(a),hx:tx,hy:ty}})}
/* soldiers told to guard one of your own units: ring it and stay with it */
function ringGuard(us,core){const gs=us.filter(u=>u!==core&&canFight(u)&&!!u.nav===!!core.nav&&!u.air);if(!gs.length)return false;for(const u of gs)fmClear(u);const v=st130(),id=fmId(),r=Math.max(1.7,gs.length*1.05/(Math.PI*2));
 core.fm={k:'circle',id,fx:0,fy:-1,core:1,hx:core.x,hy:core.y};ringPlace(gs,core,r,id,'move',0);v.rings=v.rings.filter(q=>q.core!==core.id);v.rings.push({id,core:core.id,ids:gs.map(u=>u.id),r,x:core.x,y:core.y});
 toast('They ring the '+ud(core).n+' and stay with it.','good');return true}
function ringTick(v){v.rings=v.rings.filter(q=>{const c=ents.get(q.core);if(!c||c.dead||c.gar)return endRing(q);const gs=q.ids.map(id=>ents.get(id)).filter(u=>u&&!u.dead&&!u.gar&&u.fm&&u.fm.id===q.id);if(!gs.length)return endRing(q);
  q.ids=gs.map(u=>u.id);if(!c.fm||c.fm.id!==q.id)c.fm={k:'circle',id:q.id,fx:0,fy:-1,core:1,hx:c.x,hy:c.y};
  if(Math.hypot(c.x-q.x,c.y-q.y)>1.3){/* it has moved: the ring goes with it, a step ahead of where it is heading */let ax=c.x,ay=c.y;if(c.task&&c.task.x!=null){const dx=c.task.x-c.x,dy=c.task.y-c.y,L=Math.hypot(dx,dy);if(L>.5){const s=Math.min(L,2.2);ax+=dx/L*s;ay+=dy/L*s}}
   q.x=c.x;q.y=c.y;const free=gs.filter(u=>!u.task||u.task.fm||(u.task.auto&&Math.hypot(u.x-c.x,u.y-c.y)>q.r+5));ringPlace(free,{x:ax,y:ay},q.r,q.id,q.k==='amove'&&c.task&&c.task.k==='amove'?'amove':'move',0)}return true})}
function endRing(q){const c=ents.get(q.core);if(c&&c.fm&&c.fm.id===q.id)c.fm=null;return false}
/* ---- bounding advance ---- */
function boundStep(q,first){const mv=(q.ph?q.b:q.a).map(id=>ents.get(id)).filter(u=>u&&!u.dead&&u.fm&&u.fm.id===q.id),cv=(q.ph?q.a:q.b).map(id=>ents.get(id)).filter(u=>u&&!u.dead&&u.fm&&u.fm.id===q.id);
 for(const u of cv){u.fm.cover=1;if(u.task&&u.task.fm&&(u.task.k==='move'||u.task.k==='amove')){u.task=null;u.path=null}}
 for(const u of mv){u.fm.cover=0;const dx=u.fm.tx-u.x,dy=u.fm.ty-u.y,L=Math.hypot(dx,dy);if(L<.7)continue;const s=Math.min(L,first?4:8);u.task={k:u.fm.ord==='amove'?'amove':'move',x:L<=s?u.fm.tx:u.x+dx/L*s,y:L<=s?u.fm.ty:u.y+dy/L*s,fm:1};u.path=null;u.home={x:u.task.x,y:u.task.y}}q.t=S.t}
function boundTick(v){v.bnd=v.bnd.filter(q=>{const all=q.a.concat(q.b).map(id=>ents.get(id)).filter(u=>u&&!u.dead&&u.fm&&u.fm.id===q.id);if(all.length<2){for(const u of all){u.fm.cover=0;u.fm.bnd=0}return false}
  if(all.every(u=>Math.hypot(u.fm.tx-u.x,u.fm.ty-u.y)<1.2)){for(const u of all){u.fm.cover=0;u.fm.bnd=0;u.fm.hx=u.fm.tx;u.fm.hy=u.fm.ty;u.home={x:u.fm.tx,y:u.fm.ty}}return false}
  /* no ground gained for half a minute (the way is shut): the advance is over, so queued orders are not held for ever */{let d=0;for(const u of all)d+=Math.hypot(u.fm.tx-u.x,u.fm.ty-u.y);if(q.best==null||d<q.best-.5){q.best=d;q.bt=S.t}else if(S.t-q.bt>30){for(const u of all){u.fm.cover=0;u.fm.bnd=0}return false}}
  const mv=(q.ph?q.b:q.a).map(id=>ents.get(id)).filter(u=>u&&!u.dead&&u.fm&&u.fm.id===q.id);
  if(!mv.some(u=>u.task&&u.task.fm&&(u.task.k==='move'||u.task.k==='amove'))||S.t-q.t>14){q.ph=q.ph?0:1;boundStep(q)}return true})}
/* ---- fleets and aircraft (called from groupTask for the water/air half of a selection); returns the units it did not handle ---- */
const fmWarship=u=>!u.air&&u.nav&&canFight(u)&&!ud(u).lift;
function form130nav(grp,w,k){if(k!=='move'&&k!=='amove'&&k!=='patrol')return grp;const v=st130();let rest=grp;
 const air=grp.filter(u=>u.air&&canFight(u)&&!ud(u).tether);if((S.formA||'loose')==='vee'&&air.length>1){const [dx,dy]=fmDir(air,w),bm=u=>!!(ud(u).bomb||ud(u).lift||/bomber|stealth/.test(u.type)),nb=air.filter(bm).length,nf=air.length-nb,sl=[];
  for(let i=0;i<nf;i++){const a=Math.ceil(i/2),s=i%2?-1:1;sl.push([i?s*a*1.5:0,a*1.3])}for(let i=0;i<nb;i++)sl.push([0,1.6+i*1.5]);
  fmAssign(air,w,k,'vee',dx,dy,{slots:sl,sp:1,cat:u=>bm(u)?1:0,keep:1});rest=rest.filter(u=>!air.includes(u))}
 const ships=rest.filter(u=>!u.air&&u.nav),f=S.formN||'loose';
 if(f==='fline'&&ships.filter(fmWarship).length>1){const ws=ships.filter(fmWarship),[dx,dy]=fmDir(ws,w),sl=ws.map((u,i)=>[0,i*2]);fmAssign(ws,w,k,'fline',dx,dy,{slots:sl,sp:1,cat:u=>-(uMaxHp(u)),keep:0});rest=rest.filter(u=>!ws.includes(u))}
 else if(f==='screen'&&ships.length>2){const core=ships.filter(u=>ud(u).lift||!canFight(u)||u.type==='carrier'),esc=ships.filter(u=>!core.includes(u));if(core.length&&esc.length>1){const id=fmId(),gs=Math.min(...ships.map(uSpd));
   core.forEach((u,i)=>{const a=i*2.4,rr=core.length>1?1.6:0,tx=w.x+Math.cos(a)*rr,ty=w.y+Math.sin(a)*rr;u.task={k:k==='patrol'?k:'move',x:tx,y:ty,gs,fm:1};u.path=null;u.home={x:tx,y:ty};u.fm={k:'screen',id,fx:0,fy:-1,core:1,hx:tx,hy:ty}});
   ringPlace(esc,w,Math.max(3.4,esc.length*2.2/(Math.PI*2)+1.6),id,k,gs);rest=rest.filter(u=>!ships.includes(u))}}
 return rest}
/* ---- membership, bonuses ---- */
function fmClear(u){if(u.fm)u.fm=null}
function fmTick(v){/* who is still standing with their formation: two mates within reach */const by=new Map();if(P[0]&&S.form&&FORM130[S.form]&&!formOk(S.form,P[0].phase)){S.form='loose';panelDirty=true}for(const u of units){const f=u.fm;if(!f)continue;if(u.dead||u.gar){u.fm=null;continue}
   /* a formation whose age has passed ends with the age, not at the next order */if(!f.ai&&FORM130[f.k]&&P[u.o]&&!formOk(f.k,P[u.o].phase)){u.fm=null;continue}
   /* a new order that is not a formation order ends it, unless it is only a fight picked up on the way */if(u.task&&!u.task.fm&&!u.task.auto&&!u.task.wave&&!f.ai&&!f.core){u.fm=null;continue}let a=by.get(f.id);if(!a)by.set(f.id,a=[]);a.push(u)}
 for(const a of by.values()){const reach=a[0].nav||a[0].air?6.5:FORM130[a[0].fm.k]&&a[0].fm.k==='spread'?5.5:3.2;for(const u of a){let n=0;for(const m of a)if(m!==u&&Math.abs(m.x-u.x)<reach&&Math.abs(m.y-u.y)<reach&&++n>=2)break;u.fm.ok=n>=2?1:0}}
 /* skirmishers fall back behind the line when the enemy closes, and come forward again when he is gone */
 for(const u of units){const f=u.fm;if(!f||f.k!=='skirm'||!fmRanged(u)||f.ai)continue;let near=false;for(const e of units){if(e.gar||e.dead||e.air||!isEnemy(u.o,e.o)||fmRanged(e))continue;if(Math.abs(e.x-u.x)<3.2&&Math.abs(e.y-u.y)<3.2){near=true;break}}
  if(near&&!f.back){f.back=1;const tx=clamp(f.hx-f.fx*4.6,1.5,W-1.5),ty=clamp(f.hy-f.fy*4.6,1.5,H-1.5);if(passXY(tx|0,ty|0,0,0)){u.task={k:'move',x:tx,y:ty,fm:1};u.path=null;u.home={x:tx,y:ty}}}
  else if(!near&&f.back&&(!u.task||u.task.auto)&&!units.some(e=>!e.gar&&!e.dead&&isEnemy(u.o,e.o)&&Math.abs(e.x-f.hx)<6&&Math.abs(e.y-f.hy)<6)){f.back=0;u.task={k:'move',x:f.hx,y:f.hy,fm:1};u.path=null;u.home={x:f.hx,y:f.hy}}}
 /* hold formation: a soldier who has chased off after an enemy comes back to his place */
 for(const u of units){const f=u.fm;if(!f||f.ai||u.air||!holdOn(u.o)||!u.task||u.task.k!=='atk'||!u.task.auto||f.back)continue;const hx=u.home?u.home.x:f.hx,hy=u.home?u.home.y:f.hy;if(Math.hypot(u.x-hx,u.y-hy)>(fmRanged(u)?1.2:2.4)){u.task={k:'move',x:hx,y:hy,fm:1};u.path=null;u.th=1.2}}
 ringTick(v);boundTick(v)}
const holdOn=o=>o===0?!!(S.v130&&S.v130.hold):false;
/* damage: called from hit() through v120Hit. t is the target, a the attacker (may be null). */
let fmRefl=0;
function fmHit(t,d,a){if(d<=0)return d;const tf=t.k==='u'&&t.fm&&t.fm.ok?t.fm:null,af=a&&a.k==='u'&&a.fm&&a.fm.ok?a.fm:null;
 if(af){const k=af.k,rg=fmRanged(a);if(k==='line'&&rg)d*=1.05;else if(k==='wedge'&&ud(a).tag==='cav')d*=1.1;else if(k==='crescent'&&!rg)d*=1.1;else if(k==='volley'&&rg)d*=1.15;else if(k==='bound'&&af.cover)d*=1.15;else if(k==='fline')d*=1.1;else if(k==='vee'&&t.air)d*=1.1}
 if(tf){const k=tf.k;if(k==='shield'){if(a&&fmRanged(a)&&(a.x-t.x)*tf.fx+(a.y-t.y)*tf.fy>0)d*=.55}
  else if(k==='square'){if(a&&a.k==='u'&&ud(a).tag==='cav'&&!fmRanged(a)){d*=.6;if(!fmRefl){fmRefl=1;try{hit(a,Math.max(1,d*.4),t.o,t.id)}finally{fmRefl=0}}}}
  else if(k==='column')d*=1.2;else if(k==='box'){if(fmRanged(t)||ud(t).heal)d*=.9}
  else if(k==='spread'){if(!a||a.air||(a.k==='u'&&ud(a).tag==='sie')||a.k==='b')d*=.7}
  else if(k==='spear'){if(fmVeh(t))d*=.9}else if((k==='circle'||k==='screen')&&tf.core)d*=.85}
 return d}
{const h0=v120Hit;v120Hit=function(t,d,ao,aid){d=h0(t,d,ao,aid);const a=aid&&ents.get(aid);return fmHit(t,d,a)}}
{const s0=uSpd;uSpd=function(u){let s=s0(u);const f=u.fm;if(f&&(!u.task||u.task.fm||f.ai)){const k=f.k;if(k==='shield')s*=.75;else if(k==='square')s*=.65;else if(k==='volley')s*=.85;else if(k==='column')s*=typeof roadM!=='undefined'&&roadM&&roadM[(u.y|0)*W+(u.x|0)]===1?1.25:1.15}return s}}
/* ---- facing: turn the formation where it stands to face a spot ---- */
function faceGroup(us,w){const grp=us.filter(u=>!u.nav&&!u.air);if(grp.length<2||!S.form||S.form==='loose'){toast('Pick a formation first (Form), then Face.','bad');return}let cx=0,cy=0;for(const u of grp){cx+=u.x;cy+=u.y}cx/=grp.length;cy/=grp.length;
 const f={x:w.x-cx,y:w.y-cy};if(Math.hypot(f.x,f.y)<.5)return;for(const u of grp)fmClear(u);const c={x:cx,y:cy};if(!form130(grp,c,'move',f))formationTask(grp,c,'move',f);if(S.mission&&S.mission.did)S.mission.did.face=1;fx.push({k:'ring',x:w.x,y:w.y,t:0,life:.5,c:'#9fd0ff'})}
/* ---- the picker ---- */
let formOpen=false;
function formBtns(es){const ph=P[0].phase,us=es.filter(u=>u.k==='u'),land=us.some(u=>!u.nav&&!u.air&&isMil(u)),sea=us.filter(u=>u.nav&&!u.air).length>1,air=us.filter(u=>u.air).length>1,v=st130();let html='';
 if(land)for(const k of FORM_LAND)if(formOk(k,ph))html+=btn('fm:'+k,'form_'+k,FORMS[k],null,true,(S.form||'loose')===k?'ok':'');
 if(sea)for(const k of ['fline','screen'])html+=btn('fmn:'+k,'form_'+k,FORMS[k],null,true,(S.formN||'loose')===k?'ok':'');
 if(air)html+=btn('fma:vee','form_vee',FORMS.vee,null,true,(S.formA||'loose')==='vee'?'ok':'');
 if(land&&(S.form||'loose')==='circle')html+=btn('fmguard','form_circle','Guard a unit…',null,true);
 if(land){html+=btn('fmface','form_face','Face…',null,(S.form||'loose')!=='loose');html+=btn('fmhold','form_hold',v.hold?'Hold shape: on':'Hold shape: off',null,true,v.hold?'ok':'')}
 html+=btn('fmback','no','Back',null,true);const cur=FORM130[S.form||'loose'];html+=`<div class="hint"><b>${FORMS[S.form||'loose']}.</b> ${cur?cur.d:''} A formation's bonus counts for soldiers standing with at least two others of it.</div>`;return html}
function formAct(a,v,s){const us=s.es.filter(u=>u.k==='u'&&u.o===0);
 if(a==='fm'){S.form=v;toast(FORMS[v]+'. '+(FORM130[v]?FORM130[v].d:''));if(S.mission&&S.mission.did)S.mission.did['form_'+v]=1;if(v==='loose')for(const u of us)fmClear(u)}
 else if(a==='fmn'){S.formN=S.formN===v?'loose':v;toast(S.formN==='loose'?'Ships: no formation.':FORMS[v]+'. '+FORM130[v].d)}
 else if(a==='fma'){S.formA=S.formA===v?'loose':v;toast(S.formA==='loose'?'Aircraft: no formation.':FORMS[v]+'. '+FORM130[v].d)}
 else if(a==='fmhold'){const x=st130();x.hold=x.hold?0:1;toast(x.hold?'Hold shape: soldiers in a formation come back to their place after a fight instead of chasing.':'Hold shape off.')}
 else if(a==='fmface'){cmdMode='face';formOpen=false}
 else if(a==='fmguard'){cmdMode='guard';formOpen=false}
 else if(a==='fmback')formOpen=false;
 lastSig='';panelDirty=true}
/* icons for the new formations: dots laid out by the same plan the soldiers use */
{const m0=makeIcons;makeIcons=function(...a){const r=m0.apply(this,a);try{const dots={shield:[[14,22],[23,22],[32,22],[41,22],[50,22],[14,31],[23,31],[32,31],[41,31],[50,31]],square:[[18,16],[32,16],[46,16],[18,30],[46,30],[18,44],[32,44],[46,44],[32,30]],column:[[27,12],[37,12],[27,23],[37,23],[27,34],[37,34],[27,45],[37,45]],
   skirm:[[12,14],[28,14],[44,14],[20,22],[36,22],[52,22],[18,42],[28,42],[38,42],[48,42]],crescent:[[10,16],[54,16],[16,26],[48,26],[24,33],[40,33],[32,36],[26,48],[38,48]],volley:[[16,18],[27,18],[38,18],[49,18],[16,29],[27,29],[38,29],[49,29],[16,40],[27,40],[38,40],[49,40]],
   circle:[[32,12],[46,18],[52,32],[46,46],[32,52],[18,46],[12,32],[18,18],[32,32]],spread:[[12,14],[32,14],[52,14],[22,32],[42,32],[12,50],[32,50],[52,50]],spear:[[32,12],[24,22],[40,22],[20,36],[32,36],[44,36],[20,48],[32,48],[44,48]],bound:[[14,16],[26,16],[38,16],[50,16],[14,44],[26,44],[38,44],[50,44]],
   fline:[[32,10],[32,22],[32,34],[32,46],[32,56]],screen:[[32,12],[50,24],[50,42],[32,54],[14,42],[14,24],[28,32],[38,32]],vee:[[32,12],[24,22],[40,22],[16,32],[48,32],[32,30],[32,42]],face:[[20,40],[32,40],[44,40],[20,50],[32,50],[44,50]],hold:[[20,22],[32,22],[44,22],[20,34],[32,34],[44,34]]};
  const blue={square:[8],circle:[8],screen:[6,7],vee:[5,6],skirm:[0,1,2,3,4,5],volley:[0,1,2,3],spear:[0,1,2],bound:[4,5,6,7],crescent:[7,8]};
  for(const k in dots)ICON['form_'+k]=iconCanvas(g=>{dots[k].forEach(([x,y],i)=>{g.fillStyle=(blue[k]||[]).includes(i)?'#9fd0ff':'#f6ecd5';g.beginPath();g.arc(x,y,k==='fline'||k==='screen'?4.6:4,0,7);g.fill()});
    if(k==='face'){g.strokeStyle='#ffd34a';g.lineWidth=3;g.beginPath();g.moveTo(32,32);g.lineTo(32,10);g.moveTo(24,18);g.lineTo(32,10);g.lineTo(40,18);g.stroke()}
    else if(k==='hold'){g.strokeStyle='#ffd34a';g.lineWidth=3;g.strokeRect(12,14,40,28)}
    else if(k==='circle'||k==='screen'||k==='square'||k==='spread'){}else{g.fillStyle='#ffd34a';g.beginPath();g.moveTo(32,2);g.lineTo(27,8);g.lineTo(37,8);g.fill()}},['#3a4a5a','#1a2430'])}catch(e){}return r}}
/* a control group remembers its formation */
{const s0=saveGroup;saveGroup=function(g){const r=s0(g);if(S&&sel.length){const v=st130();v.gform[g]=S.form||'loose'}return r};
 const t0=tapGroup;tapGroup=function(g){const had=groupIds(g).length>0;const r=t0(g);if(had&&S&&S.v130&&S.v130.gform&&S.v130.gform[g]&&S.v130.gform[g]!==(S.form||'loose')&&formOk(S.v130.gform[g],P[0].phase)){S.form=S.v130.gform[g];lastSig='';panelDirty=true}return r}}
/* ---- the computer picks a formation for its attack waves, by age and by what it is facing ---- */
function aiFormTick(){for(const p of P){const ai=p.ai;if(!ai||!p.alive||ai.diff<1)continue;const us=[];for(const id of ai.waves){const u=ents.get(id);if(u&&!u.dead&&!u.gar&&!u.nav&&!u.air)us.push(u)}
  for(const u of units)if(u.o===p.i&&u.fm&&u.fm.ai&&!ai.waves.has(u.id)&&!u.nav)u.fm=null;
  if(us.length>=4){let cx=0,cy=0;for(const u of us){cx+=u.x;cy+=u.y}cx/=us.length;cy/=us.length;let er=0,ec=0,es=0,en=0,ex=0,ey=0;for(const e of units){if(e.gar||e.dead||!isEnemy(p.i,e.o)||Math.abs(e.x-cx)>16||Math.abs(e.y-cy)>16)continue;en++;ex+=e.x;ey+=e.y;const d=ud(e);if(d.tag==='cav'&&!fmRanged(e))ec++;else if(d.tag==='sie'||e.air)es++;else if(fmRanged(e))er++}
   const ph=p.phase,myR=us.filter(fmRanged).length,myC=us.filter(u=>ud(u).tag==='cav').length,myT=us.filter(fmVeh).length;let k;
   if(ph<=4)k=ec>en*.4&&en>2?'square':er>en*.5&&en>2?'shield':myC>us.length*.5?'wedge':'crescent';else if(ph<=5)k=ec>en*.4&&en>2?'square':myR>us.length*.5?'volley':'line';else k=es>1||ph>=8&&myT<3?'spread':myT>=3&&ph>=7?'spear':myR>us.length*.5&&ph<=7?'volley':'spread';
   if(!formOk(k,ph))k='line';let fx0=0,fy0=-1;if(en){const dx=ex/en-cx,dy=ey/en-cy,L=Math.hypot(dx,dy)||1;fx0=dx/L;fy0=dy/L}const id='ai'+p.i;for(const u of us)u.fm={k,id,fx:fx0,fy:fy0,ai:1,hx:u.x,hy:u.y,ok:u.fm&&u.fm.id===id?u.fm.ok:0};ai.form=k}
  /* fleets keep a line, aircraft a V */const sh=[],ar=[];for(const u of units){if(u.o!==p.i||u.dead||u.gar)continue;if(u.air){if(canFight(u)&&!u.gnd)ar.push(u)}else if(fmWarship(u))sh.push(u)}
  for(const [a,k] of [[sh,'fline'],[ar,'vee']]){const id='ai'+k+p.i;for(const u of a){if(a.length>=3)u.fm={k,id,fx:0,fy:-1,ai:1,hx:u.x,hy:u.y,ok:u.fm&&u.fm.id===id?u.fm.ok:0};else if(u.fm&&u.fm.ai)u.fm=null}}}}
function v130Tick(){if(!S||S.editor)return;const v=st130();fmTick(v);if(S.tick%100===3)aiFormTick();v130bTick()}
