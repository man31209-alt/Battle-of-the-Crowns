const { chromium } = require('playwright');
const ids=process.argv.slice(2);
(async () => {
  const b = await chromium.launch({ args: ['--disable-background-timer-throttling', '--disable-renderer-backgrounding'] });
  await Promise.all(ids.map(async id=>{
    const p = await b.newPage({viewport:{width:844,height:390}});const errs=[];p.on('pageerror', e => errs.push(String(e.stack||e).slice(0,200)));await p.goto('http://localhost:8765/'); await p.waitForTimeout(1500);
    const X = c => p.evaluate(c => __boc.X(c), c);
    await X(`MISS.find(m=>m.id==='${id}').start()`);await p.waitForTimeout(300);await p.evaluate(()=>{const g=document.querySelector('#storyGo');g&&g.onclick&&g.onclick()});await p.waitForTimeout(800);
    await X(`document.querySelectorAll('.screen').forEach(e=>e.hidden=true);if(typeof beginPlay==='function')beginPlay();paused=false`);
    let r='';
    for(let k=0;k<125;k++){await p.evaluate(()=>{__boc.X(`if(typeof dipQ!=="undefined"&&dipQ&&!document.querySelector("#dipScr").hidden){const q=dipQ;dipQ=null;document.querySelector("#dipScr").hidden=true;q.no&&q.no()};paused=false;if(P[0]&&!P[0].ai){aiInit(P[0],2);P[0]._auto=1}`);__boc.fast(400)});
      r=await X(`'t'+Math.round(S.t)+' ph '+P.map(q=>q.alive===false?'x':q.phase).join('/')+' mil '+P.map((q,o)=>units.filter(u=>u.o===o&&isMil(u)).length).join('/')+' obj '+(document.querySelector('#objBar')||{textContent:''}).textContent.slice(0,90)+' run '+running+(running?'':' '+document.querySelector('#endTitle').textContent+': '+document.querySelector('#endSub').textContent.slice(0,70))`);
      if(k%15===14)console.log(id,r);if(/run false/.test(r))break}
    console.log(id,'END',r,'errs',errs.length,errs[0]||'');
  }));await b.close()})();
