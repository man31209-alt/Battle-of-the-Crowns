/* v132: size limits. An oversized stored map, an oversized save of any version and a space expansion past the save limit are all refused. node big132.js (server on :8765) */
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage(); const errs = [];
  p.on('pageerror', e => errs.push(e.message));
  const said = []; p.on('dialog', d => { said.push(d.message()); d.accept() });
  await p.goto('http://localhost:8765/'); await p.waitForTimeout(2500);
  const X = c => p.evaluate(c => __boc.X(c), c);
  let fails = 0; const ok = (n, v, x) => { if (!v) fails++; console.log((v ? 'ok   ' : 'FAIL ') + n + (x !== undefined ? '  ' + JSON.stringify(x) : '')) };
  const w = await X(`(()=>{const m=myMaps();m.huge={W:1011,ter:'x'};localStorage.setItem('boc-maps',JSON.stringify(m));customGen('huge',2,5);const r=W;delete m.huge;localStorage.setItem('boc-maps',JSON.stringify(m));return r})()`);
  ok('an oversized stored map falls back to a generated one', w <= 512, w);
  await X(`newGame({civ:'english',map:'mainland',size:'s',rivals:1,allies:0,diff:1,peace:90,vmode:'conquest',res:'std',pop:200,seasons:0,startAge:9,space:0},false);document.querySelectorAll('.screen').forEach(s=>s.hidden=true);if(!running)beginPlay();paused=false;1`);
  await p.evaluate(() => __boc.fast(60));
  for (const v of [2, 3, 4]) {
    const r = JSON.parse(await X(`(()=>{const d=JSON.parse(JSON.stringify(${v === 4 ? 'savePack(saveData())' : 'saveData()'}));d.v=${v};d.W=2050;d.H=2050;const s=JSON.stringify(d);localStorage.setItem('boc-big',s);const w0=W,r=load('boc-big');const same=localStorage.getItem('boc-big')===s;localStorage.removeItem('boc-big');return JSON.stringify([r,same,W===w0])})()`));
    ok('a version ' + v + ' save 2050 wide is refused and left untouched', r[0] === false && r[1] && r[2], r);
  }
  const e = JSON.parse(await X(`(()=>{const w0=W;W=1011;const r=spaceEmbed();W=w0;return JSON.stringify([r,!!S.space,W])})()`));
  ok('space is not added when the map would pass the save limit', e[0] === false && !e[1], e);
  const rt = JSON.parse(await X(`(()=>{const a=spaceEmbed();const ok1=save('boc-big');const w1=W,n1=units.length;const ok2=load('boc-big');localStorage.removeItem('boc-big');return JSON.stringify([a,ok1,ok2,w1===W,n1===units.length,!!S.space,W])})()`));
  ok('a normal game still gains the Moon and Mars, saves and loads', rt.slice(0, 6).every(x => x === true), rt);
  const small = await X(`(()=>{const m=myMaps();m.tiny={W:12,ter:'x'};localStorage.setItem('boc-maps',JSON.stringify(m));customGen('tiny',2,5);const r=W;delete m.tiny;localStorage.setItem('boc-maps',JSON.stringify(m));return r})()`);
  ok('a stored map under 48 wide (no editor makes one) also falls back', small >= 96, small);
  const dep = JSON.parse(await X(`JSON.stringify([48,64,96].map(q=>[1,2].map(k=>{let he=0,ic=0;for(let s=1;s<6;s++){const g=spGenWorld(k,q,s);for(const v of g.R){if(v===RT.he3)he++;if(v===RT.ice)ic++}}return [he,ic]})))`));
  ok('worlds 48 tiles and up have Helium-3 and ice', dep.every(w => w.every(c => c[0] > 0 && c[1] > 0)), dep);
  ok('the player is told, in a box, each time a map is refused', said.length === 2 && /wrong size/.test(said[0]), said);
  ok('no page errors', !errs.length, errs[0]);
  console.log(fails ? 'FAILS ' + fails : 'ALL OK'); await b.close();
})();
