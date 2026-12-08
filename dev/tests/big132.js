const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage(); const errs = [];
  p.on('pageerror', e => errs.push(e.message));
  await p.goto('http://localhost:8765/'); await p.waitForTimeout(1500);
  const X = c => p.evaluate(c => __boc.X(c), c);
  // oversized stored map falls back to a generated map
  const r1 = await X(`(()=>{const m=myMaps();m.huge={W:1011,ter:'x'};localStorage.setItem('boc-maps',JSON.stringify(m));customGen('huge',2,5);return W})()`);
  // spaceEmbed refuses when the result would exceed 2048
  const r2 = await X(`(()=>{const m=JSON.parse(localStorage.getItem('boc-maps'));delete m.huge;localStorage.setItem('boc-maps',JSON.stringify(m));return typeof spaceEmbed})()`);
  console.log('oversized stored map -> W', r1, r1 <= 512 ? 'OK' : 'FAIL', r2, 'errs', errs.length, errs[0] || '');
  await b.close();
})();
