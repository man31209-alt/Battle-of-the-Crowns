/* ================= v128 ================= */
/* ---- aircraft with nothing to do patrol a loop round each of their owner's towns ---- */
/* A town is a knot of buildings (roads, walls, ditches and fields do not count). Its loop is a circle that takes in every building of the knot.
   Aircraft share themselves out between the loops. The plane keeps no order while it circles, so everything that looks for idle aircraft still finds it,
   and the usual idle watch (idleThink) sends it at any enemy it comes across. */
const LOOPS=new Map();
const loopBld=b=>{const d=B[b.type];return b.built>=1&&!b.dead&&!d.road&&!d.wall&&!d.flat&&!d.moat&&!d.canal&&!d.smine};
function townLoops(o){const c=LOOPS.get(o);if(c&&c.s===S&&S.t-c.t<10&&S.t>=c.t)return c.L;const bs=blds.filter(b=>b.o===o&&loopBld(b)),n=bs.length,par=bs.map((_,i)=>i),find=i=>{while(par[i]!==i){par[i]=par[par[i]];i=par[i]}return i};
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){const a=bs[i],b=bs[j];/* gap between the two footprints */const gx=Math.max(0,a.x-(b.x+b.w),b.x-(a.x+a.w)),gy=Math.max(0,a.y-(b.y+b.h),b.y-(a.y+a.h));if(gx<=9&&gy<=9){const x=find(i),y=find(j);if(x!==y)par[x]=y}}
 const G=new Map();for(let i=0;i<n;i++){const r=find(i);let g=G.get(r);if(!g)G.set(r,g={x0:1e9,y0:1e9,x1:-1e9,y1:-1e9,n:0,tc:0,bs:[]});const b=bs[i];g.x0=Math.min(g.x0,b.x);g.y0=Math.min(g.y0,b.y);g.x1=Math.max(g.x1,b.x+b.w);g.y1=Math.max(g.y1,b.y+b.h);g.n++;g.bs.push(b);if(b.type==='tc'||b.type==='castle')g.tc=1}
 let L=[...G.values()];const towns=L.filter(g=>g.tc||g.n>=4);if(towns.length)L=towns;else if(L.length)L=[L.reduce((a,b)=>b.n>a.n?b:a)];
 L=L.map(g=>{const x=(g.x0+g.x1)/2,y=(g.y0+g.y1)/2;let r=0;for(const b of g.bs)for(const [cx,cy] of [[b.x,b.y],[b.x+b.w,b.y],[b.x,b.y+b.h],[b.x+b.w,b.y+b.h]])r=Math.max(r,Math.hypot(cx-x,cy-y));return{x,y,r:Math.max(5,r+2.5),n:g.n}});
 LOOPS.set(o,{s:S,t:S.t,L});return L}
/* every aircraft but the transport helicopter (it waits on the ground for its passengers) and a drone told to watch one spot */const loopPlane=u=>u.air&&!ud(u).fland&&!ud(u).tether&&!u.orb;
/* pick the loop with the fewest planes on it (nearest first when they are level) */
function loopPick(u){const L=townLoops(u.o);if(!L.length)return null;const cnt=L.map(()=>0);for(const q of units){if(q===u||q.o!==u.o||!q.pl||q.dead||q.gnd||q.fl)continue;let bi=-1,bd=4;for(let i=0;i<L.length;i++){const d=Math.hypot(L[i].x-q.pl.x,L[i].y-q.pl.y);if(d<bd){bd=d;bi=i}}if(bi>=0)cnt[bi]++}
 let best=0,bs=1e9;for(let i=0;i<L.length;i++){const s=cnt[i]*1000+Math.hypot(L[i].x-u.x,L[i].y-u.y);if(s<bs){bs=s;best=i}}const l=L[best];return{x:l.x,y:l.y,r:l.r,a:Math.atan2(u.y-l.y,u.x-l.x),t:S.t}}
/* one step of the patrol; false when this player has nothing to circle */
function loopFly(u,dt){let q=u.pl;if(!q||!(q.r>0)){q=u.pl=loopPick(u);if(!q)return false}
 if(S.t-q.t>10||S.t<q.t){/* towns grow, fall and are founded: follow the loop this one has become */q.t=S.t;const L=townLoops(u.o);let b=null,bd=1e9;for(const l of L){const d=Math.hypot(l.x-q.x,l.y-q.y);if(d<bd){bd=d;b=l}}if(!b){u.pl=null;return false}if(bd>12){const a=q.a;q=u.pl=loopPick(u);if(!q)return false}else{q.x=b.x;q.y=b.y;q.r=b.r}}
 let tx=clamp(q.x+Math.cos(q.a)*q.r,1,W-1),ty=clamp(q.y+Math.sin(q.a)*q.r,1,H-1),g=0;while(Math.hypot(tx-u.x,ty-u.y)<1.2&&g++<8){q.a+=1.5/q.r;if(q.a>Math.PI)q.a-=Math.PI*2;tx=clamp(q.x+Math.cos(q.a)*q.r,1,W-1);ty=clamp(q.y+Math.sin(q.a)*q.r,1,H-1)}
 flyTo(u,tx,ty,uSpd(u)*.8,dt);return true}
