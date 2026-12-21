/* ---------- custom soldier designer ---------- */
const CS_BASE={foot:{u:'militia',b:'barracks',n:'Swordsman'},spear:{u:'spear',b:'barracks',n:'Spearman'},archer:{u:'archer',b:'range',n:'Archer'},rider:{u:'knight',b:'stable',n:'Rider'}};
const CS_HATS=[['none','Bare head'],['cap','Cap'],['cap2','Feather cap'],['cap3','Helmet'],['kettle','Kettle hat'],['fur','Fur hat'],['kabuto','Kabuto'],['turban','Turban'],['hood','Hood']];
const CS_WPN={foot:[['sword','Sword'],['axe2','Axe'],['bigsword','Great sword'],['katana','Katana'],['javelin','Javelins']],spear:[['spear','Spear']],archer:[['bow','Bow'],['longbow','Longbow'],['xbow','Crossbow']],rider:[['sword','Sword'],['javelin','Javelins'],['lance','Lance']]};
const CS_COLS=[null,'#8a2a22','#2f5a3a','#3a4f8a','#c08a2a','#5a3a6a','#2a2a30','#f0e6d0'];
const CS_STATS=[['atk','Attack'],['arm','Armor'],['hp','Health'],['spd','Speed']],CS_PTS=6;
let CSD=[];try{CSD=JSON.parse(localStorage.getItem('boc-cust')||'[]')||[]}catch(e){CSD=[]}
const csSave=()=>{try{localStorage.setItem('boc-cust',JSON.stringify(CSD))}catch(e){}};
const csNew=()=>({name:'Royal Guard',base:'foot',hat:'cap3',wpn:'sword',shield:true,armored:true,cape:false,paint:false,tunic:null,pts:{atk:2,arm:2,hp:2,spd:0}});
function csLook(d){const hat=d.hat==='none'?null:d.hat;if(d.base==='rider')return {rider:d.armored?'knight':'scout',kn:d.armored?1:0,barding:d.armored&&d.cape?1:0,ov:{hat,wpn:d.wpn==='lance'?undefined:d.wpn,shield:d.shield,cape:d.cape?1:0,tunic:d.tunic}};
 if(d.base==='archer')return {k:d.wpn==='xbow'?'xbow':'archer',ov:{hat,armored:d.armored,longbow:d.wpn==='longbow'?1:0,cape:d.cape?1:0,tunic:d.tunic,paint:d.paint?1:0}};
 if(d.base==='spear')return {k:'spear',ov:{hat,armored:d.armored,cape:d.cape?1:0,tunic:d.tunic,paint:d.paint?1:0}};
 return {k:d.wpn==='bigsword'?'champ':'militia',ov:{hat,armored:d.armored,wpn:d.wpn,shield:d.wpn==='bigsword'?false:d.shield,cape:d.cape?1:0,tunic:d.tunic,paint:d.paint?1:0}}}
// a designed soldier wears the painting of the regular unit closest to its design
function csArt(d){const a=(d.pts&&d.pts.arm)||0,sp=(d.pts&&d.pts.spd)||0;if(d.base==='spear')return a>=3?'halberd':a>=1?'pikeman':'spear';if(d.base==='archer')return a>=2?'elitearcher':'archer';
 if(d.base==='rider')return sp>=2&&a<2?(sp>=3?'scout':'lightcav'):a>=3?'paladin':a>=1?'cavalier':'knight';return a>=3?'champ':a>=2?'longsword':a>=1?'manatarms':'militia'}
function csApply(){for(const k of [0,1,2]){const id='cs'+k;for(const bt in CS_BASE){const tr=B[CS_BASE[bt].b].train;const i=tr.indexOf(id);if(i>=0)tr.splice(i,1)}
  const d=CSD[k];if(!d){continue}const base=U[CS_BASE[d.base].u],p=d.pts;const cost={};for(const r in base.cost)cost[r]=Math.round(base.cost[r]*1.25/5)*5;
  U[id]=Object.assign({},base,{n:(d.name||'Custom soldier').slice(0,20),look:id,ph:Math.max(1,base.ph),atk:Math.round(base.atk*(1+.12*p.atk)*10)/10,arm:[base.arm[0]+p.arm,base.arm[1]+p.arm],hp:Math.round(base.hp*(1+.15*p.hp)),spd:Math.round(base.spd*(1+.07*p.spd)*100)/100,cost,custom:1,uu:0,art:csArt(d),d:`Your own design, based on the ${CS_BASE[d.base].n.toLowerCase()}.`});
  LOOK[id]=csLook(d);B[CS_BASE[d.base].b].train.push(id);if(typeof uC!=='undefined')for(const key of [...uC.keys()])if(key.startsWith(id))uC.delete(key);
  ICON['u_'+id]=iconCanvas(g=>{const cav=d.base==='rider';g.save();g.translate(32,cav?54:56);const s=cav?1.75:2.3;g.scale(s,s);drawUnit(g,id,0,1,0,'idle',null,true);g.restore()},['#6a4b2e','#2a1b10'])}}
