/* ---------- v120: how the computer players use the new things ----------
   ai120() runs every 2 s from v120Tick. Per player: train the special units (one of each, more on harder settings),
   put up the new buildings, use the abilities, call in strikes, run helicopter raids, and look after the helpers
   (repair ship, minesweeper, bulldozer, jammer, drone). The bigger sea invasions are in p6c_ferry.js (fleetGo).
   Canals are the one thing the computer does not dig. */
const AI120_ONLY={flamer:1,motorbike:1,theli:1,drone:1,dozer:1,jammer:1,amtank:1,minesweeper:1,repairship:1};
function ai120(){if(!S||S.editor)return;for(const p of P){if(!p.ai||p.alive===false||trHold(p.i))continue;ai120p(p)}}
function ai120p(p){const ai=p.ai,o=p.i,v=ai.v120||(ai.v120={n:o*3,cd:{}});v.n++;
 const tc=blds.find(b=>b.o===o&&(b.type==='tc'||b.type==='castle')&&b.built>=1);if(!tc)return;
 const hx=bcx(tc),hy=bcy(tc),my=units.filter(u=>u.o===o&&!u.dead&&!u.gar),war=!peaceO(o);
 const cnt=t=>{let n=0;for(const u of units)if(u.o===o&&u.type===t)n++;for(const b of blds)if(b.o===o&&b.queue)for(const q of b.queue)if(q.u===t)n++;return n};
 const nb=t=>{let n=0;for(const b of blds)if(b.o===o&&b.type===t)n++;return n};
 const train=(ut,max)=>{const d=U[ut];if(!d||d.ph>p.phase||ai.saving||p.popCap-p.pop<2||cnt(ut)>=max)return false;const b=blds.find(b=>b.o===o&&b.built>=1&&b.queue&&b.queue.length<2&&trainList(b).indexOf(ut)>=0);if(!b||!unitOk(p,ut,b))return false;const c=costOf(p,d.cost,'u',ut);if(!afford(p,c)||!aiSpare(p,c,1.3))return false;pay(p,c);b.queue.push({u:ut,p:0});return true};
 const d=ai.diff,sea=!!ai.overseas;
 /* ---- units ---- */
 if(v.n%5===1){const foeMines=blds.some(b=>B[b.type].smine&&isEnemy(o,b.o));
  (sea&&d>=1&&p.phase>=8&&train('carrier',1))||(sea&&train('amtank',2+d))||((sea||foeMines)&&train('minesweeper',1))||(sea&&d>=1&&train('repairship',1))||train('flamer',2+2*d)||(d>=1&&train('dozer',1))||(d>=1&&train('theli',1))||train('drone',1)||(d>=1&&train('jammer',1))||train('motorbike',1+(d>=2?1:0))}
 /* ---- buildings ---- */
 if(v.n%8===3&&!ai.saving){const hi=bIsle(tc);let done=false;
  const cp=(v.cp&&v.cpT>S.t)?v.cp:(v.cpT=S.t+120,v.cp=coastPoint(hi,hx,hy));const coast=cp&&Math.hypot(cp.x-hx,cp.y-hy)<30;
  if(!done&&coast&&p.phase>=1&&!nb('lighthouse')&&aiSpare(p,B.lighthouse.cost,2))done=!!aiBuild(p,'lighthouse',cp.x,cp.y,0,5);
  if(!done&&p.phase>=8&&!nb('cmdpost'))done=!!aiBuild(p,'cmdpost',hx,hy,5,13);
  if(!done&&p.phase>=8&&d>=1&&!nb('cipher')&&aiSpare(p,B.cipher.cost,1.5))done=!!aiBuild(p,'cipher',hx,hy,5,13);
  if(!done&&p.phase>=7&&coast&&nb('oilrig')<(d>=2?2:1)&&afford(p,B.oilrig.cost)&&aiSpare(p,B.oilrig.cost,1.2)){const s=ai120Sea(o,'oilrig',cp.x,cp.y,3,12);if(s){pay(p,B.oilrig.cost);mkBld('oilrig',o,s[0],s[1],false);done=true}}
  if(!done&&p.phase>=7&&d>=1&&war){const dk=blds.find(b=>b.o===o&&b.type==='dock'&&b.built>=1);if(dk&&nb('seamine')<2+2*d&&afford(p,B.seamine.cost)&&aiSpare(p,B.seamine.cost,3)){const s=ai120Sea(o,'seamine',bcx(dk),bcy(dk),5,10);if(s){pay(p,B.seamine.cost);mkBld('seamine',o,s[0],s[1],false);done=true}}}
  if(!done&&p.phase>=6&&!nb('dam')&&aiSpare(p,B.dam.cost,1.5)){let f=null,bd=15;for(let y=Math.max(1,hy-14|0);y<Math.min(H-1,hy+14);y++)for(let x=Math.max(1,hx-14|0);x<Math.min(W-1,hx+14);x++){if(ter[y*W+x]!==2||occ[y*W+x])continue;const q=Math.hypot(x-hx,y-hy);if(q<bd&&canPlace('dam',x,y,o,false)){bd=q;f=[x,y]}}if(f)done=!!aiBuild(p,'dam',f[0],f[1],0,0)}
  if(!done&&p.phase>=7&&d>=1&&!sea&&aiSpare(p,B.tunnel.cost,2)){const n=nb('tunnel');if(n===0)done=!!aiBuild(p,'tunnel',hx,hy,4,9);else if(n===1){const T=aiNearestEnemyBld(p,tc,true)||aiNearestEnemyBld(p,tc,false);if(T){const dx=hx-bcx(T),dy=hy-bcy(T),L=Math.hypot(dx,dy);if(L>42)done=!!aiBuild(p,'tunnel',bcx(T)+dx/L*17,bcy(T)+dy/L*17,0,5)}}}}
 /* ---- abilities: depth charges, bombardment, smoke, flares ---- */
 if(war){let casts=0;const night=typeof nightF==='function'&&nightF()>.5;
  for(const u of my){if(casts>=2)break;const ab=abils120(u);if(!ab.length)continue;const inWave=ai.waves.has(u.id);
   if(ab.indexOf('depth')>=0&&cd120(u,'depth')<=0&&units.some(e=>e.type==='submarine'&&isEnemy(o,e.o)&&!e.dead&&Math.hypot(e.x-u.x,e.y-u.y)<4.2)){if(cast120(u,'depth'))casts++;continue}
   if(ab.indexOf('bombard')>=0&&!u.bomb&&cd120(u,'bombard')<=0&&(GUNSHIP[u.type]||inWave)){const r=uRng(u)+(u.nav?3:1);let best=null,bs=0;for(const b of blds){if(!isEnemy(o,b.o)||b.dead||B[b.type].flat&&!B[b.type].arr)continue;const q=Math.hypot(bcx(b)-u.x,bcy(b)-u.y);if(q>r)continue;const D=B[b.type],sc=(D.arr||D.atk||b.type==='bunker'?3:D.wall?.4:1)+Math.random()*.5;if(sc>bs){bs=sc;best=b}}
    if(best&&(u.nav||bs>=3)){if(cast120(u,'bombard',bcx(best),bcy(best))){casts++;ai.bombs=(ai.bombs||0)+1}continue}}
   if(!inWave||d<1&&Math.random()<.5)continue;
   if(ab.indexOf('smoke')>=0&&cd120(u,'smoke')<=0){let tw=null,td=10;for(const b of blds){if(!isEnemy(o,b.o)||b.built<1||!(B[b.type].arr||B[b.type].atk||b.type==='bunker'))continue;const q=Math.hypot(bcx(b)-u.x,bcy(b)-u.y);if(q<td){td=q;tw=b}}
    if(tw){let n=0,sx=0,sy=0;for(const f of my)if(f!==u&&ai.waves.has(f.id)&&Math.hypot(f.x-u.x,f.y-u.y)<8&&Math.hypot(f.x-bcx(tw),f.y-bcy(tw))<9){n++;sx+=f.x;sy+=f.y}if(n>=3&&cast120(u,'smoke',sx/n,sy/n)){casts++;ai.smokes=(ai.smokes||0)+1;continue}}}
   if(night&&ab.indexOf('flare')>=0&&cd120(u,'flare')<=0){const e=units.find(e=>isEnemy(o,e.o)&&!e.gar&&!e.air&&Math.hypot(e.x-u.x,e.y-u.y)<10);if(e&&cast120(u,'flare',e.x,e.y)){casts++;ai.flares=(ai.flares||0)+1}}}}
 /* ---- command post: barrage or air strike on a knot of enemies we can see ---- */
 if(war&&d>=1&&v.n%3===0&&p.phase>=8){const cpb=blds.find(b=>b.o===o&&b.type==='cmdpost'&&b.built>=1);if(cpb&&(callOk(cpb,'art')||callOk(cpb,'air'))&&aiSpare(p,CALL.air.cost,2)){
   const foes=units.filter(e=>isEnemy(o,e.o)&&!e.gar&&!e.air&&!e.dead&&isMil(e)&&!e.nav);let best=null,bs=0;
   for(let k=0;k<10&&foes.length;k++){const e=foes[Math.floor(Math.random()*foes.length)];let seen=false;for(const u of my)if(Math.abs(u.x-e.x)<9&&Math.abs(u.y-e.y)<9){seen=true;break}if(!seen)for(const b of blds)if(b.o===o&&Math.abs(bcx(b)-e.x)<9&&Math.abs(bcy(b)-e.y)<9){seen=true;break}if(!seen)continue;
    let sc=0,own=0;for(const f of foes)if(Math.hypot(f.x-e.x,f.y-e.y)<2.6)sc++;for(const u of my)if(Math.hypot(u.x-e.x,u.y-e.y)<2.8)own++;if(own>=2)continue;if(sc>bs){bs=sc;best=e}}
   if(best&&bs>=(d>=2?3:4)){const k=d>=2&&bs>=5&&callOk(cpb,'air')?'air':callOk(cpb,'art')?'art':null;if(k&&callIn(cpb,k,best.x,best.y))ai.calls=(ai.calls||0)+1}}}
 /* ---- the dam: flood the fords when an army is at the gates ---- */
 if(war&&v.n%4===2){const dm=blds.find(b=>b.o===o&&B[b.type].dam&&b.built>=1);if(dm&&(V().cd[dm.id+'dam']||0)<=S.t){let n=0;for(const e of units)if(isEnemy(o,e.o)&&isMil(e)&&!e.air&&!e.nav&&!e.gar&&Math.hypot(e.x-hx,e.y-hy)<16)n++;if(n>=6){V().cd[dm.id+'dam']=S.t+180;flood120(o,bcx(dm),bcy(dm));ai.floods=(ai.floods||0)+1}}}
 /* ---- helpers ---- */
 let lead=null,ld=1e9,wn=0,wx=0,wy=0;for(const id of ai.waves){const u=ents.get(id);if(!u||u.gar||!u.task||u.task.k!=='atk')continue;const t=ents.get(u.task.id);if(!t)continue;wn++;wx+=u.x;wy+=u.y;const q=Math.hypot((t.k==='b'?bcx(t):t.x)-u.x,(t.k==='b'?bcy(t):t.y)-u.y);if(q<ld&&!ud(u).doze&&!ud(u).jam){ld=q;lead=u}}
 const tunA=blds.filter(b=>b.o===o&&B[b.type].tun&&b.built>=1).sort((a,b)=>a.id-b.id)[0],tunB=tunA&&tunnelMate(tunA);
 for(const u of my){const D=ud(u);
  if(D.fixer){if(u.task)continue;let best=null,bd=1e9;for(const s of my){if(!s.nav||s.air||s===u||s.hp>=uMaxHp(s)*.9)continue;const q=Math.hypot(s.x-u.x,s.y-u.y);if(q<bd){bd=q;best=s}}if(best&&bd>5){const q=seaSpots({x:best.x,y:best.y},1)[0];if(q){u.task={k:'move',x:q.x,y:q.y};u.path=null}}continue}
  if(D.sweep){if(u.task&&u.task.k!=='move')continue;let best=null,bd=40;for(const b of blds){if(!B[b.type].smine||!isEnemy(o,b.o)||b.built<1)continue;const known=b.rev&&b.rev[o]>S.t||my.some(s=>s.nav&&Math.hypot(s.x-b.x,s.y-b.y)<9)||ai.ferTgt&&ai.ferTgt.pt&&Math.hypot(ai.ferTgt.pt.x-b.x,ai.ferTgt.pt.y-b.y)<14;if(!known)continue;const q=Math.hypot(b.x-u.x,b.y-u.y);if(q<bd){bd=q;best=b}}
   if(best&&bd>2.6&&(!u.task||Math.hypot(u.task.x-best.x,u.task.y-best.y)>4)){const q=spotsNear({x:best.x+.5,y:best.y+2.2},1,1)[0];if(q){u.task={k:'move',x:q.x,y:q.y};u.path=null}}continue}
  if(D.doze||D.jam){if(lead){const off=D.jam?5:1.5;if(Math.hypot(u.x-lead.x,u.y-lead.y)>off+4&&(!u.task||Math.hypot(u.task.x-lead.x,u.task.y-lead.y)>6)&&landAt(u.x,u.y)===landAt(lead.x,lead.y)){u.task={k:'move',x:lead.x,y:lead.y};u.path=null}}else if(!u.task&&Math.hypot(u.x-hx,u.y-hy)>12&&landAt(u.x,u.y)===landAt(hx,tc.y+tc.h+.5)){u.task={k:'move',x:hx,y:tc.y+tc.h+2};u.path=null}continue}
  if(u.type==='drone'){if(!u.orb&&!u.task&&war){const T=aiNearestEnemyBld(p,tc,false);if(T){u.task={k:'move',x:bcx(T),y:bcy(T)};u.path=null}}continue}
  if(D.lift&&!D.medic){ai120Heli(p,u,my,v,tc,war);continue}
  /* wave soldiers near the home tunnel take the short cut */
  if(tunB&&!u.tun&&!(u.tunT>S.t)&&ai.waves.has(u.id)&&u.task&&u.task.k==='atk'&&canLift(u)&&Math.hypot(u.x-bcx(tunA),u.y-bcy(tunA))<9){const t=ents.get(u.task.id);if(t){const tx=t.k==='b'?bcx(t):t.x,ty=t.k==='b'?bcy(t):t.y;if(Math.hypot(u.x-tx,u.y-ty)-Math.hypot(bcx(tunB)-tx,bcy(tunB)-ty)>15){u.tunT=S.t+90;u.tun={id:tunA.id,after:u.task};u.task={k:'move',x:bcx(tunA),y:bcy(tunA),tun:tunA.id};u.path=null;ai.tunUsed=(ai.tunUsed||0)+1}}}}}