function fieldLand(u){const ok=j=>ter[j]!==1&&ter[j]!==2&&ter[j]!==4&&!block[j]&&!occ[j]&&!resT[j]&&!(stripM&&stripM[j]);let p=null;if(ok((u.y|0)*W+(u.x|0)))p={x:(u.x|0)+.5,y:(u.y|0)+.5};else for(const q of landSpots(u,40)){if(ok((q.y|0)*W+(q.x|0))){p=q;break}}if(!p)return false;u.path=null;u.idl=0;u.pl=null;u.fl={st:'appr',fld:1,px:p.x,py:p.y,v:1,slot:null};return true}
/* called from flight() for an aircraft in the air with no order */
function airIdle(u,dt){u.idl=(u.idl||0)+dt;/* v129: a balloon stays where it was put */if(ud(u).tether||u.rt9)return;const h=airHome(u),hd=h?Math.hypot((h.k==='u'?h.x:h.x+h.w/2)-u.x,(h.k==='u'?h.y:h.y+h.h/2)-u.y):99;
 /* sent to the airfield or the carrier: land, as before */if(h&&u.lk&&hd<(ud(u).fland?2.6:7)){if(u.idl>2.5){u.pl=null;landStart(u)}return}
 /* a plane whose nearest home is a carrier belongs to the ship: back to the deck, as before */if(h&&h.k==='u'&&!u.pl&&!ud(u).fland){if(u.idl>(hd<7?2.5:9))landStart(u);return}
 /* v129: transport helicopters (and gliders) set down where they are; they do not have to go back to the field */if(ud(u).fland&&u.idl>.5&&fieldLand(u))return;
 if(loopPlane(u)&&(u.pl||u.idl>1.2)&&loopFly(u,dt)){u.lk=0;return}
 /* the transport helicopter, and anybody with no town to circle, go home and land as they always did */if(h&&u.idl>(hd<7?2.5:9))landStart(u)}
function V128DRAW(cull,showAll){if(!S||S.editor||!sel.length)return;const seen=new Set();for(const id of sel){const u=ents.get(id);if(!u||u.k!=='u'||u.o!==0||!u.pl||u.task||u.gnd||u.fl)continue;const q=u.pl,k=(q.x|0)+','+(q.y|0);if(seen.has(k))continue;seen.add(k);
  ctx.save();ctx.beginPath();for(let i=0;i<=48;i++){const a=i/48*Math.PI*2,p=PJ(clamp(q.x+Math.cos(a)*q.r,1,W-1),clamp(q.y+Math.sin(a)*q.r,1,H-1),0);if(i)ctx.lineTo(p[0],p[1]);else ctx.moveTo(p[0],p[1])}ctx.setLineDash([6,5]);ctx.lineWidth=1.6;ctx.strokeStyle='rgba(159,208,255,.75)';ctx.stroke();ctx.restore()}}
/* ---- kids' sandbox: the two ceasefire switches can be changed while playing (Settings) ---- */
{const showSets0=showSets;showSets=function(){showSets0();if(!S||!S.sandbox||!running)return;const x=S.sbx||(S.sbx={me:0,ai:0}),row=(k,l)=>`<h3>${l}</h3><div class="seg">${[[0,'No'],[1,'Yes']].map(([v,t])=>`<button data-sbx="${k}:${v}" class="${(x[k]?1:0)===v?'on':''}">${t}</button>`).join('')}</div>`;
 $('#setList').insertAdjacentHTML('afterbegin','<h3 style="margin-top:0">Kids sandbox</h3>'+row('me','You can attack')+row('ai','The computer can attack')+'<p class="sub">'+sbxNote()+'</p>');
 $('#setList').querySelectorAll('[data-sbx]').forEach(b=>b.onclick=()=>{const [k,v]=b.dataset.sbx.split(':');sbxSet(k,+v);showSets()})}
 /* the Settings buttons were wired to the old function before this file loaded */for(const id of ['#setBtn','#setBtn2']){const b=$(id);if(b)b.onclick=()=>showSets()}}
function sbxSet(k,v){if(!S||!S.sandbox)return;const x=S.sbx||(S.sbx={me:0,ai:0});x[k]=v?1:0;/* a side told to hold fire drops the fights it is in */for(const u of units)if(u.task&&(u.task.k==='atk'||u.task.k==='amove')&&peaceO(u.o)){const e=u.task.k==='atk'&&ents.get(u.task.id);if(u.task.k==='amove'||!e||e.k!=='a'){u.task=null;u.path=null}}
 /* bombing runs on their way and strikes called but not yet fired are called off too (shots already in the air still land) */for(const u of units)if(peaceO(u.o)&&u.x21&&u.x21.run&&(u.x21.run.k==='napalm'||u.x21.run.k==='leaflet')){/* a supply drop is no attack: it flies on */u.x21.run=null;if(u.task&&u.task.x21r){u.task=null;u.path=null}}
 for(const u of units)if(peaceO(u.o)&&u.task&&u.task.k==='spy'){u.task=null;u.path=null}
 if(S.v120&&S.v120.calls)S.v120.calls=S.v120.calls.filter(c=>!peaceO(c.o));
 if(k==='ai'&&v)for(const p of P)if(p.ai){/* let off the leash: the first attack is a couple of minutes away, not at once */p.ai.nextWave=Math.min(p.ai.nextWave||0,Math.max(p.ai.t+120,sbxWave(p)))}}
/* the sandbox's endless ceasefire is not part of the computer's own timetable: its first attack comes when a gentle computer's would */
function sbxWave(p){return Math.round([900,620,430,330][p.ai.diff||0]*.5)}
/* ---- the sea fort keeps up with the times: cannon, then naval guns, then turrets, then rail guns ---- */
ERA_ARR.seafort=[[6,{n:2,r:12.5,a:62,kind:'ball',cd:4,fix:1,bon:{shp:105,sie:25}}],[8,{n:2,r:14,a:92,kind:'ball',cd:3.8,fix:1,bon:{shp:165,sie:45}}],[10,{n:3,r:16,a:115,kind:'ball',cd:3.4,fix:1,bon:{shp:230,sie:70}}]];
ERA_NAME.b.seafort=[[6,'Sea Battery'],[8,'Sea Fortress'],[10,'Sea Citadel']];eraNames();
