const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--disable-background-timer-throttling', '--disable-renderer-backgrounding'] });
  await Promise.all([[2,0],[2,1],[3,0]].map(async ([diff,auto])=>{
    const p = await b.newPage({viewport:{width:844,height:390}});const errs=[];p.on('pageerror', e => errs.push(String(e.stack||e).slice(0,200)));await p.goto('http://localhost:8765/'); await p.waitForTimeout(1500);
    const X = c => p.evaluate(c => __boc.X(c), c);
    await X(`newGame({civ:'english',map:'mainland',size:'s',rivals:2,allies:0,diff:${diff},peace:0,vmode:'hill',res:'std',pop:200,seasons:0,nofog:1},false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay();paused=false`);
    let r='';
    for(let k=0;k<150;k++){await p.evaluate((auto)=>{__boc.X('if(typeof dipQ!=="undefined"&&dipQ&&!document.querySelector("#dipScr").hidden){const q=dipQ;dipQ=null;document.querySelector("#dipScr").hidden=true;q.no&&q.no()};paused=false;'+(auto?'if(P[0]&&!P[0].ai){aiInit(P[0],2);P[0]._auto=1}':''));__boc.fast(500)},auto);
      r=await X(`'t'+Math.round(S.t)+' ph '+P.map(q=>q.alive===false?'x':q.phase).join('/')+' hill '+JSON.stringify(S.hill).slice(20,80)+' guards '+units.filter(u=>u.hillG).length+' run '+running+(running?'':' '+document.querySelector('#endTitle').textContent+': '+document.querySelector('#endSub').textContent.slice(0,70))`);
      if(k%12===11)console.log(diff,auto,r);if(/run false/.test(r))break}
    console.log(diff,auto,'END',r,'errs',errs.length,errs[0]||'');
  }));await b.close()})();
