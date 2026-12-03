// usage: node era.js  -- walks a player through every age: unit/building conversion, train lists, build menu, names
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 844, height: 390 } });
  const errs = [];
  p.on('pageerror', e => errs.push((e.stack || String(e)).slice(0, 300)));
  await p.goto('http://localhost:8765/');
  await p.waitForTimeout(1500);
  const X = c => p.evaluate(c => __boc.X(c), c);
  await X(`newGame({civ:'english',map:'coast',size:'s',rivals:1,diff:1,peace:0,vmode:'conquest',res:'high',pop:200,seasons:0},false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay()`);
  await p.waitForTimeout(1000);
  console.log('setup', await X(`(()=>{S.peace=1e9;const p=P[0];p.phase=3;recomputeMods(p);const tc=blds.find(b=>b.o===0&&b.type==='tc');
    for(const [t,dx,dy] of [['range',6,0],['workshop',6,4],['smith',-5,0],['temple',-5,4],['market',0,-5],['barracks',6,-4],['stable',-5,-4],['castle',-10,0],['sentry',-2,-2],['outpost',-2,6],['tower',5,8],['palisade',8,8],['palisade',9,8],['pgate',10,8],['wall',12,8],['factory',10,-5],['airfield',14,-5]])mkBld(t,0,tc.x+dx,tc.y+dy,true);
    let k=0;for(const t of ['militia','longsword','champ','spear','halberd','archer','xbow','longbow','scout','paladin','knight','ram','treb','mangonel','monk','h_english','arquebus','villager'])mkUnit(t,0,tc.x+1+(k++%9)*.9,tc.y+10+((k/9)|0));
    let wi=-1,wd=1e9;for(let q=W*3;q<W*(H-3);q++){const x=q%W;if(x<3||x>W-4)continue;let ok=1;for(let dy=-1;dy<=1&&ok;dy++)for(let dx=-1;dx<=1;dx++)if(ter[q+dy*W+dx]!==1){ok=0;break}if(ok){const d=Math.hypot(x-tc.x,((q/W)|0)-tc.y);if(d<wd){wd=d;wi=q}}}
    if(wi>=0){mkUnit('galley',0,wi%W+.5,((wi/W)|0)+.5);mkUnit('fireship',0,wi%W+1.5,((wi/W)|0)+.5);mkUnit('fishboat',0,wi%W-.5,((wi/W)|0)+.5);mkBld('dock',0,wi%W,((wi/W)|0)-1,true)}return 'ok water '+wi})()`));
  for (let ph = 3; ph <= 9; ph++) {
    await X(`P[0].phase=${ph};recomputeMods(P[0]);for(const r of R4)P[0].res[r]=9000`);
    await p.evaluate(() => __boc.fast(45));
    console.log('\n== ' + await X(`PHASE[P[0].phase]`));
    console.log(' units:', await X(`(()=>{const c={};for(const u of units)if(u.o===0)c[u.type]=(c[u.type]||0)+1;return Object.entries(c).map(e=>e[0]+(e[1]>1?'x'+e[1]:'')).join(' ')})()`));
    console.log(' bldgs:', await X(`[...new Set(blds.filter(b=>b.o===0).map(b=>b.type+'='+B[b.type].n))].join(', ')`));
    console.log(' train:', await X(`['tc','barracks','range','stable','workshop','castle','dock','factory','airfield','market','temple'].map(t=>{const b=blds.find(x=>x.o===0&&x.type===t);return b?t+'['+trainList(b).map(u=>u+(unitOk(P[0],u,b)?'':'(locked)')).join(',')+']':''}).join(' ')`));
    console.log(' menu :', await X(`Object.keys(BUILD_TABS).map(k=>k+':'+BUILD_TABS[k].filter(t=>!(B[t].out&&P[0].phase>=B[t].out)&&B[t].ph<=P[0].phase).join(',')).join(' | ')`));
    console.log(' names:', await X(`['villager','monk','trader','king','spy'].map(t=>U[t].n).join(', ')+' | techs '+P[0].techs.filter(t=>TECH[t].upg).join(',')`));
  }
  // real UI: open the build menu with a worker selected and train from the barracks
  console.log('\nui', await X(`(()=>{const v=units.find(u=>u.o===0&&u.type==='villager');sel=[v.id];renderPanel();const n=document.querySelectorAll('#panel .ab').length;const bk=blds.find(b=>b.o===0&&b.type==='barracks');sel=[bk.id];renderPanel();const names=[...document.querySelectorAll('#panel .ab .nm')].map(e=>e.textContent).join(',');return 'villager buttons '+n+' | barracks buttons: '+names})()`).catch(e => 'ui err ' + e.message.slice(0, 200)));
  console.log('save/load', await X(`(()=>{const a=units.filter(u=>u.o===0).map(u=>u.type).sort().join(',');save('t89');load('t89');const b2=units.filter(u=>u.o===0).map(u=>u.type).sort().join(',');return 'same '+(a===b2)+' names '+B.castle.n+'/'+U.villager.n})()`).catch(e => 'save err ' + e.message.slice(0, 300)));
  await p.evaluate(() => __boc.fast(200));
  console.log('errors', errs.length, errs.slice(0, 4));
  await b.close();
})();
