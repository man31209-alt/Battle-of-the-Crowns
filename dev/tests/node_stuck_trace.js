// usage: node stuck.js CH mode [mode...]  -- runs a mode and dumps detail on any unit flagged stuck
const { chromium } = require('playwright');
const fs = require('fs');
const H = fs.readFileSync('/home/user/battle-of-the-crowns/dev/tests/t700_browser.js', 'utf8');
const DUMP = id => `(()=>{const u=ents.get(${id});if(!u)return 'gone';const t=u.task||{};const e=t.id?ents.get(t.id):null;const o=Object.assign({},u,{path:u.path?u.path.length:null});
 return JSON.stringify({u:o,rate:uRate(u),rng:uRng(u),tgt:e?{k:e.k,type:e.type,o:e.o,x:+e.x.toFixed(2),y:+e.y.toFixed(2),w:e.w,h:e.h,gar:e.gar&&e.gar.length,air:e.air,nav:e.nav,noR:e.noR,built:e.built}:null,d:e?+edist(u,e).toFixed(2):null,lc:[landAt(u.x,u.y),e?landAt(e.x,e.y):null],peace:peace(),t:Math.round(S.t)})})()`;
(async () => {
  const [CH, ...modes] = process.argv.slice(2);
  const b = await chromium.launch({ args: ['--disable-background-timer-throttling', '--disable-renderer-backgrounding'] });
  await Promise.all(modes.map(async (m, ix) => {
    const p = await b.newPage({ viewport: { width: 844, height: 390 } });
    await p.goto('http://localhost:8765/');
    await p.waitForTimeout(1500);
    await p.evaluate(H);
    await p.evaluate(([m,cfg]) => { if(cfg)__SC[m]='newGame('+cfg+',false);beginPlay()'; __boc.X(__SC[m]); }, [m, process.env['CFG_'+m]||null]);
    await p.waitForTimeout(3000);
    const seen = new Set();
    for (let k = 0; k < +CH; k++) {
      const probs = await p.evaluate((m) => {
        const X = __boc.X;
        X(`for(const id of ['dipScr','mercScr','storyScr','tourScr','inScr']){const e=document.getElementById(id);if(e&&!e.hidden){const y=e.querySelector('#dipYes,.big');if(y)y.click();e.hidden=true}}paused=false`);
        if (m !== 'spectate') X(`if(P[0]&&!P[0].ai){aiInit(P[0],2);P[0]._auto=1}`);
        __boc.fast(500);
        return [...__INV(), ...__INV2()];
      }, m);
      for (const x of probs) {
        const mm = /id(\d+)/.exec(x);
        if (!seen.has(x)) { seen.add(x); console.log(m + '#' + ix, 'k' + k, x); }
        if (mm && /task atk/.test(x)) {
          const tr = [];
          for (let j = 0; j < 4; j++) { tr.push(await p.evaluate(c => __boc.X(c), DUMP(mm[1]))); await p.evaluate(() => __boc.fast(20)); }
          console.log('   ', tr.join('\n    '));
        }
      }
    }
    console.log(m + '#' + ix, 'done', seen.size);
    await p.close();
  }));
  await b.close();
})();
