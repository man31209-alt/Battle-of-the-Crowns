const { chromium } = require('playwright');
const port = process.argv[2] || 8766, when = +(process.argv[3] || 0);
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); const errs = []; p.on('pageerror', e => errs.push(String(e.stack || e).slice(0, 300))); p.on('console', m => { if (m.type() === 'error') errs.push('C ' + m.text().slice(0, 200)) });
  await p.goto(`http://localhost:${port}/`); await p.waitForTimeout(3500);
  const X = c => p.evaluate(c => __boc.X(c), c); const run = n => p.evaluate(n => { __boc.X('paused=false'); __boc.fast(n) }, n);
  await X(`newGame({civ:'english',map:'mainland',size:'l',rivals:3,allies:0,diff:0,peace:9999,vmode:'conquest',res:'high',pop:200,seasons:1,startAge:9,space:1},false);S.sandbox=true;S.sbx={me:0,ai:0};document.querySelectorAll('.screen').forEach(s=>s.hidden=true);if(!running)beginPlay();paused=false;1`); await run(100);
  await X(`P[0].res={food:9e4,wood:9e4,gold:9e4,stone:9e4,iron:9e3,oil:9e3,he3:0};1`);
  const pad = await X(`(()=>{const t=blds.find(b=>b.o===0&&b.type==='tc');for(let r=5;r<30;r++)for(let a=0;a<16;a++){const x=(t.x+Math.cos(a)*r)|0,y=(t.y+Math.sin(a)*r)|0;if(canPlace('spaceport',x,y,0)){const b=mkBld('spaceport',0,x,y,true);for(let i=0;i<3;i++)mkUnit('wbot',0,x+i,y+5);for(let i=0;i<2;i++)mkUnit('trooper',0,x+i,y+6);return b.id}}return 0})()`);
  await X(`(()=>{const b=ents.get(${pad});const mine=units.filter(u=>u.o===0&&U[u.type].sp);v120Command(mine,{x:b.x+2,y:b.y+2},null,b,null,0);centerOn(b.x+2,b.y+2)})()`); await run(400);
  console.log('crew', await X(`ents.get(${pad}).gar.length`), 'launch', JSON.stringify(await X(`(()=>{const r=S.space.r[1];return spLaunch(ents.get(${pad}),1,r[0]+(r[2]>>1),r[1]+(r[2]>>1),0)})()`)));
  await p.waitForTimeout(when);   // real time: countdown, lift-off, flight
  console.log('state', await X(`JSON.stringify({go:!!ents.get(${pad}).spGo,fl:S.space.fl.length,t:S.t|0})`));
  const T = async (label, code) => { const t0 = Date.now(); let r; try { r = await Promise.race([X(code), new Promise((_, j) => setTimeout(() => j(new Error('HUNG >60s')), 60000))]) } catch (e) { r = e.message } console.log(label, Date.now() - t0, 'ms', r) };
  const frames = async label => { const t0 = Date.now(); let r; try { r = await Promise.race([p.evaluate(() => new Promise(r => { let n = 0, mx = 0, l = performance.now(); const f = () => { const t = performance.now(); mx = Math.max(mx, t - l); l = t; if (++n >= 60) r(mx); else requestAnimationFrame(f) }; requestAnimationFrame(f) })), new Promise((_, j) => setTimeout(() => j(new Error('HUNG >60s')), 60000))]) } catch (e) { r = e.message } console.log(label, '60 frames in', Date.now() - t0, 'ms, worst frame', r) };
  await frames('earth'); await T('to moon', `(spView(1),S.space.view)`); await frames('moon'); await T('to earth', `(spView(0),S.space.view)`); await frames('earth again');
  await T('to moon by button', `(document.getElementById('worldBtn').click(),S.space.view)`); await frames('after button'); await T('button again', `(document.getElementById('worldBtn').click(),S.space.view)`); await frames('after button 2');
  console.log('errs', errs.slice(0, 5)); await b.close();
})();
