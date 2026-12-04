
/* ---------- game setup ---------- */
const STARTRES={low:{food:200,wood:200,stone:100,gold:100},std:{food:300,wood:300,stone:200,gold:200},high:{food:1000,wood:1000,stone:1000,gold:1000}};
function newPlayer(i,civ,rl){const p={i,civ,civN:CIVS[civ].n,style:CIVS[civ].style,res:Object.assign({iron:0,horse:0,oil:0},STARTRES[rl]||STARTRES.std),phase:0,techs:[],m:null,pop:0,popCap:0,ai:null,bell:false,hero:0,alive:true,barter:{food:100,wood:100,stone:100},st:{trained:0,kills:0,lost:0,razed:0,gath:0,captured:0}};recomputeMods(p);return p}
function newGame(o,demo){const seed=o.seed!=null?o.seed:(Math.random()*1e9)|0;units=[];blds=[];animals=[];ents=new Map();projs=[];fx=[];rubble=[];sel=[];placing=null;cmdMode=null;pings=[];uC.clear();lastSig='';
 applyColors(o);const nAl=demo?0:Math.min(2,o.allies||0);const nRv=Math.max(1,Math.min(3-nAl,o.rivals||1));const np=1+nAl+nRv;S={t:0,tick:0,nid:1,seed,speed:1.5,diff:o.diff,peace:(o.peace||0)*60,vmode:demo?'conquest':(o.vmode||(o.wonder?'wonder':'conquest')),demo:!!demo,hist:[],tut:!!o.tut,popMax:o.pop||200,size:o.size,opts:o};
 const civs=[o.civ];const pool=CKEYS.filter(k=>k!==o.civ);for(let i=1;i<np;i++){const want=o.rcivs&&o.rcivs[i-1];const wi=want?pool.indexOf(want):-1;civs.push(pool.splice(wi>=0?wi:Math.floor(Math.random()*pool.length),1)[0])}
 P=civs.map((c,i)=>newPlayer(i,c,o.res));for(const p of P)p.team=nAl?(p.i<=nAl?0:1):p.i;S.allies=nAl;S.rivals=nRv;for(let i=1;i<np;i++)aiInit(P[i],o.diff);if(demo)aiInit(P[0],1);
 const mt=o.map==='random'?MKEYS[Math.floor(Math.random()*MKEYS.length)]:o.map;S.mapType=mt;
 const starts=genMap(seed,mt,o.size,np);rnd=Math.random;
 starts.forEach((s,i)=>{const tc=mkBld('tc',i,s[0],s[1],true);const nv=5+P[i].m.extraVil;for(let k=0;k<nv;k++){const p=freeAround(tc);mkUnit('villager',i,p.x,p.y)}for(let k=0;k<2;k++){const p=freeAround(tc);mkUnit('spear',i,p.x,p.y)}const p=freeAround(tc);mkUnit('scout',i,p.x,p.y);calcPop(P[i])});
 if(o.startAge>0){for(const p of P){const k=p.phase=Math.max(0,Math.min(PHASE.length-1,o.startAge|0));recomputeMods(p);p.res.food+=k*300;p.res.wood+=k*300;p.res.gold+=k*300;p.res.stone+=k*150;if(k>=7)p.res.oil=150;eraShift(p)}for(const b of blds)b.hp=bMaxHp(b);for(const u of units)u.hp=uMaxHp(u)}
 if(o.quick&&!demo){for(const p of P)quickTown(p);for(const b of blds)b.hp=bMaxHp(b)}
if(mt==='fortress')for(const tc of blds.filter(b=>b.type==='tc'))fortressWalls(tc);S.wonderWin=S.vmode==='wonder';setupMode(starts);if(o.wild!==false)placeSites(starts);
 computeTerritory();renderGround(seed);computeFog();const tc=blds.find(b=>b.o===0);cam.z=Math.min(VW,VH)<500?(VW>VH?.62:.78):1;centerOn(tc.x+2,tc.y+3);makeIcons(P[0].style);setupHudIcons()}
