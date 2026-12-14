/* v132: full-size Moon and Mars, the colony menu, the new colony buildings and the Astronaut. node v132.js [a|b|c|d|e]  (server on :8765) */
const { chromium } = require('playwright');
const part = process.argv[2] || 'a';
(async () => {
  const b = await chromium.launch(); const vp = part === 'b' ? { width: 390, height: 844 } : { width: 1280, height: 720 };
  const p = await b.newPage(part === 'b' ? { viewport: vp, hasTouch: true, isMobile: true } : { viewport: vp }); const errs = []; p.on('pageerror', e => errs.push(String(e.stack || e).slice(0, 400)));
  await p.goto('http://localhost:8765/?seed=' + (process.env.SEED || 7)); await p.waitForTimeout(3500);
  const X = c => p.evaluate(c => __boc.X(c), c); const run = n => p.evaluate(n => { __boc.X('paused=false'); __boc.fast(n) }, n);
  let fails = 0; const ok = (n, v, x) => { if (!v) fails++; console.log((v ? 'ok   ' : 'FAIL ') + n + (x !== undefined ? '  ' + JSON.stringify(x) : '')) };
  const start = async (o) => { await X(`newGame(Object.assign({civ:'english',map:'mainland',size:'s',rivals:1,allies:0,diff:1,peace:90,vmode:'conquest',res:'std',pop:200,seasons:0,startAge:9,space:1},${JSON.stringify(o || {})}),false);document.querySelectorAll('.screen').forEach(s=>s.hidden=true);if(!running)beginPlay();paused=false;1`); await run(100) };
  const rich = () => X(`P[0].res={food:9e4,wood:9e4,gold:9e4,stone:9e4,iron:9e3,oil:9e3,he3:0};1`);
  const put = (t, dx, dy, k = 1, o = 0, done = true) => X(`(()=>{const r=S.space.r[${k}],cx=r[0]+(r[2]>>1),cy=r[1]+(r[2]>>1);for(let rr=0;rr<9;rr++)for(let a=0;a<12;a++){const x=(cx+${dx}+Math.cos(a)*rr)|0,y=(cy+${dy}+Math.sin(a)*rr)|0;if(canPlace('${t}',x,y,${o})&&!spWhy('${t}',x,y))return mkBld('${t}',${o},x,y,${done}).id}return 0})()`);
  const unit = (t, dx, dy, k = 1, o = 0) => X(`(()=>{const r=S.space.r[${k}],s=spSpot(r[0]+(r[2]>>1)+${dx},r[1]+(r[2]>>1)+${dy},${o}),u=mkUnit('${t}',${o},s.x,s.y);u.w0=${k};return u.id})()`);
  const day = () => X(`S.space.t0=S.t;1`);

  if (part === 'a') { /* the worlds, their ground pictures and the packed save */
    for (const size of ['s', 'l']) {
      await start({ size });
      const info = JSON.parse(await X(`JSON.stringify({W,E:S.space.E,r:S.space.r})`));
      ok(size + ': Moon and Mars are as large as Earth', info.r[1][2] === info.E && info.r[2][2] === info.E && info.r[0][2] === info.E, info);
      ok(size + ': the worlds do not overlap', await X(`(()=>{const a=wld();let n=[0,0,0];for(let i=0;i<N;i++)if(a[i]<3)n[a[i]]++;return n[0]===S.space.E**2&&n[1]===n[0]&&n[2]===n[0]})()`));
      const cnt = JSON.parse(await X(`(()=>{const o={};for(let k=1;k<3;k++){const r=S.space.r[k];const c={};for(let y=r[1];y<r[1]+r[2];y++)for(let x=r[0];x<r[0]+r[2];x++){const t=resT[y*W+x];if(t)c[t]=(c[t]||0)+1}o[k]=c}return JSON.stringify([o,RT.he3,RT.ice,RT.stone,RT.gold,RT.iron])})()`));
      const [c, he, ice, st, go, ir] = cnt, area = info.E * info.E;
      ok(size + ': Helium-3 and ice on the Moon grow with its size', c[1][he] > area / 4096 * 30 && c[1][ice] > area / 4096 * 10, c[1]);
      ok(size + ': Mars has Helium-3, ice, stone, gold and iron', c[2][he] > 20 && c[2][ice] > 15 && c[2][st] > 15 && c[2][go] > 10 && c[2][ir] > 10, c[2]);
      ok(size + ': landing ground in the middle of each world is clear', await X(`[1,2].every(k=>{const r=S.space.r[k],cx=r[0]+(r[2]>>1),cy=r[1]+(r[2]>>1);for(let y=cy-3;y<=cy+3;y++)for(let x=cx-3;x<=cx+3;x++)if(ter[y*W+x]!==0||resT[y*W+x])return false;return true})`));
      ok(size + ': deposits within reach of the landing ground', await X(`[1,2].every(k=>{const r=S.space.r[k],cx=r[0]+(r[2]>>1),cy=r[1]+(r[2]>>1);let he=0,ic=0;for(let y=cy-18;y<=cy+18;y++)for(let x=cx-18;x<=cx+18;x++){if(resT[y*W+x]===RT.he3)he++;if(resT[y*W+x]===RT.ice)ic++}return he>0&&ic>0})`));
      const g0 = JSON.parse(await X(`JSON.stringify([groundCv.width,gOrg])`));
      ok(size + ': Earth has its own ground picture, small enough for a phone', g0[0] <= 4096 && g0[1] && g0[1][0] === 0 && g0[1][2] === info.E, g0);
      await X(`spView(1);1`); const g1 = JSON.parse(await X(`JSON.stringify([groundCv.width,gOrg,spGC.map(e=>e&&e.ok)])`));
      ok(size + ': the Moon gets its own when looked at', g1[0] <= 4096 && g1[0] > 1000 && g1[1][0] === info.r[1][0] && g1[2][1] === 1 && !g1[2][2], g1);
      const pix = await X(`(()=>{const g=groundCv.getContext('2d'),d=g.getImageData(groundCv.width>>1,groundCv.width>>1,1,1).data;return [d[0],d[1],d[2],d[3]]})()`);
      ok(size + ': Moon ground is painted grey', pix[3] === 255 && Math.abs(pix[0] - pix[1]) < 25 && Math.abs(pix[1] - pix[2]) < 25, pix);
      await X(`spView(2);1`); const pm = await X(`(()=>{const g=groundCv.getContext('2d'),d=g.getImageData(groundCv.width>>1,groundCv.width>>1,1,1).data;return [d[0],d[1],d[2],d[3]]})()`);
      ok(size + ': Mars ground is painted red', pm[3] === 255 && pm[0] > pm[2] + 30, pm);
      /* a ground patch lands in the right picture */
      await X(`spView(1);1`);
      const patch = await X(`(()=>{const r=S.space.r[1],x=r[0]+(r[2]>>1)+9,y=r[1]+(r[2]>>1)+9;const S2=groundCv.width/r[2],g=groundCv.getContext('2d');g.fillStyle='#f0f';g.fillRect((x-r[0])*S2,(y-r[1])*S2,S2,S2);renderGround(S.seed,[x-1,y-1,x+1,y+1]);const d=g.getImageData((x-r[0])*S2+2,(y-r[1])*S2+2,1,1).data;return [d[0],d[1],d[2]]})()`);
      ok(size + ': repainting a patch on the Moon works', !(patch[0] > 200 && patch[1] < 60 && patch[2] > 200), patch);
      await X(`spView(0);1`);
      /* save and load */
      await X(`(()=>{const r=S.space.r[1],s=spSpot(r[0]+(r[2]>>1),r[1]+(r[2]>>1),0),u=mkUnit('wbot',0,s.x,s.y);u.w0=1;mkBld('sptrack',0,(s.x|0)+3,(s.y|0)+3,true)})()`);
      const raw = await X(`JSON.stringify(saveData()).length`), okS = await X(`save('boc-slot3')`), packed = await X(`(localStorage.getItem('boc-slot3')||'').length`);
      ok(size + ': the save is written and packed small', okS === true && packed < raw / 3 && packed < 1.3e6, { raw, packed });
      const before = await X(`JSON.stringify([W,units.length,blds.length,S.space.r,ter.join('').length,Array.from(resA).reduce((a,b)=>a+b,0),Array.from(ter).reduce((a,b)=>a+b,0),Array.from(explored).reduce((a,b)=>a+b,0)])`);
      await X(`load('boc-slot3')`);
      const after = await X(`JSON.stringify([W,units.length,blds.length,S.space.r,ter.join('').length,Array.from(resA).reduce((a,b)=>a+b,0),Array.from(ter).reduce((a,b)=>a+b,0),Array.from(explored).reduce((a,b)=>a+b,0)])`);
      /* the explored count may only grow: loading looks round every unit again */ const sb = JSON.parse(before), sa = JSON.parse(after);
      ok(size + ': it loads back the same', JSON.stringify(sb.slice(0, 7)) === JSON.stringify(sa.slice(0, 7)) && sa[7] >= sb[7], [before.slice(0, 80), after.slice(0, 80)]);
      ok(size + ': the slot list can still read it', await X(`!!slotMeta('boc-slot3')&&slotMeta('boc-slot3').phase===PHASE[P[0].phase]`));
      await X(`localStorage.removeItem('boc-slot3');1`);
    }
    /* an unpacked save from before v132 still loads */
    await start();
    await X(`localStorage.setItem('boc-slot3',JSON.stringify(saveData()));1`);
    ok('an old unpacked save still loads', await X(`load('boc-slot3')`) === true && await X(`!!S.space&&units.length>0`));
    await X(`localStorage.removeItem('boc-slot3');1`);
    /* a match without space travel has one ground picture, as before */
    await start({ space: 0 });
    ok('no space: one ground picture of the whole map', await X(`gOrg===null&&groundCv.width>=W*10&&!S.space`), await X(`[groundCv.width,W]`));
    ok('rle round trip on awkward strings', await X(`['','a','aaaaa','ab~c'.replace('~','z'),'0'.repeat(5000)+'41'+'z'.repeat(37),'12345'].every(s=>rleUnpack(rlePack(s))===s)`));
  }

  if (part === 'b') { /* the menu, on a phone held upright */
    await start(); await rich();
    const wb = await unit('wbot', 0, 0);
    await X(`(()=>{const u=ents.get(${wb});for(let y=(u.y|0)-8;y<=(u.y|0)+8;y++)for(let x=(u.x|0)-8;x<=(u.x|0)+8;x++){explored[y*W+x]=1;vis[y*W+x]=1}spView(1);centerOn(u.x,u.y);sel=[u.id];panelDirty=true;lastSig='';renderPanel()})()`);
    await p.waitForTimeout(300);
    const tabs = await p.evaluate(() => [...document.querySelectorAll('#acts .tabs button')].map(e => e.textContent));
    ok('tabs are Colony, Industry, Military', tabs.join() === 'Colony,Industry,Military', tabs);
    ok('no Build… button to press first', await p.evaluate(() => !document.querySelector('[data-a="cbuild"]')));
    const want = { eco: ['hab', 'dome', 'solar', 'battery', 'reactor', 'tube', 'medbay', 'sptrack'], mil: ['spaceport', 'spbeacon', 'he3depot', 'cstore', 'regmine', 'icedrill', 'splab', 'garage', 'robotworks'], def: ['spbarracks', 'laser', 'spmissile', 'spradar', 'spwall', 'spgate', 'spjam', 'shield'] };
    for (const t of ['eco', 'mil', 'def']) {
      await p.evaluate(t => document.querySelector('[data-a="tab:' + t + '"]').click(), t); await p.waitForTimeout(250);
      const got = await p.evaluate(() => { const a = document.getElementById('acts'); return { l: [...a.querySelectorAll('[data-a^="build:"],[data-a^="lock:"]')].map(e => e.getAttribute('data-a').split(':')[1]), ch: a.clientHeight, sh: a.scrollHeight, vis: [...a.querySelectorAll('button')].every(e => { const r = e.getBoundingClientRect(); return r.bottom <= innerHeight + 1 && r.top >= 0 }) } });
      ok('Moon ' + t + ' tab lists everything', got.l.join() === want[t].join(), got.l);
      ok('Moon ' + t + ' tab needs no scrolling', got.sh <= got.ch + 2 && got.vis, [got.ch, got.sh]);
    }
    ok('every button has a picture', await X(`Object.keys(B).filter(t=>B[t].sp===2&&!B[t].hidden).every(t=>!!ICON['b_'+t])&&!!ICON.u_astro`));
    /* sideways */
    await p.setViewportSize({ width: 844, height: 390 }); await p.waitForTimeout(400); await X(`lastSig='';panelDirty=true;renderPanel();1`);
    for (const t of ['eco', 'mil', 'def']) {
      await p.evaluate(t => document.querySelector('[data-a="tab:' + t + '"]').click(), t); await p.waitForTimeout(250);
      const got = await p.evaluate(() => { const a = document.getElementById('acts'); return [a.clientHeight, a.scrollHeight] });
      ok('sideways: Moon ' + t + ' tab needs no scrolling', got[1] <= got[0] + 2, got);
    }
    await p.setViewportSize({ width: 390, height: 844 }); await p.waitForTimeout(300);
    /* Mars has the greenhouse; Earth keeps its own tabs */
    const wm = await unit('wbot', 0, 0, 2);
    await X(`(()=>{const u=ents.get(${wm});spView(2);centerOn(u.x,u.y);sel=[u.id];tab='eco';panelDirty=true;lastSig='';renderPanel()})()`); await p.waitForTimeout(250);
    ok('Mars: greenhouse is in the Colony tab', await p.evaluate(() => !!document.querySelector('[data-a="build:greenhouse"]')));
    const as = await X(`(()=>{const t=blds.find(b=>b.o===0&&b.type==='tc'),s=spSpot(t.x+6,t.y+6,0),u=mkUnit('astro',0,s.x,s.y);u.w0=0;spView(0);centerOn(u.x,u.y);sel=[u.id];tab='eco';panelDirty=true;lastSig='';renderPanel();return u.id})()`); await p.waitForTimeout(250);
    const et = await p.evaluate(() => [...document.querySelectorAll('#acts .tabs button')].map(e => e.textContent));
    ok('Earth: an Astronaut opens Economy, Military, Defense', et.join() === 'Economy,Works,Military,Defense,Decor' && await p.evaluate(() => !!document.querySelector('[data-a="build:house"]') && !document.querySelector('[data-a="build:hab"]')), et);
    await X(`(()=>{const v=units.find(u=>u.o===0&&ud(u).tag==='vil');sel=[v.id];panelDirty=true;lastSig='';renderPanel()})()`); await p.waitForTimeout(250);
    ok('Earth: a villager is unchanged', await p.evaluate(() => [...document.querySelectorAll('#acts .tabs button')].map(e => e.textContent).join() === 'Economy,Works,Military,Defense,Decor' && !!document.querySelector('[data-a="build:house"]')));
    /* drag-laying a track and a wall on the Moon through the real placing code */
    await X(`(()=>{const u=ents.get(${wb});spView(1);centerOn(u.x,u.y);sel=[u.id];panelDirty=true;lastSig='';renderPanel()})()`);
    for (const t of ['sptrack', 'spwall']) {
      const n = await X(`(()=>{const u=ents.get(${wb}),x=(u.x|0)+3,y=(u.y|0)+${t === 'spwall' ? 4 : 2};for(const q of units)if(q!==u&&Math.abs(q.x-x-3)<5&&Math.abs(q.y-y)<3){q.x-=9;q.y-=9}for(let i=0;i<6;i++){const k=y*W+x+i;if(resT[k]){resT[k]=0;block[k]=0}}placing={type:'${t}',tx:x,ty:y,ax:x,ay:y};placing.tx=x+5;confirmPlace();return blds.filter(b=>b.o===0&&b.type==='${t}').length})()`);
      ok('drag lays a line of ' + t, n === 6, n);
    }
    await X(`placing=null;1`);
    const gt = await X(`(()=>{const w=blds.filter(b=>b.type==='spwall').sort((a,b)=>a.x-b.x);for(const b of w){b.built=1;b.hp=bMaxHp(b)}const m=w[2];const t=gateTurn('spgate',m.x,m.y,0);placing={type:t,tx:m.x-1,ty:m.y};confirmPlace();const g=blds.find(b=>B[b.type].gate&&B[b.type].sp);return g?[t,g.type,g.w,g.h,blds.filter(b=>b.type==='spwall').length]:[t]})()`);
    ok('an Airlock Gate takes the place of three wall pieces', gt[1] === 'spgate' && gt[2] === 3 && gt[4] === 3, gt);
    await X(`placing=null;1`);
  }

  if (part === 'c') { /* what the buildings do */
    await start(); await rich(); await X(`(()=>{for(const k of [1,2]){const r=S.space.r[k],cx=r[0]+(r[2]>>1),cy=r[1]+(r[2]>>1);for(let y=cy-30;y<=cy+30;y++)for(let x=cx-30;x<=cx+30;x++)explored[y*W+x]=1}})();S.peace=0;1`);
    const hab = await put('hab', 0, 0), sol = await put('solar', 6, -3);
    await run(120);
    /* power */
    const ids = {}; for (const [t, dx, dy] of [['regmine', -6, -6], ['icedrill', 8, 4], ['cstore', -8, 3], ['splab', 0, 9], ['medbay', 5, 7], ['spbarracks', -6, 9], ['robotworks', 11, -8], ['spmissile', -12, -2], ['spradar', 12, 9]]) ids[t] = await put(t, dx, dy);
    ok('all nine powered buildings placed', Object.values(ids).every(Boolean), ids);
    await run(120);
    const p1 = JSON.parse(await X(`JSON.stringify(spPower(0,1))`));
    ok('one Solar Array is not enough for eleven', !p1.ok && p1.d === 10, p1);
    const before = JSON.parse(await X(`JSON.stringify([P[0].res.stone,P[0].res.gold,P[0].res.iron,spSt(0).ice[1]||0])`)); await run(200);
    const mid = JSON.parse(await X(`JSON.stringify([P[0].res.stone,P[0].res.gold,P[0].res.iron,spSt(0).ice[1]||0])`));
    ok('without power the mine and the drill stand idle', mid[0] === before[0] && mid[3] === before[3], [before, mid]);
    const rx = await put('reactor', -2, -10); await run(120);
    const p2 = JSON.parse(await X(`JSON.stringify(spPower(0,1))`));
    ok('a Reactor powers twelve and needs none itself', p2.ok && p2.rx === 12 && p2.d === 10 && p2.s === 16, p2);
    await X(`S.space.t0=S.t-250;1`); /* into the Moon's night */ await run(110);
    ok('the Reactor keeps going through the Moon night', await X(`spNight()&&spPower(0,1).ok&&spPower(0,1).s===12`), await X(`[spNight(),spPower(0,1)]`));
    await day(); await run(110);
    for (const t of ['sptrack', 'spwall', 'spbeacon']) await put(t, -3 + ['sptrack', 'spwall', 'spbeacon'].indexOf(t) * 2, -14);
    await run(110);
    ok('tracks, walls and beacons need no power', await X(`spPower(0,1).d`) === 10, await X(`spPower(0,1)`));
    /* regolith mine and ice drill */
    const r0 = JSON.parse(await X(`JSON.stringify([P[0].res.stone,P[0].res.gold,P[0].res.iron,spSt(0).ice[1]||0])`)); await run(400);
    const r1 = JSON.parse(await X(`JSON.stringify([P[0].res.stone,P[0].res.gold,P[0].res.iron,spSt(0).ice[1]||0])`));
    ok('the Regolith Mine digs stone, gold and iron', r1[0] - r0[0] > 8 && r1[1] - r0[1] > 4 && r1[2] - r0[2] > 2, [r0, r1]);
    ok('the Ice Drill brings up ice', r1[3] - r0[3] > 6, [r0[3], r1[3]]);
    await X(`spSt(0).ice[1]=299.9;1`); await run(100);
    ok('the Ice Drill stops at 300', await X(`spSt(0).ice[1]`) === 300);
    for (let i = 0; i < 3; i++) await put('regmine', -14 + i * 4, 14);
    ok('four Regolith Mines to a world, no more', await X(`blds.filter(b=>b.o===0&&b.type==='regmine').length`) === 4 && await X(`(()=>{const r=S.space.r[1],cx=r[0]+(r[2]>>1),cy=r[1]+(r[2]>>1);for(let rr=10;rr<24;rr++)for(let a=0;a<16;a++){const x=(cx+Math.cos(a)*rr)|0,y=(cy+Math.sin(a)*rr)|0;if(canPlace('dome',x,y,0))return !canPlace('regmine',x,y,0)&&/four/.test(placeWhy('regmine',x,y))}return 'nospot'})()`) === true);
    ok('but Mars may have its own', !!(await put('regmine', 4, 4, 2)));
    /* storehouse */
    ok('a Colony Storehouse lets a rocket carry 450', await X(`spHeCap(0,1)`) === 450 && await X(`spHeCap(0,2)`) === 300);
    const pad = await put('spaceport', -13, 8); await run(60);
    await X(`spSt(0).he3[1]=900;1`);
    const le = await X(`(()=>{const b=ents.get(${pad});const m=spLaunch(b,0,null,null,0,true);return [m,b.spGo&&b.spGo.he]})()`);
    ok('the rocket home takes 450 Helium-3', le[0] === '' && le[1] === 450, le);
    ok('the storehouse is a drop-off', await X(`B.cstore.drop.indexOf('he3')>=0&&B.cstore.drop.indexOf('stone')>=0`));
    /* research lab */
    const tech = await X(`(()=>{const b=blds.find(b=>b.o===0&&b.type==='tc');const t=Object.keys(TECH).find(t=>P[0].techs.indexOf(t)<0&&TECH[t].tm>=40&&!TECH[t].ph)||Object.keys(TECH).find(t=>P[0].techs.indexOf(t)<0&&TECH[t].tm>=30);b.queue=[{t,p:0.01,cost:{}}];return t})()`);
    await run(100); const withLab = await X(`(blds.find(b=>b.o===0&&b.type==='tc').queue[0]||{p:-1}).p`);
    await X(`ents.get(${ids.splab}).npw=1;ents.get(${ids.splab}).built=.5;blds.find(b=>b.o===0&&b.type==='tc').queue=[{t:'${tech}',p:0.01,cost:{}}];1`);
    await run(100); const noLab = await X(`(blds.find(b=>b.o===0&&b.type==='tc').queue[0]||{p:-1}).p`);
    await X(`ents.get(${ids.splab}).built=1;blds.find(b=>b.o===0&&b.type==='tc').queue=[];1`);
    ok('a Research Lab speeds research on Earth by a tenth', withLab > noLab * 1.07 && withLab < noLab * 1.14, [tech, withLab, noLab]);
    /* med bay */
    const tr = await unit('trooper', 6, 9), as = await unit('astro', 7, 9), wb = await unit('wbot', 7, 10);
    await X(`for(const id of [${tr},${as},${wb}])ents.get(id).hp=20;1`); await run(200);
    const hp = await X(`[${tr},${as},${wb}].map(id=>ents.get(id).hp)`);
    ok('the Med Bay heals the trooper and the astronaut, not the robot', hp[0] > 60 && hp[1] > 60 && hp[2] === 20, hp);
    const gar = await put('garage', 9, 12); await X(`ents.get(${as}).hp=20;ents.get(${wb}).hp=20;ents.get(${ids.medbay}).built=.5;1`); await run(200);
    const hp2 = await X(`[${as},${wb}].map(id=>ents.get(id).hp)`);
    ok('the Rover Garage mends the robot, not the astronaut', hp2[0] === 20 && hp2[1] > 60, hp2);
    await X(`ents.get(${ids.medbay}).built=1;1`);
    /* barracks and robot works */
    ok('Trooper Barracks trains troopers and astronauts', await X(`trainList(ents.get(${ids.spbarracks})).join()`) === 'trooper,astro');
    ok('Robot Works builds the machines', await X(`trainList(ents.get(${ids.robotworks})).join()`) === 'wbot,rover,robot,robodog', await X(`trainList(ents.get(${ids.robotworks})).join()`));
    ok('the Habitat trains astronauts too', await X(`trainList(ents.get(${hab})).indexOf('astro')`) === 1);
    ok('so does the town centre on Earth', await X(`trainList(blds.find(b=>b.o===0&&b.type==='tc')).indexOf('astro')>=0`));
    ok('the barracks houses four', await X(`spCap(0,1)`) === 8 + 10 + 4, await X(`spCap(0,1)`));
    await X(`ents.get(${hab}).queue=[{u:'rover',p:0.01,cost:{}}];ents.get(${ids.robotworks}).queue=[{u:'rover',p:0.01,cost:{}}];1`); await run(200);
    const q = await X(`[ents.get(${hab}).queue[0].p,ents.get(${ids.robotworks}).queue[0].p]`);
    ok('the Robot Works builds a third quicker', q[1] > q[0] * 1.25 && q[1] < q[0] * 1.42, q);
    await X(`ents.get(${hab}).queue=[];ents.get(${ids.robotworks}).queue=[];1`);
    const n0 = await X(`units.filter(u=>u.type==='astro'&&u.o===0).length`);
    await X(`(()=>{const b=ents.get(${ids.spbarracks});b.queue=[{u:'astro',p:U.astro.tm-.2,cost:{}}]})()`); await run(60);
    ok('an Astronaut walks out of the barracks on the Moon', await X(`units.filter(u=>u.type==='astro'&&u.o===0&&u.w0===1).length`) === n0 + 1);
    /* astronaut work rates */
    const rates = await X(`(()=>{const a=units.find(u=>u.type==='astro'&&u.o===0),w=units.find(u=>u.type==='wbot'&&u.o===0);return [gRate(a,'he3'),gRate(w,'he3'),canBuild(a),isMil(a),spRated('astro')]})()`);
    ok('an Astronaut mines faster than a Worker Robot and is no soldier', rates[0] > rates[1] * 1.4 && rates[2] && !rates[3] && rates[4], rates);
    const bt = await X(`(()=>{const r=S.space.r[1],cx=r[0]+(r[2]>>1),cy=r[1]+(r[2]>>1);const mk=(dx)=>{for(let rr=0;rr<9;rr++)for(let a=0;a<12;a++){const x=(cx+dx+Math.cos(a)*rr)|0,y=(cy-22+Math.sin(a)*rr)|0;if(canPlace('dome',x,y,0))return mkBld('dome',0,x,y,false)}};const d1=mk(-8),d2=mk(8);const a=units.find(u=>u.type==='astro'&&u.o===0&&u.w0===1),w=units.find(u=>u.type==='wbot'&&u.o===0&&u.w0===1);a.x=d1.x-.6;a.y=d1.y+1;w.x=d2.x-.6;w.y=d2.y+1;a.task={k:'build',id:d1.id,q:[]};w.task={k:'build',id:d2.id,q:[]};a.path=w.path=null;return [d1.id,d2.id]})()`);
    await run(160); const bp = await X(`[ents.get(${bt[0]}).built,ents.get(${bt[1]}).built]`);
    ok('and builds faster', bp[0] > bp[1] * 1.3 && bp[1] > 0, bp);
    ok('but is easy to kill', await X(`U.astro.hp<U.wbot.hp&&U.astro.hp<U.trooper.hp/2`));
    /* tracks, walls, gate */
    const trk = await X(`(()=>{const r=S.space.r[1],cx=r[0]+(r[2]>>1),cy=r[1]+(r[2]>>1);let n=0;for(let x=cx-10;x<cx+10;x++)if(canPlace('sptrack',x,cy+20,0)){mkBld('sptrack',0,x,cy+20,true);n++}roadSync();let m=0;for(let x=cx-10;x<cx+10;x++)if(roadM[(cy+20)*W+x]===1)m++;return [n,m]})()`);
    ok('a Paved Track is a road', trk[0] > 10 && trk[1] === trk[0], trk);
    const wl = await X(`(()=>{const r=S.space.r[1],cx=r[0]+(r[2]>>1),cy=r[1]+(r[2]>>1);let y=cy+24;for(;y<cy+60;y++){let c=1;for(let x=cx-6;x<=cx+6;x++)if(!canPlace('spwall',x,y,0)){c=0;break}if(c)break}for(let x=cx-6;x<=cx+6;x++){if(!canPlace('spwall',x,y,0))return 'blocked '+x;mkBld('spwall',0,x,y,true)}const en=P.findIndex(q=>q.i&&isEnemy(0,q.i));const w=[passXY(cx,y,0,0),passXY(cx,y,en,0)];for(let x=cx-1;x<=cx+1;x++){const e=ents.get(occ[y*W+x]);kill(e,null,true)}const g=mkBld('spgate',0,cx-1,y,true);g.g3=1;return [w,passXY(cx,y,0,0),passXY(cx,y,en,0),B.spgatev.w,B.spgatev.h,gateName(g)]})()`);
    ok('a Colony Wall stops everyone; an Airlock Gate lets its own side through', JSON.stringify(wl[0]) === '[false,false]' && wl[1] === true && wl[2] === false && wl[3] === 1 && wl[4] === 3 && wl[5] === 'b_spgate', wl);
    ok('nothing new can be built on Earth', await X(`(()=>{const t=blds.find(b=>b.o===0&&b.type==='tc');return ['regmine','icedrill','cstore','splab','reactor','medbay','spbeacon','sptrack','spbarracks','robotworks','spwall','spgate','spmissile','spradar'].every(k=>!!spWhy(k,t.x+9,t.y+9))})()`));
    /* panels do not throw and say something */
    const pn = await X(`Object.keys(B).filter(t=>B[t].sp===2&&!B[t].hidden).map(t=>{const b=blds.find(b=>b.o===0&&b.type===t&&b.built>=1);if(!b)return t+':none';sel=[b.id];lastSig='';panelDirty=true;try{renderPanel()}catch(e){return t+':'+e.message}return ''}).filter(Boolean).join()`);
    ok('every colony building opens its panel', pn.split(',').every(x => !x || /:none$/.test(x)), pn);
  }

  if (part === 'd') { /* missile battery, radar, landing beacon */
    await start(); await rich(); await X(`(()=>{for(const k of [1,2]){const r=S.space.r[k],cx=r[0]+(r[2]>>1),cy=r[1]+(r[2]>>1);for(let y=cy-30;y<=cy+30;y++)for(let x=cx-30;x<=cx+30;x++)explored[y*W+x]=1}})();S.peace=0;1`);
    const en = await X(`P.findIndex(q=>q.i&&isEnemy(0,q.i))`);
    await put('hab', 0, 0); const rx = await put('reactor', 6, -4); const mb = await put('spmissile', -5, 3); await run(120);
    ok('battery has power and nothing to shoot', await X(`!ents.get(${mb}).npw&&!(S.space.ms||[]).length`));
    const far = await unit('trooper', -5 - 22, 3, 1, en); await X(`ents.get(${far}).stance='hold';1`); await run(200);
    ok('out of range (22 tiles): no missile', await X(`!(S.space.ms||[]).length&&ents.get(${far}).hp===uMaxHp(ents.get(${far}))`));
    await X(`kill(ents.get(${far}),null,true);1`);
    const e1 = await unit('rover', -5 - 11, 3, 1, en); await X(`(()=>{const u=ents.get(${e1});u.stance='hold';u.task=null;u.hold=1})()`);
    await X(`S.peace=9e9;1`); await run(160);
    ok('ceasefire: the battery holds its fire', await X(`!(S.space.ms||[]).length`) && await X(`ents.get(${e1}).hp===uMaxHp(ents.get(${e1}))`));
    await X(`S.peace=0;1`); await run(30);
    ok('a missile is in the air', await X(`(S.space.ms||[]).length`) === 1, await X(`S.space.ms`));
    ok('it is drawn without error', await X(`(()=>{try{spView(1);render();return true}catch(e){return e.message}})()`) === true);
    await run(260);
    const h = await X(`(()=>{const u=ents.get(${e1});return u?[u.hp,uMaxHp(u)]:['dead']})()`);
    ok('the rover is hit, again and again', h[0] === 'dead' || h[0] < h[1] - 150, h);
    if (h[0] !== 'dead') await X(`kill(ents.get(${e1}),null,true);1`);
    const eb = await put('dome', -5 - 10, 10, 1, en); await X(`S.space.ms=[];ents.get(${mb}).mT=0;1`); await run(200);
    const hb = await X(`(()=>{const b=ents.get(${eb});return b?[b.hp,bMaxHp(b)]:['dead']})()`);
    ok('it hits enemy buildings too', hb[0] === 'dead' || hb[0] < hb[1] - 250, hb);
    if (hb[0] !== 'dead') await X(`kill(ents.get(${eb}),null,true);1`);
    await X(`kill(ents.get(${rx}),null,true);S.space.ms=[];1`); await run(120);
    const e2 = await unit('rover', -5 - 9, 3, 1, en); await X(`ents.get(${e2}).stance='hold';1`); await run(160);
    ok('without power it cannot fire', await X(`ents.get(${mb}).npw===1&&!(S.space.ms||[]).length`));
    await X(`kill(ents.get(${e2}),null,true);1`);
    /* an enemy battery fires on the player's units and a Shield Dome stops it */
    await put('reactor', 6, -4); await run(110);
    const emb = await put('spmissile', 0, 26, 1, en), erx = await put('reactor', 6, 30, 1, en), ehab = await put('hab', -6, 30, 1, en); await run(120);
    const mine = await unit('rover', 0, 15); await X(`ents.get(${mine}).stance='hold';ents.get(${mb}).mT=9e9;1`); await run(200);
    const mh = await X(`(()=>{const u=ents.get(${mine});return u?[u.hp,uMaxHp(u)]:['dead']})()`);
    ok('the computer\'s battery fires on the player', mh[0] === 'dead' || mh[0] < mh[1], mh);
    /* radar */
    const rd = await put('spradar', 4, 6); await run(120);
    await X(`(()=>{const r=S.space.r[1];window.__lx=r[0]+(r[2]>>1)+40.5;window.__ly=r[1]+(r[2]>>1)-40.5;explored[(__ly|0)*W+(__lx|0)]=0;const pd=blds.find(b=>b.o===${en}&&wAt(b.x,b.y)===0)||{x:5,y:5,id:0};S.space.fl.push({o:${en},k0:0,x0:pd.x+2,y0:pd.y+2,pad0:0,k1:1,x1:__lx,y1:__ly,pad1:0,cargo:[{t:'trooper'}],he:0,t0:S.t,dur:40});window.__toasts=[];const t0=toast;toast=function(m,...a){__toasts.push(String(m));return t0(m,...a)}})()`);
    await run(40);
    ok('the Radar Dish warns of an enemy rocket and shows the landing', await X(`__toasts.some(t=>/Radar on the Moon/.test(t))&&explored[(__ly|0)*W+(__lx|0)]===1&&S.space.fl[S.space.fl.length-1].rd===1`), await X(`__toasts.slice(-3)`));
    ok('our own rockets raise no alarm', await X(`(()=>{__toasts.length=0;S.space.fl.push({o:0,k0:0,x0:5,y0:5,pad0:0,k1:1,x1:__lx,y1:__ly+3,pad1:0,cargo:[],he:1,t0:S.t,dur:40});return true})()`) && (await run(40), await X(`!__toasts.some(t=>/Radar/.test(t))`)));
    ok('the dish sees a long way', await X(`B.spradar.los>=16`));
    /* the computer's radar sends its guard */
    const erd = await put('spradar', 0, 34, 1, en); const g1 = await unit('trooper', -3, 33, 1, en); await run(110);
    await X(`S.space.fl.push({o:0,k0:0,x0:5,y0:5,pad0:0,k1:1,x1:__lx,y1:__ly,pad1:0,cargo:[{t:'trooper'}],he:0,t0:S.t,dur:60});1`); await run(30);
    ok('the computer\'s guard marches on the landing', await X(`(()=>{const u=ents.get(${g1});return !!u&&!!u.task&&u.task.k==='amove'&&Math.abs(u.task.x-__lx)<1})()`), await X(`ents.get(${g1})&&ents.get(${g1}).task`));
    /* beacon */
    await start(); await rich(); await X(`(()=>{for(const k of [1,2]){const r=S.space.r[k],cx=r[0]+(r[2]>>1),cy=r[1]+(r[2]>>1);for(let y=cy-30;y<=cy+30;y++)for(let x=cx-30;x<=cx+30;x++)explored[y*W+x]=1}})();S.peace=0;1`);
    ok('no pad, no beacon: the rocket has to be told where to land', await X(`spDest(0,1)`) === null);
    const bc = await put('spbeacon', 10, 10);
    const d = await X(`spDest(0,1)`);
    ok('a Landing Beacon gives rockets a landing', d && d.bcn === bc && !d.pad, d);
    const pd = await X(`(()=>{const t=blds.find(b=>b.o===0&&b.type==='tc');for(let rr=5;rr<20;rr++)for(let a=0;a<16;a++){const x=(t.x+Math.cos(a)*rr)|0,y=(t.y+Math.sin(a)*rr)|0;if(canPlace('spaceport',x,y,0)){const b=mkBld('spaceport',0,x,y,true);const s=spSpot(b.x+1,b.y+5,0);for(const t of ['astro','trooper']){const u=mkUnit(t,0,s.x,s.y);u.gar=b.id;b.gar.push(u.id)}return b.id}}return 0})()`);
    await X(`(()=>{sel=[${pd}];lastSig='';panelDirty=true;renderPanel();const el=document.querySelector('[data-a="v120:splaunch.1"]');el.click()})()`);
    ok('Launch goes straight off, with no landing to choose', await X(`!!ents.get(${pd}).spGo&&!aim120`), await X(`[ents.get(${pd}).spGo,aim120]`));
    await X(`S.space.fl.forEach(f=>f.dur=8);1`); await run(120); await X(`S.space.fl.forEach(f=>{f.dur=Math.min(f.dur,8)});1`); await run(200);
    const land = await X(`(()=>{const b=ents.get(${bc});return units.filter(u=>u.o===0&&u.w0===1).map(u=>[u.type,Math.round(Math.hypot(u.x-b.x,u.y-b.y))])})()`);
    ok('the Astronaut and the trooper come down beside the beacon', land.length === 2 && land.every(l => l[1] <= 5), land);
    ok('a beacon halves the landing guns\' chance', await X(`(()=>{const b=ents.get(${bc});return spBcnNear(0,b.x+.5,b.y+2.5)&&!spBcnNear(0,b.x+12,b.y)&&!spBcnNear(1,b.x+.5,b.y+2.5)})()`));
    const fl = await X(`(()=>{const b=ents.get(${bc}),en=P.findIndex(q=>q.i&&isEnemy(0,q.i));const s=spSpot(b.x+4,b.y+6,en);const l=mkBld('laser',en,s.x|0,s.y|0,true);l.npw=0;let a=0,c=0;const r0=Math.random;let i=0;Math.random=()=>((i++)%100)/100;const e0=spEscape;spEscape=()=>0;for(let j=0;j<100;j++){if(spFlakHit({o:0,cargo:[],k1:1},b.x+.5,b.y+2.5))a++;if(spFlakHit({o:0,cargo:[],k1:1},l.x+3.5,l.y+5.5))c++}Math.random=r0;spEscape=e0;return [spFlakN(0,b.x+.5,b.y+2.5),a,c]})()`);
    ok('measured: about 22 in 100 beside the beacon, 45 away from it', fl[0] === 1 && fl[1] >= 20 && fl[1] <= 25 && (fl[2] === 0 || (fl[2] >= 43 && fl[2] <= 47)), fl);
  }

  if (part === 'e') { /* the computer builds and uses the new things; a long game stays sound */
    await start({ rivals: 2, diff: 2, startAge: 9 });
    await X(`for(const p of P)if(p.ai){p.res={food:3e4,wood:3e4,gold:3e4,stone:3e4,iron:9e3,oil:9e3,he3:0}}1`);
    let seen = {}, col = 0;
    for (let i = 0; i < 110; i++) {
      await run(600); await X(`for(const p of P)if(p.ai){for(const k of ['food','wood','gold','stone'])p.res[k]=Math.max(p.res[k],2e4);p.res.oil=Math.max(p.res.oil||0,3000)}S.space.fl.forEach(f=>{if(S.t-f.t0>4)f.dur=Math.min(f.dur,S.t-f.t0+3)});1`);
      const s = JSON.parse(await X(`(()=>{const o={};for(const b of blds)if(b.o>0&&B[b.type].sp===2&&wAt(b.x,b.y)>0)o[b.type]=(o[b.type]||0)+(b.built>=1?1:0);return JSON.stringify({o,as:units.filter(u=>u.o>0&&u.type==='astro').length,ms:(S.space.ms||[]).length,t:Math.round(S.t)})})()`));
      Object.assign(seen, s.o); col = Math.max(col, s.as);
      if (i % 10 === 9) console.log('  t', s.t, JSON.stringify(s.o), 'astronauts', s.as);
      if (['regmine', 'spbarracks', 'icedrill', 'medbay', 'spmissile', 'spradar', 'reactor', 'robotworks', 'splab', 'cstore', 'spbeacon', 'sptrack'].every(t => seen[t] > 0) && col > 0) break;
    }
    for (const t of ['regmine', 'spbarracks', 'icedrill', 'medbay', 'spmissile', 'spradar', 'reactor', 'robotworks', 'splab', 'cstore', 'spbeacon', 'sptrack']) ok('the computer built a ' + t, seen[t] > 0, seen[t]);
    ok('the computer trained an Astronaut', col > 0, col);
    ok('no numbers went bad', await X(`P.every(p=>Object.values(p.res).every(v=>isFinite(v)&&v>=-1e-6))&&units.every(u=>isFinite(u.x)&&isFinite(u.y)&&isFinite(u.hp))&&blds.every(b=>isFinite(b.hp))`));
    ok('nobody strayed between the worlds', await X(`units.every(u=>u.gar||wAt(u.x,u.y)===u.w0)`), await X(`units.filter(u=>!u.gar&&wAt(u.x,u.y)!==u.w0).map(u=>[u.type,u.o,u.x|0,u.y|0,u.w0]).slice(0,5)`));
    ok('the computer has troops off Earth from the new buildings or the Habitat', await X(`units.some(u=>u.o>0&&u.w0>0&&isMil(u))`));
    ok('save and load in the middle of it', await X(`save('boc-slot3')&&load('boc-slot3')`) === true && (await run(200), await X(`units.length>0&&!!S.space`)));
    await X(`localStorage.removeItem('boc-slot3');1`);
  }
  if (errs.length) { fails++; console.log('PAGE ERRORS', errs.slice(0, 4)) }
  console.log(fails ? 'FAILS ' + fails : 'ALL OK'); await b.close(); process.exit(fails ? 1 : 0);
})();
