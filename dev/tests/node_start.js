// start-age / reveal / no-fog options
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const out=[];
  for (const [age,rev,nf,map] of [[0,0,0,'mainland'],[3,1,0,'mainland'],[5,0,1,'islands'],[7,1,1,'mainland'],[9,0,0,'islands'],[9,1,1,'mainland'],[6,0,0,'steppe'],[8,0,0,'mainland']]) {
    const p = await b.newPage({ viewport: { width: 844, height: 390 } }); const errs=[];
    p.on('pageerror', e => errs.push((e.stack || String(e)).slice(0, 300)));
    await p.goto('http://localhost:8765/'); await p.waitForTimeout(1200);
    const X = c => p.evaluate(c => __boc.X(c), c);
    await X(`newGame({civ:'english',map:'${map}',size:'m',rivals:2,diff:2,peace:0,vmode:'conquest',res:'std',pop:200,seasons:1,startAge:${age},reveal:${rev},nofog:${nf}},false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay()`);
    await p.waitForTimeout(600);
    const s0 = await X(`JSON.stringify({ph:P.map(p=>p.phase),u:units.filter(u=>u.o===0).map(u=>u.type),ex:explored.reduce((a,b)=>a+(b?1:0),0)/explored.length,vis:vis.reduce((a,b)=>a+(b?1:0),0)/vis.length,res:P[0].res,bad:units.filter(u=>!(u.hp>0)||u.hp>uMaxHp(u)+.01).length})`);
    await p.evaluate(() => __boc.fast(8)); await p.waitForTimeout(25000);
    const s1 = await X(`JSON.stringify({t:S.t|0,ph:P.map(p=>p.phase),n:P.map((p,i)=>units.filter(u=>u.o===i).length),b:P.map((p,i)=>blds.filter(u=>u.o===i).length),ex:+(explored.reduce((a,b)=>a+(b?1:0),0)/explored.length).toFixed(2),vis:+(vis.reduce((a,b)=>a+(b?1:0),0)/vis.length).toFixed(2),nan:units.filter(u=>isNaN(u.x)||isNaN(u.hp)).length})`);
    if(age===7){await p.evaluate(() => __boc.fast(1));const sv=await X(`(()=>{const a=typeof saveGame==='function'?(saveGame(0),'saved'):'nosave';return a})()`).catch(e=>'saveerr '+e.message.slice(0,80));out.push('save '+sv)}
    out.push(JSON.stringify({age,rev,nf,map})+'\n  '+s0+'\n  '+s1+'\n  errs '+errs.length+' '+errs.slice(0,2).join('|'));
    if(age===9&&rev===1){await p.evaluate(() => __boc.fast(1));await p.screenshot({path:'/tmp/claude-0/sp/start9.png'})}
    await p.close();
  }
  // setup screen
  const p = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  await p.goto('http://localhost:8765/'); await p.waitForTimeout(1200);
  const info = await p.evaluate(() => ['startAge','reveal','nofog'].map(id=>{const e=document.getElementById(id);return id+':'+(e?e.children.length:'missing')}).join(' '));
  out.push(info);
  await p.evaluate(()=>{const s=[...document.querySelectorAll('.screen')];s.forEach(e=>e.hidden=true);const e=document.getElementById('startAge').closest('.screen');e.hidden=false;document.getElementById('startAge').scrollIntoView({block:'center'})});
  await p.waitForTimeout(400); await p.screenshot({path:'/tmp/claude-0/sp/setup91.png'});
  console.log(out.join('\n')); await b.close();
})();