function setupHudIcons(){for(const r of R4)$('#r-'+r+' img').src=ICON[r];for(const r of STRAT){ICON[r]=ICON[r]||stratIcon(r);const im=$('#r-'+r+' img');if(im)im.src=ICON[r]}$('#r-pop img').src=ICON.pop;$('#bIdle img').src=ICON.u_villager;$('#bArmy img').src=ICON.army;$('#bBox img').src=ICON.box;$('#bHome img').src=ICON.b_tc}
const enc=a=>{let s='';for(let i=0;i<a.length;i++)s+=a[i].toString(36);return s};
// positions are saved to 2 decimals, but never rounded up into the next tile (27.996 -> 27.99, not 28.00, which may be a wall or building)
function sv2(v){const r=+v.toFixed(2);return Math.floor(r)===Math.floor(v)?r:Math.floor(v)+.99}
function save(key='boc-save2'){if(!running||!S||S.editor)return false;try{const data={v:2,meta:{civ:P[0].civN,map:(MAPS[S.mapType]||{}).n||S.mapType||'',t:Math.floor(S.t),when:Date.now(),phase:PHASE[P[0].phase]},S:Object.assign({},S),W,H,
 P:P.map(p=>({i:p.i,civ:p.civ,res:p.res,phase:p.phase,techs:p.techs,bell:p.bell,autoRep:p.autoRep,king:p.king,prisoners:p.prisoners,faith:p.faith,unrest:p.unrest,wed:p.wed,team:p.team,upg:p.upg,st:p.st,barter:p.barter,hero:p.hero,alive:p.alive,ai:p.ai?Object.assign({},p.ai,{waves:[...p.ai.waves]}):null})),
 U:units.map(u=>({id:u.id,type:u.type,o:u.o,x:sv2(u.x),y:sv2(u.y),hp:u.hp,carry:u.carry,ct:u.ct,gar:u.gar,cargo:u.cargo,face:u.face,task:u.task,xp:u.xp,rank:u.rank,hungry:u.hungry,spyCd:u.spyCd,exposed:u.exposed,ab:u.ab,abCd:u.abCd,abCd2:u.abCd2,insp:u.insp,kills:u.kills,vn:u.vn,ve:u.ve,stance:u.stance,home:u.home,fuel:u.fuel,back:u.back})),
 B:blds.map(b=>({id:b.id,type:b.type,o:b.o,x:b.x,y:b.y,hp:b.hp,built:b.built,queue:b.queue,rally:b.rally,gar:b.gar,started:b.started,cp:b.cp,slots:b.slots,wonderT:b.wonderT,locked:b.locked,g3:B[b.type].gate?1:undefined,lvl:b.lvl,upgT:b.upgT,burn:b.burn})),
 A:animals.map(a=>({id:a.id,type:a.type,o:a.o,x:sv2(a.x),y:sv2(a.y),hp:a.hp,food:a.food,carc:a.carc,hx:a.hx,hy:a.hy})),
 ter:enc(ter),el:enc(elevL),cl:enc(cliffM),rt:enc(resT),tk:enc(treeK),ex:enc(explored),ra:Array.from(resA,v=>Math.round(v)),cam:{x:cam.x,y:cam.y,z:cam.z}};
 localStorage.setItem(key,JSON.stringify(data));return true}catch(e){if(key!=='boc-save2')toast('Not enough space on this phone to save there.','bad');return false}}
