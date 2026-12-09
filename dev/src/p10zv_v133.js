/* ================= v133 ================= */
/* University, Embassy, the Volcano map and herds that move with the seasons.
   State is S.v133 (saved with the match): {vol: the volcano or null, ms: the season the herds last answered, mq: herds waiting to set off, south: 1 while they are away, away: the animals that went}. */
function v33(){if(!S.v133)S.v133={};const v=S.v133;if(!v.mq)v.mq=[];return v}
const allied33=(a,b)=>a!==b&&a>=0&&b>=0&&!!(P[a]&&P[b]&&P[a].alive!==false&&P[b].alive!==false&&P[a].team!=null&&P[a].team===P[b].team);

Object.assign(B,{
 univ:{n:'University',w:3,h:3,hp:1800,cost:{wood:300,gold:250,stone:100},tm:60,ph:2,los:6,uni:1,d:'All your research goes 30% faster, and your buildings go on researching while they train units. One is enough: more add nothing.'},
 embassy:{n:'Embassy',w:2,h:2,hp:900,cost:{wood:150,gold:200},tm:40,ph:1,los:5,emb:1,any:1,d:'Build it within 12 tiles of an ally\'s Town Centre, one for each ally. Each adds 10% to all your trade gold (up to three), keeps that ally\'s friendship high, and your ambassador warns you before they turn on you.'}});
BUILD_TABS.eco.splice(BUILD_TABS.eco.indexOf('market')+1,0,'univ','embassy');

/* ---- University ---- */
const UNI33=new Map();
function univMul(o){let c=UNI33.get(o);if(!c||c.s!==S||c.t!==(S.t|0)){let n=0;for(const b of blds)if(b.o===o&&b.type==='univ'&&b.built>=1&&!b.dead){n=1;break}c={s:S,t:S.t|0,m:n?1.3:1};UNI33.set(o,c)}return c.m}
/* the building's first unit is in training: the first research waiting behind it moves on as well */
function univSide(b,p,dt){if(univMul(b.o)<=1)return;const q=b.queue.find(z=>z.t);if(!q)return;q.p=(q.p||0)+(b.npw?dt*.5:dt)*1.3;if(q.p>=TECH[q.t].tm){const i=b.queue.indexOf(q);if(i>=0)b.queue.splice(i,1);applyTech(p,q.t);if(b.o===0)panelDirty=true}}

