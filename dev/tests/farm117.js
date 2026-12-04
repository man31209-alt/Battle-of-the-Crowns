const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 844, height: 390 } });
  const errs = []; p.on('pageerror', e => errs.push(String(e.stack || e).slice(0, 300)));
  await p.goto('http://localhost:8765/'); await p.waitForTimeout(1500);
  const X = c => p.evaluate(c => __boc.X(c), c);
  await X("newGame({civ:'english',map:'mainland',size:'s',rivals:1,allies:0,diff:0,peace:1,vmode:'conquest',res:'high',pop:200,seasons:0,nofog:1},false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay();paused=false;S.peace=99999");
  // open ground 16x16 near the town
  console.log(await X("(()=>{const tc=blds.find(b=>b.o===0&&b.type==='tc');let s=null,bd=1e9;for(let y=4;y<H-20;y++)for(let x=4;x<W-20;x++){let ok=true;for(let yy=y;yy<y+16&&ok;yy++)for(let xx=x;xx<x+16;xx++){const i=yy*W+xx;if(ter[i]===1||ter[i]===4||block[i]||resT[i]||occ[i]){ok=false;break}}if(!ok)continue;const d=Math.hypot(x-tc.x,y-tc.y);if(d<bd){bd=d;s=[x,y]}}window.__s=s;const [x,y]=s;const vs=units.filter(u=>u.o===0&&U[u.type].tag==='vil');" +
    // case A: villager walled into a 1-tile pocket, field 4 tiles away
    "const f=mkBld('field',0,x+8,y+2,true);const v=vs[0];v.x=x+3.5;v.y=y+3.5;v.path=null;for(let yy=y+2;yy<=y+4;yy++)for(let xx=x+2;xx<=x+4;xx++){if(xx===x+3&&yy===y+3)continue;mkBld('palisade',0,xx,yy,true)}v.task={k:'field',id:f.id};window.__v=v.id;window.__f=f.id;" +
    // case B: a field completely walled in, villager outside and far
    "const g=mkBld('field',0,x+8,y+9,true);for(let yy=y+8;yy<=y+12;yy++)for(let xx=x+7;xx<=x+11;xx++){if(xx>x+7&&xx<x+11&&yy>y+8&&yy<y+12)continue;mkBld('palisade',0,xx,yy,true)}const w=vs[1];w.x=x+1.5;w.y=y+10.5;w.path=null;w.task={k:'field',id:g.id};window.__w=w.id;window.__g=g.id;return 'ground '+s+' fieldA '+f.w+'x'+f.h})()"));
  for (let k = 0; k < 6; k++) {
    await p.evaluate(() => { __boc.X('paused=false'); __boc.fast(100) });
    console.log(await X("(()=>{const v=ents.get(window.__v),w=ents.get(window.__w),g=ents.get(window.__g);return 't'+Math.round(S.t)+' A: '+v.x.toFixed(1)+','+v.y.toFixed(1)+' task '+(v.task?v.task.k:'-')+' work '+(v.work||0)+' carry '+v.carry.toFixed(1)+' | B: '+w.x.toFixed(1)+','+w.y.toFixed(1)+' task '+(w.task?w.task.k+'>'+w.task.id:'-')+' fieldBad '+(g.badT>S.t)+' freeField==walled '+(freeField(0,w.x,w.y,60)===g)})()"));
  }
  console.log('errs', errs.length, errs[0] || '');
  await b.close();
})();
