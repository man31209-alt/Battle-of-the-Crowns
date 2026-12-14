const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); const errs = []; p.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  await p.goto('http://localhost:8765/?seed=5'); await p.waitForTimeout(2000); let pass = 0, fail = 0; const ck = (n, ok, x) => { ok ? pass++ : fail++; console.log((ok ? 'PASS ' : 'FAIL ') + n + (ok ? '' : '  ' + JSON.stringify(x))) };
  const X = c => p.evaluate(c => __boc.X(c), c);
  await X(`newGame({civ:'english',map:'mainland',size:'s',rivals:2,diff:0,peace:0,vmode:'conquest',res:'high',pop:200,startAge:7,seasons:0},false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay();paused=false;1`);
  // favourites: opening a build option does not count; placing does
  await X(`localStorage.removeItem('boc-fav');1`);
  const r1 = JSON.parse(await X(`(()=>{const v=units.find(u=>u.o===0&&ud(u).tag==='vil');sel=[v.id];const tc=blds.find(b=>b.o===0&&b.type==='tc');let f0=JSON.stringify(fav35Get());placing={type:'house',tx:null,ty:null};let spot=null;for(let r=3;r<14&&!spot;r++)for(let a=0;a<40&&!spot;a++){const x=tc.x+Math.round(Math.cos(a)*r),y=tc.y+Math.round(Math.sin(a)*r);if(canPlace('house',x,y,0,false))spot=[x,y]}placing.tx=spot[0];placing.ty=spot[1];const n0=blds.length;confirmPlace();return JSON.stringify({f0,f1:fav35Get(),placed:blds.length-n0})})()`));
  ck('favourites count a building when it is placed', r1.f0 === '{}' && r1.placed === 1 && r1.f1.house === 1, r1);
  // envoy from the old game is gone after a load
  await X(`save('boc-slot1');1`).catch(() => {}); const key = await X(`(typeof SLOTS!=='undefined'?SLOTS[0][0]:'')`); await X(`save('${key}');1`);
  await X(`dipAsk(P[1],'test',()=>{window.__y=1},()=>{window.__n=1},'Yes','No');1`); ck('envoy banner is showing', await X(`!$('#dipScr').hidden&&!!dipQ`));
  await p.keyboard.press('Escape'); await X(`$('#pause').hidden=false;paused=true;1`); await p.click('#loadSlotBtn'); await p.waitForTimeout(300); await p.click(`#slotList [data-ld="${key}"]`); await p.waitForTimeout(1500);
  ck('loading a game sends the old envoy away without answering', await X(`$('#dipScr').hidden&&!dipQ&&!window.__y&&!window.__n`), await X(`JSON.stringify([$('#dipScr').hidden,!!dipQ])`));
  // rebellion already over: paying costs nothing
  const r2 = JSON.parse(await X(`(()=>{const p0=P[0];p0.res.gold=5000;const tc=blds.find(b=>b.o===0&&b.type==='tc');p0.reb=null;let cb=null;const d0=dipAsk;dipAsk=function(a,m,y,n){cb=y};try{p0.unrest=100;if(typeof startRebellion==='function')startRebellion(0)}catch(e){}dipAsk=d0;const had=!!p0.reb&&!!cb;if(had){p0.reb=null;cb()}return JSON.stringify({had,gold:p0.res.gold})})()`));
  if (r2.had) ck('paying off a rebellion that is already over costs nothing', r2.gold === 5000, r2); else console.log('note  rebellion could not be staged here', JSON.stringify(r2));
  // pipe: cutting the only pipe still warns
  const r3 = JSON.parse(await X(`(()=>{const rf=blds.find(b=>b.type==='refinery'&&b.o===0);if(!rf)return JSON.stringify({no:1});blds.filter(b=>B[b.type].pipe).forEach(b=>kill(b,0,true));rf.x35p=1;const t0=toast;let msg='';toast=function(m){msg+=m};pipe35Tick();toast=t0;return JSON.stringify({msg,x:rf.x35p})})()`));
  if (r3.no) console.log('note  no refinery in this game'); else ck('cutting the last pipe gives the warning', /cut/.test(r3.msg) && !r3.x35p, r3);
  // easy wave cap
  const r4 = JSON.parse(await X(`(()=>{const q=P[1];q.ai.wave=99;return JSON.stringify({cap:aiEasyCap(q)})})()`)); await p.evaluate(() => { __boc.X('paused=false'); __boc.fast(60) });
  ck('an Easy computer brings an old high wave size down to its cap', await X(`P[1].ai.wave`) <= r4.cap, [await X(`P[1].ai.wave`), r4]);
  await p.evaluate(() => __boc.fast(1200)); ck('game runs on with no page errors', errs.length === 0, errs);
  console.log('RESULT pass', pass, 'fail', fail); await b.close();
})();
