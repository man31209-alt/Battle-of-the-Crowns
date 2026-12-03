// usage: node gw.js [shot.png]  -- Great War smoke test: advance, upgrades, tank + biplane, flying, who can hit aircraft, fight, save/load
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 844, height: 390 }, deviceScaleFactor: 2 });
  const errs = [];
  p.on('pageerror', e => errs.push((e.stack || String(e)).slice(0, 300)));
  await p.goto('http://localhost:8765/');
  await p.waitForTimeout(1500);
  const X = c => p.evaluate(c => __boc.X(c), c);
  await X(`newGame({civ:'germans',map:'coast',size:'s',rivals:1,diff:1,peace:0,vmode:'conquest',res:'high',pop:200,seasons:0},false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay()`);
  await p.waitForTimeout(1000);
  console.log('setup', await X(`(()=>{const p=P[0];p.phase=6;for(const t of ['t_musket','t_rifle','t_artillery','rifling','steam','bastion','reaper','enclosure'])p.techs.push(t);p.upg={arquebus:'musketeer',musketeer:'rifleman',fieldgun:'artillery'};recomputeMods(p);for(const r of R4)p.res[r]=40000;const tc=blds.find(b=>b.o===0&&b.type==='tc');
    for(const [t,dx,dy] of [['range',6,0],['workshop',6,4],['smith',-5,0],['temple',-5,4],['market',0,-5],['barracks',6,-4],['stable',-5,-4],['house',10,0],['house',10,3],['tower',-2,-2],['tower',-2,6],['castle',-10,0],['tower',5,8],['tower',8,8],['tower',-3,9],['factory',10,-5],['tower',12,8]])mkBld(t,0,tc.x+dx,tc.y+dy,true);
    for(let k=0;k<3;k++){const q=freeAround(tc);mkUnit('rifleman',0,q.x,q.y)}{const q=freeAround(tc);mkUnit('artillery',0,q.x,q.y);mkUnit('gatling',0,q.x+1,q.y)}
    const ok=techOk(p,'greatwar');tc.queue.push({t:'greatwar',p:0});return 'techOk '+ok+' ready '+phaseReady(p,'greatwar')+' count '+phaseCount(p,6)})()`));
  await p.evaluate(() => __boc.fast(3600));
  console.log('phase', await X(`P[0].phase+' '+PHASE[P[0].phase]+' bhp '+P[0].m.bhp.toFixed(2)`));
  console.log('queue', await X(`(()=>{const p=P[0];const g=t=>blds.find(b=>b.o===0&&b.type===t);const r=g('range'),w=g('workshop'),f=g('factory'),tc=g('tc');const out=['t_infantry','t_mg','t_howitzer','smokeless','trenches','concrete','assembly','fertilizer'].map(t=>t+':'+techOk(p,t)).join(' ');
    r.queue.push({t:'t_infantry',p:0});w.queue.push({t:'t_mg',p:0});w.queue.push({t:'t_howitzer',p:0});f.queue.push({u:'tank',p:0,n:1});const a=mkBld('airfield',0,tc.x+14,tc.y-5,true);a.queue.push({u:'biplane',p:0,n:1});a.queue.push({u:'biplane',p:0,n:1});
    return out+' | factory '+trainList(f)+' airfield '+trainList(a)+' tankOk '+unitOk(p,'tank',f)})()`));
  await p.evaluate(() => __boc.fast(3600));
  console.log('after', await X(`(()=>{const c={};for(const u of units)if(u.o===0&&/rifl|infa|artil|howi|gatl|mgun|tank|bipl/.test(u.type))c[u.type]=(c[u.type]||0)+1;return JSON.stringify(c)+' range '+trainList(blds.find(b=>b.o===0&&b.type==='range'))+' workshop '+trainList(blds.find(b=>b.o===0&&b.type==='workshop'))})()`));
  console.log('fly', await X(`(()=>{const pl=units.find(u=>u.o===0&&u.type==='biplane');let wx=-1;for(let i=0;i<W*H;i++)if(ter[i]===1){const x=i%W,y=(i/W)|0;let n=0;for(let d=-3;d<=3;d++)for(let e=-3;e<=3;e++)if(ter[(y+d)*W+x+e]===1)n++;if(n>=49){wx=i;break}}
    window.__pl=pl.id;window.__wx=wx;S.peace=1e9;pl.task={k:'move',x:wx%W+.5,y:((wx/W)|0)+.5};pl.path=null;return 'plane air '+pl.air+' nav '+pl.nav+' mvNav '+mvNav(pl)+' target water tile '+(wx%W)+','+((wx/W)|0)+' from '+pl.x.toFixed(1)+','+pl.y.toFixed(1)})()`));
  await p.evaluate(() => __boc.fast(1500));
  console.log('flew', await X(`(()=>{const pl=ents.get(window.__pl);const wx=window.__wx;return 'at '+pl.x.toFixed(1)+','+pl.y.toFixed(1)+' dist '+Math.hypot(pl.x-wx%W-.5,pl.y-((wx/W)|0)-.5).toFixed(2)+' over ter '+ter[(pl.y|0)*W+(pl.x|0)]})()`));
  console.log('hit rules', await X(`(()=>{S.peace=0;const pl=ents.get(window.__pl);const tc=blds.find(b=>b.o===0&&b.type==='tc');const o=[];for(const t of ['militia','knight','archer','rifleman','infantry','mgun','gatling','howitzer','tank','bombard','mangonel','galley','ironclad','dreadnought','biplane']){const e=mkUnit(t,1,tc.x,tc.y+12);o.push(t+':'+(canHitTarget(e,pl)?'Y':'n'));kill(e,null,true)}return o.join(' ')})()`));
  console.log('fight', await X(`(()=>{const tc=blds.find(b=>b.o===0&&b.type==='tc');const mine=units.filter(u=>u.o===0&&/infa|howi|mgun|tank|bipl/.test(u.type));mine.forEach((u,i)=>{u.x=tc.x+3+i*1.2;u.y=tc.y+10;u.path=null;u.task=null;u.home={x:u.x,y:u.y}});
    for(let k=0;k<16;k++)mkUnit(k<5?'cuirassier':k<11?'rifleman':k<13?'gatling':'biplane',1,tc.x+2+k*1.1,tc.y+17);
    document.getElementById('toasts')&&(document.getElementById('toasts').style.display='none');cam.z=1.5;centerOn(tc.x+7,tc.y+12);vis.fill(1);explored.fill(1);return mine.map(u=>u.type+' atk '+uAtk(u).toFixed(0)+' rng '+uRng(u)).join(' | ')})()`));
  for (let k = 0; k < 4; k++) { await p.evaluate(() => __boc.fast(40)); await p.waitForTimeout(250); if (k === 2 && process.argv[2]) await p.screenshot({ path: process.argv[2] }); }
  await p.evaluate(() => __boc.fast(700));
  console.log('result', await X(`'enemy left '+units.filter(u=>u.o===1&&/cuir|rifl|gatl|bipl/.test(u.type)&&Math.abs(u.y-blds.find(b=>b.o===0&&b.type==='tc').y)<30).length+' mine '+units.filter(u=>u.o===0&&/infa|howi|mgun|tank|bipl/.test(u.type)).map(u=>u.type).join(',')`));
  console.log('save/load', await X(`(()=>{const a=units.filter(u=>u.o===0).map(u=>u.type).sort().join(',');save('t84');const ok=load('t84');const b2=units.filter(u=>u.o===0).map(u=>u.type).sort().join(',');const pl=units.find(u=>u.type==='biplane');return 'same '+(a===b2)+' phase '+P[0].phase+' plane air '+(pl&&pl.air)+' upg '+JSON.stringify(P[0].upg)})()`).catch(e => 'save err ' + e.message.slice(0, 300)));
  await p.evaluate(() => __boc.fast(100));
  console.log('errors', errs.length, errs.slice(0, 4));
  await b.close();
})();
