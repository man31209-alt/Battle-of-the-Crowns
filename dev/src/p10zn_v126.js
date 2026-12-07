/* ---------- v126: the Robotic age (phase 10), great war machines (one per player), and what they need ---------- */
Object.assign(U,{
 robot:{n:'Combat Robot',hp:260,atk:26,at:'p',rng:8,arm:[8,14],spd:1.5,los:11,cost:{wood:120,gold:160},tm:22,ph:10,tag:'inf',rate:.7,bon:{inf:4,cav:8},gun:1,look:'musketeer',d:'A walking machine with a rifle. Tougher than any soldier and it never tires.'},
 robodog:{n:'Robot Dog',hp:150,atk:10,at:'p',rng:4,arm:[4,10],spd:2.9,los:14,cost:{wood:60,gold:90},tm:14,ph:10,tag:'inf',rate:.5,gun:1,sniff:6,look:'scout',d:'A fast four-legged scout with a light gun. It sees a long way and finds anyone hiding within 6 tiles: troops lying in wait in woods, snipers, spies and assassins.'},
 ugv:{n:'Robot Tank',hp:900,atk:60,at:'p',rng:8,arm:[14,45],spd:2.4,los:11,cost:{wood:200,gold:420},tm:30,ph:10,tag:'sie',rate:1.6,bon:{bld:50,sie:30,inf:4,arc:4},splash:.6,gun:2,look:'bombard',d:'A tank with nobody inside: lighter and faster than a Main Battle Tank, and much quicker to build.'},
 ucav:{n:'Combat Drone',hp:200,atk:34,at:'p',rng:6,arm:[1,6],spd:4.2,los:16,cost:{wood:120,gold:300},tm:24,ph:10,tag:'shp',rate:1.6,bon:{sie:20,bld:20,inf:3,arc:3},nav:1,air:1,gun:2,look:'galley',d:'An armed drone with missiles. It stays up a long time and hunts tanks and guns. It cannot fight other aircraft.'},
 juggernaut:{n:'War Juggernaut',hp:3200,atk:45,at:'p',rng:6,arm:[10,14],spd:.75,los:9,cost:{wood:900,gold:900},tm:120,ph:3,tag:'sie',rate:2.2,bon:{bld:120,inf:6,arc:6},splash:1.2,boss:1,artH:1.7,look:'ram',d:'A rolling fortress of timber and iron with bolt-throwers on every side. Each realm can keep only one. Slow, and it takes an army to stop.'},
 landship:{n:'Land Battleship',hp:7000,atk:120,at:'p',rng:9,arm:[20,60],spd:1,los:11,cost:{wood:1500,gold:2500},tm:150,ph:7,tag:'sie',rate:2.4,bon:{bld:120,sie:50,inf:6,arc:6},splash:1.4,gun:2,boss:1,artH:1.7,look:'bombard',d:'A super-heavy tank the size of a house. Each realm can keep only one. Bring anti-tank guns, bombers and artillery.'},
 titan:{n:'Titan Walker',hp:12000,atk:170,at:'p',rng:10,arm:[24,70],spd:1.3,los:13,cost:{wood:2500,gold:4000},tm:180,ph:10,tag:'sie',rate:1.8,bon:{bld:150,sie:60,inf:8,arc:8,air:20},splash:1.6,gun:1,boss:1,artH:1.9,look:'bombard',d:'A two-legged war machine that towers over the battlefield and shoots at ground and sky alike. Each realm can keep only one.'}});
B.castle.train.push('juggernaut');B.factory.train.push('ugv','landship','titan');B.airfield.train.push('ucav');
{const l=ERA_TRAIN.barracks,last=l[l.length-1][1];l.push([10,last.concat(['robot','robodog'])])}
ERA_CONV.push([7,['juggernaut'],'landship'],[10,['landship'],'titan']);
ERA_NAME.u.bomber=[[10,'Stealth Bomber']];eraNames();
Object.assign(TECH,{
 aitarget:{n:'AI Targeting',ph:10,cost:{food:900,gold:1100},tm:80,ic:'arrow',req:'guided',d:'Gunpowder units +8 attack and +1 range.',fx:m=>{m.gunAtk+=8;m.gunRng=(m.gunRng||0)+1}},
 reactive:{n:'Reactive Armour',ph:10,cost:{food:900,gold:900},tm:80,ic:'brick',req:'composite',d:'Soldiers and machines +3 armour, and +4 against bullets.',fx:m=>{m.arm[0]+=3;m.arm[1]+=4;m.marm=[3,4]}},
 automation:{n:'Automation',ph:10,cost:{wood:800,gold:1100},tm:80,ic:'wheel',req:'computers',d:'Machines do the work: units are built 25% faster and factories earn 30% more.',fx:m=>{m.train+=.25;m.factory=(m.factory||1)*1.3}}});
