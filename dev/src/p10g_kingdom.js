
/* ---------- kingdom name, coat of arms, career record ---------- */
const TINCT=[['#c8202a','Red'],['#1f4fa8','Blue'],['#1f7a3a','Green'],['#5a2a7a','Purple'],['#1a1a1a','Black'],['#e8c040','Gold'],['#eeeeee','Silver'],['#c86a1a','Orange']];
const DIVS=[['plain','Plain'],['pale','Halves'],['fess','Top & bottom'],['quarter','Quarters'],['chevron','Chevron'],['bend','Diagonal'],['saltire','Saltire'],['cross','Cross']];
const CHARGES=[['lion','Lion'],['eagle','Eagle'],['crown','Crown'],['tower','Tower'],['fleur','Fleur-de-lis'],['star','Star'],['sword','Swords'],['none','None']];
const SHIELDS=[['heater','Heater'],['round','Round'],['kite','Kite']];
const PROF={name:'',f1:0,f2:5,div:'plain',ch:'lion',cc:5,sh:'heater'};try{Object.assign(PROF,JSON.parse(localStorage.getItem('boc-profile')||'{}'))}catch(e){}
const saveProf=()=>{try{localStorage.setItem('boc-profile',JSON.stringify(PROF))}catch(e){}armsC.clear()};
const kName=()=>PROF.name?PROF.name:'Your kingdom';
function shieldPath(g,sh,w,h){g.beginPath();if(sh==='round'){g.ellipse(w/2,h/2,w/2,h/2,0,0,7)}else if(sh==='kite'){g.moveTo(w*.08,h*.05);g.lineTo(w*.92,h*.05);g.quadraticCurveTo(w*.96,h*.45,w/2,h);g.quadraticCurveTo(w*.04,h*.45,w*.08,h*.05)}else{g.moveTo(0,0);g.lineTo(w,0);g.lineTo(w,h*.5);g.quadraticCurveTo(w,h*.86,w/2,h);g.quadraticCurveTo(0,h*.86,0,h*.5);g.closePath()}}
function drawCharge(g,ch,cx,cy,s,col){g.fillStyle=col;g.strokeStyle=col;g.lineCap='round';g.lineJoin='round';const P2=(pts)=>{g.beginPath();g.moveTo(cx+pts[0][0]*s,cy+pts[0][1]*s);for(const p of pts.slice(1))g.lineTo(cx+p[0]*s,cy+p[1]*s);g.closePath();g.fill()};
 if(ch==='star'){const pts=[];for(let k=0;k<10;k++){const a=-Math.PI/2+k*Math.PI/5,r=k%2?.38:.9;pts.push([Math.cos(a)*r,Math.sin(a)*r])}P2(pts)}
 else if(ch==='crown'){P2([[-.8,.45],[-.8,-.35],[-.45,.05],[0,-.6],[.45,.05],[.8,-.35],[.8,.45]]);g.fillRect(cx-.85*s,cy+.5*s,1.7*s,.25*s);for(const x of [-.8,0,.8]){g.beginPath();g.arc(cx+x*s,cy+(x?-.42:-.68)*s,.13*s,0,7);g.fill()}}
 else if(ch==='tower'){g.fillRect(cx-.5*s,cy-.45*s,1*s,1.25*s);for(const x of [-.5,-.12,.26])g.fillRect(cx+x*s,cy-.7*s,.24*s,.3*s);g.fillStyle='rgba(0,0,0,.55)';g.beginPath();g.moveTo(cx-.18*s,cy+.8*s);g.lineTo(cx-.18*s,cy+.35*s);g.arc(cx,cy+.35*s,.18*s,Math.PI,0);g.lineTo(cx+.18*s,cy+.8*s);g.fill()}
 else if(ch==='fleur'){g.beginPath();g.moveTo(cx,cy-.95*s);g.quadraticCurveTo(cx+.38*s,cy-.4*s,cx,cy+.15*s);g.quadraticCurveTo(cx-.38*s,cy-.4*s,cx,cy-.95*s);g.fill();for(const d of [-1,1]){g.beginPath();g.moveTo(cx+d*.1*s,cy+.05*s);g.quadraticCurveTo(cx+d*.95*s,cy-.6*s,cx+d*.75*s,cy+.15*s);g.quadraticCurveTo(cx+d*.6*s,cy+.35*s,cx+d*.2*s,cy+.3*s);g.fill()}g.fillRect(cx-.55*s,cy+.25*s,1.1*s,.16*s);g.beginPath();g.moveTo(cx-.12*s,cy+.4*s);g.lineTo(cx+.12*s,cy+.4*s);g.lineTo(cx,cy+.9*s);g.fill()}
 else if(ch==='sword'){for(const d of [-1,1]){g.save();g.translate(cx,cy);g.rotate(d*Math.PI/4);g.fillRect(-.08*s,-.75*s,.16*s,1.2*s);g.beginPath();g.moveTo(-.08*s,-.75*s);g.lineTo(0,-.98*s);g.lineTo(.08*s,-.75*s);g.fill();g.fillRect(-.34*s,.42*s,.68*s,.12*s);g.fillRect(-.06*s,.52*s,.12*s,.3*s);g.beginPath();g.arc(0,.88*s,.1*s,0,7);g.fill();g.restore()}}
 else if(ch==='eagle'){P2([[0,-.75],[.14,-.55],[.1,-.3],[.95,-.62],[.75,-.1],[.4,.05],[.22,.25],[.4,.8],[0,.55],[-.4,.8],[-.22,.25],[-.4,.05],[-.75,-.1],[-.95,-.62],[-.1,-.3],[-.14,-.55]]);g.beginPath();g.arc(cx,cy-.68*s,.17*s,0,7);g.fill()}
 else if(ch==='lion'){P2([[-.55,.85],[-.45,.2],[-.7,-.05],[-.55,-.2],[-.3,-.05],[-.15,-.55],[.05,-.85],[.38,-.82],[.45,-.6],[.3,-.5],[.35,-.3],[.65,-.45],[.62,-.25],[.25,-.05],[.3,.3],[.65,.55],[.5,.85],[.25,.6],[0,.5],[-.2,.85]]);g.lineWidth=.1*s;g.beginPath();g.moveTo(-.5*s+cx,.4*s+cy);g.quadraticCurveTo(cx-.95*s,cy+.2*s,cx-.85*s,cy-.35*s);g.stroke()}}