let csK=0,csCur=null;
function showDesigner(){csK=0;csCur=JSON.parse(JSON.stringify(CSD[0]||csNew()));csRender();$('#csScr').hidden=false}
function csRender(){const d=csCur,used=Object.values(d.pts).reduce((a,b)=>a+b,0);const seg=(key,list,cur)=>`<div class="seg wrap" data-cs="${key}">${list.map(([v,n])=>`<button data-v="${v}" class="${String(cur)===String(v)?'on':''}">${n}</button>`).join('')}</div>`;
 const tog=(key,n)=>`<button class="seg1 ${d[key]?'on':''}" data-cst="${key}">${n}: ${d[key]?'Yes':'No'}</button>`;
 $('#csBody').innerHTML=`<div class="seg" id="csSlot">${[0,1,2].map(k=>`<button data-v="${k}" class="${k===csK?'on':''}">${CSD[k]?CSD[k].name.slice(0,10):'Empty slot'}</button>`).join('')}</div>
 <div class="csrow"><canvas id="csCv" width="300" height="300"></canvas><div class="cscol"><input id="csName" maxlength="20" value="${(d.name||'').replace(/"/g,'')}" placeholder="Soldier name">
 <h3>Kind</h3>${seg('base',Object.entries(CS_BASE).map(([k,v])=>[k,v.n]),d.base)}
 <h3>Points ${CS_PTS-used} left</h3>${CS_STATS.map(([k,n])=>`<div class="csst"><span>${n}</span><button class="seg1" data-csm="${k}">−</button><b>${'●'.repeat(d.pts[k])}${'○'.repeat(Math.max(0,4-d.pts[k]))}</b><button class="seg1" data-csp="${k}">+</button></div>`).join('')}</div></div>
 <h3>Weapon</h3>${seg('wpn',CS_WPN[d.base],d.wpn)}<h3>Helmet</h3>${seg('hat',CS_HATS,d.hat)}
 <h3>Tunic</h3><div class="row wrap">${CS_COLS.map((c,i)=>`<button class="seg1 sw2 ${String(d.tunic)===String(c)?'on':''}" data-csc="${i}" style="background:${c||PCOL[0]}">${c?'':'Team'}</button>`).join('')}</div>
 <div class="row wrap">${tog('armored','Armor')}${d.base!=='spear'&&d.base!=='archer'?tog('shield','Shield'):''}${tog('cape','Cape')}${d.base!=='rider'?tog('paint','War paint'):''}</div>
 <p class="sub">Trains at the ${B[CS_BASE[d.base].b].n} from the Feudal Phase, for a quarter more than a regular ${CS_BASE[d.base].n.toLowerCase()}.</p>`;
 const L=$('#csBody');L.querySelectorAll('[data-cs]').forEach(sg=>sg.querySelectorAll('button').forEach(b=>b.onclick=()=>{csRead();const k=sg.dataset.cs;d[k]=b.dataset.v;if(k==='base'){d.wpn=CS_WPN[d.base][0][0]}csRender()}));
 L.querySelectorAll('[data-cst]').forEach(b=>b.onclick=()=>{csRead();d[b.dataset.cst]=!d[b.dataset.cst];csRender()});L.querySelectorAll('[data-csc]').forEach(b=>b.onclick=()=>{csRead();d.tunic=CS_COLS[+b.dataset.csc];csRender()});
 L.querySelectorAll('[data-csp]').forEach(b=>b.onclick=()=>{csRead();const k=b.dataset.csp;if(used<CS_PTS&&d.pts[k]<4)d.pts[k]++;csRender()});L.querySelectorAll('[data-csm]').forEach(b=>b.onclick=()=>{csRead();const k=b.dataset.csm;if(d.pts[k]>0)d.pts[k]--;csRender()});
 $('#csSlot').querySelectorAll('button').forEach(b=>b.onclick=()=>{csK=+b.dataset.v;csCur=JSON.parse(JSON.stringify(CSD[csK]||csNew()));csRender()});csDraw()}