B.smith.tech.push('aitarget','reactive');B.factory.tech.push('automation');
AIRFUEL.ucav=8100;
const bossHas=p=>units.some(u=>u.o===p.i&&U[u.type]&&U[u.type].boss&&!u.dead)||blds.some(b=>b.o===p.i&&b.queue&&b.queue.some(q=>q.u&&U[q.u]&&U[q.u].boss));
function bossTick(){for(const u of units){const d=U[u.type];if(!d||!d.boss||u.bossT)continue;u.bossT=1;u.r=.62;const p=P[u.o];if(u.o===0)toast('Your '+d.n+' is ready. Nothing on the field is stronger.','good',{x:u.x,y:u.y});else if(p&&isEnemy(0,u.o)&&!S.spectate){toast('Scouts report: the '+p.civN+' have built a '+d.n+'!','bad');sfx('horn');chron(`The ${p.civN} sent a ${d.n} into the field.`)}else if(p&&myTeam(u.o))toast('Your ally the '+p.civN+' has built a '+d.n+'.','good')}}
/* ---------- v126: keep playing after victory, allies that turn, breaking an alliance, a new invader, taking over a fallen rival's town ---------- */
/* --- keep playing: the Victory screen offers it after a win by wiping the rivals out in an ordinary game --- */
/* war is back: time on the hill and Wonder countdowns from the quiet years do not count */
function freeEnd(){if(!S||!S.free)return;S.free=0;if(S.hill)S.hill.t=0;for(const b of blds)if(b.type==='wonder'&&b.wonderT!=null)b.wonderT=S.t}
function freeOk(){return !!S&&!S.mission&&!S.conq&&!S.hot&&!S.hb&&!S.daily&&!S.tut&&!S.spectate&&!S.demo&&!S.editor}
function freeHook(win){const b=$('#freeBtn');if(!b)return;const ok=!!(win&&S&&S.canFree);if(S)S.canFree=0;b.hidden=!ok;b.onclick=freeStart}
function freeStart(){if(!S||running)return;S.free=1;S.freeT=S.t;S.invAt=S.invN?0:S.t+360+Math.floor(Math.random()*240);/* one invader a game */for(const p of P)if(p.ai&&p.alive&&myTeam(p.i)){p.ai.fbAt=S.t+300+Math.floor(Math.random()*600);p.ai.fbW=0}
 $('#end').hidden=true;$('#hud').hidden=false;running=true;paused=false;lastSig='';panelDirty=true;
 toast(allyList().length?'The war is won, but the realm goes on. Allies do not always stay friends, and you can break an alliance yourself on the Allies screen.':'The realm is yours. Play on for as long as you like.','good');try{save()}catch(e){}}
{for(const id of ['#againBtn','#endTitleBtn']){const b=$(id);if(b)b.addEventListener('click',()=>{const f=$('#freeBtn');if(f&&!f.hidden&&S&&S.wonId)try{const d=JSON.parse(localStorage.getItem('boc-save2')||'null');if(d&&d.S&&d.S.wonId===S.wonId)localStorage.removeItem('boc-save2')/* only the checkpoint this victory wrote */}catch(e){}})}}/* v127: leaving a victory you could have played on from ends the match */
/* --- an ally may turn on you once the common enemy is gone; you get a warning and a chance to mend things first --- */
function freeAllyTick(){const ma=armyOf(0);for(const p of P){const ai=p.ai;if(!ai||!p.i||!p.alive||!myTeam(p.i))continue;if(ai.fbAt==null){ai.fbAt=S.t+300+Math.floor(Math.random()*600);ai.fbW=0}
  const ta=armyOf(p.i),loyal=chatOp(p)>=(ai.vassal?35:60)&&ma>=ta*.8;
  if(ai.fbW){if(S.t<ai.fbW)continue;ai.fbW=0;if(loyal){ai.fbAt=S.t+420+Math.floor(Math.random()*300);toast('The '+p.civN+' think better of it. The alliance holds.','good');continue}
   leaveTeam(p.i);freeEnd();chatAdd(p,-40);ai.fbAt=null;toast('Betrayed! The '+p.civN+' have turned on you.','bad');sfx('lose');chron(`With the war won, the ${p.civN} broke their oath and turned on us.`,true);(chatLog[p.i]||(chatLog[p.i]=[])).push(['them','One crown is enough for this land, and it will be mine.']);return}
  if(S.t<ai.fbAt)continue;if(loyal){ai.fbAt=S.t+420+Math.floor(Math.random()*300);continue}
  ai.fbW=S.t+90;toast(leaderName(p)+' of the '+p.civN+' eyes your crown: “The war is over. Why should I share what we won?” Send gifts and keep your army nearly as big as theirs, or the alliance will not last.','bad');(chatLog[p.i]||(chatLog[p.i]=[])).push(['them','The war is over. Why should I share what we won?']);return}}
