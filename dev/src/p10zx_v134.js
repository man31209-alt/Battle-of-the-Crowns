/* ================= v134 ================= */
/* Victory gardens, Scrap Yard, sacred sites, Fish Pond, Brickworks, Guildhall and master villagers, Border Posts, Sound Mirror.
   State lives in S.v134: has (what each player owns, rebuilt every second), sites (sacred sites: x, y, k kind, o holder, c contested),
   vg (the gardens message was shown). Per unit: g34k/g34t (a villager's trade and when he took it up), x34s (sent to hold a site).
   Per building: x34t (scrap yard timer), x34w (a post or mirror that has just given its warning).
   v134Tick runs once a second from the S.tick%20===3 block; ai134 with the other computer steps, every five seconds. */
function v34(){const v=S.v134||(S.v134={});if(!v.has)v.has={};if(!Array.isArray(v.sites))v.sites=[];return v}
const has34=(o,k)=>(S&&S.v134&&S.v134.has&&S.v134.has[o]&&S.v134.has[o][k])||0;
const POND34=3,MASTER34=150,SITE34={heal:['Healing Stones','your soldiers slowly heal wherever they are'],gold:['Shrine of Fortune','a steady income of gold'],lore:['Circle of the Wise','research is 15% faster']};
const TRADE34={berry:'forager',farm:'farmer',wood:'lumberjack',gold:'gold miner',stone:'stone miner',hunt:'hunter',fish:'fisher',iron:'iron miner',horse:'horse catcher',build:'builder'};
const isMaster34=u=>!!(u&&u.g34k&&has34(u.o,'guildhall')&&S.t-(u.g34t||0)>=MASTER34);
const earth34=(x,y)=>!(S.space&&typeof wAt==='function'&&wAt(x,y)!==0);

Object.assign(B,{
 fishpond:{n:'Fish Pond',w:2,h:2,hp:500,cost:{wood:120},tm:28,ph:1,los:3,pond:1,d:'A dug pond stocked with carp. It gives a steady trickle of food with nobody working it, wherever you build it: good for a town far from sea or river. Three ponds for each Town Centre.'},
 brickworks:{n:'Brickworks',w:3,h:3,hp:1300,cost:{wood:200,stone:100},tm:45,ph:2,los:5,d:'Fires your own bricks. Every time a building or a piece of wall is finished, a fifth of the stone it cost comes back to you, and your villagers repair half as fast again. One is enough.'},
 guildhall:{n:'Guildhall',w:3,h:3,hp:1600,cost:{wood:250,gold:150},tm:50,ph:2,los:6,d:'The home of the trades. A villager who stays at one job for two and a half minutes becomes a master of it and works a fifth faster. Put him to another trade and he starts again as a learner. One is enough.'},
 scrapyard:{n:'Scrap Yard',w:3,h:3,hp:1400,cost:{wood:200,gold:100},tm:40,ph:7,los:6,d:'Breaks up wrecked vehicles lying within 13 tiles, yours or the enemy\'s, and turns each one into iron. The town\'s scrap drive brings in a trickle of iron as well.'},
 borderpost:{n:'Border Post',w:1,h:1,hp:250,cost:{wood:30},tm:6,ph:1,los:6,any:1,nocap:1,bp:1,d:'A striped post to mark the edge of your land: build it anywhere. You are warned the moment foreign soldiers pass within 5 tiles. A leader you have a treaty or pact with pays for it if his men cross.'},
 soundmirror:{n:'Sound Mirror',w:2,h:2,hp:1200,cost:{stone:250,gold:100},tm:40,ph:7,los:5,snd:1,d:'A concrete dish that hears engines in the sky. Enemy aircraft within 32 tiles are heard, and shown to you, long before anyone could see them.'}});