function csRead(){const n=$('#csName');if(n)csCur.name=n.value.trim()||'Custom soldier'}
function csDraw(){const c=$('#csCv');if(!c)return;const g=c.getContext('2d');g.clearRect(0,0,300,300);const gr=g.createRadialGradient(150,130,20,150,150,170);gr.addColorStop(0,'#7a6a4a');gr.addColorStop(1,'#2a1b10');g.fillStyle=gr;g.fillRect(0,0,300,300);
 {const civ=SETUP&&SETUP.civ||'english',t=csArt(csCur),reg=PEOPLE[civ]||'west',fb=REGFB[reg];const sp=typeof artSprite==='function'&&artOn()?artSprite(['u_'+t+'_'+civ,'u_'+t+'_'+reg,fb?'u_'+t+'_'+fb:null,'u_'+t].filter(Boolean),0):null;
  if(sp){const H=(csCur.base==='rider'?250:262)/(sp.bf||1)*.92,w=sp.width*H/sp.height;g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(150,282,w*.3,10,0,0,7);g.fill();g.drawImage(sp,150-w/2,282-H*.97,w,H);return}else if(typeof artOn==='function'&&artOn()&&!csDraw._w){csDraw._w=1;setTimeout(()=>{csDraw._w=0;if(!$('#csScr').hidden)csDraw()},500)}}
 LOOK.csPrev=csLook(csCur);U.csPrev=Object.assign({},U[CS_BASE[csCur.base].u],{look:'csPrev'});g.save();g.translate(150,csCur.base==='rider'?250:262);const s=csCur.base==='rider'?5.2:7;g.scale(s,s);drawUnit(g,'csPrev',0,1,0,'idle',{vr:0},false);g.restore();delete U.csPrev}
$('#csBtn').onclick=showDesigner;$('#csClose').onclick=()=>{$('#csScr').hidden=true};
$('#csSaveB').onclick=()=>{csRead();CSD[csK]=JSON.parse(JSON.stringify(csCur));csSave();csApply();toast(`${csCur.name} saved. Train them at the ${B[CS_BASE[csCur.base].b].n}.`,'good');csRender()};
$('#csDel').onclick=()=>{if(!CSD[csK])return;CSD[csK]=null;while(CSD.length&&!CSD[CSD.length-1])CSD.pop();csSave();csApply();csCur=csNew();csRender()};
csApply();

/* ---------- sandbox (kid-friendly) ---------- */
/* v128: the sandbox has its own setup (the New game screen with the war settings swapped for two switches): map, size, how many kingdoms, and who may fight */
let sbSetup=0;
function sbSetupMode(on){sbSetup=on?1:0;$('#setupH').textContent=on?'Kids sandbox':'New game';$('#suSand').hidden=!on;$('#suDiffRow').hidden=!!on;$('#suVicRow').hidden=!!on;{const n=$('#nomadSeg');if(n&&n.parentElement)n.parentElement.hidden=!!on}$('#newBtn').textContent=on?'Start sandbox':'Start game'}
function sbxNote(){const x=S.sbx||{};return x.me&&x.ai?'Everybody may fight.':x.me?'You may attack; the computer holds its fire.':x.ai?'The computer may attack; your side holds its fire.':'Nobody will attack you.'}
function startSandbox(){$('#title').hidden=true;$('#end').hidden=true;$('#loading').hidden=false;setTimeout(()=>{newGame(Object.assign({},SETUP,{diff:0,peace:9999,res:'high',vmode:'conquest'}),false);S.sandbox=true;S.sbx={me:SETUP.sbMe?1:0,ai:SETUP.sbAi?1:0};if(S.sbx.ai)for(const p of P)if(p.ai)p.ai.nextWave=Math.max(120,p.ai.nextWave-S.peace);$('#loading').hidden=true;beginPlay();
 toast('Sandbox: '+sbxNote()+' Resources never run out, and buildings go up fast. Build anything you like!','good')},30)}
