
/* ---------- victory modes: king of the hill, regicide, last castle ---------- */
const VMODES={conquest:'Conquest',wonder:'Wonder',hill:'King of the Hill',regicide:'Regicide',castle:'Last Castle'};
const vmode=()=>(S&&S.vmode)||'conquest';
function freeRect(x,y,w,h){if(x<1||y<1||x+w>=W-1||y+h>=H-1)return false;for(let yy=y;yy<y+h;yy++)for(let xx=x;xx<x+w;xx++){const i=yy*W+xx;if(block[i]||occ[i]||ter[i]===1||ter[i]===4)return false}return true}
function clearRect(cx,cy,r){for(let y=Math.max(1,cy-r);y<=Math.min(H-2,cy+r);y++)for(let x=Math.max(1,cx-r);x<=Math.min(W-2,cx+r);x++){const i=y*W+x;if(resT[i]&&resT[i]!==5&&Math.hypot(x-cx,y-cy)<=r)clearRes(i)}}
function setupMode(starts){const m=vmode();
 if(m==='castle'){for(const tc of blds.filter(b=>b.type==='tc')){let done=false;for(let r=5;r<14&&!done;r++)for(let k=0;k<24&&!done;k++){const a=k/24*6.283;const x=Math.round(tc.x+2+Math.cos(a)*r-2),y=Math.round(tc.y+2+Math.sin(a)*r-2);if(freeRect(x-1,y-1,6,6)){mkBld('castle',tc.o,x,y,true);done=true}}
  if(!done){clearRect(tc.x+8,tc.y+2,4);if(freeRect(tc.x+6,tc.y,4,4))mkBld('castle',tc.o,tc.x+6,tc.y,true)}}}
 if(m==='regicide'){for(const tc of blds.filter(b=>b.type==='tc')){const p=freeAround(tc);const k=mkUnit('king',tc.o,p.x,p.y);k.hp=uMaxHp(k);P[tc.o].king=k.id}}
 if(m==='hill'){const C=W/2;let best=null;for(let r=0;r<W/3&&!best;r++)for(let k=0;k<Math.max(1,r*8)&&!best;k++){const a=k/Math.max(1,r*8)*6.283;const x=Math.round(C+Math.cos(a)*r),y=Math.round(C+Math.sin(a)*r);if(x>3&&y>3&&x<W-4&&y<H-4&&ter[y*W+x]!==1&&ter[y*W+x]!==4)best=[x,y]}
  if(best){clearRect(best[0],best[1],4);for(let y=best[1]-3;y<=best[1]+3;y++)for(let x=best[0]-3;x<=best[0]+3;x++)if(ter[y*W+x]===4)ter[y*W+x]=0;S.hill={x:best[0]+.5,y:best[1]+.5,o:-1,t:0}}}
 placeRelics(starts)}
function hillTick(){const h=S.hill;if(!h)return;const cnt=new Array(P.length).fill(0);for(const u of units){if(u.gar||!isMil(u)&&ud(u).tag!=='kng')continue;if(Math.hypot(u.x-h.x,u.y-h.y)<5)cnt[u.o]++}
 const here=cnt.map((c,i)=>c?i:-1).filter(i=>i>=0);const tms=[...new Set(here.map(i=>P[i].team??i))];if(tms.length===1){const o=here.includes(0)?0:here[0];const same=h.o>=0&&(P[h.o].team??h.o)===(P[o].team??o);if(!same){h.o=o;h.t=0;if(myTeam(o))toast(o===0?'You hold the hill! Keep it for 5 minutes.':'Your ally holds the hill!','good');else toast(P[o].civN+' took the hill!','bad',{x:h.x,y:h.y})}else h.t+=1}
 h.contested=tms.length>1;if(h.o>=0&&h.t>=300&&P[h.o].alive)endGame(myTeam(h.o),myTeam(h.o)?'You held the hill for five minutes. The crown is yours.':P[h.o].civN+' held the hill for five minutes.')}
