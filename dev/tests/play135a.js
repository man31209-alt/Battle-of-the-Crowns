// hands-on: research every technology from Village to Robotic by clicking the panel, then save and load through the menus
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); const errs = []; p.on('pageerror', e => errs.push(String(e.stack || e).slice(0, 300)));
  p.on('dialog', d => d.accept());
  await p.goto('http://localhost:8765/?seed=' + (process.env.SEED || 7)); await p.waitForTimeout(2500);
  const X = c => p.evaluate(c => __boc.X(c), c); const run = n => p.evaluate(n => { __boc.X('paused=false'); __boc.fast(n) }, n);
  let pass = 0, fail = 0; const ck = (n, ok, d) => { ok ? pass++ : fail++; console.log((ok ? 'PASS ' : 'FAIL ') + n + (ok ? '' : '  ' + JSON.stringify(d).slice(0, 600))) };
  await X(`newGame({civ:'english',map:'mainland',size:'m',rivals:1,diff:0,peace:99,vmode:'conquest',res:'high',pop:200,startAge:0,seasons:0,space:${process.env.SPACE ? 1 : 0}},false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay();paused=false;1`); await p.waitForTimeout(800);
  await X(`window.__rich=()=>{const r=P[0].res;for(const k in r)r[k]=Math.max(r[k],90000)};window.__place=()=>{const tc=blds.find(b=>b.o===0&&b.type==='tc');const have=new Set(blds.filter(b=>b.o===0).map(b=>b.type));let made=[];for(const t in B){const d=B[t];if(have.has(t)||d.wall||d.flat||d.road||d.deco||d.hid||d.sp||d.water||d.shore||(d.ph||0)>P[0].phase||d.w>5||t.endsWith('v'))continue;if(typeof bldOk==='function'){try{if(!bldOk(P[0],t))continue}catch(e){}}let done=0;for(let r=6;r<34&&!done;r+=1)for(let a=0;a<40&&!done;a++){const x=Math.round(tc.x+Math.cos(a/40*6.283)*r),y=Math.round(tc.y+Math.sin(a/40*6.283)*r);let ok=x>3&&y>3&&x+d.w<W-3&&y+d.h<H-3;for(let dy=-1;dy<=d.h&&ok;dy++)for(let dx=-1;dx<=d.w&&ok;dx++){const i=(y+dy)*W+x+dx;if(ter[i]!==0||block[i]||occ[i]||resT[i])ok=false}if(ok){try{const nb=mkBld(t,0,x,y,true);if(nb){done=1;made.push(t)}}catch(e){done=1}}}}return made.length};1`);
  const clicked = []; const clickTechs = async () => {
    const ids = JSON.parse(await X(`JSON.stringify((()=>{const seen={},o=[];for(const b of blds){if(b.o!==0||b.dead||b.built<1||seen[b.type])continue;seen[b.type]=1;o.push(b.id)}return o})())`)); let n = 0;
    for (const id of ids) {
      await X(`sel=[${id}];panelDirty=true;lastSig='';1`); await p.waitForTimeout(60);
      for (let k = 0; k < 6; k++) { const box = await p.evaluate(() => { const e = document.querySelector('#panel .ab:not(.no)[data-a^="tech:"]'); if (!e) return null; e.scrollIntoView({ block: 'nearest' }); const r = e.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, a: e.dataset.a } }); if (!box) break; const a = box.a; clicked.push(a.slice(5)); await p.mouse.click(box.x, box.y); n++; await p.waitForTimeout(40); await X(`__rich();panelDirty=true;lastSig='';1`); await p.waitForTimeout(40); if (/tech:.*/.test(a) && errs.length) break }
    }
    return n;
  };
  let popups = 0, log = [], idle = 0, t0 = Date.now();
  for (let it = 0; it < 140 && idle < 3; it++) {
    for (let k = 0; k < 3; k++) { const open = await p.evaluate(() => { const e = document.querySelector('#dipScr'); return e && !e.hidden }); if (!open) break; popups++; await p.waitForTimeout(600); await p.click('#dipNo').catch(() => {}); await p.waitForTimeout(200) } await X(`__rich();__place()`); const n = await clickTechs(); await run(1200);
    const st = JSON.parse(await X(`JSON.stringify({ph:P[0].phase,n:P[0].techs.length,q:blds.filter(b=>b.o===0&&b.queue&&b.queue.some(q=>q.t)).length,t:Math.round(S.t)})`));
    if (!log.length || log[log.length - 1].ph !== st.ph) { log.push(st); console.log('age', st.ph, 'techs', st.n, 'game s', st.t, 'wall s', Math.round((Date.now() - t0) / 1000)) }
    if (process.env.DBG) console.log('it', it, 'clicked', n, JSON.stringify(st), [...new Set(clicked)].join(' '), 'wall', Math.round((Date.now() - t0) / 1000), await X(`JSON.stringify({paused,run:running,over:!!S.over,scr:[...document.querySelectorAll('.screen')].filter(e=>!e.hidden).map(e=>e.id),tick:S.tick})`)); clicked.length = 0; idle = (n === 0 && st.q === 0) ? idle + 1 : 0; if (errs.length) break;
  }
  const end = JSON.parse(await X(`JSON.stringify((()=>{const p=P[0];const left=[];for(const t in TECH){if(p.techs.includes(t))continue;left.push(t)}return {ph:p.phase,n:p.techs.length,total:Object.keys(TECH).length,left,units:units.filter(u=>u.o===0).length,blds:blds.filter(b=>b.o===0).length}})())`));
  ck('the player reaches the Robotic age by clicking research', end.ph === 10, end);
  console.log('envoy popups answered', popups); console.log('researched', end.n, 'of', end.total, 'left:', end.left.join(' '));
  // which of the left-over techs were ever offered as a button and why they are not clickable
  const stuck = JSON.parse(await X(`JSON.stringify((()=>{const o=[];const seen={};for(const b of blds){if(b.o!==0||b.dead||b.built<1||seen[b.type])continue;seen[b.type]=1;sel=[b.id];panelDirty=true;lastSig='';try{updatePanel&&updatePanel()}catch(e){}document.querySelectorAll('#panel .ab[data-a^="tech:"]').forEach(e=>o.push(b.type+':'+e.dataset.a.slice(5)+(e.classList.contains('no')?'(no)':'')+':'+((e.querySelector('.cs')||{}).textContent||'')))}return o})())`));
  ck('no technology is left on a panel after the full run', stuck.length === 0, stuck);
  await p.screenshot({ path: 'play135_robotic.png' });
  // save through the menu
  const before = JSON.parse(await X(`JSON.stringify({u:units.filter(u=>!u.dead).length,b:blds.filter(b=>!b.dead).length,t:P[0].techs.length,ph:P[0].phase,g:Math.round(P[0].res.gold),tm:Math.round(S.t)})`));
  await p.click('#menuBtn'); await p.waitForTimeout(300); await p.click('#saveSlotBtn'); await p.waitForTimeout(300); await p.click('#slotList [data-sv]'); await p.waitForTimeout(800);
  const saved = await p.evaluate(() => [...document.querySelectorAll('#slotList .ach.got')].length); ck('Save game from the menu writes a slot', saved >= 1, saved);
  await p.click('#slotClose'); await p.waitForTimeout(200);
  // change the world, then load
  await X(`document.querySelectorAll('.screen').forEach(e=>e.hidden=true);paused=false;for(const u of units.filter(u=>u.o===0).slice(0,5))kill(u,null,true);P[0].res.gold=5;1`); await run(200);
  await p.click('#menuBtn'); await p.waitForTimeout(300);
  const hasLoad = await p.evaluate(() => { const e = document.querySelector('#pause #loadSlotBtn, #pause [id*=oad]'); return e ? e.id : null }); console.log('load button in pause menu:', hasLoad);
  if (hasLoad) { await p.click('#' + hasLoad); } else { await X(`showSlots('load')`); }
  await p.waitForTimeout(300); await p.click('#slotList [data-ld]:not([data-ld="boc-save2"])').catch(async () => { await p.click('#slotList [data-ld]') }); await p.waitForTimeout(2500);
  const after = JSON.parse(await X(`JSON.stringify({u:units.filter(u=>!u.dead).length,b:blds.filter(b=>!b.dead).length,t:P[0].techs.length,ph:P[0].phase,g:Math.round(P[0].res.gold),tm:Math.round(S.t)})`));
  ck('Load brings back the same late game (units, buildings, techs, age, gold, clock)', before.u === after.u && before.b === after.b && before.t === after.t && before.ph === after.ph && Math.abs(before.g - after.g) < 50 && Math.abs(before.tm - after.tm) < 3, [before, after]);
  await run(600); const alive = JSON.parse(await X(`JSON.stringify({t:Math.round(S.t),nan:units.some(u=>u.x!==u.x||u.y!==u.y),neg:Object.values(P[0].res).some(v=>v<0||v!==v)})`));
  ck('the loaded game runs on for a minute with no bad numbers', alive.t > after.tm && !alive.nan && !alive.neg, alive);
  await p.screenshot({ path: 'play135_loaded.png' });
  ck('no page errors', errs.length === 0, errs.slice(0, 3));
  console.log('RESULT pass', pass, 'fail', fail); await b.close();
})();
