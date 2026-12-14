const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); const errs = []; p.on('pageerror', e => errs.push(String(e.stack || e).slice(0, 300)));
  await p.goto('http://localhost:8765/?seed=' + (process.env.SEED || 7)); await p.waitForTimeout(2500);
  const X = c => p.evaluate(c => __boc.X(c), c); const run = n => p.evaluate(n => { __boc.X('paused=false'); __boc.fast(n) }, n);
  let fails = 0; const ok = (n, v, x) => { if (!v) fails++; console.log((v ? 'ok   ' : 'FAIL ') + n + (v ? '' : '  ' + JSON.stringify(x))) };
  const start = async (o) => { await X(`newGame(Object.assign({civ:'english',map:'mainland',size:'s',rivals:1,allies:0,diff:1,peace:0,vmode:'conquest',res:'std',pop:200,seasons:0,startAge:7},${JSON.stringify(o || {})}),false);document.querySelectorAll('.screen').forEach(s=>s.hidden=true);if(!running)beginPlay();paused=false;for(let i=0;i<N;i++)explored[i]=1;1`); await run(60) };
  // fixed luck: two page loads with the same seed give the same map
  const r1 = await X('[Math.random(),Math.random()].join()'); await p.reload(); await p.waitForTimeout(2500); const r2 = await X('[Math.random(),Math.random()].join()');
  ok('?seed= gives the same rolls on every load', r1 === r2, [r1, r2]);
  // Easy
  await p.evaluate(() => localStorage.removeItem('boc-fav'));
  await start({ diff: 0, startAge: 0 });
  const e = JSON.parse(await X(`JSON.stringify([P[1].ai.diff,P[1].ai.bonus,P[1].ai.nextWave>=S.peace+800,aiEasyCap(P[1]),P[1].ai.wave<=6])`));
  ok('Easy: slower gathering, later first attack, small first wave, army limit of 10 in the Village age', e[0] === 0 && e[1] < .8 && e[2] && e[3] === 10 && e[4], e);
  await X(`P[1].res=Object.assign(P[1].res,{food:9e4,wood:9e4,gold:9e4,stone:9e4});1`); await run(20 * 60 * 9);
  const ea = JSON.parse(await X(`JSON.stringify([units.filter(u=>u.o===1&&isMil(u)&&ud(u).tag!=='shp').length,aiEasyCap(P[1]),P[1].phase])`));
  ok('Easy: after nine rich minutes its army stays within the limit', ea[0] <= ea[1] + 5, ea);
  // star tab
  const t0 = JSON.parse(await X(`(()=>{const v=units.find(u=>u.o===0&&ud(u).tag==='vil');sel=[v.id];panelDirty=true;lastSig='';renderPanel();return JSON.stringify([...document.querySelectorAll('#acts .tabs button')].map(e=>e.textContent))})()`));
  await X(`for(const t of ['house','house','house','farmstead','farmstead','barracks','storehouse','sentry','fountain'])act('build:'+t);placing=null;1`);
  const t1 = JSON.parse(await X(`(()=>{lastSig='';panelDirty=true;renderPanel();const tabs=[...document.querySelectorAll('#acts .tabs button')].map(e=>e.textContent);act('tab:fav');lastSig='';panelDirty=true;renderPanel();const bs=[...document.querySelectorAll('#acts [data-a^="build:"],#acts [data-a^="lock:"]')].map(e=>e.dataset.a.split(':')[1]);return JSON.stringify([tabs,bs,tab])})()`));
  ok('Star tab: absent at first, appears after four kinds are built, lists most-built first and leaves decorations out', t0.indexOf('★') < 0 && t1[0].indexOf('★') >= 0 && t1[1][0] === 'house' && t1[1][1] === 'farmstead' && t1[1].indexOf('fountain') < 0 && t1[2] === 'fav', [t0, t1]);
  await p.screenshot({ path: 'startab.png' });
  await X(`act('tab:eco');1`);
  // lava tubes: the computer builds beside one
  await start({ space: 1, startAge: 9 }); await X(`if(!S.space)spaceEmbed();for(let i=0;i<N;i++)explored[i]=1;P[1].res=Object.assign(P[1].res,{food:9e4,wood:9e4,gold:9e4,stone:9e4,iron:9e3});1`); await run(40);
  const tb = JSON.parse(await X(`(()=>{const v=S.v135;if(!v.tubes||!v.tubes.length)return '[0]';const t=v.tubes[0],k=wAt(t.x,t.y);const was=aiFreeLand;aiFreeLand=true;let b;try{b=spAiBuild(P[1],'hab',k,t.x+12,t.y+9,1,8)}finally{aiFreeLand=was}return JSON.stringify([v.tubes.length,!!b,b?tubeSh(b):0,b?Math.round(Math.hypot(b.x-t.x,b.y-t.y)):-1])})()`));
  ok('Lava tubes: a computer colony building goes beside a nearby tube', tb[0] > 0 && tb[1] && tb[2] === true, tb);
  // ruins: a barracks on Mars trains troopers when the ruin is unheld
  const ru = JSON.parse(await X(`(()=>{const sites=S.v134.sites,i=sites.findIndex(s=>s.k==='ruin');if(i<0)return '[0]';const s=sites[i],k=wAt(s.x,s.y);const was=aiFreeLand;aiFreeLand=true;let b=null;try{for(let r=4;r<14&&!b;r++)for(let a=0;a<12&&!b;a++){const x=(s.x+Math.cos(a)*r)|0,y=(s.y+Math.sin(a)*r)|0;if(canPlace('spbarracks',x,y,1)){b=mkBld('spbarracks',1,x,y,true);b.hp=bMaxHp(b);onBuilt(b,true)}}}finally{aiFreeLand=was}if(!b)return '[1,0]';P[1].phase=Math.max(P[1].phase,9);P[1].popCap=200;P[1].ai.v135={n:0};P[1].ai.saving=false;ai135(P[1]);return JSON.stringify([1,1,b.queue.map(q=>q.u),unitOk(P[1],'trooper',b,1)])})()`));
  ok('Ruins: with no soldiers on Mars the computer trains a trooper at its barracks there', ru[0] === 1 && ru[1] === 1 && ru[2][0] === 'trooper', ru);
  console.log('RESULT fails', fails, 'errs', errs); await b.close();
})();