const armsC=new Map();
function armsCanvas(w,h,o){const k=w+'x'+h;let c=armsC.get(k);if(c)return c;c=document.createElement('canvas');const sc=2;c.width=w*sc;c.height=h*sc;const g=c.getContext('2d');g.scale(sc,sc);paintArms(g,w,h,PROF);armsC.set(k,c);return c}
function paintArms(g,w,h,pf){const c1=TINCT[pf.f1][0],c2=TINCT[pf.f2][0];g.save();shieldPath(g,pf.sh,w,h);g.fillStyle=c1;g.fill();g.save();shieldPath(g,pf.sh,w,h);g.clip();g.fillStyle=c2;
 const d=pf.div;if(d==='pale')g.fillRect(w/2,0,w/2,h);else if(d==='fess')g.fillRect(0,h*.45,w,h);else if(d==='quarter'){g.fillRect(w/2,0,w/2,h*.45);g.fillRect(0,h*.45,w/2,h)}else if(d==='chevron'){g.beginPath();g.moveTo(0,h*.85);g.lineTo(w/2,h*.35);g.lineTo(w,h*.85);g.lineTo(w,h*.6);g.lineTo(w/2,h*.1);g.lineTo(0,h*.6);g.fill()}
 else if(d==='bend'){g.beginPath();g.moveTo(0,0);g.lineTo(w*.25,0);g.lineTo(w,h*.8);g.lineTo(w,h);g.lineTo(w*.75,h);g.lineTo(0,h*.2);g.fill()}else if(d==='saltire'){g.lineWidth=w*.18;g.strokeStyle=c2;g.beginPath();g.moveTo(0,0);g.lineTo(w,h);g.moveTo(w,0);g.lineTo(0,h);g.stroke()}else if(d==='cross'){g.fillRect(w*.41,0,w*.18,h);g.fillRect(0,h*.36,w,h*.16)}
 if(pf.ch!=='none'){const plain=d==='plain'||d==='pale'||d==='fess'||d==='chevron'||d==='bend';const s=Math.min(w,h)*(plain?.3:.22);const cc=TINCT[pf.cc][0];const at=[[w/2,h*.45]];if(d==='quarter'||d==='saltire'||d==='cross'){at.length=0;at.push([w/2,h*.44])}
  for(const [x,y] of at){g.save();g.shadowColor='rgba(0,0,0,.45)';g.shadowBlur=s*.15;drawCharge(g,pf.ch,x,y,s,cc);g.restore()}}
 const gl=g.createLinearGradient(0,0,w,h);gl.addColorStop(0,'rgba(255,255,255,.28)');gl.addColorStop(.5,'rgba(255,255,255,0)');gl.addColorStop(1,'rgba(0,0,0,.25)');g.fillStyle=gl;g.fillRect(0,0,w,h);g.restore();
 shieldPath(g,pf.sh,w,h);g.lineWidth=Math.max(1.2,w*.05);g.strokeStyle='#2a1a0c';g.stroke();g.restore()}
