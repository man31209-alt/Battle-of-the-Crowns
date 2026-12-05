// checks for the second playtest report (ten fixes)
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); const errs = [], warns = []; p.on('pageerror', e => errs.push(String(e.stack || e).slice(0, 300))); p.on('console', m => { if (/willReadFrequently/i.test(m.text())) warns.push(1) });
  let dialogs = 0, accept = false; p.on('dialog', d => { dialogs++; accept ? d.accept() : d.dismiss() });
  await p.goto('http://localhost:8765/'); await p.waitForTimeout(4000);
  const X = c => p.evaluate(c => __boc.X(c), c); const run = n => p.evaluate(n => { __boc.X('paused=false'); __boc.fast(n) }, n);
  let pass = 0, fail = 0; const ck = (n, ok, d) => { ok ? pass++ : fail++; console.log((ok ? 'PASS ' : 'FAIL ') + n + (ok ? '' : '  ' + JSON.stringify(d))) };
  await p.screenshot({ path: 'play_home.png' });
  // tech tree on the title screen
  await p.evaluate(() => document.querySelector('#treeBtn').click()); await p.waitForTimeout(400);
  let r = await p.evaluate(() => { const c = document.querySelector('#treeClose').getBoundingClientRect(); return { open: !document.querySelector('#treeScr').hidden, bottom: c.bottom, top: c.top, vh: innerHeight } });
  await p.screenshot({ path: 'play_tree.png' }); await p.keyboard.press('Escape'); await p.waitForTimeout(200);
  ck('tech tree: Close is on screen without scrolling, and Escape closes it', r.open && r.top > 0 && r.bottom <= r.vh && await p.evaluate(() => document.querySelector('#treeScr').hidden), r);
  // tutorial step 3
  await X("startTutorial()"); await p.waitForTimeout(1500); await X("document.querySelectorAll('.screen').forEach(e=>e.hidden=true);paused=false"); await run(20);
  await X("S.tut.i=2"); await run(30);
  r = JSON.parse(await X("(()=>{const t=S.tut;const q=PJ(t.bx+.5,t.by+.5,0);const sx=(q[0]-cam.x)*cam.z,sy=(q[1]-cam.y)*cam.z;return JSON.stringify({i:t.i,bush:t.bx!=null&&resT[t.by*W+t.bx]===4,on:sx>0&&sy>0&&sx<VW&&sy<VH,ping:pings.some(g=>Math.abs(g.x-t.bx-.5)<1&&Math.abs(g.y-t.by-.5)<1),txt:document.querySelector('#tutTxt').textContent.slice(0,40)})})()"));
  ck('tutorial step 3 shows where the berries are (camera and flashing marker), says right-click', r.i === 2 && r.bush && r.on && r.ping && /right-click/.test(r.txt), r);
  r = JSON.parse(await X("(()=>{const v=units.find(u=>u.o===0&&ud(u).tag==='vil');const a=animals.find(q=>!q.dead&&q.type!=='pirate');if(!a)return JSON.stringify({none:1});v.task={k:'hunt',id:a.id};v.path=null;return JSON.stringify({ok:1})})()")); await run(30);
  ck('tutorial step 3 accepts hunting as gathering food', (await X('S.tut.i')) === 3, r);
  await X("document.querySelector('#tutSkip').onclick()"); r = await p.evaluate(() => ({ h: document.querySelector('#tutBar').hidden, t: document.querySelector('#tutTxt').textContent + document.querySelector('#tutSub').textContent }));
  ck('skipping the tutorial clears its text', r.h && r.t === '', r);
  // normal game
  await X("newGame({civ:'english',map:'mainland',size:'s',rivals:1,allies:0,diff:1,peace:0,vmode:'conquest',res:'std',pop:200,seasons:1},false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay();paused=false"); await run(40);
  r = JSON.parse(await X("(()=>{const tc=blds.find(b=>b.o===0&&b.type==='tc');const sp=spotsNear({x:tc.x+2,y:tc.y+7},2,0);const us=sp.map(q=>mkUnit('militia',0,q.x,q.y));sel=us.map(u=>u.id);window.__u=sel.slice();cmdMode=null;const m=document.querySelector('#mini').getBoundingClientRect();return JSON.stringify({x:m.left+m.width*.5,y:m.top+m.height*.5,cx:cam.x})})()"));
  await p.mouse.click(r.x, r.y, { button: 'right' }); await run(4);
  let r2 = JSON.parse(await X("JSON.stringify({k:__u.map(i=>{const u=ents.get(i);return u.task&&u.task.k}),tx:__u.map(i=>{const u=ents.get(i);return u.task&&Math.round(u.task.x)}),W,cx:cam.x})"));
  ck('right-click on the minimap sends the selected soldiers there, camera stays', r2.k.every(k => k === 'move') && Math.abs(r2.tx[0] - r2.W / 2) < 8 && Math.abs(r2.cx - r.cx) < 1, [r, r2]);
  r = await p.evaluate(() => [...document.querySelectorAll('#speed button')].map(b => b.textContent)); ck('speed menu shows all four speeds with their numbers', r.length === 4 && /1\.5×/.test(r[1]) && /3×/.test(r[3]), r);
  await X("S.speed=3;setSpeedUI();setSpeedLbl()"); r = await p.evaluate(() => ({ on: [...document.querySelectorAll('#speed button.on')].map(b => b.textContent), lbl: document.querySelector('#spdBtn').textContent })); ck('3× is highlighted in the menu when the game runs at 3×', r.on.length === 1 && /3×/.test(r.on[0]) && r.lbl === '3×', r); await X("S.speed=1.5;setSpeedUI();setSpeedLbl()");
  // captured building refunds its queue
  r = JSON.parse(await X("(()=>{const p=P[0];const tc=blds.find(b=>b.o===0&&b.type==='tc');const bk=mkBld('barracks',0,tc.x+6,tc.y+6,true)||blds.find(b=>b.o===0&&b.type==='barracks');p.res.food=1000;p.res.gold=1000;const f0=p.res.food,g0=p.res.gold;const c=costOf(p,U.militia.cost,'u','militia');pay(p,c);bk.queue.push({u:'militia',p:0,n:1});const f1=p.res.food;convert(bk,1);return JSON.stringify({f0,f1,f2:p.res.food,g0,g2:p.res.gold,q:bk.queue.length,o:bk.o})})()"));
  ck('a captured building refunds what was being trained', r.o === 1 && r.q === 0 && r.f1 < r.f0 && r.f2 === r.f0 && r.g2 === r.g0, r);
  // weather chip gone on the title screen and in the editor
  await X("S.wx.k='rain';S.wx.until=S.t+60"); await run(30); const chipOn = await p.evaluate(() => { const c = document.querySelector('#x21Chip'); return !!c && !c.hidden && /Rain/.test(c.textContent) });
  await X("showTitle()"); await p.waitForTimeout(800); r = await p.evaluate(() => { const c = document.querySelector('#x21Chip'); return { hidden: !c || c.hidden, tut: document.querySelector('#tutTxt').textContent } });
  ck('the weather label disappears on the main menu', chipOn && r.hidden && r.tut === '', [chipOn, r]);
  await p.screenshot({ path: 'play_title2.png' });
  // editor exit asks first
  await X("startEditor()"); await p.waitForTimeout(800); r = await p.evaluate(() => { const c = document.querySelector('#x21Chip'); return !c || c.hidden });
  dialogs = 0; accept = false; await X("document.querySelector('#edExit').onclick()"); const clean = dialogs === 0 && await p.evaluate(() => !document.querySelector('#title').hidden);
  await X("startEditor()"); await p.waitForTimeout(600); await X("edPush()"); dialogs = 0; accept = false; await X("document.querySelector('#edExit').onclick()"); const stayed = dialogs === 1 && await p.evaluate(() => document.querySelector('#title').hidden);
  accept = true; await X("document.querySelector('#edExit').onclick()"); const left = dialogs === 2 && await p.evaluate(() => !document.querySelector('#title').hidden);
  ck('map editor: Exit asks before throwing away unsaved work (and not when nothing changed)', r && clean && stayed && left, { r, clean, stayed, left, dialogs });
  ck('no repeated graphics warning in the console', warns.length === 0, warns.length);
  // in-game edge picture
  await X("newGame({civ:'english',map:'mainland',size:'s',rivals:1,allies:0,diff:1,peace:0,vmode:'conquest',res:'std',pop:200,seasons:0},false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay();paused=false;for(let i=0;i<W*H;i++)explored[i]=1;cam.z=.5;centerOn(2,H-2)"); await run(10); await p.waitForTimeout(500); await p.screenshot({ path: 'play_edge.png' });
  console.log('RESULT pass', pass, 'fail', fail, 'errs', errs.length, errs[0] || ''); await b.close();
})();
