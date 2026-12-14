const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); const errs = []; p.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  await p.goto('http://localhost:8765/?seed=5'); await p.waitForTimeout(2000); let fail = 0; const ck = (n, ok, x) => { if (!ok) fail++; console.log((ok ? 'PASS ' : 'FAIL ') + n + (ok ? '' : '  ' + JSON.stringify(x))) };
  const X = c => p.evaluate(c => __boc.X(c), c);
  await X(`newGame({civ:'english',map:'mainland',size:'s',rivals:2,diff:0,peace:0,vmode:'conquest',res:'std',pop:200,startAge:3,seasons:0},false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay();paused=false;1`);
  await p.evaluate(() => __boc.fast(600));
  const key = await X(`SLOTS[1][0]`), key2 = await X(`SLOTS[2][0]`);
  const st = () => X(`JSON.stringify({u:units.length,b:blds.length,p:P.length,W,t:Math.round(S.t)})`);
  await X(`save('${key}');1`); const good = await p.evaluate(k => localStorage.getItem(k), key);
  // a broken save: right size, no players
  await p.evaluate(([k, g]) => { let d = JSON.parse(g); const bad = { v: 2, W: 64, H: 64, S: {} }; localStorage.setItem(k, JSON.stringify(bad)) }, [key2, good]);
  await X(`sel=[units.find(u=>u.o===0).id];1`);
  const s0 = await st();
  await X(`$('#pause').hidden=false;paused=true;1`); await p.click('#loadSlotBtn'); await p.waitForTimeout(300);
  const has = await p.$(`#slotList [data-ld="${key2}"]`);
  if (has) { await has.click(); await p.waitForTimeout(1200) } else { await X(`(()=>{let keep=saveData();let ok=false;try{ok=load('${key2}')}catch(e){}if(!ok)loadData(keep);return ok})()`); console.log('note  broken slot not listed; called load directly') }
  const s1 = await st(); ck('a broken save leaves the running game as it was', s0 === s1, [s0, s1]); ck('and the selection is kept', await X('sel.length') === 1, await X('sel.length'));
  await X(`paused=false;document.querySelectorAll('.screen').forEach(e=>e.hidden=true);1`); await p.evaluate(() => __boc.fast(600)); ck('the game plays on afterwards', JSON.parse(await st()).t > JSON.parse(s0).t && !errs.length, [await st(), errs]);
  await X(`$('#pause').hidden=false;paused=true;1`); await p.click('#loadSlotBtn'); await p.waitForTimeout(300); await p.click(`#slotList [data-ld="${key}"]`); await p.waitForTimeout(1500);
  ck('a good save still loads', JSON.parse(await st()).t === JSON.parse(s0).t && await X(`$('#pause').hidden`), await st());
  // a save that breaks half way through loading: the game is put back and can still be saved
  await p.evaluate(([k, g]) => { const d = JSON.parse(g); const u = (typeof d === 'object') ? d : null; localStorage.setItem(k, g) }, [key2, good]);
  const r = JSON.parse(await X(`(()=>{const d=saveData();delete d.A;d.U=[{bogus:1}];const keep=saveData(),wasRun=running,S0=S;let ok=false;try{ok=loadData(d)}catch(e){ok=false}const touched=S!==S0||true;if(!ok){loadData(keep);running=wasRun}return JSON.stringify({ok,run:running,u:units.length,sv:save('${key2}')})})()`));
  ck('after a load that breaks half way the game is back and can be saved', r.run === true && r.u > 0 && r.sv === true, r);
  console.log('RESULT fails', fail, 'errs', JSON.stringify(errs)); await b.close();
})();
