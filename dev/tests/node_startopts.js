const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({viewport:{width:844,height:390}}); const errs=[];
  p.on('pageerror', e => errs.push(String(e.stack||e).slice(0,300)));
  await p.goto('http://localhost:8765/'); await p.waitForTimeout(1200);
  const X = c => p.evaluate(c => __boc.X(c), c);
  const frac=`(a=>+(a.reduce((x,y)=>x+(y?1:0),0)/a.length).toFixed(2))`;
  // A save/load keeps options
  await X(`newGame({civ:'english',map:'mainland',size:'m',rivals:2,diff:1,vmode:'conquest',res:'std',pop:200,startAge:8,reveal:1,nofog:0},false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay()`);
  await p.evaluate(()=>__boc.fast(8)); await p.waitForTimeout(6000);
  console.log('A', await X(`(()=>{const a=[${frac}(explored),${frac}(vis),P[0].phase];save('t92');explored.fill(0);load('t92');computeFog();return JSON.stringify([a,[${frac}(explored),${frac}(vis),P[0].phase,S.opts.startAge,S.opts.reveal]])})()`));
  await X(`S.opts.nofog=1;save('t92');load('t92');computeFog()`);
  console.log('A2', await X(`JSON.stringify([${frac}(explored),${frac}(vis)])`));
  // B: human plays from Modern start: can build every menu item? list build menu & afford
  await X(`newGame({civ:'japanese',map:'coast',size:'m',rivals:1,diff:1,vmode:'wonder',res:'std',pop:200,startAge:9},false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay()`);
  console.log('B', await X(`(()=>{const p=P[0];const v=units.find(u=>u.o===0&&u.type==='villager');const out=[];for(const t in B){const d=B[t];let ok;try{ok=typeof canBuild==='function'?canBuild(p,t):null}catch(e){ok='ERR'+e.message}out.push(t+':'+d.ph+(ok===null?'':ok?'+':'-'))}return out.join(' ').slice(0,900)+' | techs '+p.techs.length+' tc hp '+blds.find(b=>b.o===0).hp+'/'+bMaxHp(blds.find(b=>b.o===0))})()`));
  // C: spectate with startAge
  await X(`SETUP.startAge=7;startSpectate()`); await p.waitForTimeout(1500);
  console.log('C', await X(`JSON.stringify([P.map(p=>p.phase),!!S.spectate,units.filter(u=>u.o===0).map(u=>u.type).join(',')])`));
  // D: sandbox with startAge
  await X(`SETUP.startAge=9;SETUP.nofog=1;startSandbox()`); await p.waitForTimeout(1500);
  console.log('D', await X(`JSON.stringify([P.map(p=>p.phase),!!S.sandbox,${frac}(vis)])`));
  // E: hot-seat ignores fog options
  await X(`SETUP.startAge=6;SETUP.nofog=1;SETUP.reveal=1;typeof startHot==='function'?startHot():(typeof startHotseat==='function'?startHotseat():'nohot')`).then(r=>console.log('E0',r)).catch(e=>console.log('E0 err',e.message.slice(0,100)));
  await p.waitForTimeout(1500);
  console.log('E', await X(`JSON.stringify([!!S.hot,P.map(p=>p.phase),${frac}(vis),${frac}(explored)])`));
  // F: tutorial and mission unaffected by saved setup
  await X(`startTutorial()`); await p.waitForTimeout(1500);
  console.log('F', await X(`JSON.stringify([P.map(p=>p.phase),${frac}(vis),!!S.tut])`));
  await X(`SETUP.startAge=0;SETUP.nofog=0;SETUP.reveal=0;saveSetup()`);
  console.log('errs', errs.length, errs.slice(0,3).join(' | ')); await b.close();
})();
