// long games in the air ages: watch every aircraft for flight states that never end, parking in water, fuel starvation
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--disable-background-timer-throttling', '--disable-renderer-backgrounding'] });
  const setups = (process.argv[2] || 'mainland:8,mainland:9,fourcorners:9,highlands:9').split(',');
  await Promise.all(setups.map(async (su, ix) => {
    const [map, age] = su.split(':');
    const p = await b.newPage({ viewport: { width: 844, height: 390 } }); const errs = []; p.on('pageerror', e => errs.push(String(e.stack || e).slice(0, 300)));
    await p.goto('http://localhost:8765/'); await p.waitForTimeout(1500);
    const X = c => p.evaluate(c => __boc.X(c), c);
    await X("newGame({civ:'english',map:'" + map + "',size:'s',rivals:2,allies:0,diff:2,peace:0,vmode:'conquest',res:'high',pop:200,seasons:0,nofog:1,startAge:" + age + "},false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay();paused=false;S.spectate=0");
    // make sure everyone has an airfield and money so the air war actually happens
    await X("for(const p of P){if(!p.ai)continue;const tc=blds.find(b=>b.o===p.i&&b.type==='tc');if(!tc)continue;const s=aiSpot(p.i,'airfield',tc.x,tc.y,4,16);if(s)mkBld('airfield',p.i,s[0],s[1],true);p.res.gold+=4000;p.res.wood+=3000;p.res.food+=3000}");
    const seen = {}; const probs = new Set(); let maxAir = 0, landings = 0, last = '';
    for (let k = 0; k < 60; k++) {
      await p.evaluate(() => { __boc.X('paused=false'); __boc.fast(400) });
      const r = JSON.parse(await X("JSON.stringify({t:Math.round(S.t),run:running,strips:blds.filter(b=>b.type==='airfield').map(b=>b._st?b._st.n:-1).join(),a:units.filter(u=>u.air).map(u=>({id:u.id,o:u.o,ty:u.type,st:u.fl?u.fl.st:'fly',gnd:u.gnd||0,alt:u.alt==null?1:+u.alt.toFixed(2),fuel:Math.round(u.fuel==null?99:u.fuel),task:u.task?u.task.k:'',wet:ter[(u.y|0)*W+(u.x|0)]===1?1:0,car:u.fl&&u.fl.car?1:0,x:+u.x.toFixed(1),y:+u.y.toFixed(1),nan:(isNaN(u.x)||isNaN(u.y))?1:0}))})"));
      maxAir = Math.max(maxAir, r.a.length);
      for (const a of r.a) {
        const s = seen[a.id] || (seen[a.id] = { st: '', n: 0, parked: 0 });
        if (a.st === s.st) s.n++; else { if (a.st === 'park') landings++; s.st = a.st; s.n = 0 }
        if (a.nan) probs.add('NaN position ' + a.ty);
        if (a.st !== 'fly' && a.st !== 'park' && s.n >= 4) probs.add('state ' + a.st + ' for ' + (s.n * 20) + 's: ' + a.ty + ' o' + a.o + ' task ' + a.task + ' @' + a.x + ',' + a.y);
        if (a.st === 'park' && a.task && s.n >= 4) probs.add('parked with task ' + a.task + ' for ' + (s.n * 20) + 's: ' + a.ty + ' o' + a.o);
        if (a.gnd && a.wet && !a.car) probs.add('on the ground in water: ' + a.ty + ' ' + a.st);
        if (a.st === 'fly' && a.fuel < -40) probs.add('flying on empty (' + a.fuel + '): ' + a.ty + ' o' + a.o + ' task ' + a.task);
        if (a.st === 'fly' && a.alt < 1 && s.n >= 2) probs.add('flying low alt ' + a.alt + ' ' + a.ty);
      }
      last = 't' + r.t + ' air ' + r.a.length + ' states ' + JSON.stringify(r.a.reduce((m, a) => (m[a.st] = (m[a.st] || 0) + 1, m), {})) + ' strips ' + r.strips;
      if (!r.run) break;
    }
    console.log(ix, su, 'maxAir', maxAir, 'landings', landings, 'errs', errs.length, errs[0] || '', '\n   ', last, '\n   probs', JSON.stringify([...probs].slice(0, 8)));
  })); await b.close();
})();
