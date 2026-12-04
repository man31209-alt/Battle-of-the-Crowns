const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--disable-background-timer-throttling', '--disable-renderer-backgrounding'] });
  const p0 = await b.newPage();await p0.goto('http://localhost:8765/');await p0.waitForTimeout(1200);
  let ids=await p0.evaluate(()=>__boc.X(`MISS.filter(m=>m.grp!=='hb'&&m.grp!=='stand').map(m=>m.id+'|'+(m.grp||'')+'|'+m.n)`));await p0.close();
  if(process.argv[2])ids=ids.filter(s=>process.argv.slice(2).includes(s.split('|')[0]));console.log(ids.length,'missions');
  const q=ids.slice();
  async function worker(){while(q.length){const [id,grp,n]=q.shift().split('|');
    const p = await b.newPage({viewport:{width:844,height:390}});const errs=[];p.on('pageerror', e => errs.push(String(e.stack||e).slice(0,200)));await p.goto('http://localhost:8765/'); await p.waitForTimeout(1200);
    const X = c => p.evaluate(c => __boc.X(c), c);let r='';
    try{await X(`MISS.find(m=>m.id==='${id}').start()`);await p.waitForTimeout(2000);
     for(let k=0;k<96;k++){await p.evaluate(()=>{__boc.X('if(typeof dipQ!=="undefined"&&dipQ&&!document.querySelector("#dipScr").hidden){const q=dipQ;dipQ=null;document.querySelector("#dipScr").hidden=true;q.no&&q.no()};paused=false;if(P[0]&&!P[0].ai){aiInit(P[0],2);P[0]._auto=1}');__boc.fast(500)});
      r=await X(`JSON.stringify({t:Math.round(S.t),run:running,end:running?'':document.querySelector('#endTitle').textContent,sub:running?'':document.querySelector('#endSub').textContent.slice(0,70),me:units.filter(u=>u.o===0).length,foe:units.filter(u=>isEnemy(0,u.o)).length,ph:P[0].phase,bar:(document.querySelector('#tutSub')||{}).textContent})`);if(/"run":false/.test(r))break}
    }catch(e){r='EXC '+String(e).slice(0,150)}
    console.log(id,'|',grp,'|',n,'|',r.slice(0,260),errs.length?'ERRS '+errs[0]:'');await p.close()}}
  await Promise.all([worker(),worker(),worker(),worker()]);await b.close()})();
