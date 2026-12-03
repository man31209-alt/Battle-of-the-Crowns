// usage: node aiage.js CHUNKS MAP [DIFF]  -- do computer players reach the Renaissance and use its units?
const { chromium } = require('playwright');
const fs = require('fs');
const H = fs.readFileSync('/home/user/battle-of-the-crowns/dev/tests/t700_browser.js', 'utf8');
(async () => {
  const [CH, map, diff] = process.argv.slice(2);
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 844, height: 390 } });
  const errs = [];
  p.on('pageerror', e => errs.push((e.stack || String(e)).slice(0, 300)));
  await p.goto('http://localhost:8765/');
  await p.waitForTimeout(1500);
  await p.evaluate(H);
  await p.evaluate(([map, diff, peace]) => __boc.X(`newGame({civ:'french',map:'${map}',size:'m',rivals:2,diff:${diff || 2},peace:${peace},vmode:'conquest',res:'high',pop:200,seasons:1},false);beginPlay()`), [map, diff, +process.env.PEACE||0]);
  await p.waitForTimeout(1000);
  const seen = new Set();
  for (let k = 0; k < +CH; k++) {
    const r = await p.evaluate(() => {
      __boc.X(`paused=false;if(P[0]&&!P[0].ai){aiInit(P[0],2);P[0]._auto=1}for(const id of ['dipScr','mercScr','storyScr','tourScr','inScr']){const e=document.getElementById(id);if(e&&!e.hidden){const y=e.querySelector('#dipYes,.big');if(y)y.click();e.hidden=true}}`);
      __boc.fast(1000);__boc.X('for(const p of P)if(p.ai&&S.t>600&&S.t<660)for(const r of R4)p.res[r]+=4000');
      const inv = [...__INV(), ...__INV2()];
      return [__boc.X(`JSON.stringify({t:Math.round(S.t/60),P:P.map(p=>({i:p.i,a:p.alive!==false,ph:p.phase,pop:p.pop,arq:units.filter(u=>u.o===p.i&&U[u.type].ph===4).length,imp:units.filter(u=>u.o===p.i&&U[u.type].ph>=5).map(u=>u.type[0]).sort().join(''),bom:units.filter(u=>u.o===p.i&&u.type==='bombard').length,car:units.filter(u=>u.o===p.i&&u.type==='carrack').length,bt:blds.filter(b=>b.o===p.i&&(b.type==='btower'||b.type==='factory')).length,tech:p.techs.filter(t=>['printing','corned','matchlock','bastion','carto'].includes(t)).length}))})`), inv];
    });
    const d = JSON.parse(r[0]);
    for (const x of r[1]) if (!seen.has(x)) { seen.add(x); console.log('FLAG', x); }
    if (k % 3 === 2) console.log(d.t + 'min', d.P.map(q => `P${q.i}${q.a ? '' : 'x'} ph${q.ph} pop${q.pop} ren${q.arq} imp[${q.imp}] bt${q.bt} tech${q.tech}`).join(' | '));
  }
  console.log('errors', errs.length, errs.slice(0, 3), 'flags', seen.size);
  await b.close();
})();
