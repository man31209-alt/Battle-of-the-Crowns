// hands-on: start every campaign chapter and every mission by clicking through the menus, play a minute of each, then leave by the menu
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); const errs = []; p.on('pageerror', e => errs.push(String(e.stack || e).slice(0, 300))); p.on('dialog', d => d.accept());
  await p.goto('http://localhost:8765/?seed=' + (process.env.SEED || 7)); await p.waitForTimeout(2500);
  const X = c => p.evaluate(c => __boc.X(c), c); const run = n => p.evaluate(n => { __boc.X('paused=false'); __boc.fast(n) }, n);
  let pass = 0, fail = 0; const ck = (n, ok, d) => { ok ? pass++ : fail++; if (!ok || process.env.V) console.log((ok ? 'PASS ' : 'FAIL ') + n + (ok ? '' : '  ' + JSON.stringify(d).slice(0, 500))) };
  const vis = sel => p.evaluate(sel => { const e = document.querySelector(sel); return !!e && !e.hidden && e.getBoundingClientRect().width > 0 }, sel);
  const title = async () => { await X(`try{showTitle()}catch(e){};1`); await p.waitForTimeout(400); await p.evaluate(() => document.querySelectorAll('.screen').forEach(e => { if (e.id !== 'title') e.hidden = true })) };
  const state = async () => JSON.parse(await X(`JSON.stringify({run:running,over:!!S.over,t:Math.round(S.t),mine:units.filter(u=>u.o===0&&!u.dead).length,mb:blds.filter(b=>b.o===0&&!b.dead).length,foe:units.filter(u=>u.o>0).length+blds.filter(b=>b.o>0).length,nan:units.some(u=>u.x!==u.x||u.y!==u.y),neg:P.some(q=>Object.values(q.res).some(v=>v<0||v!==v)),obj:(document.querySelector('#objTxt')||document.querySelector('#tutTxt')||{}).textContent||'',ms:S.mission?(S.mission.id||S.mission.k||'m'):null,scr:[...document.querySelectorAll('.screen')].filter(e=>!e.hidden).map(e=>e.id),end:!document.querySelector('#end').hidden,endT:(document.querySelector('#endTitle')||{}).textContent||''})`));
  // begin whatever story card is showing, play, check, leave through the menu
  const play = async (name) => {
    const e0 = errs.length; for (let k = 0; k < 3; k++) { if (await vis('#storyScr')) { await p.click('#storyGo'); await p.waitForTimeout(500) } }
    await p.waitForTimeout(400); const s0 = await state();
    ck(name + ': starts running with something to command', s0.run && (s0.mine + s0.mb) > 0, s0);
    let s1 = s0; for (let k = 0; k < 6; k++) { await run(200); s1 = await state(); if (s1.end || !s1.run) break; if (await vis('#dipScr')) { await p.waitForTimeout(500); await p.click('#dipNo').catch(() => {}) } }
    ck(name + ': a minute of play with no bad numbers or errors', !s1.nan && !s1.neg && errs.length === e0 && (s1.t > s0.t || s1.end), [s1, errs.slice(e0, e0 + 2)]);
    if (s1.end) { console.log('note ', name, 'ended within a minute:', s1.endT) }
    else { // leave by the menu, as a player would
      await p.click('#menuBtn'); await p.waitForTimeout(300); const pm = await vis('#pause'); let left = false; if (pm) { await p.click('#quitBtn'); await p.waitForTimeout(700); left = await vis('#title') }
      ck(name + ': the menu opens and Save & quit returns to the title', pm && left, [pm, left, (await state()).scr]);
    }
    await title(); return s1;
  };
  // ----- campaigns: every chapter of every campaign
  await X(`(()=>{try{for(const c of [].concat(typeof CAMP!=='undefined'?CAMP:[],typeof CAMP2!=='undefined'?CAMP2:[],typeof CAMP3!=='undefined'?CAMP3:[],typeof CAMP4!=='undefined'?CAMP4:[]))missDone[c.id]=missDone[c.id]||1}catch(e){}})();1`);
  await title(); await p.click('#campBtn'); await p.waitForTimeout(500);
  const tabs = process.env.TAIL ? [] : await p.evaluate(() => [...document.querySelectorAll('#campScr [data-ct]')].map(e => [e.dataset.ct, e.textContent.trim()]));
  let nCh = 0;
  for (const [ct, cn] of tabs) {
    if (/Training/.test(cn)) continue;
    await title(); await p.click('#campBtn'); await p.waitForTimeout(400); await p.click(`#campScr [data-ct="${ct}"]`); await p.waitForTimeout(400);
    const chs = await p.evaluate(() => [...document.querySelectorAll('#campScr [data-ch]')].filter(e => e.getBoundingClientRect().width > 0).map(e => e.dataset.ch));
    ck(cn + ': chapters are listed', chs.length >= 2, chs);
    for (const ch of chs) {
      await title(); await p.click('#campBtn'); await p.waitForTimeout(350); await p.click(`#campScr [data-ct="${ct}"]`); await p.waitForTimeout(350);
      const bt = await p.$(`#campScr [data-ch="${ch}"]`); if (!bt) { ck(cn + ' chapter ' + (+ch + 1) + ': has a Play button', false, ch); continue }
      await bt.scrollIntoViewIfNeeded(); await bt.click(); await p.waitForTimeout(900); nCh++;
      const story = await vis('#storyScr'); const txt = story ? await p.evaluate(() => document.querySelector('#storyTitle').textContent + ' / ' + document.querySelector('#storyGoal').textContent.slice(0, 60)) : '';
      ck(cn + ' chapter ' + (+ch + 1) + ': shows its story card with a goal', story && txt.length > 8, txt);
      await play(cn + ' chapter ' + (+ch + 1));
    }
  }
  console.log('campaign chapters played:', nCh);
  // ----- missions
  await title(); await p.click('#missBtn'); await p.waitForTimeout(500);
  const mis = process.env.TAIL ? [] : await p.evaluate(() => [...document.querySelectorAll('#missScr [data-mi]')].map(e => e.dataset.mi)); let nM = 0;
  for (const mi of mis) {
    await title(); await p.click('#missBtn'); await p.waitForTimeout(350); const bt = await p.$(`#missScr [data-mi="${mi}"]`); await bt.scrollIntoViewIfNeeded(); await bt.click(); await p.waitForTimeout(900); nM++;
    await play('mission ' + mi);
  }
  console.log('missions played:', nM);
  // ----- quick battle, daily, conquest, watch
  for (const [id, go] of [['quickBtn', null], ['dailyBtn', '#dailyGo'], ['cqBtn', '#cqGo'], ['watchBtn', null]]) {
    await title(); await p.click('#' + id); await p.waitForTimeout(600); if (go && await vis(go)) { await p.click(go); await p.waitForTimeout(900) }
    if (id === 'cqBtn') { for (const [mx, my] of [[585, 268], [735, 330], [590, 180]]) { if (await X('running')) break; await p.mouse.click(mx, my); await p.waitForTimeout(700); const opts = await p.evaluate(() => [...document.querySelectorAll('#cqScr button')].filter(e => e.id !== 'cqClose' && e.getBoundingClientRect().width > 0).map(e => e.id + ':' + e.textContent.trim().slice(0, 20))); if (opts.length) { console.log('note  conquest offers:', opts.join(' | ')); await p.evaluate(() => { const e = [...document.querySelectorAll('#cqScr button')].find(e => e.id !== 'cqClose' && e.getBoundingClientRect().width > 0); if (e) e.click() }); await p.waitForTimeout(1200) } } }
    if (id === 'watchBtn') { const s0 = await state(); await run(600); const s1 = await state(); ck('watch a battle: runs by itself with no errors', s0.run && !s1.nan && !s1.neg, [s0, s1]); await title(); continue }
    await play(id.replace('Btn', ''));
  }
  ck('no page errors anywhere', errs.length === 0, errs.slice(0, 4));
  console.log('RESULT pass', pass, 'fail', fail); await b.close();
})();
