
/* ---------- story campaign: The Crown of Ashford ---------- */
const CAMP=[
 {id:'c1',n:'The Burned Hall',intro:'Ashford Hall burns behind you. Your father, the old king, is dead, and his steward Corvin has seized the crown. With a handful of loyal villagers you flee down the river valley. Before Corvin\'s riders find you, you need a real settlement.',
  goal:'Within 14 minutes: 15 villagers, 4 houses and a barracks.',outro:'Smoke rises from your new hearths. Word spreads that the heir of Ashford lives.',
  o:{map:'mainland',size:'s',rivals:1,diff:0,peace:16,res:'std',vmode:'conquest'},setup(){S.mission.end=14*60},
  tick(m){const v=units.filter(u=>u.o===0&&ud(u).tag==='vil').length,h=blds.filter(b=>b.o===0&&b.type==='house'&&b.built>=1).length,br=blds.some(b=>b.o===0&&b.type==='barracks'&&b.built>=1);
   if(v>=15&&h>=4&&br)return 'win';if(S.t>=m.end)return 'Corvin\'s riders found you before you were ready.';const ck=(ok,t)=>(ok?'✅ ':'▫️ ')+t;return [`<b>Ch. 1 · The Burned Hall</b> · ${fmt(m.end-S.t)} left`,`${ck(v>=15,'Villagers '+v+'/15')}  ${ck(h>=4,'Houses '+h+'/4')}  ${ck(br,'Barracks')}`]}},
 {id:'c2',n:'The Free Villages',intro:'The river villages pay no lord, but whoever protects them earns their bread. Corvin\'s captain is already riding to claim them. Wolves stalk the woods between.',
  goal:'Own 2 villages at the same time. Keep soldiers next to a village until its bar fills.',outro:'The villagers raise your colors. Their grain and timber now flow to your hall.',
  o:{map:'mainland',size:'s',rivals:1,diff:0,peace:0,res:'std',vmode:'conquest',wild:true},setup(){const tc=blds.find(b=>b.o===0&&b.type==='tc');for(let k=0;k<6;k++){const q=freeAround(tc);mkUnit(k<4?'militia':'archer',0,q.x,q.y)}},
  tick(m){if(!blds.some(b=>b.o===0&&b.type==='tc'))return 'Your town center fell.';const n=(S.sites||[]).filter(s=>s.kind==='village'&&s.o===0).length;if(n>=2)return 'win';return ['<b>Ch. 2 · The Free Villages</b>',`Villages held: ${n}/2`]}},
 {id:'c3',n:'Gold for Swords',intro:'Corvin\'s captain Hrolf holds a walled fort on the old trade road. Your levies alone cannot break it, but the sellswords camped nearby fight for whoever pays.',
  goal:'Destroy Hrolf\'s fort. Hire mercenaries at the camps; you start in the Town Phase with gold to spend.',outro:'Hrolf\'s fort is ash. The trade road, and its gold, is yours.',
  o:{map:'steppe',size:'s',rivals:1,diff:1,peace:0,res:'std',vmode:'conquest',wild:true},setup(){const foe=P[1];foe.ai.pers='turtle';foe.phase=1;recomputeMods(foe);const ftc=blds.find(b=>b.o===1&&b.type==='tc');fortressWalls(ftc);const p=P[0];p.phase=1;recomputeMods(p);p.res.gold+=700},
  tick(){return ['<b>Ch. 3 · Gold for Swords</b>','Destroy Hrolf\'s walled fort. Mercenary camps sell soldiers for gold.']}},
 {id:'c4',n:'Across the Narrow Sea',intro:'Corvin has fled to his island stronghold across the strait, where his ships rule the water. To reach him you must build a fleet and carry an army over the sea.',
  goal:'Defeat the island lord. Build docks, warships and transport cogs.',outro:'Your cogs ground on his beaches and the island falls. Only Ashford itself remains.',
  o:{map:'islands',size:'s',rivals:1,diff:1,peace:5,res:'high',vmode:'conquest',deep:1},setup(){const p=P[0];p.phase=1;recomputeMods(p)},
  tick(){return ['<b>Ch. 4 · Across the Narrow Sea</b>','Defeat the island lord. Select land units and tap a cog to board; select the cog and tap a shore to land.']}},
 {id:'c5',n:'The Crown of Ashford',intro:'Corvin has bought an ally and holds Ashford with two armies. Your cousin\'s kingdom rides at your side. This is the last battle: win it, and the crown is yours.',
  goal:'Defeat Corvin and his ally. Your cousin fights with you. You start in the City Phase.',outro:'Corvin kneels in the ruins of the hall he burned. The bells of Ashford ring for their rightful king.',
  o:{map:'highlands',size:'m',rivals:2,allies:1,diff:2,peace:6,res:'high',vmode:'conquest'},setup(){const p=P[0];p.phase=2;recomputeMods(p);for(const q of P)if(q.i&&myTeam(q.i)){q.phase=2;recomputeMods(q)}},
  tick(){return ['<b>Ch. 5 · The Crown of Ashford</b>','Defeat Corvin and his ally.']}}];