function hasSave(){try{return !!localStorage.getItem('boc-save2')}catch(e){return false}}
function load(key='boc-save2'){let d;try{d=JSON.parse(localStorage.getItem(key))}catch(e){return false}if(!d||d.v!==2)return false;
 applyColors(d.S.opts);alloc(d.W,d.H);units=[];blds=[];animals=[];ents=new Map();projs=[];fx=[];rubble=[];sel=[];placing=null;cmdMode=null;pings=[];uC.clear();lastSig='';S=Object.assign({},d.S);
 P=d.P.map(q=>{const p=newPlayer(q.i,q.civ,'std');Object.assign(p,{res:Object.assign({iron:0,horse:0,oil:0},q.res),phase:q.phase,techs:q.techs,bell:q.bell,autoRep:q.autoRep,king:q.king,team:q.team,upg:q.upg,st:q.st,barter:q.barter,hero:q.hero,alive:q.alive,prisoners:q.prisoners,faith:q.faith||0,unrest:q.unrest||0,wed:q.wed});if(q.ai)p.ai=Object.assign({},q.ai,{waves:new Set(q.ai.waves)});recomputeMods(p);civEra(p);return p});
 for(let i=0;i<N;i++){if(d.el){elevL[i]=+d.el[i];cliffM[i]=+d.cl[i]}ter[i]=parseInt(d.ter[i],36);resT[i]=parseInt(d.rt[i],36);treeK[i]=parseInt(d.tk[i],36);explored[i]=+d.ex[i];resA[i]=d.ra[i];if(resT[i]===7){resT[i]=0;resA[i]=0}block[i]=resT[i]?1:0}
 const oldG=[];for(const q of d.B){const b=Object.assign({k:'b',w:B[q.type].w,h:B[q.type].h,cd:Math.random(),dmgT:0},q);if(B[b.type].gate&&!b.g3){b.w=b.h=1;oldG.push(b)}blds.push(b);ents.set(b.id,b);stampB(b,true)}gateFix(oldG);
 for(const q of d.U){const u=Object.assign({k:'u',path:null,cd:0,an:0,th:Math.random(),rp:0,r:RAD[U[q.type].tag]||.3,swing:0,work:0,nav:U[q.type].nav?1:0,air:U[q.type].air?1:0,aura:null},q);units.push(u);ents.set(u.id,u)}
 for(const q of d.A){const a=Object.assign({k:'a',face:1,an:0,path:null,cd:0,th:1,r:.32,fl:0},q);animals.push(a);ents.set(a.id,a)}
 for(const p of P)calcPop(p);computeTerritory();renderGround(S.seed);computeFog();Object.assign(cam,d.cam);clampCam();makeIcons(P[0].style);setupHudIcons();return true}

