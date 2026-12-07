
/* ---------- toasts ---------- */
const toastEl=$('#toasts');const once=new Map();
function toast(msg,kind,at){if(S&&S.spectate&&!/^Spectating|defeated|fallen|last kingdom/.test(msg))return;const mode=typeof SETS!=='undefined'&&SETS.msg||'small';if(running&&(mode==='off'||(mode==='warn'&&kind!=='bad')))return;
 if(mode!=='big'){const pn=document.getElementById('panel');let bt=8;if(pn&&!pn.hidden){const r=pn.getBoundingClientRect();if(r.height>0)bt=Math.max(8,innerHeight-r.top+6)}toastEl.style.setProperty('--tb',bt+'px')}
 const d=document.createElement('div');d.className='toast'+(kind?' '+kind:'');d.textContent=msg;if(at){d.style.cursor='pointer';d.onclick=()=>centerOn(at.x,at.y)}toastEl.appendChild(d);while(toastEl.children.length>3)toastEl.firstChild.remove();setTimeout(()=>d.remove(),mode==='big'?4200:at?4200:3400)}
function toastOnce(key,msg,gap=30){const t=S?S.t:0;if(once.has(key)&&t-once.get(key)<gap)return;once.set(key,t);toast(msg,'bad')}
let lastAlert=-99;
function alertAttack(t){if(!S||S.spectate||S.t-lastAlert<15)return;lastAlert=S.t;const c=ec(t);pings.push({x:c.x,y:c.y,t:S.t});noteAttack(c);sfx('horn');const name=t.k==='u'?unitTitle(t):B[t.type].n;toast(`Your ${name.toLowerCase()} is under attack! Tap to look.`,'bad',c)}

/* ---------- picking ---------- */
function unitAt(w){let best=null,bd=FINE?24:19;for(const u of units){if(u.gar)continue;if(u.o!==0&&isEnemy(0,u.o)&&camoOn(u))continue;if(u.o!==0&&!vis[(u.y|0)*W+(u.x|0)])continue;const p=PJ(u.x,u.y,0),tg=ud(u).tag;const off=(tg==='cav'?20:tg==='sie'||tg==='shp'?18:15)+airAlt(u);
 const d=Math.hypot(w.px-p[0],w.py-(p[1]-off))-(u.o===0?3:0);if(d<bd){bd=d;best=u}}return best}
function animalAt(w){let best=null,bd=16;for(const a of animals){if(!vis[(a.y|0)*W+(a.x|0)])continue;const p=PJ(a.x,a.y,0);const d=Math.hypot(w.px-p[0],w.py-(p[1]-8));if(d<bd){bd=d;best=a}}return best}
/* the unfinished pieces of the same road, railway or wall run as b, nearest first: tapping one piece resumes the whole job */
function roadRest(b){const d=B[b.type];if(!(d.road||d.wall))return [];const m=new Map();for(const e of blds)if(e.o===b.o&&e.built<1&&e!==b&&(B[e.type].road||B[e.type].wall)&&!!B[e.type].road===!!d.road)m.set(e.x+','+e.y,e);const out=[],q=[b],seen=new Set([b.x+','+b.y]);while(q.length&&out.length<400){const c=q.shift();for(let dy=-1;dy<=c.h;dy++)for(let dx=-1;dx<=c.w;dx++){const k=(c.x+dx)+','+(c.y+dy);if(seen.has(k))continue;const e=m.get(k);if(e){seen.add(k);out.push(e.id);q.push(e)}}}return out}
function bldAt(w){let best=null,bk=-1e9;for(const b of blds){if(b.o!==0&&!explored[b.y*W+b.x])continue;if(B[b.type].mine&&b.o!==0&&isEnemy(0,b.o))continue;const zm=B[b.type].flat?0:(ZMX[b.type]||100)*1.05;
 for(let zz=0;zz<=zm;zz+=5){const tx=(w.px/HW+(w.py+zz)/HH)/2,ty=((w.py+zz)/HH-w.px/HW)/2;if(tx>=b.x&&tx<b.x+b.w&&ty>=b.y&&ty<b.y+b.h){const k=b.x+b.y+(b.w+b.h)/2;if(k>bk){bk=k;best=b}break}}}return best}
function tap(sx,sy,mode,shift){const w=toWorld(sx,sy);const rp0=resPick;resPick=-1;if(rp0>=0){panelDirty=true;lastSig=''}shiftQ=!!shift&&mode==='cmd';if(v120Tap(w))return;
 if(missAim){const sb=ents.get(missAim);missAim=0;lastSig='';panelDirty=true;if(sb&&sb.o===0){if(w.x<1||w.y<1||w.x>=W-1||w.y>=H-1||!explored[(w.y|0)*W+(w.x|0)]){toast('Pick a spot you have seen.','bad');return}mslFire(sb,w.x,w.y)}return}
 if(placing){setGhost(w);if(mode!=='smart')confirmPlace();else{panelDirty=true;lastSig=''}return}
 const hu=unitAt(w);let hb=hu?null:bldAt(w);if(hb&&B[hb.type].road&&sel.some(id=>{const e=ents.get(id);return e&&e.k==='u'&&e.o===0})&&!(hb.o===0&&hb.built<1&&sel.some(id=>{const e=ents.get(id);return e&&e.k==='u'&&e.o===0&&canBuild(e)})))hb=null;const ha=hu||hb?null:animalAt(w);const mine=S.spectate?[]:sel.map(id=>ents.get(id)).filter(e=>e&&e.k==='u'&&e.o===0);
 if(!hu&&!hb&&!ha&&!mine.length&&!cmdMode){const ab=airAt(w);if(ab&&(ab.o===0||explored[ab.y*W+ab.x]))hb=ab}const hs=hu||hb||ha||cmdMode?null:siteAt(w);if(hs&&siteTap(hs,mine))return;
 if(cmdMode&&mine.length){const m=cmdMode;cmdMode=null;lastSig='';
  sfx(mine.some(isMil)?'ackS':'ackV');
  if(m==='patrol'){if(peaceO(0))toast('Ceasefire: they will patrol, but not fight until it ends.');const fs=mine.filter(canFight);groupTask(fs,w,'patrol');for(const u of fs){const t=u.task;if(!t||t.k!=='patrol')continue;t.ax=u.x;t.ay=u.y;t.bx=t.x;t.by=t.y;t.leg=1}fx.push({k:'ring',x:w.x,y:w.y,t:0,life:.5,c:'#ffd34a'});cmdMode=null;lastSig='';panelDirty=true;return}
  if(m==='face'){faceGroup(mine,w);return}
  if(cmd130(m,mine,w,hu,hb))return;
  if(m==='guard'){if(hu&&hu.o===0)ringGuard(mine,hu);else toast('Tap one of your own units for them to guard.','bad');return}
  if(m==='amove'){amoveGroup(mine,w);fx.push({k:'ring',x:w.x,y:w.y,t:0,life:.5,c:'#ff8a4a'});return}
  if(m==='gar'){if(hb&&hb.o===0&&B[hb.type].gar){for(const u of mine){if(u.nav)continue;u.task={k:'gar',id:hb.id};u.path=null}fx.push({k:'ring',x:hb.x+hb.w/2,y:hb.y+hb.h/2,t:0,life:.5,c:'#7fc0ff'})}else toast('Tap one of your towers, castles, barracks, monasteries or town centers');return}
  if(m==='trade'){if(hb&&hb.o===0&&hb.type==='market')setTrade(mine,hb);else toast('Tap one of your markets');return}}
 const selB=sel.length===1&&ents.get(sel[0]);
 if(mode!=='cmd'){
  if(hu&&hu.o===0&&!(isTransport(hu)&&mine.some(u=>!u.nav)&&!mine.includes(hu))){const now=performance.now();if(now-lastTapT<380&&lastTapId&&ents.get(lastTapId)?.type===hu.type){const v=visibleUnits().filter(u=>u.o===0&&u.type===hu.type);sel=v.map(u=>u.id).slice(0,80)}else if(shift){if(sel.indexOf(hu.id)<0)sel.push(hu.id)}else sel=[hu.id];lastTapT=now;lastTapId=hu.id;panelDirty=true;return}
  if(mode==='sel'||(!mine.length&&!(selB&&selB.k==='b'&&selB.o===0))){if(hu){sel=[hu.id];if(hu.o===0){sfx(isMil(hu)?'ackS':'ackV');voice('sel',hu)}}else if(hb){sel=[hb.id];sfx('click')}else{sel=[];resPick=resAtTap(w);if(resPick>=0)sfx('click')}panelDirty=true;lastSig='';return}}
 if(selB&&selB.k==='b'&&selB.o===0&&!mine.length){if(hb===selB)return;if(hb&&hb.o===0&&hb!==selB&&!(hb.type==='field'||hb.built<1)){sel=[hb.id];panelDirty=true;return}
  if(hu&&mode==='smart'){sel=[hu.id];panelDirty=true;return}
  if(B[selB.type].train){const tx=Math.floor(w.x),ty=Math.floor(w.y),i=ty*W+tx;selB.rally={x:w.x,y:w.y};if(resT[i]&&resT[i]<5&&explored[i])selB.rally.rt=RTN[resT[i]],selB.rally.tx=tx,selB.rally.ty=ty;if(hb&&hb.o===0)selB.rally.bid=hb.id;
   fx.push({k:'ring',x:w.x,y:w.y,t:0,life:.5,c:'#f4e07a'});toast('Rally point set')}else{sel=hb?[hb.id]:[];panelDirty=true}return}
 if(!mine.length){if(hb){sel=[hb.id];panelDirty=true}return}
 command(mine,w,hu,hb,ha,mode)}
