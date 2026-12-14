/* ---------- cathedrals, faith and miracles ---------- */
UPG.temple={n:'Cathedral',cost:{stone:300,gold:200},ph:2,tm:50,hp:.5,cath:1,d:'Relics give double gold and twice the faith. Unlocks Holy Day.'};
const isCath=b=>b&&b.type==='temple'&&b.lvl;
const MIR={bless:{n:'Blessing',f:100,d:'All your soldiers fight 15% harder for 40 seconds'},heal:{n:'Healing Light',f:80,d:'Fully heals your units near this monastery'},pilgrim:{n:'Pilgrims',f:60,d:'Pilgrims arrive with 120 gold'},holy:{n:'Holy Day',f:120,cath:1,d:'Calms all unrest and repairs every building by a quarter'}};
const blessOn=o=>S&&S.bless&&S.bless[o]>S.t;
function faithTick(){if(!S)return;for(const p of P){if(p.alive===false)continue;let f=0;for(const r of S.relics||[]){const b=r.t&&ents.get(r.t);if(b&&b.o===p.i)f+=isCath(b)?.3:.15}
  for(const b of blds)if(b.o===p.i&&b.type==='temple'&&b.built>=1)f+=isCath(b)?.1:.05;for(const u of units)if(u.o===p.i&&u.type==='monk')f+=.03;p.faith=Math.min(300,(p.faith||0)+f)}
 if(S.tick%400===123)for(const p of P){if(!p.ai||p.alive===false)continue;const tp=blds.find(b=>b.o===p.i&&b.type==='temple'&&b.built>=1);if(!tp)continue;
  if((p.faith||0)>=150&&armyOf(p.i)>=8&&!blessOn(p.i))miracle(p.i,'bless',tp);else if((p.faith||0)>=200)miracle(p.i,isCath(tp)?'holy':'pilgrim',tp)}}
function miracle(o,k,b){const m=MIR[k],p=P[o];if(!m||!b)return;if(m.cath&&!isCath(b)){if(o===0)toast('Only a Cathedral can call a Holy Day.','bad');return}if((p.faith||0)<m.f){if(o===0)toast(`Needs ${m.f} faith. Relics and monks build faith over time.`,'bad');return}
 p.faith-=m.f;const cx=b.x+b.w/2,cy=b.y+b.h/2;fx.push({k:'ring',x:cx,y:cy,t:0,life:1.2,c:'#ffe58a'});
 if(k==='bless'){S.bless=S.bless||{};S.bless[o]=S.t+40;for(const u of units)if(u.o===o&&isMil(u))fx.push({k:'ring',x:u.x,y:u.y,t:0,life:.8,c:'#ffe58a'})}
 else if(k==='heal'){for(const u of units)if(u.o===o&&!u.gar&&Math.hypot(u.x-cx,u.y-cy)<14&&u.hp<uMaxHp(u)){u.hp=uMaxHp(u);fx.push({k:'ring',x:u.x,y:u.y,t:0,life:.8,c:'#9fe8a0'})}}
 else if(k==='pilgrim'){p.res.gold+=120}
 else if(k==='holy'){p.unrest=0;for(const q of blds)if(q.o===o&&q.built>=1)q.hp=Math.min(bMaxHp(q),q.hp+bMaxHp(q)*.25)}
 if(o===0){sfx('fanfare');toast(`${m.n}! ${m.d}.`,'good',{x:cx,y:cy});panelDirty=true;lastSig='';if(k==='holy'&&typeof chron==='function')chron('A Holy Day was proclaimed at our cathedral, and the whole realm rejoiced.')}
 else if(isEnemy(0,o)&&vis[(cy|0)*W+(cx|0)])toast(`The ${p.civN} call down a ${m.n.toLowerCase()}!`,'bad')}
