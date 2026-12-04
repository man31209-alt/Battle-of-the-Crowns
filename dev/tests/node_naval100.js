const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({viewport:{width:844,height:390},deviceScaleFactor:2}); const errs=[];
  p.on('pageerror', e => errs.push(String(e.stack||e).slice(0,300)));
  await p.goto('http://localhost:8765/'); await p.waitForTimeout(1500);
  const X = c => p.evaluate(c => __boc.X(c), c);
  await X(`newGame({civ:'english',map:'islands',size:'s',rivals:1,diff:0,peace:0,vmode:'conquest',res:'high',pop:200,startAge:8,nofog:1,quick:1,seasons:0},false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay()`);
  console.log(await X(`(()=>{P[1].ai=null;const tc=blds.find(b=>b.o===0&&b.type==='tc');const sh=shoreNear(tc.x,tc.y,30);let g=null;for(let r=2;r<9&&!g;r++)for(let dy=-r;dy<=r&&!g;dy++)for(let dx=-r;dx<=r&&!g;dx++){const x=Math.floor(sh.x)+dx,y=Math.floor(sh.y)+dy;if(canPlace('coastgun',x,y,0,0))g=[x,y]}
    const cg=mkBld('coastgun',0,g[0],g[1],true);cg.hp=bMaxHp(cg);window._cg=cg.id;
    // open water 8-11 tiles out
    const ws=[];for(let y=2;y<H-2;y++)for(let x=2;x<W-2;x++){if(ter[y*W+x]!==1)continue;const d=Math.hypot(x-g[0],y-g[1]);if(d>8&&d<11)ws.push([x,y])}
    const pick=k=>ws[Math.floor(ws.length*k)];const e1=mkUnit('dreadnought',1,...pick(.3).map(v=>v+.5)),e2=mkUnit('cog',1,...pick(.35).map(v=>v+.5));e1.hp=uMaxHp(e1);e2.hp=uMaxHp(e2);e1.stance='hold';
    const far=[];for(let y=2;y<H-2;y++)for(let x=2;x<W-2;x++){if(ter[y*W+x]!==1)continue;const d=Math.hypot(x-g[0],y-g[1]);if(d>24&&d<28)far.push([x,y])}
    const f=far[Math.floor(far.length/2)];const bb=mkUnit('dreadnought',1,f[0]+.5,f[1]+.5);bb.hp=uMaxHp(bb);bb.stance='hold';window._bb=bb.id;const tb=[];for(let k=0;k<4;k++){const u=mkUnit('torpboat',0,f[0]+3+k*.6,f[1]+3);u.hp=uMaxHp(u);u.task={k:'atk',id:bb.id};tb.push(u.id)}window._tb=tb;window._e=[e1.id,e2.id];
    cam.z=1.3;centerOn(g[0],g[1]);return JSON.stringify({g,ws:ws.length,far:far.length,list:trainList(blds.find(b=>b.type==='dock')||{type:'dock',o:0})})})()`));
  for(let k=0;k<5;k++){await p.evaluate(()=>{__boc.X('paused=false');__boc.fast(80)});
    console.log(k,await X(`JSON.stringify({e:window._e.map(i=>{const u=ents.get(i);return u?Math.round(u.hp):'dead'}),cg:Math.round(ents.get(window._cg).hp),bb:(()=>{const u=ents.get(window._bb);return u?Math.round(u.hp):'dead'})(),tb:window._tb.map(i=>{const u=ents.get(i);return u?Math.round(u.hp):'dead'})})`));
    if(k===0){await X('paused=true');await p.waitForTimeout(400);await p.screenshot({path:'nav100_a.png'});await X(`(()=>{const u=ents.get(window._tb[0])||ents.get(window._bb);if(u){cam.z=1.6;centerOn(u.x,u.y)}})()`);await p.waitForTimeout(400);await p.screenshot({path:'nav100_b.png'});await X(`centerOn(ents.get(window._cg).x,ents.get(window._cg).y)`)}}
  console.log('errs',errs.length,errs.slice(0,3).join('|')); await b.close();
})();