/* ---------- loop ---------- */
let last=performance.now(),acc=0,uiT=0,miniT=0;
function updAuras(){for(const u of units)u.aura=null;for(const p of P){const h=p.hero&&ents.get(p.hero);if(!h||h.gar)continue;const k=ud(h).hero;for(const u of units){if(u.o!==p.i||u===h||u.gar||!isMil(u))continue;if(Math.hypot(u.x-h.x,u.y-h.y)<=7)u.aura=k}}}
function tick(){S.t+=DT;S.tick++;pathBudget=0;
 for(const b of blds.slice())if(!b.dead)updBld(b,DT);
 for(const u of units.slice())if(!u.dead){const ox=u.x,oy=u.y;u.work=0;updUnit(u,DT);if(u.work&&u.o===0)workSfx(u);else if(u.mv&&u.o===0&&!u.nav)stepSfx(u);const mv=Math.abs(u.x-ox)+Math.abs(u.y-oy);u.chg=mv>.001?Math.min(12,(u.chg||0)+mv):Math.max(0,(u.chg||0)-DT*2)}
 for(const a of animals.slice())if(!a.dead)updAnimal(a,DT);
 if(roadDirty)roadSync();cargoFollow();
 if(S.tick%2===0)separate();
 if(S.tick%20===3){v102Tick();chatTick();airfieldTick();eraTick();hillTick();relicTick();moraleTick();weatherTick();wildTick();spectTick();iceTick();siegeTick();afterTick();wxEventTick();routTick();upgTick();faithTick();sandboxTick();tournTick();if(S.tick%100===43)unrestTick();if(S.tick%200===123)marriageTick();if(S.tick%400===201)prisonAITick();if(S.tick%100===63)supplyTick();if(S.tick%600===301)aiSpyTick();if(!S.court&&!S.editor&&!S.spectate)courtInit();battleTick();eventTick();eventEffects();courtTick();if(S.tick%100===7)adviseTick();if(S.tick%200===3)dipTick()}if(S.tick%40===9)seaTradeTick();if(S.tick%10===5)wolfTick();if(S.tick%20===13)ferryTick();if(S.tick%10===0)abilTick();if(S.tick%20===7)oilTick(DT*20);if(S.tick%200===31)for(const q of P)if(q.barter)for(const r in q.barter)q.barter[r]+=(100-q.barter[r])*.02;if(S.tick%100===13)for(const q of P)if(q.alive===false&&q.i!==0)for(const u of units.slice())if(u.o===q.i&&!u.dead)kill(u,null,true);if(S.tick%4===1)mineTick();if(S.tick%40===21){aiSiegeTick();tauntTick()}if(S.tick%600===37)stratAITick();if(S.tick%600===0)histTick();if(S.tick%40===0)achTick();
 if(S.tick%20===7)for(const p of P)if(p.alive)autoRepair(p);
 if(S.tick%20===11)freeTick();
 for(const p of projs){p.t+=DT;if(p.t>=p.dur){const t=ents.get(p.tid);if(p.boom)sfx('boom',p.tx,p.ty);if(p.boom)fx.push({k:'boom',x:p.tx,y:p.ty,t:0,life:.55+p.boom*.15,s:p.boom,air:t&&t.air?1:0});if(t&&!t.dead&&!(t.k==='u'&&t.gar)){hit(t,p.d,p.o,p.aid);if(p.kind==='rock'||p.kind==='ball')impact(p.tx,p.ty,t.k==='b'?3:1.5,t.k==='b'?5:0,t.k==='b'?debCol(t):DEBC_STONE,t.o===0&&t.k==='b'?18:0)}
   if(p.splash){for(const u of units){if(u.gar||!isEnemy(p.o,u.o)||u===t)continue;if(Math.hypot(u.x-p.tx,u.y-p.ty)<p.splash)hit(u,p.d*.6,p.o,p.aid)}fx.push({k:'dust',x:p.tx,y:p.ty,t:0,life:.8,s:.5})}p.done=1}
  else{const t=ents.get(p.tid);if(t&&!t.gar){const c=ec(t);p.tx=c.x;p.ty=c.y}}}
 projs=projs.filter(p=>!p.done);for(const f of fx)f.t+=DT;fx=fx.filter(f=>f.t<f.life);for(const r of rubble)r.t+=DT;rubble=rubble.filter(r=>r.t<600);
 if(S.tick%5===0)computeFog();
 if(S.tick%20===0){updAuras();for(const p of P){calcPop(p);if(p.ai&&p.alive)aiTick(p)}if(!storyTick())checkEnd();if(S.peace&&Math.abs(S.t-S.peace)<.6)toast('The ceasefire is over. War begins!','bad')}
 if(terrDirty&&S.tick%10===0)computeTerritory();
 if(S.tick%600===0)save()}
