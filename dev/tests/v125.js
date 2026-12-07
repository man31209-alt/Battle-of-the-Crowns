// checks for v125: code-audit defects, playtest issues, map editor pieces, computer moats
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); const errs = []; p.on('pageerror', e => errs.push(String(e.stack || e).slice(0, 300)));
  await p.goto('http://localhost:8765/'); await p.waitForTimeout(3500);
  const X = c => p.evaluate(c => __boc.X(c), c); const run = n => p.evaluate(n => { __boc.X('paused=false'); __boc.fast(n) }, n);
  let pass = 0, fail = 0; const ck = (n, ok, d) => { ok ? pass++ : fail++; console.log((ok ? 'PASS ' : 'FAIL ') + n + (ok ? '' : '  ' + JSON.stringify(d))) };
  const game = (o) => X(`newGame(Object.assign({civ:'english',map:'mainland',size:'s',rivals:1,allies:0,diff:1,peace:99,vmode:'conquest',res:'std',pop:200,seasons:0},${JSON.stringify(o || {})}),false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay();paused=false;for(const r in P[0].res)P[0].res[r]=9999;1`);
  const wipe = `(()=>{for(const q of P){if(q.i===0||myTeam(q.i))continue;for(const u of units.slice())if(u.o===q.i)kill(u,0);for(const b of blds.slice())if(b.o===q.i)kill(b,0)}})()`;
  const chapter = async (C, i) => { await X(`startChapter(${C}[${i}])`); await p.evaluate(() => document.querySelector('#storyGo').click()); await p.waitForTimeout(1500); await X(`document.querySelectorAll('.screen').forEach(e=>e.hidden=true);if(typeof beginPlay==='function'&&!running)beginPlay();paused=false;1`) };
  let r;
  // 1 campaign: a task chapter is not won by wiping the rival out; a conquest chapter is
  for (const [C, i, nm] of [['CAMP2', 0, 'Iron and Steam'], ['CAMP3', 2, 'Black Gold'], ['CAMP', 0, 'The Burned Hall']]) {
    await chapter(C, i); await run(40); await X(wipe); await run(200); r = await X(`[running,S.mission&&S.mission.id,S.over||0,document.querySelector('#endScr')?document.querySelector('#endScr').hidden:null]`);
    ck(`campaign: ${nm} goes on after the rival is wiped out`, r[0] === true, r)
  }
  await chapter('CAMP', 2); await run(40); await X(wipe); await run(200); r = await X(`[running]`); ck('campaign: a conquest chapter (Gold for Swords) is still won that way', r[0] === false, r);
  // 2 coastal battery and aircraft
  await game({ startAge: 7 });
  r = await X(`(()=>{const bi=mkUnit('biplane',1,20.5,20.5),ga=mkUnit('dreadnought',1,22.5,20.5),bon=B.coastgun.bon||(B.coastgun.arr&&B.coastgun.arr.bon);const a=dmgTo(60,'p',bon,bi),s=dmgTo(60,'p',bon,ga),aa=dmgTo(U.aagun.atk,U.aagun.at,U.aagun.bon,bi),aa0=dmgTo(U.aagun.atk,U.aagun.at,null,bi),f=dmgTo(U.fighter.atk,U.fighter.at,U.fighter.bon,bi),f0=dmgTo(U.fighter.atk,U.fighter.at,null,bi);return [a,s,aa-aa0,f-f0,!!bon]})()`);
  ck('coastal battery: its ship bonus lands on ships, not on aircraft', r[4] && r[1] - r[0] >= 140 && r[0] < 70, r);
  ck('anti-aircraft gun and fighter keep their bonus against aircraft', r[2] === 30 && r[3] === 12, r);
  // 3 grand bazaar
  await game(); r = await X(`(()=>{const tc=blds.find(b=>b.o===0&&b.type==='tc');const s=aiSpot(0,'market',tc.x,tc.y,4,14);const m=mkBld('market',0,s[0],s[1],true);m.lvl=1;for(const u of units.slice())if(u.o===0)kill(u,null);return m.id})()`);
  const g0 = await X('P[0].res.gold'); await run(1300); const g1 = await X('P[0].res.gold');
  ck('Grand Bazaar: pays 50 gold every minute', Math.round(g1 - g0) === 50, [g0, g1]);
  // 4 computer upgrades a building; 5 computer casts a miracle
  await game({ startAge: 3 }); await X(`(()=>{const p=P[1];for(const r of R4)p.res[r]=9000;const tc=blds.find(b=>b.o===1&&b.type==='tc');const s=aiSpot(1,'temple',tc.x,tc.y,4,14);mkBld('temple',1,s[0],s[1],true);p.faith=290;for(let k=0;k<10;k++){const q=freeAround(tc);mkUnit('longsword',1,q.x,q.y)}})()`);
  await run(2500); r = await X(`[blds.filter(b=>b.o===1&&(b.lvl||b.upgT)).length,Math.round(P[1].faith),!!(S.bless&&S.bless[1])]`);
  ck('computer players upgrade their buildings', r[0] >= 1, r); ck('computer players cast miracles', r[1] < 290 || r[2], r);
  // 6 fuel
  await game({ startAge: 9 }); r = await X(`(()=>{const tc=blds.find(b=>b.o===0&&b.type==='tc');const mk=(t,k)=>{const u=mkUnit(t,0,tc.x+8+k,tc.y-6);u.gnd=0;return u.id};window.FU=[mk('jet',0),mk('heli',1),mk('theli',2),mk('drone',3)];return FU.length})()`);
  await run(200); r = await X(`FU.map(id=>{const u=ents.get(id);return u?Math.round(u.fuel):null})`);
  ck('jets, helicopters and drones burn fuel', r[0] < 4050 && r[1] < 4050 && r[2] <= 4050 && r[3] < 8100 && r.every(v => v != null), r);
  r = await X(`(()=>{for(const b of blds.slice())if(b.o===0&&(b.type==='airfield'||b.type==='carrier'))kill(b,null);const h=ents.get(FU[1]),j=ents.get(FU[0]);h.fuel=1;j.fuel=1;h.hp=uMaxHp(h);j.hp=uMaxHp(j);return 1})()`); await run(400);
  r = await X(`(()=>{const h=ents.get(FU[1]),j=ents.get(FU[0]);return [h?h.hp/uMaxHp(h):0,j&&!j.dead?j.hp/uMaxHp(j):0]})()`);
  ck('out of fuel with no base: a helicopter is unharmed, a jet is not', r[0] === 1 && r[1] < 1, r);
  await game({ startAge: 9 }); r = await X(`(()=>{const tc=blds.find(b=>b.o===0&&b.type==='tc');const gx=clamp(tc.x+10,24,W-44),gy=clamp(tc.y-8,24,H-44);for(let y=gy-22;y<gy+24;y++)for(let x=gx-22;x<gx+24;x++){const i=y*W+x;if(occ[i])continue;ter[i]=0;resT[i]=0;resA[i]=0;block[i]=0;elevL[i]=0;if(cliffM)cliffM[i]=0}const s=aiSpot(0,'airfield',gx,gy,0,14);if(!s)return 'nospot';const af=mkBld('airfield',0,s[0],s[1],true);const u=mkUnit('drone',0,af.x-6.5,af.y-6.5);u.gnd=0;u.orb={x:af.x-12,y:af.y-12,a:0};u.fuel=2;window.DR=u.id;return 1})()`);
  await run(20 * 70); r = await X(`(()=>{const u=ents.get(DR);return u?[!!u.orb,Math.round(u.fuel),u.gnd?1:0,u.task?u.task.k+(u.task.orb?':orb':''):'none']:null})()`);
  ck('drone: flies home for fuel and goes back to its orbit', r && r[0] && r[1] > 50, r);
  r = await X(`(()=>{const af=blds.find(b=>b.o===0&&b.type==='airfield');const u=mkUnit('jet',0,af.x-6.5,af.y-6.5);u.gnd=0;u.fuel=2;u.task={k:'move',x:af.x-16,y:af.y-16};window.JT=u.id;return 1})()`);
  { let best = 99, fu = 0; for (let k = 0; k < 16; k++) { await run(100); const q = await X(`(()=>{const u=ents.get(JT),af=blds.find(b=>b.o===0&&b.type==='airfield');return u?[Math.round(u.fuel),Math.hypot(u.x-(af.x-16),u.y-(af.y-16))]:null})()`); if (q) { if (q[0] > 30) { fu = q[0]; best = Math.min(best, q[1]) } } } r = [fu, Math.round(best)] }
  ck('jet: refuels and then finishes the move it was on', r && r[0] > 30 && r[1] < 6, r);
  r = await X(`(()=>{const u=ents.get(JT);u.back={k:'move',x:5,y:5};S.sel={es:[u]};const b=document.querySelector('[data-k="stop"]');u.task=null;u.gnd=0;u.fl=null;u.fuel=0.01;u.rtb=0;const t={k:'move',x:u.x>W/2?4:W-5,y:u.y};u.task=t;return 1})()`);
  await run(22);
  r = await X(`(()=>{const u=ents.get(JT);S.sel=null;return [u.back&&u.back.x!==5,u.rtb]})()`);
  ck('a newer order replaces the move saved for after refuelling', r && r[0] && r[1], r);
  // 7 ransom with nowhere to return to
  await game(); r = await X(`(()=>{P[1].prisoners=[{type:'knight',o:0,vn:'Test',rank:0,ve:0,kills:0,t:0}];for(const b of blds.slice())if(b.o===0&&(b.type==='tc'||b.type==='castle'))kill(b,null);P[0].res.gold=1000;showAllies();const bt=document.querySelector('[data-payr]');if(!bt)return 'nobtn';bt.click();return [P[0].res.gold,P[1].prisoners.length,units.filter(u=>u.o===0&&u.type==='knight').length]})()`);
  ck('ransom: with no town to return to, the gold and the prisoner both stay', Array.isArray(r) && r[0] === 1000 && r[1] === 1 && r[2] === 0, r);
  // 8 a damaged save
  await game(); await run(60); r = await X(`(()=>{save('boc-t125');const d=JSON.parse(localStorage.getItem('boc-t125'));const n=d.B.length,m=d.U.length;d.B[1].type='nonsense';d.U[0].type='nonsense';d.B[0].queue=[{u:'nonsense',p:0},{t:'nonsense',p:0}];localStorage.setItem('boc-t125',JSON.stringify(d));let ok,th=0;try{ok=load('boc-t125')}catch(e){th=1}let tk=0;try{__boc.fast(40)}catch(e){tk=1}const a=[ok,th,n-blds.length,m-units.length+tk*99];d.B=[{type:'tc'}];d.P=null;localStorage.setItem('boc-t125',JSON.stringify(d));let ok2,th2=0;try{ok2=load('boc-t125')}catch(e){th2=1}localStorage.removeItem('boc-t125');return a.concat([ok2,th2])})()`);
  ck('save: an unknown building or unit type is left out and the game loads', r[0] === true && r[1] === 0 && r[2] === 1 && r[3] === 1, r); ck('save: a damaged slot fails cleanly instead of throwing', r[4] === false && r[5] === 0, r);
  // 9, 10 drawbridge and landing state survive a save
  await game({ startAge: 7 }); r = await X(`(()=>{const tc=blds.find(b=>b.o===0&&b.type==='tc');const s=aiSpot(0,'moat',tc.x,tc.y,6,14);const d=mkBld('drawbridge',0,s[0],s[1],true);d.dbs={alongX:true,he:1,a:1};const u=mkUnit('biplane',0,tc.x+6.5,tc.y-5.5);u.gnd=1;u.alt=0;u.fl={st:'park',b:0,slot:0,px:u.x,py:u.y,v:1};u.fuel=12;save('boc-t125');const ok=load('boc-t125');localStorage.removeItem('boc-t125');const d2=blds.find(b=>b.type==='drawbridge'),u2=units.find(q=>q.type==='biplane'&&q.o===0);return [ok,d2&&d2.dbs,u2&&[u2.gnd,u2.alt,u2.fl&&u2.fl.st,u2.fuel]]})()`);
  ck('save: a raised drawbridge stays raised', r[0] === true && r[1] && r[1].a === 1 && r[1].he === 1, r); ck('save: a parked plane stays parked', r[2] && r[2][0] === 1 && r[2][2] === 'park' && r[2][3] === 12, r);
  // docks: the reason
  await game({ map: 'islands' }); r = await X(`(()=>{explored.fill(1);let mid=null;for(let y=4;y<H-6&&!mid;y++)for(let x=4;x<W-6&&!mid;x++){let ok=true;for(let yy=y-2;yy<=y+3&&ok;yy++)for(let xx=x-2;xx<=x+3;xx++)if(ter[yy*W+xx]!==1||resT[yy*W+xx]||occ[yy*W+xx]){ok=false;break}if(ok)mid=[x,y]}return mid?[canPlace('dock',mid[0],mid[1],0,false),placeWhy('dock',mid[0],mid[1])]:'nowater'})()`);
  ck('dock: out at sea it says it must touch the shore', Array.isArray(r) && r[0] === false && /shore/.test(r[1]), r);
  // moat: finished piece pushes people off and clears routes
  await game(); r = await X(`(()=>{const tc=blds.find(b=>b.o===0&&b.type==='tc');const s=aiSpot(0,'moat',tc.x,tc.y,6,14);const u=mkUnit('spear',0,s[0]+.5,s[1]+.5),v=mkUnit('spear',0,s[0]-3.5,s[1]+.5);v.path=[{x:s[0]+.5,y:s[1]+.5},{x:s[0]+3.5,y:s[1]+.5}];const m=mkBld('moat',0,s[0],s[1],false);onBuilt(m,true);return [(u.x|0)===s[0]&&(u.y|0)===s[1],v.path,block[s[1]*W+s[0]]]})()`);
  ck('moat: a finished piece leaves nobody standing in it and no route through it', r[0] === false && r[1] === null && r[2] === 2, r);
  // upgraded looks per civilisation
  r = await X(`[artPick(['b_tc_up_japanese'])[0],artPick(['b_house_up_malians'])[0],artPick(['b_barracks_up_east'])[0],artPick(['b_market_up_mid'])[0],artPick(['b_stable_up_norse'])[0],ARTLIST.filter(n=>/_up_/.test(n)).length]`);
  ck('upgraded buildings: paintings per civilisation (Keep, Manor) and per tradition', r[0] && r[1] && r[2] && r[3] && r[4] && r[5] >= 60, r);
  // Escape closes How to play
  await p.evaluate(() => { document.querySelectorAll('.screen').forEach(e => e.hidden = true); document.querySelector('#helpScr').hidden = false }); await p.keyboard.press('Escape'); r = await p.evaluate(() => document.querySelector('#helpScr').hidden); ck('Escape closes How to play', r === true, r);
  // map editor pieces
  await X(`localStorage.removeItem('boc-maps');$('#edSize').dataset.v='s';$('#edBase').dataset.v='mainland';startEditor()`); await p.waitForTimeout(700);
  r = await X(`(()=>{let c=null;for(let y=20;y<H-20&&!c;y++)for(let x=20;x<W-20&&!c;x++){let ok=true;for(let yy=y-1;yy<y+8&&ok;yy++)for(let xx=x-1;xx<x+10;xx++){const i=yy*W+xx;if(ter[i]||resT[i]){ok=false;break}}for(const s of S.edStarts)if(Math.abs(s[0]-x)<16&&Math.abs(s[1]-y)<16)ok=false;if(ok)c=[x,y]}window.EC=c;edTool='bld';edBT='barracks';edOwn=0;edObjPaint(c[0]+1,c[1]+1);edBT='tower';edOwn=1;edObjPaint(c[0]+6,c[1]+1);edObjPaint(c[0]+6,c[1]+1);edTool='unit';edUT='knight';edOwn=0;edObjPaint(c[0]+1,c[1]+5);edObjPaint(c[0]+2,c[1]+5);edUT='archer';edOwn=1;edObjPaint(c[0]+6,c[1]+5);edUT='galley';edObjPaint(c[0]+3,c[1]+6);edOwn=3;edUT='spear';edObjPaint(c[0]+8,c[1]+6);const st=S.edStarts[0];edObjPaint(st[0]+1,st[1]+1);edUI();return [S.edObjs.length,!!document.querySelector('#edType'),document.querySelectorAll('[data-own]').length]})()`);
  ck('editor: buildings and units are placed; overlaps, ships on land and start spots are refused', r[0] === 6 && r[1] && r[2] === 4, r);
  r = await X(`(()=>{const snap=Object.assign(edSnapshot(),{name:'bad'});snap.objs=snap.objs.concat([['b','nonsense',0,30,30],['u','knight',9,30,31],'x',['u','knight',0,-5,2]]);const keep=S.edObjs.length;startEditor(snap);let th=0;try{edObjAt(40,40)}catch(e){th=1}return [keep,S.edObjs.length,th]})()`); await p.waitForTimeout(300);
  ck('editor: a map code with unknown pieces loads without them', r[0] === r[1] && r[2] === 0, r);
  r = await X(`(()=>{edPush();edTool='rub';edObjPaint(EC[0]+1,EC[1]+5);const a=S.edObjs.length;edUndoGo();return [a,S.edObjs.length]})()`); ck('editor: Remove piece takes one away and Undo brings it back', r[0] === 5 && r[1] === 6, r);
  r = await X(`(()=>{const ok=edSave(1);const code='BOC1:'+btoa(unescape(encodeURIComponent(JSON.stringify(Object.assign(edSnapshot(),{name:'x'})))));return [ok,myMaps()[S.edName].objs.length,code.length>100]})()`); ck('editor: placed pieces are saved with the map', r[0] === true && r[1] === 6, r);
  await X(`SETUP.map='custom:'+S.edName;SETUP.rivals=1;SETUP.allies=0;$('#edBar').hidden=true;startGame()`); await p.waitForTimeout(2500);
  r = await X(`[blds.filter(b=>b.type==='barracks'&&b.o===0&&b.built>=1).length,blds.filter(b=>(b.type==='tower'||b.type==='sentry')&&b.o===1).length,units.filter(u=>u.type==='knight'&&u.o===0).length,units.filter(u=>u.type==='archer'&&u.o===1).length,units.filter(u=>u.o===3).length,P.length]`);
  ck('editor: the pieces are there when a game starts, for the players in it', r[0] === 1 && r[1] === 1 && r[2] === 2 && r[3] === 1 && r[4] === 0 && r[5] === 2, r);
  // computer moat
  await X(`newGame({civ:'english',map:'mainland',size:'s',rivals:2,allies:0,diff:1,peace:99,vmode:'conquest',res:'high',pop:200,seasons:0,startAge:2},false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay();P[1].ai.pers='turtle';P[2].ai.pers='rusher';paused=false;1`);
  for (let k = 0; k < 5; k++)await run(20 * 170); r = await X(`[blds.filter(b=>b.o===1&&B[b.type].moat).length,blds.filter(b=>b.o===2&&B[b.type].moat).length,units.filter(u=>u.o===1).length]`);
  ck('computer: a Defender digs a moat line, an Aggressive rival does not', r[0] >= 3 && r[1] === 0 && r[2] > 20, r);
  console.log('RESULT pass', pass, 'fail', fail, 'errs', errs.length, errs.slice(0, 3)); await b.close(); process.exit(fail || errs.length ? 1 : 0)
})();