function modeDefeat(p){const m=vmode();if(m==='castle'&&S.t>3)return !blds.some(b=>b.o===p.i&&b.type==='castle');if(m==='regicide'&&p.king)return !ents.has(p.king);return false}
function aiMode(p,army,home){const m=vmode(),ai=p.ai;
 if(m==='hill'&&S.hill&&!peaceO(p.i)&&ai.t%5===0){const h=S.hill;if(h.o!==p.i||h.contested){const idle=army.filter(u=>!ai.waves.has(u.id)&&!(ai.raid||[]).includes(u.id)&&(!u.task||u.task.auto)&&ud(u).tag!=='sie');if(idle.length>=4+ai.diff*2)for(const u of idle){u.task={k:'amove',x:h.x+(Math.random()-.5)*5,y:h.y+(Math.random()-.5)*5};u.path=null}}else{const need=3+ai.diff*2,g=army.filter(u=>u.hillG&&!u.gar);for(const u of g)if(Math.hypot(u.x-h.x,u.y-h.y)>3.5&&(!u.task||u.task.auto||u.task.k==='move'&&Math.hypot(u.task.x-h.x,u.task.y-h.y)>4)){u.task={k:'amove',x:h.x+(Math.random()-.5)*4,y:h.y+(Math.random()-.5)*4};u.path=null}if(g.length<need){const c=army.filter(u=>!u.hillG&&!u.gar&&!ai.waves.has(u.id)&&!(ai.raid||[]).includes(u.id)&&ud(u).tag!=='sie'&&ud(u).tag!=='kng'&&!ud(u).air&&!ud(u).ship).sort((a,b)=>Math.hypot(a.x-h.x,a.y-h.y)-Math.hypot(b.x-h.x,b.y-h.y));for(const u of c.slice(0,need-g.length)){u.hillG=1;u.task={k:'amove',x:h.x+(Math.random()-.5)*4,y:h.y+(Math.random()-.5)*4};u.path=null}}}}
 if(m==='regicide'&&p.king){const k=ents.get(p.king);if(k&&!k.gar){let near=false;for(const e of units)if(isEnemy(p.i,e.o)&&isMil(e)&&Math.hypot(e.x-k.x,e.y-k.y)<9){near=true;break}
   if(near){const tc=blds.find(b=>b.o===p.i&&(b.type==='castle'||b.type==='tc')&&b.built>=1&&b.gar.length<(B[b.type].gar||0));if(tc&&(!k.task||k.task.k!=='gar'))k.task={k:'gar',id:tc.id}}
   else if(!k.task&&Math.hypot(k.x-home.x,k.y-home.y)>6){k.task={k:'move',x:home.x+2,y:home.y+2};k.path=null}}}
 if(ai.t%5===0){const free=(S.relics||[]).filter(r=>!r.t&&!r.c);if(free.length&&blds.some(b=>b.o===p.i&&b.type==='temple'&&b.built>=1))for(const mk of units){if(mk.o!==p.i||mk.type!=='monk'||mk.gar||mk.task&&mk.task.k==='relic')continue;
   const mn=units.filter(u=>u.o===p.i&&u.type==='monk').length;const tp=blds.find(b=>b.o===p.i&&b.type==='temple'&&b.built>=1&&!b.queue.length);if(mn<2&&tp&&afford(p,U.monk.cost)&&unitOk(p,'monk',tp)){pay(p,U.monk.cost);tp.queue.push({u:'monk',p:0})}
   let br=null,bd=70;for(const r of free){if((S.relics||[]).some(q=>q!==r&&q.claim===mk.id))continue;const d=Math.hypot(r.x-mk.x,r.y-mk.y);if(d<bd){bd=d;br=r}}if(br){mk.task={k:'relic',rid:br.id};mk.path=null;br.claim=mk.id;break}}}}