/* ---- Embassy ---- */
/* whose town an embassy stands in: the owner of the nearest Town Centre or castle that is not the builder's own, within reach */
function embHostAt(x,y,o,r){let best=-1,bd=r==null?14:r;for(const b of blds){if(b.o===o||b.o<0||b.dead||!(b.built>=1)||(b.type!=='tc'&&b.type!=='castle'))continue;const d=rectDist(x,y,b.x,b.y,b.w,b.h);if(d<=bd){bd=d;best=b.o}}return best}
const embHost=b=>embHostAt(b.x+1,b.y+1,b.o);
const EMB33=new Map();
/* the allies a player keeps a working embassy with */
function embWith(o){let c=EMB33.get(o);if(!c||c.s!==S||c.t!==(S.t|0)){const L=[];for(const b of blds){if(b.o!==o||b.type!=='embassy'||b.dead||!(b.built>=1))continue;const h=embHost(b);if(h>=0&&allied33(o,h)&&L.indexOf(h)<0)L.push(h)}c={s:S,t:S.t|0,L};EMB33.set(o,c)}return c.L}
function embTrade(o){return 1+.1*Math.min(3,embWith(o).length)}
function embWhy(type,x,y,o){if(!B[type].emb)return '';const h=embHostAt(x+1,y+1,o,12);if(h<0||!allied33(o,h))return 'an embassy must stand within 12 tiles of an ally\'s Town Centre';for(const b of blds)if(b.o===o&&b.type==='embassy'&&!b.dead&&embHostAt(b.x+1,b.y+1,o)===h)return 'you already have an embassy with the '+P[h].civN;return ''}
{const c0=v120Place;v120Place=function(t,x,y,o){if(B[t].emb&&embWhy(t,x,y,o))return false;return c0(t,x,y,o)};const w0=v120Why;v120Why=function(t,x,y){return (B[t].emb&&embWhy(t,x,y,0))||w0(t,x,y)}}
function embTick(v){
 /* an embassy left in the town of someone who is now an enemy is seized */
 for(const b of blds.slice()){if(b.type!=='embassy'||b.dead||!(b.built>=1))continue;let h=embHost(b),zt=null;if(b.x33z){/* held by the town that seized it, until that town changes hands: then it goes to whoever took that town */const z=ents.get(b.x33z);if(z&&!z.dead){if(z.o===b.o)continue;h=z.o;zt=z}}if(h<0||!P[h]||(!zt&&!isEnemy(b.o,h)))continue;/* a held embassy goes with its town even under a treaty */const was=b.o;convert(b,h);if(zt)b.x33z=zt.id;else{let hb=null,bd=1e9;for(const t of blds){if(t.o!==h||t.dead||!(t.built>=1)||(t.type!=='tc'&&t.type!=='castle'))continue;const d=rectDist(b.x+1,b.y+1,t.x,t.y,t.w,t.h);if(d<bd){bd=d;hb=t}}b.x33z=hb?hb.id:0}if(was===0)toast('The '+P[h].civN+' have seized your embassy in their town.','bad',{x:b.x+1,y:b.y+1});else if(h===0)toast('You have seized the '+P[was].civN+' embassy in your town.','good',{x:b.x+1,y:b.y+1})}
 /* the ambassador hears it first: two minutes before a wavering ally gives his warning */
 const hasE=embWith(0);for(const p of P){const ai=p.ai;if(!ai||!p.i||p.alive===false||!myTeam(p.i)||ai.fbAt==null||ai.fbW||hasE.indexOf(p.i)<0)continue;const left=ai.fbAt-S.t;if(left<=0||left>120||ai.e33===ai.fbAt)continue;ai.e33=ai.fbAt;const loyal=chatOp(p)>=(ai.vassal?35:60)&&armyOf(0)>=armyOf(p.i)*.8;if(!loyal)toast('Your ambassador with the '+p.civN+' writes: their leader talks of breaking the alliance. Send gifts, or raise your army to nearly the size of theirs, within two minutes.','bad')}
 /* every half minute an embassy, yours in their town or theirs in yours, warms the friendship: it more than makes up for the slow cooling, and holds it near 70 */
 if(S.tick%600===303)for(const p of P){if(!p.ai||!p.i||p.alive===false||!myTeam(p.i))continue;const n=(hasE.indexOf(p.i)>=0?1:0)+(embWith(p.i).indexOf(0)>=0?1:0);if(n&&chatOp(p)<70)chatAdd(p,1+n)}}

/* ---- the volcano ---- */
function volInit(v){v.vol=null;if(S.mapType!=='volcano'||S.editor)return;const e=S.space?S.space.r[0]:[0,0,W];const x=e[0]+(e[2]>>1),y=e[1]+(e[2]>>1);if(ter[y*W+x]!==4)return;let r=0;while(r<40&&x+r+1<W&&ter[y*W+x+r+1]===4)r++;let r2=0;while(r2<40&&y+r2+1<H&&ter[(y+r2+1)*W+x]===4)r2++;r=Math.max(3,(r+r2)/2+.5);v.vol={x:x+.5,y:y+.5,r,next:S.t+240+Math.random()*150,warn:0,until:0,b:[],n:0}}
const volReach=o=>o.r+10;
function volTick(v){const o=v.vol;if(!o)return;
 if(!o.warn&&!o.until&&S.t>=o.next-30){o.warn=1;toast('The volcano is rumbling. Get your people away from the mountain!','bad',{x:o.x,y:o.y+o.r+2});sfx('thunder',o.x,o.y)}
 if(o.warn&&!o.until&&S.t>=o.next){o.until=S.t+18;o.n++;toast('The volcano erupts! Burning rock is falling all round it.','bad',{x:o.x,y:o.y+o.r+2});sfx('boom',o.x,o.y);if(typeof chron==='function')chron('The mountain burst open and threw fire over the land around it.')}
 if(o.until){if(S.t>=o.until){o.until=0;o.warn=0;o.next=S.t+300+Math.random()*240}
  else{const R=volReach(o);const k=2+(Math.random()<.6?1:0);for(let i=0;i<k&&o.b.length<40;i++){const a=Math.random()*6.283,d=o.r+1+Math.random()*(R-o.r-1),x=o.x+Math.cos(a)*d,y=o.y+Math.sin(a)*d;if(x<1||y<1||x>=W-1||y>=H-1)continue;if(S.space&&wAt(x|0,y|0)!==0)continue;const fl=1.3+d*.08+Math.random()*.5;o.b.push({x,y,t0:S.t,t:S.t+fl})}}}
 /* the computer's people do not stand and watch */
 if((o.warn||o.until)&&S.tick%100===3){const R=volReach(o)+1;for(const u of units){if(u.dead||u.gar||u.air||u.nav||!(P[u.o]&&P[u.o].ai))continue;const dx=u.x-o.x,dy=u.y-o.y,d=Math.hypot(dx,dy);if(d>R||d<.1)continue;if(u.task&&u.task.k==='atk')continue;const tx=o.x+dx/d*(R+4),ty=o.y+dy/d*(R+4);if(tx<2||ty<2||tx>=W-2||ty>=H-2||!passXY(tx|0,ty|0,u.o,false))continue;u.task={k:'move',x:tx,y:ty};u.path=null}}}