BUILD_TABS.eco.splice(BUILD_TABS.eco.indexOf('palace')+1,0,'fishpond','brickworks','guildhall','scrapyard');
BUILD_TABS.def.splice(BUILD_TABS.def.indexOf('outpost')+1,0,'borderpost');BUILD_TABS.def.unshift('soundmirror');

/* ---- where things may be built: three ponds a town, nothing on a sacred site ---- */
function why34(t,x,y,o){const d=B[t];if(d.pond){const n=blds.filter(b=>b.o===o&&b.type==='fishpond'&&!b.dead).length,tc=Math.max(1,blds.filter(b=>b.o===o&&b.type==='tc'&&!b.dead).length);if(n>=POND34*tc)return 'each Town Centre can keep only three fish ponds'}
 const v=S&&S.v134;if(v&&v.sites)for(const s of v.sites)if(rectDist(s.x+.5,s.y+.5,x,y,d.w,d.h)<2.2)return 'this is a sacred site: nothing may be built on it';return ''}
{const c0=v120Place;v120Place=function(t,x,y,o){if(why34(t,x,y,o))return false;return c0(t,x,y,o)};const w0=v120Why;v120Why=function(t,x,y){return why34(t,x,y,0)||w0(t,x,y)}}

/* ---- Guildhall: masters of a trade; Brickworks: stone back and quicker repairs ---- */
function trade34(u,k){if(ud(u).tag!=='vil')return 1;if(u.g34k!==k){u.g34k=k;u.g34t=S.t;return 1}return isMaster34(u)?1.2:1}
{const g0=gRate;gRate=function(u,k){return g0(u,k)*trade34(u,k)};
 const d0=doBuild;doBuild=function(u,t,dt){const b=ents.get(t.id);if(b&&!b.dead&&b.o===u.o&&(rectDist(u.x,u.y,b.x,b.y,b.w,b.h)<=.85||/* a wall in the water is worked from its shore spot */(seaWallT(b.type)&&seaB(b)&&t.spId===b.id&&t.sp&&Math.hypot(u.x-t.sp.x,u.y-t.sp.y)<.9))){let m=trade34(u,'build');if(b.built>=1&&has34(u.o,'brickworks'))m*=1.5;dt*=m}return d0(u,t,dt)};
 const o0=onBuilt;onBuilt=function(b,silent){o0(b,silent);if(!silent&&b.o>=0&&P[b.o]&&has34(b.o,'brickworks')){const c34=seaCost(b.type,b.x,b.y),st=c34&&c34.stone;/* what was really charged: a wall in the water costs double */if(st>0)P[b.o].res.stone+=st*.2}};
 const t0=unitTitle;unitTitle=function(u){const s=t0(u);const k=u.task&&u.task.k;return u.o===0&&k&&isMaster34(u)&&ud(u).tag==='vil'&&!u.nm&&(k==='build'?u.g34k==='build':(k==='gather'||k==='field'||k==='hunt')&&u.g34k!=='build')?'Master '+s:s}}

/* ---- once a second: who owns what; ponds, gardens and the scrap drive ---- */
function has34Tick(v){const h={};for(const b of blds){if(b.dead||b.built<1||b.o<0)continue;const t=b.type;if(t==='brickworks'||t==='guildhall'||t==='scrapyard'||t==='fishpond'||t==='house'||t==='tc'){if((t==='house'||t==='fishpond')&&!earth34(b.x,b.y))continue;const q=h[b.o]||(h[b.o]={});q[t]=(q[t]||0)+1}}v.has=h}
function econ34Tick(v){for(const p of P){if(!p||p.alive===false)continue;const h=v.has[p.i];if(!h)continue;
  if(h.fishpond)p.res.food+=.2*Math.min(h.fishpond,POND34*Math.max(1,h.tc||0));
  if(p.phase>=7&&h.house){p.res.food+=.05*h.house;if(p.i===0&&!p.ai&&!v.vg){v.vg=1;toast('Victory gardens: every house now grows a little food of its own.','good')}}
  if(h.scrapyard)p.res.iron=(p.res.iron||0)+.05}}
