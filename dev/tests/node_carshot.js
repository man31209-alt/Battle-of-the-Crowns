// usage: node carshot.js out.png  -- carracks against galleys on the water, plus a save/load round trip with the new units
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 844, height: 390 }, deviceScaleFactor: 2 });
  const errs = [];
  p.on('pageerror', e => errs.push((e.stack || String(e)).slice(0, 300)));
  await p.goto('http://localhost:8765/');
  await p.waitForTimeout(1500);
  const X = c => p.evaluate(c => __boc.X(c), c);
  await X(`newGame({civ:'english',map:'mediterranean',size:'s',rivals:1,diff:1,peace:0,vmode:'conquest',res:'high',pop:200,seasons:0},false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay()`);
  await p.waitForTimeout(1200);
  console.log(await X(`(()=>{const p=P[0];p.phase=4;recomputeMods(p);let best=null;for(let y=8;y<H-8;y++)for(let x=8;x<W-8;x++){let ok=true;for(let dy=-4;dy<=4&&ok;dy++)for(let dx=-4;dx<=4;dx++)if(ter[(y+dy)*W+x+dx]!==1){ok=false;break}if(ok){best=[x,y];break}}
    if(!best)return 'no water';const [x,y]=best;mkUnit('carrack',0,x-2,y);mkUnit('carrack',0,x-2,y+2);mkUnit('galley',0,x-3,y-2);for(let k=0;k<3;k++)mkUnit('galley',1,x+3,y-2+k*2);
    document.getElementById('toasts')&&(document.getElementById('toasts').style.display='none');cam.z=1.5;centerOn(x,y);vis.fill(1);explored.fill(1);return 'water at '+best})()`));
  for (let k = 0; k < 3; k++) { await p.evaluate(() => __boc.fast(30)); await p.waitForTimeout(300); }
  await p.screenshot({ path: process.argv[2] });
  await p.evaluate(() => __boc.fast(600));
  console.log('after fight', await X(`'my carracks '+units.filter(u=>u.o===0&&u.type==='carrack').length+' enemy galleys '+units.filter(u=>u.o===1&&u.type==='galley').length`));
  console.log('save/load', await X(`(()=>{const tc=blds.find(b=>b.o===0&&b.type==='tc');const q=freeAround(tc);mkUnit('arquebus',0,q.x,q.y);mkUnit('bombard',0,q.x+1,q.y);P[0].techs.push('corned');recomputeMods(P[0]);
    const a=units.filter(u=>u.o===0).map(u=>u.type).sort().join(',');const s=save(0);const ok=load(0);const b2=units.filter(u=>u.o===0).map(u=>u.type).sort().join(',');return 'same units '+(a===b2)+' phase '+P[0].phase+' gunAtk '+P[0].m.gunAtk+' ret '+ok})()`).catch(e => 'save err ' + e.message.slice(0, 300)));
  await p.evaluate(() => __boc.fast(100));
  console.log('errors', errs.length, errs.slice(0, 4));
  await b.close();
})();