function defeat(p){p.alive=false;if(p.i!==0&&!S.spectate)chron(`The ${p.civN} were defeated${isEnemy(0,p.i)?'':', though they were our allies'}.`,true);for(const u of units.slice())if(u.o===p.i)kill(u,null,true);for(const b of blds.slice())if(b.o===p.i)kill(b,null,true);if(p.i!==0)toast(p.civN+' has been defeated!','good')}
function checkEnd(){if(!running)return;for(const p of P){if(!p.alive)continue;const alive=!modeDefeat(p)&&(blds.some(b=>b.o===p.i&&(b.type==='tc'||b.type==='castle'||b.type==='wonder')&&b.built>=1)||units.some(u=>u.o===p.i&&canBuild(u)));if(!alive){if(p.i===0&&!S.spectate&&!S.hot){endGame(false,modeDefeat(p)?(vmode()==='regicide'?'Your king is dead.':'Your last castle has fallen.'):undefined);return}defeat(p);if(myTeam(p.i))toast('Your ally '+p.civN+' has fallen!','bad')}}
 if(S.hot&&hotEnd())return;
 if(!S.spectate&&P.filter(p=>p.i!==0&&!myTeam(p.i)).every(p=>!p.alive)){const ch=S.mission&&typeof CAMP2!=='undefined'&&CAMP.concat(CAMP2).find(c=>c.id===S.mission.id);endGame(true,ch?ch.outro:S.allies?'You and your allies stand victorious.':undefined);return}
 launchTick();if(S.wonderWin)for(const b of blds){if(b.type==='wonder'&&b.built>=1&&S.t-b.wonderT>=600+(P[b.o].phase>=8?LIFT:0)&&P[b.o].alive){endGame(myTeam(b.o),P[b.o].phase>=8?(b.o===0?'Your rocket has reached orbit. The space race, and the crown, are yours.':'The '+P[b.o].civN+' won the space race.'):b.o===0?'Your Wonder stood for ten years. The crown is yours.':P[b.o].civN+' held their Wonder for ten years.');return}}}
function endGame(win,msg){recordGame(win);if(!S.spectate)chron(win?`Victory! ${courtTitle()||'Our ruler'} triumphed${msg?': '+msg:'.'}`:`Our realm fell${msg?': '+msg:'.'}`,true);sfx(win?'win':'lose');histTick();achEnd(win);running=false;try{localStorage.removeItem('boc-save2')}catch(e){}$('#hud').hidden=true;$('#end').hidden=false;$('#endTitle').textContent=(win?'Victory':'Defeat')+(PROF.name?' for '+PROF.name:'');
 $('#endSub').textContent=msg||(win?'Every rival crown has fallen.':'Your town has fallen. Rebuild and try again.');const t=Math.floor(S.t);
 const rows=[['',...P.map(p=>p.i===0?(PROF.name||'You'):(myTeam(p.i)?'Ally: ':'')+p.civN)],['Civilization',...P.map(p=>p.civN)],['Leader',...P.map(p=>p.ai&&LEADERS[p.civ]?leaderName(p):'—')],['Play style',...P.map(p=>p.ai?(AIPERS[p.ai.pers]||AIPERS.balanced).n:'—')],['Units trained',...P.map(p=>p.st.trained)],['Units killed',...P.map(p=>p.st.kills)],['Units lost',...P.map(p=>p.st.lost)],['Buildings razed',...P.map(p=>p.st.razed)],['Buildings captured',...P.map(p=>p.st.captured||0)],['Resources gathered',...P.map(p=>Math.floor(p.st.gath))],['Phase',...P.map(p=>PHASE[p.phase])],['Relics held',...P.map(p=>(S.relics||[]).filter(r=>{const b=r.t&&ents.get(r.t);return b&&b.o===p.i}).length)]];
 $('#endStats').innerHTML=`<tr><td colspan="${P.length+1}">Game time ${Math.floor(t/60)} min</td></tr>`+rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('');setTimeout(drawChart,50);endHook(win);reportHook(win)}
