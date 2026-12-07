/* ---------- v126: keep playing after victory, allies that turn, breaking an alliance, a new invader, taking over a fallen rival's town ---------- */
/* --- keep playing: the Victory screen offers it after a win by wiping the rivals out in an ordinary game --- */
function freeOk(){return !!S&&!S.mission&&!S.conq&&!S.hot&&!S.hb&&!S.daily&&!S.tut&&!S.spectate&&!S.demo&&!S.editor}
function freeHook(win){const b=$('#freeBtn');if(!b)return;const ok=!!(win&&S&&S.canFree);if(S)S.canFree=0;b.hidden=!ok;b.onclick=freeStart}
function freeStart(){if(!S||running)return;S.free=1;S.freeT=S.t;S.invAt=S.t+360+Math.floor(Math.random()*240);for(const p of P)if(p.ai&&p.alive&&myTeam(p.i)){p.ai.fbAt=S.t+300+Math.floor(Math.random()*600);p.ai.fbW=0}
 $('#end').hidden=true;$('#hud').hidden=false;running=true;paused=false;lastSig='';panelDirty=true;
 toast(allyList().length?'The war is won, but the realm goes on. Allies do not always stay friends, and you can break an alliance yourself on the Allies screen.':'The realm is yours. Play on for as long as you like.','good');try{save()}catch(e){}}
/* --- an ally may turn on you once the common enemy is gone; you get a warning and a chance to mend things first --- */
function freeAllyTick(){const ma=armyOf(0);for(const p of P){const ai=p.ai;if(!ai||!p.i||!p.alive||!myTeam(p.i))continue;if(ai.fbAt==null){ai.fbAt=S.t+300+Math.floor(Math.random()*600);ai.fbW=0}
  const ta=armyOf(p.i),loyal=chatOp(p)>=(ai.vassal?35:60)&&ma>=ta*.8;
  if(ai.fbW){if(S.t<ai.fbW)continue;ai.fbW=0;if(loyal){ai.fbAt=S.t+420+Math.floor(Math.random()*300);toast('The '+p.civN+' think better of it. The alliance holds.','good');continue}
   leaveTeam(p.i);chatAdd(p,-40);ai.fbAt=null;toast('Betrayed! The '+p.civN+' have turned on you.','bad');sfx('lose');chron(`With the war won, the ${p.civN} broke their oath and turned on us.`,true);(chatLog[p.i]||(chatLog[p.i]=[])).push(['them','One crown is enough for this land, and it will be mine.']);return}
  if(S.t<ai.fbAt)continue;if(loyal){ai.fbAt=S.t+420+Math.floor(Math.random()*300);continue}
  ai.fbW=S.t+90;toast(leaderName(p)+' of the '+p.civN+' eyes your crown: “The war is over. Why should I share what we won?” Send gifts or raise a bigger army, or the alliance will not last.','bad');(chatLog[p.i]||(chatLog[p.i]=[])).push(['them','The war is over. Why should I share what we won?']);return}}
/* --- you can turn on an ally: a Break alliance button on each ally's card (tap twice) --- */
let breakArm=0;
function breakAlly(i){const p=P[i];if(!p||!p.alive||!myTeam(i)||!i)return false;leaveTeam(i);if(p.ai){chatAdd(p,-70);p.ai.vassal=0;p.ai.fbAt=null;p.ai.fbW=0}
 for(const q of P)if(q.ai&&q.i!==i&&q.alive&&myTeam(q.i))chatAdd(q,-15);/* the others trust you less */
 toast('You have broken your alliance with the '+p.civN+'. They are your enemy now.','bad');sfx('horn');chron(`We broke our oath to the ${p.civN} and made war on them.`,true);return true}
{const s0=showAllies;showAllies=function(){s0();const root=$('#allyList');if(!root||!freeOk())return;const al=allyList(),cards=root.querySelectorAll('.ach.got');
 al.forEach((p,k)=>{const c=cards[k];if(!c||!p.ai)return;const r=document.createElement('div');r.className='row';const b=document.createElement('button');b.className='seg1';b.dataset.brk=p.i;b.style.borderColor='#a03020';b.textContent=breakArm===p.i?'Sure? Tap again to make war on them':'Break alliance';
  b.onclick=()=>{if(breakArm!==p.i){breakArm=p.i;showAllies();return}breakArm=0;if(breakAlly(p.i)){$('#allyScr').hidden=true;paused=false}};r.appendChild(b);c.appendChild(r)});
 /* a gift from this screen warms an ally a little, as a gift in chat does */root.querySelectorAll('[data-gift]').forEach(b=>{const f=b.onclick;b.onclick=()=>{const [i,r]=b.dataset.gift.split(':');const q=P[+i];if(q&&q.ai&&P[0].res[r]>=100)chatAdd(q,5);f()}})};
 const c0=$('#allyClose').onclick;$('#allyClose').onclick=()=>{breakArm=0;c0()}}