for(const c of CAMP){const ch=c;MISS.push({id:c.id,camp:1,n:c.n,d:c.goal,start(){startChapter(ch)},tick(){const m=S.mission;const r=ch.tick(m);if(r==='win'){missionWin(ch.outro);return true}if(typeof r==='string'){endGame(false,r);return true}objBar(r[0],r[1]);return false}})}
function startChapter(c){$('#campScr').hidden=true;$('#storyTitle').textContent=c.n;$('#storyTxt').textContent=c.intro;$('#storyGoal').textContent=c.goal;$('#storyScr').hidden=false;
 $('#storyGo').onclick=()=>{$('#storyScr').hidden=true;launch(Object.assign({civ:SETUP.civ,pop:200,color:SETUP.color,roof:SETUP.roof,seasons:1},c.o),()=>{S.mission={id:c.id};c.setup()})}}
function showCampaign0(){let open=true;$('#campList').innerHTML=CAMP.map((c,i)=>{const done=missDone[c.id],av=open;open=open&&!!done;return `<div class="ach ${done?'got':''}" style="${av?'':'opacity:.45'}"><b>${done?'✅':av?'⚔':'🔒'} Chapter ${i+1}: ${c.n}</b><span>${av?c.goal:'Finish the chapter before to unlock.'}</span>${av?`<button class="big" data-ch="${i}" style="margin-top:6px">${done?'Play again':'Play'}</button>`:''}</div>`}).join('');
 $('#campList').querySelectorAll('[data-ch]').forEach(b=>b.onclick=()=>startChapter(CAMP[+b.dataset.ch]));$('#campScr').hidden=false}
$('#campClose').onclick=()=>{$('#campScr').hidden=true};
/* ---------- daily challenge ---------- */
const DMODS=[['rich','Rich start','Everyone starts with 1,000 of each resource.'],['poor','Lean times','Everyone starts with very little.'],['town','Head start','You and your rivals begin in the Town Phase.'],['wolves','The long winter','Three times the wolf packs roam the land.'],['blitz','Blitz','No ceasefire, and the rivals play one level harder.'],['mercs','War chest','You start with 800 extra gold. Mercenary camps are near.']];
const dayKey=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
function dailySpec(key){const n=parseInt(key.replace(/-/g,''),10);const r=mulberry(n*7919);const pick=a=>a[Math.floor(r()*a.length)];const civ=pick(CKEYS),maps=MKEYS.filter(k=>k!=='fortress');const map=pick(maps),rivals=1+Math.floor(r()*3),mod=pick(DMODS);
 const rc=[];const pool=CKEYS.filter(k=>k!==civ);for(let i=0;i<rivals;i++)rc.push(pool.splice(Math.floor(r()*pool.length),1)[0]);return {key,civ,map,rivals,diff:mod[0]==='blitz'?2:1,mod,rc,seed:n*31+7,vmode:pick(['conquest','conquest','regicide','wonder'])}}
