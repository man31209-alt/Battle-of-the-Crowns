
/* ---------- optional tutorial and scenario missions ---------- */
let missDone={};try{missDone=JSON.parse(localStorage.getItem('boc-missions')||'{}')}catch(e){}
function objBar(txt,sub){const b=$('#tutBar');document.body.classList.toggle('hasObj',!!txt);if(!txt){b.hidden=true;return}b.hidden=false;$('#tutTxt').innerHTML=txt;$('#tutSub').textContent=sub||''}
const fmt=s=>{s=Math.max(0,Math.floor(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
function launch(o,after){if(o.wild==null)o.wild=false;$('#title').hidden=true;$('#end').hidden=true;$('#missScr').hidden=true;$('#loading').hidden=false;setTimeout(()=>{newGame(o,false);after();$('#loading').hidden=true;beginPlay();storyTick(true)},30)}
/* tutorial */
const FINE=typeof matchMedia==='function'&&matchMedia('(pointer:fine)').matches&&!('ontouchstart' in window);
const TUT=[
 [FINE?'Welcome! Hold the <b>right mouse button</b> and drag to look around (W A S D also works), and turn the wheel to zoom.':'Welcome! Drag with one finger to look around, and pinch to zoom.','Move the view a little to continue.',s=>Math.hypot(cam.x-s.cx,cam.y-s.cy)>60||cam.z!==s.cz],
 ['Tap one of your <b>villagers</b> (the people in plain clothes) to select them.','',()=>sel.some(id=>{const e=ents.get(id);return e&&e.k==='u'&&ud(e).tag==='vil'})],
 ['Now tap the <b>red berry bushes</b> near your town center. Villagers gather food and carry it home.','',()=>units.some(u=>u.o===0&&u.task&&u.task.k==='gather'&&u.task.rt==='food')],
 ['Select another villager and tap a <b>tree</b> to chop wood.','',()=>units.some(u=>u.o===0&&u.task&&u.task.k==='gather'&&u.task.rt==='wood')],
 ['Tap your <b>Town Center</b> (the big building) and press <b>Villager</b> to train a new one.','More villagers means a faster economy.',()=>blds.some(b=>b.o===0&&b.type==='tc'&&b.queue.some(q=>q.u==='villager'))||P[0].st.trained>0],
 ['Select a villager, open <b>Economy</b> and build a <b>House</b>. Tap the ground, then press Place.','Houses raise your population limit.',()=>blds.some(b=>b.o===0&&b.type==='house')],
 ['Build a <b>Farmstead</b>, then a <b>Field</b> next to it.','Fields never run out, and a nearby farmstead makes them 15% better.',()=>blds.some(b=>b.o===0&&b.type==='field')],
 ['Open <b>Military</b> and build a <b>Barracks</b>.','',()=>blds.some(b=>b.o===0&&b.type==='barracks')],
 [(FINE?'Drag a box round your soldiers with the <b>left mouse button</b> (or tap the sword button on the left)':'Tap the <b>sword button</b> on the left to select your army')+', then tap <b>Patrol</b> or <b>Attack-move</b> and tap the map.','Hold the sword button to pick only idle soldiers.',()=>units.some(u=>u.o===0&&u.task&&(u.task.k==='patrol'||u.task.k==='amove'))],
 ['With soldiers selected, <b>hold the 1 button</b> under the minimap to save them as group 1. Tap 1 later to select them again.','',()=>S.groups&&S.groups[0]&&S.groups[0].length>0],
 ['Pick a <b>wall</b> or <b>palisade</b> in the Defense tab and <b>drag</b> along the ground to lay it.','Lift your finger and your villagers build it.',()=>blds.some(b=>b.o===0&&B[b.type].wall)],
 ['That\'s the basics! Grow to 5 buildings and research the <b>Town Phase</b> at your town center to unlock more.','Tap the Under attack button whenever it shows. The tutorial is done — keep playing or quit from the menu.',()=>false]];
function startTutorial(){launch({civ:SETUP.civ,map:'mainland',size:'s',rivals:1,diff:0,peace:30,vmode:'conquest',res:'std',pop:200,color:SETUP.color,roof:SETUP.roof,seasons:0,tut:1},()=>{S.tut={i:0,cx:cam.x,cy:cam.y,cz:cam.z};S.tut.t0=0})}
/* missions */
const MISS=[
 {id:'hold',n:'Hold the Castle',d:'Your castle stands alone on the frontier. Waves of raiders, then rams and trebuchets, will come for 15 minutes. Train troops, man the walls and keep the castle standing.',start(){launch({civ:SETUP.civ,map:'highlands',size:'s',rivals:1,diff:1,peace:0,vmode:'conquest',res:'high',pop:200,color:SETUP.color,roof:SETUP.roof,seasons:1},()=>{
   const foe=P[1];foe.ai=null;for(const u of units.slice())if(u.o===1)kill(u,null,true);for(const b of blds.slice())if(b.o===1)kill(b,null,true);foe.alive=true;
   const p=P[0];p.phase=1;recomputeMods(p);const tc=blds.find(b=>b.o===0&&b.type==='tc');fortressWalls(tc);S.vmode='castle';setupMode([[tc.x,tc.y]]);S.vmode='conquest';
   const cs=blds.find(b=>b.o===0&&b.type==='castle');for(let k=0;k<12;k++){const q=freeAround(cs||tc);mkUnit(k<6?'archer':'spear',0,q.x,q.y)}
   S.mission={id:'hold',end:15*60,wave:0,next:70,castle:cs?cs.id:0}})},
  tick(){const m=S.mission;const cs=ents.get(m.castle);if(!cs){endGame(false,'The castle has fallen.');return true}if(S.t>=m.end){missionWin('The raiders are broken. The frontier is safe.');return true}
   if(S.t>=m.next){m.wave++;m.next=S.t+Math.max(40,75-m.wave*3);spawnWave(m.wave,cs)}objBar(`<b>Hold the Castle</b> · ${fmt(m.end-S.t)} left`,`Wave ${m.wave} · next in ${fmt(m.next-S.t)}`);return true}},
 {id:'rebuild',n:'Rebuild the Village',d:'Raiders burned your village. With little left, grow back to 25 villagers and 8 houses and reach the Town Phase within 25 minutes.',start(){launch({civ:SETUP.civ,map:'mainland',size:'s',rivals:1,diff:0,peace:8,vmode:'conquest',res:'low',pop:200,color:SETUP.color,roof:SETUP.roof,seasons:1},()=>{
   const p=P[0];const tc=blds.find(b=>b.o===0&&b.type==='tc');tc.hp=bMaxHp(tc)*.45;p.res.food=120;p.res.wood=80;let n=0;for(const u of units.slice())if(u.o===0&&ud(u).tag==='vil'&&++n>3)kill(u,null,true);
   for(let k=0;k<6;k++){const a=k/6*6.28;rubble.push({x:Math.round(tc.x+2+Math.cos(a)*7),y:Math.round(tc.y+2+Math.sin(a)*7),w:2,h:2,t:0})}S.mission={id:'rebuild',end:25*60}})},
  tick(){const m=S.mission,p=P[0];if(!blds.some(b=>b.o===0&&b.type==='tc')){endGame(false,'The town center fell.');return true}
   const v=units.filter(u=>u.o===0&&ud(u).tag==='vil').length,h=blds.filter(b=>b.o===0&&b.type==='house'&&b.built>=1).length;if(v>=25&&h>=8&&p.phase>=1){missionWin('The village lives again.');return true}
   if(S.t>=m.end){endGame(false,'Time ran out before the village recovered.');return true}const ck=(ok,t)=>(ok?'✅ ':'▫️ ')+t;
   objBar(`<b>Rebuild</b> · ${fmt(m.end-S.t)} left`,`${ck(v>=25,'Villagers '+v+'/25')}  ${ck(h>=8,'Houses '+h+'/8')}  ${ck(p.phase>=1,'Town Phase')}`);return false}},
 {id:'canyon',n:'Siege of the Red Canyon',d:'A Defender lord has walled himself in at the far end of the canyon. You start in the Town Phase with siege rams. Tear his walls down.',start(){launch({civ:SETUP.civ,map:'canyon',size:'s',rivals:1,diff:2,peace:0,vmode:'conquest',res:'high',pop:200,color:SETUP.color,roof:SETUP.roof,seasons:1},()=>{
   const foe=P[1];foe.ai.pers='turtle';foe.phase=1;recomputeMods(foe);const ftc=blds.find(b=>b.o===1&&b.type==='tc');fortressWalls(ftc);
   const p=P[0];p.phase=1;recomputeMods(p);const tc=blds.find(b=>b.o===0&&b.type==='tc');for(let k=0;k<3;k++){const q=freeAround(tc);mkUnit('ram',0,q.x,q.y)}for(let k=0;k<6;k++){const q=freeAround(tc);mkUnit('militia',0,q.x,q.y)}
   S.mission={id:'canyon'}})},
  tick(){objBar('<b>Siege of the Red Canyon</b>','Destroy the walled town at the far end of the canyon. Rams break walls and gates.');return false}},
 {id:'line',n:'Hold the Line (Great War)',d:'1916. Your town sits behind trenches, barbed wire and machine guns. The enemy will throw infantry, then armoured cars and tanks at you for 12 minutes. Keep your town centre standing.',start(){launch({civ:SETUP.civ,map:'steppe',size:'s',rivals:1,diff:1,peace:0,vmode:'conquest',res:'high',pop:200,color:SETUP.color,roof:SETUP.roof,seasons:0,startAge:7,quick:1},()=>{
   const foe=P[1];foe.ai=null;for(const u of units.slice())if(u.o===1)kill(u,null,true);for(const b of blds.slice())if(b.o===1)kill(b,null,true);foe.alive=true;
   const tc=blds.find(b=>b.o===0&&b.type==='tc'),cx=tc.x+2,cy=tc.y+2;const ok=(x,y)=>{if(x<2||y<2||x>=W-2||y>=H-2)return false;const i=y*W+x;return ter[i]===0&&!block[i]&&!occ[i]&&!resT[i]};
   for(let k=0;k<8;k++){const a=k/8*6.283;let x=0,y=0,f=0;for(const r of [12,13,11,14,10,9,15,8,7,6]){x=Math.round(cx+Math.cos(a)*r);y=Math.round(cy+Math.sin(a)*r);if(ok(x,y)){f=1;break}}if(f){const t=mkBld('trench',0,x,y,true);for(let j=0;j<4;j++){const u=mkUnit('infantry',0,x+.5,y+.5);u.gar=t.id;t.gar.push(u.id)}}}
   for(let k=0;k<96;k++){if(k%12>9)continue;const a=k/96*6.283,x=Math.round(cx+Math.cos(a)*16),y=Math.round(cy+Math.sin(a)*16);if(ok(x,y))mkBld('wire',0,x,y,true)}
   for(let k=0;k<4;k++){const q=freeAround(tc);mkUnit(k<2?'mgun':'howitzer',0,q.x,q.y)}for(const r of R4)P[0].res[r]+=600;calcPop(P[0]);
   S.mission={id:'line',end:12*60,wave:0,next:50,tc:tc.id}})},
  tick(){const m=S.mission;const tc=ents.get(m.tc);if(!tc){endGame(false,'The line broke and the town fell.');return true}if(S.t>=m.end){missionWin('The attack is spent. The line held.');return true}
   if(S.t>=m.next){m.wave++;m.next=S.t+Math.max(40,70-m.wave*3);spawnWave(m.wave,tc,m.wave<3?['infantry']:m.wave<6?['infantry','infantry','armcar']:['infantry','tank','infantry','armcar'])}objBar(`<b>Hold the Line</b> · ${fmt(m.end-S.t)} left`,`Wave ${m.wave} · next in ${fmt(m.next-S.t)} · soldiers in trenches shoot from cover`);return true}},
 {id:'drop',n:'Operation Skyfall (World War)',d:'1944. The enemy headquarters lies behind wire and minefields. You have a full army, an airfield and transport planes: drop paratroopers behind the line and destroy the enemy town centre within 20 minutes.',start(){launch({civ:SETUP.civ,map:'mainland',size:'s',rivals:1,diff:1,peace:3,vmode:'conquest',res:'high',pop:200,color:SETUP.color,roof:SETUP.roof,seasons:0,startAge:8,quick:1},()=>{
   const foe=P[1];if(foe.ai)foe.ai.pers='turtle';const ftc=blds.find(b=>b.o===1&&b.type==='tc'),cx=ftc.x+2,cy=ftc.y+2;const ok=(x,y)=>{if(x<2||y<2||x>=W-2||y>=H-2)return false;const i=y*W+x;return ter[i]===0&&!block[i]&&!occ[i]&&!resT[i]};
   for(let k=0;k<96;k++){if(k%12>9)continue;const a=k/96*6.283,x=Math.round(cx+Math.cos(a)*15),y=Math.round(cy+Math.sin(a)*15);if(ok(x,y))mkBld('wire',1,x,y,true)}
   for(let k=0;k<14;k++){const a=k/14*6.283,x=Math.round(cx+Math.cos(a)*17),y=Math.round(cy+Math.sin(a)*17);if(ok(x,y))mkBld('minefield',1,x,y,true)}
   const af=blds.find(b=>b.o===0&&b.type==='airfield')||blds.find(b=>b.o===0&&b.type==='tc');for(let k=0;k<2;k++){const q=freeAround(af);mkUnit('transport',0,q.x,q.y)}P[0].res.food+=1500;P[0].res.gold+=1200;calcPop(P[0]);for(let y=Math.max(0,cy-20);y<Math.min(H,cy+21);y++)for(let x=Math.max(0,cx-20);x<Math.min(W,cx+21);x++)if(Math.hypot(x-cx,y-cy)<=20)explored[y*W+x]=1;
   S.mission={id:'drop',end:20*60,tc:ftc.id}})},
  tick(){const m=S.mission;if(!ents.get(m.tc)){missionWin('The enemy headquarters is in ruins. The road to victory is open.');return true}if(S.t>=m.end){endGame(false,'The enemy dug in before you could break through.');return true}
   objBar(`<b>Operation Skyfall</b> · ${fmt(m.end-S.t)} left`,'Destroy the enemy town centre. Select a transport plane, fly it over the target and press Paradrop.');return false}},
 {id:'space',n:'The Space Race (Modern)',d:'Two modern nations, one prize. Build the Space Programme (Economy tab) before your rival does. Raiding their launch site is allowed.',start(){launch({civ:SETUP.civ,map:'mainland',size:'s',rivals:1,diff:2,peace:5,vmode:'conquest',res:'high',pop:200,color:SETUP.color,roof:SETUP.roof,seasons:0,startAge:9,quick:1},()=>{S.wonderWin=true;S.mission={id:'space'}})},
  tick(){if(blds.some(b=>b.o===0&&b.type==='wonder'&&b.built>=1)){missionWin('Lift-off! Your rocket reaches orbit first and the world watches.');return true}if(blds.some(b=>b.o!==0&&b.type==='wonder'&&b.built>=1)){endGame(false,'Your rival reached orbit first.');return true}
   const w=blds.find(b=>b.o===0&&b.type==='wonder'),e=blds.find(b=>b.o!==0&&b.type==='wonder');objBar('<b>The Space Race</b>',`Your Space Programme: ${w?Math.floor(w.built*100)+'%':'not started'} · Rival: ${e?Math.floor(e.built*100)+'%':'not started'}`);return false}}];
function missionWin(msg){const m=S.mission;missDone[m.id]=1;try{localStorage.setItem('boc-missions',JSON.stringify(missDone))}catch(e){}endGame(true,msg)}
function spawnWave(n,cs,pl){const c=ec(cs);let sx=0,sy=0,bd=-1;for(let k=0;k<12;k++){const a=Math.random()*6.283;const x=clamp(Math.round(c.x+Math.cos(a)*W*.45),2,W-3),y=clamp(Math.round(c.y+Math.sin(a)*W*.45),2,H-3);const d=Math.hypot(x-c.x,y-c.y);if(passXY(x,y,1,0)&&d>bd){bd=d;sx=x;sy=y}}
 const count=(pl?7:4)+Math.round(n*(pl?4:2.5)),pool=pl?pl:n<3?['militia','spear','archer']:n<6?['militia','spear','archer','scout','xbow']:['champ','knight','xbow','archer','spear'];
 for(let k=0;k<count;k++){const sp=spotsNear({x:sx+.5,y:sy+.5},count,0)[k]||{x:sx+.5,y:sy+.5};const u=mkUnit(pool[k%pool.length],1,sp.x,sp.y);u.hp=uMaxHp(u);u.task={k:'amove',x:c.x,y:c.y}}
 if(n>=4&&!pl){const nr=n>=9?3:n>=6?2:1;const sps=spotsNear({x:sx+.5,y:sy+.5},nr,0);for(const sp of sps){const r=mkUnit(n>=9?'treb':'ram',1,sp.x,sp.y);r.hp=uMaxHp(r);r.task={k:'atk',id:cs.id}}}
 toast(`Wave ${n}: ${count} ${pl?'enemy soldiers':'raiders'} are coming!`,'bad',{x:sx,y:sy});sfx('horn')}
/* called each second; returns true when the mission handles win and loss itself */
function storyTick(force){if(!S||(!running&&!force))return false;if(S.mission){const M=MISS.find(m=>m.id===S.mission.id);return M?M.tick():false}
 if(S.tut){const st=TUT[S.tut.i];if(!st){objBar(null);return false}if(st[2](S.tut)){S.tut.i++;sfx('ready');if(S.tut.i===TUT.length-1)unlock('tut');S.tut.cx=cam.x;S.tut.cy=cam.y;S.tut.cz=cam.z}const cur=TUT[S.tut.i];if(cur)objBar(`<b>Tutorial ${S.tut.i+1}/${TUT.length}</b> · ${cur[0]}`,cur[1]);return false}
 objBar(null);return false}
$('#tutSkip').onclick=()=>{if(S&&S.tut){S.tut=null;objBar(null);toast('Tutorial closed. Have fun!')}else if(S&&S.mission){$('#tutBar').classList.toggle('mini')}};
function showMissions(){$('#missList').innerHTML=MISS.filter(m=>!m.camp).map((m,i)=>`<div class="ach ${missDone[m.id]?'got':''}"><b>${missDone[m.id]?'✅':'⚔'} ${m.n}</b><span>${m.d}</span><button class="big" data-mi="${m.id}" style="margin-top:6px">Play</button></div>`).join('');$('#missScr').hidden=false;
 $('#missList').querySelectorAll('[data-mi]').forEach(b=>b.onclick=()=>MISS.find(m=>m.id===b.dataset.mi).start())}
$('#missBtn').onclick=showMissions;$('#missClose').onclick=()=>{$('#missScr').hidden=true};$('#tutBtn').onclick=startTutorial;try{if(!localStorage.getItem('boc-ach')&&!localStorage.getItem('boc-career'))$('#tutBtn').classList.add('hint')}catch(e){}
