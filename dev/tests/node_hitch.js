// usage: node hitch.js LABEL THROTTLE SECONDS [shot.png]
// Starts a fresh game on a phone-sized screen, plays it in real time on autopilot and counts stutters.
const { chromium } = require('playwright');
const fs = require('fs');
const H = fs.readFileSync('/home/user/battle-of-the-crowns/dev/tests/t700_browser.js', 'utf8');
(async () => {
  const [label, thr, secs, shot] = process.argv.slice(2);
  const b = await chromium.launch({ args: ['--disable-background-timer-throttling', '--disable-renderer-backgrounding'] });
  const p = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, hasTouch: true, isMobile: true });
  const errs = [];
  p.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  await p.goto('http://localhost:8765/');
  await p.waitForTimeout(1500);
  await p.evaluate(H);
  const cdp = await p.context().newCDPSession(p);
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: +thr });
  await p.evaluate(() => {
    __boc.X(`Math.random=(()=>{let s=12345;return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296}})();newGame({civ:'english',map:'mainland',size:'s',rivals:2,diff:2,peace:0,vmode:'conquest',res:'high',pop:200,seasons:1,seed:777},false);beginPlay();S.speed=2;aiInit(P[0],2);P[0]._auto=1;
      window.__g=[];let last=performance.now();const f=n=>{__g.push(n-last);last=n;requestAnimationFrame(f)};requestAnimationFrame(f);
      setInterval(()=>{for(const id of ['dipScr','mercScr','storyScr','tourScr','inScr']){const e=document.getElementById(id);if(e&&!e.hidden){const y=e.querySelector('#dipYes,.big');if(y)y.click();e.hidden=true}}paused=false;if(P[0]&&!P[0].ai){aiInit(P[0],2);P[0]._auto=1}
        const t=blds.find(b=>b.o===0&&b.type==='tc');if(t)centerOn(t.x+2,t.y+2)},2000)`);
  });
  await cdp.send('Profiler.enable');await cdp.send('Profiler.setSamplingInterval',{interval:1000});await cdp.send('Profiler.start');
  await p.waitForTimeout(+secs * 1000);
  const { profile } = await cdp.send('Profiler.stop');
  if (shot) await p.screenshot({ path: shot });
  const r = JSON.parse(await p.evaluate(() => __boc.X(`JSON.stringify({g:__g,t:Math.round(S.t),u:units.length,DPR,rs:typeof rScale!=='undefined'?rScale:null,loaded:Object.values(ARTI).filter(a=>a.ok).length})`)));
  const g = r.g.slice(3), s = [...g].sort((a, b) => a - b), med = s[s.length >> 1];
  console.log(label, JSON.stringify({ frames: g.length, fps: +(g.length / (g.reduce((a, c) => a + c, 0) / 1000)).toFixed(1), median: +med.toFixed(0), over100: g.filter(x => x > 100).length, over250: g.filter(x => x > 250).length, over500: g.filter(x => x > 500).length, worst: +s[s.length - 1].toFixed(0), stutterMs: Math.round(g.filter(x => x > 2.5 * med && x > 60).reduce((a, c) => a + c - med, 0)), worstAt: +(g.slice(0, g.indexOf(Math.max(...g))).reduce((a, c) => a + c, 0) / 1000).toFixed(1), gameT: r.t, units: r.u, DPR: r.DPR, rScale: r.rs, art: r.loaded }), errs);
  // busy stretches: runs of samples with no idle sample, longer than 200 ms
  const byId = new Map(profile.nodes.map(n => [n.id, n])), par = new Map();
  for (const n of profile.nodes) for (const c of (n.children || [])) par.set(c, n.id);
  const ids = profile.samples, dt = profile.timeDeltas;
  let run = [], runT = 0; const runs = [];
  const flushRun = () => { if (runT > 200000) runs.push([runT, run]); run = []; runT = 0; };
  for (let i = 0; i < ids.length; i++) { const fn = byId.get(ids[i]).callFrame.functionName; if (fn === '(idle)') flushRun(); else { run.push([ids[i], dt[i]]); runT += dt[i]; } }
  flushRun();
  runs.sort((a, b) => b[0] - a[0]);
  for (const [T, r] of runs.slice(0, 6)) {
    const incl = {};
    for (const [id, d] of r) { const seen = new Set(); let x = id; while (x != null) { const n = byId.get(x); const k = n.callFrame.functionName + ':' + (n.callFrame.lineNumber + 1); if (!seen.has(k)) { seen.add(k); incl[k] = (incl[k] || 0) + d; } x = par.get(x); } }
    console.log('  busy ' + Math.round(T / 1000) + ' ms:', Object.entries(incl).filter(([k]) => !/^\(root\)|^:1$|^X:|^evaluate|^frame:/.test(k)).sort((a, b) => b[1] - a[1]).slice(0, 9).map(([k, v]) => k + ' ' + Math.round(v / T * 100) + '%').join(' | '));
  }
  await b.close();
})();