/* --- you can turn on an ally: a Break alliance button on each ally's card (tap twice) --- */
let breakArm=0;
function breakAlly(i){const p=P[i];if(!p||!p.alive||!myTeam(i)||!i)return false;leaveTeam(i);freeEnd();if(p.ai){chatAdd(p,-70);p.ai.vassal=0;p.ai.fbAt=null;p.ai.fbW=0}
 for(const q of P)if(q.ai&&q.i!==i&&q.alive&&myTeam(q.i))chatAdd(q,-15);/* the others trust you less */
 toast('You have broken your alliance with the '+p.civN+'. They are your enemy now.','bad');sfx('horn');chron(`We broke our oath to the ${p.civN} and made war on them.`,true);return true}
{const s0=showAllies;showAllies=function(){s0();const root=$('#allyList');if(!root||!freeOk())return;const al=allyList(),cards=root.querySelectorAll('.ach.got');
 al.forEach((p,k)=>{const c=cards[k];if(!c||!p.ai)return;const r=document.createElement('div');r.className='row';const b=document.createElement('button');b.className='seg1';b.dataset.brk=p.i;b.style.borderColor='#a03020';b.textContent=breakArm===p.i?'Sure? Tap again to make war on them':'Break alliance';
  b.onclick=()=>{if(breakArm!==p.i){breakArm=p.i;showAllies();return}breakArm=0;if(breakAlly(p.i)){$('#allyScr').hidden=true;paused=false}};r.appendChild(b);c.appendChild(r)});
 /* a gift from this screen warms an ally a little, as a gift in chat does */root.querySelectorAll('[data-gift]').forEach(b=>{const f=b.onclick;b.onclick=()=>{const [i,r]=b.dataset.gift.split(':');const q=P[+i];if(q&&q.ai&&P[0].res[r]>=100)chatAdd(q,5);f()}})};
 const c0=$('#allyClose').onclick;$('#allyClose').onclick=()=>{breakArm=0;c0()}}
/* --- a new invader: some minutes into free play a fresh power settles at the far edge of the map --- */
function invSpot(){let best=null,bs=-1;const mine=blds.filter(b=>!B[b.type].flat&&!B[b.type].wall);for(let y=8;y<H-12;y+=3)for(let x=8;x<W-12;x+=3){if(S.space&&wAt(x,y)!==0)continue;/* v131: the invader lands on Earth */let ok=true;for(let yy=y-2;yy<y+7&&ok;yy++)for(let xx=x-2;xx<x+7;xx++){const i=yy*W+xx;if(ter[i]||occ[i]||block[i]||resT[i]){ok=false;break}}if(!ok)continue;
  let d=1e9;for(const b of mine){const q=Math.hypot(b.x-x,b.y-y);if(q<d)d=q}if(d<22)continue;const s=Math.min(d,60)+Math.random()*4;if(s>bs){bs=s;best={x,y}}}return best}