function sandboxTick(){if(!S||!S.sandbox)return;const r=P[0].res;for(const k of R4)if(r[k]<5000)r[k]=5000;for(const k of STRAT)if((r[k]||0)<200)r[k]=200}
$('#sandBtn').onclick=()=>{sbSetupMode(1);$('#setupScr').hidden=false;const c=$('#setupScr .card');if(c)c.scrollTop=0};
/* ---------- quick battle: everyone starts in the chosen age with a town and an army already standing ---------- */
function quickTown(p,noBoss){const tc=blds.find(b=>b.o===p.i&&b.type==='tc');if(!tc)return;const cx=tc.x+2,cy=tc.y+2;
 const made=[];const put=t=>{for(const [ph,from,to] of ERA_BLD)if(t===from&&p.phase>=ph)t=to;if(!B[t]||B[t].ph>p.phase)return null;const d=B[t];if(d.water)return null;const free=(x,y)=>{for(let yy=y-1;yy<=y+d.h;yy++)for(let xx=x-1;xx<=x+d.w;xx++){if(xx<1||yy<1||xx>=W-1||yy>=H-1)return false;const i=yy*W+xx;if(block[i]||occ[i]||ter[i]!==0||resT[i])return false}return true};for(let r=5;r<=24;r++){const c=[];for(let y=cy-r;y<=cy+r;y++)for(let x=cx-r;x<=cx+r;x++)if(Math.max(Math.abs(x-cx),Math.abs(y-cy))===r&&free(x,y))c.push([x,y]);if(c.length){const q=c[(c.length*.37*(made.length+1))%c.length|0];return mkBld(t,p.i,q[0],q[1],true)}}return null};
 for(const t of ['house','house','house','house','house','house','house','house','farmstead','storehouse','barracks','range','stable','smith','market','workshop','castle','factory','refinery','airfield','tower','tower'])made.push(put(t));
 const out=(b,t)=>{const q=freeAround(b);if(q)mkUnit(t,p.i,q.x,q.y)};for(let i=0;i<10;i++)out(tc,'villager');
 const N={barracks:8,range:6,stable:4,workshop:2,factory:3,airfield:2};for(const b of made){if(!b||!N[b.type])continue;const tl=trainList(b).filter(t=>U[t]&&!U[t].hero&&t!=='spy'&&t!=='villager'&&t!=='transport'&&U[t].tag!=='vil'&&U[t].ph<=p.phase&&!eraOut(p,t)).sort((a,c)=>U[a].ph-U[c].ph);if(!tl.length)continue;for(let i=0;i<N[b.type];i++){let t=tl[i%2===0?tl.length-1:Math.max(0,tl.length-2)];/* v126: one great machine each, the rest ordinary units */if(U[t].boss&&(noBoss||bossHas(p))){const nb=tl.filter(k=>!U[k].boss);if(!nb.length)continue;t=nb[nb.length-1]}out(b,t)}}
 /* v126: and the great machine of the age, one each */{const bt=p.phase>=10?'titan':p.phase>=7?'landship':p.phase>=3?'juggernaut':null;if(bt&&!noBoss&&U[bt]&&!bossHas(p))out(tc,bt)}
 for(const r of R4)p.res[r]+=800;if(p.phase>=7)p.res.oil=(p.res.oil||0)+150;calcPop(p)}
function startQuick(){$('#title').hidden=true;$('#end').hidden=true;$('#loading').hidden=false;setTimeout(()=>{newGame(Object.assign({},SETUP,{quick:1,peace:0}),false);$('#loading').hidden=true;beginPlay();toast('Quick battle: your town and army are ready. '+PHASE[P[0].phase]+' Phase.','good')},30)}
{const qb=$('#quickBtn');if(qb)qb.onclick=startQuick}

/* ---------- tournaments ---------- */
let TN=null;
const tournOk=()=>S&&P[0]&&P[0].phase>=1&&P[0].phase<6&&!S.mission&&!S.tut&&!S.hot&&S.t>=(S.tournT||0);
function tournAct(){const p=P[0],c={food:150,gold:100};if(!tournOk()){toast(P[0].phase<1?'Tournaments need the Town Phase.':'The lists are being repaired. Try again later.','bad');return}if(!afford(p,c)){toast('A tournament costs 150 food and 100 gold.','bad');return}pay(p,c);showTourn()}
function tournTick(){if(!S||!S.fest||!(S.fest[0]>S.t)||S._festSeen===S.fest[0])return;S._festSeen=S.fest[0];if(!tournOk()||!$('#dipScr').hidden||S.spectate)return;
 setTimeout(()=>{if(!$('#dipScr').hidden)return;dipAsk({i:0,civN:'The Master of the Games'},'“The people are feasting! Shall we hold a tournament? The festival pays for it.”',()=>showTourn(),()=>{},'Hold a tournament','Not now')},800)}
