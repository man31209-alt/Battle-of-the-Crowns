const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();const p = await b.newPage({ viewport: { width: 844, height: 390 }, deviceScaleFactor: 2 });
  const errs = [];p.on('pageerror', e => errs.push(String(e.stack||e).slice(0, 300)));
  await p.goto('http://localhost:8765/');await p.waitForTimeout(1500);
  const X = c => p.evaluate(c => __boc.X(c), c).catch(e=>'EVAL '+e.message.slice(0,300));
  await X(`newGame({civ:'${process.argv[2]||'english'}',map:'steppe',size:'m',rivals:1,diff:0,peace:0,vmode:'conquest',res:'high',pop:300,seasons:0},false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay()`);
  await p.waitForTimeout(1000);
  console.log(await X(`(()=>{S.peace=1e9;const tc=blds.find(b=>b.o===0&&b.type==='tc');const h=mkUnit(CIVS[P[0].civ].hero,0,tc.x+5,tc.y+5);h.hp=uMaxHp(h);window.__h=h.id;const cs=mkBld('castle',0,tc.x+8,tc.y-6,true);window.__cs=cs.id;const out=[];
    for(const ph of [2,4,6,8,9]){P[0].phase=ph;recomputeMods(P[0]);eraTick();out.push(ph+':'+U[h.type].n+' hp'+uMaxHp(h)+' atk'+Math.round(uAtk(h))+' rng'+uRng(h)+' art '+unitArtName(h)[0]+' train '+trainList(cs).join('/'))}
    const hw=mkUnit('howitzer',0,tc.x+6,tc.y+6);P[0].phase=8;eraTick();const a=hw.type;P[0].phase=9;P[0]._era=8;eraTick();out.push('howitzer '+a+'>'+hw.type+' techs spg '+P[0].techs.includes('t_spg'));
    return out.join('\\n')})()`));
  // planes: damaged fighter flies home to airfield and repairs
  console.log(await X(`(()=>{S.peace=0;const tc=blds.find(b=>b.o===0&&b.type==='tc');const af=mkBld('airfield',0,tc.x-8,tc.y+6,true);const f=mkUnit('fighter',0,tc.x+10,tc.y+10);f.hp=uMaxHp(f)*.2;window.__f=f.id;const e=mkUnit('villager',1,tc.x+34,tc.y+10);f.task={k:'atk',id:e.id};return 'hp '+f.hp+'/'+uMaxHp(f)})()`));
  await p.evaluate(n => __boc.fast(n), 30);
  console.log('  t+100', await X(`(()=>{const f=ents.get(__f);return f?JSON.stringify({hp:f.hp|0,rtb:f.rtb,task:f.task&&f.task.k,x:f.x|0}):'dead'})()`));
  await p.evaluate(n => __boc.fast(n), 500);
  console.log('  t+600', await X(`(()=>{const f=ents.get(__f);return f?JSON.stringify({hp:f.hp|0,mx:uMaxHp(f),rtb:f.rtb,task:f.task&&f.task.k,x:f.x|0}):'dead'})()`));
  // townsfolk + hero screenshot
  await X(`(()=>{const h=ents.get(__h);document.getElementById('toasts').style.display='none';cam.z=1.6;centerOn(h.x,h.y);sel=[h.id];panelDirty=true;vis.fill(1)})()`);
  await p.evaluate(n => __boc.fast(n), 3);await p.waitForTimeout(600);await p.screenshot({ path: 'v91_hero.png' });
  console.log('save/load', await X(`(()=>{save('t91');load('t91');return units.length})()`));
  console.log('errors', errs.length, errs.slice(0, 3));await b.close();
})();
