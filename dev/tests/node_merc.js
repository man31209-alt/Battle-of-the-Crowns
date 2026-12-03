const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage(); const errs=[];
  p.on('pageerror', e => errs.push(String(e).slice(0,200)));
  await p.goto('http://localhost:8765/'); await p.waitForTimeout(1200);
  const X = c => p.evaluate(c => __boc.X(c), c);
  for (const age of [0,5,6,9]) {
    await X(`newGame({civ:'english',map:'mainland',size:'m',rivals:1,diff:1,vmode:'conquest',res:'high',pop:200,startAge:${age}},false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay()`);
    console.log(age, await X(`(()=>{const s=S.sites.find(s=>s.kind==='merc');if(!s)return 'no camp';P[0].res.gold=9999;P[0].popCap=200;s.offers=MERC_POOL.map(([t,n,g])=>({t,n,g,stock:2}));const n0=units.length;const r=s.offers.map((f,k)=>hireMerc(0,s,k));showMerc(s);const txt=[...document.querySelectorAll('#mercList b')].map(e=>e.textContent).join(', ');document.getElementById('mercScr').hidden=true;paused=false;return JSON.stringify(r)+' '+units.slice(n0).map(u=>u.type).filter((t,i,a)=>a.indexOf(t)===i).join(',')+' | '+txt})()`));
  }
  console.log('errs',errs.length,errs[0]||''); await b.close();
})();
