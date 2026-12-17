/* v133 part 2: School, Bakery, Palace, Vault and plunder, Sally Port, mayors, Siege Camp, Watchmen, Spy Plane (a); spy tricks (b);
   peace treaty, pact, protectorate, coup (c); how the computer uses them (d).  node v133b.js [a|b|c|d]  (server on :8765) */
const { chromium } = require('playwright');
const part = process.argv[2] || 'a';
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); const errs = []; p.on('pageerror', e => errs.push(String(e.stack || e).slice(0, 400))); p.on('console', m => { if (m.type() === 'error' && /ai133b/.test(m.text())) errs.push(m.text().slice(0, 300)) });
  await p.goto('http://localhost:8765/?seed=' + (process.env.SEED || 7)); await p.waitForTimeout(3500);
  const X = c => p.evaluate(c => __boc.X(c), c); const run = n => p.evaluate(n => { __boc.X('paused=false'); __boc.fast(n) }, n);
  let fails = 0; const ok = (n, v, x) => { if (!v) fails++; console.log((v ? 'ok   ' : 'FAIL ') + n + (x !== undefined ? '  ' + JSON.stringify(x) : '')) };
  const start = async (o) => { await X(`newGame(Object.assign({civ:'english',map:'mainland',size:'s',rivals:1,allies:0,diff:1,peace:0,vmode:'conquest',res:'std',pop:200,seasons:0,startAge:2},${JSON.stringify(o || {})}),false);document.querySelectorAll('.screen').forEach(s=>s.hidden=true);if(!running)beginPlay();paused=false;for(let i=0;i<N;i++)explored[i]=1;1`); await run(40) };
  const rich = (o = 0) => X(`P[${o}].res=Object.assign(P[${o}].res,{food:9e4,wood:9e4,gold:9e4,stone:9e4});1`);
  const near = (t, o = 0, done = true, ox = 6, oy = 6) => X(`(()=>{const tc=blds.find(b=>b.o===${o}&&b.type==='tc');const was=aiFreeLand;aiFreeLand=true;try{for(let r=0;r<16;r++)for(let a=0;a<16;a++){const x=(tc.x+${ox}+Math.cos(a)*r)|0,y=(tc.y+${oy}+Math.sin(a)*r)|0;if(canPlace('${t}',x,y,${o},true)){const b=mkBld('${t}',${o},x,y,${done});if(${done}){b.hp=bMaxHp(b);onBuilt(b,true)}return b.id}}}finally{aiFreeLand=was}return 0})()`);
  const unit = (t, o, id, dx = 0, dy = 0) => X(`(()=>{const b=ents.get(${id});const sp=spotsNear({x:b.x+b.w/2+${dx},y:b.y+b.h+1.5+${dy}},1,false)[0];const u=mkUnit('${t}',${o},sp.x,sp.y);u.hp=uMaxHp(u);return u.id})()`);
  const tcOf = o => X(`blds.find(b=>b.o===${o}&&b.type==='tc').id`);
  const calm = () => X(`for(const q of P)if(q.ai){q.ai.nextWave=q.ai.t+1e6}1`);

  if (part === 'a') {
    await start(); await rich(); await calm(); const tc = await tcOf(0);
    /* School */
    const v0 = await unit('villager', 0, tc); await near('school'); await run(40); const v1 = await unit('villager', 0, tc, 2);
    const sr = JSON.parse(await X(`JSON.stringify([ents.get(${v0}).sch||0,ents.get(${v1}).sch||0,gRate(ents.get(${v1}),'wood')/gRate(ents.get(${v0}),'wood')])`));
    ok('School: a villager trained afterwards works 10% faster, older ones do not', sr[0] === 0 && sr[1] === 1 && Math.abs(sr[2] - 1.1) < .001, sr);
    /* Bakery */
    const f0 = await X(`gRate(ents.get(${v0}),'farm')`); await near('bakery'); await run(40); const f1 = await X(`gRate(ents.get(${v0}),'farm')`);
    ok('Bakery: farms bring in a fifth more, other work is unchanged', Math.abs(f1 / f0 - 1.2) < .001 && await X(`Math.abs(gRate(ents.get(${v1}),'wood')/gRate(ents.get(${v0}),'wood')-1.1)<.001`), [f0, f1]);
    /* Palace */
    const pal = await near('palace'); const pal2 = await near('palace', 0, true, -8, -8);
    ok('Palace: only one to a kingdom, and the reason is given', pal > 0 && pal2 === 0 && /only one/.test(await X(`v120Why('palace',5,5)`)));
    await X(`for(const u of units.slice())if(u.o===0)kill(u,null,true);P[0].res.gold=1000;1`); const pc0 = await X(`P[0].popCap`); await run(400);
    const g1 = await X(`P[0].res.gold`); ok('Palace: pays gold steadily', g1 > 1008 && g1 < 1040, g1);
    /* plunder, vault, palace falling: done in one step so the computer cannot spend the gold in between */
    const fall = async (id, how) => JSON.parse(await X(`(()=>{const v=S.v133;plunder33(v);P[1].res.gold=1000;P[0].res.gold=0;const e=ents.get(${id});${how};plunder33(v);return JSON.stringify([Math.round(P[0].res.gold),Math.round(P[1].res.gold),P[1].alive!==false])})()`));
    const t2 = await near('tc', 1, true, 16, 0); await run(40);
    const pl = await fall(t2, 'hit(e,1e9,0,0)'); ok('a fallen town is plundered of 15% of its owner\'s gold', pl[0] >= 150 && pl[0] <= 152 && pl[1] === 850 && pl[2], pl);
    await near('vault', 1); const t3 = await near('tc', 1, true, 16, 0); await run(40);
    const pv = await fall(t3, 'hit(e,1e9,0,0)'); ok('with a Treasury Vault only 5% is lost', pv[0] >= 50 && pv[0] <= 52 && pv[1] === 950, pv);
    const ep = await near('palace', 1); await run(40);
    const pp = await fall(ep, 'hit(e,1e9,0,0)'); ok('a palace that falls takes a quarter of the gold with it', pp[0] >= 250 && pp[0] <= 252 && pp[1] === 750, pp);
    const t4 = await near('tc', 1, true, 16, 0); await run(40);
    const ps = await fall(t4, 'kill(e,null,true)'); ok('a town its owner pulls down himself is not plundered', ps[0] <= 2 && ps[1] === 1000, ps);
    /* Sally port */
    const sp = await near('sally', 0, true, -7, 5); await run(40);
    const sg = JSON.parse(await X(`(()=>{const b=ents.get(${sp}),i=b.y*W+b.x;return JSON.stringify([block[i],pass(i,0,false),pass(i,1,false),!!B.sally.wall])})()`)); ok('Sally Port: your side walks through, the enemy does not', sg[0] === 3 && sg[1] === true && sg[2] === false && sg[3], sg);
    const sd = JSON.parse(await X(`(()=>{const d=saveData();const j=JSON.parse(JSON.stringify(d));loadData(j);return 1})()`)); await run(40);
    ok('...and it still does after save and load', await X(`(()=>{const b=blds.find(b=>b.type==='sally');const i=b.y*W+b.x;return block[i]===3&&pass(i,0,false)&&!pass(i,1,false)})()`));
    /* Mayor */
    await rich(); const m2 = await near('tc', 0, true, 0, 22); const hs = await X(`(()=>{const t=ents.get(${m2});const was=aiFreeLand;aiFreeLand=true;let id=0;for(let r=5;r<12&&!id;r++)for(let a=0;a<12&&!id;a++){const x=(t.x+2+Math.cos(a)*r)|0,y=(t.y+2+Math.sin(a)*r)|0;if(canPlace('house',x,y,0,true)){const b=mkBld('house',0,x,y,true);b.hp=bMaxHp(b)*.4;id=b.id}}aiFreeLand=was;return id})()`);
    const mv = await unit('villager', 0, m2), mv2 = await unit('villager', 0, m2, 2);
    ok('Mayor: the Town Centre shows the switch', /Mayor: off/.test(await X(`v121Panel(ents.get(${m2}))[0]`)));
    await X(`v121Act('mayor','',{es:[ents.get(${m2})]});1`); await run(240);
    const my = JSON.parse(await X(`(()=>{const a=ents.get(${mv}),b=ents.get(${mv2}),t=ents.get(${m2});return JSON.stringify([a.task&&a.task.k,b.task&&b.task.k,t.queue.length||units.filter(u=>u.o===0&&u.type==='villager').length,[a,b].some(u=>u.task&&u.task.k==='build'&&u.task.id===${hs})||ents.get(${hs}).hp>bMaxHp(ents.get(${hs}))*.4])})()`));
    ok('Mayor: idle villagers are put to work, the damaged house is seen to, more villagers are called', !!my[0] && !!my[1] && my[2] >= 1 && my[3], my);
    /* Siege camp */
    const cp = await near('siegecamp', 0, false, 14, 14); await run(100); ok('Siege Camp: stays a foundation with no soldiers by it', await X(`ents.get(${cp}).built`) === 0);
    const ss = []; for (let k = 0; k < 3; k++) ss.push(await unit('spear', 0, cp, k)); await run(640);
    ok('Siege Camp: soldiers beside it put it up', await X(`ents.get(${cp}).built`) >= 1, await X(`ents.get(${cp}).built`));
    await X(`for(const id of ${JSON.stringify(ss)}){const u=ents.get(id);u.hp=10;u.dmgT=-99}1`); await run(200); const hh = await X(`ents.get(${ss[0]}).hp`); ok('Siege Camp: heals soldiers near it', hh > 20, hh);
    /* Watchman */
    const w = await unit('watchman', 0, tc); const es = await unit('spy', 1, tc, 4); await run(40);
    ok('Watchman: unmasks an enemy spy within 7 tiles and goes for him', await X(`(()=>{const s=ents.get(${es}),w=ents.get(${w});return (!s||s.dead||s.exposed>S.t)&&true})()`));
    await X(`const s=ents.get(${es});if(s)kill(s,null,true);1`); await X(`ents.get(${w}).task=null;ents.get(${w}).path=null;1`); let walked = false; for (let k = 0; k < 12 && !walked; k++) { await run(40); walked = await X(`(()=>{const w=ents.get(${w});return !!(w.task&&w.task.x33)})()`) }
    ok('Watchman: left alone he walks the rounds of the town', walked);
    ok('a watchman is town staff: not counted or selected as army', await X(`!isMil(ents.get(${w}))&&isMil(units.find(u=>u.type==='spear'))`));
    ok('Watchman is trained at the Market, Spy Plane at the Airfield', await X(`B.market.train.includes('watchman')&&B.airfield.train.includes('spyplane')`));
    /* Spy plane */
    const pl2 = await X(`(()=>{const u=mkUnit('spyplane',0,30,30);u.hp=uMaxHp(u);return u.id})()`); await run(40);
    const ey = JSON.parse(await X(`JSON.stringify((S.v120.eyes||[]).filter(q=>q.o===0&&q.r===8).map(q=>Math.round(q.until-S.t)))`)); ok('Spy Plane: what it flies over stays in view for two minutes', ey.length >= 1 && ey[0] > 110, ey);
  }

  if (part === 'b') {
    await start(); await rich(); await rich(1); await calm(); const tc = await tcOf(0), tc1 = await tcOf(1);
    const spy = await unit('spy', 0, tc1, 0, 6); const foes = []; for (let k = 0; k < 5; k++) foes.push(await unit('spear', 1, tc1, k - 2, 8));
    await X(`for(const id of ${JSON.stringify(foes)}){const u=ents.get(id);u.x=ents.get(${spy}).x+1+(id%3);u.y=ents.get(${spy}).y+1}1`);
    ok('Forged orders is on the spy\'s buttons', await X(`abils120(ents.get(${spy})).includes('forge')&&!abils120(ents.get(${spy})).includes('wiretap')`));
    ok('Forged orders: cast', await X(`cast120(ents.get(${spy}),'forge')`) === true);
    const fo = JSON.parse(await X(`JSON.stringify(${JSON.stringify(foes)}.map(id=>{const u=ents.get(id);return [u.x33f>S.t,u.task&&u.task.k]}))`)); ok('...enemy soldiers turn for home', fo.every(q => q[0] && q[1] === 'move'), fo);
    await X(`for(const id of ${JSON.stringify(foes)}){ents.get(id).task={k:'move',x:5,y:5}}1`); await run(40); ok('...and do not listen to new orders for a while', await X(`${JSON.stringify(foes)}.every(id=>{const u=ents.get(id);return u.task&&Math.abs(u.task.x-u.x33fx)<.7})`));
    ok('...it has a cooldown', await X(`cd120(ents.get(${spy}),'forge')>100&&cast120(ents.get(${spy}),'forge')===false`));
    await run(500); ok('...then they are their own men again', await X(`${JSON.stringify(foes)}.every(id=>!ents.get(id).x33f)`));
    /* with a watchman about */
    const spy2 = await unit('spy', 0, tc1, 0, 6); await X(`(()=>{const s=ents.get(${spy2});for(const id of ${JSON.stringify(foes)}){const u=ents.get(id);u.x=s.x+1+(id%3);u.y=s.y+1;u.task=null;u.path=null}const w=mkUnit('watchman',1,s.x+2,s.y+2);w.hp=uMaxHp(w)})()`);
    ok('Forged orders: a watchman sees through it', await X(`cast120(ents.get(${spy2}),'forge')===true&&ents.get(${spy2}).exposed>S.t&&${JSON.stringify(foes)}.every(id=>!ents.get(id).x33f)`));
    await X(`for(const u of units.slice())if(u.o===1&&u.type==='watchman')kill(u,null,true);1`);
    /* wiretap */
    await X(`P[0].phase=6;1`); const spy3 = await X(`(()=>{const t=ents.get(${tc1});const sp=spotsNear({x:t.x+2,y:t.y+6},1,false)[0];const u=mkUnit('spy',0,sp.x,sp.y);u.hp=uMaxHp(u);return u.id})()`);
    ok('Wiretap appears from the Industrial age', await X(`abils120(ents.get(${spy3})).includes('wiretap')`));
    ok('Wiretap: cast beside their Town Centre', await X(`cast120(ents.get(${spy3}),'wiretap')`) === true && await X(`S.v133.tap['0>1']>S.t+200`));
    const far = await X(`(()=>{const u=mkUnit('spear',1,W-12,H-12);for(let i=0;i<N;i++)vis[i]=0;return u.id})()`); await run(40);
    ok('Wiretap: their soldiers are marked for you wherever they are', await X(`(S.v120.eyes||[]).some(q=>q.o===0&&Math.hypot(q.x-ents.get(${far}).x,q.y-ents.get(${far}).y)<1)`));
    ok('Wiretap: away from a Town Centre it says why not', await X(`(()=>{const u=mkUnit('spy',0,10,10);return cast120(u,'wiretap')===false})()`));
    /* ordinary theft with and without a vault */
    await X(`P[1].res.gold=2000;P[0].res.gold=0;1`); const spy4 = await unit('spy', 0, tc1); await X(`spyStrike(ents.get(${spy4}),ents.get(${tc1}));1`); const st0 = await X(`P[0].res.gold`);
    const vt = await near('vault', 1); await run(40); await X(`P[1].res.gold=2000;P[0].res.gold=0;1`); const spy5 = await unit('spy', 0, tc1); await X(`spyStrike(ents.get(${spy5}),ents.get(${tc1}));1`); const st1 = await X(`P[0].res.gold`);
    ok('a vault halves what an ordinary spy steals', st0 === 200 && st1 === 100, [st0, st1]);
    /* heist */
    await X(`P[1].res.gold=2000;P[0].res.gold=0;1`); const spy6 = await unit('spy', 0, vt); await X(`spyStrike(ents.get(${spy6}),ents.get(${vt}));1`);
    const h0 = JSON.parse(await X(`JSON.stringify([P[1].res.gold,P[0].res.gold,ents.get(${spy6}).x33l,S.v133.loot[${spy6}]&&S.v133.loot[${spy6}].g])`)); ok('Heist: the spy takes 30% from the vault but has not banked it', h0[0] === 1400 && h0[1] === 0 && h0[2] === 600 && h0[3] === 600, h0);
    await X(`(()=>{const t=ents.get(${tc}),u=ents.get(${spy6});const sp=spotsNear({x:t.x+2,y:t.y+5.5},1,false)[0];u.x=sp.x;u.y=sp.y;u.task=null;u.path=null})()`); await run(40);
    ok('Heist: home at a Town Centre, the gold is banked', await X(`P[0].res.gold>=600&&P[0].res.gold<620&&!S.v133.loot[${spy6}]&&!ents.get(${spy6}).x33l`), await X(`P[0].res.gold`));
    await X(`P[1].res.gold=2000;ents.get(${spy6}).spyCd=0;1`); await X(`(()=>{const t=ents.get(${vt}),u=ents.get(${spy6});u.x=t.x-1;u.y=t.y+1;spyStrike(u,t)})()`); const hb = await X(`(()=>{const g0=P[1].res.gold;kill(ents.get(${spy6}),1);heist33Tick(S.v133);return P[1].res.gold-g0})()`);
    ok('Heist: a thief caught on the way home gives the gold back', hb === 600, hb);
    await X(`P[1].res.gold=2000;1`); const spy7 = await unit('spy', 0, vt); await X(`(()=>{const u=ents.get(${spy7});const w=mkUnit('watchman',1,u.x+1,u.y+1);w.hp=uMaxHp(w);spyStrike(u,ents.get(${vt}))})()`);
    ok('Heist: watchmen at the vault stop it', await X(`P[1].res.gold===2000&&!ents.get(${spy7}).x33l&&ents.get(${spy7}).exposed>S.t`));
    /* the computer's spies */
    await start(); await rich(); await rich(1); await calm(); const tcA = await tcOf(0); const as = await unit('spy', 1, tcA, 0, 5); const mine = []; for (let k = 0; k < 5; k++) mine.push(await unit('spear', 0, tcA, k - 2, 6));
    await X(`for(const id of ${JSON.stringify(mine)}){const u=ents.get(id);u.x=ents.get(${as}).x+1+(id%3);u.y=ents.get(${as}).y+1}ai133b(P[1]);1`);
    ok('the computer\'s spy forges orders for your soldiers', await X(`${JSON.stringify(mine)}.some(id=>ents.get(id).x33f>S.t)`));
    await X(`P[1].phase=6;const s=ents.get(${as}),t=ents.get(${tcA});s.x=t.x-2;s.y=t.y+1;for(const id of ${JSON.stringify(mine)})kill(ents.get(id),null,true);ai133b(P[1]);1`);
    ok('the computer\'s spy taps your line', await X(`S.v133.tap['1>0']>S.t`));
    const mv = await near('vault', 0); await run(40); await X(`P[0].res.gold=1000;const s=ents.get(${as});s.task=null;s.spyCd=0;const r0=Math.random;Math.random=()=>0;try{ai133b(P[1])}finally{Math.random=r0}1`);
    ok('the computer\'s spy goes for your vault', await X(`(()=>{const s=ents.get(${as});return s.task&&s.task.k==='spy'&&s.task.id===${mv}})()`));
    await X(`(()=>{const s=ents.get(${as}),t=ents.get(${mv});s.x=t.x-.5;s.y=t.y+1;spyStrike(s,t)})()`); ok('...and runs for home with the gold', await X(`(()=>{const s=ents.get(${as});return P[0].res.gold===700&&s.x33l===300&&s.task&&s.task.k==='move'})()`));
  }

  if (part === 'c') {
    const army = async (o, n, id) => { for (let k = 0; k < n; k++) await unit('spear', o, id, (k % 6) - 3, 2 + ((k / 6) | 0)) };
    const last = () => X(`JSON.stringify((chatLog[1]||[]).slice(-2).map(q=>q[1]))`);
    /* peace when you are the stronger */
    await start(); await rich(); await calm(); let tc = await tcOf(0); await army(0, 24, tc); await X(`P[1].res.gold=800;P[0].res.gold=0;P[1].ai.op=0;1`);
    ok('the four new things to say are on the chat screen', await X(`['peace','pact','protect','coup'].every(k=>CHAT_ASKS.some(a=>a[0]===k))`));
    await X(`chatSay(P[1],'peace');1`); ok('Peace treaty, stronger: they pay and it holds 20 minutes', await X(`P[0].res.gold===400&&truceOn(0,1)&&S.truceT[1]-S.t>1190&&S.v133.pt[1]>S.t`), await last());
    ok('...and they are no longer an enemy', await X(`!isEnemy(0,1)`));
    /* much stronger: a town too */
    await start(); await rich(); await calm(); tc = await tcOf(0); await army(0, 30, tc); await X(`for(const u of units.slice())if(u.o===1&&isMil(u))kill(u,null,true);1`); const t2 = await near('tc', 1, true, 18, 0); await run(40);
    await X(`chatSay(P[1],'peace');1`); ok('Peace treaty, far stronger: they hand over a town as well', await X(`ents.get(${t2}).o===0&&truceOn(0,1)`), await last());
    /* weaker: a price, paid on the second asking */
    await start(); await calm(); let tc1 = await tcOf(1); await army(1, 30, tc1); await X(`P[1].ai.op=0;P[0].res.gold=2000;1`); await X(`chatSay(P[1],'peace');1`);
    const pr = await X(`P[1].ai.pcG`); ok('Peace treaty, weaker: they name a price', pr >= 300 && !(await X(`truceOn(0,1)`)), [pr, await last()]);
    await X(`chatSay(P[1],'peace');1`); ok('...asking again pays it and signs', await X(`P[0].res.gold===2000-${pr}&&truceOn(0,1)`));
    /* even: depends on what they think of you */
    await start(); await calm(); await X(`P[1].ai.op=-40;1`); await X(`for(const u of units.slice())if(isMil(u))kill(u,null,true);1`); await X(`chatSay(P[1],'peace');1`); ok('Peace treaty, even armies: a leader who dislikes you refuses', !(await X(`truceOn(0,1)`)), await last());
    /* pact */
    await start({ rivals: 2 }); await calm(); await X(`P[1].ai.op=20;P[2].ai.op=10;1`); await X(`chatSay(P[1],'pact');1`); ok('Pact: signed for 15 minutes', await X(`truceOn(0,1)&&S.v133.nap[1]>S.t+880&&S.truceT[1]-S.t<=900`), await last());
    await X(`chatSay(P[1],'pact');1`); ok('Pact: asking again only warns', await X(`truceOn(0,1)&&P[1].ai.napB>S.t`), await last());
    await X(`chatSay(P[1],'pact');1`); ok('Pact: breaking it ends the peace and every leader thinks less of you', await X(`!truceOn(0,1)&&isEnemy(0,1)&&P[1].ai.op<=-20&&P[2].ai.op<=-9`), await X(`[P[1].ai.op,P[2].ai.op]`));
    await X(`P[1].ai.op=-30;P[1].ai.napT=0;P[1].ai.chatN=0;for(const q of P)if(q.i===2)q.team=P[1].team;1`); await X(`chatSay(P[1],'pact');1`); ok('Pact: a leader who dislikes you and has no other war refuses', !(await X(`truceOn(0,1)`)), await last());
    /* the computer breaks a pact when it comes to hate you */
    await start(); await calm(); await X(`P[1].ai.op=20;chatSay(P[1],'pact');P[1].ai.op=-60;S.tick=302;1`); await run(2); ok('Pact: a leader who comes to hate you tears it up', await X(`!truceOn(0,1)&&!(S.v133.nap[1]>S.t)`));
    /* protectorate */
    await start({ rivals: 2 }); await rich(); await calm(); tc = await tcOf(0); tc1 = await tcOf(1); await army(0, 24, tc); await X(`for(const u of units.slice())if(u.o===1&&isMil(u))kill(u,null,true);P[1].ai.op=0;P[1].res.gold=1000;P[0].res.gold=0;1`);
    await X(`chatSay(P[1],'protect');1`); ok('Protectorate: a weak rival accepts', await X(`!!S.v133.prot[1]&&truceOn(0,1)`), await last());
    await run(1300); ok('Protectorate: they pay you each minute', await X(`P[0].res.gold>=30&&S.v133.prot[1].sum>=30`), await X(`P[0].res.gold`));
    for (let k = 0; k < 4; k++) await unit('spear', 2, tc1, k - 2, 3); await run(40); ok('Protectorate: when they are attacked you are called', await X(`S.v133.prot[1].due>S.t`));
    await X(`for(const u of units)if(u.o===0&&isMil(u)){const t=ents.get(${tc1});u.x=t.x+2+(u.id%5)-2;u.y=t.y+6+(u.id%3);u.task=null;u.path=null}P[1].ai.op=0;1`); await run(40);
    ok('Protectorate: answering the call is remembered', await X(`S.v133.prot[1]&&!S.v133.prot[1].due&&P[1].ai.op>=10`), await X(`P[1].ai.op`));
    await X(`const t=ents.get(${tc});for(const u of units)if(u.o===0&&isMil(u)){u.x=t.x+2;u.y=t.y+6}S.v133.prot[1].cd=0;1`); await run(40); ok('...called again', await X(`S.v133.prot[1].due>S.t`)); await X(`S.v133.prot[1].due=S.t+1;1`); await run(60);
    ok('Protectorate: not coming ends it, and they are angry', await X(`!S.v133.prot[1]&&!truceOn(0,1)&&P[1].ai.op<=-25`), await X(`P[1].ai.op`));
    await start(); await calm(); tc1 = await tcOf(1); await army(1, 20, tc1); await X(`P[1].ai.op=0;chatSay(P[1],'protect');1`); ok('Protectorate: a rival as strong as you refuses', !(await X(`S.v133.prot[1]`)), await last());
    /* coup */
    await start(); await calm(); await X(`P[0].res.gold=2000;chatSay(P[1],'coup');1`); ok('Coup: needs a second town to turn, and costs nothing if there is none', await X(`P[0].res.gold===2000`), await last());
    const ct = await near('tc', 1, true, 18, 0); const ch = await X(`(()=>{const t=ents.get(${ct});const was=aiFreeLand;aiFreeLand=true;let id=0;for(let r=5;r<10&&!id;r++)for(let a=0;a<12&&!id;a++){const x=(t.x+2+Math.cos(a)*r)|0,y=(t.y+2+Math.sin(a)*r)|0;if(canPlace('house',x,y,1,true)){const b=mkBld('house',1,x,y,true);b.hp=bMaxHp(b);id=b.id}}aiFreeLand=was;return id})()`); await run(40);
    await X(`const r0=Math.random;Math.random=()=>0;try{chatSay(P[1],'coup')}finally{Math.random=r0}1`); ok('Coup: success turns the town and the buildings round it', await X(`P[0].res.gold===1500&&ents.get(${ct}).o===0&&ents.get(${ch}).o===0&&blds.find(b=>b.type==='tc'&&b.o===1)`), await last());
    ok('Coup: your friends inside need time before the next one', await X(`(()=>{const g=P[0].res.gold;P[1].ai.chatN=0;chatSay(P[1],'coup');return P[0].res.gold===g})()`), await last());
    await start(); await calm(); await X(`P[0].res.gold=2000;1`); const ct2 = await near('tc', 1, true, 18, 0); await X(`(()=>{const t=ents.get(${ct2});const w=mkUnit('watchman',1,t.x+2,t.y+5.5);w.hp=uMaxHp(w)})()`); await run(40);
    await X(`const r0=Math.random;Math.random=()=>0;try{chatSay(P[1],'coup')}finally{Math.random=r0}1`); ok('Coup: a watchman in the town finds it out', await X(`P[0].res.gold===1500&&ents.get(${ct2}).o===1`), await last());
    /* the computer's coup against you */
    const mine = async (w) => { await start(); await calm(); const t = await near('tc', 0, true, 0, 22); if (w) await X(`(()=>{const t=ents.get(${t});const u=mkUnit('${w}',0,t.x+2,t.y+5.5);u.hp=uMaxHp(u);if('${w}'==='spear')for(let k=0;k<3;k++)mkUnit('spear',0,t.x+k,t.y+5.5)})()`); await run(40); await X(`S.t=700;P[1].res.gold=2000;P[1].ai.op=0;S.tick=302;const r0=Math.random;Math.random=()=>0;window.__r0=r0;1`); await run(2); await X(`Math.random=window.__r0;1`); return t };
    let mt = await mine(''); ok('the computer stirs up a coup in your undefended second town', await X(`ents.get(${mt}).o===1&&P[1].res.gold<=1500`), await X(`[ents.get(${mt}).o,P[1].res.gold]`));
    mt = await mine('watchman'); ok('...a watchman there stops it', await X(`ents.get(${mt}).o===0&&P[1].res.gold<=1500`));
    mt = await mine('spear'); ok('...and so does a garrison', await X(`ents.get(${mt}).o===0`));
    /* offers from the computer */
    await start(); await calm(); await X(`S.t=1000;P[1].ai.op=0;for(const u of units.slice())if(isMil(u))kill(u,null,true);for(let k=0;k<6;k++){mkUnit('spear',0,20+k,20);mkUnit('spear',1,W-20-k,H-20)}S.tick=302;const r0=Math.random;Math.random=()=>0;window.__r0=r0;1`); await run(2); await X(`Math.random=window.__r0;1`);
    ok('a rival in a drawn war offers peace', await X(`!$('#dipScr').hidden&&/peace/.test($('#dipTxt').textContent)`)); await p.waitForTimeout(600); await p.click('#dipYes'); ok('...accepting signs it', await X(`truceOn(0,1)&&S.v133.pt[1]>S.t`));
  }

  if (part === 'd') {
    await start({ startAge: 3, diff: 2 }); await rich(1); await X(`for(const b of blds)if(b.o===1&&b.type==='tc'){for(let k=0;k<6;k++){const f=mkBld('field',1,b.x-6+k*2,b.y+8,true);f.hp=bMaxHp(f)}}1`).catch(() => 0);
    for (let k = 0; k < 14; k++) { await rich(1); await run(500) }
    const got = JSON.parse(await X(`JSON.stringify(['school','bakery','vault','palace'].map(t=>blds.filter(b=>b.o===1&&b.type===t).length))`)); ok('the computer builds a School, a Vault and a Palace (a Bakery once it farms)', got[0] === 1 && got[2] === 1 && got[3] === 1 && got[1] <= 1, got);
    ok('the computer keeps a watch (a watchman or Guard House constables) from the City age', await X(`units.filter(u=>u.o===1&&ud(u).wat).length`) >= 1 || await X(`blds.some(b=>b.o===1&&b.queue.some(q=>q.u==='watchman'))`));
    /* siege camp */
    await start(); await rich(1); await calm(); const tc = await tcOf(0); for (let k = 0; k < 8; k++) await unit('spear', 1, tc, (k % 4) - 2, 9 + ((k / 4) | 0));
    await X(`for(const u of units)if(u.o===1&&u.type==='spear'){u.task=null}P[1].ai.v133={n:1,et:{}};ai133b(P[1]);P[1].ai.v133.n=2;ai133b(P[1]);1`);
    const cp = await X(`(blds.find(b=>b.o===1&&b.type==='siegecamp')||{}).id||0`); ok('the computer pitches a siege camp where its army stands before your town', cp > 0);
    if (cp) { await X(`for(const u of units)if(u.o===1&&u.type==='spear'){const b=ents.get(${cp});u.hp=1e4}for(const u of units.slice())if(u.o===0)kill(u,null,true);1`); for (let k = 0; k < 8; k++) { await X(`for(const u of units)if(u.o===1&&u.type==='spear'){const b=ents.get(${cp});u.x=b.x-1+(u.id%4);u.y=b.y+3.5;u.task=null;u.path=null}1`); await run(100) } ok('...and its soldiers put it up', await X(`ents.get(${cp})&&ents.get(${cp}).built>=1`), await X(`ents.get(${cp})&&ents.get(${cp}).built`)) }
    /* sally port */
    await start(); await rich(1); await calm(); await X(`(()=>{const t=blds.find(b=>b.o===1&&b.type==='tc');let n=0;for(const y of [t.y+12,t.y-9,t.y+15])for(let x=t.x-12;x<t.x+16&&n<16;x++){if(canPlace('wall',x,y,1,true)){const b=mkBld('wall',1,x,y,true);b.hp=bMaxHp(b);n++}}P[1].ai.v133={n:5,et:{}};P[1].ai.saving=0;ai133b(P[1]);return n})()`);
    ok('the computer turns a piece of a long wall into a sally port', await X(`(()=>{const b=blds.find(b=>b.o===1&&b.type==='sally');return !!b&&block[b.y*W+b.x]===3&&pass(b.y*W+b.x,1,false)&&!pass(b.y*W+b.x,0,false)})()`));
    /* spy plane */
    await start({ startAge: 7 }); await rich(1); await calm(); const af = await X(`(()=>{const a=blds.find(b=>b.o===1&&b.type==='airfield');if(a){a.built=1;a.queue=[];return a.id}const t=blds.find(b=>b.o===1&&b.type==='tc');const was=aiFreeLand;aiFreeLand=true;try{for(let r=8;r<30;r++)for(let k=0;k<24;k++){const x=(t.x+Math.cos(k)*r)|0,y=(t.y+Math.sin(k)*r)|0;if(canPlace('airfield',x,y,1,true)){const b=mkBld('airfield',1,x,y,true);b.hp=bMaxHp(b);onBuilt(b,true);return b.id}}}finally{aiFreeLand=was}return 0})()`); await run(40); await X(`P[1].ai.v133={n:3,et:{}};P[1].ai.saving=0;ents.get(${af}).queue=[];P[1].popCap=Math.max(P[1].popCap,P[1].pop+5);ai133b(P[1]);1`);
    ok('the computer orders a spy plane at its airfield', af > 0 && await X(`P[1].pop<P[1].popCap`) && await X(`ents.get(${af}).queue.some(q=>q.u==='spyplane')`));
    const pl = await X(`(()=>{const u=mkUnit('spyplane',1,40,40);u.hp=uMaxHp(u);P[1].ai.v133.n=4;ai133b(P[1]);return u.task&&u.task.k})()`); ok('...and sends it over an enemy town', pl === 'move', pl);
  }
  console.log('ERRS', errs.length, errs.slice(0, 4)); console.log(fails ? 'FAILS ' + fails : 'ALL OK'); await b.close();
})();