function scrap34Tick(v){const W3=typeof v30==='function'?v30():null;if(!W3||!W3.wrecks.length)return;for(const b of blds){if(b.type!=='scrapyard'||b.dead||b.built<1||(b.x34t||0)>S.t)continue;let best=null,bd=13;const cx=bcx(b),cy=bcy(b);for(const w of W3.wrecks){if(w.by)continue;const d=Math.hypot(w.x-cx,w.y-cy);if(d<bd){bd=d;best=w}}if(!best)continue;
  W3.wrecks.splice(W3.wrecks.indexOf(best),1);b.x34t=S.t+6;const p=P[b.o];p.res.iron=(p.res.iron||0)+25;fx.push({k:'smoke',x:best.x,y:best.y,t:0,life:1,s:.8});if(b.o===0&&!p.ai&&!(v.scT>S.t)){v.scT=S.t+45;toast('The scrap yard has broken up a wreck: 25 iron.','good',{x:best.x,y:best.y})}}}

/* ---- Border Posts ---- */
function border34Tick(v){for(const b of blds){if(!B[b.type].bp||b.dead||b.built<1||(b.x34w||0)>S.t)continue;const cx=b.x+.5,cy=b.y+.5;let e=null,n=0;for(const u of units){if(u.o<0||u.o===b.o||u.dead||u.gar||!isSold33(u)||allied33(b.o,u.o))continue;if(Math.abs(u.x-cx)>5||Math.abs(u.y-cy)>5||Math.hypot(u.x-cx,u.y-cy)>5)continue;if(U[u.type].sneak&&!(u.exposed>S.t)||u.hid>S.t)continue;n++;if(!e)e=u}
  if(!e)continue;b.x34w=S.t+45;const war=isEnemy(b.o,e.o),at={x:e.x,y:e.y},po=P[b.o],pe=P[e.o];
  if(b.o===0&&!po.ai){let msg=`Border post: soldiers of the ${pe.civN} have crossed our border ${where(e.x,e.y)}.`;if(!war&&pe.ai){const g=Math.min(25,Math.floor(Math.max(0,pe.res.gold)));if(g>0){pe.res.gold-=g;po.res.gold+=g;msg+=` We are at peace with them, so their leader sends ${g} gold in apology.`}}toast(msg,war?'bad':'',at);pings.push({x:e.x,y:e.y,t:S.t})}
  else if(po.ai&&po.alive!==false){if(!war){if(e.o===0&&!pe.ai){chatAdd(po,-6);toast(`The ${po.civN} protest: your soldiers have crossed their border post. They think the less of you for it.`,'bad',at)}}
   else if(!peaceO(b.o)){let k=0;for(const u of units){if(k>=6)break;if(u.o!==b.o||u.dead||u.gar||!isSold33(u)||u.task||po.ai.waves&&po.ai.waves.has(u.id))continue;if(Math.hypot(u.x-cx,u.y-cy)>40||!canHitTarget(u,e))continue;u.task={k:'atk',id:e.id,auto:1,def:1};u.path=null;k++}}}}}