function volLand(q){fx.push({k:'boom',x:q.x,y:q.y,t:0,life:1.1,s:1.6});sfx('boom',q.x,q.y);
 for(const u of units.slice()){if(u.dead||u.gar||(u.air&&!u.gnd))continue;const d=Math.hypot(u.x-q.x,u.y-q.y);if(d<1.5)hit(u,d<.7?70:40,-1,0)}
 for(const a of animals.slice()){if(a.dead||a.carc)continue;if(Math.hypot(a.x-q.x,a.y-q.y)<1.3)hit(a,40,-1,0)}
 const id=occ[(q.y|0)*W+(q.x|0)],b=id&&ents.get(id);if(b&&b.k==='b'&&!b.dead&&!B[b.type].flat){hit(b,B[b.type].wall?90:150,-1,0);if(!b.dead&&b.built>=1&&typeof ignite==='function')ignite(b,-1,10,4)}}
function v133Fast(){if(!S||S.editor||!S.v133)return;const o=S.v133.vol;if(!o||!o.b||!o.b.length)return;o.b=o.b.filter(q=>{if(S.t<q.t)return true;volLand(q);return false})}

/* ---- herds on the move ---- */
function migStep(a){const g=a.mg;if(S.t<g.w)return false;if(S.t>g.end){a.hx=a.x;a.hy=a.y;a.mg=null;return false}
 for(let n=0;n<4;n++){const p=g.pts[g.i];if(!p){a.hx=a.x;a.hy=a.y;a.mg=null;return false}const dx=p.x-a.x,dy=p.y-a.y,d=Math.hypot(dx,dy);if(d<.45){g.i++;continue}a.dx=dx/d;a.dy=dy/d;a.th=1;return true}return false}
function migHerds(dir,only){const G=new Map();for(const a of animals){if(a.dead||a.carc||a.o>=0||(a.type!=='deer'&&a.type!=='boar'))continue;const w=only&&only[a.id];if(only&&!w)continue;if(S.space&&wAt(a.x|0,a.y|0)!==0)continue;/* going back, a herd is the animals that left the same place, and that place is where it goes */const hx=w?w[0]:a.hx,hy=w?w[1]:a.hy;const k=a.type+'|'+Math.floor(hx/6)+'|'+Math.floor(hy/6);let g=G.get(k);if(!g)G.set(k,g={ids:[],dir,sx:0,sy:0});g.ids.push(a.id);g.sx+=hx;g.sy+=hy}return [...G.values()].map(g=>only?{ids:g.ids,dir,tx:g.sx/g.ids.length,ty:g.sy/g.ids.length}:{ids:g.ids,dir})}
function migGo(h){const ms=h.ids.map(id=>ents.get(id)).filter(a=>a&&a.k==='a'&&!a.dead&&!a.carc&&!a.tgt);if(!ms.length)return false;
 const e=S.space?S.space.r[0]:[0,0,W],E=e[2];let cx=0,cy=0;for(const a of ms){cx+=a.x;cy+=a.y}cx/=ms.length;cy/=ms.length;
 const D=clamp(E*.3,14,42)*.707;const tx=clamp(h.tx!=null?h.tx:cx+h.dir*D,e[0]+5,e[0]+E-6),ty=clamp(h.ty!=null?h.ty:cy+h.dir*D,e[1]+5,e[1]+E-6);if(Math.hypot(tx-cx,ty-cy)<(h.tx!=null?4:8))return false;
 /* open ground near the far end, away from towns if there is any */
 let spot=null;for(let pass=0;pass<2&&!spot;pass++)for(let r=0;r<12&&!spot;r++)for(let k=0;k<Math.max(1,r*6);k++){const a=k/Math.max(1,r*6)*6.283,x=Math.round(tx+Math.cos(a)*r),y=Math.round(ty+Math.sin(a)*r);if(x<e[0]+3||y<e[1]+3||x>=e[0]+E-3||y>=e[1]+E-3)continue;const i=y*W+x;if(ter[i]||occ[i]||block[i]||resT[i]||!passXY(x,y,-1,false))continue;if(!pass&&typeof terr!=='undefined'&&terr&&terr[i])continue;spot={x,y};break}
 if(!spot)return false;const lead=ms[0];const path=findPath(-1,false,lead.x,lead.y,spot.x,spot.y,spot.x,spot.y,false);if(!path||path.partial||!path.pts||!path.pts.length)return false;
 const len=path.pts.length;let k=0;for(const a of ms){let fx=spot.x+.5,fy=spot.y+.5;for(let t=0;t<6;t++){const ox=spot.x+.5+(Math.random()-.5)*3.4,oy=spot.y+.5+(Math.random()-.5)*3.4;if(passXY(ox|0,oy|0,-1,false)&&Math.abs((ox|0)-spot.x)+Math.abs((oy|0)-spot.y)<=2){fx=ox;fy=oy;break}}
  if(h.dir>0){const v=v33();(v.away||(v.away={}))[a.id]=[Math.round(a.hx),Math.round(a.hy)]}a.mg={pts:path.pts.map(p=>({x:p.x,y:p.y})).concat([{x:spot.x+.5,y:spot.y+.5},{x:fx,y:fy}]),i:0,w:S.t+k*.8,end:S.t+len*1.3+60};a.hx=fx;a.hy=fy;a.fl=0;k++;}
 return true}