function command(mine,w,hu,hb,ha,mode){if(v120Command(mine,w,hu,hb,ha,mode))return;
 if(hu&&hu.o===0&&isTransport(hu)){const lu=mine.filter(u=>!u.nav);if(lu.length){const room=U[hu.type].cap-(hu.cargo||[]).length;if(room<=0){toast('That transport is full.','bad');return}let cx=0,cy=0;for(const u of lu){cx+=u.x;cy+=u.y}cx/=lu.length;cy/=lu.length;
  const near=Math.hypot(hu.x-cx,hu.y-cy)<7?shoreNear(hu.x,hu.y,5):null,sp=near||shoreNear(cx,cy,20);if(!sp){toast('No shore near those troops for the ship to pull in.','bad');return}hu.moor={x:sp.x,y:sp.y};hu.moorT=S.t;lu.slice(0,room).forEach(u=>{u.task={k:'board',id:hu.id};u.path=null});if(lu.length>room)toast('Only '+room+' fit; the rest stay.','bad');if(Math.hypot(hu.x-sp.x,hu.y-sp.y)>2){hu.task={k:'move',x:sp.x,y:sp.y};hu.path=null}fx.push({k:'ring',x:sp.x,y:sp.y,t:0,life:.6,c:'#9fd0ff'});sfx('ackS');return}}
 {const tr=mine.filter(u=>isTransport(u)&&(u.cargo||[]).length);const wi=Math.floor(w.y)*W+Math.floor(w.x);if(tr.length&&!hu&&ter[wi]!==1){for(const s of tr){s.task={k:'land',x:w.x,y:w.y};s.path=null}fx.push({k:'ring',x:w.x,y:w.y,t:0,life:.5,c:'#9fd0ff'});sfx('ackS');const rest=mine.filter(u=>!tr.includes(u));if(!rest.length)return;mine=rest}}{const rl=!hu&&!hb&&relicAt(w);const mk=mine.find(u=>u.type==='monk');if(rl&&mk){mk.task={k:'relic',rid:rl.id};mk.path=null;fx.push({k:'ring',x:rl.x,y:rl.y,t:0,life:.5,c:'#ffe58a'});sfx('ackV');return}}sfx(mine.some(isMil)?'ackS':'ackV');let tx=Math.floor(w.x),ty=Math.floor(w.y),i=ty*W+tx;let mark='#7fe06a';const ships=mine.filter(u=>u.nav),landU=mine.filter(u=>!u.nav);
 const attack=e=>{if(peaceO(0)){toast('Ceasefire! No fighting until it ends.','bad');return false}for(const u of mine){if(u.type==='spy'&&e.k==='b'){u.task={k:'spy',id:e.id};u.path=null;continue}if(u.type==='stower'){if(isWallB(e)){u.task={k:'dock',id:e.id};u.path=null}continue}if(!canFight(u))continue;u.task={k:'atk',id:e.id};u.path=null}voice('atk',mine.find(canFight)||mine[0]);return true};
 if(hu&&isEnemy(0,hu.o)){if(attack(hu))mark='#ff5a4a'}
 else if(hb&&isEnemy(0,hb.o)){if(attack(hb))mark='#ff5a4a'}
 else if(ha&&(ha.type==='wolf'||ha.type==='bandit'||ha.type==='pirate')){for(const u of mine.filter(canFight)){u.task={k:'atk',id:ha.id};u.path=null}}
 else if(ha){const hunters=mine.filter(u=>canGather(u,'hunt'));for(const u of hunters){u.task={k:'hunt',id:ha.id};u.path=null}const rest=mine.filter(u=>!canGather(u,'hunt'));if(rest.length)moveGroup(rest,w)}
 else if(hb&&hb.o===0){const ws=landU.filter(canBuild),traders=landU.filter(u=>u.type==='trader');if(ws.length&&(hb.built<1||B[hb.type].drop||hb.type==='field'||hb.type==='corral'))voice('work',ws[0]);
  if(traders.length&&hb.type==='market'){setTrade(traders,hb);return}
  if(ws.length&&(hb.built<1||hb.hp<bMaxHp(hb))){for(const v of ws){if(v.task&&v.task.k==='build'&&ents.has(v.task.id)&&v.task.id!==hb.id){const q=v.task.q||(v.task.q=[]);if(!q.includes(hb.id))q.push(hb.id);continue}v.task={k:'build',id:hb.id,q:roadRest(hb)};v.path=null}}
  else if(ws.length&&hb.type==='field'){for(const v of ws){const f=hb.slots.length<5?hb:freeField(0,v.x,v.y,20);if(f){f.slots.push(v.id);v.task={k:'field',id:f.id}}else v.task=null;v.path=null}}
  else if(ws.length&&hb.type==='corral'&&hb.built>=1){let n=0;for(const v of ws){hb.slots=hb.slots.filter(id=>{const e=ents.get(id);return e&&e.task&&e.task.k==='field'&&e.task.id===hb.id});if(hb.slots.length>=3)break;if(!hb.slots.includes(v.id))hb.slots.push(v.id);v.task={k:'field',id:hb.id};v.path=null;n++}if(n<ws.length)toast(n?`The corral takes 3 herders; ${ws.length-n} stayed put.`:'This corral already has 3 herders.','bad')}
  else if(mode==='smart'&&hb.built>=1){sel=[hb.id];panelDirty=true;return}
  else if(ws.length&&B[hb.type].drop&&ws.some(v=>v.carry>0)){for(const v of ws){if(v.carry>0){v.task={k:'gather',rt:v.ct,tx:0,ty:0,ph:'ret',drop:hb.id,end:1};v.path=null}}}
  else if(B[hb.type].gar&&hb.built>=1&&(landU.every(isMil)||(hb.type==='tc'&&P[0].bell))&&landU.length){for(const u of landU){u.task={k:'gar',id:hb.id};u.path=null}mark='#7fc0ff'}
  else if(mode==='smart'){sel=[hb.id];panelDirty=true;return}
  else moveGroup(mine,w)}
 else if((resT[i]||treeUnder(tx,ty,w)>=0)&&explored[resT[i]?i:treeUnder(tx,ty,w)]){if(!resT[i]){const j=treeUnder(tx,ty,w);i=j;tx=j%W;ty=(j/W)|0}const rt=resT[i];const k=rt===5?'fish':rt===4?'berry':RTN[rt];const g=mine.filter(u=>canGather(u,k));for(const v of g){v.task={k:'gather',rt:rt===5?'fish':RTN[rt],tx,ty};v.path=null}const rest=mine.filter(u=>!canGather(u,k));if(rest.length)moveGroup(rest,w)}
 else moveGroup(mine,w);
 fx.push({k:'ring',x:w.x,y:w.y,t:0,life:.5,c:mark})}
