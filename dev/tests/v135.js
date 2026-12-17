/* v135: Observatory, oil pipeline, decorations, shipwrecks and the Salvage Ship, save/load (a);
   ruins on Mars, artefacts, lava tubes (b); the computer on Earth (c) and on Mars (d).
   node v135.js [a|b|c|d] [screenshot.png]  (server on :8765) */
const { chromium } = require('playwright');
const part = process.argv[2] || 'a';
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); const errs = []; p.on('pageerror', e => errs.push(String(e.stack || e).slice(0, 400))); p.on('console', m => { if (m.type() === 'error' && /ai13[45]/.test(m.text())) errs.push(m.text().slice(0, 300)) });
  await p.goto('http://localhost:8765/?seed=' + (process.env.SEED || 7)); await p.waitForTimeout(3500);
  const X = c => p.evaluate(c => __boc.X(c), c); const run = n => p.evaluate(n => { __boc.X('paused=false'); __boc.fast(n) }, n);
  let fails = 0; const ok = (n, v, x) => { if (!v) fails++; console.log((v ? 'ok   ' : 'FAIL ') + n + (x !== undefined ? '  ' + JSON.stringify(x) : '')) };
  const start = async (o) => { await X(`newGame(Object.assign({civ:'english',map:'mainland',size:'s',rivals:1,allies:0,diff:1,peace:0,vmode:'conquest',res:'std',pop:200,seasons:0,startAge:7},${JSON.stringify(o || {})}),false);document.querySelectorAll('.screen').forEach(s=>s.hidden=true);if(!running)beginPlay();paused=false;for(let i=0;i<N;i++)explored[i]=1;1`); await run(60) };
  const rich = (o = 0) => X(`P[${o}].res=Object.assign(P[${o}].res,{food:9e4,wood:9e4,gold:9e4,stone:9e4,iron:9e3});1`);
  const near = (t, o = 0, done = true, ox = 6, oy = 6) => X(`(()=>{const tc=blds.find(b=>b.o===${o}&&b.type==='tc');const was=aiFreeLand;aiFreeLand=true;try{for(let r=0;r<16;r++)for(let a=0;a<16;a++){const x=(tc.x+${ox}+Math.cos(a)*r)|0,y=(tc.y+${oy}+Math.sin(a)*r)|0;if(canPlace('${t}',x,y,${o},true)){const b=mkBld('${t}',${o},x,y,${done});if(${done}){b.hp=bMaxHp(b);onBuilt(b,true)}return b.id}}}finally{aiFreeLand=was}return 0})()`);
  const calm = () => X(`for(const q of P)if(q.ai){q.ai.nextWave=q.ai.t+1e6}1`);
  const put = (t, dx, dy, k = 2, o = 0, done = true) => X(`(()=>{const r=S.space.r[${k}],cx=r[0]+(r[2]>>1),cy=r[1]+(r[2]>>1);const was=aiFreeLand;aiFreeLand=true;try{for(let rr=0;rr<9;rr++)for(let a=0;a<12;a++){const x=(cx+${dx}+Math.cos(a)*rr)|0,y=(cy+${dy}+Math.sin(a)*rr)|0;if(canPlace('${t}',x,y,${o})&&!spWhy('${t}',x,y))return mkBld('${t}',${o},x,y,${done}).id}}finally{aiFreeLand=was}return 0})()`);
  const unitAt = (t, x, y, k = 2, o = 0) => X(`(()=>{const s=spSpot(${x},${y},${o}),u=mkUnit('${t}',${o},s.x,s.y);u.w0=${k};u.hp=uMaxHp(u);return u.id})()`);

  if (part === 'a') {
    await start(); await rich(); await calm(); await X(`for(const u of units.slice())if(u.o===0)kill(u,null,true);1`);
    /* Observatory */
    const ob = await near('observ'); ok('Observatory: builds', ob > 0);
    ok('Observatory: only one, and the reason is given', (await near('observ', 0, true, -8, 6)) === 0 && /one Observatory/.test(await X(`v120Why('observ',5,5)`)));
    await X(`for(let i=0;i<N;i++){explored[i]=0}computeFog();1`);
    const far = JSON.parse(await X(`(()=>{const t=blds.find(b=>b.o===1&&b.type==='tc');return JSON.stringify([t.x+1,t.y+1,vis[(t.y+1)*W+t.x+1]])})()`));
    const m1 = await X(`obs35(ents.get(${ob}),${far[0]},${far[1]})`); const seen = await X(`vis[${far[1]}*W+${far[0]}]+vis[(${far[1]}+8)*W+${far[0]}]`);
    ok('Observatory: a survey puts a far circle in view', far[2] === 0 && m1 === '' && seen === 2, [far, m1, seen]);
    ok('Observatory: the telescope has to turn before the next survey', /turning/.test(await X(`obs35(ents.get(${ob}),20,20)`)));
    await run(20 * 42); ok('Observatory: the view closes after 40 seconds', (await X(`vis[${far[1]}*W+${far[0]}]`)) === 0);
    await X(`sel=[${ob}];lastSig='';panelDirty=true;1`); await p.waitForTimeout(300);
    ok('Observatory: its panel has the Survey button', await X(`!!document.querySelector('[data-a="v120:obsurvey"]')`));
    await X(`ents.get(${ob}).x35t=0;lastSig='';panelDirty=true;1`); await p.waitForTimeout(300); await p.click('[data-a="v120:obsurvey"]'); const aim = await X(`!!(aim120&&aim120.ob)`);
    await X(`v121Tap(aim120,{x:${far[0]},y:${far[1]}});aim120=null;1`); ok('Observatory: button, then a tap, surveys', aim && (await X(`vis[${far[1]}*W+${far[0]}]`)) === 1);
    /* research 5% */
    const rs = async (on) => { await X(`(()=>{const o=ents.get(${ob});o.built=${on ? 1 : .5};const tc=blds.find(b=>b.o===0&&b.type==='tc');const t=Object.keys(TECH).find(k=>TECH[k].tm>=60&&P[0].techs.indexOf(k)<0);tc.queue=[{t,p:0}];window.__t=t})()`); await run(400); return X(`(blds.find(b=>b.o===0&&b.type==='tc').queue[0]||{p:-1}).p`) };
    const r0 = await rs(false), r1 = await rs(true); ok('Observatory: research is about 5% faster', r0 > 5 && r1 / r0 > 1.03 && r1 / r0 < 1.08, [r0, r1]);
    await X(`blds.find(b=>b.o===0&&b.type==='tc').queue=[];1`);
    /* missile warning */
    await X(`P[1].phase=9;P[1].res=Object.assign(P[1].res,{food:9e4,wood:9e4,gold:9e4,stone:9e4,iron:9e3,oil:9e3});window.__toasts=[];const t0=toast;toast=function(m,k,at){window.__toasts.push(m);return t0(m,k,at)};1`);
    const silo = await near('silo', 1); const fired = await X(`(()=>{const s=ents.get(${silo}),t=blds.find(b=>b.o===0&&b.type==='tc');s.mT=0;mslFire(s,t.x+8,t.y+8);return (S.msl||[]).length})()`);
    ok('Observatory: warns of an enemy missile', silo > 0 && fired > 0 && (await X(`window.__toasts.some(m=>/Observatory has seen a missile/.test(m))`)), [silo, fired]);
    await X(`S.msl=[];1`);
    /* pipeline */
    const rf = await near('refinery', 0, true, 12, 0), fd = await near('fueldepot', 0, true, 12, 9);
    const line = JSON.parse(await X(`(()=>{const r=ents.get(${rf}),f=ents.get(${fd});const was=aiFreeLand;aiFreeLand=true;const ok=aiPipe(P[0],r);aiFreeLand=was;return JSON.stringify([ok,blds.filter(b=>b.type==='pipe').length])})()`));
    ok('Pipeline: a line can be laid from refinery to depot', rf > 0 && fd > 0 && line[0] && line[1] > 0, line);
    await X(`P[0].res.oil=0;1`); await run(40); const joined = await X(`ents.get(${rf}).x35p`);
    await X(`P[0].res.oil=0;1`); await run(200); const oilP = await X(`P[0].res.oil`);
    const cut = await X(`(()=>{const q=blds.filter(b=>b.type==='pipe'&&b.o===0);kill(q[(q.length/2)|0],1);return q.length})()`); await run(40); const j2 = await X(`ents.get(${rf}).x35p`);
    await X(`P[0].res.oil=0;1`); await run(200); const oil0 = await X(`P[0].res.oil`);
    ok('Pipeline: a joined refinery pumps half as much oil again', joined === 1 && oil0 > 3 && oilP / oil0 > 1.4 && oilP / oil0 < 1.6, [oil0, oilP]);
    ok('Pipeline: breaking one piece cuts it', j2 === 0, cut);
    ok('Pipeline: soldiers can walk over it', await X(`(()=>{const q=blds.find(b=>b.type==='pipe');return block[q.y*W+q.x]===0})()`));
    /* decorations */
    const dn = []; for (const t of ['fountain', 'statue', 'clocktower', 'flagpole', 'flowerbed']) dn.push(await near(t, 0, true, -8, -6));
    ok('Decorations: all five build', dn.every(i => i > 0), dn);
    const vil = await X(`(()=>{const tc=blds.find(b=>b.o===0&&b.type==='tc');const s=spotsNear({x:tc.x+2,y:tc.y+tc.h+1.5},1,false)[0];return mkUnit('villager',0,s.x,s.y).id})()`);
    await X(`sel=[${vil}];lastSig='';panelDirty=true;1`); await p.waitForTimeout(300); const hasTab = await X(`!!document.querySelector('[data-a="tab:dec"]')`); if (hasTab) await p.click('[data-a="tab:dec"]'); await p.waitForTimeout(300);
    const btns = await X(`['fountain','statue','clocktower','flagpole','flowerbed'].filter(t=>document.querySelector('[data-a="build:'+t+'"]')).length`);
    ok('Decorations: a Decor tab in the villager menu with all five', hasTab && btns === 5, [hasTab, btns]);
    ok('Decorations: every one has a picture and an icon', await X(`['fountain','statue','clocktower','flagpole','flowerbed','observ'].every(t=>ARTS.has('b_'+t)&&ICON['b_'+t])&&!!ICON.b_pipe`));
    if (process.argv[3]) { await X(`(()=>{const tc=blds.find(b=>b.o===0&&b.type==='tc');centerOn(tc.x-4,tc.y+2);sel=[]})()`); await p.waitForTimeout(900); await p.screenshot({ path: process.argv[3] }) }
    /* shipwrecks */
    const tw = JSON.parse(await X(`JSON.stringify(S.v135.sw.map(w=>[w.tr,w.g,ter[(w.y|0)*W+(w.x|0)]]))`));
    ok('Shipwrecks: old treasure wrecks lie in deep water', tw.every(w => w[0] === 1 && w[1] >= 300 && w[2] === 1), tw);
    const sea = JSON.parse(await X(`(()=>{const w=S.v135.sw[0];return w?JSON.stringify([w.x|0,w.y|0]):'null'})()`));
    if (!sea) ok('Shipwrecks: (no open sea on this map)', tw.length === 0); else {
      await X(`S.v135.sw=[];1`);
      const g0 = await X(`(()=>{const u=mkUnit('ironclad',1,${sea[0]}+.5,${sea[1]}+.5);kill(u,0);const u2=mkUnit('fishboat',1,${sea[0]}+1.5,${sea[1]}+.5);kill(u2,0);return JSON.stringify(S.v135.sw.map(w=>w.g))})()`);
      const want = await X(`Math.round(((U.ironclad.cost.wood||0)+(U.ironclad.cost.gold||0))*.3)`);
      ok('Shipwrecks: a sunk warship leaves a wreck worth three tenths of its cost; a fishing boat leaves none', g0 === JSON.stringify([want]), [g0, want]);
      await X(`setTruce(0,1,9999);1`); /* the rival's navy must not sink the test ship */ const sv = await X(`(()=>{const u=mkUnit('salvage',0,${sea[0]}+2.5,${sea[1]}+2.5);u.hp=uMaxHp(u);return u.id})()`); await X(`P[0].res.gold=1000;1`); await run(20 * 14);
      const g1 = await X(`P[0].res.gold`); ok('Salvage Ship: steams to the wreck by itself and brings up the gold', g1 - 1000 >= want && g1 - 1000 < want + 15 && (await X(`S.v135.sw.length`)) === 0, [g1, want]);
      ok('Salvage Ship: trained at the dock from the Industrial age', await X(`trainList(blds.find(b=>b.type==='dock')||{type:'dock',o:0}).indexOf('salvage')>=0||ERA_TRAIN.dock.some(q=>q[1].indexOf('salvage')>=0)`));
      await X(`(()=>{const u=mkUnit('ironclad',1,${sea[0]}+.5,${sea[1]}+.5);kill(u,0)})()`);
    }
    /* save and load */
    await X(`ents.get(${ob}).x35t=S.t+99;1`); const before = await X(`JSON.stringify([S.v135.sw.length,blds.filter(b=>B[b.type].deco).length,blds.filter(b=>b.type==='pipe'&&b.o===0).length])`);
    const sv0 = await X(`JSON.stringify(saveData())`); await X(`S.v135.sw=[];S.v135.tubes=[];S.v135.al={};1`); const okL = await X(`loadData(JSON.parse(${JSON.stringify(sv0)}))!==false`); await X(`paused=false;1`); await run(40);
    const after = await X(`JSON.stringify([S.v135.sw.length,blds.filter(b=>B[b.type].deco).length,blds.filter(b=>b.type==='pipe'&&b.o===0).length])`);
    ok('Save and load keep wrecks, decorations, pipes and the telescope timer', okL && before === after && (await X(`(blds.find(b=>b.type==='observ').x35t||0)>S.t+50`)), [before, after, okL, await X(`[blds.find(b=>b.type==='observ').x35t,S.t]`)]);
  }

  if (part === 'b') {
    await start({ startAge: 9, space: 1, peace: 90 }); await rich(); await calm(); await X(`P[0].res.oil=9e3;1`); await run(60); await X(`for(let i=0;i<N;i++)explored[i]=1;1`);
    ok('space is laid out', await X(`!!S.space`));
    await run(60);
    const ru = JSON.parse(await X(`JSON.stringify(S.v134.sites.filter(s=>s.k==='ruin').map(s=>[s.x,s.y,wAt(s.x,s.y)]))`));
    ok('Ruins: two or three on Mars, none elsewhere', ru.length >= 2 && ru.length <= 3 && ru.every(r => r[2] === 2), ru);
    const tb = JSON.parse(await X(`JSON.stringify(S.v135.tubes.map(t=>[t.x,t.y,t.w,wAt(t.x,t.y)]))`));
    ok('Lava tubes: some on the Moon and some on Mars', tb.filter(t => t[2] === 1 && t[3] === 1).length >= 2 && tb.filter(t => t[2] === 2 && t[3] === 2).length >= 2, tb);
    ok('Ruins and tubes have their pictures', await X(`['e_mruin_0','e_mruin_1','e_tube_1','e_tube_2','e_artefact'].every(n=>ARTS.has(n))`));
    /* hold a ruin */
    const [rx, ry] = ru[0]; const hab0 = await put('hab', 0, 5, 2); await put('solar', 4, 0, 2); await put('solar', -4, 0, 2); const lab = await put('splab', 0, 0, 2); ok('a Research Lab stands on Mars', hab0 > 0 && lab > 0, [hab0, lab, await X(`spWhy('splab',S.space.r[2][0]+(S.space.r[2][2]>>1),S.space.r[2][1]+(S.space.r[2][2]>>1))`)]);
    const t1 = await unitAt('trooper', rx + .5, ry + 1.5); await run(60);
    ok('Ruins: a trooper standing there holds them', (await X(`S.v134.sites.find(s=>s.k==='ruin').o`)) === 0);
    const rs = async () => { await X(`(()=>{const tc=blds.find(b=>b.o===0&&b.type==='tc');const t=Object.keys(TECH).find(k=>TECH[k].tm>=60&&P[0].techs.indexOf(k)<0);tc.queue=[{t,p:0}]})()`); await run(300); return X(`(blds.find(b=>b.o===0&&b.type==='tc').queue[0]||{p:-1}).p`) };
    const rA = await rs(); await X(`(()=>{const u=ents.get(${t1});window.__p=[u.x,u.y];u.gar=1})()`); await run(40); const rB = await rs(); await X(`(()=>{const u=ents.get(${t1});u.gar=0;u.x=window.__p[0];u.y=window.__p[1];u.task=null;u.path=null;blds.find(b=>b.o===0&&b.type==='tc').queue=[]})()`);
    ok('Ruins: research is faster while they are held', rB > 3 && rA / rB > 1.1, [rA, rB]);
    await run(20 * 70); const arts = JSON.parse(await X(`JSON.stringify(S.v135.arts)`));
    ok('Artefact: dug up after a minute of holding, and picked up by the man standing there', arts.length === 1 && arts[0].c === t1, [arts, await X(`JSON.stringify([S.v134.sites.filter(s=>s.k==='ruin'),(u=>u?[u.x,u.y,u.task&&u.task.k,u.hp]:null)(ents.get(${t1})),S.v135.al,S.t])`)]);
    await run(20 * 70); ok('Artefact: only one from each ruin', (await X(`S.v135.arts.length`)) === 1);
    /* the carrier dies: it lies where he fell and another picks it up */
    const pos = JSON.parse(await X(`(()=>{const u=ents.get(${t1});kill(u,1);return JSON.stringify([u.x,u.y])})()`)); await run(40);
    ok('Artefact: dropped when the carrier dies', (await X(`S.v135.arts[0].c`)) === 0);
    const as = await unitAt('astro', pos[0], pos[1]); await run(40); ok('Artefact: an astronaut can pick it up', (await X(`S.v135.arts[0].c`)) === as);
    await X(`(()=>{const u=ents.get(${as}),l=ents.get(${lab});u.x=l.x+l.w/2;u.y=l.y+l.h+.6;u.task=null;u.path=null})()`); await run(40);
    ok('Artefact: handed in at a Research Lab, it teaches Living Metal', (await X(`S.v135.al[0]`)) === 1 && (await X(`S.v135.arts.length`)) === 0);
    const hp = JSON.parse(await X(`(()=>{const b=blds.find(q=>q.o===0&&q.type==='tc');b.hp=bMaxHp(b)*.5;const s=spotsNear({x:b.x+2,y:b.y+b.h+2},2,false),t=mkUnit('tank',0,s[0].x,s[0].y),m=mkUnit('trooper',0,s[1].x,s[1].y);t.hp=uMaxHp(t)*.5;m.hp=uMaxHp(m)*.5;return JSON.stringify([b.id,t.id,m.id])})()`)); await run(200);
    const h2 = JSON.parse(await X(`JSON.stringify([ents.get(${hp[0]}).hp/bMaxHp(ents.get(${hp[0]})),ents.get(${hp[1]}).hp/uMaxHp(ents.get(${hp[1]})),ents.get(${hp[2]}).hp/uMaxHp(ents.get(${hp[2]}))])`));
    ok('Living Metal: my buildings and vehicles mend, my men do not', h2[0] > .52 && h2[0] < .54 && h2[1] > .53 && h2[2] <= .5001, h2);
    await X(`S.v135.al[0]=2;1`); const rC = await rs(); await X(`S.v135.al[0]=1;blds.find(b=>b.o===0&&b.type==='tc').queue=[];1`);
    ok('Star Charts: research a quarter faster', rC / rB > 1.17, [rC, rB]);
    await X(`S.v135.al[0]=3;P[0].res.gold=1000;1`); await run(200); ok('Matter Forge: gold comes in', (await X(`P[0].res.gold`)) >= 1009.5); await X(`S.v135.al[0]=1;1`);
    /* lava tubes */
    const tm = tb.find(t => t[2] === 2);
    ok('Lava tube: nothing may be built on the mouth', /lava tube/.test(await X(`v120Why('solar',${tm[0]},${tm[1]})`)));
    const pw0 = JSON.parse(await X(`JSON.stringify(spPower(0,2))`));
    const inB = JSON.parse(await X(`(()=>{const o=[];for(let r=1;r<5&&o.length<2;r++)for(let a=0;a<12&&o.length<2;a++){const x=(${tm[0]}+Math.cos(a)*r)|0,y=(${tm[1]}+Math.sin(a)*r)|0;if(canPlace('regmine',x,y,0)&&!spWhy('regmine',x,y)){const b=mkBld('regmine',0,x,y,true);if(tubeSh(b))o.push(b.id);else kill(b,null,true)}}return JSON.stringify(o)})()`)); const inT = inB[0];
    const pw1 = JSON.parse(await X(`JSON.stringify(spPower(0,2))`)); const outT = await put('regmine', 9, -6, 2); await put('regmine', -9, -6, 2); const pw2 = JSON.parse(await X(`JSON.stringify(spPower(0,2))`));
    ok('Lava tube: buildings beside the mouth need half the power', inB.length === 2 && Math.abs((pw1.d - pw0.d) * 2 - (pw2.d - pw1.d)) < .01 && pw2.d - pw1.d > 0, [inB, pw0.d, pw1.d, pw2.d, await X(`tubeSh(ents.get(${outT}))`)]);
    const dm = JSON.parse(await X(`(()=>{const a=ents.get(${inT}),b=ents.get(${outT});a.o=b.o=1;a.hp=bMaxHp(a);b.hp=bMaxHp(b);const h0=[a.hp,b.hp];S.space.hits=[{o:0,x:a.x+.5,y:a.y+.5,t:S.t},{o:0,x:b.x+.5,y:b.y+.5,t:S.t}];spHits();const r=[h0[0]-a.hp,h0[1]-b.hp];a.o=b.o=0;return JSON.stringify(r)})()`));
    ok('Lava tube: an orbital strike does a quarter of the harm', dm[1] > 0 && Math.abs(dm[0] * 4 - dm[1]) < 1, dm);
    if (process.argv[3]) { await X(`spView(2);centerOn(${rx},${ry});sel=[];1`); await p.waitForTimeout(1500); await p.screenshot({ path: process.argv[3] }) }
    /* save and load */
    const before = await X(`JSON.stringify([S.v135.tubes.length,S.v135.al,S.v134.sites.filter(s=>s.k==='ruin').length,S.v134.sites.filter(s=>s.a).length])`);
    const sv0 = await X(`JSON.stringify(saveData())`); await X(`S.v135.sw=[];S.v135.tubes=[];S.v135.al={};1`); const okL = await X(`loadData(JSON.parse(${JSON.stringify(sv0)}))!==false`); await X(`paused=false;1`); await run(60);
    ok('Save and load keep ruins, tubes and what was learned; nothing is laid out twice', okL && before === (await X(`JSON.stringify([S.v135.tubes.length,S.v135.al,S.v134.sites.filter(s=>s.k==='ruin').length,S.v134.sites.filter(s=>s.a).length])`)), before);
  }

  if (part === 'c') { /* the computer on Earth */
    await start({ startAge: 7, diff: 2 }); await X(`for(const q of P){q.res=Object.assign(q.res,{food:5e4,wood:5e4,gold:5e4,stone:5e4,iron:5e3,oil:500})}1`); await calm();
    const rf = await near('refinery', 1, true, 10, 0); const sea = await X(`(()=>{const d=blds.find(b=>b.o===1&&b.type==='dock'&&b.built>=1);return d?d.id:0})()`);
    await run(20 * 240);
    const got = JSON.parse(await X(`JSON.stringify({obs:blds.filter(b=>b.o===1&&b.type==='observ').length,deco:blds.filter(b=>b.o===1&&B[b.type].deco).length,pipe:blds.filter(b=>b.o===1&&b.type==='pipe').length,joined:blds.filter(b=>b.o===1&&b.type==='refinery'&&b.x35p).length,ref:blds.filter(b=>b.o===1&&b.type==='refinery').length})`));
    ok('Computer: builds an Observatory', got.obs === 1, got);
    ok('Computer: dresses its town with decorations', got.deco >= 2, got);
    ok('Computer: pipes a refinery to its town', rf > 0 && got.pipe > 0 && got.joined >= 1, got);
    /* salvage: a wreck near its dock */
    const dk = JSON.parse(await X(`(()=>{let d=blds.find(b=>b.o===1&&b.type==='dock'&&b.built>=1);if(!d)return 'null';for(let r=3;r<14;r++)for(let a=0;a<16;a++){const x=(d.x+1+Math.cos(a)*r)|0,y=(d.y+1+Math.sin(a)*r)|0;if(x>3&&y>3&&x<W-4&&y<H-4&&[-2,-1,0,1,2].every(dy=>[-2,-1,0,1,2].every(dx=>ter[(y+dy)*W+x+dx]===1&&!block[(y+dy)*W+x+dx]))){S.v135.sw.push({id:S.nid++,x:x+.5,y:y+.5,g:200,t:S.t});d.queue=[];return JSON.stringify([d.id,x,y])}}return 'null'})()`));
    if (!dk) console.log('note  the computer has no dock on this map: salvage not tried', sea); else { await X(`P[1].res.gold=5e4;1`); await run(20 * 200); const s = JSON.parse(await X(`JSON.stringify([units.filter(u=>u.o===1&&u.type==='salvage').length,S.v135.sw.filter(w=>!w.tr).length])`)); ok('Computer: trains a Salvage Ship and lifts the wreck', s[0] >= 1 && s[1] === 0, s) }
  }

  if (part === 'd') { /* the computer on Mars */
    await start({ startAge: 9, space: 1, peace: 9999 }); await X(`for(const q of P){q.res=Object.assign(q.res,{food:5e4,wood:5e4,gold:5e4,stone:5e4,iron:5e3,oil:5e3})}1`); await run(60); await X(`for(let i=0;i<N;i++)explored[i]=1;1`);
    const ru = JSON.parse(await X(`JSON.stringify(S.v134.sites.filter(s=>s.k==='ruin').map(s=>[s.x,s.y]))`)); ok('ruins exist', ru.length >= 2, ru);
    await put('hab', 0, 6, 2, 1); await put('solar', 4, 0, 2, 1); const lab = await put('splab', 0, 0, 2, 1); ok('the computer has a Research Lab on Mars', lab > 0); const ids = []; for (let i = 0; i < 4; i++) ids.push(await X(`(()=>{const r=S.space.r[2],s=spSpot(r[0]+(r[2]>>1)+${i},r[1]+(r[2]>>1)+4,1),u=mkUnit('trooper',1,s.x,s.y);u.w0=2;return u.id})()`));
    await run(20 * 150); const held = JSON.parse(await X(`JSON.stringify([S.v134.sites.filter(s=>s.k==='ruin'&&s.o===1).length,units.filter(u=>u.o===1&&u.x34s).length,units.filter(u=>u.o===1&&wAt(u.x,u.y)===0&&u.x34s&&S.v134.sites[u.x34s-1].k==='ruin').length])`));
    ok('Computer: its troopers on Mars walk to a ruin and hold it', held[0] >= 1, held); ok('Computer: nobody on Earth is sent to a ruin on Mars', held[2] === 0, held);
    await run(20 * 200); const al = JSON.parse(await X(`JSON.stringify([S.v135.al,S.v135.arts.map(a=>a.c)])`));
    ok('Computer: digs up an artefact and carries it to its Research Lab', (JSON.parse(JSON.stringify(al[0]))[1] || 0) >= 1, al);
  }

  if (part === 'e') { /* the computer's Salvage Ship, on a map with sea */
    await start({ startAge: 7, diff: 2, map: 'islands' }); await X(`for(const q of P){q.res=Object.assign(q.res,{food:5e4,wood:5e4,gold:5e4,stone:5e4,iron:5e3,oil:500})}1`); await calm(); await run(20 * 60);
    let dock = await X(`(()=>{const d=blds.find(b=>b.o===1&&b.type==='dock'&&b.built>=1);return d?d.id:0})()`); if (!dock) dock = await X(`(()=>{const tc=blds.find(b=>b.o===1&&b.type==='tc');const was=aiFreeLand;aiFreeLand=true;try{let best=null,bd=1e9;for(let y=2;y<H-4;y++)for(let x=2;x<W-4;x++){const d=Math.hypot(x-tc.x,y-tc.y);if(d<bd&&canPlace('dock',x,y,1)){bd=d;best=[x,y]}}if(!best)return 0;const b=mkBld('dock',1,best[0],best[1],true);b.hp=bMaxHp(b);onBuilt(b,true);return b.id}finally{aiFreeLand=was}})()`);
    ok('the computer has a dock', dock > 0);
    const w = JSON.parse(await X(`(()=>{const d=ents.get(${dock});for(let r=3;r<16;r++)for(let a=0;a<24;a++){const x=(d.x+1+Math.cos(a)*r)|0,y=(d.y+1+Math.sin(a)*r)|0;if(x>3&&y>3&&x<W-4&&y<H-4&&[-2,-1,0,1,2].every(dy=>[-2,-1,0,1,2].every(dx=>ter[(y+dy)*W+x+dx]===1&&!block[(y+dy)*W+x+dx]))){S.v135.sw=S.v135.sw.filter(q=>0);S.v135.sw.push({id:S.nid++,x:x+.5,y:y+.5,g:200,t:S.t});d.queue=[];return JSON.stringify([x,y])}}return 'null'})()`));
    ok('a wreck lies near its dock', !!w, w); await X(`P[1].res.gold=5e4;P[1].res.wood=5e4;1`); const g0 = await X(`P[1].st.gath||0`); await run(20 * 240);
    const s = JSON.parse(await X(`JSON.stringify([units.filter(u=>u.o===1&&u.type==='salvage').length,S.v135.sw.filter(q=>!q.tr).length,blds.filter(b=>b.o===1&&b.type==='dock').map(b=>b.queue.map(q=>q.u))])`));
    ok('Computer: trains a Salvage Ship and lifts the wreck', s[0] >= 1 && s[1] === 0, s);
  }

  console.log('RESULT', fails ? fails + ' FAILED' : 'ALL OK', 'errs', errs.slice(0, 4)); await b.close(); process.exit(fails || errs.length ? 1 : 0);
})();