function mirButtons(b,p){let h='',s='';for(const k in MIR){const m=MIR[k];if(m.cath&&!isCath(b))continue;const ok=(p.faith||0)>=m.f;s+=ok?1:0;h+=btn('mir:'+k,k==='heal'||k==='holy'?'b_temple':'u_monk',m.n,null,ok,'',`✝ ${m.f} (${Math.floor(p.faith||0)})`)}return [h,s]}
function blessFx(g,u,p){if(!blessOn(u.o)||!isMil(u)||(u.o!==0&&!vis[(u.y|0)*W+(u.x|0)]))return;g.globalAlpha=.5+.3*Math.sin(S.t*4+u.id);g.strokeStyle='#ffe58a';g.lineWidth=1.4;g.beginPath();g.ellipse(p[0],p[1]-44,6,2,0,0,7);g.stroke();g.globalAlpha=1}

/* ---------- unrest and rebellions ---------- */
function unrestTick(){if(!S||S.sandbox||S.editor||S.tut||S.mission||S.spectate)return;for(const p of P){if(p.alive===false)continue;const o=p.i;let d=-.35;const vil=units.filter(u=>u.o===o&&ud(u).tag==='vil').length;
  if(vil>8&&p.res.food<40)d+=1.5;if(S.plague&&S.plague[o]&&S.plague[o].until>S.t)d+=1;if(S.drought&&S.drought[o]>S.t)d+=.6;if(p.pop>=p.popCap&&p.popCap<200)d+=.4;
  const lost=p.st.lost-(p._lostSeen||0);p._lostSeen=p.st.lost;d+=Math.min(3,lost*.35);
  const homes=blds.filter(b=>b.o===o&&(b.type==='tc'||b.type==='castle')&&b.built>=1);let far=0;for(const b of blds){if(b.o!==o||B[b.type].wall||B[b.type].flat)continue;if(!homes.some(h=>Math.hypot(h.x-b.x,h.y-b.y)<28))far++}d+=Math.min(1.5,far*.1);
  let calm=0;for(const b of blds)if(b.o===o&&b.built>=1){if(b.type==='temple')calm+=isCath(b)?1.6:.8;else if(b.type==='market')calm+=.3}d-=Math.min(2.4,calm);
  if(S.fest&&S.fest[o]>S.t)d-=2;if(blessOn(o))d-=1;if(p.reb)d=Math.min(d,0);
  p.unrest=clamp((p.unrest||0)+d,0,100);
  if(o===0&&!p.reb){if(p.unrest>=60&&!p._uw){p._uw=1;if(typeof advise==='function')advise('steward','Sire, the people grow restless. Feed them, build a monastery, or hold a festival before they rise against us.',1);toast('Your people are growing restless (unrest '+Math.round(p.unrest)+'). Check the 🤝 screen.','bad')}if(p.unrest<45)p._uw=0}
  if(p.unrest>=100&&!p.reb&&!peace()&&S.t>300)rebellion(o)}
 rebelTick()}
