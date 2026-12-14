const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); const errs = []; p.on('pageerror', e => errs.push(String(e.stack || e).slice(0, 300)));
  await p.goto('http://localhost:8765/'); await p.waitForTimeout(1500);
  const X = c => p.evaluate(c => __boc.X(c), c); const run = async n => { await p.evaluate(n => { __boc.X('paused=false'); __boc.fast(n) }, n) };
  let fails = 0; const ok = (n, c, x) => { if (!c) fails++; console.log((c ? 'ok   ' : 'FAIL ') + n + (c ? '' : '  ' + JSON.stringify(x))) };
  const hide = () => X("document.querySelectorAll('.screen').forEach(e=>e.hidden=true);if(typeof beginPlay==='function')beginPlay();paused=false;1");
  // skirmish
  await X("newGame(Object.assign({},SETUP,{size:'s',rivals:1,diff:0}),false);1"); await hide(); await run(40);
  // 1 self delete
  const k = JSON.parse(await X(`(()=>{const u=units.find(u=>u.o===0);const k0=P[0].st.kills;sel=[u.id];act('del2');return JSON.stringify([k0,P[0].st.kills,u.dead])})()`));
  ok('deleting your own unit is not a kill', k[0] === k[1] && k[2] === true, k);
  // alert button
  await X("noteAttack({x:5,y:5});S.t+=0;updAlert();1"); const a1 = await p.evaluate(() => document.querySelector('#alertBtn').hidden);
  await X("newGame(Object.assign({},SETUP,{size:'s',rivals:1,diff:0}),false);updAlert();1"); await hide(); const a2 = await p.evaluate(() => document.querySelector('#alertBtn').hidden);
  ok('Under attack button shows, then is gone in a new game', a1 === false && a2 === true, [a1, a2]);
  // hero popup
  await X("dipAsk({i:0,civN:'A wandering hero',who:'A wandering hero'},'hello',()=>{window.__y=1},()=>{},'Hire','No');1"); const t = await p.evaluate(() => document.querySelector('#dipTxt').textContent);
  ok('hero heading has no "of the A"', !/of the A/.test(t) && /A wandering hero/.test(t), t);
  await p.evaluate(() => document.querySelector('#dipYes').click()); const y0 = await p.evaluate(() => window.__y || 0); await p.waitForTimeout(600); await p.evaluate(() => document.querySelector('#dipYes').click()); const y1 = await p.evaluate(() => window.__y || 0);
  ok('a click in the first half second does not answer the envoy; a later one does', y0 === 0 && y1 === 1, [y0, y1]);
  const pp = await X("(()=>{dipAsk(P[1],'x',()=>{},()=>{},'a','b');const t=document.querySelector('#dipTxt').textContent;document.querySelector('#dipScr').hidden=true;paused=false;return t})()"); ok('a real leader still shows "of the"', /of the /.test(pp), pp);
  // embargo label
  const e = JSON.parse(await X(`(()=>{chatWho=1;document.querySelector('#chatScr').hidden=false;chatDraw();const g=()=>document.querySelector('[data-cm="embargo"]').textContent;const a=g();embargoSet(1,true);chatDraw();const b=g();embargoSet(1,false);chatDraw();const c=g();document.querySelector('#chatScr').hidden=true;return JSON.stringify([a,b,c])})()`));
  ok('embargo button says whether it is on', /Declare/.test(e[0]) && /ON/.test(e[1]) && /Declare/.test(e[2]), e);
  // food advice
  const f = await X(`(()=>{S.t=200;S.advT={};S.advAny=-999;P[0].res.food=0;P[0].res.wood=500;for(const u of units)if(u.o===0&&!u.task)u.task={k:'move',x:u.x,y:u.y};P[0].popCap=50;let m='';const t0=toast;toast=(a)=>{m+=a};try{adviseTick2()}finally{toast=t0}return m})()`);
  ok('the steward warns when food runs out', /food has run out/.test(f), f);
  // mayor
  const my = await X(`(()=>{const tc=blds.find(b=>b.o===0&&b.type==='tc');tc.x33m=1;for(const u of units)if(u.o===0&&ud(u).tag==='vil'){u.task=null;u.path=null}let m='';const t0=toast;toast=(a)=>{m+=a};try{mayor33Tick()}finally{toast=t0}return m})()`);
  ok('the mayor says what he did', /mayor/.test(my), my);
  // age-up message
  const ag = await X(`(()=>{P[0].phase=1;const tc=blds.find(b=>b.o===0&&b.type==='tc');sel=[tc.id];let m='';const t0=toast;toast=(a)=>{m+=a};try{act('tech:city')}finally{toast=t0}return m})()`);
  ok('age-up message says what counts', /do not count/.test(ag), ag);
  // the Breach
  await X("MISS.find(m=>m.id==='b1').start()"); await p.waitForTimeout(400); await p.evaluate(() => { const g = document.querySelector('#storyGo'); g && g.onclick && g.onclick() }); await p.waitForTimeout(900); await hide(); await run(60);
  const br = JSON.parse(await X(`(()=>{const b=ents.get(S.mission.obj);S.t=200;S.advT={};S.advAny=-999;P[0].pop=P[0].popCap;let m='';const t0=toast;toast=(a)=>{m+=a};try{adviseTick2()}finally{toast=t0}return JSON.stringify([explored[b.y*W+b.x],pings.some(q=>Math.abs(q.x-bcx(b))<1),S.mission.pg!=null,m])})()`));
  ok('The Breach: the keep is revealed and pinged, and nobody asks for houses', br[0] === 1 && br[1] && br[2] && !/houses/.test(br[3]), br);
  await p.screenshot({ path: 'breach.png' });
  // end card of a fixed battle
  await X("for(const u of units.slice())if(u.o===1)kill(u,null,true);const b=ents.get(S.mission.obj);if(b)kill(b,null,true);1"); await run(80); await p.waitForTimeout(1200);
  const ec = await p.evaluate(() => { const c = document.querySelector('#end .card'), r = c.getBoundingClientRect(); const bt = [...c.querySelectorAll('button')].filter(e => !e.hidden && e.offsetParent).map(e => { const q = e.getBoundingClientRect(); return [e.textContent.slice(0, 14), Math.round(q.bottom), Math.round(q.right)] }); return { hidden: document.querySelector('#end').hidden, top: r.top, bottom: r.bottom, sh: c.scrollHeight, ch: c.clientHeight, ih: innerHeight, iw: innerWidth, bt, time: (document.querySelector('#endStats').textContent.match(/Game time[^A-Z]*/) || [''])[0] } });
  console.log('END', JSON.stringify(ec)); await p.screenshot({ path: 'endcard.png' });
  ok('end card shows seconds', /min \d+ s/.test(ec.time), ec.time);
  console.log('RESULT fails', fails, 'errs', errs); await b.close();
})();
