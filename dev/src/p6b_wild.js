
/* ---------- neutral villages, mercenary camps, wolves, fires and wells ---------- */
const MERC_POOL=[['landsknecht',3,180],['xbow',4,140],['jinete',3,170],['mangudai',2,150],['highlander',3,160],['janissary',3,190],['berserker',3,170],['hussar',2,180]];
function placeSites(starts){S.sites=[];S.sid=1;const far=(x,y,d)=>starts.every(s=>Math.hypot(s[0]+2-x,s[1]+2-y)>=d)&&S.sites.every(s=>Math.hypot(s.x+2-x,s.y+2-y)>=14);
 const clear=(x,y)=>{for(let j=y-1;j<y+5;j++)for(let i=x-1;i<x+5;i++){if(i<2||j<2||i>=W-2||j>=H-2)return false;const k=j*W+i;if(ter[k]!==0&&ter[k]!==3||resT[k]||block[k]||cliffM[k])return false}return true};
 const want=[];const nv=2+Math.floor(W/64),nm=W>=128?2:1;for(let k=0;k<nv;k++)want.push('village');for(let k=0;k<nm;k++)want.push('merc');
 for(const kind of want){for(let g=0;g<600;g++){const x=4+Math.floor(Math.random()*(W-10)),y=4+Math.floor(Math.random()*(H-10));if(!far(x,y,g<400?20:15)||!clear(x,y))continue;
  const s={id:S.sid++,kind,x,y,w:4,h:4,o:-1,cp:0,cby:-1};if(kind==='merc'){const pool=MERC_POOL.slice().sort(()=>Math.random()-.5).slice(0,3);s.offers=pool.map(([t,n,g])=>({t,n,g,stock:2}));s.refill=0}S.sites.push(s);break}}
 stampSites();
 const packs=Math.round(W/40);for(let k=0;k<packs;k++){for(let g=0;g<300;g++){const x=4+Math.random()*(W-8),y=4+Math.random()*(H-8);const i=(y|0)*W+(x|0);if(ter[i]!==0||block[i]||!far(x,y,24))continue;const n=2+(Math.random()<.5?1:0);for(let j=0;j<n;j++)mkAnimal('wolf',x+Math.random()*1.5,y+Math.random()*1.5);break}}}
let siteStampFor=null;
function stampSites(){siteStampFor=S;if(!S.sites)return;for(const s of S.sites)for(let y=s.y;y<s.y+s.h;y++)for(let x=s.x;x<s.x+s.w;x++)if(x>=0&&y>=0&&x<W&&y<H)block[y*W+x]=1}
function siteAt(w){if(!S||!S.sites)return null;for(const s of S.sites){if(!explored[(s.y+2)*W+s.x+2])continue;for(let zz=0;zz<=50;zz+=5){const tx=(w.px/HW+(w.py+zz)/HH)/2,ty=((w.py+zz)/HH-w.px/HW)/2;if(tx>=s.x-.3&&tx<s.x+s.w+.3&&ty>=s.y-.3&&ty<s.y+s.h+.3)return s}}return null}
const lateM=()=>typeof viewPhase==='function'&&viewPhase()>=6;const siteName=s=>s.kind==='merc'?(lateM()?'Foreign volunteers':'Mercenary camp'):'Village';
function siteTap(s,mine){
 if(s.kind==='merc'){const near=units.some(u=>u.o===0&&!u.gar&&rectDist(u.x,u.y,s.x,s.y,s.w,s.h)<7);if(near){showMerc(s);return true}
  if(mine.length){moveGroup(mine,{x:s.x+2,y:s.y+s.h+1});toast(lateM()?'Bring any unit next to the camp, then tap it to recruit foreign volunteers.':'Bring any unit next to the camp, then tap it to hire mercenaries.');return true}toast(siteName(s)+'. Bring a unit next to it, then tap it to hire soldiers for gold.');return true}
 const fs=mine.filter(u=>isMil(u)&&canFight(u));if(fs.length){moveGroup(fs,{x:s.x+2,y:s.y+s.h+.8});toast('Keep soldiers next to the village to claim it.');return true}
 toast(s.o===0?'Your village: it sends you food, wood and gold.':s.o>=0?'This village pays '+P[s.o].civN+'. Hold it with soldiers to take it.':'A free village. Keep soldiers next to it to claim it; it then sends you food, wood and gold.');return true}