function rebellion(o){const p=P[o];const homes=blds.filter(b=>b.o===o&&(b.type==='tc'||b.type==='castle'));if(!homes.length)return;let tgt=null,bd=-1;
 for(const b of blds){if(b.o!==o||b.built<1||B[b.type].wall||B[b.type].flat||b.type==='tc'||b.type==='castle')continue;const d=Math.min(...homes.map(h=>Math.hypot(h.x-b.x,h.y-b.y)));if(d>bd){bd=d;tgt=b}}
 if(!tgt)return;const n=Math.min(12,3+p.phase*2+Math.floor(S.t/900));const cx=tgt.x+tgt.w/2,cy=tgt.y+tgt.h/2;const q=freeAround(tgt);const ids=[];
 for(let k=0;k<n;k++){const a=mkAnimal('bandit',q.x+Math.random()*1.6-.8,q.y+Math.random()*1.6-.8);if(a){a.reb=o;a.hx=cx;a.hy=cy;a.hp=75;ids.push(a.id)}}
 p.reb={b:tgt.id,ids,t:S.t,n:ids.length};p.unrest=55;tgt.revolt=1;
 if(o===0){sfx('horn');toast(`Rebellion! ${(typeof viewPhase==='function'&&viewPhase()>=6)?'Strikers':'Peasants'} have seized your ${B[tgt.type].n.toLowerCase()} ${where(cx,cy)}.`,'bad',{x:cx,y:cy});if(typeof chron==='function')chron(`The people rose in rebellion and seized our ${B[tgt.type].n.toLowerCase()} ${where(cx,cy)}.`);
  const g=150+p.phase*50,rebT=p.reb.t;if($('#dipScr').hidden&&!S.hot)dipAsk({i:0,civN:'The rebel leaders'},`“Lower our taxes and pay us ${g} gold, and we will lay down our arms. Refuse, and we fight!”`,()=>{const rb=P[o]&&P[o].reb;if(!rb||rb.t!==rebT){toast('That rebellion is already over.');return}if(p.res.gold<g){toast('Not enough gold! The rebels fight on.','bad');return}p.res.gold-=g;endRebellion(o,true)},()=>toast('Send soldiers to crush the rebels.','bad'),`Pay ${g} gold`,'Crush them')}
 else if(p.ai&&p.res.gold>400){p.res.gold-=200;endRebellion(o,true)}else if(p.ai){const ar=units.filter(u=>u.o===o&&isMil(u)&&canFight(u)&&!u.gar).slice(0,10);for(const u of ar){u.task={k:'move',x:cx,y:cy};u.path=null}}}
function endRebellion(o,paid){const p=P[o],r=p.reb;if(!r)return;for(const id of r.ids){const a=ents.get(id);if(a&&!a.carc){a.dead=true;ents.delete(id);const i=animals.indexOf(a);if(i>=0)animals.splice(i,1)}}const b=ents.get(r.b);if(b)b.revolt=0;p.reb=null;
 if(paid){p.unrest=10;if(o===0){toast('The rebels go home. Peace returns to the realm.','good');if(typeof chron==='function')chron('We paid the rebels and lowered taxes, and they went home in peace.')}}
 else{p.unrest=Math.max(0,p.unrest-25);if(o===0){toast('The rebellion has been crushed!','good');sfx('fanfare');if(typeof chron==='function')chron('Our soldiers crushed the rebellion.')}}}
function rebelTick(){for(const p of P){const r=p.reb;if(!r)continue;const b=ents.get(r.b);const alive=r.ids.filter(id=>{const a=ents.get(id);return a&&!a.carc&&!a.dead});
  if(!alive.length){endRebellion(p.i,false);continue}if(!b||b.dead){r.b=-1}
  for(const id of alive){const a=ents.get(id);if(b&&!b.dead&&!a.tgt&&rectDist(a.x,a.y,b.x,b.y,b.w,b.h)<1.6&&S.tick%40<20)hit(b,4,-1,0)}}}
function revoltFx(g,b){if(!b.revolt)return;const q=PJ(b.x+.3,b.y+.3,0);g.strokeStyle='#2a1a0c';g.lineWidth=1.4;g.beginPath();g.moveTo(q[0],q[1]);g.lineTo(q[0],q[1]-30);g.stroke();g.fillStyle='#1a1a1a';g.beginPath();g.moveTo(q[0],q[1]-30);g.lineTo(q[0]-10,q[1]-27);g.lineTo(q[0],q[1]-23);g.fill()}
const moodOf=u=>u<25?['Content','#7fe06a']:u<50?['Uneasy','#e8d070']:u<75?['Restless','#f0a050']:['On the brink of revolt','#f06050'];

