const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 844, height: 390 } });
  const errs = []; p.on('pageerror', e => errs.push(String(e.stack || e).slice(0, 300)));
  await p.goto('http://localhost:8765/'); await p.waitForTimeout(1500);
  const X = c => p.evaluate(c => __boc.X(c), c);
  await X("newGame({civ:'english',map:'fourcorners',size:'s',rivals:1,allies:0,diff:0,peace:1,vmode:'conquest',res:'high',pop:200,seasons:0,nofog:1,startAge:9},false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay();paused=false;S.peace=99999");
  console.log(await X("(()=>{let s=null;for(let y=10;y<H-10&&!s;y++)for(let x=10;x<W-10&&!s;x++){let ok=true;for(let yy=y-3;yy<=y+3&&ok;yy++)for(let xx=x-3;xx<=x+3;xx++)if(ter[yy*W+xx]!==1||block[yy*W+xx]){ok=false;break}if(ok)s=[x,y]}const c=mkUnit('carrier',0,s[0]+.5,s[1]+.5);const ids=[];for(const t of ['fighter','jet','heli']){if(!U[t])continue;ids.push(mkUnit(t,0,s[0]+3,s[1]+2).id)}window.__c=c.id;window.__ids=ids;P[0].popCap=200;return 'carrier at '+s})()"));
  const st = () => X("window.__ids.map(id=>{const u=ents.get(id);return u?u.type+':'+(u.fl?u.fl.st:'fly')+' alt '+(u.alt==null?1:u.alt).toFixed(2)+' gnd '+(u.gnd||0)+' @'+u.x.toFixed(1)+','+u.y.toFixed(1):'dead'}).join(' | ')+' carrier@'+ents.get(window.__c).x.toFixed(1)+','+ents.get(window.__c).y.toFixed(1)");
  const run = async n => { await p.evaluate(n => { __boc.X('paused=false'); __boc.fast(n) }, n) };
  await run(200); console.log('idle 10s ', await st());
  await X("(()=>{const c=ents.get(window.__c);c.task={k:'move',x:c.x+2,y:c.y};c.path=null})()"); await run(100); console.log('ship moved', await st());
  await X("for(const id of window.__ids){const u=ents.get(id);u.task={k:'move',x:u.x+12,y:u.y+6};u.path=null}"); await run(60); console.log('ordered  ', await st());
  await run(600); console.log('later    ', await st());
  await X("kill(ents.get(window.__c),null)"); await run(100); console.log('ship sunk', await X("window.__ids.map(id=>{const u=ents.get(id);return u.type+':'+(u.fl?u.fl.st:'fly')+' gnd '+(u.gnd||0)}).join(' | ')"));
  console.log('errs', errs.length, errs[0] || '');
  await b.close();
})();
