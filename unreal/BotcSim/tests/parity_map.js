/* node parity_map.js MAPDUMP [cases]  — the browser game (served on :8765) and the C++
   core make the same maps from the same seeds; prints any tile that differs. */
const { chromium } = require('playwright');
const { execFileSync } = require('child_process');
const bin = process.argv[2];
const TYPES = ['mainland','rivers','lakes','coast','highlands','desert','nordic','mediterranean','blackforest','steppe','jungle','frozen','volcano','goldrush','fortress','mountainpass','canyon','marsh','alpine','islands','fourcorners'];
const cases = [];
let k = 0;
for (const t of TYPES) for (const sz of ['s', 'm', 'l']) { const np = [2, 3, 4][k % 3]; cases.push([1000 + k * 7919, t, sz, np, '-', '-', '-']); k++; }
for (const t of ['mainland', 'rivers', 'islands', 'jungle']) cases.push([424242 + k++, t, 'm', 4, 'wet', 'thick', 'rich'], [99 + k++, t, 's0', 2, 'dry', 'open', 'sparse']);
/* the sixteen add-on maps of p5b_maps2.js (MAP2): all three sizes, 2–4 players, and some with the switches */
const ADDON = ['delta','greatwall','crater','peninsula','plateau','ringroad','archipelago','lagoon','twinrivers','oasis','ruins','valley','nomans','wetland','continents','maze'];
let q = 0;
for (const t of ADDON) for (const sz of ['s', 'm', 'l']) { const np = [2, 3, 4][q % 3]; cases.push([5003 + q * 6151, t, sz, np, '-', '-', '-']); q++; }
for (const t of ADDON) { const sw = [['wet', 'thick', 'rich'], ['dry', 'open', 'sparse'], ['wet', '-', 'sparse'], ['-', 'thick', 'rich']][q % 4]; cases.push([777 + q * 313, t, q % 2 ? 'm' : 's', 2 + (q % 3), ...sw]); q++; }
(async () => {
  const b = await chromium.launch(); const pg = await b.newPage(); const errs = [];
  pg.on('pageerror', e => errs.push(String(e)));
  await pg.goto('http://localhost:8765/index.html?seed=1'); await pg.waitForFunction(() => window.__boc, null, { timeout: 60000 });
  let bad = 0;
  for (const c of cases) {
    const [seed, type, size, np, mw, mf, mr] = c;
    const js = await pg.evaluate(([seed, type, size, np, mw, mf, mr]) => __boc.X(`(()=>{
      const o={};if('${mw}'!=='-')o.mwater='${mw}';if('${mf}'!=='-')o.mforest='${mf}';if('${mr}'!=='-')o.mres='${mr}';S.opts=o;S.allies=0;
      animals=[];ents=new Map();if(typeof overM!=='undefined')overM=null;
      const st=genMap(${seed},'${type}','${size}',${np});
      const L=a=>Array.from(a,v=>v.toString(36)).join('');
      return JSON.stringify({W,starts:st,animals:animals.map(a=>[a.type,a.x,a.y]),ter:L(ter),resT:L(resT),elevL:L(elevL),cliffM:L(cliffM),treeK:L(treeK)})})()`), c);
    const J = JSON.parse(js);
    const Cc = JSON.parse(execFileSync(bin, c.map(String), { maxBuffer: 1 << 26 }).toString());
    const diffs = [];
    if (J.W !== Cc.W) diffs.push('size');
    if (JSON.stringify(J.starts) !== JSON.stringify(Cc.starts)) diffs.push('starts ' + JSON.stringify(J.starts) + ' vs ' + JSON.stringify(Cc.starts));
    for (const f of ['ter', 'resT', 'elevL', 'cliffM', 'treeK']) {
      if (J[f] === Cc[f]) continue;
      let n = 0, first = -1; for (let i = 0; i < J[f].length; i++) if (J[f][i] !== Cc[f][i]) { n++; if (first < 0) first = i; }
      diffs.push(`${f}: ${n} tiles differ, first at x=${first % J.W} y=${(first / J.W) | 0}`);
    }
    const an = a => a.map(q => q[0] + ':' + (+q[1]) + ',' + (+q[2])).join(' ');
    if (an(J.animals) !== an(Cc.animals)) diffs.push(`animals: ${J.animals.length} vs ${Cc.animals.length}`);
    if (diffs.length) bad++;
    console.log((diffs.length ? 'DIFF ' : 'same ') + c.join(' ') + (diffs.length ? '  ' + diffs.join(' | ') : ''));
  }
  console.log(`${cases.length - bad}/${cases.length} maps identical; page errors ${errs.length}`, errs.slice(0, 2));
  await b.close();
})();