function frame(now){const dt=Math.min(.25,(now-last)/1000);last=now;sprNew=0;folkUpdate(dt*(S&&S.speed||1));debUpdate(dt);hotTick(dt);
 if(running&&!paused){acc+=dt*S.speed;let n=0;const maxT=S.speed>1?8:4;while(acc>=DT&&n<maxT){tick();acc-=DT;n++;if(!running)break}if(n>=maxT)acc=Math.min(acc,DT)}
 else if(!running&&S){cam.x+=dt*16;cam.y+=dt*5;if(cam.x>W*HW*.55)cam.x=-H*HW*.55;if(cam.y>(W+H)*HH*.75)cam.y=(W+H)*HH*.2}
 keyPan(dt);adaptRes(dt);edTick();render();
 if(running){uiT+=dt;miniT+=dt;if(panelDirty||uiT>.25){uiT=0;panelDirty=false;renderPanel();updTop()}if(miniT>.35){miniT=0;drawMini();updGroups();updAlert();setSpeedLbl()}}
 requestAnimationFrame(frame)}

/* ---------- screens ---------- */
const SETUP={hot:1,hotT:60,civ:'english',map:'mainland',size:'m',rivals:1,allies:0,diff:1,peace:0,wonder:1,vmode:'wonder',res:'std',pop:200,color:'blue',roof:'auto',seasons:1,startAge:0,reveal:0,nofog:0};
try{Object.assign(SETUP,JSON.parse(localStorage.getItem('boc-setup')||'{}'))}catch(e){}
if(!CIVS[SETUP.civ])SETUP.civ='english';
function segUI(id,opts,key){const el=$('#'+id);el.innerHTML=opts.map(([v,l])=>`<button data-v="${v}" class="${String(SETUP[key])===String(v)?'on':''}">${l}</button>`).join('');
 el.onclick=e=>{const b=e.target.closest('[data-v]');if(!b)return;const v=b.dataset.v;SETUP[key]=isNaN(+v)?v:+v;el.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));saveSetup();updSetupInfo()}}
function saveSetup(){try{localStorage.setItem('boc-setup',JSON.stringify(SETUP))}catch(e){}}
function updSetupInfo(){const c=CIVS[SETUP.civ];$('#civinfo').innerHTML=`<b>${c.n}</b>: ${c.bonus} Unique unit: <b>${U[c.uu].n}</b>. Hero: <b>${U[c.hero].n}</b>.`;$('#mapinfo').textContent=SETUP.map==='random'?'A surprise map type.':MAPS[SETUP.map].d}
function buildTitle(){const el=$('#civs');el.innerHTML=CKEYS.map(k=>{const c=CIVS[k];const sp=bSprite('house',c.style,0,2,undefined,k);const ic=iconCanvas(g=>{const w=sp.width/sp.sc,h=sp.height/sp.sc,s=Math.min(52/w,52/h);g.drawImage(sp,32-w*s/2,34-h*s/2,w*s,h*s)});return`<button data-c="${k}" class="${k===SETUP.civ?'on':''}"><img src="${ic}" alt="">${c.n}</button>`}).join('');
 el.onclick=e=>{const b=e.target.closest('[data-c]');if(!b)return;SETUP.civ=b.dataset.c;el.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));saveSetup();updSetupInfo()};
 regMaps();segUI('mapType',[...MKEYS.map(k=>[k,MAPS[k].n]),...Object.keys(MAPS).filter(k=>k.startsWith('custom:')).map(k=>[k,MAPS[k].n]),['random','Random']],'map');segUI('mapSize',[['s','Small'],['m','Medium'],['l','Large']],'size');segUI('rivals',[[1,'1'],[2,'2'],[3,'3']],'rivals');segUI('allies',[[0,'None'],[1,'1 ally'],[2,'2 allies']],'allies');
 segUI('diff',[[0,'Easy'],[1,'Normal'],[2,'Hard'],[3,'Brutal']],'diff');segUI('peace',[[0,'None'],[5,'5 min'],[10,'10 min'],[15,'15 min'],[20,'20 min'],[30,'30 min'],[45,'45 min'],[60,'1 hour'],[90,'90 min']],'peace');segUI('victory',Object.entries(VMODES),'vmode');
 segUI('startRes',[['low','Low'],['std','Standard'],['high','High']],'res');segUI('popLim',[[100,'100'],[200,'200'],[300,'300']],'pop');segUI('pcolor',Object.keys(COLORS).map(k=>[k,`<i class="sw" style="background:${COLORS[k]}"></i>${k[0].toUpperCase()+k.slice(1)}`]),'color');segUI('proof',[['auto','By style'],['red','Red tile'],['blue','Blue slate'],['green','Copper green'],['slate','Grey slate'],['gold','Gold tile'],['black','Black slate']],'roof');segUI('seasons',[[1,'On'],[0,'Off']],'seasons');segUI('startAge',PHASE.map((n,i)=>[i,n]),'startAge');segUI('reveal',[[0,'Unexplored (black)'],[1,'Explored']],'reveal');segUI('nofog',[[0,'On'],[1,'Off: see everything']],'nofog');updSetupInfo();$('#contBtn').hidden=!hasSave()}
