// usage: node show.js out.png PHASE "unit,unit,..." "bld,bld" [enemyUnits]  -- a posed showcase screenshot on open ground
const { chromium } = require('playwright');
(async () => {
  const [out, ph, us, bs, es] = process.argv.slice(2);
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 844, height: 390 }, deviceScaleFactor: 2 });
  const errs = [];
  p.on('pageerror', e => errs.push((e.stack || String(e)).slice(0, 300)));
  await p.goto('http://localhost:8765/');
  await p.waitForTimeout(1500);
  const X = c => p.evaluate(c => __boc.X(c), c);
  await X(`newGame({civ:'english',map:'steppe',size:'m',rivals:1,diff:0,peace:0,vmode:'conquest',res:'high',pop:200,seasons:0},false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay()`);
  await p.waitForTimeout(1200);
  console.log(await X(`(()=>{const p=P[0];p.phase=${+ph};recomputeMods(p);P[1].phase=${+ph};recomputeMods(P[1]);
    // find the most open 16x12 patch of plain grass
    let best=null,bs2=-1;for(let y=10;y<H-22;y+=2)for(let x=10;x<W-26;x+=2){let n=0;for(let dy=0;dy<12;dy++)for(let dx=0;dx<16;dx++){const i=(y+dy)*W+x+dx;if(ter[i]===0&&!block[i])n++}if(n>bs2){bs2=n;best=[x,y]}}
    const [x0,y0]=best;const us=${JSON.stringify((us || '').split(',').filter(Boolean))},bl=${JSON.stringify((bs || '').split(',').filter(Boolean))},es=${JSON.stringify((es || '').split(',').filter(Boolean))};
    let bx=x0+1;for(const t of bl){mkBld(t,0,bx,y0,true);bx+=B[t].w+1}
    us.forEach((t,i)=>{const u=mkUnit(t,0,x0+2+i*1.6,y0+5+(i%2)*1.2);u.face=1});
    es.forEach((t,i)=>{const e=mkUnit(t,1,x0+3+i*1.6,y0+8.5);e.face=1});S.peace=1e9;
    document.getElementById('toasts')&&(document.getElementById('toasts').style.display='none');cam.z=1.5;centerOn(x0+6,y0+3);vis.fill(1);explored.fill(1);return 'patch '+best+' open '+bs2})()`));
  await p.evaluate(n => __boc.fast(n), 3);
  await p.waitForTimeout(700);
  await p.screenshot({ path: out });
  console.log('errors', errs.length, errs.slice(0, 3));
  await b.close();
})();