function migTick(v){if(!seasonsOn()){v.ms=null;return}const s=seasonIx();if(v.ms==null){v.ms=s;return}
 if(s!==v.ms){v.ms=s;if(s===2&&!v.south){v.south=1;v.mq=migHerds(1);if(v.mq.length)toast('Autumn: the deer and boar are moving south for the winter.')}else if(s===0&&v.south){v.south=0;/* only the herds that went south come back */v.mq=migHerds(-1,v.away||{});v.away={};if(v.mq.length)toast('Spring: the herds are coming back north.')}}
 /* one herd sets off each second, so the path finding is spread out */
 if(v.mq.length){const h=v.mq.shift();try{migGo(h)}catch(e){}}}

/* ---- the computer ---- */
function ai133p(p){const ai=p.ai,o=p.i,v=ai.v133||(ai.v133={n:o,et:{}});v.n++;if(!v.et)v.et={};const tc=blds.find(b=>b.o===o&&(b.type==='tc'||b.type==='castle')&&b.built>=1&&!(S.space&&wAt(b.x,b.y)!==0));if(!tc)return;
 const nb=t=>{let n=0;for(const b of blds)if(b.o===o&&b.type===t&&!b.dead)n++;return n};
 if(v.n%3===0&&p.phase>=(ai.diff>=1?2:3)&&!nb('univ')&&aiSpare(p,B.univ.cost,1.6)){aiBuild(p,'univ',bcx(tc),bcy(tc),5,16);return}
 if(v.n%3===1&&p.phase>=1){
  /* a foundation in an ally's town that nobody has reached is given up */
  for(const b of blds.slice()){if(b.o!==o||b.type!=='embassy'||b.dead||b.built>0)continue;const h=embHostAt(b.x+1,b.y+1,o);const t0=v.et[h];if(h<0||!allied33(o,h)||(t0&&S.t-t0>300)){refund(p,B.embassy.cost);kill(b,null,true);if(h>=0)v.et[h]=S.t+900}}
  for(const q of P){if(!allied33(o,q.i))continue;const t0=v.et[q.i]||0;if(t0>S.t)continue;if(blds.some(b=>b.o===o&&b.type==='embassy'&&!b.dead&&embHostAt(b.x+1,b.y+1,o)===q.i))continue;const t2=blds.find(b=>b.o===q.i&&(b.type==='tc'||b.type==='castle')&&b.built>=1&&!(S.space&&wAt(b.x,b.y)!==0));if(!t2||!aiSpare(p,B.embassy.cost,1.5))continue;const was=aiFreeLand;aiFreeLand=true;let ok=false;try{ok=aiBuild(p,'embassy',Math.round(bcx(t2)),Math.round(bcy(t2)),3,10)}finally{aiFreeLand=was}if(ok)v.et[q.i]=S.t;return}}}