/* ---- Sound Mirror ---- */
function sound34Tick(v){const E=V();for(const b of blds){if(!B[b.type].snd||b.dead||b.built<1)continue;const cx=bcx(b),cy=bcy(b);let heard=null;for(const e of units){if(!e.air||e.gnd||e.dead||!isEnemy(b.o,e.o))continue;if(Math.abs(e.x-cx)>32||Math.abs(e.y-cy)>32||Math.hypot(e.x-cx,e.y-cy)>32)continue;if(E.eyes.length<90)E.eyes.push({x:e.x,y:e.y,/* v135: wide enough that a fast aircraft stays inside until the next sweep */r:4,until:S.t+1.3,o:b.o,q:1});if(!heard)heard=e}
  if(!heard||(b.x34w||0)>S.t)continue;b.x34w=S.t+40;const p=P[b.o];if(b.o===0&&!p.ai){toast('The sound mirror hears enemy aircraft '+where(heard.x,heard.y)+'.','bad',{x:heard.x,y:heard.y});pings.push({x:heard.x,y:heard.y,t:S.t})}
  else if(p.ai&&!peaceO(b.o)){let k=0;for(const u of units){if(k>=4)break;if(u.o!==b.o||!u.air||u.dead||u.task||!(ud(u).atk>0)||!canHitTarget(u,heard)||Math.hypot(u.x-cx,u.y-cy)>46)continue;u.task={k:'atk',id:heard.id,auto:1,def:1};u.path=null;k++}}}}

/* ---- sacred sites ---- */
function siteGen(v){if(S.mission||S.tut||S.editor||S.hb){v.siteDone=1;return}const tcs=blds.filter(b=>b.type==='tc'||b.type==='castle');/* a nomad start has no town yet: wait for the first one */if(!tcs.length){if(S.t>600)v.siteDone=1;return}v.siteDone=1;const lc=landComp(),home=new Set(tcs.map(t=>lc[(t.y+t.h)*W+t.x+1]||lc[(t.y-1)*W+t.x+1]));
 const want={s:2,m:3,l:4}[String(S.size||'m')[0]]||3,kinds=['heal','gold','lore'],k0=(Math.random()*3)|0;
 const ok=(x,y)=>{for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const i=(y+dy)*W+x+dx;if(ter[i]!==0&&ter[i]!==3||block[i]||occ[i]||resT[i])return false}return earth34(x,y)&&home.has(lc[y*W+x])};
 for(let far=18;far>=12&&v.sites.length<want;far-=3)for(let k=0;k<500&&v.sites.length<want;k++){const x=6+((Math.random()*(W-12))|0),y=6+((Math.random()*(H-12))|0);if(!ok(x,y))continue;if(tcs.some(t=>Math.hypot(t.x+2-x,t.y+2-y)<far)||v.sites.some(s=>Math.hypot(s.x-x,s.y-y)<far))continue;v.sites.push({x,y,k:kinds[(k0+v.sites.length)%3],o:-1,c:0})}}
function site34Tick(v){for(let i=0;i<v.sites.length;i++){const s=v.sites[i],cx=s.x+.5,cy=s.y+.5,here=[];for(const u of units){if(u.o<0||u.dead||u.gar||!isSold33(u))continue;if(Math.abs(u.x-cx)>3.2||Math.abs(u.y-cy)>3.2||Math.hypot(u.x-cx,u.y-cy)>3.2)continue;if(here.indexOf(u.o)<0)here.push(u.o)}
  const was=s.o;s.c=0;if(!here.length)s.o=-1;else if(here.some(a=>here.some(b=>isEnemy(a,b))))s.c=1;else if(here.indexOf(s.o)<0)s.o=here[0];
  if(s.o!==was){const nm=SITE34[s.k][0],at={x:cx,y:cy};if(s.o===0&&!P[0].ai)toast(`We hold the ${nm}: ${SITE34[s.k][1]} while a soldier of ours stands there.`,'good',at);else if(was===0&&!P[0].ai)toast(s.o>=0?`The ${P[s.o].civN} have taken the ${nm} from us.`:`Nobody guards the ${nm} now: ${s.k==='ruin'?'the help it gave is':'its blessing is'} lost until a soldier returns.`,'bad',at)}
  if(s.o<0||s.c)continue;const p=P[s.o];if(!p||p.alive===false){s.o=-1;continue}
  if(s.k==='gold')p.res.gold+=.4;
  else if(s.k==='heal'){for(const u of units){if(u.o!==s.o||u.dead||u.gar||!isSold33(u))continue;const mx=uMaxHp(u);if(u.hp<mx)u.hp=Math.min(mx,u.hp+Math.max(.2,mx*.004))}}
  else if(s.k==='lore'||s.k==='ruin'){for(const b of blds){if(b.o!==s.o||b.dead||b.built<1||!b.queue||!b.queue.length)continue;/* the research in hand: the head of the queue, or with a University the first research behind a unit in training */const q=b.queue[0].t?b.queue[0]:(typeof univMul==='function'&&univMul(b.o)>1?b.queue.find(z=>z.t):null);if(q&&q.t&&TECH[q.t]&&(q.p||0)<TECH[q.t].tm)q.p=(q.p||0)+(s.k==='ruin'?.2:.15)}}}}

