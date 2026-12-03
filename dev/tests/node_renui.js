// usage: node renui.js OUTDIR  -- phone-sized screenshots of the Renaissance buttons: range panel, town center, tech tree
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true });
  const errs = [];
  p.on('pageerror', e => errs.push((e.stack || String(e)).slice(0, 300)));
  await p.goto('http://localhost:8765/');
  await p.waitForTimeout(1500);
  const X = c => p.evaluate(c => __boc.X(c), c);
  await X(`newGame({civ:'english',map:'coast',size:'s',rivals:1,diff:1,peace:30,vmode:'conquest',res:'high',pop:200,seasons:0},false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay()`);
  await p.waitForTimeout(1200);
  await X(`(()=>{const p=P[0];p.phase=3;recomputeMods(p);for(const r of R4)p.res[r]=9000;const tc=blds.find(b=>b.o===0&&b.type==='tc');
    for(const [t,dx,dy] of [['range',6,0],['workshop',6,4],['smith',-5,0],['temple',-5,4],['castle',0,7],['market',0,-5],['barracks',6,-4],['stable',-5,-4],['house',10,0],['house',10,3]])mkBld(t,0,tc.x+dx,tc.y+dy,true);
    window.__tc=tc.id;sel=[tc.id];cam.z=1;centerOn(tc.x+2,tc.y+2);typeof updatePanel==='function'&&updatePanel()})()`).catch(e => console.log('setup', e.message.slice(0, 300)));
  await p.waitForTimeout(900);
  await p.screenshot({ path: process.argv[2] + '/ui_tc.png' });
  console.log('tc phase btn', await X(`techOk(P[0],'renaissance')+' ready '+phaseReady(P[0],'renaissance')+' n '+phaseCount(P[0],3)`));
  await X(`(()=>{const p=P[0];p.phase=4;recomputeMods(p);const r=blds.find(b=>b.o===0&&b.type==='range');sel=[r.id];typeof updatePanel==='function'&&updatePanel()})()`);
  await p.waitForTimeout(900);
  await p.screenshot({ path: process.argv[2] + '/ui_range.png' });
  await X(`showTree()`).catch(e => console.log('tree', e.message.slice(0, 200)));
  await p.waitForTimeout(600);
  await p.screenshot({ path: process.argv[2] + '/ui_tree.png' });
  console.log('errors', errs.length, errs.slice(0, 4));
  await b.close();
})();
