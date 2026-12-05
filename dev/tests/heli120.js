const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 844, height: 390 } }); await p.goto('http://localhost:8765/'); await p.waitForTimeout(1500);
  p.on('pageerror', e => console.log('ERR', String(e.stack || e).slice(0, 300)));
  const X = c => p.evaluate(c => __boc.X(c), c);
  await X("newGame({civ:'english',map:'mainland',size:'s',rivals:1,allies:0,diff:2,peace:0,vmode:'conquest',res:'high',pop:200,seasons:0,nofog:1,startAge:9},false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay();paused=false");
  for (let k = 0; k < 40; k++) { await p.evaluate(() => { __boc.X('paused=false;for(const r of [\"food\",\"wood\",\"gold\",\"stone\"])P[1].res[r]=Math.max(P[1].res[r],5000)'); __boc.fast(400) });
    console.log(await X("(()=>{const p=P[1],h=units.find(u=>u.o===1&&u.type==='theli');const af=blds.find(b=>b.o===1&&b.type==='airfield');return 't'+Math.round(S.t)+' af '+(af?af.built.toFixed(1)+' q'+af.queue.map(q=>q.u).join():'none')+' heli '+(h?JSON.stringify({st:h.h120&&h.h120.st,gnd:h.gnd,fl:h.fl&&h.fl.st,hp:Math.round(h.hp),cargo:(h.cargo||[]).length,task:h.task&&h.task.k,x:Math.round(h.x),y:Math.round(h.y),dz:h.dz,coming:units.filter(u=>u.lift===h.id).length}):'-')+' liftT '+Math.round(((p.ai.v120||{}).liftT||0)-S.t)+' lifts '+(p.ai.lifts||0)+' waves '+p.ai.waves.size})()")) }
  await b.close();
})();