function setTrade(trs,mk){const others=blds.filter(b=>b.o===0&&b.type==='market'&&b!==mk&&b.built>=1);if(!others.length){toast('Build a second market far away to start trading','bad');return}
 for(const t of trs){if(t.type!=='trader')continue;let far=others[0];for(const o of others)if(Math.hypot(o.x-mk.x,o.y-mk.y)>Math.hypot(far.x-mk.x,far.y-mk.y))far=o;t.task={k:'trade',a:mk.id,b:far.id,leg:0};t.path=null}
 toast('Trade route set. Farther markets earn more gold.','good')}
function spotsNear(w,n,nav,st){st=st||1;const cx=Math.floor(w.x),cy=Math.floor(w.y);const spots=[];for(let r=0;r<(st>1?9:14)&&spots.length<n;r++)for(let y=cy-r*st;y<=cy+r*st;y+=st)for(let x=cx-r*st;x<=cx+r*st;x+=st){if(Math.max(Math.abs(x-cx),Math.abs(y-cy))!==r*st)continue;if(passXY(x,y,0,nav))spots.push({x:x+.5,y:y+.5})}return spots}
const FORMS={loose:'Loose',line:'Line',box:'Box',wedge:'Wedge'},FORM_K=['loose','line','box','wedge'];
function formSlots(form,n){const sl=[];if(form==='line'){const wd=Math.max(3,Math.ceil(Math.sqrt(n*3)));for(let i=0;i<n;i++){const r=Math.floor(i/wd),c=i%wd,inRow=Math.min(wd,n-r*wd);sl.push([c-(inRow-1)/2,r])}}
 else if(form==='box'){const wd=Math.ceil(Math.sqrt(n));for(let i=0;i<n;i++){const r=Math.floor(i/wd),c=i%wd,inRow=Math.min(wd,n-r*wd);sl.push([c-(inRow-1)/2,r])}}
 else{let r=0,i=0;while(i<n){const inRow=Math.min(r+1,n-i);for(let c=0;c<inRow;c++){sl.push([c-(inRow-1)/2,r]);i++}r++}}return sl}
function formationTask(grp,w,k,face){if(form130(grp,w,k,face))return;const form=S.form;let cx=0,cy=0;for(const u of grp){cx+=u.x;cy+=u.y}cx/=grp.length;cy/=grp.length;let dx=w.x-cx,dy=w.y-cy;const L=Math.hypot(dx,dy)||1;dx/=L;dy/=L;if(face||L<.6){const f=fmDir(grp,w,face);dx=f[0];dy=f[1]}const rx=-dy,ry=dx,sp=.95;
 const cat=u=>{const d=ud(u);return d.tag==='sie'?3:uRng(u)>0||d.heal?2:d.tag==='cav'&&form==='wedge'?0:1};const sorted=grp.slice().sort((a,b)=>cat(a)-cat(b));const slots=formSlots(form,grp.length);
 const order=slots.map((s,i)=>i).sort((a,b)=>slots[a][1]-slots[b][1]||slots[a][0]-slots[b][0]);let gs=99;for(const u of grp)gs=Math.min(gs,uSpd(u));
 let i=0;while(i<sorted.length){const row=slots[order[i]][1];const ids=[];while(i<sorted.length&&slots[order[i]][1]===row){ids.push(i);i++}
  const us=ids.map(j=>sorted[j]).sort((a,b)=>(a.x*rx+a.y*ry)-(b.x*rx+b.y*ry));ids.forEach((j,n)=>{const s=slots[order[j]];let tx=w.x+rx*s[0]*sp-dx*s[1]*sp,ty=w.y+ry*s[0]*sp-dy*s[1]*sp;
   if(!passXY(Math.floor(tx),Math.floor(ty),0,0)){const alt=spotsNear({x:tx,y:ty},1,0)[0];if(alt){tx=alt.x;ty=alt.y}}const u=us[n];u.task={k,x:tx,y:ty,gs:L>4?gs:0};u.path=null;u.home={x:tx,y:ty}})}fmMark(grp,form,dx,dy);markBanner(grp,w)}