function showTourn(){S.tournT=S.t+240;paused=true;TN={g:null,step:0,res:[],t:0,phase:'pick',foe:P.find(p=>p.i&&p.alive!==false)||P[0]};$('#tourPick').hidden=false;$('#tourDone').hidden=true;$('#tourInfo').textContent='Choose your contest.';$('#tourScr').hidden=false;tournSize();requestAnimationFrame(tournLoop)}
function tournSize(){const c=$('#tourCv'),w=Math.min(640,innerWidth*.9),h=Math.min(300,innerHeight*.52);c.style.width=w+'px';c.style.height=h+'px';c.width=w*2;c.height=h*2}
function tournStart(g){TN.g=g;TN.step=0;TN.res=[];TN.phase='play';TN.t=0;TN.tap=null;TN.wind=(Math.random()-.5)*.6;$('#tourPick').hidden=true;$('#tourInfo').textContent=g==='joust'?'Tap when the marker is in the gold zone as you charge!':'Tap to loose your arrow when the sight is over the gold!';sfx('horn')}
$('#tourJ').onclick=()=>tournStart('joust');$('#tourA').onclick=()=>tournStart('archery');
$('#tourCv').addEventListener('pointerdown',()=>{if(!TN||TN.phase!=='play'||TN.tap!=null)return;tournTap()});
function tournTap(){if(TN.g==='joust'){const nd=Math.sin(TN.t*5.2);TN.tap=Math.round(Math.max(0,100-Math.abs(nd)*120));sfx('clang')}else{const [x,y]=archAim();const d=Math.hypot(x,y);TN.tap=Math.max(0,10-Math.floor(d*10));TN.hit=[x,y];sfx('bow')}}
function archAim(){const t=TN.t;return [Math.sin(t*2.1)*.75+TN.wind*Math.sin(t*.7),Math.sin(t*3.3+1)*.55]}
function tournLoop(ts){if(!TN||$('#tourScr').hidden)return;const dt=TN.last?Math.min(.05,(ts-TN.last)/1000):1/60;TN.last=ts;TN.t+=dt;const c=$('#tourCv'),g=c.getContext('2d'),w=c.width,h=c.height;g.setTransform(1,0,0,1,0,0);
 const bgn=TN.g==='joust'?'i_tourney_joust':'i_tourney_arch',bg=typeof ARTS!=='undefined'&&ARTS.has(bgn)&&artOn()?artImg(bgn):null;
 if(bg){const sc=Math.max(w/bg.width,h/bg.height);g.drawImage(bg,(w-bg.width*sc)/2,(h-bg.height*sc)/2,bg.width*sc,bg.height*sc)}else{
 const sky=g.createLinearGradient(0,0,0,h);sky.addColorStop(0,'#8ec4e8');sky.addColorStop(.55,'#d8ecf4');sky.addColorStop(.56,'#6a9a3a');sky.addColorStop(1,'#3e6a24');g.fillStyle=sky;g.fillRect(0,0,w,h);
 for(let k=0;k<7;k++){const x=w*(k+.5)/7;g.fillStyle=['#c0302a','#3a6ad8','#d8a020','#3aa060'][k%4];g.beginPath();g.moveTo(x-30,h*.5);g.lineTo(x,h*.32);g.lineTo(x+30,h*.5);g.fill();g.fillStyle='#efe6d0';g.fillRect(x-26,h*.5-2,52,h*.06)}}
 if(TN.phase==='pick'){requestAnimationFrame(tournLoop);return}
 if(TN.g==='joust')joustDraw(g,w,h);else archDraw(g,w,h);
 if(TN.phase==='play'){const dur=TN.g==='joust'?2.6:3.2;if(TN.t>=dur){const foe=TN.g==='joust'?Math.round(40+Math.random()*48):Math.max(0,Math.min(10,Math.round(4+Math.random()*6)));const me=TN.tap==null?0:TN.tap;TN.res.push([me,foe]);TN.phase='show';TN.t=0;
   $('#tourInfo').textContent=TN.g==='joust'?(TN.tap==null?`Too late! You never lowered your lance. ${foe} to your 0.`:me>foe?`Your lance shatters on his shield! ${me} to ${foe}.`:me===foe?`Both lances break! ${me} to ${foe}.`:`He strikes truer: ${foe} to your ${me}.`):(TN.tap==null?`You held your arrow too long! They score ${foe}.`:`You score ${me}. They score ${foe}.`);sfx(me>foe?'fanfare':'thud')}}
 else if(TN.phase==='show'&&TN.t>1.6){TN.step++;if(TN.step>=3)tournEnd();else{TN.phase='play';TN.t=0;TN.tap=null;TN.hit=null;TN.wind=(Math.random()-.5)*.6;$('#tourInfo').textContent=(TN.g==='joust'?'Pass ':'Arrow ')+(TN.step+1)+' of 3. Tap at the right moment!'}}
 requestAnimationFrame(tournLoop)}