function showMerc(s){const p=P[0];{const h=$('#mercScr h2');if(h)h.textContent=siteName(s)}$('#mercList').innerHTML=s.offers.map((f,k)=>`<div class="ach ${f.stock?'got':''}"><b>${f.n} × ${U[eraType(p,f.t)].n}</b><span>${f.g} gold · ${f.stock} left${f.stock<2?' · more arrive every 3 minutes':''}</span><div class="row"><button class="seg1 ${f.stock&&p.res.gold>=f.g?'on':''}" data-hire="${k}">Hire</button></div></div>`).join('');
 $('#mercList').querySelectorAll('[data-hire]').forEach(b=>b.onclick=()=>{const r=hireMerc(0,s,+b.dataset.hire);if(r)toast(r,'bad');else{sfx('ready');showMerc(s)}});$('#mercScr').hidden=false;paused=true}
function hireMerc(o,s,k){const f=s.offers[k],p=P[o];if(!f||!f.stock)return 'None left. More arrive every 3 minutes.';if(p.res.gold<f.g)return 'Not enough gold.';if(p.pop+f.n>p.popCap)return 'Not enough houses for '+f.n+' more units.';
 p.res.gold-=f.g;f.stock--;for(let j=0;j<f.n;j++){const q=freeAround(s);if(!q)break;const u=mkUnit(eraType(p,f.t),o,q.x,q.y);u.merc=1}calcPop(p);p.st.mercs=(p.st.mercs||0)+f.n;return null}
