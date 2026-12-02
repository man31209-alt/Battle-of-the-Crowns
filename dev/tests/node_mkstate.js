// usage: node mkstate.js MODE CHUNKS OUTFILE  -- plays to a late game and writes the save string to a file
const { chromium } = require('playwright');
const fs = require('fs');
const H = fs.readFileSync('/home/user/battle-of-the-crowns/dev/tests/t700_browser.js', 'utf8');
(async () => {
  const [mode, chunks, out] = process.argv.slice(2);
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, hasTouch: true, isMobile: true });
  await p.goto('http://localhost:8765/');
  await p.waitForTimeout(1500);
  await p.evaluate(H);
  await p.evaluate(m => { __boc.X(__SC[m]); }, mode);
  await p.waitForTimeout(3000);
  for (let k = 0; k < +chunks; k++) {
    await p.evaluate(() => {
      __boc.X(`for(const id of ['dipScr','mercScr','storyScr','tourScr','inScr']){const e=document.getElementById(id);if(e&&!e.hidden){const y=e.querySelector('#dipYes,.big');if(y)y.click();e.hidden=true}}paused=false;if(P[0]&&!P[0].ai){aiInit(P[0],2);P[0]._auto=1}`);
      __boc.fast(500);
    });
  }
  const s = await p.evaluate(() => { __boc.X(`save('bench')`); return localStorage.getItem('bench'); });
  fs.writeFileSync(out, s);
  console.log('saved', s.length, 'bytes', await p.evaluate(() => __boc.X(`units.length+' units '+blds.length+' blds t'+Math.round(S.t)`)));
  await b.close();
})();