/* ---- Wetland in Flood: from the second year on, the shallows are too deep to wade all spring ---- */
function wetTick(){if(S.mapType!=='wetland'||!seasonsOn()||seasonIx()!==0||S.t<SEAS_LEN)return;if(!(S.flood>S.t)){/* flood first, so the spots found are truly dry */S.flood=S.t+3;let n=0;for(const u of units){if(u.gar||u.nav||u.air)continue;const i=(u.y|0)*W+(u.x|0);if(ter[i]===2&&!S.frozen){const sp=spotsNear({x:u.x,y:u.y},1,false)[0];if(sp){u.x=sp.x;u.y=sp.y;u.path=null;n++}}}toast('Spring floods! The shallows are too deep to wade until summer.','bad')}S.flood=S.t+3;S.floodNext=S.t+90}
function v133Tick(){if(!S||S.editor)return;const v=v33();if(v.vol===undefined)volInit(v);volTick(v);embTick(v);migTick(v);wetTick();v133bTick(v);
 if(S.tick%100===63)for(const p of P){if(!p.ai||p.alive===false||trHold(p.i))continue;try{ai133p(p)}catch(e){}try{ai133b(p)}catch(e){if(typeof console!=='undefined')console.error('ai133b',e)}}}

/* ---- drawing: the mountain, its smoke and the falling rock ---- */
function V133DRAW(cull,showAll){if(!S||S.editor)return;V133BDRAW(cull,showAll);if(!S.v133)return;const o=S.v133.vol;if(!o)return;const p=PJ(o.x,o.y,0);if(!cull(p[0],p[1],o.r*HW*2+260))return;
 if(!showAll&&!explored[((o.y+o.r)|0)*W+(o.x|0)]&&!explored[(o.y|0)*W+((o.x+o.r)|0)]&&!explored[((o.y-o.r)|0)*W+(o.x|0)]&&!explored[(o.y|0)*W+((o.x-o.r)|0)])return;
 const now=performance.now()/1000,hot=o.until?1:o.warn?.55:0;const w=o.r*3.05*HW,im=artImg('e_volcano');let h=w*.78,top;
 const base=p[1]+o.r*1.5*HH;
 if(im){h=w*im.height/im.width;ctx.save();ctx.globalAlpha=1;ctx.drawImage(im,p[0]-w/2,base-h,w,h);ctx.restore()}
 else{ctx.fillStyle='#5a4a44';ctx.beginPath();ctx.moveTo(p[0]-w/2,base-h*.12);ctx.lineTo(p[0]-w*.13,base-h*.86);ctx.lineTo(p[0]+w*.13,base-h*.86);ctx.lineTo(p[0]+w/2,base-h*.12);ctx.quadraticCurveTo(p[0],base+h*.08,p[0]-w/2,base-h*.12);ctx.fill();ctx.fillStyle='#3a2c28';ctx.beginPath();ctx.ellipse(p[0],base-h*.86,w*.13,w*.035,0,0,6.283);ctx.fill()}
 top=base-h*.92;
 ctx.save();ctx.globalAlpha=1;
 /* the glow in the crater */
 {const g=.35+.25*Math.sin(now*2.3)+hot*.4,rr=w*.13*(1+hot*.35);const gr=ctx.createRadialGradient(p[0],top,1,p[0],top,rr);gr.addColorStop(0,'rgba(255,170,60,'+Math.min(.95,g)+')');gr.addColorStop(1,'rgba(255,90,20,0)');ctx.globalCompositeOperation='lighter';ctx.fillStyle=gr;ctx.beginPath();ctx.ellipse(p[0],top,rr,rr*.6,0,0,6.283);ctx.fill();ctx.globalCompositeOperation='source-over'}
 /* smoke: thin always, thick and dark when it is about to blow */
 {const n=hot?14:6;for(let i=0;i<n;i++){const t=((now*(.07+hot*.06)+i/n)%1),x=p[0]+Math.sin(i*2.4+t*3)*w*.03+t*w*.16,y=top-t*h*(.42+hot*.2),r=w*(.03+t*.07)*(1+hot*.4);ctx.globalAlpha=(1-t)*(hot?.55:.3);ctx.fillStyle=hot?'#4a403c':'#9a948c';ctx.beginPath();ctx.arc(x,y,r,0,6.283);ctx.fill()}ctx.globalAlpha=1}
 /* the fountain of fire while it erupts */
 if(o.until){ctx.globalCompositeOperation='lighter';for(let i=0;i<22;i++){const t=((now*.9+i*.137)%1),a=(i*1.71)%1-.5,x=p[0]+a*w*.34*t,y=top-(t*1.9-t*t*1.9)*h*.42;ctx.globalAlpha=1-t;ctx.fillStyle=i%3?'#ff8a2a':'#ffd060';ctx.beginPath();ctx.arc(x,y,2.5+w*.004,0,6.283);ctx.fill()}ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'}
 /* rocks in the air, each with its shadow where it will land */
 if(o.b)for(const q of o.b){const f=clamp((S.t-q.t0)/Math.max(.1,q.t-q.t0),0,1),e=PJ(q.x,q.y,0);if(!showAll&&!vis[(q.y|0)*W+(q.x|0)]&&!explored[(q.y|0)*W+(q.x|0)])continue;const x=p[0]+(e[0]-p[0])*f,y=top+(e[1]-top)*f-Math.sin(f*Math.PI)*(90+Math.hypot(e[0]-p[0],e[1]-top)*.35);ctx.fillStyle='rgba(20,10,5,'+(.15+.25*f)+')';ctx.beginPath();ctx.ellipse(e[0],e[1],9*f+3,(9*f+3)*.5,0,0,6.283);ctx.fill();/* a short tail of fire behind it */const f0=Math.max(0,f-.06),x0=p[0]+(e[0]-p[0])*f0,y0=top+(e[1]-top)*f0-Math.sin(f0*Math.PI)*(90+Math.hypot(e[0]-p[0],e[1]-top)*.35);ctx.globalCompositeOperation='lighter';ctx.strokeStyle='rgba(255,170,70,.8)';ctx.lineWidth=4;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x,y);ctx.stroke();ctx.fillStyle='rgba(255,110,30,.55)';ctx.beginPath();ctx.arc(x,y,11,0,6.283);ctx.fill();ctx.globalCompositeOperation='source-over';ctx.fillStyle='#ffe9a0';ctx.beginPath();ctx.arc(x,y,4.5,0,6.283);ctx.fill()}
 ctx.restore()}