$('#mercClose').onclick=()=>{$('#mercScr').hidden=true;paused=false};
function wildTick(){if(!S.sites)return;if(siteStampFor!==S)stampSites();
 for(const s of S.sites){
  if(s.kind==='merc'){s.refill+=1;if(s.refill>=180){s.refill=0;for(const f of s.offers)f.stock=Math.min(2,f.stock+1)}continue}
  const near=new Map();for(const u of units){if(u.gar||!isMil(u)||!canFight(u))continue;if(rectDist(u.x,u.y,s.x,s.y,s.w,s.h)>2.5)continue;const tm=P[u.o].team!=null?'t'+P[u.o].team:'p'+u.o;if(!near.has(tm))near.set(tm,{o:u.o,n:0});near.get(tm).n++}
  const sideOf=o=>o<0?null:P[o].team!=null?'t'+P[o].team:'p'+o;
  if(near.size===1){const [tm,v]=[...near][0];if(tm!==sideOf(s.o)){if(s.cby<0||sideOf(s.cby)!==tm){s.cby=v.o;s.cp=0}s.cp+=Math.min(5,v.n)*(s.o>=0?.03:.05);
    if(s.cp>=1){const old=s.o;s.o=v.o;s.cp=0;s.cby=-1;P[v.o].st.villages=(P[v.o].st.villages||0)+1;if(v.o===0){toast('Village claimed! It now sends you food, wood and gold.','good',{x:s.x+2,y:s.y+2});chron(`A free village ${where(s.x+2,s.y+2)} swore loyalty to our crown.`)}else if(old===0){toast('A rival took one of your villages!','bad',{x:s.x+2,y:s.y+2});chron(`The ${P[v.o].civN} seized our village ${where(s.x+2,s.y+2)}.`)}else if(myTeam(v.o))toast('Your ally claimed a village.','good')}}else s.cp=Math.max(0,s.cp-.05)}
  else if(near.size===0)s.cp=Math.max(0,s.cp-.02);
  if(s.o>=0&&P[s.o].alive!==false){const r=P[s.o].res;r.food+=.6;r.wood+=.4;r.gold+=.25}}
 // fires
 for(const b of blds){if(b.dead||b.built<1)continue;const d=B[b.type];if(d.wall||d.flat||b.type==='field'||b.type==='well')continue;const mx=bMaxHp(b);
  if(!b.burn&&b.hp<mx*.3&&!nearWell(b)){b.burn=1;if(b.o===0)toastOnce('fire'+b.id,'Your '+d.n.toLowerCase()+' is on fire! Repair it or build a well nearby.',20)}
  if(b.burn){if(b.hp>mx*.5||nearWell(b)){b.burn=0;continue}hit(b,mx*.006,-1,0)}}
 // AI uses villages and mercenaries
 if(S.tick%1200===3)for(const p of P){if(!p.ai||p.alive===false||peaceO(p.i))continue;const tc=blds.find(b=>b.o===p.i&&b.type==='tc');if(!tc)continue;
  const free=units.filter(u=>u.o===p.i&&isMil(u)&&canFight(u)&&!u.gar&&(!u.task||u.task.auto)&&!(p.ai.waves&&p.ai.waves.has(u.id))&&!(p.ai.raid&&p.ai.raid.includes(u.id)));
  const vs=S.sites.filter(s=>s.kind==='village'&&sideOfS(s.o)!==sideOfS(p.i)).sort((a,b)=>Math.hypot(a.x-tc.x,a.y-tc.y)-Math.hypot(b.x-tc.x,b.y-tc.y));
  if(vs.length&&free.length>=3&&Math.hypot(vs[0].x-tc.x,vs[0].y-tc.y)<60)moveGroup(free.slice(0,4),{x:vs[0].x+2,y:vs[0].y+vs[0].h+.8});
  if(p.res.gold>450){const m=S.sites.find(s=>s.kind==='merc'&&Math.hypot(s.x-tc.x,s.y-tc.y)<55);if(m){const k=m.offers.findIndex(f=>f.stock&&f.g<p.res.gold-200);if(k>=0)hireMerc(p.i,m,k)}}}}
const sideOfS=o=>o<0?'none':P[o].team!=null?'t'+P[o].team:'p'+o;
function nearWell(b){if(b.wellT>S.t)return b.well;b.wellT=S.t+5;b.well=blds.some(w=>w.type==='well'&&w.built>=1&&!isEnemy(w.o,b.o)&&rectDist(w.x+.5,w.y+.5,b.x,b.y,b.w,b.h)<=7);return b.well}
/* wolves: soldiers nearby help out */
function wolfTick(){for(const a of animals){if((a.type!=='wolf'&&a.type!=='bandit'&&a.type!=='bear')||a.carc||!a.tgt)continue;const t=ents.get(a.tgt);if(!t)continue;
 for(const u of units){if(u.gar||!canFight(u)||ud(u).tag==='shp'||ud(u).tag==='sie')continue;if(Math.abs(u.x-a.x)>6||Math.abs(u.y-a.y)>6)continue;if(u.task&&!u.task.auto&&!(u===t))continue;if(a.noR&&a.noR[u.o]>S.t)continue;if(u.task&&u.task.k==='atk'&&u.task.id===a.id)continue;if(myTeamOf(u.o,t.o)){const keep=u.task&&!u.task.auto&&u.task.k!=='atk'?u.task:null;u.task={k:'atk',id:a.id,auto:1};if(keep)u.task.resume=keep;u.path=null}}}
 for(let i=animals.length-1;i>=0;i--){const a=animals[i];if((a.type==='wolf'||a.type==='bandit')&&a.carc){if(a.type==='bandit'&&units.some(u=>u.o===0&&Math.hypot(u.x-a.x,u.y-a.y)<6)){P[0].res.gold+=20;fx.push({k:'ring',x:a.x,y:a.y,t:0,life:.8,c:'#f2cf6a'})}a.dead=true;ents.delete(a.id);animals.splice(i,1)}}}