/* a free spot on the water for a rig or a mine, r0..r1 tiles from a point */
function ai120Sea(o,type,cx,cy,r0,r1){for(let k=0;k<40;k++){const a=Math.random()*6.283,r=r0+Math.random()*(r1-r0),x=Math.round(cx+Math.cos(a)*r),y=Math.round(cy+Math.sin(a)*r);if(x<3||y<3||x>=W-4||y>=H-4)continue;if(canPlace(type,x,y,o,false))return [x,y]}return null}
/* helicopter raid: lift six soldiers from home, set them down beside an enemy town, fly back */
function ai120Heli(p,h,my,v,tc,war){const ai=p.ai,o=p.i,st=h.h120||(h.h120={st:'idle',t0:S.t}),cargo=(h.cargo||[]).filter(id=>ents.has(id)).length;
 if(st.st==='idle'){if(!war||ai.diff<1||(h.air&&(!h.gnd||(ud(h).rwy&&!(h.fl&&h.fl.b))))||S.t<(v.liftT||0)||h.hp<uMaxHp(h)*.6)return;/* v129: every carrier works this way: helicopters, the C-17 (which drops by parachute), gliders, personnel carriers and hovercraft */const D9=ud(h),c0=my.filter(u=>(canLift(u)||(D9.liftV&&isVeh(u)&&!ud(u).lift))&&isMil(u)&&canFight(u)&&!u.lift&&!u.tun&&(!u.task||u.task.k==='move'&&!u.task.lift)&&!ai.waves.has(u.id)&&Math.hypot(u.x-h.x,u.y-h.y)<46&&landAt(u.x,u.y)===landAt(h.x,h.y)).sort((a,b)=>Math.hypot(a.x-h.x,a.y-h.y)-Math.hypot(b.x-h.x,b.y-h.y));const c=[];let nv9=0;for(const u of c0){if(c.length>=(D9.rwy&&!D9.glide?22:D9.lift))break;if(isVeh(u)){if(D9.liftX||nv9>=2)continue;nv9++}c.push(u)}if(c.length<4){v.liftT=S.t+30;return}
  for(const u of c){if(liftRoom(h,u)<=0)continue;u.lift=h.id;u.task={k:'move',x:h.x,y:h.y,lift:h.id};u.path=null}st.st='load';st.t0=S.t;return}
 if(st.st==='load'){const coming=my.some(u=>u.lift===h.id);if(cargo>=4&&(!coming||S.t-st.t0>75)||cargo&&S.t-st.t0>95){const foes=blds.filter(b=>isEnemy(o,b.o)&&b.built>=1&&(b.type==='tc'||b.type==='castle')),pool=foes.length?foes:blds.filter(b=>isEnemy(o,b.o)&&!B[b.type].flat&&!B[b.type].wall);if(!pool.length||!war){cast120(h,'setdown');st.st='idle';v.liftT=S.t+60;return}
   const T=pool.sort((a,b)=>Math.hypot(a.x-h.x,a.y-h.y)-Math.hypot(b.x-h.x,b.y-h.y))[0],z=dropZone(o,T);if(!z){cast120(h,'setdown');st.st='idle';v.liftT=S.t+60;return}for(const u of my)if(u.lift===h.id){u.lift=0;if(u.task&&u.task.lift){u.task=null;u.path=null}}
   h.dz={id:T.id,x:z.x,y:z.y};h.task={k:'move',x:z.x,y:z.y};h.path=null;st.st='go';st.t0=S.t}
  else if(!cargo&&(!coming&&S.t-st.t0>20||S.t-st.t0>100)){for(const u of my)if(u.lift===h.id){u.lift=0;if(u.task&&u.task.lift){u.task=null;u.path=null}}st.st='idle';v.liftT=S.t+45}return}
 if(st.st==='go'){const T=h.dz&&ents.get(h.dz.id);if(!T||T.dead||S.t-st.t0>150){h.dz=null;st.st='back';st.t0=S.t;const b=airBase(h);if(b){h.task={k:'move',x:b.x,y:b.y};h.path=null}return}
  if(ud(h).glide)return;/* it lands and empties itself (v129Tick) */{const dd9=Math.hypot(h.dz.x-h.x,h.dz.y-h.y);if(!h.air&&dd9<14&&(dd9<4.5||(!h.task&&S.t-st.t0>8))){/* a carrier on the ground that has got as near as it can */h.dz.x=h.x;h.dz.y=h.y}}if(Math.hypot(h.dz.x-h.x,h.dz.y-h.y)<1.8){const ids=(h.cargo||[]).slice();if(cargo&&!cast120(h,ud(h).rwy?'airdrop':'setdown')){const z=dropZone(o,T);if(z){h.dz.x=z.x;h.dz.y=z.y;h.task={k:'move',x:z.x,y:z.y};h.path=null}return}
   for(const id of ids){const u=ents.get(id);if(u&&!u.gar){ai.waves.add(id);u.task={k:'atk',id:T.id,wave:1};u.path=null}}ai.lifts=(ai.lifts||0)+1;if(T.o===0&&!S.spectate)toast(h.air?(ud(h).rwy?'Enemy paratroopers are dropping by our town!':'Enemy helicopters are landing soldiers by our town!'):'Enemy carriers are unloading soldiers by our town!','bad',{x:h.x,y:h.y});
   h.dz=null;st.st='back';st.t0=S.t;const b=airBase(h);if(b){h.task={k:'move',x:b.x,y:b.y};h.path=null}}
  else if(!h.task||Math.hypot(h.task.x-h.dz.x,h.task.y-h.dz.y)>.5){h.task={k:'move',x:h.dz.x,y:h.dz.y};h.path=null}return}
 if(st.st==='back'){if(cargo&&(h.gnd||!h.air))cast120(h,'setdown');if(!h.air&&!h.task&&Math.hypot(bcx(tc)-h.x,bcy(tc)-h.y)>14&&S.t-st.t0<110){const q=spotsNear({x:bcx(tc),y:bcy(tc)+4},1,0)[0];if(q){h.task={k:'move',x:q.x,y:q.y};h.path=null}}if(h.gnd||(!h.air&&!h.task)||S.t-st.t0>120){st.st='idle';v.liftT=S.t+80}else if(!h.task&&!h.fl){const b=airBase(h);if(b&&b.d>3){h.task={k:'move',x:b.x,y:b.y};h.path=null}}}}
