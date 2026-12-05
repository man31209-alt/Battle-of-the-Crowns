// Operation Breakwater played the way a person would: board everything, sail escorted, land, attack the town centre
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--disable-background-timer-throttling', '--disable-renderer-backgrounding'] });
  const p = await b.newPage({ viewport: { width: 844, height: 390 } }); const errs = []; p.on('pageerror', e => errs.push(String(e.stack || e).slice(0, 200)));
  await p.goto('http://localhost:8765/'); await p.waitForTimeout(1500);
  const X = c => p.evaluate(c => __boc.X(c), c);
  const run = async n => { await p.evaluate(n => { __boc.X('paused=false'); __boc.fast(n) }, n) };
  await X("MISS.find(m=>m.id==='beach').start()"); await p.waitForTimeout(1500);
  await X("document.querySelectorAll('.screen').forEach(e=>e.hidden=true);paused=false");
  const st = () => X("'t'+Math.round(S.t)+' cogs '+units.filter(u=>u.o===0&&u.type==='cog').map(c=>(c.cargo||[]).length+(c.task?c.task.k[0]:'-')+'@'+c.x.toFixed(0)+','+c.y.toFixed(0)).join(' ')+' ashoreHome '+units.filter(u=>u.o===0&&!u.nav&&!u.air&&!u.gar&&isMil(u)&&isleAt(u.x,u.y)===window.__hi).length+' ashoreEnemy '+units.filter(u=>u.o===0&&!u.nav&&!u.air&&!u.gar&&isleAt(u.x,u.y)===window.__ei).length+' warships '+units.filter(u=>u.o===0&&u.nav&&u.type!=='cog').length+' foe '+units.filter(u=>u.o===1).length+' run '+running+(running?'':' '+document.querySelector('#endTitle').textContent)");
  console.log(await X("(()=>{const tc=blds.find(b=>b.o===0&&b.type==='tc'),f=blds.find(b=>b.o===1&&b.type==='tc');window.__hi=bIsle(tc);window.__ei=bIsle(f);window.__f=f.id;const m=seaMap();return 'fleet on open sea: '+units.filter(u=>u.o===0&&u.nav).map(u=>u.type+':'+(m.c[(u.y|0)*W+(u.x|0)]===m.big)).join(' ')})()"));
  // board: split the army among the cogs
  await X("(()=>{const cogs=units.filter(u=>u.o===0&&u.type==='cog');const army=units.filter(u=>u.o===0&&!u.nav&&!u.air&&isMil(u)&&!ud(u).amph);army.forEach((u,k)=>{u.task={k:'board',id:cogs[k%cogs.length].id};u.path=null})})()");
  for (let k = 0; k < 12; k++) { await run(200); const s = await st(); console.log('board', s); if (/ashoreHome 0 /.test(s)) break }
  // sail: warships first toward the enemy shore, cogs land beside it
  console.log(await X("(()=>{const f=ents.get(window.__f);const sh=openShore(f.x+2,f.y+2,40);window.__sh=sh;for(const u of units.filter(u=>u.o===0&&u.nav&&u.type!=='cog')){u.task={k:'move',x:sh.x,y:sh.y,amove:1};u.path=null}return 'landing at '+JSON.stringify(sh)})()"));
  await run(300);
  // soften up: battleships bombard the nearest bunkers, the command post calls strikes, minesweeper clears
  for (let k = 0; k < 8; k++) {
    console.log('soften', await X("(()=>{const f=ents.get(window.__f);let n=0;const bk=blds.filter(b=>b.o===1&&(b.type==='bunker'||B[b.type].arr));for(const u of units.filter(u=>u.o===0&&u.nav&&abils120(u).includes('bombard')&&!u.bomb)){const t=bk.sort((a,c)=>Math.hypot(a.x-u.x,a.y-u.y)-Math.hypot(c.x-u.x,c.y-u.y))[0];if(t&&cast120(u,'bombard',t.x+.5,t.y+.5))n++}const cp=blds.find(b=>b.o===0&&b.type==='cmdpost');let c=0;if(cp){const es=units.filter(u=>u.o===1&&!u.nav);const e=es[Math.floor(Math.random()*es.length)];if(e&&callIn(cp,'air',e.x,e.y))c++;const e2=es[Math.floor(Math.random()*es.length)];if(e2&&callIn(cp,'art',e2.x,e2.y))c++}for(const m of units.filter(u=>u.o===0&&u.type==='minesweeper')){m.task={k:'move',x:window.__sh.x,y:window.__sh.y};m.path=null}return 'bombarding '+n+' calls '+c+' bunkers '+bk.length+' foe '+units.filter(u=>u.o===1).length+' seamines '+blds.filter(b=>b.o===1&&b.type==='seamine').length+' gold '+Math.round(P[0].res.gold)})()"));
    await run(600);
  }
  await X("for(const u of units.filter(u=>u.o===0&&ud(u).amph)){u.task={k:'atk',id:window.__f};u.path=null}");
  await X("for(const c of units.filter(u=>u.o===0&&u.type==='cog')){c.task={k:'land',x:window.__sh.x,y:window.__sh.y};c.path=null}");
  for (let k = 0; k < 14; k++) { await run(200); const s = await st(); console.log('sail ', s); if (/cogs( 0.@\d+,\d+)* ashore/.test(s) && / ashoreEnemy [1-9]/.test(s)) break }
  await X("for(const u of units.filter(u=>u.o===0&&!u.nav&&!u.air&&isMil(u)&&!u.gar)){u.task={k:'atk',id:window.__f};u.path=null}");
  for (let k = 0; k < 30; k++) { await run(400); const s = await st(); if (k % 3 === 2 || /run false/.test(s)) console.log('fight', s); if (/run false/.test(s)) break; await X("for(const u of units.filter(u=>u.o===0&&!u.nav&&!u.air&&isMil(u)&&!u.gar&&!u.task)){u.task={k:'atk',id:window.__f};u.path=null}") }
  console.log('errs', errs.length, errs[0] || '');
  await b.close();
})();