function showTitle(){running=false;paused=false;$('#hud').hidden=true;$('#setupScr').hidden=true;$('#pause').hidden=true;$('#end').hidden=true;$('#title').hidden=false;
 newGame({civ:CKEYS[Math.floor(Math.random()*CKEYS.length)],map:['mainland','lakes','coast'][Math.floor(Math.random()*3)],size:'s',rivals:1,diff:1,peace:0,wonder:0,res:'high',pop:200},true);
 for(const tc of blds.filter(b=>b.type==='tc')){for(const [t,dx,dy] of [['house',-3,0],['house',5,1],['barracks',0,6],['farmstead',6,-3],['sentry',-2,-2],['house',-3,3],['field',5,5],['storehouse',-5,-4]]){if(canPlace(t,tc.x+dx,tc.y+dy,tc.o,false))mkBld(t,tc.o,tc.x+dx,tc.y+dy,true)}}
 computeTerritory();explored.fill(1);buildTitle();cam.z=VW<700?.7:.9;const t0=blds[0];centerOn(t0.x+2,t0.y+2)}
function startGame(){$('#title').hidden=true;$('#end').hidden=true;$('#loading').hidden=false;setTimeout(()=>{newGame(Object.assign({},SETUP),false);$('#loading').hidden=true;beginPlay();
 toast('Tap a villager, then tap a tree, bush or animal to start gathering.','good')},30)}
function beginPlay(){running=true;paused=false;lastAtk=null;pierPurge();$('#chatBtn').hidden=!!S.spectate||!chatLeaders().length;chatLog={};if(S&&S.t<1&&!S.hot)hotSetup();$('#hotClock').hidden=!(S&&S.hot);$('#allyBtn').hidden=!(S.allies>0||P.length>1);$('#hud').hidden=false;lastSig='';panelDirty=true;{const hc=$('#hudArms');if(hc){hc.style.display='';const g=hc.getContext('2d');g.clearRect(0,0,hc.width,hc.height);paintArms(g,hc.width,hc.height,PROF)}}updTop();drawMini();setSpeedUI();setSpeedLbl();updGroups()}
function setSpeedUI(){$('#speed').querySelectorAll('button').forEach(b=>b.classList.toggle('on',+b.dataset.s===S.speed))}
$('#newBtn').onclick=startGame;
$('#contBtn').onclick=()=>{$('#loading').hidden=false;setTimeout(()=>{const ok=load();$('#loading').hidden=true;if(ok){$('#title').hidden=true;beginPlay();toast('Welcome back.','good')}else{toast('That save could not be loaded','bad');$('#contBtn').hidden=true}},30)};
$('#againBtn').onclick=startGame;$('#endTitleBtn').onclick=showTitle;
$('#menuBtn').onclick=()=>{paused=true;save();setSpeedUI();{const e=$('#perfLine');if(e)e.textContent=perfText()}$('#pause').hidden=false};
$('#resumeBtn').onclick=()=>{paused=false;$('#pause').hidden=true;setSpeedLbl()};
$('#quitBtn').onclick=()=>{save();showTitle()};
$('#speed').onclick=e=>{const b=e.target.closest('[data-s]');if(!b)return;S.speed=+b.dataset.s;setSpeedUI()};
const helpFilter=()=>{const f=$('#helpFind');if(!f)return;const q=f.value.trim().toLowerCase();for(const dt of document.querySelectorAll('#helpScr dl.help dt')){const dd=dt.nextElementSibling,ok=!q||dt.textContent.toLowerCase().includes(q)||(dd&&dd.textContent.toLowerCase().includes(q));dt.style.display=ok?'':'none';if(dd&&dd.tagName==='DD')dd.style.display=ok?'':'none'}};{const f=$('#helpFind');if(f)f.oninput=helpFilter}
const helpOpen=()=>{const f=$('#helpFind');if(f){f.value='';helpFilter()}$('#helpScr').hidden=false};$('#helpBtn').onclick=helpOpen;$('#help2Btn').onclick=helpOpen;$('#helpClose').onclick=()=>{$('#helpScr').hidden=true};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&running){save();if(!paused){paused=true;$('#pause').hidden=false;setSpeedUI()}}});
addEventListener('pagehide',save);addEventListener('resize',resize);

