const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 844, height: 390 }, deviceScaleFactor: 2 });
  const errs = []; p.on('pageerror', e => errs.push(String(e.stack || e).slice(0, 300)));
  await p.goto('http://localhost:8765/'); await p.waitForTimeout(1500);
  const X = c => p.evaluate(c => __boc.X(c), c);
  await X("newGame({civ:'english',map:'fourcorners',size:'s',rivals:1,allies:0,diff:0,peace:1,vmode:'conquest',res:'high',pop:200,seasons:0,nofog:1,startAge:4},false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay();paused=false");
  // find a shore spot near the town: land tile with 4 water tiles running out from it
  console.log(await X("(()=>{const tc=blds.find(b=>b.o===0&&b.type==='tc');let best=null,bd=1e9;for(let y=4;y<H-8;y++)for(let x=4;x<W-8;x++){if(ter[y*W+x]===1||block[y*W+x])continue;let ok=true;for(let k=1;k<=4&&ok;k++)for(let j=-1;j<=1;j++){const i=(y+j)*W+x+k;if(ter[i]!==1||block[i]||occ[i])ok=false}if(!ok||landAt(x+.5,y+.5)!==landAt(tc.x+1,tc.y+1))continue;const d=Math.hypot(x-tc.x,y-tc.y);if(d<bd){bd=d;best=[x,y]}}if(!best)return 'no shore';window.__s=best;const [x,y]=best;for(let yy=y-3;yy<=y+3;yy++)for(let xx=x-2;xx<=x+7;xx++)explored[yy*W+xx]=1;const r={alone:canPlace('tower',x+3,y,0,false),why:placeWhy('tower',x+3,y)};for(let k=1;k<=4;k++)mkBld('wall',0,x+k,y,true);r.beside=canPlace('tower',x+2,y+1,0,false);r.far=canPlace('tower',x+2,y+3,0,false);r.onLand=canPlace('tower',x-1,y,0,false)||'n/a';r.cost=JSON.stringify(seaCost('tower',x+2,y+1));r.landCost=JSON.stringify(B.tower.cost);const t=mkBld('tower',0,x+2,y+1,false);const v=units.filter(u=>u.o===0&&U[u.type].tag==='vil').slice(0,3);for(const u of v){u.task={k:'build',id:t.id,q:[]};u.path=null}window.__t=t.id;r.next=canPlace('tower',x+3,y+1,0,false);cam.z=1.6;cam.x=PJ(x+2,y,0)[0]-VW/2/cam.z;cam.y=PJ(x+2,y,0)[1]-VH/2/cam.z;return JSON.stringify(r)+' shore '+best})()"));
  for (let k = 0; k < 8; k++) { await p.evaluate(() => { __boc.X('paused=false'); __boc.fast(200) }); const r = await X("(()=>{const t=ents.get(window.__t);return t?'t'+Math.round(S.t)+' built '+t.built.toFixed(2):'gone'})()"); console.log(r); if (/built 1\.00/.test(r)) break }
  // an enemy ship comes by: does the tower shoot?
  console.log(await X("(()=>{const [x,y]=window.__s;const u=mkUnit('galley',1,x+3.5,y+4.5);window.__g=u.id;S.peace=0;return 'galley hp '+u.hp})()"));
  await p.evaluate(() => { __boc.X('paused=false'); __boc.fast(160) });
  console.log(await X("(()=>{const u=ents.get(window.__g);return 'galley after 8s: '+(u?Math.round(u.hp):'sunk')})()"));
  await p.waitForTimeout(400); await p.screenshot({ path: '/tmp/claude-0/sp/stower114.png' });
  console.log('errs', errs.length, errs[0] || '');
  await b.close();
})();
