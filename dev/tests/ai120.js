// do the computer players use the v120 things? usage: node ai120.js [map,age,diff ...]   e.g. node ai120.js fourcorners,9,2 mainland,9,2
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--disable-background-timer-throttling', '--disable-renderer-backgrounding'] });
  const games = process.argv.slice(2).length ? process.argv.slice(2) : ['fourcorners,9,2', 'mainland,9,2'];
  const N = +(process.env.CH || 60);
  await Promise.all(games.map(async (g, ix) => {
    const [map, age, diff] = g.split(',');
    const p = await b.newPage({ viewport: { width: 844, height: 390 } }); await p.goto('http://localhost:8765/'); await p.waitForTimeout(1500);
    const errs = []; p.on('pageerror', e => errs.push(String(e.stack || e).slice(0, 300)));
    const X = c => p.evaluate(c => __boc.X(c), c);
    await X("newGame({civ:'english',map:'" + map + "',size:'s',rivals:1,allies:0,diff:" + diff + ",peace:0,vmode:'conquest',res:'high',pop:200,seasons:1,nofog:1,startAge:" + age + "},false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay();paused=false;aiInit(P[0],1);P[0]._auto=1;window.__rich=" + (process.env.RICH ? 1 : 0));
    const NEWU = ['theli', 'drone', 'minesweeper', 'repairship', 'flamer', 'amtank', 'motorbike', 'dozer', 'jammer', 'carrier'], NEWB = ['seamine', 'lighthouse', 'tunnel', 'oilrig', 'cmdpost', 'cipher', 'dam'];
    const seen = {}; let r = '';
    for (let k = 0; k < N; k++) {
      await p.evaluate(() => { __boc.X('paused=false;if(window.__rich)for(const q of P)for(const r of ["food","wood","gold","stone"])q.res[r]=Math.max(q.res[r],4000)'); __boc.fast(500) });
      r = await X("JSON.stringify({t:Math.round(S.t),run:running,P:P.map(p=>{const ai=p.ai||{};const o={};for(const t of " + JSON.stringify(NEWU) + ")o[t]=units.filter(u=>u.o===p.i&&u.type===t).length;for(const t of " + JSON.stringify(NEWB) + ")o[t]=blds.filter(b=>b.o===p.i&&b.type===t&&b.built>=1).length;for(const k of ['fleets','fleetMax','escMax','carGo','bombs','smokes','flares','calls','lifts','floods','tunUsed','drops'])o[k]=ai[k]||0;o.over=ai.overseas?1:0;o.ph=p.phase;return o}),nan:units.filter(u=>!(u.x===u.x)||!(u.hp===u.hp)).length,ghost:units.filter(u=>u.gar&&!ents.has(u.gar)).length,wet:units.filter(u=>!u.nav&&!u.air&&!u.gar&&!ud(u).amph&&ter[(u.y|0)*W+(u.x|0)]===1&&!(typeof brM!=='undefined'&&brM&&brM[(u.y|0)*W+(u.x|0)])&&!(S.frozen&&iceM&&iceM[(u.y|0)*W+(u.x|0)])).length,emb:JSON.stringify(S.v120&&S.v120.embBy)})");
      const j = JSON.parse(r); j.P.forEach((q, i) => { for (const key in q) if (q[key] > 0) { const kk = 'P' + i + '.' + key; seen[kk] = Math.max(seen[kk] || 0, q[key]) } });
      if (j.nan || j.ghost || j.wet) console.log(ix, g, 'PROBLEM t', j.t, 'nan', j.nan, 'ghost', j.ghost, 'wet', j.wet);
      if (!j.run) break;
    }
    const miss = []; for (const i of [0, 1]) for (const key of NEWU.concat(NEWB)) if (!seen['P' + i + '.' + key]) miss.push('P' + i + '.' + key);
    console.log(ix, g, 'errs', errs.length, errs.slice(0, 3).join(' | '), '\n  SEEN', JSON.stringify(seen), '\n  NEVER', miss.join(' '), '\n  END', r.slice(0, 200));
  })); await b.close();
})();