/* banner over the player's town centers and castles */
function ARMSFX(){if(!P[0]||(S&&S.hot))return;const c=armsCanvas(18,22);for(const b of blds){if(b.o!==0||b.built<1||(b.type!=='tc'&&b.type!=='castle'))continue;const p=PJ(b.x+b.w+.35,b.y+b.h-.8,0);
 ctx.strokeStyle='#3a2a18';ctx.lineWidth=1.8;ctx.beginPath();ctx.moveTo(p[0],p[1]);ctx.lineTo(p[0],p[1]-62);ctx.stroke();ctx.fillStyle='#c8a050';ctx.beginPath();ctx.arc(p[0],p[1]-63,1.8,0,7);ctx.fill();ctx.drawImage(c,p[0]+1.5,p[1]-60,18,22)}}
/* career record */
const CAREER={games:0,wins:0,losses:0,time:0,trained:0,kills:0,lost:0,gath:0,razed:0,villages:0,mercs:0,streak:0,best:0,fastest:0,longest:0,civ:{},maps:{},missions:0};try{Object.assign(CAREER,JSON.parse(localStorage.getItem('boc-career')||'{}'))}catch(e){}
function recordGame(win){if(!S||S.editor||S.spectate||S.recorded)return;if(S.mission&&S.mission.train){S.recorded=1;return}S.recorded=1;const st=P[0].st,c=CAREER;if(S.mission){if(win)c.missions++}
 c.games++;win?c.wins++:c.losses++;c.time+=Math.floor(S.t);c.trained+=st.trained||0;c.kills+=st.kills||0;c.lost+=st.lost||0;c.gath+=Math.floor(st.gath||0);c.razed+=st.razed||0;c.villages+=st.villages||0;c.mercs+=st.mercs||0;
 c.streak=win?c.streak+1:0;c.best=Math.max(c.best,c.streak);if(win&&(!c.fastest||S.t<c.fastest))c.fastest=Math.floor(S.t);c.longest=Math.max(c.longest,Math.floor(S.t));
 const cv=c.civ[P[0].civ]||(c.civ[P[0].civ]={g:0,w:0});cv.g++;if(win)cv.w++;const mn=(MAPS[S.mapType]||{}).n||S.mapType;if(mn){const m=c.maps[mn]||(c.maps[mn]={g:0,w:0});m.g++;if(win)m.w++}
 try{localStorage.setItem('boc-career',JSON.stringify(c))}catch(e){}}