/* ---------- royal marriages ---------- */
function canWed(p){return p&&p.ai&&p.alive!==false&&isEnemy(0,p.i)&&!p.wed&&rivalsOf0().length>1&&!S.hot&&!S.conq}
function wed(p,fromThem){p.wed=1;P[0].wed=(P[0].wed||0)+1;joinTeam(p.i);P[0].unrest=Math.max(0,(P[0].unrest||0)-30);p.res.food+=200;
 const tc=blds.find(b=>b.o===0&&(b.type==='castle'||b.type==='tc'));if(tc){const cx=tc.x+tc.w/2,cy=tc.y+tc.h/2;for(let k=0;k<14;k++)fx.push({k:'ring',x:cx+Math.random()*4-2,y:cy+Math.random()*4-2,t:-k*.12,life:1,c:['#ffe58a','#f0a0c0','#ffffff',PCOL[p.i]][k%4]})}
 sfx('win');toast(`${(typeof viewPhase==='function'&&viewPhase()>=6)?'A treaty is signed!':'A royal wedding!'} The ${p.civN} are now your allies${(typeof viewPhase==='function'&&viewPhase()>=6)?'':' by marriage'}.`,'good');if(typeof chron==='function')chron(`A royal wedding joined our house with the ${p.civN}. ${fromThem?'They':'We'} asked for the match, and the whole realm feasted.`)}
function marriageSection(){const me=P[0];const [mood,col]=moodOf(me.unrest||0);let h=`<h3>Your realm</h3><div class="ach got"><b>People: <span style="color:${col}">${mood}</span></b><span>Unrest ${Math.round(me.unrest||0)}/100 · Faith ✝ ${Math.floor(me.faith||0)}${me.reb?' · <b style="color:#f06050">Rebellion in progress!</b>':''}</span><span>Hunger, plague, heavy losses and far-flung towns raise unrest. Monasteries, markets, festivals and blessings calm it.</span></div>`;
 const rv=rivalsOf0().filter(canWed);if(rv.length&&!S.mission&&!S.tut&&!S.spectate)h+='<h3>Royal marriages</h3>'+rv.map(p=>`<div class="ach"><b><i class="sw" style="background:${PCOL[p.i]}"></i>Marry into the ${p.civN}</b><span>Dowry 300 gold. A wedding makes them a lasting ally.</span><div class="row"><button class="seg1 on" data-wed="${p.i}">Propose marriage</button></div></div>`).join('');return h}
function bindMarriage(){$('#allyList').querySelectorAll('[data-wed]').forEach(b=>b.onclick=()=>{const p=P[+b.dataset.wed],me=P[0];if(!canWed(p)){showAllies();return}if(me.res.gold<300){toast('A dowry of 300 gold is needed.','bad');return}
  if(S.t<(p.ai.wedT||0)){toast(`The ${p.civN} court will not hear another proposal so soon.`,'bad');return}p.ai.wedT=S.t+240;
  const ok=armyOf(p.i)<=Math.max(6,armyOf(0))*1.4&&!(p.ai.pers==='rusher'&&Math.random()<.5);
  if(ok){me.res.gold-=300;p.res.gold+=300;wed(p,false);$('#allyScr').hidden=true;paused=false}else{toast(`The ${p.civN} refuse. They think you too weak to be worth the match.`,'bad');showAllies()}})}
function marriageTick(){if(!S||S.mission||S.tut||S.spectate||S.hot||S.conq||S.t<480||!P[0]||P[0].alive===false||peace())return;if(!$('#dipScr').hidden)return;
 const rv=rivalsOf0().filter(canWed);for(const p of rv){if(S.t<(p.ai.wedOfferT||0))continue;p.ai.wedOfferT=S.t+600+Math.random()*300;
  if(armyOf(0)>armyOf(p.i)*1.2&&Math.random()<.4){dipAsk(p,`${(typeof viewPhase==='function'&&viewPhase()>=6)?'“Our government proposes a treaty of alliance. Sign it, and we will stand with you.”':'“Our prince seeks a bride from your noble house. Join our families, and our swords will be yours.”'}`,()=>{if(canWed(p))wed(p,true);else toast('That offer no longer stands.')},()=>toast(`You turn down the ${p.civN} match.`),'Accept the marriage','Decline');return}}}
