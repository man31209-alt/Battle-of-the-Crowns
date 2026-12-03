// usage: node ww.js [shot.png]  -- Modern smoke test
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
  console.log('setup', await X(`(()=>{const p=P[0];p.phase=8;for(const t of ['t_musket','t_rifle','t_infantry','t_assault','t_artillery','t_howitzer','t_mtank','t_fighter','smokeless','trenches','massprod','tractors','railways','jointstock','banking','rifling','steam','assembly','bastion','reaper','enclosure','fertilizer','herbal','hospitals'])p.techs.push(t);p.upg={arquebus:'musketeer',musketeer:'rifleman',rifleman:'infantry',infantry:'smg',fieldgun:'artillery',artillery:'howitzer',tank:'mtank',biplane:'fighter'};recomputeMods(p);for(const r of R4)p.res[r]=50000;const tc=blds.find(b=>b.o===0&&b.type==='tc');
    for(const [t,dx,dy] of [['range',6,0],['workshop',6,4],['smith',-5,0],['temple',-5,4],['market',0,-5],['barracks',6,-4],['stable',-5,-4],['house',10,0],['house',10,3],['tower',-2,-2],['tower',-2,6],['castle',-10,0],['tower',5,8],['tower',8,8],['tower',-3,9],['factory',10,-5],['tower',12,8],['airfield',14,-5],['tower',14,8],['tower',16,8],['tower',18,8],['tower',20,8]])mkBld(t,0,tc.x+dx,tc.y+dy,true);
    for(let k=0;k<3;k++){const q=freeAround(tc);mkUnit('smg',0,q.x,q.y)}{const q=freeAround(tc);mkUnit('mtank',0,q.x,q.y);mkUnit('fighter',0,q.x+1,q.y);mkUnit('howitzer',0,q.x+2,q.y)}
    const ok=techOk(p,'modern');tc.queue.push({t:'modern',p:0});return 'techOk '+ok+' ready '+phaseReady(p,'modern')+' count '+phaseCount(p,8)})()`));
  await p.evaluate(() => __boc.fast(4000));
  console.log('phase', await X(`P[0].phase+' '+PHASE[P[0].phase]+' bhp '+P[0].m.bhp.toFixed(2)`));
  console.log('queue', await X(`(()=>{const p=P[0];const g=t=>blds.find(b=>b.o===0&&b.type===t);const r=g('range'),w=g('workshop'),f=g('factory'),a=g('airfield'),tc=g('tc');const out=['t_modinf','t_mbt','t_jet','t_rocket','guided','composite','nuclear','greenrev','computers'].map(t=>t+':'+techOk(p,t)).join(' ');
    r.queue.push({t:'t_modinf',p:0});f.queue.push({t:'t_mbt',p:0});a.queue.push({t:'t_jet',p:0});a.queue.push({u:'heli',p:0,n:1});w.queue.push({t:'t_rocket',p:0});const rd=mkBld('sam',0,tc.x+4,tc.y+13,true);
    return out+' | airfield '+trainList(a)+' sam '+JSON.stringify(B.sam.arr)})()`));
  await p.evaluate(() => __boc.fast(4200));
  console.log('after', await X(`(()=>{const c={};for(const u of units)if(u.o===0&&U[u.type].ph>=8)c[u.type]=(c[u.type]||0)+1;const g=t=>blds.find(b=>b.o===0&&b.type===t);return JSON.stringify(c)+' range '+trainList(g('range'))+' factory '+trainList(g('factory'))+' airfield '+trainList(g('airfield'))})()`));
  console.log('hit rules vs jet', await X(`(()=>{const pl=units.find(u=>u.o===0&&u.type==='jet');const tc=blds.find(b=>b.o===0&&b.type==='tc');const o=[];for(const t of ['marine','mbt','rocket','heli','jet','destroyer','dreadnought']){const e=mkUnit(t,1,tc.x,tc.y+12);o.push(t+':'+(canHitTarget(e,pl)?'Y':'n'));kill(e,null,true)}return o.join(' ')})()`));
  console.log('fight', await X(`(()=>{const tc=blds.find(b=>b.o===0&&b.type==='tc');const mine=units.filter(u=>u.o===0&&U[u.type].ph>=9);mine.forEach((u,i)=>{u.x=tc.x+3+i*1.3;u.y=tc.y+10;u.path=null;u.task=null;u.home={x:u.x,y:u.y}});
    for(let k=0;k<16;k++)mkUnit(k<4?'mtank':k<10?'smg':k<12?'aagun':'fighter',1,tc.x+2+k*1.1,tc.y+17);const eb=mkBld('tower',1,tc.x+8,tc.y+21,true);window.__eb=eb.id;const bm=mine.find(u=>u.type==='heli');if(bm)bm.task={k:'atk',id:eb.id};
    document.getElementById('toasts')&&(document.getElementById('toasts').style.display='none');cam.z=1.5;centerOn(tc.x+7,tc.y+12);vis.fill(1);explored.fill(1);return mine.map(u=>u.type+' atk '+uAtk(u).toFixed(0)+' rng '+uRng(u)).join(' | ')})()`));
  for (let k = 0; k < 4; k++) { await p.evaluate(() => __boc.fast(40)); await p.waitForTimeout(250); if (k === 2 && process.argv[2]) await p.screenshot({ path: process.argv[2] }); }
  await p.evaluate(() => __boc.fast(900));
  console.log('result', await X(`'enemy left '+units.filter(u=>u.o===1&&/mtank|smg|aagun|fighter/.test(u.type)&&Math.abs(u.y-blds.find(b=>b.o===0&&b.type==='tc').y)<30).length+' tower '+(ents.get(window.__eb)?'hp '+Math.round(ents.get(window.__eb).hp):'destroyed')+' mine '+units.filter(u=>u.o===0&&U[u.type].ph>=9).map(u=>u.type).join(',')`));
  console.log('sam', await X(`'enemy aircraft left '+units.filter(u=>u.o===1&&u.air).length`));console.log('sub', await X(`(()=>{const s=mkUnit('submarine',0,1,1),d=mkUnit('dreadnought',1,2,2);const r='sub vs dreadnought dmg '+dmgTo(uAtk(s),'p',U.submarine.bon,d).toFixed(0)+' of '+uMaxHp(d);kill(s,null,true);kill(d,null,true);return r})()`).catch(e => 'sub err ' + e.message.slice(0, 200)));
  console.log('save/load', await X(`(()=>{const a=units.filter(u=>u.o===0).map(u=>u.type).sort().join(',');save('t86');const ok=load('t86');const b2=units.filter(u=>u.o===0).map(u=>u.type).sort().join(',');return 'same '+(a===b2)+' phase '+P[0].phase+' upg '+JSON.stringify(P[0].upg)})()`).catch(e => 'save err ' + e.message.slice(0, 300)));
  await p.evaluate(() => __boc.fast(100));
  console.log('errors', errs.length, errs.slice(0, 4));
  await b.close();
})();