const myTeamOf=(a,b)=>a===b||!isEnemy(a,b);
/* drawing */
const siteSpC=new Map();
function siteSprite(kind,sk){const key=kind+sk;let c=siteSpC.get(key);if(c)return c;const pad=22,sc=2.5,zm=80,w=4,h=4;c=document.createElement('canvas');c.width=Math.ceil(((w+h)*HW+pad*2+40)*sc);c.height=Math.ceil(((w+h)*HH+zm+pad*2)*sc);const g=c.getContext('2d');g.scale(sc,sc);c.ox=h*HW+pad;c.oy=zm+pad;c.sc=sc;g.translate(c.ox,c.oy);
 const at=(x,y,f)=>{const p=PJ(x,y,0);g.save();g.translate(p[0],p[1]);f();g.restore()};CUR_CIV=null;
 if(kind==='village'){at(.1,.1,()=>model(g,'house',sk,'#b8a890',1,-1));at(2.1,.3,()=>model(g,'house',sk,'#b8a890',0,-1));at(.3,2.1,()=>model(g,'house',sk,'#b8a890',1,-1));at(2.6,2.6,()=>model(g,'well',sk,'#b8a890',1,-1))}
 else{FNS=true;shadow3(g,.3,.3,1.6,1.6,30);cone(g,1.1,1.1,0,.85,34,'#b8443a','plank');shadow3(g,2.2,1.6,1.4,1.4,26);cone(g,2.9,2.3,0,.7,28,'#e0d0a8','plank');cone(g,1.4,3,0,.6,24,'#4a6a9a','plank');
  cyl(g,2.9,3.4,0,.28,2,'#6a6058','stone','#3a2a1a');for(const [x,y] of [[3.5,.7],[3.75,.7]])box3(g,x,y,0,.06,.06,18,'#6b4a2c',null,'#7a5634');box3(g,3.4,.66,12,.5,.12,2,'#6b4a2c',null,'#7a5634');FNS=false}
 c=defineEdges(c,2,'#1c120a');siteSpC.set(key,c);return c}
/* painted villages: a neutral hamlet of the viewer's era until someone holds it, then the holder's own houses and well */
function villageArt(g,s){if(typeof artOn!=='function'||!artOn())return false;
 if(s.o>=0&&P[s.o]){const sk=P[s.o].style,t=bTier(s.o),hs=bSprite('house',sk,s.o,t);if(!hs.art)return false;const wl=bSprite('well',sk,s.o,t);for(const [c,x,y] of [[hs,s.x,s.y],[hs,s.x+2,s.y],[hs,s.x,s.y+2],[wl,s.x+2.5,s.y+2.5]]){const p=PJ(x,y,0);g.drawImage(c,p[0]-c.ox,p[1]-c.oy,c.width/c.sc,c.height/c.sc)}return true}
 const er=eraOf(0),[n,im]=artPick([er?'b_village_'+er:'','b_village']);if(!n||!im)return false;const Wt=8*HW*1.04,sc=im.width/Wt,Ht=im.height/sc,p=PJ(s.x,s.y,0);g.drawImage(im,p[0]-Wt/2,p[1]-(Ht-8*HH-Wt*.018),Wt,Ht);return true}