let DAILY={};try{DAILY=JSON.parse(localStorage.getItem('boc-daily')||'{}')}catch(e){}
function dailyStreak(){let s=0;const d=new Date();for(;;){const k=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');if(DAILY[k]&&DAILY[k].won){s++;d.setDate(d.getDate()-1)}else if(s===0&&k===dayKey()){d.setDate(d.getDate()-1)}else break}return s}
function showDaily(){const sp=dailySpec(dayKey()),rec=DAILY[sp.key];const VM={conquest:'Conquest',regicide:'Regicide',wonder:'Wonder race'};
 $('#dailyBody').innerHTML=`<p class="sub">${new Date().toLocaleDateString([], {weekday:'long',month:'long',day:'numeric'})} · the same challenge for everyone today</p>
  <table class="stats"><tr><td>You play</td><td>${CIVS[sp.civ].n}</td></tr><tr><td>Map</td><td>${MAPS[sp.map].n}</td></tr><tr><td>Rivals</td><td>${sp.rc.map(c=>CIVS[c].n).join(', ')}</td></tr><tr><td>Victory</td><td>${VM[sp.vmode]}</td></tr><tr><td>Twist</td><td><b>${sp.mod[1]}</b>: ${sp.mod[2]}</td></tr>
  <tr><td>Your best today</td><td>${rec&&rec.won?'Won in '+fmt(rec.t):rec?rec.tries+' tries, not won yet':'Not played'}</td></tr><tr><td>Daily win streak</td><td>${dailyStreak()} day${dailyStreak()===1?'':'s'}</td></tr></table>`;$('#dailyScr').hidden=false}
function startDaily(){const sp=dailySpec(dayKey());$('#dailyScr').hidden=true;const m=sp.mod[0];
 launch({civ:sp.civ,map:sp.map,size:'m',rivals:sp.rivals,diff:sp.diff,peace:m==='blitz'?0:4,vmode:sp.vmode,res:m==='rich'?'high':m==='poor'?'low':'std',pop:200,color:SETUP.color,roof:SETUP.roof,seasons:1,seed:sp.seed,rcivs:sp.rc,wild:true},()=>{
  S.daily=sp.key;const rec=DAILY[sp.key]||(DAILY[sp.key]={won:0,t:0,tries:0});rec.tries++;saveDaily();
  if(m==='town')for(const p of P){p.phase=1;recomputeMods(p)}if(m==='mercs')P[0].res.gold+=800;
  if(m==='wolves'){for(let k=0;k<Math.round(W/20);k++){for(let g=0;g<200;g++){const x=4+Math.random()*(W-8),y=4+Math.random()*(H-8),i=(y|0)*W+(x|0);if(ter[i]!==0||block[i]||blds.some(b=>Math.hypot(b.x-x,b.y-y)<18))continue;for(let j=0;j<3;j++)mkAnimal('wolf',x+Math.random(),y+Math.random());break}}}
  toast('Daily challenge: '+sp.mod[1]+'!','good')})}
const saveDaily=()=>{try{localStorage.setItem('boc-daily',JSON.stringify(DAILY))}catch(e){}};
$('#dailyBtn').onclick=showDaily;$('#dailyGo').onclick=startDaily;$('#dailyClose').onclick=()=>{$('#dailyScr').hidden=true};
/* ---------- spectator mode ---------- */
function startSpectate(){$('#title').hidden=true;$('#loading').hidden=false;setTimeout(()=>{const o=Object.assign({},SETUP,{civ:SETUP.civ,rivals:Math.max(1,Math.min(3,(SETUP.rivals||1)+(SETUP.allies||0))),allies:0,peace:0,tut:0});
 newGame(o,true);S.spectate=true;S.demo=false;S.opts.wild=true;for(const p of P){if(p.ai)p.ai.diff=Math.max(1,o.diff||1)}vis.fill(1);explored.fill(1);$('#loading').hidden=true;beginPlay();$('#allyBtn').hidden=true;$('#hudArms').style.display='none';toast('Spectating: every kingdom is played by the computer. Pan around and change speed from the top bar.','good')},30)}
function spectTick(){if(!S||!S.spectate)return;vis.fill(1);explored.fill(1);
 const rows=P.filter(p=>p.alive!==false).map(p=>`<span style="color:${PCOL[p.i]}">■</span> ${p.civN}: ${PHASE[p.phase]}, ${units.filter(u=>u.o===p.i&&ud(u).tag==='vil').length} villagers, ${units.filter(u=>u.o===p.i&&isMil(u)).length} soldiers`);
 objBar('<b>Spectating</b> · '+fmt(S.t),'');$('#tutSub').innerHTML=rows.join('<br>');
 const alive=P.filter(p=>p.alive!==false);if(alive.length===1)endGame(true,'The '+alive[0].civN+' are the last kingdom standing.')}
$('#watchBtn').onclick=startSpectate;
/* ---------- end of game hooks ---------- */
function endHook(win){$('#nextBtn').hidden=true;$('#cqBack').hidden=!S.conq;if(S.conq){cqResult(win);$('#cqBack').onclick=()=>{$('#end').hidden=true;showTitle();showConquest()}}if(S.spectate){$('#endTitle').textContent='Game over';return}
 if(win&&S.mission){missDone[S.mission.id]=1;try{localStorage.setItem('boc-missions',JSON.stringify(missDone))}catch(e){}const CC=CAMP2.some(c=>c.id===S.mission.id)?CAMP2:CAMP,i=CC.findIndex(c=>c.id===S.mission.id);if(i>=0&&i<CC.length-1){$('#nextBtn').hidden=false;$('#nextBtn').onclick=()=>{$('#end').hidden=true;startChapter(CC[i+1])}}
  if(i===CC.length-1)$('#endSub').textContent=CC[i].outro+' The campaign is complete!'}
 if(S.daily){const r=DAILY[S.daily]||(DAILY[S.daily]={won:0,t:0,tries:1});if(win){r.won=1;r.t=r.t?Math.min(r.t,Math.floor(S.t)):Math.floor(S.t)}saveDaily();if(win)$('#endSub').textContent=`Daily challenge beaten in ${fmt(S.t)}! Streak: ${dailyStreak()} day${dailyStreak()===1?'':'s'}.`}}
