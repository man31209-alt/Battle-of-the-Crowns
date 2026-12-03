// random-setup sweep. usage: node rsweep.js SEED COUNT CH PAR
const { chromium } = require('playwright');
const fs = require('fs');
const H = fs.readFileSync('/home/user/battle-of-the-crowns/dev/tests/t700_browser.js', 'utf8');
let [seed, COUNT, CH, PAR] = process.argv.slice(2).map(Number);
const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
const pick = a => a[Math.floor(rnd() * a.length)];
const civs = ['english', 'french', 'germans', 'castilians', 'byzantines', 'saracens', 'vikings', 'celts', 'japanese', 'chinese', 'mongols', 'scots', 'poles', 'rus', 'ottomans', 'persians', 'koreans', 'malians', 'ethiopians'];
const maps = ['mainland', 'rivers', 'lakes', 'coast', 'highlands', 'desert', 'nordic', 'mediterranean', 'blackforest', 'steppe', 'goldrush', 'fortress', 'mountainpass', 'canyon', 'marsh', 'alpine', 'islands', 'fourcorners'];
const cfgs = [];
for (let i = 0; i < COUNT; i++) {
  const rivals = pick([1, 2, 2, 3]);
  cfgs.push({ civ: pick(civs), map: pick(maps), size: pick(['s', 's', 'm', 'l']), rivals, allies: rivals > 1 && rnd() < 0.3 ? 1 : 0, diff: pick([0, 1, 2, 3]), peace: pick([0, 0, 5]), vmode: pick(['conquest', 'conquest', 'wonder', 'hill', 'regicide', 'castle']), res: pick(['low', 'std', 'high']), pop: pick([100, 200]), seasons: pick([0, 1]) });
}
if (process.env.SA) cfgs.forEach((c, i) => { c.startAge = [2, 4, 5, 6, 7, 8, 9, 9, 3, 1][i % 10]; c.reveal = i % 2; c.nofog = (i >> 1) % 2; });
(async () => {
  const b = await chromium.launch({ args: ['--disable-background-timer-throttling', '--disable-renderer-backgrounding'] });
  const q = cfgs.map((c, i) => [i, c]);
  async function worker() {
    while (q.length) {
      const [i, c] = q.shift();
      const p = await b.newPage({ viewport: { width: 844, height: 390 } });
      const pe = [];
      p.on('pageerror', e => pe.push(String(e).slice(0, 200)));
      await p.goto('http://localhost:8765/');
      await p.waitForTimeout(1500);
      await p.evaluate(H);
      let r;
      try {
        r = await p.evaluate(([c, CH]) => { __SC.rnd = 'newGame(' + JSON.stringify(c) + ',false);beginPlay()'; return __run('rnd', CH); }, [c, CH]);
      } catch (e) { r = { fail: String(e).slice(0, 300) }; }
      r.name = 'r' + i; r.cfg = [c.civ, c.map, c.size, 'r' + c.rivals, 'a' + c.allies, 'd' + c.diff, c.vmode, c.res, 's' + c.seasons].join(' '); r.pe = pe.slice(0, 3);
      console.log(JSON.stringify(r));
      await p.close();
    }
  }
  await Promise.all(Array.from({ length: PAR }, worker));
  await b.close();
})();