/* relics */
function placeRelics(starts){S.relics=[];const n={s:4,m:6,l:8}[String(S.size||'m')[0]]||6;let id=1;for(let g=0;g<4000&&S.relics.length<n;g++){const x=2+Math.floor(Math.random()*(W-4)),y=2+Math.floor(Math.random()*(H-4));const i=y*W+x;
 if(ter[i]===1||ter[i]===4||block[i]||occ[i])continue;if(starts.some(s=>Math.hypot(s[0]+2-x,s[1]+2-y)<18))continue;if(S.relics.some(r=>Math.hypot(r.x-x,r.y-y)<14))continue;if(S.hill&&Math.hypot(S.hill.x-x,S.hill.y-y)<6)continue;S.relics.push({id:id++,x:x+.5,y:y+.5,c:0,t:0})}}
function relicAt(w){for(const r of S.relics||[]){if(r.c||r.t)continue;if(Math.hypot(r.x-w.x,r.y-w.y)<.9)return r}return null}
function dropRelic(r,x,y){r.c=0;r.t=0;r.claim=0;const sp=spotsNear({x,y},1,0)[0]||{x,y};r.x=sp.x;r.y=sp.y}
function relicTick(){if(!S.relics)return;for(const r of S.relics){if(r.c&&!ents.has(r.c)){const u=r.lastPos||{x:r.x,y:r.y};dropRelic(r,u.x,u.y)}if(r.c){const u=ents.get(r.c);if(u){r.lastPos={x:u.x,y:u.y};r.x=u.x;r.y=u.y}}
 if(r.t){const b=ents.get(r.t);if(!b||b.dead){dropRelic(r,r.x,r.y);continue}{const g=isCath(b)?1:.5;P[b.o].res.gold+=g;P[b.o].st.gath+=g}}}}
function doRelic(u,t,dt){const r=(S.relics||[]).find(q=>q.id===t.rid);if(!r||r.t){u.task=null;return}
 if(!r.c){if(Math.hypot(r.x-u.x,r.y-u.y)<.8){r.c=u.id;r.claim=0;u.path=null;if(u.o===0)toast('Relic picked up. Take it to a monastery.','good')}else{if(!u.path||!u.path.length){if(u.rp>0||pathBusy(u))return;u.rp=.4;goPoint(u,r.x,r.y);if(!u.path.length&&u.partial){u.task=null;return}}step(u,dt);return}}
 if(r.c!==u.id){u.task=null;return}let tb=null,bd=1e9;for(const b of blds){if(b.o!==u.o||b.type!=='temple'||b.built<1)continue;const d=rectDist(u.x,u.y,b.x,b.y,b.w,b.h);if(d<bd){bd=d;tb=b}}
 if(!tb){return}if(bd<=.9){r.c=0;r.t=tb.id;const c=ec(tb);r.x=c.x;r.y=c.y;u.task=null;u.path=null;if(u.o===0){toast('Relic stored in the monastery: +30 gold per minute.','good');sfx('ready')}return}
 if(!u.path||!u.path.length){if(u.rp>0||pathBusy(u))return;u.rp=.5;pathRect(u,tb.x,tb.y,tb.x+tb.w-1,tb.y+tb.h-1,true)}step(u,dt)}
let relicSp=null;
function mkRelicSp(){const c=document.createElement('canvas');c.width=60;c.height=60;const g=c.getContext('2d');g.scale(3,3);g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(10,16,8,2.6,0,0,7);g.fill();
 g.fillStyle='#8a5a20';g.fillRect(4,8,12,8);g.fillStyle='#e8c15a';g.fillRect(4,6,12,3);g.fillRect(4,8,1.5,8);g.fillRect(14.5,8,1.5,8);g.fillStyle='#fff6c8';g.fillRect(9,9,2,5.5);g.fillRect(7.5,10.5,5,1.8);g.strokeStyle='#3a2410';g.lineWidth=.6;g.strokeRect(4,6,12,10);return c}
