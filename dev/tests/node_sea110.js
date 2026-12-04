const { chromium } = require('playwright');
const maps=process.argv.slice(2);
(async () => {
  const b = await chromium.launch({ args: ['--disable-background-timer-throttling', '--disable-renderer-backgrounding'] });
  await Promise.all(maps.map(async (mp,ix)=>{
    const p = await b.newPage({viewport:{width:844,height:390}});const errs=[];p.on('pageerror', e => errs.push(String(e.stack||e).slice(0,200)));await p.goto('http://localhost:8765/'); await p.waitForTimeout(1500);
    const X = c => p.evaluate(c => __boc.X(c), c);const [map,age]=mp.split(':');
    await X(`newGame({civ:'english',map:'${map}',size:'s',rivals:1,allies:0,diff:2,peace:0,vmode:'conquest',res:'std',pop:200,seasons:0,nofog:1${age?',startAge:'+age:''}},false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay();paused=false`);
    let r='';
    for(let k=0;k<90;k++){await p.evaluate(()=>{__boc.X('if(typeof dipQ!=="undefined"&&dipQ&&!document.querySelector("#dipScr").hidden){const q=dipQ;dipQ=null;document.querySelector("#dipScr").hidden=true;q.no&&q.no()};paused=false');__boc.fast(400)});
      r=await X(`(()=>{const tc0=blds.find(b=>b.o===0&&(b.type==='tc'||b.type==='castle')),ai=P[1].ai;const hi0=tc0?bIsle(tc0):-9;const mine=units.filter(u=>u.o===1);return 't'+Math.round(S.t)+' ph'+P[1].phase+' mil '+mine.filter(isMil).length+' cogs '+mine.filter(u=>u.type==='cog').map(c=>(c.fer?c.fer.st:'?')+(c.cargo||[]).length).join(',')+' docks '+blds.filter(b=>b.o===1&&b.type==='dock').length+' piers '+blds.filter(b=>b.o===1&&b.type==='pier').map(b=>b.built.toFixed(1)).join(',')+' overseas '+ai.overseas+' waves '+ai.waves.size+' ashore '+mine.filter(u=>!u.nav&&!u.gar&&isleAt(u.x,u.y)===hi0).length+' transp '+mine.filter(u=>u.type==='transport').length+' myB '+blds.filter(b=>b.o===0).length+' run '+running})()`);
      if(k%6===5)console.log(mp,r);if(/run false/.test(r))break}
    console.log(mp,'END',r,'errs',errs.length,errs[0]||'');
  }));await b.close()})();
