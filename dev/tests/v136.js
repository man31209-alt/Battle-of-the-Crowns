// v136: Works tab, Load in the in-game menu, envoy banner, speed meter
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const errs = []; let fails = 0; const ok = (n, v, x) => { if (!v) fails++; console.log((v ? 'ok   ' : 'FAIL ') + n + (v ? '' : '  ' + JSON.stringify(x).slice(0, 500))) };
  for (const vp of [{ width: 1280, height: 720 }, { width: 780, height: 390 }]) {
    const p = await b.newPage({ viewport: vp, hasTouch: vp.height < 500 }); p.on('pageerror', e => errs.push(String(e.stack || e).slice(0, 300))); p.on('dialog', d => d.accept());
    await p.goto('http://localhost:8765/?seed=7'); await p.waitForTimeout(2500); const X = c => p.evaluate(c => __boc.X(c), c); const run = n => p.evaluate(n => { __boc.X('paused=false'); __boc.fast(n) }, n); const tag = vp.height < 500 ? 'phone: ' : 'desktop: ';
    await X(`newGame({civ:'english',map:'mainland',size:'s',rivals:1,diff:0,peace:99,vmode:'conquest',res:'high',pop:200,startAge:7,seasons:0},false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay();paused=false;1`); await p.waitForTimeout(800);
    await X(`(()=>{const v=units.find(u=>u.o===0&&ud(u).tag==='vil');sel=[v.id];panelDirty=true;lastSig='';centerOn(v.x,v.y)})()`); await p.waitForTimeout(500);
    const tabs = await p.evaluate(() => [...document.querySelectorAll('#panel .tabs button')].map(e => ({ t: e.textContent, w: Math.round(e.getBoundingClientRect().width), sw: e.scrollWidth, cw: e.clientWidth })));
    ok(tag + 'tabs are Economy, Works, Military, Defense, Decor and each label fits', tabs.slice(0, 5).map(t => t.t).join() === 'Economy,Works,Military,Defense,Decor' && tabs.every(t => t.sw <= t.cw + 1), tabs);
    const eco = await p.evaluate(() => [...document.querySelectorAll('#panel [data-a^="build:"],#panel [data-a^="lock:"]')].map(e => e.dataset.a.split(':')[1]));
    await p.evaluate(() => document.querySelector('#panel [data-a="tab:ind"]').click()); await p.waitForTimeout(300);
    const ind = await p.evaluate(() => [...document.querySelectorAll('#panel [data-a^="build:"],#panel [data-a^="lock:"]')].map(e => e.dataset.a.split(':')[1]));
    ok(tag + 'Economy holds the town buildings and no roads or factories', eco.includes('house') && eco.includes('market') && !eco.includes('road') && !eco.includes('factory') && eco.length <= 24, eco);
    ok(tag + 'Works holds roads, rails, docks, factories and oil', ['road', 'rail', 'station', 'dock', 'factory', 'refinery', 'oilrig'].every(k => ind.includes(k)) && !ind.includes('house'), ind);
    const all = JSON.parse(await X(`JSON.stringify(BUILD_TABS.eco.filter(t=>!(B[t].out&&P[0].phase>=B[t].out)&&B[t].ph<=P[0].phase+1))`)); ok(tag + 'nothing is lost between the two tabs', all.every(t => eco.includes(t) || ind.includes(t)), all.filter(t => !eco.includes(t) && !ind.includes(t)));
    await p.screenshot({ path: 'v136_works_' + vp.width + '.png' });
    // envoy banner
    const t0 = await X('S.tick'); await X(`window.__ans=null;dipAsk(P[1],'Test offer: sign a truce?',()=>{window.__ans='yes'},()=>{window.__ans='no'},'Accept','Refuse');1`); await p.waitForTimeout(900);
    const st = JSON.parse(await X(`JSON.stringify({paused,shown:!$('#dipScr').hidden,tick:S.tick})`)); const box = await p.evaluate(() => { const r = document.querySelector('#dipScr .card').getBoundingClientRect(); return { h: Math.round(r.height), w: Math.round(r.width), top: Math.round(r.top), vh: innerHeight, vw: innerWidth } });
    ok(tag + 'the envoy shows as a banner and the game keeps running', st.shown && !st.paused && st.tick > t0, [st, t0]); ok(tag + 'the banner is small and at the top', box.h < box.vh * .5 && box.top < 120 && box.w <= box.vw, box);
    await p.screenshot({ path: 'v136_envoy_' + vp.width + '.png' });
    // the map can still be used under it: select the villager's panel button
    await p.evaluate(() => document.querySelector('#panel [data-a="tab:eco"]').click()); await p.waitForTimeout(200); ok(tag + 'the panel still answers while the envoy waits', await p.evaluate(() => document.querySelector('#panel [data-a="tab:eco"]').classList.contains('on')));
    await p.click('#dipYes'); await p.waitForTimeout(200); ok(tag + 'Accept answers him', await X(`window.__ans==='yes'&&$('#dipScr').hidden`));
    await X(`window.__ans=null;dipAsk(P[1],'Second offer',()=>{window.__ans='yes'},()=>{window.__ans='no'},'Accept','Refuse');dipWait=1.5;1`); await p.waitForTimeout(2600); ok(tag + 'left unanswered, he leaves and it counts as no', await X(`window.__ans==='no'&&$('#dipScr').hidden`), await X(`JSON.stringify([window.__ans,dipWait])`));
    // load from the in-game menu
    await p.click('#menuBtn'); await p.waitForTimeout(300);
    const before = JSON.parse(await X(`JSON.stringify({u:units.length,b:blds.length,t:Math.round(S.t)})`)); await p.click('#saveSlotBtn'); await p.waitForTimeout(300); const key = await p.evaluate(() => document.querySelector('#slotList [data-sv]').dataset.sv); await p.click('#slotList [data-sv]'); await p.waitForTimeout(600); await p.click('#slotClose'); await p.waitForTimeout(200);
    await X(`document.querySelectorAll('.screen').forEach(e=>e.hidden=true);paused=false;for(const u of units.filter(u=>u.o===0).slice(0,3))kill(u,null,true);1`); await run(200);
    await p.click('#menuBtn'); await p.waitForTimeout(300); const vis = await p.evaluate(() => { const e = document.querySelector('#loadSlotBtn'); const r = e.getBoundingClientRect(); return r.width > 0 && r.bottom <= innerHeight && r.right <= innerWidth });
    ok(tag + 'the in-game menu has a Load game button on screen', vis); await p.click('#loadSlotBtn'); await p.waitForTimeout(300); await p.click('#slotList [data-ld="' + key + '"]'); await p.waitForTimeout(2500);
    const after = JSON.parse(await X(`JSON.stringify({u:units.length,b:blds.length,t:Math.round(S.t),run:running,p:paused,scr:[...document.querySelectorAll('.screen')].filter(e=>!e.hidden).map(e=>e.id)})`));
    ok(tag + 'Load from the menu brings the saved game back and play goes on', after.u === before.u && after.b === before.b && after.t >= before.t && after.t - before.t < 9 && after.run && !after.scr.length, [before, after]);
    // speed meter
    await X(`SETS.fps=1;1`); await p.waitForTimeout(1600); const chip = await p.evaluate(() => { const e = document.querySelector('#fpsChip'); return e ? e.textContent : null }); ok(tag + 'the speed meter shows frames a second', !!chip && /\d+ fps · slowest \d+ ms/.test(chip), chip);
    await X(`SETS.fps=0;1`); await p.waitForTimeout(400); ok(tag + '...and goes away when turned off', await p.evaluate(() => !document.querySelector('#fpsChip')));
    await p.close();
  }
  console.log('RESULT fails', fails, 'errs', JSON.stringify(errs.slice(0, 3))); await b.close();
})();
