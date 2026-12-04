const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();const p = await b.newPage({viewport:{width:844,height:390}});const errs=[];p.on('pageerror', e => errs.push(String(e.stack||e).slice(0,300)));await p.goto('http://localhost:8765/'); await p.waitForTimeout(1500);
  const X = c => p.evaluate(c => __boc.X(c), c);
  await X(`MISS.find(m=>m.id==='beach').start();document.querySelectorAll('.screen').forEach(e=>e.hidden=true);if(typeof beginPlay==='function')beginPlay();paused=false`);await p.waitForTimeout(900);
  console.log(await X(`(()=>{const pr=blds.filter(b=>b.type==='pier');const cogs=units.filter(u=>u.o===0&&isTransport(u)&&!u.air);const land=units.filter(u=>u.o===0&&!u.nav&&!u.gar&&isMil(u));const c=cogs[0];const us=land.slice(0,U[c.type].cap);command(us,{x:c.x,y:c.y},c,null,null,'smart');window._c=c.id;return 'piers '+pr.map(b=>b.o+'@'+b.x+','+b.y)+' cogs '+cogs.length+' land '+land.length+' boarding '+us.filter(u=>u.task&&u.task.k==='board').length})()`));
  await p.evaluate(()=>{for(let i=0;i<10;i++){__boc.X('paused=false');__boc.fast(100)}});
  console.log(await X(`'aboard '+(ents.get(window._c).cargo||[]).length+' t '+Math.round(S.t)`),'errs',errs.length,errs[0]||'');
  await b.close()})();
