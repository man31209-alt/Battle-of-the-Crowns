// air base: two parallel runways, apron, helipads. Checks two aircraft use the runways at the same time; takes pictures.
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1100, height: 620 }, deviceScaleFactor: 2 });
  const errs = []; p.on('pageerror', e => errs.push(String(e.stack || e).slice(0, 300)));
  await p.goto('http://localhost:8765/'); await p.waitForTimeout(1500);
  const X = c => p.evaluate(c => __boc.X(c), c);
  const run = async n => { await p.evaluate(n => { __boc.X('paused=false'); __boc.fast(n) }, n) };
  const age = process.argv[2] || 9;
  await X("newGame({civ:'english',map:'mainland',size:'s',rivals:1,allies:0,diff:0,peace:1,vmode:'conquest',res:'high',pop:200,seasons:0,nofog:1,startAge:" + age + "},false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay();paused=false;S.peace=99999");
  console.log(await X("(()=>{let s=null,bd=1e9;const tc=blds.find(b=>b.o===0&&b.type==='tc');for(let y=8;y<H-22;y++)for(let x=8;x<W-22;x++){let ok=true;for(let yy=y;yy<y+16&&ok;yy++)for(let xx=x;xx<x+16;xx++){const i=yy*W+xx;if(ter[i]===1||ter[i]===4||ter[i]===2||occ[i]){ok=false;break}}if(!ok)continue;const d=Math.hypot(x-tc.x,y-tc.y);if(d<bd){bd=d;s=[x,y]}}for(let yy=s[1];yy<s[1]+16;yy++)for(let xx=s[0];xx<s[0]+16;xx++)clearRes(yy*W+xx);const a=mkBld('airfield',0,s[0]+6,s[1]+3,true);a.hp=bMaxHp(a);window.__a=a.id;P[0].popCap=200;return 'airfield at '+a.x+','+a.y})()"));
  await run(40);
  console.log(await X("(()=>{const a=ents.get(window.__a);return 'runway1 '+JSON.stringify(a._st)+' runway2 '+JSON.stringify(a._st2)+' apron '+(a._ap?a._ap[0].n:'none')+' slots '+airSlots(a).length+' pads '+airSlots(a).filter(q=>q.pad).length})()"));
  await X("(()=>{const a=ents.get(window.__a);const ids=[];for(const t of ['jet','jet','jet','bomber','transport','heli','heli','theli','drone']){if(!U[t])continue;const u=mkUnit(t,0,a.x+1.5,a.y+1.5);u.hp=uMaxHp(u);ids.push(u.id)}window.__ids=ids})()");
  await run(60);
  const cam = z => X("(()=>{const a=ents.get(window.__a);cam.z=" + z + ";const q=PJ(a.x+1.5,a.y+5,0);cam.x=q[0]-VW/2/cam.z;cam.y=q[1]-VH/2/cam.z})()");
  const st = () => X("window.__ids.map(id=>{const u=ents.get(id);return u.type+':'+(u.fl?u.fl.st+(u.fl.ri?'B':'A'):'fly')}).join(' ')");
  await cam(1.5); await p.waitForTimeout(400); await p.screenshot({ path: '/tmp/claude-0/sp/base120_parked.png' });
  console.log('parked   ', await st());
  // order everything up at once: both runways should be rolling together
  await X("for(const id of window.__ids){const u=ents.get(id);u.task={k:'move',x:u.x+18,y:u.y-10};u.path=null}");
  let both = 0;
  for (let k = 0; k < 40; k++) { await run(10); const s = await st(); const A = /(out|roll)A/.test(s), B2 = /(out|roll)B/.test(s); if (A && B2) { both++; if (both === 3) { await p.waitForTimeout(300); await p.screenshot({ path: '/tmp/claude-0/sp/base120_takeoff.png' }) } } if (k % 8 === 0) console.log('takeoff  ', s) }
  console.log('ticks with both runways in use for take-off:', both);
  await run(400);
  // all come home: both runways should be landing together
  await X("for(const id of window.__ids){const u=ents.get(id);u.task=null;u.path=null}");
  let bothL = 0;
  for (let k = 0; k < 90; k++) { await run(10); const s = await st(); if (/finalA/.test(s) && /finalB/.test(s)) { bothL++; if (bothL === 2) { await p.waitForTimeout(300); await p.screenshot({ path: '/tmp/claude-0/sp/base120_landing.png' }) } } if (k % 15 === 0) console.log('landing  ', s) }
  console.log('ticks with both runways in use for landing:', bothL, '| end', await st());
  console.log('on water or stacked:', await X("(()=>{const us=window.__ids.map(id=>ents.get(id));let n=0;for(let i=0;i<us.length;i++)for(let j=i+1;j<us.length;j++)if(Math.hypot(us[i].x-us[j].x,us[i].y-us[j].y)<.8)n++;return n})()"));
  console.log('errs', errs.length, errs[0] || '');
  await b.close();
})();
