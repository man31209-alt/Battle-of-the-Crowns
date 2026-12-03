// usage: node eras.js OUTPREFIX  -- screenshots of every main building in the three later-era looks
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1100, height: 620 }, deviceScaleFactor: 2 });
  const errs = [];
  p.on('pageerror', e => errs.push((e.stack || String(e)).slice(0, 300)));
  await p.goto('http://localhost:8765/');
  await p.waitForTimeout(1500);
  const X = c => p.evaluate(c => __boc.X(c), c);
  await X(`newGame({civ:'english',map:'steppe',size:'m',rivals:1,diff:0,peace:0,vmode:'conquest',res:'high',pop:200,seasons:0},false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay()`);
  await p.waitForTimeout(1200);
  console.log(await X(`(()=>{let best=null,bs2=-1;for(let y=10;y<H-30;y+=2)for(let x=10;x<W-34;x+=2){let n=0;for(let dy=0;dy<20;dy++)for(let dx=0;dx<26;dx++){const i=(y+dy)*W+x+dx;if(ter[i]===0&&!block[i])n++}if(n>bs2){bs2=n;best=[x,y]}}
    const [x0,y0]=best;window.__o=best;const rows=[['tc','castle','temple','market','barracks'],['range','stable','smith','workshop','house','house'],['farmstead','storehouse','corral','well','tower','tower','house']];let y=y0;
    for(const r of rows){let x=x0,mh=0;for(const t of r){mkBld(t,0,x,y,true);x+=B[t].w+2;mh=Math.max(mh,B[t].h)}y+=mh+2}
    S.peace=1e9;document.getElementById('toasts')&&(document.getElementById('toasts').style.display='none');cam.z=.9;centerOn(x0+11,y0+11);vis.fill(1);explored.fill(1);return 'patch '+best+' open '+bs2})()`));
  for (const [ph, nm] of [[3, 'e0'], [4, 'e1'], [6, 'e2'], [8, 'e3']]) {
    await X(`P[0].phase=${ph};recomputeMods(P[0]);cam.z=.9;centerOn(window.__o[0]+11,window.__o[1]+11)`);
    await p.evaluate(n => __boc.fast(n), 3); await p.waitForTimeout(1500); await p.evaluate(n => __boc.fast(n), 2); await p.waitForTimeout(600);
    await p.screenshot({ path: process.argv[2] + '_' + nm + '.png' });
  }
  console.log('errors', errs.length, errs.slice(0, 3));
  await b.close();
})();