function v134Tick(){if(!S||S.editor)return;const v=v34();if(!v.siteDone&&S.t>.4)siteGen(v);has34Tick(v);econ34Tick(v);scrap34Tick(v);border34Tick(v);sound34Tick(v);if(v.sites.length)site34Tick(v);
 if(!v.sh&&!P[0].ai&&!S.mission)for(const s of v.sites)if(explored[s.y*W+s.x]){v.sh=1;toast('A sacred site. Keep a soldier standing there and its blessing is yours: '+SITE34[s.k][1]+'.','good',{x:s.x+.5,y:s.y+.5});break}
 if(S.tick%100===83)for(const p of P){if(!p||!p.ai||p.alive===false||typeof trHold==='function'&&trHold(p.i))continue;try{ai134(p)}catch(e){if(typeof console!=='undefined')console.error('ai134',e)}}}

/* ---- how computer players use it all ---- */
function ai134(p){const ai=p.ai,o=p.i,a=ai.v134||(ai.v134={n:o});a.n++;const tc=towns33(o)[0];if(!tc)return;const sav=!!ai.saving,cx=bcx(tc),cy=bcy(tc);const cnt=t=>blds.filter(b=>b.o===o&&b.type===t&&!b.dead).length;
 if(a.n%4===1&&!sav){for(const [t,ph,k,max] of [['fishpond',1,1.5,ai.diff>=2?3:2],['brickworks',2,1.7,1],['guildhall',2,1.7,1],['scrapyard',7,1.5,1],['soundmirror',7,1.5,1]]){if(p.phase<ph+(ai.diff>=1?0:1)||cnt(t)>=max)continue;if(t==='fishpond'&&p.res.food>1500)continue;if(aiSpare(p,B[t].cost,k)){/* a crowded town: look a little further out each time no room is found */const f=a.f||(a.f={});if(aiBuild(p,t,cx,cy,t==='fishpond'?4:5,17+Math.min(12,3*(f[t]||0)))){f[t]=0;break}f[t]=(f[t]||0)+1}}}
 /* border posts: one out on each side of the first town */
 if(a.n%6===3&&!sav&&p.phase>=1&&cnt('borderpost')<4&&afford(p,B.borderpost.cost)){const k=(a.bp=(a.bp||0)+1)%4,dx=[1,0,-1,0][k],dy=[0,1,0,-1][k],r=17;aiBuild(p,'borderpost',clamp(cx+dx*r,4,W-5),clamp(cy+dy*r,4,H-5),0,5)}
 /* a few soldiers to hold the nearest sacred site */
 const v=S.v134;if(a.n%8===5&&v&&v.sites.length){let best=-1,bd=60;for(let i=0;i<v.sites.length;i++){const s=v.sites[i];if(s.o===o||s.o>=0&&allied33(o,s.o)||s.k==='ruin'||S.space&&wAt(s.x,s.y)!==wAt(tc.x,tc.y))continue;const d=Math.hypot(s.x-cx,s.y-cy);if(d<bd){bd=d;best=i}}
  if(best>=0){const s=v.sites[best];let n=units.filter(u=>u.o===o&&!u.dead&&u.x34s===best+1).length;if(n<3){const free=units.filter(u=>u.o===o&&!u.dead&&!u.gar&&isSold33(u)&&!u.task&&!u.x34s&&!ud(u).hero&&!(ai.waves&&ai.waves.has(u.id))&&ud(u).tag!=='sie');if(free.length>=6){free.sort((x,y)=>Math.hypot(x.x-s.x,x.y-s.y)-Math.hypot(y.x-s.x,y.y-s.y));for(const u of free){if(n>=3)break;u.x34s=best+1;u.task={k:'move',x:s.x+.5+(n-1)*.9,y:s.y+1.4};u.path=null;u.stance=u.stance||'def';n++}}}}}
 /* the holders stay put unless called away; a man who wandered off is free again */
 if(v)for(const u of units){if(u.o!==o||!u.x34s||u.dead)continue;const s=v.sites[u.x34s-1];if(!s){u.x34s=0;continue}if(!u.task&&Math.hypot(u.x-s.x-.5,u.y-s.y-.5)>3){u.task={k:'move',x:s.x+.5,y:s.y+1.4};u.path=null}}}

