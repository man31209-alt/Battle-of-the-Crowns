const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
  const errs = []; p.on('pageerror', e => errs.push(String(e.stack || e).slice(0, 300)));
  await p.goto('http://localhost:8765/'); await p.waitForTimeout(1500);
  const X = c => p.evaluate(c => __boc.X(c), c);
  await X("newGame({civ:'english',map:'mainland',size:'s',rivals:1,allies:0,diff:0,peace:1,vmode:'conquest',res:'high',pop:200,seasons:0,nofog:1},false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay();paused=false");
  await p.waitForTimeout(500);
  // centre on the villagers
  const pos = JSON.parse(await X("(()=>{const v=units.filter(u=>u.o===0);let x=0,y=0;for(const u of v){x+=u.x;y+=u.y}centerOn(x/v.length,y/v.length);sel=[];return JSON.stringify({cx:cam.x,cy:cam.y,n:v.length})})()"));
  const drag = async (btn, x0, y0, x1, y1) => { await p.mouse.move(x0, y0); await p.mouse.down({ button: btn }); await p.mouse.move((x0 + x1) / 2, (y0 + y1) / 2, { steps: 4 }); await p.mouse.move(x1, y1, { steps: 4 }); await p.mouse.up({ button: btn }); await p.waitForTimeout(150) };
  await drag('right', 340, 160, 940, 560);
  console.log('right-drag: selected', await X('sel.length'), 'of', pos.n, 'camera moved', await X("Math.round(Math.hypot(cam.x-(" + pos.cx + "),cam.y-(" + pos.cy + ")))"));
  await X('sel=[]');
  await drag('left', 640, 360, 440, 260);
  console.log('left-drag: selected', await X('sel.length'), 'camera moved', await X("Math.round(Math.hypot(cam.x-(" + pos.cx + "),cam.y-(" + pos.cy + ")))"));
  // left click on a unit selects it, right click on ground commands it
  const sp = JSON.parse(await X("(()=>{const u=units.find(u=>u.o===0);const q=PJ(u.x,u.y,0);return JSON.stringify({x:(q[0]-cam.x)*cam.z,y:(q[1]-cam.y)*cam.z-8,id:u.id})})()"));
  await p.mouse.click(sp.x, sp.y, { button: 'left' }); await p.waitForTimeout(100);
  console.log('left-click: selected', await X('sel.length'));
  await p.mouse.click(sp.x + 120, sp.y + 60, { button: 'right' }); await p.waitForTimeout(100);
  console.log('right-click: task', await X("(()=>{const u=ents.get(" + sp.id + ");return u.task?u.task.k:'none'})()"), 'errs', errs.length, errs[0] || '');
  await b.close();
})();