resize();makeResSprites();makeResSprites2();makeSway();showTitle();requestAnimationFrame(frame);
window.__boc={tourn:g=>{showTourn();if(g)tournStart(g)},cov:()=>{const civs=Object.keys(CIVS);const miss={u:{},b:{}};for(const c of civs){const reg=PEOPLE[c]||"west",fb=REGFB[reg],sty=CIVS[c].style;for(const t of Object.keys(U)){const L=["u_"+t+"_"+c,"u_"+t+"_"+reg,fb?"u_"+t+"_"+fb:null,"u_"+t].filter(Boolean);if(!L.some(n=>ARTS.has(n)))(miss.u[t]=miss.u[t]||[]).push(c);else if(!L.some(n=>ARTS.has(n+"_b"))&&!["shp","sie","ani"].includes(U[t].tag))(miss.u[t+"(back)"]=miss.u[t+"(back)"]||[]).push(c)}for(const t of Object.keys(B)){const d=B[t];if(!d.w||d.wall||d.flat||d.road)continue;const L=["b_"+t+"_"+c,"b_"+t+"_"+sty,t==="dock"?"e_dock":"b_"+t];if(!L.some(n=>ARTS.has(n)))(miss.b[t]=miss.b[t]||[]).push(c)}}for(const k in miss.u)if(miss.u[k].length===civs.length)miss.u[k]="ALL";for(const k in miss.b)if(miss.b[k].length===civs.length)miss.b[k]="ALL";return miss},showInside:b=>showInside(b),setTruce:(...a)=>setTruce(...a),checkEnd:()=>checkEnd(),get running(){return running},artSprite:(...a)=>artSprite(...a),walkDraw:(...a)=>walkDraw(...a),actDraw:(...a)=>actDraw(...a),get S(){return S},get P(){return P},get units(){return units},get blds(){return blds},get animals(){return animals},tick,newGame,setRun:v=>{running=v},cam,centerOn,mkUnit,mkBld,canPlace,drawUnit,
 fast(n){for(let i=0;i<n;i++){tick();if(!running)break}},mkUnit,render,AU,SFX,musTick,bSprite,CIVS,moveTo:(us,x,y)=>{moveGroup(us,{x,y});for(let i=0;i<0;i++);},save,load,act,tap,confirmPlace,endGame,groupTask,get placing(){return placing},sel:()=>sel,setSel:a=>{sel=a;panelDirty=true},get W(){return W},ter:()=>ter,terr:()=>terr,explored:()=>explored,resT:()=>resT,get pathBudget(){return pathBudget},X:s=>eval(s)};
})();