/* ---- drawing: sacred sites, victory gardens, the mirror's ring when selected ---- */
function V134GROUND(cull,showAll){if(!S||S.editor||!S.v134)return;const v=S.v134,gi=artSprite(['e_garden'],-1);
 if(gi)for(const b of blds){if(b.type!=='house'||b.dead||b.built<1||b.o<0||!P[b.o]||P[b.o].phase<7)continue;if(!showAll&&!explored[b.y*W+b.x])continue;let gx=b.x+b.w,gy=b.y+(b.h>>1);if(gx>=W||block[gy*W+gx]||occ[gy*W+gx]||roadM&&roadM[gy*W+gx]){gx=b.x+(b.w>>1);gy=b.y+b.h;if(gy>=H||block[gy*W+gx]||occ[gy*W+gx]||roadM&&roadM[gy*W+gx])continue}if(ter[gy*W+gx]===1||ter[gy*W+gx]===4)continue;const q=PJ(gx+.5,gy+.5,0);if(!cull(q[0],q[1],40))continue;const w=HW*1.15,h=gi.height*w/gi.width;ctx.drawImage(gi,q[0]-w/2,q[1]-h*.62,w,h)}
 for(let i=0;i<v.sites.length;i++){const s=v.sites[i];if(!showAll&&!explored[s.y*W+s.x])continue;const q=PJ(s.x+.5,s.y+.5,0);if(!cull(q[0],q[1],90))continue;const im=artSprite([(s.k==='ruin'?'e_mruin_':'e_shrine_')+(i%2)],-1);
  if(im){const w=HW*3,h=im.height*w/im.width;ctx.drawImage(im,q[0]-w/2,q[1]-h*.66,w,h)}else{ctx.fillStyle='#8b8a84';for(let k=0;k<7;k++){const a=k*.9;ctx.fillRect(q[0]+Math.cos(a)*18-3,q[1]+Math.sin(a)*9-14,6,14)}}}}
{const g0=V120GROUND;V120GROUND=function(cull,showAll){g0(cull,showAll);V134GROUND(cull,showAll)}}
function V134DRAW(cull,showAll){if(!S||S.editor||!S.v134)return;const v=S.v134;ctx.font='700 9px system-ui,sans-serif';ctx.textAlign='center';
 for(let i=0;i<v.sites.length;i++){const s=v.sites[i];if(!showAll&&!explored[s.y*W+s.x])continue;const q=PJ(s.x+.5,s.y+.5,0);if(!cull(q[0],q[1],90))continue;
  if(s.o>=0){const c=PCOL[s.o]||'#fff',fx0=q[0]+HW*1.1;ctx.strokeStyle='#2a1c0c';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(fx0,q[1]+2);ctx.lineTo(fx0,q[1]-34);ctx.stroke();ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(fx0,q[1]-34);ctx.lineTo(fx0+14,q[1]-29);ctx.lineTo(fx0,q[1]-24);ctx.fill();ctx.stroke()}
  const t=SITE34[s.k][0]+(s.c?' (fought over)':s.o<0?' (unheld)':'');ctx.lineWidth=2.5;ctx.strokeStyle='rgba(20,14,8,.85)';ctx.strokeText(t,q[0],q[1]+HW*.9);ctx.fillStyle='#f6ecd5';ctx.fillText(t,q[0],q[1]+HW*.9)}}

