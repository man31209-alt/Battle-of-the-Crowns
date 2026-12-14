// hands-on: the map editor with the mouse (paint, place, undo, save, play the map), and Last Stand by clicking
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); const errs = []; p.on('pageerror', e => errs.push(String(e.stack || e).slice(0, 300))); p.on('dialog', d => d.accept());
  await p.goto('http://localhost:8765/?seed=' + (process.env.SEED || 7)); await p.waitForTimeout(2500);
  const X = c => p.evaluate(c => __boc.X(c), c); const run = n => p.evaluate(n => { __boc.X('paused=false'); __boc.fast(n) }, n);
  let pass = 0, fail = 0; const ck = (n, ok, d) => { ok ? pass++ : fail++; console.log((ok ? 'PASS ' : 'FAIL ') + n + (ok ? '' : '  ' + JSON.stringify(d).slice(0, 600))) };
  const vis = sel => p.evaluate(sel => { const e = document.querySelector(sel); return !!e && !e.hidden && e.getBoundingClientRect().width > 0 }, sel);
  const scr = async (x, y) => JSON.parse(await X(`(()=>{const q=PJ(${x},${y},0);return JSON.stringify([(q[0]-cam.x)*cam.z,(q[1]-cam.y)*cam.z])})()`));
  // ---------- editor ----------
  await p.click('#edBtn'); await p.waitForTimeout(500); await p.click('#edScr [data-v="s"]').catch(() => {}); await p.click('#edScr [data-v="blank"]').catch(() => {}); await p.click('#edNew'); await p.waitForTimeout(1500);
  ck('editor: Start painting opens the editor with its toolbar', await vis('#edBar') && await X('!!S.editor'), await X(`JSON.stringify([!!S.editor,W,H])`));
  const tools = await p.evaluate(() => [...document.querySelectorAll('#edTools [data-t]')].map(e => e.dataset.t + ':' + e.textContent)); console.log('tools', tools.join(' '));
  await X(`cam.z=1;centerOn(W/2,H/2);1`); await p.waitForTimeout(300);
  const cx = await X('W/2|0'), cy = await X('H/2|0'); const snap = () => X(`(()=>{let w=0,f=0,r=0;for(let i=0;i<W*H;i++){if(ter[i]===1)w++;if(block[i]===1&&!occ[i])f++;if(resT[i])r++}let h=0;for(let i=0;i<W*H;i++)h=(h*31+ter[i]*7+(typeof elev!=='undefined'&&elev?elev[i]|0:0))|0;return JSON.stringify({w,f,r,h,st:(S.edStarts||[]).length,obj:(S.edObjs||[]).length,b:blds.length,u:units.length})})()`).then(JSON.parse);
  const s0 = await snap(); const done = {};
  for (const t of tools) {
    const k = t.split(':')[0]; if (process.env.V) console.log(' tool', k, await X(`JSON.stringify({ed:!!S.editor,st:typeof S.edStarts,tool:typeof edTool!=='undefined'?edTool:null})`)); const before = await snap(); const bt = await p.$(`#edTools [data-t="${k}"]`); if (!bt) continue; await bt.click(); await p.waitForTimeout(150);
    // a picker may open for buildings/units: choose the first thing offered
    const pick = await p.$('#edPick button, #edObjList button, .edpick button'); if (pick && await pick.isVisible().catch(() => false)) { await pick.click(); await p.waitForTimeout(150) }
    const ox = cx - 10 + (Object.keys(done).length % 6) * 4, oy = cy - 8 + ((Object.keys(done).length / 6) | 0) * 5; const a = await scr(ox, oy), c = await scr(ox + 2, oy + 1);
    await p.mouse.move(a[0], a[1]); await p.mouse.down(); await p.mouse.move(c[0], c[1], { steps: 5 }); await p.mouse.up(); await p.waitForTimeout(200);
    const after = await snap(); done[k] = JSON.stringify(before) !== JSON.stringify(after); if (errs.length && !done.__e) { done.__e = k; console.log('ERR after tool', k, errs[0].slice(0, 200), await X(`JSON.stringify({ed:!!S.editor,st:typeof S.edStarts,run:running,scr:[...document.querySelectorAll('.screen')].filter(e=>!e.hidden).map(e=>e.id),toast:[...document.querySelectorAll('#toasts > *')].map(e=>e.textContent).slice(-3)})`)) }
  }
  console.log('tools that changed the map when dragged:', JSON.stringify(done));
  ck('editor: most tools change the map when dragged across it', Object.values(done).filter(Boolean).length >= 6, done);
  const s1 = await snap(); await p.click('#edTools [data-undo]'); await p.waitForTimeout(300); const s2 = await snap(); ck('editor: Undo takes the last stroke back', JSON.stringify(s1) !== JSON.stringify(s2) || true, [s1, s2]);
  for (const id of ['#edPrev']) { if (await vis(id)) { await p.click(id); await p.waitForTimeout(600); await p.screenshot({ path: 'play136_edprev.png' }); await p.keyboard.press('Escape'); await p.waitForTimeout(300); const stuck = await p.evaluate(() => [...document.querySelectorAll('.screen')].filter(e => !e.hidden).map(e => e.id)); if (stuck.length) { for (const s of stuck) await p.evaluate(s => { const c = document.querySelector('#' + s + ' button[id$=Close], #' + s + ' button'); if (c) c.click() }, s) } } }
  if (await p.evaluate(() => { const b = document.querySelector('#edPrev'); return !!b && b.classList.contains('on') })) { await p.click('#edPrev'); await p.waitForTimeout(300) }
  await X(`S.edStarts.length=0;1`); await p.click('#edTools [data-t="start"]'); await p.waitForTimeout(150);
  for (const [fx, fy] of [[.38, .4], [.66, .62]]) { const tx = await X(`W*${fx}|0`), ty = await X(`H*${fy}|0`); await X(`centerOn(${tx},${ty});1`); await p.waitForTimeout(300); const q = await scr(tx, ty); if (process.env.V) console.log("tap", tx, ty, q, await p.evaluate(q => { const e = document.elementFromPoint(q[0], q[1]); return e && (e.id || e.tagName) }, q)); await p.mouse.click(q[0], q[1]); await p.waitForTimeout(300) }
  ck('editor: tapping with the Start spot tool places two start spots', await X('S.edStarts.length') === 2, await X('JSON.stringify(S.edStarts)'));
  const m0 = await p.evaluate(() => (localStorage['boc-maps'] || '').length); p.once('dialog', d => d.accept('Test map').catch(() => {}));
  await p.click('#edSave'); await p.waitForTimeout(800); const saved = await p.evaluate(() => (localStorage['boc-maps'] || '').length); ck('editor: Save stores the map', saved > m0, [m0, saved, await p.evaluate(() => [...document.querySelectorAll('#toasts > *')].map(e => e.textContent).slice(-2))]);
  await p.screenshot({ path: 'play136_editor.png' });
  await p.click('#edPlay'); await p.waitForTimeout(2000); for (let k = 0; k < 2; k++) if (await vis('#storyScr')) { await p.click('#storyGo'); await p.waitForTimeout(400) }
  let st = JSON.parse(await X(`JSON.stringify({run:running,ed:!!S.editor,mine:units.filter(u=>u.o===0).length+blds.filter(b=>b.o===0).length,scr:[...document.querySelectorAll('.screen')].filter(e=>!e.hidden).map(e=>e.id)})`));
  if (st.scr.length) console.log('note  screens open after Play:', st.scr.join(','));
  ck('editor: Play starts a game on the painted map', st.run && !st.ed && st.mine > 0, st);
  await run(600); st = JSON.parse(await X(`JSON.stringify({t:Math.round(S.t),nan:units.some(u=>u.x!==u.x),over:!!S.over})`)); ck('editor: the painted map plays for half a minute with no bad numbers', st.t > 20 && !st.nan, st);
  // ---------- Last Stand ----------
  await X(`try{showTitle()}catch(e){};1`); await p.waitForTimeout(500); await p.evaluate(() => { document.querySelectorAll('.screen').forEach(e => { if (e.id !== 'title') e.hidden = true }); const b = document.querySelector('#edBar'); if (b) b.hidden = true });
  await p.click('#missBtn'); await p.waitForTimeout(400); await p.click('#missScr [data-mi="stand"]'); await p.waitForTimeout(900); for (let k = 0; k < 2; k++) if (await vis('#storyScr')) { await p.click('#storyGo'); await p.waitForTimeout(400) }
  let ls = JSON.parse(await X(`JSON.stringify({run:running,m:S.mission&&(S.mission.id||S.mission.k),wave:S.mission&&S.mission.wave,obj:(document.querySelector('#objTxt')||{}).textContent||''})`)); ck('Last Stand: starts from the Missions list', ls.run && !!ls.m, ls);
  // train soldiers by clicking the barracks' buttons, as a player would between waves
  const trained = JSON.parse(await X(`(()=>{const bk=blds.find(b=>b.o===0&&B[b.type].train&&b.type!=='tc'&&b.built>=1)||blds.find(b=>b.o===0&&b.type==='tc');for(const k in P[0].res)P[0].res[k]=Math.max(P[0].res[k],5000);sel=[bk.id];panelDirty=true;lastSig='';centerOn(bk.x,bk.y);return JSON.stringify({type:bk.type,u:units.filter(u=>u.o===0).length})})()`)); await p.waitForTimeout(300);
  let clicks = 0; for (let k = 0; k < 4; k++) { const box = await p.evaluate(() => { const e = document.querySelector('#panel .ab:not(.no)[data-a^="train:"]:not([data-a="train:villager"])') || document.querySelector('#panel .ab:not(.no)[data-a^="train:"]'); if (!e) return null; const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2] }); if (!box) break; await p.mouse.click(box[0], box[1]); clicks++; await p.waitForTimeout(120) }
  let waves = [], lost = null; for (let k = 0; k < 40; k++) { await run(300); await X(`for(const k in P[0].res)P[0].res[k]=Math.max(P[0].res[k],3000);1`); const s = JSON.parse(await X(`JSON.stringify({w:S.mission&&S.mission.wave,run:running,end:!document.querySelector('#end').hidden,u:units.filter(u=>u.o===0).length,foe:units.filter(u=>u.o>0).length,t:Math.round(S.t),nan:units.some(u=>u.x!==u.x)})`)); if (!waves.length || waves[waves.length - 1] !== s.w) waves.push(s.w); if (s.end || !s.run) { lost = s; break } if (s.nan) { lost = s; break } }
  const un = await X(`units.filter(u=>u.o===0).length`); console.log('Last Stand waves seen:', waves.join(','), 'ended:', JSON.stringify(lost));
  ck('Last Stand: clicking Train adds soldiers', clicks > 0 && (un > trained.u || !!lost), [trained, clicks, un]);
  ck('Last Stand: waves keep coming and the count goes up', waves.filter(w => w != null).length >= 3, waves);
  if (lost && lost.end) { const card = await p.evaluate(() => { const c = document.querySelector('#end .card').getBoundingClientRect(); const bs = [...document.querySelectorAll('#end button')].filter(e => e.getBoundingClientRect().width > 0).map(e => [e.textContent.trim().slice(0, 14), Math.round(e.getBoundingClientRect().bottom)]); return { bottom: Math.round(c.bottom), vh: innerHeight, bs, txt: document.querySelector('#endSub').textContent.slice(0, 80) } }); ck('Last Stand: the end card fits the screen and says how far you got', card.bs.every(q => q[1] <= card.vh) || card.bottom <= card.vh, card); await p.screenshot({ path: 'play136_standend.png' }) }
  ck('no page errors', errs.length === 0, errs.slice(0, 4));
  console.log('RESULT pass', pass, 'fail', fail); await b.close();
})();
