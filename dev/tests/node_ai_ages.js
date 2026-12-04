const { chromium } = require('playwright');
const fs = require('fs');
const H = fs.readFileSync('/home/user/battle-of-the-crowns/dev/tests/t700_browser.js', 'utf8');
(async () => {
  const [CH, map, diff] = process.argv.slice(2);
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 844, height: 390 } });
  await p.goto('http://localhost:8765/'); await p.waitForTimeout(1500); await p.evaluate(H);
  await p.evaluate(([map, diff, o]) => __boc.X(`newGame({civ:'french',map:'${map}',size:'m',rivals:2,diff:${diff},peace:30,vmode:'conquest',res:'high',pop:200,seasons:1${o}},false);beginPlay()`), [map, diff||2, process.env.OPTS||'']);
  for (let k = 0; k < +CH; k++) {
    const r = await p.evaluate(() => { __boc.X(`paused=false;if(P[0]&&!P[0].ai){aiInit(P[0],2);P[0]._auto=1}for(const id of ['dipScr','mercScr','storyScr','tourScr','inScr']){const e=document.getElementById(id);if(e&&!e.hidden){const y=e.querySelector('#dipYes,.big');if(y)y.click();e.hidden=true}}`); __boc.fast(1000);
      return __boc.X(`JSON.stringify({t:Math.round(S.t/60),P:P.map(p=>{const np=PHASE_UP[p.phase];const g={};for(const u of units)if(u.o===p.i&&u.task&&(u.task.k==='gather'||u.task.k==='field'||u.task.k==='hunt')){const r=u.task.k==='gather'?u.task.rt:'food';g[r]=(g[r]||0)+1}return {ph:p.phase,pop:p.pop,res:R4.map(r=>Math.round(p.res[r])).join('/'),g:JSON.stringify(g),cost:np?JSON.stringify(TECH[np].cost):'',need:np?phaseCount(p,TECH[np].ph)+'/'+TECH[np].need:'',sav:p.ai&&p.ai.saving?1:0,mk:blds.filter(b=>b.o===p.i&&b.type==='market').length,tr:units.filter(u=>u.o===p.i&&u.type==='trader').length,vil:units.filter(u=>u.o===p.i&&ud(u).tag==='vil').length,army:units.filter(u=>u.o===p.i&&isMil(u)).length,q:blds.filter(b=>b.o===p.i&&b.queue.length).map(b=>b.type+':'+(b.queue[0].t||b.queue[0].u)).join(',')}})})`); });
    if (k % 4 === 3) { const d = JSON.parse(r); console.log(d.t + 'min'); for (const q of d.P) console.log('  ph' + q.ph, 'pop' + q.pop, 'res', q.res, 'gath', q.g, 'next', q.cost, 'need', q.need, 'sav' + q.sav, 'mk' + q.mk, 'tr' + q.tr, 'vil' + q.vil, 'army' + q.army, 'q', q.q); }
  }
  await b.close();
})();