function groupTask(us,w,k){if(S.form&&S.form!=='loose'&&FORM130[S.form]&&!formOk(S.form,P[0].phase)){S.form='loose';lastSig='';panelDirty=true}/* v130: a formation left behind by a new age */if(us.length&&us[0].o===0)voice(k==='move'?'move':'atk',us[0]);for(const u of us)fmClear(u);for(const nav of [0,1]){let grp=us.filter(u=>u.nav===nav);if(nav&&grp.length>1)grp=form130nav(grp,w,k);if(!grp.length)continue;if(!nav&&grp.length>1&&S.form&&S.form!=='loose'&&(k==='move'||k==='amove'||k==='patrol')&&grp.some(isMil)){formationTask(grp,w,k);continue}if(grp.length===1){grp[0].task={k,x:w.x,y:w.y};grp[0].path=null;grp[0].home={x:w.x,y:w.y};continue}
 /* each unit gets its own spot (ships every second tile); the far side of the block is handed out first to whoever is nearest, so nobody has to push through
    units that have already parked; the group keeps the pace of its slowest non-siege member so it arrives together */
 const big=nav||grp.some(u=>u.r>.55);let spots=spotsNear(w,grp.length,nav,big?2:1);if(spots.length<grp.length&&big)spots=spotsNear(w,grp.length,nav,1);let gx=0,gy=0;for(const u of grp){gx+=u.x;gy+=u.y}gx/=grp.length;gy/=grp.length;let dx=w.x-gx,dy=w.y-gy;const L=Math.hypot(dx,dy)||1;dx/=L;dy/=L;
 let gs=99,ga=99;for(const u of grp){const v=uSpd(u);ga=Math.min(ga,v);if(ud(u).tag!=='sie')gs=Math.min(gs,v)}if(gs===99)gs=ga;spots.sort((a,b)=>(b.x*dx+b.y*dy)-(a.x*dx+a.y*dy));const rem=grp.slice();
 for(const sp of spots){if(!rem.length)break;let bi=0,bd=1e9;rem.forEach((u,k2)=>{const d=Math.hypot(u.x-sp.x,u.y-sp.y);if(d<bd){bd=d;bi=k2}});const u=rem.splice(bi,1)[0];u.task={k,x:sp.x,y:sp.y,gs:L>5?gs:0,grp:1};u.path=null;u.home={x:sp.x,y:sp.y}}
 for(const u of rem){u.task={k,x:w.x,y:w.y,grp:1};u.path=null}}}
const moveGroup=(us,w)=>groupTask(us,w,'move');
const amoveGroup=(us,w)=>{if(peaceO(0))toast('Ceasefire: they will not fight until it ends.');groupTask(us.filter(canFight),w,'amove');groupTask(us.filter(u=>!canFight(u)),w,'move')};
function visibleUnits(){const x0=cam.x,y0=cam.y,x1=cam.x+VW/cam.z,y1=cam.y+VH/cam.z;return units.filter(u=>{if(u.gar)return false;const p=PJ(u.x,u.y,0);return p[0]>=x0&&p[0]<=x1&&p[1]>=y0&&p[1]<=y1})}
function boxSelect(sx,sy,ex,ey,shift){const a=toWorld(Math.min(sx,ex),Math.min(sy,ey)),b=toWorld(Math.max(sx,ex),Math.max(sy,ey));
 let us=units.filter(u=>{if(u.o!==0||u.gar)return false;const p=PJ(u.x,u.y,0);return p[0]>=a.px-6&&p[0]<=b.px+6&&p[1]-14>=a.py-10&&p[1]-14<=b.py+10});
 if(us.some(isMil)&&us.some(u=>!isMil(u))&&!shift)us=us.filter(isMil);
 if(!us.length){if(!shift)sel=[];panelDirty=true;return}sel=(shift?sel.concat(us.map(u=>u.id)):us.map(u=>u.id)).slice(0,80);panelDirty=true}
function nextIdle(){const idle=units.filter(u=>u.o===0&&ud(u).tag==='vil'&&!u.task&&!u.gar);if(!idle.length){toast('No idle villagers');return}S.idleIx=((S.idleIx||0)+1)%idle.length;const u=idle[S.idleIx];sel=[u.id];centerOn(u.x,u.y);panelDirty=true}
function goHome(){const b=blds.find(b=>b.o===0&&b.type==='tc')||blds.find(b=>b.o===0);if(b)centerOn(b.x+b.w/2,b.y+b.h/2)}
mini.addEventListener('contextmenu',e=>e.preventDefault());
mini.addEventListener('pointerdown',e=>{if(!S)return;const r=mini.getBoundingClientRect();if(e.button===2&&!S.spectate&&!cmdMode){e.preventDefault();const mine=sel.map(id=>ents.get(id)).filter(q=>q&&q.k==='u'&&q.o===0);if(mine.length){const mx=(e.clientX-r.left)/r.width*288,my=(e.clientY-r.top)/r.height*144,w=fromMini(mx,my);command(mine,w,null,null,null,'cmd');pings.push({x:w.x,y:w.y,t:S.t})}return}if((cmdMode==='amove'||cmdMode==='patrol')&&!S.spectate){const mine=sel.map(id=>ents.get(id)).filter(q=>q&&q.k==='u'&&q.o===0);if(mine.length){const mx=(e.clientX-r.left)/r.width*288,my=(e.clientY-r.top)/r.height*144,w=fromMini(mx,my);if(cmdMode==='amove')amoveGroup(mine,w);else{if(peaceO(0))toast('Ceasefire: they will patrol, but not fight until it ends.');const fs=mine.filter(canFight);groupTask(fs,w,'patrol');for(const q of fs){const t=q.task;if(t&&t.k==='patrol'){t.ax=q.x;t.ay=q.y;t.bx=t.x;t.by=t.y;t.leg=1}}}pings.push({x:w.x,y:w.y,t:S.t});cmdMode=null;lastSig='';panelDirty=true;e.preventDefault();return}}const go=ev=>{const mx=(ev.clientX-r.left)/r.width*288,my=(ev.clientY-r.top)/r.height*144;const w=fromMini(mx,my);centerOn(w.x,w.y)};go(e);mini.setPointerCapture(e.pointerId);mini.onpointermove=ev=>{if(ev.buttons||ev.pointerType!=='mouse')go(ev)};mini.onpointerup=()=>{mini.onpointermove=null}});
$('#bIdle').onclick=nextIdle;$('#bHome').onclick=goHome;
$('#bArmy').onclick=()=>{const a=units.filter(u=>u.o===0&&isMil(u)&&!u.gar);if(!a.length){toast('You have no army yet');return}const same=a.length===sel.length&&a.every(u=>sel.includes(u.id));sel=a.map(u=>u.id).slice(0,80);if(same){let x=0,y=0;for(const u of a){x+=u.x;y+=u.y}centerOn(x/a.length,y/a.length)}panelDirty=true};
$('#bBox').onclick=()=>{boxMode=!boxMode;$('#bBox').classList.toggle('on',boxMode);toast(boxMode?'Box select on: drag to select. Pinch or the minimap to move.':'Box select off')};

