
/* ---------- pass-and-play: two players share one phone, taking timed turns ---------- */
function hotSetup(){SETUP.hot=1;return;if(!S||!(SETUP.hot===2)||S.spectate||S.mission||S.tut||S.daily||S.conq)return;const p2=P[1];if(!p2)return;
 P[0].hid=1;p2.hid=2;p2.ai=null;p2.team=null;P[0].team=P[0].team==null?null:P[0].team;S.hot={len:SETUP.hotT||60,left:SETUP.hotT||60,cur:1,exp:{},turn:1};
 toast(`Pass-and-play: Player 1 (${P[0].civN}) goes first. Turns last ${S.hot.len} seconds.`,'good')}
function swapSlots(a,b){if(a===b)return;const sw=v=>v===a?b:v===b?a:v;[P[a],P[b]]=[P[b],P[a]];P[a].i=a;P[b].i=b;
 for(const u of units){u.o=sw(u.o);if(u.task&&u.task.o!=null)u.task.o=sw(u.task.o)}for(const x of blds){x.o=sw(x.o);if(x.capBy!=null)x.capBy=sw(x.capBy)}for(const p of projs)p.o=sw(p.o);
 if(S.sites)for(const s of S.sites){if(s.o>=0)s.o=sw(s.o);if(s.cby>=0)s.cby=sw(s.cby)}
 if(S.truceT){const t=S.truceT.slice();for(let i=0;i<4;i++)for(let j=0;j<4;j++)S.truceT[sw(i)*4+sw(j)]=t[i*4+j]}
 if(typeof overM!=='undefined'&&overM)for(let i=0;i<overM.length;i++)if(overM[i])overM[i]=sw(overM[i]-1)+1;
 [PCOL[a],PCOL[b]]=[PCOL[b],PCOL[a]];sprC.clear();uC.clear();aC.clear();if(typeof farmC!=='undefined')farmC.clear();for(const u of units)u._sp=null;
 for(const k of ['plague','fest','drought']){if(S[k]){const o={};for(const x in S[k])o[sw(+x)]=S[k][x];S[k]=o}}}
function hotTick(dt){if(!S||!S.hot||!running||paused||S.hot.wait)return;S.hot.left-=dt;const el=$('#hotClock');if(el){el.hidden=false;el.textContent=`P${S.hot.cur} · ${Math.max(0,Math.ceil(S.hot.left))}s`;el.classList.toggle('low',S.hot.left<10)}
 if(S.hot.left<=0)hotHandoff()}
function hotHandoff(){const h=S.hot;const nx=h.cur===1?2:1;const slot=P.findIndex(p=>p.hid===nx);if(slot<0){h.left=h.len;return}
 h.exp[h.cur]=Array.from(explored).map(v=>v?1:0).join('');sel=[];placing=null;cmdMode=null;h.wait=1;paused=true;$('#hotScr').hidden=false;$('#hotTitle').textContent=`Player ${nx}'s turn`;
 $('#hotTxt').textContent=`Pass the phone to Player ${nx} (${P[slot].civN}). Player ${h.cur}, no peeking!`;
 $('#hotGo').onclick=()=>{swapSlots(0,slot);const ex=h.exp[nx];if(ex){for(let i=0;i<N;i++)explored[i]=ex.charCodeAt(i)===49?1:0}else explored.fill(0);h.cur=nx;h.left=h.len;h.turn++;h.wait=0;
  try{makeIcons(P[0].style)}catch(e){}if(typeof computeFog==='function')computeFog();terrDirty=true;panelDirty=true;lastSig='';lastAtk=null;const tc=blds.find(b=>b.o===0&&(b.type==='tc'||b.type==='castle'))||units.find(u=>u.o===0);if(tc)centerOn(tc.x+(tc.w||0)/2,tc.y+(tc.h||0)/2);
  {const hc=$('#hudArms');if(hc)hc.style.display='none'}$('#hotScr').hidden=true;paused=false;toast(`Player ${nx}: your turn! ${h.len} seconds.`,'good')}}
function hotEnd(){if(!S.hot)return false;const alive=P.filter(p=>p.hid&&p.alive!==false);if(alive.length===1){const w=alive[0];if(w.i!==0){swapSlots(0,w.i)}endGame(true,`Player ${w.hid} (${w.civN}) wins the pass-and-play match!`);return true}return false}
