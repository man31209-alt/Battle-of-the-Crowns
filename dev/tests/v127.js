// checks for v127 (the reviewer's notes on v126 that were missed)
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); const errs = []; p.on('pageerror', e => errs.push(String(e.stack || e).slice(0, 300)));
  await p.goto('http://localhost:8765/'); await p.waitForTimeout(3500);
  const X = c => p.evaluate(c => __boc.X(c), c); const run = n => p.evaluate(n => { __boc.X('paused=false'); __boc.fast(n) }, n);
  let pass = 0, fail = 0; const ck = (n, ok, d) => { ok ? pass++ : fail++; console.log((ok ? 'PASS ' : 'FAIL ') + n + (ok ? '' : '  ' + JSON.stringify(d))) };
  const game = (o) => X(`newGame(Object.assign({civ:'english',map:'mainland',size:'s',rivals:1,allies:0,diff:1,peace:99,vmode:'conquest',res:'std',pop:200,seasons:0},${JSON.stringify(o || {})}),false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay();paused=false;for(const r in P[0].res)P[0].res[r]=9999;1`);
  const wipe = `(()=>{for(const q of P){if(q.i===0||myTeam(q.i))continue;for(const u of units.slice())if(u.o===q.i)kill(u,0);for(const b of blds.slice())if(b.o===q.i&&(b.type==='tc'||b.type==='castle'||b.type==='wonder'))kill(b,0)}})()`;
  let r;
  // castle list in the Industrial age, and the help text
  await game({ startAge: 6 }); await run(20);
  r = await X(`(()=>{const tc=blds.find(b=>b.o===0&&b.type==='tc');const c=mkBld('castle',0,tc.x+8,tc.y,true);const a=trainList(c).includes('juggernaut');P[0].phase=7;const z=trainList(c).includes('juggernaut');P[0].phase=6;return [a,z]})()`);
  ck('Juggernaut can be trained at the castle in the Industrial age, not after', r[0] && !r[1], r);
  r = await p.evaluate(() => [document.body.innerHTML.includes('From the World War a Transport Plane'), document.body.innerHTML.includes('From the Great War a Transport Plane')]);
  ck('help says the leaflet plane comes with the World War', r[0] && !r[1], r);
  // robotic age pieces
  await game({ startAge: 10, peace: 0 }); await run(20); await X(`P[1].ai=null;woodTick=function(){};1`);
  r = await X(`(()=>{const tc=blds.find(b=>b.o===0&&b.type==='tc');const t=mkUnit('titan',0,tc.x+8,tc.y+8),s=mkUnit('infantry',0,tc.x+9,tc.y+9);if(!P[0].techs.includes('composite')){P[0].techs.push('composite');recomputeMods(P[0])}const a0=[uArm(t,'m'),uArm(t,'p'),uArm(s,'p')];P[0].techs.push('reactive');recomputeMods(P[0]);const a1=[uArm(t,'m'),uArm(t,'p'),uArm(s,'p')];kill(t,null,true);return [a0,a1]})()`);
  ck('Reactive Armour protects machines as well as soldiers', r[1][0] === r[0][0] + 3 && r[1][1] === r[0][1] + 4 && r[1][2] === r[0][2] + 4, r);
  // woods cover for tower shots and splash
  r = await X(`(()=>{const tc=blds.find(b=>b.o===0&&b.type==='tc');const a=mkUnit('infantry',0,tc.x+14,tc.y+14),c=mkUnit('infantry',0,tc.x+18,tc.y+14);for(const u of units.slice())if(u.o===1)kill(u,null,true);a.stance=c.stance='pas';const h=[a.hp,c.hp];const wa=woodAt;woodAt=(x,y)=>Math.abs(x-(a.x|0))<2&&Math.abs(y-(a.y|0))<2?5:0;window.WA0=wa;shoot(a.x-3,a.y,a,20,-1,0,'arrow',0);shoot(c.x-3,c.y,c,20,-1,0,'arrow',0);window.WD={a:a.id,c:c.id,h};return 1})()`);
  await run(12);
  r = await X(`(()=>{const a=ents.get(WD.a),c=ents.get(WD.c);return [WD.h[0]-a.hp,WD.h[1]-c.hp]})()`);
  ck('a shot that does not come from a soldier (a tower) is also weakened by woods', r[0] > 0 && r[0] < r[1] * .8, r);
  await X(`woodAt=window.WA0;1`);
  // a new order cancels a run
  r = await X(`(()=>{const tc=blds.find(b=>b.o===0&&b.type==='tc');const x=tc.x+16,y=tc.y-8;const es=[];for(let k=0;k<3;k++){const e=mkUnit('infantry',1,x+k*.5,y);e.stance='pas';es.push(e.id)}const pl=mkUnit('transport',0,x-1.5,y);pl.gnd=0;pl.fl=null;pl.alt=1;window.LC={es,pl:pl.id};const ok=cast120(pl,'leaflet',x,y);pl.task={k:'move',x:x-12,y};pl.path=null;return ok})()`);
  await run(30);
  r = await X(`[LC.es.filter(id=>ents.get(id)&&ents.get(id).o===0).length,ents.get(LC.pl).x21.run,ents.get(LC.pl).task&&ents.get(LC.pl).task.k]`);
  ck('a new order cancels a leaflet run, even close to the target', r[0] === 0 && !r[1], r);
  // leaflet run ordered right over the target
  r = await X(`(()=>{const tc=blds.find(b=>b.o===0&&b.type==='tc');const x=tc.x+16,y=tc.y+4;const es=[];for(let k=0;k<3;k++){const e=mkUnit('infantry',1,x+k*.5,y);e.stance='pas';es.push(e.id)}const pl=mkUnit('transport',0,x+.1,y+.1);pl.gnd=0;pl.fl=null;pl.alt=1;window.LF={es,pl:pl.id};const g0=P[0].res.gold;const ok=cast120(pl,'leaflet',x,y);return [ok,g0-P[0].res.gold]})()`);
  await run(30);
  r = await X(`[LF.es.filter(id=>ents.get(id)&&ents.get(id).o===0).length,ents.get(LF.pl).x21.run]`);
  ck('a leaflet run ordered right over the target still happens', r[0] >= 1 && !r[1], r);
  r = await X(`(()=>{save('boc-t127');const d=JSON.parse(localStorage.getItem('boc-t127'));localStorage.removeItem('boc-t127');return d.U.filter(u=>u.leafT>S.t).length})()`);
  ck('leaflet immunity is kept in a saved game', r >= 1, r);
  // order resumes when a target hides
  r = await X(`(()=>{const tc=blds.find(b=>b.o===0&&b.type==='tc');for(const z of units.slice())if(z.o===1)kill(z,null,true);const u=mkUnit('infantry',0,tc.x+10,tc.y-6),e=mkUnit('infantry',1,tc.x+13,tc.y-6);e.stance='pas';e.wh=1;u.task={k:'atk',id:e.id,auto:1,resume:{k:'amove',x:tc.x+20,y:tc.y-6}};window.RS=u.id;return camoOn(e)})()`);
  await run(2); const cam = r;
  r = await X(`(()=>{const u=ents.get(RS);return u.task&&u.task.k})()`);
  ck('a unit on the march carries on when its target hides in the woods', cam && r === 'amove', [cam, r]);
  // one great machine: gift, Last Stand
  await game({ startAge: 10, allies: 1, rivals: 1 }); await run(20);
  r = await X(`(()=>{const al=P.find(q=>q.i&&myTeam(q.i));for(const u of units.slice())if(U[u.type].boss)kill(u,null,true);const at=blds.find(b=>b.o===al.i&&b.type==='tc'),tc=blds.find(b=>b.o===0&&b.type==='tc');mkUnit('titan',al.i,at.x+7,at.y+3);const t=mkUnit('titan',0,tc.x+7,tc.y+3);const a=cast120(t,'give');const o1=t.o;for(const u of units.slice())if(u.o===al.i&&U[u.type].boss)kill(u,null,true);const b2=cast120(t,'give');return [a,o1,b2,t.o===al.i]})()`);
  ck('you cannot give a great machine to an ally who has one', !r[0] && r[1] === 0 && r[2] && r[3], r);
  r = await X(`(()=>{for(const u of units.slice())if(U[u.type].boss)kill(u,null,true);const tc=blds.find(b=>b.o===0&&b.type==='tc');P[1].phase=10;const pool=standPool(10).filter(k=>U[k].boss);for(let w=26;w<34;w++)standWave({wave:w},tc);return [pool.length,units.filter(u=>u.o===1&&U[u.type].boss).length]})()`);
  ck('Last Stand waves never field two great machines at once', r[1] <= 1, r);
  // town takeover includes walls; checkpoint kept at the victory screen; one invader
  await game({ startAge: 3, rivals: 1 }); await run(40);
  r = await X(`(()=>{const e=blds.find(b=>b.o===1&&b.type==='tc');const w=mkBld('wall',1,e.x-3,e.y-3,true);window.WL=w.id;const u=mkUnit('knight',0,e.x-1,e.y-1);hit(e,1,0,u.id);return 1})()`);
  await X(wipe); await run(60);
  r = await X(`[running,ents.has(WL)&&ents.get(WL).o,!!localStorage.getItem('boc-save2'),document.querySelector('#freeBtn').hidden]`);
  ck('a beaten rival\'s walls pass to the victor', r[1] === 0, r);
  ck('the victory screen keeps the Continue checkpoint while Keep playing is offered', !r[0] && r[2] && !r[3], r);
  r = await X(`(()=>{S.invN=1;document.querySelector('#freeBtn').click();return [running,S.free,S.invAt]})()`);
  ck('only one invader a game', r[0] && r[1] === 1 && r[2] === 0, r);
  // leaving the victory screen removes the checkpoint
  await game({ startAge: 3, rivals: 1 }); await run(40); await X(wipe); await run(60);
  r = await X(`(()=>{const a=!!localStorage.getItem('boc-save2');document.querySelector('#endTitleBtn').click();return [a,!!localStorage.getItem('boc-save2')]})()`);
  ck('leaving the victory screen for the menu ends the match', r[0] && !r[1], r);
  // invader obeys Regicide and Last Castle
  for (const vm of ['regicide', 'castle']) {
    await game({ startAge: 1, rivals: 1, vmode: vm }); await run(40); await X(wipe + `;for(const b of blds.slice())if(b.o===1)kill(b,0);1`); await run(60);
    r = await X(`(()=>{document.querySelector('#freeBtn').click();const ok=invade();const q=P.find(x=>x.i&&x.alive&&isEnemy(0,x.i));return [ok,q?q.king&&ents.has(q.king):null,q?blds.some(b=>b.o===q.i&&b.type==='castle'):null]})()`);
    await run(120); const al = await X(`P.some(x=>x.i&&x.alive&&isEnemy(0,x.i))`);
    ck('invader in ' + vm + ' has its ' + (vm === 'regicide' ? 'king' : 'castle') + ' and survives', r[0] && (vm === 'regicide' ? r[1] : r[2]) && al, [r, al]);
  }
  ck('no page errors', errs.length === 0, errs);
  console.log(`RESULT pass ${pass} fail ${fail}`); await b.close();
})();