const fmtT=s=>s>=3600?Math.floor(s/3600)+' h '+Math.floor(s%3600/60)+' min':Math.floor(s/60)+' min';
function careerHTML(){const c=CAREER;if(!c.games)return '<p class="sub">No finished games yet. Your record fills in as you win and lose.</p>';
 const fav=Object.entries(c.civ).sort((a,b)=>b[1].g-a[1].g)[0],bestCiv=Object.entries(c.civ).filter(e=>e[1].w).sort((a,b)=>b[1].w/b[1].g-a[1].w/a[1].g)[0];
 const row=(a,b)=>`<tr><td>${a}</td><td>${b}</td></tr>`;
 return `<table class="stats">${row('Games',c.games)}${row('Wins / losses',c.wins+' / '+c.losses+' ('+Math.round(c.wins/c.games*100)+'%)')}${row('Best win streak',c.best+(c.streak?' (now '+c.streak+')':''))}${row('Fastest victory',c.fastest?fmtT(c.fastest):'—')}${row('Longest game',fmtT(c.longest))}${row('Time on the throne',fmtT(c.time))}
  ${row('Units trained',c.trained.toLocaleString())}${row('Enemies slain',c.kills.toLocaleString())}${row('Units lost',c.lost.toLocaleString())}${row('Buildings razed',c.razed.toLocaleString())}${row('Resources gathered',c.gath.toLocaleString())}${row('Villages claimed',c.villages)}${row('Mercenaries hired',c.mercs)}${row('Missions won',c.missions||0)}${c.champ?row('Greatest champion',c.champ.n+' ('+c.champ.u+', '+c.champ.k+' kills)'):''}
  ${fav?row('Favorite civilization',CIVS[fav[0]]?CIVS[fav[0]].n+' ('+fav[1].g+(fav[1].g===1?' game)':' games)'):fav[0]):''}${bestCiv?row('Best civilization',(CIVS[bestCiv[0]]||{n:bestCiv[0]}).n+' ('+bestCiv[1].w+' of '+bestCiv[1].g+' won)'):''}</table>`}
/* kingdom screen */
function showKingdom(){const opt=(k,list)=>`<div class="seg wrap">${list.map(([v,n],i)=>`<button data-pf="${k}:${typeof PROF[k]==='number'?i:v}" class="${String(PROF[k])===String(typeof PROF[k]==='number'?i:v)?'on':''}">${n}</button>`).join('')}</div>`;
 const sw=(k)=>`<div class="seg wrap">${TINCT.map(([c,n],i)=>`<button data-pf="${k}:${i}" class="${PROF[k]===i?'on':''}" title="${n}" aria-label="${n}"><i class="sw" style="background:${c}"></i>${n}</button>`).join('')}</div>`;
 $('#kgBody').innerHTML=`<div class="kgTop"><canvas id="kgArms" width="180" height="220"></canvas><div><h3>Kingdom name</h3><input id="kgName" maxlength="28" placeholder="e.g. Kingdom of Liberty" value="${(PROF.name||'').replace(/"/g,'&quot;')}"><p class="sub">Shown on your banner, in the game and on your record.</p></div></div>
  <h3>Shield</h3>${opt('sh',SHIELDS)}<h3>Main color</h3>${sw('f1')}<h3>Pattern</h3>${opt('div',DIVS)}<h3>Second color</h3>${sw('f2')}<h3>Emblem</h3>${opt('ch',CHARGES)}<h3>Emblem color</h3>${sw('cc')}<h3>Career record</h3>${careerHTML()}`;
 const g=$('#kgArms').getContext('2d');g.clearRect(0,0,180,220);g.save();g.translate(10,8);paintArms(g,160,200,PROF);g.restore();
 $('#kgName').oninput=e=>{PROF.name=e.target.value.trim();saveProf();kgTitle()};
 $('#kgBody').querySelectorAll('[data-pf]').forEach(b=>b.onclick=()=>{const [k,v]=b.dataset.pf.split(':');PROF[k]=typeof PROF[k]==='number'?+v:v;saveProf();const y=$('#kgScr .card').scrollTop;showKingdom();$('#kgScr .card').scrollTop=y;kgTitle()});$('#kgScr').hidden=false}
function kgTitle(){const c=$('#kgMini');if(!c)return;const g=c.getContext('2d');g.clearRect(0,0,c.width,c.height);paintArms(g,c.width,c.height,PROF);$('#kgLbl').textContent=kName()}
$('#kgBtn').onclick=showKingdom;$('#kgClose').onclick=()=>{$('#kgScr').hidden=true};kgTitle();
