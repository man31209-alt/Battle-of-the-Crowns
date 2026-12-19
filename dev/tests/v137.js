/* v137: fixes from the round-6 play-test. node v137.js  (server on 8765) */
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); const errs = []; p.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  await p.goto('http://localhost:8765/?seed=7'); await p.waitForTimeout(2000); let pass = 0, fail = 0; const ck = (n, ok, x) => { ok ? pass++ : fail++; console.log((ok ? 'PASS ' : 'FAIL ') + n + (ok ? '' : '  ' + JSON.stringify(x))) };
  const X = c => p.evaluate(c => __boc.X(c), c);
  const run = async n => { await p.evaluate(n => __boc.fast(n), n); await p.waitForTimeout(150) };
  const game = o => X(`newGame(Object.assign({civ:'english',map:'mainland',size:'s',rivals:1,allies:0,diff:1,peace:99,vmode:'conquest',res:'std',pop:200,seasons:0},${JSON.stringify(o || {})}),false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay();paused=false;1`);
  const open = `document.querySelectorAll('.screen').forEach(e=>e.hidden=true);if(typeof beginPlay==='function'&&!running)beginPlay();paused=false;1`;
  let r;
  // 1 Last Stand: a star is saved when wave 10 comes, without the town having to fall
  await X(`STARS.stand=null;try{localStorage.removeItem('boc-stars')}catch(e){};MISS.find(m=>m.id==='stand').start();1`); await p.waitForTimeout(800); await X(open);
  r = await X(`[S.mission&&S.mission.id,S.mission&&S.mission.wave]`); ck('Last Stand starts', r[0] === 'stand', r);
  await X(`S.mission.wave=9;S.mission.next=S.t+1;1`); await run(120);
  r = await X(`[S.mission.wave,STARS.stand&&STARS.stand.s,running,(JSON.parse(localStorage.getItem('boc-stars')||'{}').stand||{}).s]`);
  ck('Last Stand: one star saved at wave 10 while still playing', r[0] >= 10 && r[1] === 1 && r[2] === true && r[3] === 1, r);
  await X(`S.mission.wave=19;S.mission.next=S.t+1;1`); await run(120);
  r = await X(`[S.mission.wave,STARS.stand&&STARS.stand.s]`); ck('Last Stand: two stars at wave 20', r[0] >= 20 && r[1] === 2, r);
  await X(`STARS.stand={s:3};standStar({wave:12});1`); r = await X(`STARS.stand.s`); ck('Last Stand: a better record is never lowered', r === 3, r);
  // 2 Black Gold: deep water for a rig is on the chart at the start
  for (const seed of [7, 11, 23]) {
    await p.goto('http://localhost:8765/?seed=' + seed); await p.waitForTimeout(1500);
    await X(`startChapter(CAMP3[2])`); await p.evaluate(() => document.querySelector('#storyGo').click()); await p.waitForTimeout(1500); await X(open);
    r = await X(`(()=>{let n=0;for(let y=0;y<H;y++)for(let x=0;x<W;x++){if(!explored[y*W+x])continue;if(typeof canPlace==='function'&&canPlace('oilrig',x,y,0))n++}return [S.mission&&S.mission.id,n]})()`).catch(e => ['ERR', String(e).slice(0, 160)]);
    ck(`Black Gold seed ${seed}: explored water where a rig can go`, r[1] > 0, r)
  }
  // 3 Blackout button only when the game has day and night
  await p.goto('http://localhost:8765/?seed=7'); await p.waitForTimeout(1500);
  const panel = `(()=>{const tc=blds.find(b=>b.o===0&&b.type==='tc');return [v121Panel(tc)[0].includes('v120:blackout'),P[0].phase,seasonsOn()]})()`;
  await game({ seasons: 0, startAge: 8 }); await run(8); r = await X(panel); ck('Blackout button hidden with no day and night', r[0] === false && r[1] >= 7, r);
  await game({ seasons: 1, startAge: 8 }); await run(8); r = await X(panel); ck('Blackout button shown with day and night', r[0] === true, r);
  // 4 Under attack button does not carry into a new game
  await X(`lastAtk={x:10,y:10,t:S.t};document.querySelector('#alertBtn').hidden=false;1`);
  await X(`newGame({civ:'english',map:'mainland',size:'s',rivals:1,diff:1,peace:99,vmode:'conquest',res:'std',pop:200,startAge:0,seasons:0},false);1`);
  r = await X(`document.querySelector('#alertBtn').hidden`); ck('Under attack button hidden the moment a new game starts', r === true, r);
  // 5 lesson wording
  r = await X(`JSON.stringify(TRAIN).includes('battle tank')`); ck('lessons no longer say "battle tank"', r === false, r);
  console.log('pass', pass, 'fail', fail, 'errs', errs.slice(0, 3)); await b.close();
})();