function invade(){const slot=P.find(p=>p.i&&!p.alive&&!myTeam(p.i)&&p.ai);if(!slot)return false;const sp=invSpot();if(!sp)return false;const i=slot.i,used=P.filter(p=>p.alive).map(p=>p.civ),pool=CKEYS.filter(k=>used.indexOf(k)<0&&k!==slot.civ),civ=pool.length?pool[Math.floor(Math.random()*pool.length)]:slot.civ;
 const p=newPlayer(i,civ,'std');P[i]=p;p.team=40+i+Math.floor(S.t);aiInit(p,S.diff);const k=p.phase=Math.max(0,Math.min(PHASE.length-1,P[0].phase));recomputeMods(p);p.res.food+=k*400+600;p.res.wood+=k*400+600;p.res.gold+=k*400+600;p.res.stone+=k*200+300;if(k>=7)p.res.oil=400;eraShift(p);
 const tc=mkBld('tc',i,sp.x,sp.y,true);for(let n=0;n<8;n++){const f=freeAround(tc);if(f)mkUnit('villager',i,f.x,f.y)}if(typeof quickTown==='function')quickTown(p,S.diff<1);/* no great machine for an invader on Easy */
 /* v127: the invader plays by the game's rules: a castle in Last Castle, a king in Regicide */{const vm=vmode();if(vm==='castle'&&!blds.some(b=>b.o===i&&b.type==='castle')){let done=false;for(let r=5;r<30&&!done;r++)for(let q=0;q<24&&!done;q++){const a=q/24*6.283,x=Math.round(tc.x+2+Math.cos(a)*r-2),y=Math.round(tc.y+2+Math.sin(a)*r-2);if(freeRect(x-1,y-1,6,6)){mkBld('castle',i,x,y,true);done=true}}if(!done){clearRect(tc.x+8,tc.y+2,4);if(freeRect(tc.x+6,tc.y,4,4))mkBld('castle',i,tc.x+6,tc.y,true)}}
  if(vm==='regicide'){const f=freeAround(tc);if(f){const kg=mkUnit('king',i,f.x,f.y);if(kg){kg.hp=uMaxHp(kg);p.king=kg.id}}}}
 const n=Math.max(8,Math.min(26,Math.round(armyOf(0)*.6))),kinds=['spear','archer','knight','spear','archer','manatarms'];for(let q=0;q<n;q++){const f=freeAround(tc);if(!f)break;const t=eraType(p,kinds[q%kinds.length]);if(U[t])mkUnit(t,i,f.x,f.y)}
 for(const b of blds)if(b.o===i)b.hp=bMaxHp(b);for(const u of units)if(u.o===i)u.hp=uMaxHp(u);calcPop(p);freeEnd();terrDirty=true;if(typeof computeFog==='function')computeFog();if(vmode()!=='castle'||blds.some(b=>b.o===i&&b.type==='castle'))S.invN=(S.invN||0)+1;/* an invader that could not found its castle does not use up the one invasion */
 toast('A new power has arrived: the '+p.civN+' have settled at the edge of the map and mean to take your crown.','bad',{x:sp.x+2,y:sp.y+2});pings.push({x:sp.x+2,y:sp.y+2,t:S.t});sfx('horn');chron(`A new people, the ${p.civN}, came to our lands in arms.`,true);$('#chatBtn').hidden=!chatLeaders().length;return true}
/* --- runs from the tick%20===3 block: every test in here must be 3 mod 20 --- */
function v126Tick(){if(!S||!running)return;bossTick();if(!S.free)return;
 if(P.some(p=>p.i&&p.alive&&isEnemy(0,p.i))){freeEnd();return}/* there is an enemy again: an ordinary war, which can be won again */
 if(S.tick%200===3)freeAllyTick();if(S.free&&S.invAt&&S.t>=S.invAt&&S.tick%100===3){S.invAt=invade()?0:S.t+120}}