/* --- a new invader: some minutes into free play a fresh power settles at the far edge of the map --- */
function invSpot(){let best=null,bs=-1;const mine=blds.filter(b=>!B[b.type].flat&&!B[b.type].wall);for(let y=8;y<H-12;y+=3)for(let x=8;x<W-12;x+=3){let ok=true;for(let yy=y-2;yy<y+7&&ok;yy++)for(let xx=x-2;xx<x+7;xx++){const i=yy*W+xx;if(ter[i]||occ[i]||block[i]||resT[i]){ok=false;break}}if(!ok)continue;
  let d=1e9;for(const b of mine){const q=Math.hypot(b.x-x,b.y-y);if(q<d)d=q}if(d<22)continue;const s=Math.min(d,60)+Math.random()*4;if(s>bs){bs=s;best={x,y}}}return best}
function invade(){const slot=P.find(p=>p.i&&!p.alive&&!myTeam(p.i)&&p.ai);if(!slot)return false;const sp=invSpot();if(!sp)return false;const i=slot.i,used=P.filter(p=>p.alive).map(p=>p.civ),pool=CKEYS.filter(k=>used.indexOf(k)<0&&k!==slot.civ),civ=pool.length?pool[Math.floor(Math.random()*pool.length)]:slot.civ;
 const p=newPlayer(i,civ,'std');P[i]=p;p.team=40+i+Math.floor(S.t);aiInit(p,S.diff);const k=p.phase=Math.max(0,Math.min(PHASE.length-1,P[0].phase));recomputeMods(p);p.res.food+=k*400+600;p.res.wood+=k*400+600;p.res.gold+=k*400+600;p.res.stone+=k*200+300;if(k>=7)p.res.oil=400;eraShift(p);
 const tc=mkBld('tc',i,sp.x,sp.y,true);for(let n=0;n<8;n++){const f=freeAround(tc);if(f)mkUnit('villager',i,f.x,f.y)}if(typeof quickTown==='function')quickTown(p);
 const n=Math.max(8,Math.min(26,Math.round(armyOf(0)*.6))),kinds=['spear','archer','knight','spear','archer','manatarms'];for(let q=0;q<n;q++){const f=freeAround(tc);if(!f)break;const t=eraType(p,kinds[q%kinds.length]);if(U[t])mkUnit(t,i,f.x,f.y)}
 for(const b of blds)if(b.o===i)b.hp=bMaxHp(b);for(const u of units)if(u.o===i)u.hp=uMaxHp(u);calcPop(p);terrDirty=true;if(typeof computeFog==='function')computeFog();S.invN=(S.invN||0)+1;
 toast('A new power has arrived: the '+p.civN+' have settled at the edge of the map and mean to take your crown.','bad',{x:sp.x+2,y:sp.y+2});pings.push({x:sp.x+2,y:sp.y+2,t:S.t});sfx('horn');chron(`A new people, the ${p.civN}, came to our lands in arms.`,true);$('#chatBtn').hidden=!chatLeaders().length;return true}
/* --- runs from the tick%20===3 block: every test in here must be 3 mod 20 --- */
function v126Tick(){if(!S||!running||!S.free)return;
 if(P.some(p=>p.i&&p.alive&&isEnemy(0,p.i))){S.free=0;return}/* there is an enemy again: an ordinary war, which can be won again */
 if(S.tick%200===3)freeAllyTick();if(S.free&&S.invAt&&S.t>=S.invAt&&S.tick%100===3){S.invAt=invade()?0:S.t+120}}
/* --- a fallen rival's town passes to whoever beat them --- */
function noteFoe(t,ao){if(ao>=0&&t.o>=0&&t.o!==ao&&S)(S.lh||(S.lh={}))[t.o]=ao}
function takeTown(p){const v=S&&S.lh?S.lh[p.i]:null;if(v==null||!P[v]||!P[v].alive||v===p.i||!isEnemy(v,p.i))return 0;let n=0;for(const b of blds.slice()){if(b.o!==p.i||b.dead||!capturable(b))continue;convert(b,v);b.cp=cpMax(b);n++}
 if(n&&v===0)toast('The '+p.civN+' are beaten: their '+n+' remaining building'+(n>1?'s are':' is')+' now yours.','good');else if(n&&myTeam(v))toast('Your ally the '+P[v].civN+' takes over what is left of the '+p.civN+'.','good');return n}