function joustDraw(g,w,h){const gy=h*.86,painted=typeof artOn==='function'&&artOn()&&ARTS.has('i_tourney_joust');if(!painted){g.fillStyle='#7a5a34';g.fillRect(w*.06,gy-h*.18,w*.88,h*.035);for(let x=w*.06;x<w*.94;x+=w*.06)g.fillRect(x,gy-h*.18,w*.01,h*.18)}
 const p=TN.phase==='play'?Math.min(1,TN.t/2.6):1,mx=w*.5,s=h/90,an=TN.t*9;const xa=w*.1+(mx-w*.1-w*.07)*p,xb=w*.9-(w*.9-mx-w*.07)*p;
 for(const [x,f,o] of [[xa,1,0],[xb,-1,TN.foe.i]]){const civ=o===0?P[0].civ:(TN.foe&&TN.foe.civ),reg=PEOPLE[civ]||'west',fb=REGFB[reg];const ks=typeof artSprite==='function'&&artOn()?artSprite(['u_knight_'+civ,'u_knight_'+reg,fb?'u_knight_'+fb:null].filter(Boolean),o):null;
  if(ks){const H=s*46/(ks.bf||1),kw=ks.width*H/ks.height;g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(x,gy,kw*.38,s*2.4,0,0,7);g.fill();g.save();g.translate(x,gy);g.scale(f,1);if(p<1)walkDraw(g,ks,kw,H,-H*.97,true,false,TN.t*13,true);else g.drawImage(ks,-kw/2,-H*.97,kw,H);g.restore()}
  else{g.save();g.translate(x,gy);g.scale(s,s);drawUnit(g,'knight',o,f,an,p<1?'walk':'idle',{vr:o?2:0},false);g.restore()}g.strokeStyle='#d8c8a0';g.lineWidth=s*1.4;g.beginPath();g.moveTo(x-f*s*2,gy-s*20);g.lineTo(x+f*s*26,gy-s*(p<1?19:23));g.stroke()}
 if(TN.phase==='show'){const r=TN.res[TN.res.length-1];g.fillStyle='rgba(255,240,200,.9)';for(let k=0;k<12;k++){const a=k/12*6.28;g.fillRect(mx+Math.cos(a)*(10+TN.t*80)*s/2,gy-s*21+Math.sin(a)*(10+TN.t*60)*s/2,s*1.5,s*1.5)}g.font=`bold ${h*.1}px serif`;g.textAlign='center';g.fillStyle=r[0]>r[1]?'#2a6a1a':'#8a1a1a';g.fillText(r[0]>r[1]?'Hit!':r[0]===r[1]?'Even!':'Unhorsed!',mx,h*.2)}
 if(TN.phase==='play'){const bw=w*.5,bx=w*.25,by=h*.08,bh=h*.07;g.fillStyle='rgba(0,0,0,.55)';g.fillRect(bx,by,bw,bh);g.fillStyle='#f2cf6a';g.fillRect(bx+bw*.42,by,bw*.16,bh);g.fillStyle='#e8a040';g.fillRect(bx+bw*.32,by,bw*.1,bh);g.fillRect(bx+bw*.58,by,bw*.1,bh);
  const nd=TN.tap!=null?TN.lockN:Math.sin(TN.t*5.2);if(TN.tap!=null&&TN.lockN==null)TN.lockN=Math.sin(TN.t*5.2);g.fillStyle='#fff';g.fillRect(bx+bw*(.5+nd*.5)-3,by-4,6,bh+8)}else TN.lockN=null;tournScore(g,w,h)}
function archDraw(g,w,h){const cx=w*.5,cy=h*.55,R=h*.36;const rings=['#f4f0e8','#2a2a2a','#3a6ad8','#c0302a','#f2cf6a'];for(let k=0;k<5;k++){g.fillStyle=rings[k];g.beginPath();g.arc(cx,cy,R*(1-k*.2),0,7);g.fill()}
 g.fillStyle='#6a4a2a';g.fillRect(cx-R*.08,cy+R,R*.16,h-cy-R);for(const [k,[me]] of TN.res.entries()){const hp=TN.hits&&TN.hits[k];if(hp){g.fillStyle='#3a2a18';g.fillRect(cx+hp[0]*R-2,cy+hp[1]*R-2,5,5)}}
 g.font=`${h*.05}px sans-serif`;g.textAlign='left';g.fillStyle='#1a1a1a';g.fillText(`Wind ${TN.wind>0?'→':'←'} ${Math.abs(Math.round(TN.wind*20))}`,w*.04,h*.1);
 if(TN.phase==='play'){if(TN.tap!=null){TN.hits=TN.hits||[];if(TN.hits.length<=TN.step)TN.hits[TN.step]=TN.hit}else{const [x,y]=archAim();g.strokeStyle='#111';g.lineWidth=3;const px=cx+x*R,py=cy+y*R;g.beginPath();g.arc(px,py,R*.12,0,7);g.moveTo(px-R*.2,py);g.lineTo(px+R*.2,py);g.moveTo(px,py-R*.2);g.lineTo(px,py+R*.2);g.stroke()}}
 tournScore(g,w,h)}