/* --- a fallen rival's town passes to whoever beat them --- */
function noteFoe(t,ao,key){if(ao>=0&&t.o>=0&&t.o!==ao&&S&&isEnemy(ao,t.o)){(S.lh||(S.lh={}))[t.o]=ao;if(key)(S.lk||(S.lk={}))[t.o]=ao}}
/* the decisive blow: whoever destroys or captures a town centre, castle or wonder, or kills a builder or the king, is remembered ahead of the last one to land any hit */
function noteKey(e,by){if(!(by>=0)&&blastBy>=0)by=blastBy;/* killed by a depot blast: credit whoever blew the depot up */if(by==null||!(by>=0)||!S||!(e.o>=0)||e.o===by||!isEnemy(by,e.o))return;/* only an enemy's blow counts */const p=P[e.o];if(e.k==='b'?(e.type==='tc'||e.type==='castle'||e.type==='wonder'):e.k==='u'&&(canBuild(e)||(p&&p.king===e.id)))(S.lk||(S.lk={}))[e.o]=by}
function takeTown(p){const ok=v=>v!=null&&P[v]&&P[v].alive&&v!==p.i&&isEnemy(v,p.i);let v=S&&S.lk?S.lk[p.i]:null;if(!ok(v))v=S&&S.lh?S.lh[p.i]:null;if(!ok(v))return 0;let n=0;for(const b of blds.slice()){if(b.o!==p.i||b.dead||!(b.built>=1))continue;/* v127: walls, gates, roads and rails pass over too */convert(b,v);b.cp=cpMax(b);if(!B[b.type].nocap)n++}
 if(n&&v===0)toast('The '+p.civN+' are beaten: their '+n+' remaining building'+(n>1?'s are':' is')+' now yours.','good');else if(n&&myTeam(v))toast('Your ally the '+P[v].civN+' takes over what is left of the '+p.civN+'.','good');return n}
/* ---------- woods as cover: foot soldiers beside trees are harder to shoot, and when they stand still nobody sees them until close ---------- */
const woodU=u=>!u.air&&!u.nav&&!u.gar&&isMil(u)&&(ud(u).tag==='inf'||ud(u).tag==='arc');
function woodAt(x,y){let n=0;for(let yy=y-1;yy<=y+1;yy++)for(let xx=x-1;xx<=x+1;xx++){if(xx<0||yy<0||xx>=W||yy>=H)continue;if(resT[yy*W+xx]===1)n++}return n}
const inWood=u=>u.k==='u'&&woodU(u)&&woodAt(u.x|0,u.y|0)>=2;/* v127: where the unit stands now, for a shot that is just landing */
function woodTick(){if(!S||S.editor)return;const hide=!S.hb&&!peace();for(const u of units){if(!woodU(u)){if(u.wd||u.wh){u.wd=0;u.wh=0}continue}u.wd=woodAt(u.x|0,u.y|0)>=2?1:0;
  if(!u.wd||!hide||u.mv||u.wx>S.t||u.task){u.wh=0;continue}
  let seenBy=false;for(const e of units){if(e.gar||!isEnemy(u.o,e.o))continue;const dx=e.x-u.x,dy=e.y-u.y;if(dx>4||dx<-4||dy>4||dy<-4)continue;if(dx*dx+dy*dy<16){seenBy=true;break}}
  if(!seenBy)for(const b of blds){if(!isEnemy(u.o,b.o)||B[b.type].flat||b.built<1)continue;if(rectDist(u.x,u.y,b.x,b.y,b.w,b.h)<5){seenBy=true;break}}
  u.wh=seenBy?0:1}
 /* robot dogs find anyone hiding near them */for(const d of units){const sn=U[d.type]&&U[d.type].sniff;if(!sn||d.gar)continue;for(const e of units){if(!isEnemy(d.o,e.o)||e.gar)continue;const dx=e.x-d.x,dy=e.y-d.y;if(dx>sn||dx<-sn||dy>sn||dy<-sn||dx*dx+dy*dy>sn*sn)continue;if(e.wh){e.wh=0;e.wx=S.t+2}if(e.hid>S.t)e.hid=0;e.nose=S.t+2;/* v130: nor do nets or an ambush hide them from it */if(e.type==='sniper'||e.type==='spy'||U[e.type].sneak)e.exposed=Math.max(e.exposed||0,S.t+2)}}}
