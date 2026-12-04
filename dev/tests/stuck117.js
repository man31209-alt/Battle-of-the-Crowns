// usage: node stuck117.js CH copies mode  -- runs one mode several times and dumps any unit the harness calls stuck
const { chromium } = require('playwright'); const fs = require('fs');
const H = fs.readFileSync('/home/user/battle-of-the-crowns/dev/tests/t700_browser.js', 'utf8');
(async () => {
  const [CH, n, mode] = process.argv.slice(2);
  const b = await chromium.launch({ args: ['--disable-background-timer-throttling', '--disable-renderer-backgrounding'] });
  await Promise.all(Array.from({ length: +n }, async (_, ix) => {
    const p = await b.newPage({ viewport: { width: 844, height: 390 } });
    await p.goto('http://localhost:8765/'); await p.waitForTimeout(1500); await p.evaluate(H);
    let r; try { r = await p.evaluate(([m, c]) => __run(m, +c), [mode, CH]) } catch (e) { r = { fail: String(e).slice(0, 200) } }
    const d = await p.evaluate(() => __boc.X("units.filter(u=>u._idleT>8).map(u=>{const t=u.task||{},f=t.id&&ents.get(t.id),dr=t.drop&&ents.get(t.drop);return JSON.stringify({id:u.id,type:u.type,o:u.o,x:+u.x.toFixed(2),y:+u.y.toFixed(2),task:t,path:u.path?u.path.length:null,rp:+(u.rp||0).toFixed(2),partial:u.partial,carry:Math.round(u.carry),ct:u.ct,idle:u._idleT,field:f?{type:f.type,x:f.x,y:f.y,built:f.built,slots:f.slots}:null,drop:dr?{type:dr.type,x:dr.x,y:dr.y}:null,blk:block[(u.y|0)*W+(u.x|0)],ter:ter[(u.y|0)*W+(u.x|0)],budget:pathBudget})}).join('\\n')"));
    console.log(ix, JSON.stringify(r.probs || r.fail), d ? '\n' + d : '');
    await p.close();
  }));
  await b.close();
})();