function RELICS(cull){if(!S.relics)return;if(!relicSp)relicSp=mkRelicSp();const t=performance.now()/1000;for(const r of S.relics){if(r.t)continue;const i=(r.y|0)*W+(r.x|0);if(!r.c&&!explored[i]&&running)continue;let rx=r.x,ry=r.y;if(r.c){const u=ents.get(r.c);if(!u||(u.o!==0&&!vis[i]))continue;rx=u.x;ry=u.y}
  const p=PJ(rx,ry,r.c?34:0);if(!cull(p[0],p[1],40))continue;ctx.globalAlpha=.35+.2*Math.sin(t*3+r.id);ctx.fillStyle='#ffe58a';ctx.beginPath();ctx.ellipse(p[0],p[1]-6,13,8,0,0,7);ctx.fill();ctx.globalAlpha=1;ctx.drawImage(relicSp,p[0]-10,p[1]-17,20,20)}}
function HILL(cull){const h=S.hill;if(!h)return;const c=PJ(h.x,h.y,0);if(!cull(c[0],c[1],120))return;ctx.save();ctx.setLineDash([7,5]);ctx.lineWidth=2.2;ctx.strokeStyle=h.o>=0?PCOL[h.o]:'#e8dcc0';ctx.globalAlpha=.85;ctx.beginPath();ctx.ellipse(c[0],c[1],5*HW*1.41,5*HH*1.41,0,0,7);ctx.stroke();ctx.setLineDash([]);ctx.globalAlpha=1;
 ctx.fillStyle='#8a857a';ctx.strokeStyle='#2a241c';ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(c[0]-9,c[1]);ctx.lineTo(c[0]-5,c[1]-62);ctx.lineTo(c[0],c[1]-70);ctx.lineTo(c[0]+5,c[1]-62);ctx.lineTo(c[0]+9,c[1]);ctx.closePath();ctx.fill();ctx.stroke();
 ctx.fillStyle='#a8a296';ctx.beginPath();ctx.moveTo(c[0]-9,c[1]);ctx.lineTo(c[0]-5,c[1]-62);ctx.lineTo(c[0],c[1]-70);ctx.lineTo(c[0],c[1]+2);ctx.closePath();ctx.fill();
 ctx.fillStyle='#6a5a48';ctx.fillRect(c[0]-14,c[1]-3,28,6);const fp=[c[0],c[1]-70];ctx.strokeStyle='#2a1c10';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(fp[0],fp[1]);ctx.lineTo(fp[0],fp[1]-22);ctx.stroke();
 ctx.fillStyle=h.o>=0?PCOL[h.o]:'#e8dcc0';ctx.beginPath();ctx.moveTo(fp[0],fp[1]-22);ctx.quadraticCurveTo(fp[0]+9,fp[1]-20+Math.sin(performance.now()/200)*2,fp[0]+16,fp[1]-17);ctx.lineTo(fp[0],fp[1]-12);ctx.fill();
 if(h.o>=0){const left=Math.max(0,300-h.t);ctx.fillStyle='rgba(20,14,8,.85)';ctx.fillRect(c[0]-26,c[1]-112,52,16);ctx.fillStyle=PCOL[h.o];ctx.font='800 11px Alegreya Sans,sans-serif';ctx.textAlign='center';ctx.fillText(Math.floor(left/60)+':'+String(Math.floor(left%60)).padStart(2,'0')+(h.contested?' ⚔':''),c[0],c[1]-100)}ctx.restore()}
