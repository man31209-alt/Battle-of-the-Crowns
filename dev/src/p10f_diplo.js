
/* ---------- shifting diplomacy ---------- */
const truceOn=(a,b)=>S&&S.truceT&&S.truceT[a*4+b]>S.t;
function setTruce(a,b,secs){if(!S.truceT)S.truceT=new Array(16).fill(0);S.truceT[a*4+b]=S.truceT[b*4+a]=S.t+secs;for(const u of units)if(u.task&&u.task.k==='atk'){const e=ents.get(u.task.id);if(e&&!isEnemy(u.o,e.o))u.task=null}}
const armyOf=o=>units.reduce((n,u)=>n+(u.o===o&&isMil(u)&&canFight(u)?1:0),0);
function rivalsOf0(){return P.filter(p=>p.i&&p.alive!==false&&p.ai&&isEnemy(0,p.i))}
function joinTeam(i){if(P[0].team==null)P.forEach((p,k)=>{if(p.team==null)p.team=10+k});P[i].team=P[0].team;S.allies=(S.allies||0)+1;$('#allyBtn').hidden=false;
 for(const u of units)if(u.task&&u.task.k==='atk'){const e=ents.get(u.task.id);if(e&&!isEnemy(u.o,e.o))u.task=null}if(P[i].ai)P[i].ai.waves=new Set();terrDirty=true;if(typeof computeFog==='function')computeFog()}
let dipQ=null;
function dipAsk(p,msg,yes,no,yesTxt,noTxt){dipQ={yes,no};$('#dipTxt').innerHTML=(PROF.name?`<small>To ${PROF.name.replace(/</g,'')}</small><br>`:'')+(p.who?`<b>${p.who}</b><br>${msg}`:`${leaderImg(p,64)}<i class="sw" style="background:${PCOL[p.i]}"></i><b>${leaderName(p)}</b> <small>of the ${p.civN}</small><br>${msg}`);$('#dipYes').textContent=yesTxt;$('#dipNo').textContent=noTxt;$('#dipScr').hidden=false;dipAt=performance.now();/* v135: the envoy waits in a banner while the game goes on; unanswered for 75 seconds, he takes it as a no */dipWait=75;sfx('horn')}
let dipWait=0;function envoyTick(dt){if($('#dipScr').hidden||!dipQ)return;if(typeof paused!=='undefined'&&paused)return;dipWait-=dt;const el=$('#dipLeft');if(el)el.textContent='· '+Math.max(0,Math.ceil(dipWait))+' s';if(dipWait<=0){$('#dipScr').hidden=true;const q=dipQ;dipQ=null;if(typeof toast==='function')toast('The envoy leaves without an answer.');if(q&&q.no)q.no()}}
let dipAt=0;/* v135: a click already on its way when the envoy appears does not answer him */
$('#dipYes').onclick=()=>{if(performance.now()-dipAt<450)return;$('#dipScr').hidden=true;const q=dipQ;dipQ=null;if(q&&q.yes)q.yes()};
$('#dipNo').onclick=()=>{if(performance.now()-dipAt<450)return;$('#dipScr').hidden=true;const q=dipQ;dipQ=null;if(q&&q.no)q.no()};
function dipTick(){if(!S||S.mission||S.tut||S.spectate||peace()||!P[0]||P[0].alive===false)return;if(!$('#dipScr').hidden||!$('#mercScr').hidden)return;
 const rv=rivalsOf0();if(!rv.length)return;const me=P[0],ma=armyOf(0);
 for(const p of rv){const ai=p.ai;if(ai.dipT==null){ai.dipT=S.t+300+Math.random()*240;continue}if(S.t<ai.dipT)continue;ai.dipT=S.t+420+Math.random()*300;
  const ta=armyOf(p.i),others=rv.filter(q=>q!==p);const strongest=others.slice().sort((a,b)=>armyOf(b.i)-armyOf(a.i))[0];
  if(others.length&&strongest&&armyOf(strongest.i)>ta*1.3&&armyOf(strongest.i)>ma*.8&&Math.random()<.6){
   dipAsk(p,`“The power of the ${strongest.civN} grows too great. Stand with us and we will fight them together.”`,()=>{joinTeam(p.i);toast('Alliance formed with the '+p.civN+'!','good');sfx('win');chron(`We swore an alliance with the ${p.civN} against the ${strongest.civN}.`)},()=>{toast('No alliance with the '+p.civN+'.')},'Form an alliance','Refuse');return}
  if(ta>ma*1.3&&me.res.gold>=100){const amt=Math.min(400,Math.max(100,Math.round(me.res.gold*.3/50)*50));
   dipAsk(p,`“Pay us ${amt} gold and we will leave you in peace for a while. Refuse, and our army marches.”`,()=>{if(me.res.gold<amt){toast('Not enough gold!','bad');ai.nextWave=Math.min(ai.nextWave,ai.t+45);return}me.res.gold-=amt;p.res.gold+=amt;setTruce(0,p.i,300);toast(`Paid ${amt} gold. Peace with the ${p.civN} for 5 minutes.`,'good')},()=>{ai.nextWave=Math.min(ai.nextWave,ai.t+60);toast('The '+p.civN+' army is gathering against you!','bad')},`Pay ${amt} gold`,'Refuse');return}
  if(ma>ta*1.3){const gift=Math.min(300,Math.round(p.res.gold*.4/50)*50);
   dipAsk(p,`“We ask for a truce of 5 minutes.${gift>0?` Take ${gift} gold as a sign of good faith.`:''}”`,()=>{const gv=Math.min(gift,Math.max(0,Math.floor(p.res.gold)));if(gv>0){p.res.gold-=gv;me.res.gold+=gv}setTruce(0,p.i,300);toast('Truce with the '+p.civN+' for 5 minutes.','good')},()=>{toast('You refused the truce.')},'Accept truce','Refuse');return}}}
