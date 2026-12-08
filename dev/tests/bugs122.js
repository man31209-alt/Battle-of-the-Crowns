// checks for the bugs Matthew reported against v121
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 844, height: 390 } }); const errs = []; p.on('pageerror', e => errs.push(String(e.stack || e).slice(0, 300)));
  await p.goto('http://localhost:8765/'); await p.waitForTimeout(1500);
  const X = c => p.evaluate(c => __boc.X(c), c); const run = n => p.evaluate(n => { __boc.X('paused=false'); __boc.fast(n) }, n);
  let pass = 0, fail = 0; const ck = (n, ok, d) => { ok ? pass++ : fail++; console.log((ok ? 'PASS ' : 'FAIL ') + n + (ok ? '' : '  ' + JSON.stringify(d))) };
  // tutorial step 9 during the ceasefire
  await X("startTutorial()"); await p.waitForTimeout(1500); await X("document.querySelectorAll('.screen').forEach(e=>e.hidden=true);paused=false"); await run(40);
  let r = JSON.parse(await X("(()=>{S.tut.i=8;const tc=blds.find(b=>b.o===0&&b.type==='tc');const sp=spotsNear({x:tc.x+2,y:tc.y+7},2,0);const us=sp.map(q=>mkUnit('militia',0,q.x,q.y));sel=us.map(u=>u.id);cmdMode='patrol';const q=PJ(tc.x+9,tc.y+9,0);const sx=(q[0]-cam.x)*cam.z,sy=(q[1]-cam.y)*cam.z;window.__u=us.map(u=>u.id);return JSON.stringify({peace:peace(),wood:P[0].res.wood,sx,sy})})()"));
  await p.evaluate(([x, y]) => __boc.tap(x, y, 'cmd'), [r.sx, r.sy]); await run(25);
  let r2 = JSON.parse(await X("JSON.stringify({k:__u.map(i=>{const u=ents.get(i);return u.task&&u.task.k}),i:S.tut.i,bar:document.querySelector('#tutTxt').textContent.slice(0,14)})"));
  ck('tutorial: Patrol works during the ceasefire and step 9 completes', r.peace && r2.k.every(k => k === 'patrol') && r2.i === 9, [r, r2]);
  r = JSON.parse(await X("(()=>{const us=__u.map(i=>ents.get(i));us.forEach(u=>{u.task=null});sel=__u.slice();cmdMode='amove';const tc=blds.find(b=>b.o===0&&b.type==='tc');const q=PJ(tc.x-6,tc.y+9,0);return JSON.stringify({sx:(q[0]-cam.x)*cam.z,sy:(q[1]-cam.y)*cam.z})})()"));
  await p.evaluate(([x, y]) => __boc.tap(x, y, 'cmd'), [r.sx, r.sy]); await run(5);
  r2 = JSON.parse(await X("JSON.stringify({k:__u.map(i=>{const u=ents.get(i);return u.task&&u.task.k})})")); ck('tutorial: Attack-move stays an attack-move during the ceasefire', r2.k.every(k => k === 'amove'), r2);
  ck('tutorial: extra wood so the barracks is affordable', r.sx != null && (await X('P[0].res.wood')) >= 300, await X('P[0].res.wood'));
  // tutorial bar must not survive into a normal game
  await X("S.tut.i=11;storyTick(true)"); const barOn = await X("!document.querySelector('#tutBar').hidden");
  await X("newGame({civ:'english',map:'mainland',size:'s',rivals:1,allies:0,diff:1,peace:0,vmode:'conquest',res:'std',pop:200,seasons:1},false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay();paused=false"); await run(60);
  r = JSON.parse(await X("JSON.stringify({hidden:document.querySelector('#tutBar').hidden,has:document.body.classList.contains('hasObj'),tut:!!S.tut})")); ck('tutorial bar is gone in a new normal game', barOn && r.hidden && !r.has && !r.tut, [barOn, r]);
  // spectating must not overwrite or erase the autosave
  await run(100); r = JSON.parse(await X("(()=>{const ok=save();const m=JSON.parse(localStorage.getItem('boc-save2')).meta;window.__when=m.when;return JSON.stringify({ok,civ:m.civ})})()"));
  await X("startSpectate()"); await p.waitForTimeout(1500); await X("document.querySelectorAll('.screen').forEach(e=>e.hidden=true);paused=false"); await run(200);
  r2 = JSON.parse(await X("(()=>{const sp=!!S.spectate;const sv=save();document.dispatchEvent(new Event('visibilitychange'));window.dispatchEvent(new Event('pagehide'));const a=JSON.parse(localStorage.getItem('boc-save2'));const same=a&&a.meta.when===__when;endGame(true,'x');const b=JSON.parse(localStorage.getItem('boc-save2'));const junk=Object.keys(localStorage).filter(k=>/^\\[object/.test(k));return JSON.stringify({sp,sv,same,after:!!b&&b.meta.when===__when,junk})})()"));
  ck('watching a battle leaves the autosave alone (also after the battle ends)', r.ok && r2.sp && r2.sv === false && r2.same && r2.after, [r, r2]);
  ck('no junk "[object ...]" save entry', r2.junk.length === 0, r2.junk);
  r = JSON.parse(await X("(()=>{const ok=load();return JSON.stringify({ok,sp:!!S.spectate,civ:P[0].civN,run:running})})()")); ck('Continue loads my own game, not the watched battle', r.ok && !r.sp, r);
  // minimap takes an attack-move
  await X("document.querySelectorAll('.screen').forEach(e=>e.hidden=true);if(!running)beginPlay();paused=false"); await run(10);
  r = JSON.parse(await X("(()=>{const tc=blds.find(b=>b.o===0&&b.type==='tc');const sp=spotsNear({x:tc.x+2,y:tc.y+7},2,0);const us=sp.map(q=>mkUnit('militia',0,q.x,q.y));sel=us.map(u=>u.id);window.__u=sel.slice();cmdMode='amove';const m=document.querySelector('#mini').getBoundingClientRect();return JSON.stringify({x:m.left+m.width*.5,y:m.top+m.height*.5,cx:cam.x,cy:cam.y})})()"));
  await p.mouse.click(r.x, r.y); await run(5);
  r2 = JSON.parse(await X("JSON.stringify({k:__u.map(i=>{const u=ents.get(i);return u.task&&u.task.k}),tx:__u.map(i=>{const u=ents.get(i);return u.task&&Math.round(u.task.x)}),W,cx:cam.x,cy:cam.y,cm:cmdMode})"));
  ck('minimap click gives the attack-move order and does not move the camera', r2.k.every(k => k === 'amove') && Math.abs(r2.cx - r.cx) < 1 && Math.abs(r2.tx[0] - r2.W / 2) < 8 && !r2.cm, [r, r2]);
  r = JSON.parse(await X("(()=>{const m=document.querySelector('#mini').getBoundingClientRect();sel=[];cmdMode=null;return JSON.stringify({x:m.left+m.width*.3,y:m.top+m.height*.5,cx:cam.x})})()")); await p.mouse.click(r.x, r.y); await run(3);
  ck('minimap click still moves the camera normally', Math.abs((await X('cam.x')) - r.cx) > 20, r);
  // tree canopy
  r = JSON.parse(await X("(()=>{const v=units.find(u=>u.o===0&&ud(u).tag==='vil');let t=null;for(let y=3;y<H-3&&!t;y++)for(let x=3;x<W-3&&!t;x++){const i=y*W+x;if(resT[i]===1&&explored[i]&&!resT[i-W-1]&&explored[i-W-1]&&!occ[i-W-1]&&ter[i-W-1]!==1)t={x,y}}if(!t)return JSON.stringify({none:1});v.task=null;command([v],{x:t.x-1+.5,y:t.y-1+.5},null,null,null,'cmd');return JSON.stringify({t,k:v.task&&v.task.k,rt:v.task&&v.task.rt,tx:v.task&&v.task.tx,ty:v.task&&v.task.ty})})()"));
  ck('clicking a tree\'s leaves sends the villager to chop that tree', r.k === 'gather' && r.rt === 'wood' && /* the tree in front wins when two overlap, so any tree just down-screen of the click is right */ r.tx >= r.t.x - 1 && r.tx <= r.t.x + 2 && r.ty >= r.t.y - 1 && r.ty <= r.t.y + 2 && !(r.tx === r.t.x - 1 && r.ty === r.t.y - 1), r);
  r = JSON.parse(await X("(()=>{const v=units.find(u=>u.o===0&&ud(u).tag==='vil');let t=null;for(let y=6;y<H-6&&!t;y++)for(let x=6;x<W-6&&!t;x++){let ok=true;for(let a=-1;a<=2&&ok;a++)for(let c=-1;c<=2;c++){const i=(y+a)*W+x+c;if(resT[i]||occ[i]||ter[i]||block[i]||!explored[i]){ok=false;break}}if(ok)t={x,y}}v.task=null;command([v],{x:t.x+.5,y:t.y+.5},null,null,null,'cmd');return JSON.stringify({k:v.task&&v.task.k})})()"));
  ck('clicking open ground is still a plain move', r.k === 'move', r);
  // panel: scroll resets, orders come first
  r = JSON.parse(await X("(()=>{const a=document.querySelector('#acts');sel=__u.slice();panelDirty=true;lastSig='';renderPanel();const first=[...a.querySelectorAll('[data-a]')].slice(0,2).map(e=>e.dataset.a);a.scrollTop=40;a.scrollLeft=40;const v=units.find(u=>u.o===0&&ud(u).tag==='vil');sel=[v.id];panelDirty=true;lastSig='';renderPanel();const builds=!!a.querySelector('.tabs');sel=__u.slice();panelDirty=true;lastSig='';renderPanel();return JSON.stringify({first,st:a.scrollTop,sl:a.scrollLeft,builds,soldierTabs:!!a.querySelector('.tabs')})})()"));
  ck('Attack-move and Patrol are the first soldier buttons; the panel scrolls back when the selection changes', r.first[0] === 'amove' && r.first[1] === 'patrol' && r.st === 0 && r.sl === 0 && r.builds, r);
  // CodeRabbit findings
  r = JSON.parse(await X("(()=>{let t=-1;for(let y=3;y<H-3&&t<0;y++)if(resT[y*W+W-1]===1)t=y;const off=treeUnder(-1,20),neg=treeUnder(5,-1);const a=document.querySelector('#acts');const vs=units.filter(u=>u.o===0&&ud(u).tag==='vil');sel=[vs[0].id];panelDirty=true;renderPanel();a.scrollTop=30;a.scrollLeft=30;const before=a.scrollTop+a.scrollLeft;sel=[vs[1].id];panelDirty=true;renderPanel();return JSON.stringify({off,neg,before,st:a.scrollTop,sl:a.scrollLeft})})()"));
  ck('off-map clicks never pick a tree; panel scrolls back even between two identical villagers', r.off === -1 && r.neg === -1 && r.st === 0 && r.sl === 0, r);
  r = JSON.parse(await X("(()=>{save();const w=JSON.parse(localStorage.getItem('boc-save2')).meta.when;window.__when=w;return JSON.stringify({w:!!w})})()"));
  await X("MISS.find(m=>m.id==='t7').start()"); await p.waitForTimeout(300); await p.evaluate(() => { const g = document.querySelector('#storyGo'); g && g.onclick && g.onclick() }); await p.waitForTimeout(800); await X('paused=false;for(const u of units.slice())if(u.o===0&&u.nav)kill(u,null,true)'); await run(20 * 130);
  r2 = JSON.parse(await X("(()=>{const m=S.mission;const sv=save();const a=JSON.parse(localStorage.getItem('boc-save2'));return JSON.stringify({train:!!m.train,sv,same:!!a&&a.meta.when===__when,pir:animals.some(q=>q.id===m.pir&&!q.dead),step:m.step,t:Math.round(S.t)})})()"));
  ck('a lesson leaves the Continue save alone; the lesson pirate stays until sunk', r2.train && r2.sv === false && r2.same && r2.pir && r2.step === 0, r2);
  await X("MISS.find(m=>m.id==='t6').start()"); await p.waitForTimeout(300); await p.evaluate(() => { const g = document.querySelector('#storyGo'); g && g.onclick && g.onclick() }); await p.waitForTimeout(800); await X('paused=false'); await run(20);
  r = JSON.parse(await X("(()=>{const c=V1().caves[S.mission.cv];return JSON.stringify({d:Math.hypot(c.m%W-c.x,(c.m/W|0)-c.y),hit:caveAt({x:c.x+.5,y:c.y+.5})===S.mission.cv})})()"));
  ck('the lesson cave is drawn where you tap it', r.d < 1.5 && r.hit, r);
  await X("MISS.find(m=>m.id==='t3').start()"); await p.waitForTimeout(300); await p.evaluate(() => { const g = document.querySelector('#storyGo'); g && g.onclick && g.onclick() }); await p.waitForTimeout(800); await X('paused=false');
  r = JSON.parse(await X("(()=>{const e=P.findIndex((q,i)=>i&&isEnemy(i,0));const tc=blds.find(b=>b.o===e&&b.type==='tc');const us=[];for(let k=0;k<4;k++){const u=mkUnit('fighter',e,tc.x+k,tc.y-3);us.push(u.id)}window.__e=us;const hp=units.filter(u=>u.o===0).reduce((a,u)=>a+u.hp,0)+blds.filter(b=>b.o===0).reduce((a,b)=>a+b.hp,0);window.__hp=hp;return JSON.stringify({e,hold:trHold(e)})})()"));
  await run(20 * 150);
  r2 = JSON.parse(await X("(()=>{const hp=units.filter(u=>u.o===0).reduce((a,u)=>a+u.hp,0)+blds.filter(b=>b.o===0).reduce((a,b)=>a+b.hp,0);return JSON.stringify({lost:Math.round(__hp-hp),atk:__e.filter(i=>{const u=ents.get(i);return u&&u.task&&(u.task.k==='attack'||u.task.k==='amove')}).length})})()"));
  ck('rival aircraft stay home during a lesson', r.hold && r2.atk === 0 && r2.lost <= 0, [r, r2]);
  await p.goto('http://localhost:8765/?x=1'); await p.waitForTimeout(1200); ck('test handle still open on a developer machine', await p.evaluate(() => !!window.__boc), 0);
  // phone portrait: victory buttons
  const ph = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 }); await ph.goto('http://localhost:8765/'); await ph.waitForTimeout(1500);
  await ph.evaluate(() => { document.querySelectorAll('.screen').forEach(e => e.hidden = true); document.querySelector('#setupBtn').click() }); await ph.waitForTimeout(600);
  r = await ph.evaluate(() => [...document.querySelectorAll('#victory button')].map(b => { const h = b.getBoundingClientRect().height, lh = parseFloat(getComputedStyle(b).lineHeight) || 18; return b.textContent + ':' + Math.round(h) + (b.scrollWidth > b.clientWidth + 1 ? ' OVERFLOW' : '') }));
  ck('victory buttons fit on one line each on a phone', !r.some(t => /OVERFLOW/.test(t)), r);
  await ph.evaluate(() => document.querySelector('#victory').scrollIntoView({ block: 'center' })); await ph.screenshot({ path: '/tmp/claude-0/sp/bugs_victory.png' });
  console.log('RESULT pass', pass, 'fail', fail, 'errs', errs.length, errs[0] || ''); await b.close();
})();