/* ---------- panel ---------- */
const panel=$('#panel'),info=$('#info'),acts=$('#acts');let panelDirty=true,lastSig='',cbKey='',tab='eco',delArm=0,batch5=false;
const SHORT={'Lumber Camp':'Lumber','Archery Range':'Archery','Siege Workshop':'Siege','Town Center':'Town Ctr','Stone Tower':'Tower','Sentry Tower':'Sentry','Stone Wall':'Wall','Battering Ram':'Ram','Crossbowman':'Crossbow','Scout Rider':'Scout','Double-Bit Axe':'Axe','Horse Collar':'Collar','Heavy Plow':'Plow','Gold Mining':'Gold Mine','Stone Mining':'Stone Mine','Shaft Mining':'Shaft Mine','Iron Casting':'Iron Cast','Bodkin Arrow':'Bodkin','Scale Armor':'Scale','Chain Mail':'Chain','Wheelbarrow':'Barrow','Town Phase':'Town','City Phase':'City','Treadmill Crane':'Crane','Wicker Baskets':'Baskets','Fishing Nets':'Nets','Horse Barding':'Barding','Herbal Medicine':'Herbal','Conscription':'Conscript','Architecture':'Architect','Fishing Boat':'Fish Boat','War Galley':'Galley','Trade Cart':'Trader','Camel Rider':'Camel','Horse Archer':'Horse Arch','Landsknecht':'Landsk.','Woad Raider':'Woad','Longbowman':'Longbow','Cataphract':'Cataphr.','Richard the Lionheart':'Richard','Joan of Arc':'Joan','Frederick Barbarossa':'Barbarossa','Minamoto Yoshitsune':'Yoshitsune','Harald Hardrada':'Harald','William Wallace':'Wallace','Storehouse':'Storehouse','Farmstead':'Farmstead','Monastery':'Monastery'};
function selection(){const es=sel.map(id=>ents.get(id)).filter(e=>e&&!(e.k==='u'&&e.gar));sel=es.map(e=>e.id);if(!es.length)return{k:'none',es};if(es[0].k==='b')return{k:es[0].o===0?'bld':'enemy',es};if(es[0].o!==0)return{k:'enemy',es};return{k:'units',es}}
const nmSpan=n=>{n=SHORT[n]||n;return`<span class="nm${n.length>10?' lg':''}">${n}</span>`};
function btn(a,icon,name,cost,ok,cls='',sub){name=SHORT[name]||name;return`<button class="ab ${ok?'':'no'} ${cls}" data-a="${a}"><img src="${ICON[icon]||''}" alt="">${nmSpan(name)}${cost?`<span class="cs">${costStr(cost)}</span>`:sub?`<span class="cs">${sub}</span>`:''}</button>`}
function taskText(u){const t=u.task;if(!t)return isMil(u)?'Ready':'Idle';const m={move:'Moving',amove:'Attack-moving',patrol:'Patrolling',atk:'Attacking',build:'Building',gar:'Heading inside',heal:'Healing',trade:'Trading'};if(m[t.k])return m[t.k];
 const cap=P[0].m.carry;if(t.k==='field')return t.ph==='ret'?'Carrying food home':`Farming (${Math.floor(u.carry)}/${cap})`;if(t.k==='hunt')return t.ph==='ret'?'Carrying meat home':`Hunting (${Math.floor(u.carry)})`;
 if(t.k==='gather'){const v={wood:'Chopping wood',gold:'Mining gold',stone:'Mining stone',food:'Picking berries',fish:'Fishing'}[t.rt];return t.ph==='ret'?`Carrying ${t.rt} home`:`${v} (${Math.floor(u.carry)})`}return''}
// a villager is named for the work they are doing (Lumberjack, Farmer, ...); idle or walking they are a plain villager again
const JOBN={wood:'Lumberjack',gold:'Gold Miner',stone:'Stone Miner',iron:'Iron Miner',food:'Forager',fish:'Fisher'};
function unitTitle(u){const d=ud(u);if(u.nm)return '\u201c'+u.nm+'\u201d \u00b7 '+d.n;if(d.tag!=='vil'||!u.task)return d.n;const t=u.task;
 if(t.k==='gather')return JOBN[t.rt]||d.n;if(t.k==='hunt')return 'Hunter';if(t.k==='build'||t.k==='repair')return 'Builder';
 if(t.k==='field'){const b=ents.get(t.id);return b&&b.type==='corral'?'Shepherd':'Farmer'}return d.n}
