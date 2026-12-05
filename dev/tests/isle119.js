// usage: node isle119.js ID TICKS  -- start a mission on autopilot, run, and dump island / ferry facts for player 0
const { chromium } = require('playwright');
const [id, ticks, extra] = process.argv.slice(2);
(async () => {
  const b = await chromium.launch({ args: ['--disable-background-timer-throttling', '--disable-renderer-backgrounding'] });
  const p = await b.newPage({ viewport: { width: 844, height: 390 } }); const errs = []; p.on('pageerror', e => errs.push(String(e.stack || e).slice(0, 200)));
  await p.goto('http://localhost:8765/'); await p.waitForTimeout(1500);
  const X = c => p.evaluate(c => __boc.X(c), c);
  await X("MISS.find(m=>m.id==='" + id + "').start()"); await p.waitForTimeout(300); await p.evaluate(() => { const g = document.querySelector('#storyGo'); g && g.onclick && g.onclick() }); await p.waitForTimeout(800);
  await X("document.querySelectorAll('.screen').forEach(e=>e.hidden=true);if(typeof beginPlay==='function')beginPlay();paused=false");
  const dump = () => X("(()=>{const tc=blds.find(b=>b.o===0&&(b.type==='tc'||b.type==='castle'));const hi=bIsle(tc);const ai=P[0].ai||{};const foes=blds.filter(b=>isEnemy(0,b.o)&&(b.type==='tc'||b.type==='castle'));return 't'+Math.round(S.t)+' P '+P.map(q=>q.i+':'+(q.ai?'ai':'hu')+(q.alive===false?'x':'')+' team '+q.team).join(' | ')+' home isle '+hi+' foes '+foes.map(f=>f.type+' o'+f.o+' @'+f.x+','+f.y+' isle '+bIsle(f)).join('; ')+' over '+ai.overseas+' tgt '+JSON.stringify(ai.ferTgt)+' docks '+blds.filter(b=>b.o===0&&b.type==='dock').map(d=>d.built.toFixed(1)+'q'+d.queue.length).join()+' res '+JSON.stringify(P[0].res).slice(0,90)+' pop '+P[0].pop+'/'+P[0].popCap+' ships '+units.filter(u=>u.o===0&&u.nav).map(u=>u.type).join()+' bridges '+blds.filter(b=>/bridge/.test(b.type)).length})()");
  const n = Math.ceil(+ticks / 400);
  for (let k = 0; k < n; k++) {
    await p.evaluate(() => { __boc.X('if(typeof dipQ!=="undefined"&&dipQ&&!document.querySelector("#dipScr").hidden){const q=dipQ;dipQ=null;document.querySelector("#dipScr").hidden=true;q.no&&q.no()};paused=false;if(P[0]&&!P[0].ai){aiInit(P[0],2);P[0]._auto=1}'); __boc.fast(400) });
    if (k % 5 === 4 || k === n - 1) console.log(await dump());
    if (extra && (k % 5 === 4 || k === n - 1)) console.log('   ', await X(extra));
  }
  console.log('errs', errs.length, errs[0] || '');
  await b.close();
})();