function tournScore(g,w,h){const me=TN.res.reduce((a,r)=>a+(TN.g==='joust'?(r[0]>r[1]?1:0):r[0]),0),fo=TN.res.reduce((a,r)=>a+(TN.g==='joust'?(r[1]>r[0]?1:0):r[1]),0);g.font=`bold ${h*.06}px sans-serif`;g.textAlign='right';g.fillStyle='#1a1a1a';g.fillText(`You ${me} · ${TN.foe.civN} ${fo}`,w*.96,h*.1)}
function tournEnd(){TN.phase='done';const me=TN.res.reduce((a,r)=>a+(TN.g==='joust'?(r[0]>r[1]?1:0):r[0]),0),fo=TN.res.reduce((a,r)=>a+(TN.g==='joust'?(r[1]>r[0]?1:0):r[1]),0);const win=me>fo,p=P[0];
 let msg;if(win){p.res.gold+=200;p.unrest=Math.max(0,(p.unrest||0)-25);p.st.tourn=(p.st.tourn||0)+1;const champ=units.filter(u=>u.o===0&&isMil(u)&&!ud(u).hero&&(u.rank||0)<3&&(TN.g==='joust'?ud(u).tag==='cav':ud(u).tag==='arc')).sort((a,b)=>(b.xp||0)-(a.xp||0))[0]||units.filter(u=>u.o===0&&isMil(u)&&!ud(u).hero&&(u.rank||0)<3).sort((a,b)=>(b.xp||0)-(a.xp||0))[0];
  if(champ)gainXp(champ,RANKXP[(champ.rank||0)+1]-(champ.xp||0)+1);msg=`Victory! The crowd roars. +200 gold${champ?', and your champion rises in rank':''}.`;if(typeof chron==='function')chron(`Our champion won the ${TN.g==='joust'?'joust':'archery contest'} at the royal tournament.`);sfx('win')}
 else{p.res.gold+=50;p.unrest=Math.max(0,(p.unrest||0)-10);msg=me===fo?'A draw! The crowd enjoyed the show. +50 gold.':`The ${TN.foe.civN} champion wins this time. The crowd still had fun: +50 gold.`}
 $('#tourInfo').textContent=msg;$('#tourDone').hidden=false}
$('#tourDone').onclick=()=>{$('#tourScr').hidden=true;paused=false;TN=null};$('#tourX').onclick=()=>{$('#tourScr').hidden=true;paused=false;TN=null};
/* ---------- painted icons everywhere: build and train buttons, queues, encyclopedia, civ picker ---------- */
// each icon is made once per painting + team colour and reused (re-encoding all ~150 icons whenever any painting
// finished loading froze a phone for over a second, many times a game)
const PICC=new Map();
function paintIcon(kind,type,civ,col){if(typeof artOn!=='function'||!artOn())return null;const reg=PEOPLE[civ]||'west',fb=REGFB[reg],sty=CIVS[civ]?CIVS[civ].style:'west';let n,im;
 const ph=typeof S!=='undefined'&&S&&P&&P[0]?P[0].phase||0:0;const late=ph>=10?'spc':ph>=8?'mod':ph>=6?'ind':null;
 if(kind==='u'){if(type==='cog')type='merchant';if(U[type]&&U[type].art)type=U[type].art;const er=typeof S!=='undefined'&&S&&P&&P[0]?eraOf(0):'';const L=[late?'i_u_'+type+'_'+late:null,'i_u_'+type,type==='sheep'?'a_sheep':null,er?'u_'+type+'_'+er:null,er==='e3'?'u_'+type+'_e2':null,'u_'+type+'_'+civ,'u_'+type+'_'+reg,fb?'u_'+type+'_'+fb:null,'u_'+type].filter(Boolean);[n,im]=artPick(L)}
 else{const d=B[type];if(!d||d.wall||d.road||type==='field')return null;const er=typeof S!=='undefined'&&S&&P&&P[0]?eraOf(0):'';[n,im]=artPick([late?'i_'+type+'_'+late:null,'i_'+type+'_'+sty,'i_'+type,er?'b_'+type+'_'+er:'','b_'+type+'_'+civ,'b_'+type+'_'+sty,type==='dock'?'e_dock':'b_'+type].filter(Boolean))}
 if(!n||!im)return null;const ck=kind+'|'+type+'|'+n+'|'+col;if(PICC.has(ck))return PICC.get(ck);const c=col?recolor(im,col):im;const q=document.createElement('canvas');q.width=q.height=64;const g=q.getContext('2d');
 if(n&&n.indexOf('i_')===0){g.drawImage(c,1,1,62,62)}
 else if(kind==='u'){const bf=(typeof ARTMETA!=='undefined'&&ARTMETA[n])||1,tag=U[type]&&U[type].tag,top=im.height*(1-bf),bh=im.height-top;const s=Math.min(im.width,bh*(tag==='cav'?.78:tag==='shp'||tag==='sie'||tag==='ani'?1.1:.62));const sx=(im.width-s)/2,sy=tag==='shp'||tag==='sie'||tag==='ani'?Math.max(0,im.height-s):Math.max(0,top-s*.04);g.drawImage(c,sx,sy,s,Math.min(s,im.height-sy),2,2,60,60*Math.min(s,im.height-sy)/s)}
 else{const s=Math.max(im.width,im.height);g.drawImage(c,(im.width-s)/2,(im.height-s)/2,s,s,1,1,62,62)}
 const url=q.toDataURL('image/webp',.9);PICC.set(ck,url);return url}
