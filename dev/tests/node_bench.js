// usage: node bench.js STATEFILE THROTTLE LABEL [PRECODE]
// Loads a saved late game, looks at the busiest part of the player's town and times: drawing a frame (with the
// browser forced to finish painting it), one step of game logic, the side panel refresh, the minimap and an autosave.
const { chromium } = require('playwright');
const fs = require('fs');
(async () => {
  const [file, thr, label, pre] = process.argv.slice(2);
  const state = fs.readFileSync(file, 'utf8');
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, hasTouch: true, isMobile: true });
  const errs = [];
  p.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  await p.goto('http://localhost:8765/');
  await p.waitForTimeout(1200);
  await p.evaluate(s => { localStorage.setItem('bench', s); }, state);
  const ok = await p.evaluate(() => __boc.X(`(()=>{const ok=load('bench');if(ok){document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay();paused=true;
    // busiest spot: the tile with the most units within 8 tiles
    let best=null,bn=-1;for(const u of units){let n=0;for(const v of units)if(Math.abs(v.x-u.x)+Math.abs(v.y-u.y)<10)n++;if(n>bn){bn=n;best=u}}
    cam.z=.78;centerOn(best.x,best.y);window.__spot=[best.x,best.y,bn]}return ok})()`));
  if (!ok) { console.log('load failed'); await b.close(); return; }
  // let the paintings load and caches fill: run unpaused for a while, then pause again
  await p.evaluate(() => __boc.X(`paused=false`));
  await p.waitForTimeout(9000);
  await p.evaluate(() => __boc.X(`paused=true;rScale=1;resize();cam.z=.78;centerOn(__spot[0],__spot[1])`));
  await p.waitForTimeout(1500);
  if (pre) await p.evaluate(c => __boc.X(c), pre);
  const cdp = await p.context().newCDPSession(p);
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: +thr });
  await p.waitForTimeout(500);
  const r = JSON.parse(await p.evaluate(() => __boc.X(`(()=>{const o={};const now=()=>performance.now();
    const flush=()=>ctx.getImageData(0,0,1,1);
    const _adapt=adaptRes;adaptRes=()=>{};
    for(let i=0;i<5;i++){render();flush()}
    let a=now();const N=30;for(let i=0;i<N;i++){render();flush()}o.draw=(now()-a)/N;
    a=now();for(let i=0;i<N;i++){render()}flush();o.drawNoFlush=(now()-a)/N;
    paused=false;const st=JSON.stringify(S.t);a=now();const T=60;for(let i=0;i<T;i++)tick();o.tick=(now()-a)/T;paused=true;
    a=now();for(let i=0;i<10;i++){panelDirty=true;lastSig='';renderPanel();updTop()}o.panel=(now()-a)/10;
    a=now();for(let i=0;i<10;i++){drawMini();updGroups();updAlert()}o.mini=(now()-a)/10;
    a=now();save('bench2');o.save=now()-a;
    a=now();refreshPaintedIcons(true);o.icons=now()-a;
    a=now();for(let i=0;i<10;i++)folkUpdate(.016);o.folkUpd=(now()-a)/10;
    o.units=units.length;o.blds=blds.length;o.near=__spot[2];o.DPR=DPR;o.canvas=cv.width+'x'+cv.height;o.folk=FOLK.length;o.gfx=SETS.gfx;o.fx=fx.length;
    return JSON.stringify(o)})()`)));
  const f = v => +v.toFixed(1);
  console.log(label, JSON.stringify({ draw: f(r.draw), drawNoFlush: f(r.drawNoFlush), tick: f(r.tick), panel: f(r.panel), mini: f(r.mini), save: f(r.save), icons: f(r.icons), folkUpd: f(r.folkUpd), units: r.units, blds: r.blds, near: r.near, DPR: r.DPR, canvas: r.canvas, folk: r.folk }), errs.length ? errs : '');
  const ex = await p.evaluate(() => window.__out ? window.__out() : null);
  if (ex) console.log(ex);
  await b.close();
})();
