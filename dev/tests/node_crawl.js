// usage: node crawl.js SEED STEPS [ingame]
// Clicks random visible buttons, links, tabs and selects on whatever screen is showing (menus by default, or with a
// game running) on a phone-sized screen, and reports any JavaScript error with the trail of clicks that led to it.
const { chromium } = require('playwright');
let [seed, STEPS, ingame] = process.argv.slice(2);
seed = +seed || 1; STEPS = +STEPS || 400;
const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
(async () => {
  const b = await chromium.launch();
  const pg = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, hasTouch: true, isMobile: true });
  const trail = [], found = [];
  pg.on('pageerror', e => found.push({ err: (e.stack || String(e)).slice(0, 500), trail: trail.slice(-8) }));
  pg.on('dialog', d => d.accept().catch(() => { }));
  await pg.goto('http://localhost:8765/index.html');
  await pg.waitForTimeout(1500);
  if (ingame) {
    await pg.evaluate(() => __boc.X(`newGame({civ:'english',map:'coast',size:'s',rivals:2,allies:1,diff:1,peace:0,vmode:'conquest',res:'high',pop:200,seasons:1},false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay()`));
    await pg.waitForTimeout(1500);
  }
  let stuckScreens = {};
  for (let it = 0; it < STEPS; it++) {
    // every visible clickable thing that is on top at its centre
    const els = await pg.evaluate(() => {
      const out = [];
      const q = document.querySelectorAll('button, a, [data-a], [data-c], [data-k], [data-v], [data-s], [data-g], [data-et], [data-m], [data-id], select, input[type=range], input[type=checkbox], .tab, .card [onclick]');
      for (const e of q) {
        const r = e.getBoundingClientRect();
        if (r.width < 6 || r.height < 6 || r.bottom < 0 || r.top > innerHeight || r.right < 0 || r.left > innerWidth) continue;
        const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
        const top = document.elementFromPoint(cx, cy);
        if (!top || !(top === e || e.contains(top) || top.contains(e))) continue;
        out.push({ x: cx, y: cy, tag: e.tagName, id: e.id || '', txt: (e.textContent || '').trim().slice(0, 24), d: Object.keys(e.dataset).map(k => k + '=' + e.dataset[k]).join(',') });
      }
      return out;
    });
    const r = rnd();
    if (!els.length || r < 0.08) {
      const x = 10 + Math.floor(rnd() * 370), y = 100 + Math.floor(rnd() * 650);
      trail.push('tap ' + x + ',' + y);
      await pg.touchscreen.tap(x, y);
    } else {
      const e = els[Math.floor(rnd() * els.length)];
      trail.push(e.tag + '#' + e.id + '[' + e.d + '] "' + e.txt + '"');
      if (e.tag === 'SELECT') {
        await pg.evaluate(([x, y, k]) => { const s = document.elementFromPoint(x, y); if (s && s.options) { s.selectedIndex = Math.floor(k * s.options.length); s.dispatchEvent(new Event('change', { bubbles: true })); } }, [e.x, e.y, rnd()]);
      } else {
        await pg.touchscreen.tap(e.x, e.y);
      }
    }
    await pg.waitForTimeout(40);
    if (it % 25 === 24) {
      // let games tick a little and note which screens are open; leave a screen we have been on for a long time
      const vis = await pg.evaluate(() => { try { if (window.__boc && __boc.X('running&&!paused')) __boc.fast(40); } catch (e) { return 'fast-exc ' + e; } return [...document.querySelectorAll('.screen')].filter(e => !e.hidden).map(e => e.id).join(','); });
      if (String(vis).startsWith('fast-exc')) found.push({ err: vis, trail: trail.slice(-8) });
      stuckScreens[vis] = (stuckScreens[vis] || 0) + 1;
      if (stuckScreens[vis] > 3 && rnd() < 0.7) { stuckScreens[vis] = 0; trail.push('RELOAD from ' + vis); await pg.reload(); await pg.waitForTimeout(1200); if (ingame && rnd() < 0.5) { await pg.evaluate(() => __boc.X(`newGame({civ:'japanese',map:'mainland',size:'s',rivals:1,diff:1,peace:0,vmode:'wonder',res:'high',pop:200,seasons:1},false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay()`)); await pg.waitForTimeout(800); } }
    }
  }
  const uniq = new Map();
  for (const f of found) { const k = f.err.split('\n').slice(0, 2).join(' | '); if (!uniq.has(k)) uniq.set(k, f); }
  console.log('seed', process.argv[2], ingame ? 'ingame' : 'menus', 'steps', STEPS, 'errors', found.length, 'unique', uniq.size);
  for (const [k, f] of uniq) console.log('ERR', k.slice(0, 400), '\n   trail:', f.trail.join(' > ').slice(0, 700));
  await b.close();
})();