let picKey='',picN=0,picQ=null,picAny=0;
// Icons are made a few at a time (about 5 ms of work per pass) so making them never freezes the game.
let picAt=-1e9;
/* v135: only the icons of this age and the next are painted (and their paintings fetched); the rest wait until an age needs them, or until the encyclopedia, tech tree or map editor is opened (picAll) */
let picAll=0,picLimWas=-1,picBusy=0,picSoon=0;function picLim(){let ph=(typeof SETUP!=='undefined'&&SETUP&&SETUP.startAge)||0;if(typeof S!=='undefined'&&S&&typeof P!=='undefined'&&P)for(const p of P)if(p&&p.alive!==false&&p.phase>ph)ph=p.phase;if(typeof S!=='undefined'&&S&&S.editor)return 99;return ph+1}
function picEverything(){if(picAll)return;picAll=1;try{refreshPaintedIcons(true)}catch(e){}}
function refreshPaintedIcons(force){if(typeof ARTI==='undefined')return;const civ=(typeof S!=='undefined'&&S&&P&&P[0])?P[0].civ:(SETUP&&SETUP.civ)||'english';const col=(typeof S!=='undefined'&&S&&PCOL)?PCOL[0]:null;
 const loaded=Object.values(ARTI).filter(a=>a.ok).length,lim=picAll?99:picLim(),key=civ+'|'+col+'|'+((typeof S!=='undefined'&&S&&P&&P[0])?eraOf(0):'')+'|'+lim;
 /* v135: paintings arrive one by one for minutes on a phone, and each one used to restart the repainting of every icon; now a newly arrived painting waits until four seconds have passed since the last full repaint */
 if(lim!==picLimWas&&!picBusy){/* a new age, or the whole list asked for: redraw the plain tiles of the buildings now in reach */const first=picLimWas<0;picLimWas=lim;if(!first&&typeof ICON!=='undefined'&&ICON&&ICON.u_villager){picBusy=1;try{makeIcons((typeof S!=='undefined'&&S&&P&&P[0]&&P[0].style)||(SETUP&&CIVS[SETUP.civ]?CIVS[SETUP.civ].style:'west'))}catch(e){}picBusy=0;force=true;picSoon=1}}
 if(force||key!==picKey||(loaded!==picN&&performance.now()-picAt>(picSoon?1200:4000))){if(!force&&key===picKey)picSoon=0;picAt=performance.now();picKey=key;picN=loaded;picQ=[];for(const t in U)if((U[t].ph||0)<=lim)picQ.push(['u',t]);for(const t in B)if((B[t].ph||0)<=lim)picQ.push(['b',t]);picQ.civ=civ;picQ.col=col}
 if(!picQ)return;const t0=performance.now();
 while(picQ.length&&performance.now()-t0<5){const [k,t]=picQ.pop();const v=paintIcon(k,t,picQ.civ,picQ.col);if(v&&ICON[k+'_'+t]!==v){ICON[k+'_'+t]=v;picAny=1}}
 if(picQ.length)return;picQ=null;
 if(picAny){picAny=0;if(ICON.u_h_english)ICON.hero=ICON['u_h_'+civ]||ICON.hero;panelDirty=true;lastSig='';try{const bi=$('#bIdle img');if(bi&&ICON.u_villager)bi.src=ICON.u_villager}catch(e){}try{if(!$('#encScr').hidden&&typeof showEnc==='function')showEnc()}catch(e){}if(typeof S==='undefined'||!S||!running)civCardsPainted()}}
function civCardsPainted(){const el=$('#civs');if(!el)return 0;let left=0;el.querySelectorAll('[data-c]').forEach(b=>{const k=b.dataset.c;let ic=null;try{ic=paintIcon('b','tc',k,null)}catch(e){}if(ic){const im=b.querySelector('img');if(im&&im.src!==ic)im.src=ic}else left++});return left}
/* v135: the nation cards ask for their town centre paintings themselves and fill in as each arrives (they no longer wait for the whole icon list) */
let civCardT=0;function civCardsWatch(){if(civCardT)return;let n=0;civCardT=setInterval(()=>{let left=1;try{left=civCardsPainted()}catch(e){}if(!left||++n>120){clearInterval(civCardT);civCardT=0}},250)}
// warm the cache: start loading every civ's town centre and the current civ's people so the menus fill in fast
function warmArt(){if(typeof ARTS==='undefined')return;for(const k of Object.keys(CIVS)){artPick(['b_tc_'+k,'b_tc_'+CIVS[k].style])}}
setTimeout(warmArt,300);setInterval(()=>{try{if(picQ||(performance.now()/100|0)%10===0)refreshPaintedIcons(false)}catch(e){}},100);
{const _mk=makeIcons;makeIcons=function(...a){const r=_mk.apply(this,a);try{picLimWas=picAll?99:picLim();if(!picBusy)refreshPaintedIcons(true)}catch(e){}return r}}
