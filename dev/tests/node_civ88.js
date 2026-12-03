// usage: node civ88.js OUTPREFIX -- period villagers at work, medics, trade vehicles and boats in each era
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 844, height: 390 }, deviceScaleFactor: 2 });
  const errs = [];
  p.on('pageerror', e => errs.push((e.stack || String(e)).slice(0, 300)));
  await p.goto('http://localhost:8765/');
  await p.waitForTimeout(1500);
  const X = c => p.evaluate(c => __boc.X(c), c);
  await X(`newGame({civ:'english',map:'coast',size:'s',rivals:1,diff:0,peace:0,vmode:'conquest',res:'high',pop:200,seasons:0},false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay()`);
  await p.waitForTimeout(1200);
  console.log(await X(`(()=>{S.peace=1e9;const tc=blds.find(b=>b.o===0&&b.type==='tc');const vs=units.filter(u=>u.o===0&&ud(u).tag==='vil');const q=freeAround(tc);for(let k=vs.length;k<6;k++)vs.push(mkUnit('villager',0,q.x+k*.3,q.y));
    const i=nearestRes(RT.wood,tc.x,tc.y,40,false,false);const wx=i%W,wy=(i/W)|0;window.__w=[wx,wy];vs.forEach((u,k)=>{u.task={k:'gather',rt:'wood',tx:wx,ty:wy};u.path=null});
    mkUnit('monk',0,wx+1.5,wy+2.5);mkUnit('trader',0,wx+3,wy+2.5);document.getElementById('toasts')&&(document.getElementById('toasts').style.display='none');vis.fill(1);explored.fill(1);
    let wi=-1,wd=1e9;for(let k=W*3;k<W*(H-3);k++){const x=k%W;if(x<3||x>W-4)continue;let ok=1;for(let dy=-2;dy<=2&&ok;dy++)for(let dx=-2;dx<=2;dx++)if(ter[k+dy*W+dx]!==1){ok=0;break}if(ok){const d=Math.hypot(x-tc.x,((k/W)|0)-tc.y);if(d<wd){wd=d;wi=k}}}window.__s=[wi%W,(wi/W)|0];if(wi>=0){mkUnit('fishboat',0,wi%W+.5,((wi/W)|0)+.5);mkUnit('merchant',0,wi%W+1.5,((wi/W)|0)+1.5)}
    return 'wood '+wx+','+wy+' water '+window.__s+' vils '+vs.length})()`));
  await p.evaluate(n => __boc.fast(n), 500);
  for (const [ph, nm] of [[4, 'e1'], [6, 'e2'], [8, 'e3']]) {
    await X(`P[0].phase=${ph};recomputeMods(P[0]);cam.z=1.9;centerOn(window.__w[0]+1,window.__w[1]+1.5)`);
    await p.evaluate(n => __boc.fast(n), 30); await p.waitForTimeout(1500); await p.evaluate(n => __boc.fast(n), 8); await p.waitForTimeout(500);
    await p.screenshot({ path: process.argv[2] + '_' + nm + '.png' });
    await X(`cam.z=1.9;centerOn(window.__s[0]+1,window.__s[1]+1)`);await p.evaluate(n => __boc.fast(n), 3); await p.waitForTimeout(1200);await p.evaluate(n => __boc.fast(n), 3); await p.waitForTimeout(400);
    await p.screenshot({ path: process.argv[2] + '_' + nm + '_sea.png' });
  }
  console.log('errors', errs.length, errs.slice(0, 3));
  await b.close();
})();
