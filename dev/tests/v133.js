/* v133: University, Embassy, the Volcano map, herds that move with the seasons. node v133.js [a|b|c|d|e]  (server on :8765) */
const { chromium } = require('playwright');
const part = process.argv[2] || 'a';
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); const errs = []; p.on('pageerror', e => errs.push(String(e.stack || e).slice(0, 400)));
  await p.goto('http://localhost:8765/'); await p.waitForTimeout(3500);
  const X = c => p.evaluate(c => __boc.X(c), c); const run = n => p.evaluate(n => { __boc.X('paused=false'); __boc.fast(n) }, n);
  let fails = 0; const ok = (n, v, x) => { if (!v) fails++; console.log((v ? 'ok   ' : 'FAIL ') + n + (x !== undefined ? '  ' + JSON.stringify(x) : '')) };
  const start = async (o) => { await X(`newGame(Object.assign({civ:'english',map:'mainland',size:'s',rivals:1,allies:0,diff:1,peace:90,vmode:'conquest',res:'std',pop:200,seasons:0,startAge:2},${JSON.stringify(o || {})}),false);document.querySelectorAll('.screen').forEach(s=>s.hidden=true);if(!running)beginPlay();paused=false;1`); await run(100) };
  const rich = (o = 0) => X(`P[${o}].res=Object.assign(P[${o}].res,{food:9e4,wood:9e4,gold:9e4,stone:9e4});1`);
  const near = (t, o = 0, done = true, ox = 6, oy = 6) => X(`(()=>{const tc=blds.find(b=>b.o===${o}&&b.type==='tc');for(let r=0;r<14;r++)for(let a=0;a<16;a++){const x=(tc.x+${ox}+Math.cos(a)*r)|0,y=(tc.y+${oy}+Math.sin(a)*r)|0;if(canPlace('${t}',x,y,${o},true)){const b=mkBld('${t}',${o},x,y,${done});if(${done})b.hp=bMaxHp(b);return b.id}}return 0})()`);

  if (part === 'a') { /* the volcano */
    for (const size of ['s', 'm', 'l']) {
      await start({ map: 'volcano', size, rivals: 3 });
      const v = JSON.parse(await X(`JSON.stringify({W,vol:S.v133.vol,mid:ter[(H>>1)*W+(W>>1)],tcs:blds.filter(b=>b.type==='tc').map(b=>Math.round(Math.hypot(b.x+2-W/2,b.y+2-H/2)))})`));
      ok(size + ': a rock mountain stands in the middle and the game knows it', v.mid === 4 && v.vol && v.vol.r >= 3, { W: v.W, r: v.vol && v.vol.r });
      ok(size + ': every town starts outside its reach', v.tcs.every(d => d > v.vol.r + 14), v.tcs);
      const ring = JSON.parse(await X(`(()=>{const o=S.v133.vol,c={};for(let y=0;y<H;y++)for(let x=0;x<W;x++){const d=Math.hypot(x+.5-o.x,y+.5-o.y);if(d<o.r+10&&resT[y*W+x])c[resT[y*W+x]]=(c[resT[y*W+x]]||0)+1}return JSON.stringify(c)})()`));
      ok(size + ': gold, stone and iron lie round the mountain', ring[2] >= 10 && ring[3] >= 10 && ring[6] >= 3, ring);
    }
    /* an eruption */
    await rich(); await rich(1);
    const ids = JSON.parse(await X(`(()=>{const o=S.v133.vol;for(let i=0;i<N;i++)explored[i]=1;const out={u:[],ai:[]};let k=0;for(let a=0;a<6.28&&k<10;a+=.35){const x=o.x+Math.cos(a)*(o.r+4),y=o.y+Math.sin(a)*(o.r+4);if(!passXY(x|0,y|0,0,false)||resT[(y|0)*W+(x|0)])continue;const u=mkUnit('spear',k%2?1:0,x,y);(k%2?out.ai:out.u).push(u.id);k++}let n=0;for(let a=0;a<6.28;a+=.2){const x=(o.x+Math.cos(a)*(o.r+5))|0,y=(o.y+Math.sin(a)*(o.r+5))|0;if(canPlace('house',x,y,0,true)){const b=mkBld('house',0,x,y,true);b.hp=bMaxHp(b);n++}}out.houses=n;out.hp=blds.filter(b=>b.o===0&&b.type==='house').reduce((s,b)=>s+b.hp,0);S.v133.vol.next=S.t+34;return JSON.stringify(out)})()`));
    ok('test pieces placed round the mountain', ids.u.length >= 3 && ids.ai.length >= 3 && ids.houses >= 6, ids);
    await run(120);
    ok('it rumbles half a minute before', await X(`S.v133.vol.warn===1&&!S.v133.vol.until`));
    await run(200);
    const far = JSON.parse(await X(`(()=>{const o=S.v133.vol;return JSON.stringify(${JSON.stringify(ids.ai)}.map(id=>{const u=ents.get(id);return u?Math.round(Math.hypot(u.x-o.x,u.y-o.y)-o.r):-1}))})()`));
    ok('the computer\'s soldiers move away during the warning', far.filter(d => d > 8).length >= far.length - 1, far);
    await run(500);
    ok('it erupts and rock flies', await X(`S.v133.vol.until>0&&S.v133.vol.n===1`), await X(`S.v133.vol.b.length`));
    /* save in the middle of it */
    const sv = await X(`(()=>{const d=JSON.parse(JSON.stringify(saveData()));window.__sv=d;return JSON.stringify(S.v133.vol).length})()`);
    await run(500);
    const after = JSON.parse(await X(`(()=>{const o=S.v133.vol;return JSON.stringify({until:o.until,warn:o.warn,next:Math.round(o.next-S.t),left:${JSON.stringify(ids.u)}.filter(id=>ents.get(id)&&!ents.get(id).dead).length,hurt:${JSON.stringify(ids.u)}.filter(id=>{const u=ents.get(id);return !u||u.dead||u.hp<uMaxHp(u)}).length,hp:blds.filter(b=>b.o===0&&b.type==='house').reduce((s,b)=>s+b.hp,0)})})()`));
    ok('it stops, and the next one is minutes away', !after.until && !after.warn && after.next > 250, after);
    ok('soldiers who stayed were hit, and houses damaged', after.hurt >= 1 && after.hp < ids.hp, { hurt: after.hurt, hpBefore: ids.hp, hpAfter: after.hp });
    ok('loading the save brings the eruption back', await X(`(()=>{loadData(window.__sv);return !!(S.v133&&S.v133.vol&&S.v133.vol.until>0)})()`), sv);
    await run(600);
    ok('and it runs on to its end after loading', await X(`!S.v133.vol.until&&S.v133.vol.next>S.t`));
    /* other maps have none */
    await start({ map: 'mainland' });
    ok('no volcano on other maps', await X(`S.v133.vol===null`));
  }

  if (part === 'b') { /* University */
    await start({}); await rich();
    const T = await X(`(()=>{const sm=blds.find(b=>b.o===0&&B[b.type].tech&&B[b.type].tech.some(t=>techOk(P[0],t)));if(!sm)return '';window.__b=sm.id;return JSON.stringify(B[sm.type].tech.filter(t=>techOk(P[0],t)).slice(0,3))})()`);
    ok('a building with research to do', !!T, T); const ts = JSON.parse(T);
    const time = async (t) => { await X(`(()=>{const b=ents.get(window.__b);b.queue=[{t:'${t}',p:0}];window.__t0=S.t;1})()`); for (let i = 0; i < 400; i++) { await run(20); if (await X(`P[0].techs.indexOf('${t}')>=0`)) break } return await X(`S.t-window.__t0`) };
    const t1 = await time(ts[0]); const base = await X(`TECH['${ts[0]}'].tm`);
    ok('without a University research takes its usual time', Math.abs(t1 - base) < 2.5, { t1, base });
    ok('University is in the Economy menu from the City age', await X(`BUILD_TABS.eco.indexOf('univ')>=0&&B.univ.ph===2`));
    ok('University built', !!(await near('univ')));
    await run(30);
    const t2 = await time(ts[1]); const base2 = await X(`TECH['${ts[1]}'].tm`);
    ok('with one it is 30% faster', Math.abs(t2 - base2 / 1.3) < 2.5, { t2, want: base2 / 1.3 });
    if (ts[2]) {
      await near('barracks', 0, true, -7, 6); await run(20);
      const r = JSON.parse(await X(`(()=>{const b=blds.find(b=>b.o===0&&b.type==='barracks')||blds.find(b=>b.o===0&&trainList(b).length&&b.type!=='tc');const tl=trainList(b);b.queue=[{u:tl[0],p:0,n:40},{t:'${ts[2]}',p:0}];window.__b2=b.id;return JSON.stringify([b.type,tl[0]])})()`));
      for (let i = 0; i < 300; i++) { await run(20); if (await X(`P[0].techs.indexOf('${ts[2]}')>=0`)) break }
      ok('a building goes on researching while it trains', await X(`P[0].techs.indexOf('${ts[2]}')>=0&&ents.get(window.__b2).queue.every(q=>!q.t)`), r);
    }
    /* the computer */
    await start({ diff: 2, peace: 600 }); await rich(1);
    for (let i = 0; i < 40; i++) { await rich(1); await run(200); if (await X(`blds.some(b=>b.o===1&&b.type==='univ'&&b.built>=1)`)) break }
    ok('the computer builds a University', await X(`blds.some(b=>b.o===1&&b.type==='univ'&&b.built>=1)`), await X(`S.t|0`));
    ok('only one', await X(`blds.filter(b=>b.o===1&&b.type==='univ').length===1`));
  }

  if (part === 'c') { /* Embassy */
    await start({ rivals: 2, allies: 1, startAge: 2, peace: 900 }); await rich();
    const al = JSON.parse(await X(`JSON.stringify(P.map(p=>[p.i,p.team,myTeam(p.i)]))`));
    const ally = al.find(a => a[0] && a[2]), foe = al.find(a => a[0] && !a[2]);
    ok('one ally and one enemy', !!ally && !!foe, al); const A = ally[0], F = foe[0];
    ok('Embassy is in the Economy menu from the Town age', await X(`BUILD_TABS.eco.indexOf('embassy')>=0&&B.embassy.ph===1`));
    ok('it cannot go in your own town', await X(`(()=>{const tc=blds.find(b=>b.o===0&&b.type==='tc');for(let r=3;r<9;r++){const x=tc.x+r,y=tc.y+5;if(canPlace('house',x,y,0)){return [canPlace('embassy',x,y,0),v120Why('embassy',x,y)]}}return 0})()`).then(r => r && r[0] === false && /ally's Town Centre/.test(r[1])));
    ok('nor in an enemy town', (await near('embassy', F).catch(() => 0), await X(`(()=>{const tc=blds.find(b=>b.o===${F}&&b.type==='tc');for(let r=5;r<10;r++){const x=tc.x+r,y=tc.y+5;if(canPlace('house',x,y,${F}))return canPlace('embassy',x,y,0)}return 'nospot'})()`)) === false);
    const tr0 = await X(`embTrade(0)`);
    const eid = await X(`(()=>{const tc=blds.find(b=>b.o===${A}&&b.type==='tc');for(let r=0;r<12;r++)for(let a=0;a<16;a++){const x=(tc.x+6+Math.cos(a)*r)|0,y=(tc.y+6+Math.sin(a)*r)|0;explored[y*W+x]=1;explored[y*W+x+1]=1;explored[(y+1)*W+x]=1;explored[(y+1)*W+x+1]=1;if(canPlace('embassy',x,y,0,true)){const b=mkBld('embassy',0,x,y,true);b.hp=bMaxHp(b);return b.id}}return 0})()`);
    ok('it can go in an ally\'s town', !!eid);
    await run(40);
    ok('trade pays 10% more', tr0 === 1 && Math.abs(await X(`embTrade(0)`) - 1.1) < 1e-9, await X(`embTrade(0)`));
    ok('a second one with the same ally is refused', await X(`(()=>{const tc=blds.find(b=>b.o===${A}&&b.type==='tc');for(let r=0;r<12;r++)for(let a=0;a<16;a++){const x=(tc.x-5+Math.cos(a)*r)|0,y=(tc.y-5+Math.sin(a)*r)|0;if(canPlace('house',x,y,${A},true)){explored[y*W+x]=explored[y*W+x+1]=explored[(y+1)*W+x]=explored[(y+1)*W+x+1]=1;return [canPlace('embassy',x,y,0,true),v120Why('embassy',x,y)]}}return 0})()`).then(r => r && r[0] === false && /already have an embassy/.test(r[1])));
    const op0 = await X(`chatOp(P[${A}])`); await X(`P[${A}].ai.op=50;1`); await run(2500);
    ok('the friendship warms', await X(`chatOp(P[${A}])`) > 51, [op0, await X(`chatOp(P[${A}])`)]);
    /* the ambassador's warning */
    await X(`(()=>{const ai=P[${A}].ai;ai.op=10;ai.fbAt=S.t+100;ai.fbW=0;window.__toasts=[];const t0=toast;toast=function(m,k,a){window.__toasts.push(String(m));return t0(m,k,a)};1})()`); await run(60);
    ok('the ambassador warns before a betrayal', await X(`window.__toasts.some(m=>/ambassador/.test(m))`), await X(`window.__toasts.slice(0,3)`));
    /* the computer ally builds its own */
    await X(`P[${A}].ai.fbAt=S.t+99999;P[${A}].ai.op=70;1`);
    for (let i = 0; i < 60; i++) { await rich(A); await run(200); if (await X(`blds.some(b=>b.o===${A}&&b.type==='embassy'&&b.built>=1)`)) break }
    ok('the allied computer builds an embassy in your town', await X(`(()=>{const b=blds.find(b=>b.o===${A}&&b.type==='embassy'&&b.built>=1);return !!b&&embHost(b)===0&&embWith(${A}).indexOf(0)>=0})()`), await X(`JSON.stringify([S.t|0,blds.filter(b=>b.o===${A}&&b.type==='embassy').map(b=>[b.built,b.x,b.y])])`));
    /* the alliance breaks */
    await X(`leaveTeam(${A});1`); await run(60);
    ok('when the alliance breaks, each side seizes the embassy in its town', await X(`(()=>{const e=ents.get(${eid});const theirs=blds.filter(b=>b.type==='embassy'&&b.o===0&&b.id!==${eid}).length;return e&&e.o===${A}&&embTrade(0)===1&&theirs>=1})()`), await X(`JSON.stringify(blds.filter(b=>b.type==='embassy').map(b=>[b.id,b.o]))`));
  }

  if (part === 'd') { /* herds */
    await start({ seasons: 1, size: 'm', startAge: 0 });
    const snap = () => X(`JSON.stringify(animals.filter(a=>!a.carc&&!a.dead&&a.o<0&&(a.type==='deer'||a.type==='boar')).map(a=>[a.id,Math.round(a.x),Math.round(a.y),Math.round(a.hx),Math.round(a.hy),a.mg?1:0]))`).then(JSON.parse);
    const sheep = () => X(`JSON.stringify(animals.filter(a=>a.type==='sheep').map(a=>[a.id,Math.round(a.hx),Math.round(a.hy)]))`).then(JSON.parse);
    const a0 = await snap(), s0 = await sheep();
    ok('there are herds', a0.length >= 8, a0.length);
    await run(400); const a1 = await snap();
    ok('in spring and summer they stay at home', a1.every((a, i) => a[3] === a0[i][3] && a[4] === a0[i][4]));
    await X(`S.t=SEAS_LEN*2-3;1`); await run(100);
    ok('autumn is noticed', await X(`S.v133.south===1`), await X(`[seasonIx(),S.v133.mq.length]`));
    await run(600); const a2 = await snap(); const m0 = new Map(a0.map(a => [a[0], a]));
    const moved = a2.filter(a => m0.has(a[0]) && (a[3] - m0.get(a[0])[3]) + (a[4] - m0.get(a[0])[4]) > 10);
    ok('most herds are given new grazing to the south', moved.length >= a2.length * .5, { moved: moved.length, all: a2.length });
    ok('some are on the move', a2.some(a => a[5]), a2.filter(a => a[5]).length);
    for (let i = 0; i < 12; i++) { await run(400); if (!(await snap()).some(a => a[5])) break }
    const a3 = await snap();
    const arrived = a3.filter(a => Math.hypot(a[1] - a[3], a[2] - a[4]) < 9);
    ok('they all arrive', arrived.length >= a3.length - 1 && !a3.some(a => a[5]), { arrived: arrived.length, all: a3.length, far: a3.filter(a => Math.hypot(a[1] - a[3], a[2] - a[4]) >= 6).slice(0, 4) });
    ok('none stands in water or rock', await X(`animals.every(a=>a.carc||a.type==='pirate'||(ter[(a.y|0)*W+(a.x|0)]!==1&&ter[(a.y|0)*W+(a.x|0)]!==4))`));
    ok('sheep stay where they are', JSON.stringify(await sheep()) === JSON.stringify(s0));
    /* save and load keeps their new homes */
    ok('a save keeps the new homes', await X(`(()=>{const d=JSON.parse(JSON.stringify(saveData()));const h=animals.filter(a=>a.type==='deer').map(a=>a.id+':'+Math.round(a.hx)+','+Math.round(a.hy)).join(' ');loadData(d);return h===animals.filter(a=>a.type==='deer').map(a=>a.id+':'+Math.round(a.hx)+','+Math.round(a.hy)).join(' ')&&S.v133.south===1})()`));
    await X(`S.t=SEAS_LEN*4-3;1`); await run(100);
    ok('spring is noticed', await X(`S.v133.south===0`));
    for (let i = 0; i < 14; i++) { await run(400); if (!(await snap()).some(a => a[5])) break }
    const a4 = await snap(); const m3 = new Map(a3.map(a => [a[0], a]));
    const back = a4.filter(a => m3.has(a[0]) && (a[3] - m3.get(a[0])[3]) + (a[4] - m3.get(a[0])[4]) < -10);
    ok('in spring the ones that went come back north, and no others move', back.length >= moved.length * .8 && !a4.some(a => a[5]), { back: back.length, went: moved.length, all: a4.length });
    const m00 = new Map(a0.map(a => [a[0], a])); const homeAgain = a4.filter(a => m00.has(a[0]) && Math.hypot(a[3] - m00.get(a[0])[3], a[4] - m00.get(a[0])[4]) < 12);
    ok('and every herd, moved or not, ends up near where it began', homeAgain.length >= a4.length * .9, { home: homeAgain.length, all: a4.length });
    /* seasons off: nothing moves */
    await start({ seasons: 0 }); const b0 = await snap(); await X(`S.t=SEAS_LEN*2-3;1`); await run(300); const b1 = await snap();
    ok('with seasons off the herds never move', b1.every((a, i) => a[3] === b0[i][3] && a[4] === b0[i][4]) && await X(`!S.v133.south`));
  }

  if (part === 'e') { /* pictures */
    const dir = process.argv[3] || '.';
    await start({ map: 'volcano', size: 's' }); await rich();
    await X(`(()=>{const o=S.v133.vol;for(let i=0;i<N;i++)explored[i]=1;centerOn(o.x-3,o.y-3);o.next=S.t+31;1})()`).catch(e => console.log('cam', String(e).slice(0, 200)));
    await run(60); await p.waitForTimeout(600); await p.screenshot({ path: dir + '/vol_quiet.png' });
    await run(640); await X(`centerOn(S.v133.vol.x-13,S.v133.vol.y-13);1`); for (let i = 0; i < 3; i++) { await run(40); await p.waitForTimeout(300); await p.screenshot({ path: dir + '/vol_erupt' + i + '.png' }) }
    await start({ rivals: 2, allies: 1 }); await rich();
    await near('univ'); await X(`(()=>{const tc=blds.find(b=>b.o===0&&b.type==='tc');const b=mkBld('embassy',1,tc.x-4,tc.y+5,true);1})()`).catch(e => console.log(String(e).slice(0, 200)));
    await run(40); await p.waitForTimeout(600); await p.screenshot({ path: dir + '/town.png' });
  }
  console.log('ERRS ' + errs.length, errs.slice(0, 3)); console.log(fails ? 'FAILS ' + fails : 'ALL OK'); await b.close(); process.exit(fails || errs.length ? 1 : 0);
})();
