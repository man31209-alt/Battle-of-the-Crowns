const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 844, height: 390 }, deviceScaleFactor: 2 });
  const errs = []; p.on('pageerror', e => errs.push(String(e.stack || e).slice(0, 300)));
  await p.goto('http://localhost:8765/'); await p.waitForTimeout(1500);
  const X = c => p.evaluate(c => __boc.X(c), c);
  const age = process.argv[2] || 8;
  await X("newGame({civ:'english',map:'mainland',size:'s',rivals:1,allies:0,diff:0,peace:1,vmode:'conquest',res:'high',pop:200,seasons:0,nofog:1,startAge:" + age + "},false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay();paused=false;S.peace=99999");
  console.log(await X("(()=>{const tc=blds.find(b=>b.o===0&&b.type==='tc');let s=null,bd=1e9;for(let y=6;y<H-10;y++)for(let x=6;x<W-10;x++){let ok=true;for(let yy=y-4;yy<=y+7&&ok;yy++)for(let xx=x-4;xx<=x+7;xx++){const i=yy*W+xx;if(ter[i]===1||ter[i]===4||block[i]||resT[i]||occ[i]){ok=false;break}}if(!ok)continue;const d=Math.hypot(x-tc.x,y-tc.y);if(d>9&&d<bd){bd=d;s=[x,y]}}if(!s)return 'no spot';const a=mkBld('airfield',0,s[0],s[1],true);window.__a=a.id;airfieldTick();const st=a._st;const ids=[];for(const t of ['fighter','bomber','heli','transport']){if(!U[t])continue;const u=mkUnit(t,0,a.x+1.5,a.y+1.5);ids.push(u.id)}window.__ids=ids;P[0].popCap=200;return 'airfield '+s+' strip '+JSON.stringify(st)+' slots '+airSlots(a).length+' planes '+ids.length})()"));
  const st = () => X("window.__ids.map(id=>{const u=ents.get(id);return u?u.type+':'+(u.fl?u.fl.st:'fly')+' alt '+(u.alt==null?1:u.alt).toFixed(2)+' gnd '+(u.gnd||0)+' @'+u.x.toFixed(1)+','+u.y.toFixed(1):'dead'}).join(' | ')");
  const view = () => X("(()=>{const a=ents.get(window.__a);cam.z=1.25;const q=PJ(a.x+1.5,a.y+2.2,0);cam.x=q[0]-VW/2/cam.z;cam.y=q[1]-VH/2/cam.z})()");
  const run = async n => { await p.evaluate(n => { __boc.X('paused=false'); __boc.fast(n) }, n) };
  await run(20); console.log('spawned  ', await st()); await view(); await p.waitForTimeout(300); await p.screenshot({ path: '/tmp/claude-0/sp/air116a.png' });
  // order them all to a far point: they should taxi, roll and climb
  await X("(()=>{const a=ents.get(window.__a);for(const id of window.__ids){const u=ents.get(id);u.task={k:'move',x:clamp(a.x+18,2,W-3),y:clamp(a.y+10,2,H-3)};u.path=null}})()");
  for (const n of [40, 60, 60]) { await run(n); console.log('takeoff  ', await st()); if (n === 40) { await view(); await p.waitForTimeout(200); await p.screenshot({ path: '/tmp/claude-0/sp/air116b.png' }) } }
  await run(400); console.log('away     ', await st());
  // now idle: they should come home, land and park
  for (let k = 0; k < 8; k++) { await run(100); const s = await st(); console.log('returning', s); if (k === 3) { await view(); await p.waitForTimeout(200); await p.screenshot({ path: '/tmp/claude-0/sp/air116c.png' }) } if (!/fly|appr|final|down|:in/.test(s)) break }
  await view(); await p.waitForTimeout(300); await p.screenshot({ path: '/tmp/claude-0/sp/air116d.png' });
  console.log('fuel', await X("window.__ids.map(id=>Math.round(ents.get(id).fuel||0)).join()"), 'can build on strip:', await X("(()=>{const a=ents.get(window.__a),s=a._st;return s&&s.n?canPlace('house',s.x,s.y,0,false)+' '+placeWhy('house',s.x,s.y):'no strip'})()"));
  console.log('errs', errs.length, errs[0] || '');
  await b.close();
})();