function mercArt(g,s){if(typeof artOn!=='function'||!artOn())return false;const [n,im]=artPick([lateM()?'b_merccamp_e2':'','b_merccamp']);if(!n||!im)return false;const Wt=8*HW*1.04,sc=im.width/Wt,Ht=im.height/sc,p=PJ(s.x,s.y,0);g.drawImage(im,p[0]-Wt/2,p[1]-(Ht-8*HH-Wt*.018),Wt,Ht);return true}
function drawSite(g,s){if(s.kind==='village'&&villageArt(g,s)){siteFlag(g,s);return}if(s.kind==='merc'&&mercArt(g,s))return;const sk=P[0]?P[0].style:'west';const c=siteSprite(s.kind,sk==='norse'?'norse':s.kind==='village'?'west':sk);const p=PJ(s.x,s.y,0);g.drawImage(c,p[0]-c.ox,p[1]-c.oy,c.width/c.sc,c.height/c.sc);
 const t=performance.now()/1000;
 if(s.kind==='merc'){const f=PJ(s.x+2.9,s.y+3.4,2);for(let k=0;k<4;k++){const ph=(t*1.6+k/4)%1;g.globalAlpha=1-ph;g.fillStyle=ph<.4?'#ffcf4a':'#ff7a2a';g.beginPath();g.arc(f[0]+Math.sin(ph*9+k)*2,f[1]-ph*12,3.2*(1-ph)+1,0,7);g.fill()}g.globalAlpha=1}
 siteFlag(g,s)}
function siteFlag(g,s){const t=performance.now()/1000;const fp=PJ(s.x+3.6,s.y+.4,0);g.strokeStyle='#4a3420';g.lineWidth=1.6;g.beginPath();g.moveTo(fp[0],fp[1]);g.lineTo(fp[0],fp[1]-44);g.stroke();
 const col=s.kind==='merc'?'#c03a2a':s.o>=0?PCOL[s.o]:'#e8e0d0';g.fillStyle=col;g.beginPath();g.moveTo(fp[0],fp[1]-44);for(let k=0;k<=6;k++){const xx=fp[0]+k*3,yy=fp[1]-44+Math.sin(t*4+k*.8)*1.4;g.lineTo(xx,yy)}for(let k=6;k>=0;k--){const xx=fp[0]+k*3,yy=fp[1]-34+Math.sin(t*4+k*.8)*1.4;g.lineTo(xx,yy)}g.fill();g.strokeStyle='rgba(0,0,0,.4)';g.lineWidth=.6;g.stroke();
 if(s.cp>0&&s.cby>=0){const c2=PJ(s.x+2,s.y+2,0);g.fillStyle='rgba(0,0,0,.55)';g.fillRect(c2[0]-26,c2[1]-70,52,7);g.fillStyle=PCOL[s.cby];g.fillRect(c2[0]-25,c2[1]-69,50*Math.min(1,s.cp),5)}}
function FIREFX(cull){const t=performance.now()/1000;for(const b of blds){if(b.dead||b.built<1)continue;const hf=b.hp/bMaxHp(b),nF=b.burn?3:hf<.25?3:hf<.5?2:hf<.7?1:0;if(!nF)continue;if(b.o!==0&&!vis[(b.y+1)*W+b.x+1])continue;const c=PJ(b.x+b.w/2,b.y+b.h/2,0);if(!cull(c[0],c[1],160))continue;const zm=(ZMX[b.type]||100)*.45;
 for(let s=0;s<nF;s++){const bx=c[0]+(s-1)*b.w*9,by=c[1]-zm*(.6+.4*((s*37+b.id)%3)/3);for(let k=0;k<6;k++){const ph=(t*1.3+k/6+s*.31+b.id*.17)%1;g2fl(bx+Math.sin(ph*7+k)*3,by-ph*22,(1-ph)*6+1.5,ph)}
  for(let k=0;k<4;k++){const ph=(t*.4+k/4+s*.2)%1;ctx.globalAlpha=(1-ph)*.45;ctx.fillStyle='#3a3430';ctx.beginPath();ctx.arc(bx+ph*14+Math.sin(ph*5)*3,by-22-ph*40,4+ph*10,0,7);ctx.fill()}}ctx.globalAlpha=1}}
function g2fl(x,y,r,ph){ctx.globalAlpha=Math.min(1,(1-ph)*1.3);ctx.fillStyle=ph<.25?'#fff0a0':ph<.55?'#ffb030':'#e0501a';ctx.beginPath();ctx.ellipse(x,y,r*.75,r,0,0,7);ctx.fill()}
