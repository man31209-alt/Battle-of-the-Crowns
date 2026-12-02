// usage: CFG='{...}' node ferry.js CHUNKS  -- on a water map: do AI armies cross the sea and fight?
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 844, height: 390 } });
  const errs = [];
  p.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  await p.goto('http://localhost:8765/');
  await p.waitForTimeout(1500);
  await p.evaluate(cfg => { __boc.X('newGame(' + cfg + ',false);beginPlay()'); }, process.env.CFG);
  await p.waitForTimeout(1000);
  for (let k = 0; k < +process.argv[2]; k++) {
    const r = await p.evaluate(() => {
      __boc.X(`paused=false;if(P[0]&&!P[0].ai){aiInit(P[0],2);P[0]._auto=1}for(const id of ['dipScr','mercScr','storyScr','tourScr','inScr']){const e=document.getElementById(id);if(e&&!e.hidden){const y=e.querySelector('#dipYes,.big');if(y)y.click();e.hidden=true}}`);
      __boc.fast(500);
      return __boc.X(`JSON.stringify({t:Math.round(S.t),fr:S.frozen?1:0,P:P.map(p=>{const tc=blds.find(b=>b.o===p.i&&(b.type==='tc'||b.type==='castle'));const hi=tc?bIsle(tc):-9;const mil=units.filter(u=>u.o===p.i&&isMil(u)&&!u.nav);
        return {i:p.i,alive:p.alive!==false,mil:mil.length,abroad:mil.filter(u=>!u.gar&&isleAt(u.x,u.y)!==hi).length,aboard:mil.filter(u=>u.gar&&ents.get(u.gar)&&ents.get(u.gar).type==='cog').length,cogs:units.filter(u=>u.o===p.i&&u.type==='cog').length,waves:p.ai?p.ai.waves.size:0,over:p.ai?!!p.ai.overseas:null,blds:blds.filter(b=>b.o===p.i).length,cg:units.filter(u=>u.o===p.i&&u.type==='cog').map(c=>({x:+c.x.toFixed(1),y:+c.y.toFixed(1),n:(c.cargo||[]).length,task:c.task,fer:c.fer,path:c.path?c.path.length:null,mv:c.mv,hp:Math.round(c.hp)})),tgt:p.ai&&p.ai.ferTgt}})})`);
    });
    const d = JSON.parse(r);
    if (k % 3 === 2) { for (const q of d.P) if (q.cg.some(c => c.n > 0)) console.log('   P' + q.i, JSON.stringify(q.cg), 'tgt', JSON.stringify(q.tgt)); }
    if (k % 3 === 2) console.log('t' + d.t + (d.fr ? ' frozen' : ''), d.P.map(q => `P${q.i}${q.alive ? '' : '(dead)'} mil ${q.mil} wave ${q.waves} abroad ${q.abroad} aboard ${q.aboard} cogs ${q.cogs} blds ${q.blds}`).join(' | '));
  }
  console.log('errors', errs);
  await b.close();
})();
