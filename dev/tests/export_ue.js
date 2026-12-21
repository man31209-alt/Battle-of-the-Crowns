const { chromium } = require('playwright'); const fs = require('fs');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage(); const errs = []; p.on('pageerror', e => errs.push(String(e)));
  await p.goto('http://localhost:8765/?seed=1'); await p.waitForTimeout(3000);
  const names = ['PHASE','PCOL','PNAME','CIVS','CKEYS','U','B','RAD','ERA_NAME','ERA_TRAIN','ERA_CONV','TECH_OUT','ERA_ARR','ERA_BLD','BUILD_TABS','TECH','RATE','RT','RAMT','SIZES'];
  const out = {};
  for (const n of names) {
    out[n] = await p.evaluate(n => __boc.X(`(()=>{try{return JSON.parse(JSON.stringify(${n},(k,v)=>typeof v==='function'?'[fn]':v))}catch(e){return {__err:String(e)}}})()`), n).catch(e => ({ __err: String(e).slice(0, 200) }));
  }
  const dir = process.argv[2];
  for (const [k, v] of Object.entries(out)) fs.writeFileSync(`${dir}/${k}.json`, JSON.stringify(v, null, 1));
  console.log(Object.entries(out).map(([k, v]) => k + ':' + (v && v.__err ? 'ERR' : Array.isArray(v) ? v.length : typeof v === 'object' ? Object.keys(v).length : typeof v)).join(' '), 'pageerrs', errs.length);
  await b.close();
})();