function V126DRAW(cull,showAll){if(!S||S.editor)return;/* a great machine carries its name and a wide health bar */for(const u of units){const d=U[u.type];if(!d||!d.boss||u.gar)continue;if(u.o!==0&&!showAll&&!vis[(u.y|0)*W+(u.x|0)])continue;const p=PJ(u.x,u.y,0);if(!cull(p[0],p[1],60))continue;const w=46,f=Math.max(0,u.hp/uMaxHp(u)),y=p[1]-78;ctx.fillStyle='rgba(20,14,8,.85)';ctx.fillRect(p[0]-w/2-1,y-1,w+2,6);ctx.fillStyle=f>.5?'#6ad060':f>.25?'#e8c040':'#e05040';ctx.fillRect(p[0]-w/2,y,w*f,4);ctx.font='700 9px system-ui,sans-serif';ctx.textAlign='center';ctx.lineWidth=2.5;ctx.strokeStyle='rgba(20,14,8,.85)';ctx.strokeText(d.n,p[0],y-4);ctx.fillStyle=PCOL[u.o]||'#f6ecd5';ctx.fillText(d.n,p[0],y-4);ctx.textAlign='left'}for(const u of units){if(!u.wd||u.gar||(u.o!==0&&!S.spectate))continue;const p=PJ(u.x,u.y,0);if(!cull(p[0],p[1],30))continue;const x=p[0]+7,y=p[1]-34;ctx.fillStyle=u.wh?'#4c9a3c':'#8fb070';ctx.strokeStyle='rgba(20,30,10,.8)';ctx.lineWidth=.8;ctx.beginPath();ctx.ellipse(x,y,3.4,2,-.6,0,7);ctx.fill();ctx.stroke()}}
/* ---------- propaganda: a transport plane drops leaflets and a few enemy foot soldiers change sides ---------- */
const NOREAD={robot:1,robodog:1};
function leafOk(e){const d=ud(e);return groundU(e)&&isMil(e)&&(d.tag==='inf'||d.tag==='arc')&&!d.hero&&!d.boss&&!NOREAD[e.type]&&e.type!=='king'&&!(P[e.o]&&P[e.o].king===e.id)&&!steady(e)&&!(e.leafT>S.t)}
function leafletHit(r,u){const o=u.o,c=[];for(const e of units){if(!isEnemy(o,e.o)||Math.hypot(e.x-r.x,e.y-r.y)>3.5||!leafOk(e))continue;c.push(e)}c.sort((a,b)=>a.hp/uMaxHp(a)-b.hp/uMaxHp(b));const got=c.slice(0,3);
 for(let k=0;k<10;k++)fx.push({k:'ring',x:r.x+(Math.random()-.5)*5,y:r.y+(Math.random()-.5)*5,t:-k*.08,life:.7,c:'#f6f2e2'});
 const hit0=got.filter(e=>e.o===0).length;for(const e of got){const from=e.o;e.leafT=S.t+120;giveUnit.t=S.t;/* no 'handed over' note */giveUnit(e,o);e.stance='agg';if(P[from]&&P[from].ai&&P[from].ai.waves)P[from].ai.waves.delete(e.id)}
 if(o===0)toast(got.length?got.length+' enemy soldier'+(got.length>1?'s have':' has')+' come over to your side.':'The leaflets changed nobody\'s mind: only foot soldiers away from their leaders can be turned.',got.length?'good':'bad',{x:r.x,y:r.y});
 else if(hit0)toast('Enemy leaflets! '+hit0+' of your soldiers '+(hit0>1?'have':'has')+' gone over to the '+P[o].civN+'. A hero or banner nearby keeps men loyal.','bad',{x:r.x,y:r.y});return got.length}
/* ---------- keyboard: comma selects the whole army, I the idle soldiers (the Army button does both by tap and hold) ---------- */
addEventListener('keydown',e=>{if(!running||paused||!S||S.editor||e.ctrlKey||e.metaKey||e.altKey)return;const t=e.target&&e.target.tagName;if(t==='INPUT'||t==='TEXTAREA')return;const k=e.key.toLowerCase();
 if(k===','){const a=units.filter(u=>u.o===0&&isMil(u)&&!u.gar);if(!a.length){toast('You have no army yet');return}sel=a.map(u=>u.id).slice(0,80);panelDirty=true;lastSig=''}
 else if(k==='i'){const a=units.filter(u=>u.o===0&&isMil(u)&&!u.gar&&!u.task);if(!a.length){toast('No idle soldiers');return}sel=a.map(u=>u.id).slice(0,80);panelDirty=true;lastSig='';toast(`${a.length} idle soldier${a.length>1?'s':''} selected`)}});