/* history for the end-of-game graph */
function histTick(){if(!S.hist)S.hist=[];S.hist.push(P.map(p=>{let a=0,v=0;for(const u of units)if(u.o===p.i){if(ud(u).tag==='vil')v++;else if(isMil(u))a++}return[a,v,blds.filter(b=>b.o===p.i&&!B[b.type].wall).length,Math.floor(p.st.gath),p.phase]}))}
let chartK=0;
function drawChart(){const cv=$('#endChart');if(!cv||!S||!S.hist||S.hist.length<2){if(cv)cv.hidden=true;return}cv.hidden=false;const dpr=Math.min(2,devicePixelRatio||1),w=cv.clientWidth||320,h=150;cv.width=w*dpr;cv.height=h*dpr;const g=cv.getContext('2d');g.scale(dpr,dpr);
 const H0=S.hist,n=H0.length;let mx=1;for(const row of H0)for(const v of row)mx=Math.max(mx,v[chartK]);g.fillStyle='#0006';g.fillRect(0,0,w,h);g.strokeStyle='#ffffff18';g.lineWidth=1;for(let k=1;k<4;k++){g.beginPath();g.moveTo(0,h*k/4);g.lineTo(w,h*k/4);g.stroke()}
 for(let o=0;o<P.length;o++){g.strokeStyle=PCOL[o];g.lineWidth=o===0?2.6:1.8;g.beginPath();H0.forEach((row,i)=>{const v=row[o]?row[o][chartK]:0;const x=6+(w-12)*i/(n-1),y=h-8-(h-20)*v/mx;i?g.lineTo(x,y):g.moveTo(x,y)});g.stroke()}
 g.fillStyle='#e8dcc0';g.font='700 11px Alegreya Sans,sans-serif';g.fillText('max '+mx,6,13);g.textAlign='right';g.fillText(Math.floor(S.t/60)+' min',w-6,h-3);chartAges(g,w,h,H0,n);document.querySelectorAll('#chartTabs [data-k]').forEach(b=>b.classList.toggle('on',+b.dataset.k===chartK))}
document.querySelectorAll('#chartTabs [data-k]').forEach(b=>b.onclick=()=>{chartK=+b.dataset.k;drawChart()});
/* achievements */
const ACH=[['win','First Crown','Win a game.'],['hard','Iron Crown','Win on Hard.'],['three','Against All Odds','Win against 3 rivals.'],['untouch','Untouchable','Win without losing a single building.'],['quick','Swift Conquest','Win in under 25 minutes.'],
 ['kingdom','Long Live the Kingdom','Reach the Kingdom phase.'],['renaissance','A New Age','Reach the Renaissance.'],['imperial','Empire Builder','Reach the Imperial phase.'],['industrial','Full Steam Ahead','Reach the Industrial phase.'],['greatwar','Over the Top','Reach the Great War phase.'],['worldwar','Total War','Reach the World War phase.'],['modern','The Present Day','Reach the Modern phase.'],['robotic','The Age of Machines','Reach the Robotic phase.'],['wonder','Wonder of the World','Finish building a Wonder.'],['relic3','Keeper of Relics','Hold 3 relics in your monasteries at once.'],['army100','Grand Army','Have 100 soldiers at once.'],
 ['walls50','Master Mason','Build 50 pieces of wall in one game.'],['hill','King of the Hill','Win a King of the Hill game.'],['regicide','God Save the King','Win a Regicide game.'],['castle','Last Castle Standing','Win a Last Castle game.'],['seasons','Through the Winter','Play through a full year of seasons.'],['tut','Squire','Finish the tutorial.']];
let achD={};try{achD=JSON.parse(localStorage.getItem('boc-ach')||'{}')}catch(e){}
function unlock(k){if(achD[k])return;achD[k]=Date.now();try{localStorage.setItem('boc-ach',JSON.stringify(achD))}catch(e){}const a=ACH.find(x=>x[0]===k);if(a){toast('🏆 Achievement: '+a[1],'good');sfx('ready')}}
function achTick(){if(!S||!running||S.demo||S.spectate)return;const p=P[0];const sa=(S.opts&&S.opts.startAge)|0;if(p.phase>=3&&sa<3)unlock('kingdom');if(p.phase>=4&&sa<4)unlock('renaissance');if(p.phase>=5&&sa<5)unlock('imperial');if(p.phase>=6&&sa<6)unlock('industrial');if(p.phase>=7&&sa<7)unlock('greatwar');if(p.phase>=8&&sa<8)unlock('worldwar');if(p.phase>=9&&sa<9)unlock('modern');if(p.phase>=10&&sa<10)unlock('robotic');if(blds.some(b=>b.o===0&&b.type==='wonder'&&b.built>=1))unlock('wonder');
 if((S.relics||[]).filter(r=>{const b=r.t&&ents.get(r.t);return b&&b.o===0}).length>=3)unlock('relic3');if(units.filter(u=>u.o===0&&isMil(u)).length>=100)unlock('army100');if((p.st.walls||0)>=50)unlock('walls50');if(seasonsOn()&&S.t>=SEAS_LEN*4)unlock('seasons')}
