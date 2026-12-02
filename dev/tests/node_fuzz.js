// port of dev/tests/t80.py: random taps and button presses on a phone-sized screen. usage: node fuzz.js SEED
const { chromium } = require('playwright');
const fs = require('fs');
const H = fs.readFileSync('/home/user/battle-of-the-crowns/dev/tests/t700_browser.js', 'utf8');
let seed = +process.argv[2] || 7;
const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
const ri = (a, b) => a + Math.floor(rnd() * (b - a + 1));
(async () => {
  const b = await chromium.launch();
  const pg = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, hasTouch: true, isMobile: true });
  const errs = [];
  pg.on('pageerror', e => errs.push((e.stack || String(e)).slice(0, 400)));
  await pg.goto('http://localhost:8765/index.html');
  await pg.waitForTimeout(1500);
  const sets = [['coast', 'regicide'], ['mountainpass', 'hill'], ['marsh', 'castle'], ['nordic', 'conquest'], ['desert', 'wonder']];
  for (const [m, vm] of sets) {
    await pg.evaluate(([m, vm]) => {
      const s = JSON.parse(localStorage.getItem('boc-setup') || '{}');
      Object.assign(s, { civ: 'mongols', map: m, size: 's', rivals: 2, peace: 0, res: 'high', vmode: vm });
      localStorage.setItem('boc-setup', JSON.stringify(s));
    }, [m, vm]);
    await pg.reload();
    await pg.waitForTimeout(1200);
    await pg.tap('#setupBtn');
    await pg.waitForTimeout(200);
    await pg.tap('#newBtn');
    await pg.waitForTimeout(2500);
    await pg.evaluate(H);
    const probs = new Set();
    for (let it = 0; it < 500; it++) {
      const r = rnd();
      if (r < 0.45) {
        await pg.touchscreen.tap(ri(10, 380), ri(120, 700));
      } else if (r < 0.8) {
        const bt = await pg.$$('#acts [data-a], .q [data-a], .grp [data-a]');
        if (bt.length) { try { await bt[ri(0, bt.length - 1)].click({ timeout: 500 }); } catch (e) { } }
      } else if (r < 0.84) {
        const bt = await pg.$$('#groups [data-g], #spdBtn, #pauseBtn, #bIdle, #bArmy');
        try { await bt[ri(0, bt.length - 1)].click({ timeout: 500 }); } catch (e) { }
        await pg.evaluate(() => ['dipScr', 'mercScr', 'slotScr', 'setScr'].forEach(i => {
          const e = document.getElementById(i);
          if (e && !e.hidden) { const b = e.querySelector('#dipNo,#mercClose,#slotClose,#setClose'); if (b) b.click(); }
        }));
        const hid = await pg.evaluate(() => document.getElementById('pausedBar').hidden);
        if (!hid) {
          try { await pg.click('#pausedBar', { timeout: 3000 }); }
          catch (ex) {
            console.log('BLOCKED', await pg.evaluate(() => [...document.querySelectorAll('.screen')].filter(e => !e.hidden).map(e => e.id).join(',')));
            await pg.evaluate(() => document.getElementById('pausedBar').click());
          }
        }
      } else if (r < 0.88) {
        await pg.evaluate(() => {
          const us = __boc.units.filter(u => u.o === 0);
          __boc.setSel(us.sort(() => Math.random() - 0.5).slice(0, 1 + Math.floor(Math.random() * 8)).map(u => u.id));
        });
      } else if (r < 0.93) {
        await pg.evaluate(() => {
          const bs = __boc.blds.filter(b => b.o === 0);
          if (bs.length) __boc.setSel([bs[Math.floor(Math.random() * bs.length)].id]);
        });
      } else {
        await pg.evaluate(() => __boc.fast(200));
        const found = await pg.evaluate(() => { try { return [...__INV(), ...__INV2()]; } catch (e) { return ['inv-exc ' + e]; } });
        for (const x of found) probs.add(x);
      }
      if (it % 50 === 0) await pg.waitForTimeout(60);
    }
    const st = await pg.evaluate(() => [__boc.units.filter(u => u.o === 0).length, __boc.blds.filter(b => b.o === 0).length, __boc.P[0].phase].join('/'));
    console.log(m, vm, 'done', st, 'PROBS', JSON.stringify([...probs].slice(0, 8)));
  }
  console.log('ERRS', errs.length);
  errs.slice(0, 6).forEach(e => console.log(e));
  await b.close();
})();