function diploSection(){const rv=rivalsOf0();if(!rv.length)return '';const me=P[0],ma=armyOf(0);
 return '<h3>Rivals</h3>'+rv.map(p=>{const tr=truceOn(0,p.i),left=tr?Math.ceil((S.truceT[p.i]-S.t)/60):0;return `<div class="ach got"><b><i class="sw" style="background:${PCOL[p.i]}"></i>${p.civN}</b>${leaderCard(p)}<span>${tr?`Truce: ${left} min left`:'At war'} · army about ${armyOf(p.i)} (yours ${ma})</span>
  <div class="row"><button class="seg1 on" data-trib="${p.i}">Send 150 gold</button><button class="seg1 ${tr?'':'on'}" data-truce="${p.i}">Ask for a truce</button></div></div>`}).join('')}
function bindDiplo(){$('#allyList').querySelectorAll('[data-trib]').forEach(b=>b.onclick=()=>{const p=P[+b.dataset.trib],me=P[0];if(me.res.gold<150){toast('Not enough gold','bad');return}me.res.gold-=150;p.res.gold+=150;p.ai.tribT=S.t;p.ai.nextWave=Math.max(p.ai.nextWave,p.ai.t+180);toast('The '+p.civN+' envoy accepts your gold. Their attacks are delayed.','good');showAllies()});
 $('#allyList').querySelectorAll('[data-truce]').forEach(b=>b.onclick=()=>{const p=P[+b.dataset.truce];if(truceOn(0,p.i)){toast('You already have a truce.');return}if(S.t<(p.ai.truceAskT||0)){toast('The '+p.civN+' envoy will not talk again so soon.','bad');return}p.ai.truceAskT=S.t+300;
  const ok=armyOf(p.i)<=armyOf(0)*1.2||S.t-(p.ai.tribT||-999)<180;if(ok){setTruce(0,p.i,300);toast('The '+p.civN+' agree to a 5-minute truce.','good')}else toast('The '+p.civN+' envoy laughs at your offer. Send gold first, or grow your army.','bad');showAllies()})}
/* ---------- sea trade ---------- */
function seaTradeTick(){for(const u of units){if(u.type!=='merchant'||u.task||u.gar)continue;const docks=blds.filter(b=>b.type==='dock'&&b.built>=1&&!isEnemy(u.o,b.o));const home=docks.filter(b=>b.o===u.o).sort((a,b)=>Math.hypot(a.x-u.x,a.y-u.y)-Math.hypot(b.x-u.x,b.y-u.y))[0];
 if(!home)continue;let far=null,fd=8;for(const d of docks){if(d===home)continue;const dd=Math.hypot(d.x-home.x,d.y-home.y);if(dd>fd){fd=dd;far=d}}
 if(!far){if(u.o===0)toastOnce('seatrade','Merchant ships need a second dock far away (yours or an ally’s) to trade with.',60);continue}u.task={k:'trade',a:home.id,b:far.id,leg:0,sea:1};u.path=null}}