function achEnd(win){if(!win||S.demo||S.tut||S.spectate||S.mission&&S.mission.train)return;unlock('win');if((S.diffLo==null?S.diff:Math.min(S.diff,S.diffLo))>=2)unlock('hard')/* v136: the lowest level used in the game counts */;if((S.rivals||P.length-1)>=3)unlock('three');if(!(P[0].st.blost))unlock('untouch');if(S.t<25*60)unlock('quick');const m=vmode();if(m==='hill'||m==='regicide'||m==='castle')unlock(m)}
function showAch(){const n=ACH.filter(a=>achD[a[0]]).length;$('#achList').innerHTML=`<p class="sub">${n} of ${ACH.length} earned</p>`+ACH.map(a=>`<div class="ach ${achD[a[0]]?'got':''}"><b>${achD[a[0]]?'🏆':'🔒'} ${a[1]}</b><span>${a[2]}</span></div>`).join('');$('#achScr').hidden=false}
$('#achBtn').onclick=showAch;$('#achClose').onclick=()=>{$('#achScr').hidden=true};

/* ---------- allies: help, gifts and requests ---------- */
function aiAlly(p,army,home){const ai=p.ai;if(peaceO(p.i))return;
 const free=()=>army.filter(u=>!ai.waves.has(u.id)&&!(ai.raid||[]).includes(u.id)&&ud(u).tag!=='sie'&&(!u.task||u.task.auto||u.task.k==='move'));
 if(typeof lastAtk!=='undefined'&&lastAtk&&S.t-lastAtk.t<12&&ai.t>=(ai.helpT||0)){const fs=free();if(fs.length>=3){ai.helpT=ai.t+25;for(const u of fs){u.task={k:'amove',x:lastAtk.x+(Math.random()-.5)*4,y:lastAtk.y+(Math.random()-.5)*4};u.path=null}if(ai.t>=(ai.sayT||0)){ai.sayT=ai.t+60;toast(p.civN+': we are coming to help!','good',{x:lastAtk.x,y:lastAtk.y})}}}
 const rq=ai.req;if(rq&&ai.t<rq.until){if(!rq.sent){rq.sent=1;const fs=army.filter(u=>ud(u).tag!=='kng'&&!u.gar);for(const u of fs){u.task={k:'amove',x:rq.x+(Math.random()-.5)*5,y:rq.y+(Math.random()-.5)*5};u.path=null;ai.waves.add(u.id)}ai.waveN=ai.waves.size}}
 if(ai.t%60===0){const me=P[0];for(const r of R4){if(me.res[r]<80&&p.res[r]>600){const n=150;p.res[r]-=n;me.res[r]+=n;toast(`${p.civN} sent you ${n} ${r}.`,'good');break}}}}