/* ---- lesson: pond, brickworks, guildhall, a border post and a sacred site ---- */
{const L={id:'t18',n:'Trades, Borders and Sacred Sites',o:TR_O({startAge:2,rivals:1}),
 intro:'New for your town: a Fish Pond for steady food, a Brickworks that saves stone, a Guildhall that makes masters of your villagers, Border Posts that warn you of strangers, and a sacred site to hold.',goal:'Follow the steps at the top of the screen.',outro:'There is more to try. From the Great War age every house grows a victory garden of its own, a Scrap Yard turns wrecked vehicles into iron, and a Sound Mirror hears enemy aircraft long before you can see them. On an ordinary map there are several sacred sites, each with a different blessing.',
 setup(){trBase();const m=S.mission,p=P[0].res;p.gold=Math.max(p.gold,3000);p.wood=Math.max(p.wood,3000);p.stone=Math.max(p.stone,2000);p.food=Math.max(p.food,2000);const tc=blds.find(b=>b.o===0&&b.type==='tc');const v=v34();v.siteDone=1;
  const s=trSpot(tc.x+12,tc.y+9,3,3,0);if(s){v.sites.push({x:s.x+1,y:s.y+1,k:'heal',o:-1,c:0});m.sx=s.x+1.5;m.sy=s.y+1.5;for(let y=s.y-6;y<=s.y+8;y++)for(let x=s.x-6;x<=s.x+8;x++)if(x>=0&&y>=0&&x<W&&y<H)explored[y*W+x]=1}
  for(let k=0;k<3;k++){const q=trSpot(tc.x+2+k,tc.y+6,1,1,0);if(q){const u=mkUnit('spear',0,q.x+.5,q.y+.5);u.hp=uMaxHp(u)}}},
 steps:[['Select a villager and build a Fish Pond (Economy tab, after the Palace). It feeds the town with nobody working it.',()=>blds.some(b=>b.o===0&&b.type==='fishpond'&&b.built>=1)],
  ['Build a Brickworks (Economy tab). From now on a fifth of the stone comes back whenever a building is finished, and repairs are quicker.',()=>blds.some(b=>b.o===0&&b.type==='brickworks'&&b.built>=1)],
  ['Build a Guildhall (Economy tab). Villagers who stay at one job become masters of it and work a fifth faster.',()=>blds.some(b=>b.o===0&&b.type==='guildhall'&&b.built>=1)],
  ['Plant a Border Post (Defence tab) out at the edge of your land. It warns you when foreign soldiers pass.',()=>blds.some(b=>b.o===0&&b.type==='borderpost'&&b.built>=1)],
  ['A sacred site stands near your town (tap the message to go there). Send a soldier to stand in the stone circle and its blessing is yours.',()=>!!(S.v134&&S.v134.sites.some(s=>s.o===0))]]};
 TRAIN.push(L);L.tick=m=>{if(m.step===4&&m.sx!=null&&!m.told){m.told=1;toast('The sacred site is here. Send a soldier to stand in it.','good',{x:m.sx,y:m.sy})}return trTick(m,L)};
 MISS.push({id:L.id,camp:1,n:L.n,d:L.goal,start(){startChapter(L)},tick(){const m=S.mission,r=L.tick(m);if(r==='win'){missionWin(L.outro);return true}objBar(r[0],r[1]);return false}})}