const RANKN=['','Veteran','Elite','Champion'];const STN={agg:'Aggressive',def:'Defensive',hold:'Hold ground',pas:'Passive'};
function renderPanel(){if(!S)return;const s=selection(),p=P[0];
 if(placing){resPick=-1;resChipHide();panel.hidden=false;const d=B[placing.type];const wallStage=d.road?'Drag along the ground to lay the road. Lift your finger and your villagers pave it.':d.gate?'Tap where the gate goes. Put it across a wall and it turns to match and takes the place of three pieces.':d.wall?'Drag along the ground from where the wall starts to where it ends. Lift your finger to build it.':d.water?'Tap the water next to the shore, then press the check.':d.any?'Tap the map, then press the check.':'Tap inside your territory (dashed line), then press the check.';
  info.innerHTML=`<div class="por"><img src="${portB(placing.type,0)}" alt=""></div><div class="tx"><h4>${d.n}</h4><div class="st">${costStr(d.cost)}${wallDrag(d)||d.drag?' per tile':''}</div><div class="st">${wallStage}</div></div>`;
  const sig='place'+(placing.ax!=null)+(placing.tx!=null)+placeMore;if(sig!==lastSig){lastSig=sig;acts.innerHTML=btn('pok','ok','Place',null,placing.tx!=null,'ok')+btn('pmore','ok','Keep placing',null,true,placeMore?'ok':'',placeMore?'on':'off')+btn('pno','no',placing.again?'Done':'Cancel',null,true,'x')}return}
 if(s.k==='none'){if(resCard())return;panel.hidden=true;lastSig='';return}panel.hidden=false;resPick=-1;resChipHide();
 if(s.es[0].k==='u'){const es=s.es;
  if(es.length===1){const u=es[0],d=ud(u),mx=uMaxHp(u);const f=u.hp/mx;
   info.innerHTML=`<div class="por"><img src="${portU(u.type,u.o)}" alt=""></div><div class="tx"><h4>${unitTitle(u)}${u.o!==0?' ('+P[u.o].civN+')':''}</h4><div class="hp ${f<.35?'lo':''}"><i style="width:${f*100}%"></i></div><div class="st"><b>${Math.ceil(u.hp)}/${mx}</b> HP${d.atk?` · Atk <b>${Math.round(uAtk(u))}</b>`:''} · Arm <b>${uArm(u,'m')}/${uArm(u,'p')}</b>${uRng(u)?` · Rng <b>${uRng(u)}</b>`:''}${u.vn?` · <b>${vetName(u)}</b>`:''}${u.kills?` · ${u.kills} kill${u.kills===1?'':'s'}`:''}</div>${u.o===0?`<div class="st">${taskText(u)}${isMil(u)&&canFight(u)?' · '+STN[u.stance]:''}${d.hero?' · '+d.d:''}</div>`:''}</div>`}
  else{const g={};for(const u of es)g[u.type]=(g[u.type]||0)+1;info.innerHTML=`<div class="tx"><h4>${es.length} units selected</h4><div class="grp">${Object.keys(g).map(t=>`<button data-a="only:${t}"><img src="${ICON['u_'+t]}" alt=""><b>${g[t]}</b></button>`).join('')}</div></div>`}
  if(s.k==='enemy'){if(lastSig!=='en'){lastSig='en';acts.innerHTML=''}return}
  const nB=es.filter(canBuild).length,nF=es.filter(u=>isMil(u)&&!canBuild(u)&&canFight(u)).length,nV=es.filter(u=>ud(u).tag==='vil').length,ck=sel.join(','),cOpen=(cbKey===ck||(cbKey='',false)),workers=nV>0?nB>=nF:(nB>0&&cOpen),mil=es.some(u=>isMil(u)&&canFight(u)),trd=es.some(u=>u.type==='trader');const da=delArm>performance.now();
  let html='',sig='u'+(S.form||'')+workers+mil+cOpen+tab+p.phase+(da?'d':'')+(cmdMode||'')+(formOpen?'F':'')+(S.formN||'')+(S.formA||'')+(S.v130&&S.v130.hold?'h':'')+es.map(u=>u.stance).join('');
  const ordFirst=mil&&!es.some(u=>ud(u).tag==='vil'),ordBtns=()=>btn('amove','amove','Attack-move',null,true,cmdMode==='amove'?'ok':'')+btn('patrol','patrol','Patrol',null,true,cmdMode==='patrol'?'ok':'');
  if(ordFirst)html+=ordBtns();
  if(!nV&&nB>0)html+=btn('cbuild','b_house',cOpen?'Hide building':'Build…',null,true,cOpen?'ok':'');
  if(workers){html+=`<div class="tabs"><button data-a="tab:eco" class="${tab==='eco'?'on':''}">Economy</button><button data-a="tab:mil" class="${tab==='mil'?'on':''}">Military</button><button data-a="tab:def" class="${tab==='def'?'on':''}">Defense</button></div>`;
   for(const t of BUILD_TABS[tab]){const d=B[t];if(d.out&&p.phase>=d.out)continue;if(d.ph>p.phase+1)continue;if(d.ph>p.phase){html+=`<button class="ab no" data-a="lock:${t}"><img src="${ICON['b_'+t]}" alt="">${nmSpan(d.n)}<span class="cs">${PHASE[d.ph]}</span></button>`;continue}if(d.tq&&p.techs.indexOf(d.tq)<0){html+=`<button class="ab no" data-a="lock:${t}"><img src="${ICON['b_'+t]}" alt="">${nmSpan(d.n)}<span class="cs">${TECH[d.tq].n}</span></button>`;continue}const ok=afford(p,d.cost);sig+=ok?1:0;html+=btn('build:'+t,'b_'+t,d.n,d.cost,ok)}}
  html+=abilButtons(es);{const [vh,vs]=v120UnitBtns(es);html+=vh;sig+=vs}if(es.some(u=>u.k==='u'&&u.o===0&&u.flee>S.t))html+=btn('rally','st_agg','Rally',null,true,'ok');
  if(mil){const st=es.find(u=>isMil(u)).stance;if(!ordFirst)html+=ordBtns();for(const k of ['agg','def','hold','pas'])html+=btn('stance:'+k,'st_'+k,STN[k],null,true,st===k?'ok':'');html+=btn('form','form_'+(S.form||'loose'),'Form: '+FORMS[S.form||'loose'],null,true,formOpen?'ok':'');}
  {const trs=es.filter(u=>u.k==='u'&&isTransport(u));const n=trs.reduce((a,s)=>a+(s.cargo||[]).length,0);if(trs.length){html+=btn('unloadship','unload','Unload ('+n+')',null,n>0);sig+='T'+n}}
  if(es.some(u=>!u.nav))html+=btn('gar','gar','Garrison',null,true,cmdMode==='gar'?'ok':'');
  if(trd)html+=btn('trade','trade','Trade route',null,true,cmdMode==='trade'?'ok':'');
  html+=btn('stop','stop','Stop',null,true)+btn(da?'del2':'del','del',da?'Sure?':'Delete',null,true);
  if(cmdMode)html+=`<div class="hint">${cmdMode==='patrol'?'Tap a spot. Your soldiers walk back and forth between here and there, fighting any enemy they spot.':cmdMode==='amove'?'Tap a spot. Your soldiers fight anything they meet on the way.':cmdMode==='guard'?'Tap one of your own units. The soldiers ring it and go where it goes.':cmdMode==='face'?'Tap a spot. The formation turns where it stands to face it.':hint130(cmdMode)?hint130(cmdMode):cmdMode==='gar'?'Tap a tower, castle, town center, barracks or monastery to go inside. Units inside heal and add arrows.':'Tap one of your markets.'}</div>`;
  if(formOpen&&mil&&!cmdMode)html=formBtns(es);else if(formOpen&&!mil)formOpen=false;
  if(sig!==lastSig||sel.join(',')!==actsKey){lastSig=sig;actsSet(html)}return}
 const b=s.es[0],d=B[b.type],mx=bMaxHp(b),f=b.hp/mx;let st='';
 if(b.built<1)st=`Building <b>${Math.floor(b.built*100)}%</b>`;else if(d.pop)st=`Houses <b>${d.pop}</b>`;
 if(d.gar)st+=` · Inside <b>${b.gar.length}/${d.gar}</b>`;if(b.type==='field')st+=` · Farmers <b>${b.slots.length}/5</b>`;
 if(b.cp<cpMax(b)-1)st+=` · Capture <b>${Math.round(b.cp/cpMax(b)*100)}%</b>`;if(b.type==='wonder'&&b.built>=1&&S.wonderWin)st+=` · Victory in <b>${Math.max(0,Math.ceil((600-(S.t-b.wonderT))/60))} min</b>`;
 let q='';if(b.o===0&&b.queue.length)q=`<div class="q">${b.queue.map((it,k)=>{const tm=qTime(it)/(it.u?p.m.train:1);return`<button data-a="cancel:${k}" aria-label="Cancel"><img src="${ICON[it.u?'u_'+it.u:'t_'+it.t]}" alt="">${(it.n||1)>1?`<b class="qn">${it.n}</b>`:''}${k===0?`<i style="width:${Math.min(100,it.p/tm*100)}%"></i>`:''}</button>`}).join('')}</div>`;
 info.innerHTML=`<div class="por"><img src="${portB(b.type,b.o)}" alt=""></div><div class="tx"><h4>${upgN(b)}${b.o!==0?' ('+P[b.o].civN+')':''}</h4><div class="hp ${f<.35?'lo':''}"><i style="width:${f*100}%"></i></div><div class="st"><b>${Math.ceil(b.hp)}/${mx}</b> HP${st?' · '+st:''}</div>${q}</div>`;
 if(b.o!==0){if(lastSig!=='en'){lastSig='en';acts.innerHTML=''}return}
 const da=delArm>performance.now();let html='',sig='b'+b.id+p.phase+b.built+(b.queue.length>=5)+p.techs.length+(p.bell?1:0)+(da?'d':'')+blds.reduce((a,x)=>a+x.queue.length,0)+batch5+b.gar.length+(p.hero?1:0)+phaseCount(p,0)+phaseCount(p,1);
 if(b.built>=1){const tl=trainList(b);for(const t of tl){const ud2=U[t];if(ud2.ph>p.phase){html+=`<button class="ab no" data-a="lockU:${t}"><img src="${ICON['u_'+t]}" alt="">${nmSpan(ud2.n)}<span class="cs">${PHASE[ud2.ph]}</span></button>`;continue}
   const n=batch5&&!isHero(t)&&!ud2.boss?5:1;const c0=costOf(p,ud2.cost,'u',t),c={};for(const r in c0)c[r]=c0[r]*n;const ok=afford(p,c)&&b.queue.length<5&&unitOk(p,t,b);sig+=ok?1:0;html+=btn('train:'+t,'u_'+t,ud2.n,c,ok)}
  if(tl.length&&tl.some(t=>!isHero(t)))html+=btn('batch',batch5?'batch':'batch1',batch5?'Batch ×5':'Batch ×1',null,true,batch5?'ok':'');
  for(const t of d.tech||[]){if(!techOk(p,t))continue;const tc=TECH[t];const c=costOf(p,tc.cost,'t');let ok=afford(p,c)&&b.queue.length<5;let sub=null;if(tc.up){const n=phaseCount(p,tc.ph);ok=ok&&n>=tc.need;sig+=n;if(n<tc.need){html+=btn('tech:'+t,'t_'+t,tc.n,null,false,'',`${n}/${tc.need} bldgs`);continue}}sig+=ok?1:0;html+=btn('tech:'+t,'t_'+t,tc.n,c,ok)}
  if(b.type==='tc')html+=p.bell?btn('clear','clear','All clear',null,true):btn('bell','bell',p.phase>=7?'Sound siren':p.phase>=6?'Sound alarm':'Ring bell',null,true);
  if(d.gar&&b.gar.length)html+=btn('unload','unload','Unload all',null,true);
  if(d.station&&b.o===0){const [sh,ss]=stationPanel(b);html+=sh;sig+=ss}
  if(b.type==='silo'&&b.o===0){const [sh,ss]=siloPanel(b);html+=sh;sig+=ss}{const [vh,vs]=v120Panel(b);html+=vh;sig+=vs}
  if(d.dbr&&b.o===0&&b.built>=1){const m=b.dbm|0;html+=btn('dbm:0','b_drawbridge','Automatic',null,true,m===0?'ok':'',m===0?'On':'Lifts for enemies')+btn('dbm:1','b_drawbridge','Raise bridge',null,true,m===1?'ok':'',m===1?'Raised':'Nobody crosses')+btn('dbm:2','b_drawbridge','Lower bridge',null,true,m===2?'ok':'',m===2?'Lowered':'Anybody crosses');sig+='D'+m}
  if(d.gate){html+=btn('lock','lock',b.locked?'Unlock gate':'Lock gate',null,true,b.locked?'ok':'');sig+=b.locked?'L':''}
  if(UPG[b.type]&&b.o===0&&b.built>=1&&!b.lvl&&(p.phase<6||b.upgT)){const U2=UPG[b.type];html+=btn('bupg','b_'+b.type,b.upgT?'Upgrading…':U2.n,b.upgT?null:U2.cost,!b.upgT&&p.phase>=U2.ph&&afford(p,U2.cost),'',p.phase<U2.ph?PHASE[U2.ph]:null);sig+=b.upgT?'U':'u'}
  if((b.type==='tc'||b.type==='castle')&&b.o===0&&b.built>=1&&!S.hot&&!S.mission&&!S.tut&&p.phase<6){const ok=tournOk()&&afford(p,{food:150,gold:100});html+=btn('tourn','u_knight','Tournament',tournOk()?{food:150,gold:100}:null,ok,'',p.phase<1?PHASE[1]:tournOk()?null:'Later');sig+=ok?'T':'t'}
  if(b.type==='temple'&&b.o===0&&b.built>=1){const [mh,ms]=mirButtons(b,p);html+=mh;sig+='m'+ms}
  if(b.type==='tc'){html+=btn('autorep','repair','Auto-repair: '+(p.autoRep?'On':'Off'),null,true,p.autoRep?'ok':'');sig+=p.autoRep?'R':''}
  if(d.market){for(const r of ['food','wood','stone']){const pr=p.barter[r];html+=btn('buy:'+r,r,'Buy 100',null,p.res.gold>=Math.round(pr*(1+.2*p.m.barter)),'',Math.round(pr*(1+.2*p.m.barter))+' gold')+btn('sell:'+r,r,'Sell 100',null,p.res[r]>=100,'',Math.round(pr*(1-.25*p.m.barter))+' gold')}sig+=JSON.stringify(p.barter)+Math.floor(p.res.gold/50)}}
 html+=btn(da?'del2':'del','del',da?'Sure?':'Delete',null,true);
 if(d.train&&b.built>=1)html+=`<div class="hint">Tap the map to set a rally point. Tap a tree, mine or field to send new workers straight there.</div>`;
 if(sig!==lastSig){lastSig=sig;actsSet(html)}}
