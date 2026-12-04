const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--disable-background-timer-throttling', '--disable-renderer-backgrounding'] });
  const ages = (process.argv[2] || '4,4,4,4,4,4,6,7').split(',').map(Number);
  await Promise.all(ages.map(async (age, ix) => {
    const p = await b.newPage({ viewport: { width: 844, height: 390 } }); await p.goto('http://localhost:8765/'); await p.waitForTimeout(1500);
    const errs = []; p.on('pageerror', e => errs.push(String(e.stack || e).slice(0, 200)));
    const X = c => p.evaluate(c => __boc.X(c), c);
    await X("newGame({civ:'english',map:'fourcorners',size:'s',rivals:1,allies:0,diff:2,peace:0,vmode:'conquest',res:'std',pop:200,seasons:0,nofog:1,startAge:" + age + "},false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay();paused=false");
    let r = '', stuck = 0, landed = 0, worst = '';
    for (let k = 0; k < 80; k++) {
      await p.evaluate(() => { __boc.X('paused=false'); __boc.fast(500) });
      r = await X("(()=>{const p=P[1],ai=p.ai;const hi=bIsle(blds.find(b=>b.o===1&&(b.type==='tc'||b.type==='castle'))||{x:0,y:0,w:1,h:1});const cs=units.filter(u=>u.o===1&&u.type==='cog').map(c=>{const f=c.fer||{};return (f.st||'?')+(c.cargo||[]).length+'@'+c.x.toFixed(0)+','+c.y.toFixed(0)+' task '+(c.task?c.task.k+(c.task.sx?'>'+c.task.sx.toFixed(0)+','+c.task.sy.toFixed(0):'')+' n'+(c.task.n||0):'-')+' path '+(c.path?c.path.length:'x')+' tries '+(f.tries||0)+' g0 '+Math.round(S.t-(f.g0||S.t))+' t0 '+Math.round(S.t-(f.t0||S.t))}).join(' ; ');const away=units.filter(u=>u.o===1&&!u.nav&&!u.gar&&isMil(u)&&isleAt(u.x,u.y)!==hi&&!units.some(s=>s.cargo&&s.cargo.includes(u.id))).length;return JSON.stringify({t:Math.round(S.t),run:running,cs,away,over:ai.overseas,tgt:ai.ferTgt&&ai.ferTgt.pt?1:0,pier:blds.filter(b=>b.o===1&&b.type==='pier').map(d=>d.built.toFixed(1)).join(),waves:ai.waves.size||ai.waves.length||0,mil:units.filter(u=>u.o===1&&isMil(u)).length})})()");
      const j = JSON.parse(r); if (j.away > 0) landed = Math.max(landed, j.away);
      const sig = j.cs.replace(/ g0 \d+| t0 \d+| n\d+| path \w+/g, ''); if (sig === p._sig && /@/.test(sig)) { stuck++; if (stuck >= 6 && j.run) worst = r } else stuck = 0; p._sig = sig;
      if (!j.run) break;
    }
    console.log(ix, age, 'landedMax', landed, 'stuckRun', stuck, 'errs', errs.length, errs[0] || '', worst ? '\n   STUCK ' + worst : '', '\n   END ' + r);
  })); await b.close();
})();