/* ---- lesson: a University and an Embassy ---- */
{const L={id:'t16',n:'University and Embassy',o:TR_O({startAge:2,rivals:2}),
 intro:'Two buildings for a kingdom that thinks ahead. A University speeds all your research. An Embassy, built in an ally\'s town, brings in more trade gold and keeps the friendship warm.',goal:'Follow the steps at the top of the screen.',outro:'With a University your buildings also go on researching while they train soldiers. Each Embassy adds 10% to your trade gold, up to three, and your ambassador warns you two minutes before an ally turns on you. If the alliance breaks, the embassy is seized.',
 setup(){trBase();const m=S.mission,p=P[0].res;p.gold=Math.max(p.gold,3000);p.wood=Math.max(p.wood,3000);p.stone=Math.max(p.stone,2000);p.food=Math.max(p.food,2000);if(!myTeam(1))joinTeam(1);m.t0=P[0].techs.length;const tc=blds.find(b=>b.o===1&&(b.type==='tc'||b.type==='castle'));if(tc){m.ax=tc.x+2;m.ay=tc.y+2;for(let y=tc.y-14;y<=tc.y+18;y++)for(let x=tc.x-14;x<=tc.x+18;x++)if(x>=0&&y>=0&&x<W&&y<H)explored[y*W+x]=1;for(let k=0;k<2;k++){const s=trSpot(tc.x-3+k,tc.y+6,1,1,0);if(s){const u=mkUnit('villager',0,s.x+.5,s.y+.5);if(!k)m.v=u.id}}}},
 steps:[['Select a villager and build a University (Economy tab, beside the Market).',()=>blds.some(b=>b.o===0&&b.type==='univ'&&b.built>=1)],
  ['Now research anything, at the Blacksmith or any other building. With the University it finishes a third sooner.',m=>P[0].techs.length>m.t0],
  ['The other kingdom here is your ally. Two of your villagers are waiting in their town (tap the message to go there). Build an Embassy within 12 tiles of their Town Centre.',()=>embWith(0).length>0]]};
 TRAIN.push(L);L.tick=m=>{if(m.step===2&&!m.told&&m.ax!=null){m.told=1;toast('Your villagers are here, in your ally\'s town.','good',{x:m.ax,y:m.ay+5})}return trTick(m,L)};
 MISS.push({id:L.id,camp:1,n:L.n,d:L.goal,start(){startChapter(L)},tick(){const m=S.mission,r=L.tick(m);if(r==='win'){missionWin(L.outro);return true}objBar(r[0],r[1]);return false}})}