let actsKey='';function actsSet(html){acts.innerHTML=html;const k=sel.join(',');if(k!==actsKey){actsKey=k;acts.scrollTop=0;acts.scrollLeft=0;const pn=$('#panel');if(pn){pn.scrollTop=0;pn.scrollLeft=0}}}
function act(a){if(S&&S.spectate){toast('Spectating: the computer plays every kingdom.');return}const p=P[0];const [k,v]=a.split(':');const s=selection();
 if(k==='tab'){tab=v;lastSig='';return}
 if(k==='cbuild'){cbKey=cbKey===sel.join(',')?'':sel.join(',');lastSig='';panelDirty=true;return}
 if(k==='lock'&&v&&B[v]){if(B[v].tq&&P[0].phase>=B[v].ph){toast(B[v].n+' needs the '+TECH[B[v].tq].n+' research (Market)');return}toast(B[v].n+' unlocks in the '+PHASE[B[v].ph]+' Phase');return}if(k==='lockU'){toast(U[v].n+' unlocks in the '+PHASE[U[v].ph]+' Phase');return}
 if(k==='only'){sel=s.es.filter(u=>u.type===v).map(u=>u.id);panelDirty=true;return}
 if(k==='build'){const d=B[v];if(!afford(p,d.cost)){if(lineDrag(d)){toast('Need '+need(p,d.cost),'bad');return}toast('You cannot pay for it yet (need '+need(p,d.cost)+'). Place it anyway as a plan and your villagers build it when you can.')}const c=toWorld(VW/2,VH*.45);placing={type:v,tx:null,ty:null,ax:null,ay:null};setGhost(c);lastSig='';cmdMode=null;return}
 if(k==='pok'){confirmPlace();lastSig='';return}if(k==='pmore'){placeMore=!placeMore;lastSig='';panelDirty=true;return}if(k==='pno'){placing=null;lastSig='';panelDirty=true;return}
 if(k==='stop'){for(const u of s.es)if(u.k==='u'){u.task=null;u.path=null;u.rt9=null;fmClear(u);/* v130: and its place in a formation, so a bounding advance does not start again *//* v129: and a looping route */if(u.x21)u.x21.run=null;/* v127: Stop calls off a bombing, supply or leaflet run */if(u.air){u.back=null;u.orb=null/* Stop also ends a drone's orbit */}u.home={x:u.x,y:u.y}}cmdMode=null;return}
 if(k==='stance'){for(const u of s.es)if(u.k==='u'&&isMil(u)){u.stance=v;u.home={x:u.x,y:u.y};if(v==='pas'&&u.task&&u.task.k==='atk')u.task=null}lastSig='';return}
 if(k==='unloadship'){for(const id of sel){const s=ents.get(id);if(isTransport(s)&&(s.cargo||[]).length)unloadShip(s)}lastSig='';return}
 if(k==='abil'){abilAct(v);return}if(k==='v120'){v120Act(v,s);return}if(k==='rally'){rallyAct();return}if(k==='tourn'){tournAct();return}if(k==='mir'){const bb=s.es.find(e=>e.k==='b');if(bb)miracle(0,v,bb);return}if(k==='bupg'){const bb=s.es.find(e=>e.k==='b');if(bb)bupgAct(bb);return}if(k==='inside'){const bb=s.es.find(e=>e.k==='b');if(bb)showInside(bb);return}if(k==='form'){formOpen=!formOpen;lastSig='';panelDirty=true;return}if(k==='fm'||k==='fmn'||k==='fma'||k==='fmhold'||k==='fmface'||k==='fmback'||k==='fmguard'){formAct(k,v,s);return}
 if(k==='amove'||k==='patrol'||k==='gar'||k==='trade'){cmdMode=cmdMode===k?null:k;lastSig='';return}
 if(k==='del'){delArm=performance.now()+2500;lastSig='';return}
 if(k==='del2'){delArm=0;for(const e of s.es){if(e.o!==0)continue;if(e.k==='b'&&e.built<1)refund(p,B[e.type].cost,1-e.built);kill(e,0,true)}lastSig='';return}
 if(k==='batch'){batch5=!batch5;lastSig='';return}
 const b=s.es[0];if(!b||b.k!=='b')return;
 if(k==='train'){const ud2=U[v];if(b.queue.length>=5){toast('Queue is full');return}if(!unitOk(p,v,b)){toast(isHero(v)?'You can only have one hero at a time':ud2.boss&&p.phase>=ud2.ph?'You can only have one great war machine at a time.':v==='train'?'One goods train for each station you own.':'Not available yet');return}const n=batch5&&!isHero(v)&&!ud2.boss?5:1;const c0=costOf(p,ud2.cost,'u',v),c={};for(const r in c0)c[r]=c0[r]*n;if(!afford(p,c)){toast('Need '+need(p,c),'bad');return}pay(p,c);b.queue.push({u:v,p:0,n,cost:c});lastSig='';return}
 if(k==='tech'){const tc=TECH[v];if(!techOk(p,v))return;if(tc.up&&!phaseReady(p,v)){toast(`You need ${tc.need} ${tc.ph?'Town-phase or later ':''}buildings first${tc.ph?'':' (houses and farmsteads count)'}`,'bad');return}const c=costOf(p,tc.cost,'t');if(!afford(p,c)){toast('Need '+need(p,c),'bad');return}pay(p,c);b.queue.push({t:v,p:0,cost:c});lastSig='';return}
 if(k==='cancel'){const it=b.queue[+v];if(!it)return;const c=it.cost||(it.u?costOf(p,U[it.u].cost,'u',it.u):costOf(p,TECH[it.t].cost,'t'));refund(p,c,it.done?1-it.done/(it.n||1):1);b.queue.splice(+v,1);lastSig='';return}
 if(k==='bell'){ringBell(0,true);lastSig='';return}if(k==='clear'){ringBell(0,false);lastSig='';return}
 if(k==='unload'){unload(b);lastSig='';return}if(k==='msl'){mslAct(b);lastSig='';panelDirty=true;return}if(k==='rsend'){trainSend(b,+v);lastSig='';return}
 if(k==='dbm'){dbrSet(b,+v);lastSig='';toast(b.dbm===1?'Drawbridge raised. Nobody can cross, not even your own units.':b.dbm===2?'Drawbridge lowered and held down. Anybody can cross, the enemy too.':'Drawbridge on automatic: down for you, up when an enemy comes near.');return}
 if(k==='lock'){b.locked=!b.locked;lastSig='';toast(b.locked?'Gate locked. Nobody can pass, not even your units.':'Gate unlocked');return}
 if(k==='autorep'){p.autoRep=!p.autoRep;lastSig='';toast(p.autoRep?'Auto-repair on: nearby villagers fix damaged buildings once the fighting stops there. Repairs cost a little of the building\'s price.':'Auto-repair off');return}
 if(k==='buy'||k==='sell'){if(!barter(p,v,k==='buy'))toast(k==='buy'?'Not enough gold':'Need 100 '+v,'bad');lastSig='';return}}
