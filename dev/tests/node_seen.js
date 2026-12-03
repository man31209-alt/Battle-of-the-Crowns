const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();const p = await b.newPage();
  await p.goto('http://localhost:8765/');await p.waitForTimeout(1500);
  const X = c => p.evaluate(c => __boc.X(c), c);
  await X(`newGame({civ:'english',map:'steppe',size:'m',rivals:1,diff:0,peace:0,vmode:'conquest',res:'high',pop:300,seasons:0},false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay()`);
  await p.waitForTimeout(800);
  await X(`(()=>{for(const q of P){q.phase=9;recomputeMods(q)}const tc=blds.find(b=>b.o===0&&b.type==='tc');const x=tc.x+20,y=tc.y+6;const sn=mkUnit('sniper',1,x,y);sn.stance='pas';const e=mkUnit('marine',0,x+8,y);e.stance='hold';window.__t=[sn.id,e.id]})()`);
  await p.evaluate(n => __boc.fast(n), 40);
  console.log('far', await X(`(()=>{const sn=ents.get(__t[0]);return JSON.stringify({seen:sn.seen,camo:camoOn(sn),hp:sn.hp})})()`));
  await X(`(()=>{const sn=ents.get(__t[0]),e=ents.get(__t[1]);e.x=sn.x+2;e.stance='agg'})()`);
  await p.evaluate(n => __boc.fast(n), 60);
  console.log('near', await X(`(()=>{const sn=ents.get(__t[0]);return sn?JSON.stringify({seen:sn.seen,camo:camoOn(sn),hp:sn.hp}):'sniper found and killed'})()`));
  await b.close();
})();
