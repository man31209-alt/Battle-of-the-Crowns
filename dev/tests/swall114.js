const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 844, height: 390 } });
  const errs = []; p.on('pageerror', e => errs.push(String(e.stack || e).slice(0, 300)));
  await p.goto('http://localhost:8765/'); await p.waitForTimeout(1500);
  const X = c => p.evaluate(c => __boc.X(c), c);
  await X("newGame({civ:'english',map:'fourcorners',size:'s',rivals:1,allies:0,diff:1,peace:0,vmode:'conquest',res:'high',pop:200,seasons:0,nofog:1,startAge:4},false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay();paused=false");
  // put a computer warship in open water and box it in with the player's sea walls; order it to attack the player's town
  console.log(await X("(()=>{const ship=Object.keys(U).find(k=>U[k].nav&&!U[k].air&&U[k].atk>5&&U[k].rng>3&&U[k].ph<=4&&!U[k].cap);const tc=blds.find(b=>b.o===0&&b.type==='tc');let spot=null;for(let r=8;r<40&&!spot;r++)for(let k=0;k<32&&!spot;k++){const x=Math.round(tc.x+Math.cos(k*.2)*r),y=Math.round(tc.y+Math.sin(k*.2)*r);if(x<6||y<6||x>=W-6||y>=H-6)continue;let ok=true;for(let yy=y-3;yy<=y+3&&ok;yy++)for(let xx=x-3;xx<=x+3;xx++)if(ter[yy*W+xx]!==1||block[yy*W+xx]){ok=false;break}if(ok)spot=[x,y]}if(!spot)return 'no water';const [x,y]=spot;let n=0;for(let yy=y-2;yy<=y+2;yy++)for(let xx=x-2;xx<=x+2;xx++){if(Math.max(Math.abs(xx-x),Math.abs(yy-y))!==2)continue;mkBld('wall',0,xx,yy,true);n++}const u=mkUnit(ship,1,x+.5,y+.5);u.task={k:'atk',id:tc.id,wave:1};window.__sid=u.id;window.__sp=spot;return ship+' at '+spot+' walls '+n+' tc '+tc.x+','+tc.y})()"));
  for (let k = 0; k < 12; k++) {
    await p.evaluate(() => { __boc.X('paused=false'); __boc.fast(200) });
    const r = await X("(()=>{const u=ents.get(window.__sid);const [x,y]=window.__sp;const walls=blds.filter(b=>b.o===0&&b.type==='wall'&&Math.abs(b.x-x)<=2&&Math.abs(b.y-y)<=2);if(!u)return 'ship gone walls '+walls.length;const tg=u.task&&ents.get(u.task.id);return 't'+Math.round(S.t)+' ship '+u.x.toFixed(1)+','+u.y.toFixed(1)+' task '+(u.task?u.task.k+'>'+(tg?tg.type:'?'):'-')+' partial '+u.partial+' walls '+walls.length+' minhp '+Math.round(Math.min(...walls.map(w=>w.hp)))+' out '+(Math.max(Math.abs(u.x-x-.5),Math.abs(u.y-y-.5))>2.5)})()");
    console.log(r); if (/out true|gone/.test(r)) break;
  }
  console.log('errs', errs.length, errs[0] || '');
  await b.close();
})();
