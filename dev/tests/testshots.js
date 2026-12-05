// pictures of the autopilot test games while they play
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--disable-background-timer-throttling', '--disable-renderer-backgrounding'] });
  const games = [
    ['modern', "newGame({civ:'english',map:'mainland',size:'s',rivals:1,allies:0,diff:2,peace:0,vmode:'conquest',res:'high',pop:200,seasons:1,nofog:1,startAge:9},false)", 30],
    ['medieval', "newGame({civ:'persians',map:'mainland',size:'s',rivals:2,allies:0,diff:2,peace:0,vmode:'conquest',res:'high',pop:200,seasons:1,nofog:1,startAge:2},false)", 30],
    ['islands', "newGame({civ:'byzantines',map:'islands',size:'s',rivals:1,allies:0,diff:2,peace:0,vmode:'conquest',res:'high',pop:200,seasons:1,nofog:1,startAge:7},false)", 30],
    ['ctf', "newGame({civ:'japanese',map:'highlands',size:'s',rivals:1,allies:0,diff:2,peace:0,vmode:'ctf',res:'high',pop:200,seasons:1,nofog:1,startAge:2},false)", 30],
    ['nomad', "newGame({civ:'malians',map:'mainland',size:'s',rivals:1,allies:0,diff:2,peace:0,vmode:'conquest',res:'std',pop:200,seasons:1,nofog:1,startAge:0,nomad:1},false)", 6],
  ];
  await Promise.all(games.map(async ([name, start, N]) => {
    const p = await b.newPage({ viewport: { width: 844, height: 390 }, deviceScaleFactor: 2 }); await p.goto('http://localhost:8765/'); await p.waitForTimeout(1500);
    const X = c => p.evaluate(c => __boc.X(c), c);
    await X(start + ";document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay();paused=false;aiInit(P[0],2);P[0]._auto=1");
    for (let k = 0; k < N; k++) {
      await p.evaluate(() => { __boc.X('paused=false;for(const q of P)for(const r of ["food","wood","gold","stone"])q.res[r]=Math.max(q.res[r],3000)'); __boc.fast(500) });
      if (k === N - 1 || k === Math.floor(N / 2)) {
        // look at the busiest fight, or else at our town
        const info = await X(`(()=>{let best=null,bn=0;for(const u of units){if(!u.task||u.task.k!=='atk'||u.gar)continue;let n=0;for(const e of units)if(Math.abs(e.x-u.x)<6&&Math.abs(e.y-u.y)<6&&e.task&&e.task.k==='atk')n++;if(n>bn){bn=n;best=u}}const tc=blds.find(b=>b.o===0&&b.type==='tc');const f=best||(tc?{x:tc.x+2,y:tc.y+2}:units.find(u=>u.o===0));sel=[];panelDirty=true;const q=PJ(f.x,f.y,0);cam.z=1.15;cam.x=q[0]-VW/2/cam.z;cam.y=q[1]-VH/2/cam.z;return 't'+Math.round(S.t)+' fight '+bn+' run '+running})()`);
        await p.evaluate(() => __boc.fast(3)); await p.waitForTimeout(600);
        await p.screenshot({ path: '/tmp/claude-0/sp/test_' + name + (k === N - 1 ? '_late' : '_mid') + '.png' }); console.log(name, k, info);
      }
      if (!(await X('running'))) break;
    }
  })); await b.close();
})();