panel.addEventListener('click',e=>{const t=e.target.closest('[data-a]');if(!t)return;act(t.dataset.a);renderPanel()});
function updTop(){const p=P[0];{const mo=p.phase>=7,eo=$('#r-oil'),ei=$('#r-iron');if(eo&&eo.hidden===mo){eo.hidden=!mo;if(ei)ei.hidden=mo}if(eo)eo.classList.toggle('low',!!p.dry)}for(const r of R4.concat(STRAT)){const el=$('#r-'+r+' b');if(!el)continue;const v=Math.floor(p.res[r]||0);if(el.textContent!==String(v))el.textContent=v}
 $('#r-pop b').textContent=p.popCap>0?p.pop+'/'+p.popCap:''+p.pop;$('#r-pop').classList.toggle('warn',p.popCap>0&&p.pop>=p.popCap);
 let ag=PHASE[p.phase]+' Phase';for(const b of blds)if(b.o===0&&b.queue.length&&b.queue[0].t&&TECH[b.queue[0].t].up){ag=`${PHASE[p.phase+1]} ${Math.floor(b.queue[0].p/TECH[b.queue[0].t].tm*100)}%`}
 $('#age b').textContent=ag;const t=Math.floor(S.t);const pc=peace()?(S.sbx&&(S.sbx.me||S.sbx.ai)?(S.sbx.me&&S.sbx.ai?' · Open war':S.sbx.me?' · You may attack':' · Computer may attack'):S.peace-S.t>3e5?' · Peace: forever':' · Peace '+Math.floor((S.peace-S.t)/60)+':'+String(Math.floor((S.peace-S.t)%60)).padStart(2,'0')):'';$('#age small').textContent=(seasonsOn()?SEAS[seasonIx()]+(nightF()>.3?' night':'')+(wxWet()?(S.wx.k==='storm'?' storm':' rain'):'')+' · ':'')+Math.floor(t/60)+':'+String(t%60).padStart(2,'0')+pc;
 const idle=units.filter(u=>u.o===0&&ud(u).tag==='vil'&&!u.task&&!u.gar).length;const bi=$('#bIdle .badge');bi.textContent=idle||'';
 const army=units.filter(u=>u.o===0&&isMil(u)).length;const ba=$('#bArmy .badge');ba.textContent=army||'';ba.style.background=army?'#3f6ea8':''}

/* the tile of a tree whose leaves cover tile x,y on screen (a tree is drawn up-screen from its trunk), or -1 */
function treeUnder(x,y,w){if(x<0||y<0||x>=W||y>=H)return -1;let px,py;if(w&&w.px!=null){px=w.px;py=w.py}else{const q=PJ(w?w.x:x+.5,w?w.y:y+.5,0);px=q[0];py=q[1]}let best=-1,bk=-1;for(let dy=0;dy<=3;dy++)for(let dx=0;dx<=3;dx++){if(!dx&&!dy)continue;const xx=x+dx,yy=y+dy;if(xx>=W||yy>=H)continue;const j=yy*W+xx;if(resT[j]!==1||!explored[j])continue;const q=PJ(xx+.5,yy+.5,0),h=(xx*73856093^yy*19349663)>>>0,s=(.88+((h>>4)%5)*.06)*1.45,L=q[0]-24*s+((h>>8)%9)-4,T=q[1]-51*s+((h>>11)%5)-2;/* the same box the renderer draws the tree in, trimmed a little at the sides */if(px>L+5*s&&px<L+39*s&&py>T+2*s&&py<T+56*s&&xx+yy>bk){bk=xx+yy;best=j}}return best}