function allyList(){return P.filter(p=>p.i&&myTeam(p.i)&&p.alive)}
function showAllies(){const al=allyList();
 $('#allyList').innerHTML=al.map(p=>`<div class="ach got"><b><i class="sw" style="background:${PCOL[p.i]}"></i>${p.civN}</b>${leaderCard(p)}<span>Food ${Math.floor(p.res.food)} · Wood ${Math.floor(p.res.wood)} · Stone ${Math.floor(p.res.stone)} · Gold ${Math.floor(p.res.gold)}</span>
  <div class="row wrap">${R4.map(r=>`<button class="seg1" data-gift="${p.i}:${r}">Send 100 ${r}</button>`).join('')}</div>
  <div class="row"><button class="seg1 on" data-req="${p.i}:attack">Attack where I'm looking</button><button class="seg1 on" data-req="${p.i}:defend">Defend my town</button></div>${allyRows121(p)}</div>`).join('')+marriageSection()+prisonSection()+diploSection();bindDiplo();bindPrison();bindMarriage();allyWire121($('#allyList'),()=>{$('#allyScr').hidden=true;paused=false});
 $('#allyList').querySelectorAll('[data-gift]').forEach(b=>b.onclick=()=>{const [i,r]=b.dataset.gift.split(':');const me=P[0];if(me.res[r]<100){toast('Not enough '+r,'bad');return}me.res[r]-=100;P[+i].res[r]+=100;sfx('click');showAllies()});
 $('#allyList').querySelectorAll('[data-req]').forEach(b=>b.onclick=()=>{const [i,k]=b.dataset.req.split(':');const p=P[+i];let x,y;
  if(k==='defend'){const tc=blds.find(q=>q.o===0&&(q.type==='tc'||q.type==='castle'));if(!tc){toast('You have no town to defend','bad');return}x=tc.x+tc.w/2;y=tc.y+tc.h/2}
  else{const c=toWorld(VW/2,VH/2);let best=null,bd=40;for(const q of blds){if(!isEnemy(0,q.o)||!explored[q.y*W+q.x])continue;const d=Math.hypot(q.x-c.x,q.y-c.y);if(d<bd){bd=d;best=q}}if(best){x=best.x+best.w/2;y=best.y+best.h/2}else{x=c.x;y=c.y}}
  p.ai.req={k,x,y,until:p.ai.t+120,sent:0};$('#allyScr').hidden=true;toast(`${p.civN}: ${k==='defend'?'marching to your town':'attacking'}!`,'good',{x,y});sfx('ackS')})}
$('#allyBtn').onclick=()=>{paused=true;showAllies();$('#allyScr').hidden=false};$('#allyClose').onclick=()=>{$('#allyScr').hidden=true;paused=false};

/* ---------- tech tree ---------- */
function showTree(){const ck=running&&P[0]?P[0].civ:SETUP.civ,p=running?P[0]:null,civ=CIVS[ck];const ph=n=>PHASE[n]||'';const st=(id)=>!p?'':p.techs.includes(id)?'<i class="ok">✓</i>':(p.phase>=TECH[id].ph&&(!TECH[id].req||p.techs.includes(TECH[id].req)))?'<i class="av">●</i>':'<i class="lk">🔒</i>';
 const chain=t=>{const out=[U[t].n];let cur=t,n=0;for(;n<4;n++){const nx=Object.keys(TECH).find(k=>TECH[k].upg&&TECH[k].upg.from===cur);if(!nx)break;cur=TECH[nx].upg.to;out.push(`${U[cur].n} <small>(${ph(TECH[nx].ph)})</small>`)}return out.join(' → ')};
 let h=`<p class="sub">${civ.n}: ${civ.bonus}</p>`;
 for(const k of Object.keys(B)){const d=B[k];if(!d.train&&!d.tech)continue;const us=(d.train||[]).map(t=>t==='UU'?civ.uu:t==='HERO'?civ.hero:t).filter(t=>U[t]);const ts=(d.tech||[]).filter(t=>TECH[t]);
  h+=`<div class="ach got"><b>${d.n} <small>(${ph(d.ph)})</small></b>`;if(us.length)h+=`<span>Trains: ${us.map(t=>U[t].uu?`<b>${U[t].n}</b> (unique)`:U[t].hero?`<b>${U[t].n}</b> (hero)`:chain(t)).join(' · ')}</span>`;
  if(ts.length)h+=`<span>Upgrades: ${ts.map(t=>`${st(t)}${TECH[t].n} <small>(${ph(TECH[t].ph)})</small>`).join(' · ')}</span>`;h+='</div>'}
 $('#treeList').innerHTML=h;$('#treeScr').hidden=false}
$('#treeBtn').onclick=showTree;$('#treeBtn2').onclick=showTree;$('#treeClose').onclick=()=>{$('#treeScr').hidden=true};
