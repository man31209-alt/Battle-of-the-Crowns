// checks for v126
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); const errs = []; p.on('pageerror', e => errs.push(String(e.stack || e).slice(0, 300)));
  await p.goto('http://localhost:8765/'); await p.waitForTimeout(3500);
  const X = c => p.evaluate(c => __boc.X(c), c); const run = n => p.evaluate(n => { __boc.X('paused=false'); __boc.fast(n) }, n);
  let pass = 0, fail = 0; const ck = (n, ok, d) => { ok ? pass++ : fail++; console.log((ok ? 'PASS ' : 'FAIL ') + n + (ok ? '' : '  ' + JSON.stringify(d))) };
  const game = (o) => X(`newGame(Object.assign({civ:'english',map:'mainland',size:'s',rivals:1,allies:0,diff:1,peace:99,vmode:'conquest',res:'std',pop:200,seasons:0},${JSON.stringify(o || {})}),false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay();paused=false;for(const r in P[0].res)P[0].res[r]=9999;1`);
  const wipe = `(()=>{for(const q of P){if(q.i===0||myTeam(q.i))continue;for(const u of units.slice())if(u.o===q.i)kill(u,0);for(const b of blds.slice())if(b.o===q.i&&(b.type==='tc'||b.type==='castle'||b.type==='wonder'))kill(b,0)}})()`;
  let r;
  const only = process.argv[2];
  const sec = async (k, f) => { if (!only || only === k) await f() };
  await sec('a', async () => {
    // no fleeing
    await game({ startAge: 2, peace: 0 }); await run(30);
    r = await X(`(()=>{const tc=blds.find(b=>b.o===0&&b.type==='tc');const me=[];for(let k=0;k<3;k++){const u=mkUnit('spear',0,tc.x+12+k,tc.y+12);u.hp=uMaxHp(u)*.1+200;me.push(u.id)}for(let k=0;k<14;k++){const e=mkUnit('spear',1,tc.x+12+(k%7),tc.y+14+(k>>3));e.stance='pas'}window.ME=me;return 1})()`);
    let fled = 0; for (let k = 0; k < 10; k++) { await run(20); fled += await X(`units.filter(u=>u.o===0&&u.flee>S.t).length`) }
    ck('no fleeing: hurt and outnumbered soldiers stand', fled === 0, fled);
    r = await X(`[AIRFUEL.jet,AIRFUEL.biplane,AIRFUEL.drone]`); ck('aircraft fuel (v128: 45 minutes, drones 90)', r[0] === 4050 && r[1] === 4050 && r[2] === 8100, r);
    // keep playing
    await game({ allies: 1, rivals: 1, startAge: 3 }); await run(40);
    r = await X(`[myTeam(1),P.length,S.allies]`); ck('setup: one ally, one rival', r[0] && r[1] === 3, r);
    await X(`(()=>{const e=blds.find(b=>b.o===2&&b.type==='tc');const u=mkUnit('knight',0,e.x-1,e.y-1);hit(e,1,0,u.id)})()`);
    r = await X(`blds.filter(b=>b.o===2).length`); const nb = r;
    await X(wipe); await run(60);
    r = await X(`[running,document.querySelector('#end').hidden,document.querySelector('#freeBtn').hidden,blds.filter(b=>b.o===2).length,blds.filter(b=>b.o===0).length]`);
    ck('victory screen offers Keep playing', r[0] === false && r[1] === false && r[2] === false, r);
    ck('fallen rival: surviving buildings pass to the victor', r[3] === 0 && nb > 2, [r, nb]);
    await p.click('#freeBtn'); await run(100);
    r = await X(`[running,S.free,document.querySelector('#end').hidden,document.querySelector('#hud').hidden,P[1].ai.fbAt>S.t,S.invAt>S.t]`);
    ck('keep playing: the game runs on with no second victory', r[0] === true && r[1] === 1 && r[2] && !r[3] && r[4] && r[5], r);
    // save/load keeps free play
    r = await X(`(()=>{save('boc-t126');const ok=load('boc-t126');return [ok,S.free,running]})()`); ck('free play survives save and load', r[0] && r[1] === 1, r);
    await X(`document.querySelectorAll('.screen').forEach(e=>e.hidden=true);if(!running)beginPlay();paused=false;1`); await run(60);
    r = await X(`[running,S.free]`); ck('after load: still playing', r[0] === true && r[1] === 1, r);
    // ally turns: warning, then betrayal when not mended
    await X(`P[1].ai.op=10;P[1].ai.fbAt=S.t+1;1`); await run(260);
    r = await X(`[P[1].ai.fbW>0,myTeam(1)]`); ck('ally warns before turning', r[0] && r[1], r);
    await X(`P[1].ai.fbW=S.t+1;1`); await run(260);
    r = await X(`[myTeam(1),isEnemy(0,1),S.free,running]`); ck('ally turns on you; it is a war again', !r[0] && r[1] && !r[2] && r[3], r);
    await X(`(()=>{for(const u of units.slice())if(u.o===1)kill(u,0);for(const b of blds.slice())if(b.o===1&&(b.type==='tc'||b.type==='castle'||b.type==='wonder'))kill(b,0)})()`); await run(60);
    r = await X(`[running,document.querySelector('#freeBtn').hidden]`); ck('the second war can be won, and Keep playing is offered again', r[0] === false && r[1] === false, r);
    // loyal ally stays
    await game({ allies: 1, rivals: 1, startAge: 3 }); await run(40); await X(wipe); await run(60); await p.click('#freeBtn'); await run(20);
    await X(`P[1].ai.op=90;P[1].ai.fbAt=S.t+1;for(let k=0;k<30;k++)mkUnit('knight',0,blds.find(b=>b.o===0).x-2,blds.find(b=>b.o===0).y-2);1`); await run(260);
    r = await X(`[myTeam(1),P[1].ai.fbW||0,P[1].ai.fbAt>S.t+100]`); ck('a friendly ally with a strong you stays loyal', r[0] && !r[1] && r[2], r);
    // break alliance from the Allies screen
    await X(`paused=true;showAllies();document.querySelector('#allyScr').hidden=false;1`);
    r = await X(`document.querySelectorAll('[data-brk]').length`); ck('Allies screen has a Break alliance button', r === 1, r);
    await p.click('[data-brk]'); r = await X(`[myTeam(1),document.querySelector('[data-brk]').textContent]`); ck('first tap only asks', r[0] && /Sure/.test(r[1]), r);
    await p.click('[data-brk]'); await run(40); r = await X(`[myTeam(1),isEnemy(0,1),document.querySelector('#allyScr').hidden,S.free,running]`);
    ck('second tap breaks the alliance', !r[0] && r[1] && r[2] && !r[3] && r[4], r);
    // invader
    await game({ allies: 1, rivals: 1, startAge: 5 }); await run(40); await X(wipe); await run(60); await p.click('#freeBtn'); await run(20);
    await X(`P[1].ai.op=95;S.invAt=S.t+1;1`); await run(220);
    r = await X(`[P[2].alive,isEnemy(0,2),isEnemy(1,2),blds.filter(b=>b.o===2).length,units.filter(u=>u.o===2).length,P[2].phase,S.free,S.invAt,P[2].civN]`);
    ck('invader arrives: a live enemy with a town and an army', r[0] && r[1] && r[2] && r[3] >= 1 && r[4] >= 12 && r[5] === 5 && !r[6], r);
    await run(1500); r = await X(`[P[2].alive,running,blds.filter(b=>b.o===2).length,units.filter(u=>u.o===2).length,P[2].st.trained]`);
    ck('invader lives on and its computer plays', r[0] && r[1] && r[2] >= 2, r);
    // 1v1, no allies: keep playing, invader still comes
    await game({ startAge: 2 }); await run(40); await X(wipe); await run(60); r = await X(`document.querySelector('#freeBtn').hidden`); ck('1v1: Keep playing offered', r === false, r);
    await p.click('#freeBtn'); await X(`S.invAt=S.t+1;1`); await run(220); r = await X(`[P[1].alive,isEnemy(0,1)]`); ck('1v1: invader takes the empty seat', r[0] && r[1], r);
    // mission: no Keep playing
    await X(`startChapter(CAMP[2])`); await p.evaluate(() => document.querySelector('#storyGo').click()); await p.waitForTimeout(1500); await X(`document.querySelectorAll('.screen').forEach(e=>e.hidden=true);if(!running)beginPlay();paused=false;1`); await run(40); await X(wipe); await run(100);
    r = await X(`[running,document.querySelector('#freeBtn').hidden]`); ck('campaign win: no Keep playing', r[0] === false && r[1] === true, r);
  });
  await sec('b', async () => {
    await game({ startAge: 3, peace: 0 }); await run(30);
    // find a tile with >=2 trees beside it and open ground, far from enemy buildings
    r = await X(`(()=>{let s=null;for(let y=6;y<H-6&&!s;y++)for(let x=6;x<W-6;x++){const i=y*W+x;if(ter[i]||occ[i]||block[i]||resT[i])continue;if(woodAt(x,y)<3)continue;if(blds.some(b=>b.o===1&&Math.hypot(b.x-x,b.y-y)<14))continue;let open=null;for(let d=6;d<=8&&!open;d++)for(const [ax,ay] of [[d,0],[-d,0],[0,d],[0,-d]]){const j=(y+ay)*W+x+ax;if(x+ax>=3&&y+ay>=3&&x+ax<W-3&&y+ay<H-3&&!ter[j]&&!occ[j]&&!block[j]&&!resT[j]&&woodAt(x+ax,y+ay)===0){open=[x+ax,y+ay];break}}if(open){s={x,y,open};break}}if(!s)return null;
      P[1].ai=null;for(const u of units.slice())if(u.o===1&&isMil(u))kill(u,null,true);const a=mkUnit('archer',0,s.x+.5,s.y+.5);a.stance='hold';const o=mkUnit('archer',0,s.open[0]+.5,s.open[1]+.5);o.stance='hold';window.WA=a.id;window.WO=o.id;window.WS=s;return s})()`);
    ck('found a wood edge to test on', !!r, r);
    await run(30); r = await X(`(()=>{const a=ents.get(WA),o=ents.get(WO);return [a.wd,a.wh,o.wd||0,o.wh||0,camoOn(a),camoOn(o),o.x-WS.open[0],o.y-WS.open[1],woodAt(o.x|0,o.y|0),o.task&&o.task.k]})()`);
    ck('soldier beside trees is in cover and unseen; one in the open is not', r[0] === 1 && r[1] === 1 && !r[2] && !r[3] && r[4] && !r[5], r);
    r = await X(`(()=>{const a=ents.get(WA),o=ents.get(WO);const e=mkUnit('archer',1,WS.open[0]+.5,WS.open[1]+1.5);e.stance='pas';const D=U.archer;const base=dmgTo(uAtk(e),D.at,D.bon,o);window.WE=e.id;return [nearestEnemy(e,12,false)===o,base]})()`);
    ck('an enemy sees the one in the open, not the one in the wood', r[0], r);
    // ranged damage into cover is cut by 30%
    r = await X(`(()=>{const a=ents.get(WA),e=ents.get(WE);kill(ents.get(WO),null,true);a.wh=0;a.wx=S.t+99;const h0=a.hp;e.stance='agg';e.task={k:'atk',id:a.id};e.path=null;return h0})()`);
    await X(`window.HL=0;if(!window.H0){window.H0=hit;hit=function(t,d,ao,at){const h=t&&t.hp;const r=H0.apply(this,arguments);if(t&&t.id===WA&&at===WE)HL+=h-t.hp;return r}}`);let lost = 0; for (let k = 0; k < 30 && !lost; k++) { await run(10); lost = await X(`ents.get(WA)?HL:999`) }
    r = await X(`(()=>{const a=ents.get(WA),e=ents.get(WE);const full=dmgTo(uAtk(e),U[e.type].at,U[e.type].bon,a);return [full,hiGround(e,a)]})()`);
    const exp = r[0] * (r[1] > 0 ? 1.25 : r[1] < 0 ? .85 : 1) * .7; ck('shooting into the wood does 30% less', lost > 0 && Math.abs(lost % exp) < 0.6 || Math.abs(lost - exp) < 0.6, [lost, exp, r]);
    // ambush: a hidden soldier's first shot hits 50% harder and reveals him
    await game({ startAge: 3, peace: 0 }); await run(30);
    r = await X(`(()=>{let s=null;for(let y=6;y<H-6&&!s;y++)for(let x=6;x<W-6;x++){const i=y*W+x;if(ter[i]||occ[i]||block[i]||resT[i])continue;if(woodAt(x,y)<3)continue;if(blds.some(b=>b.o===1&&Math.hypot(b.x-x,b.y-y)<14))continue;s={x,y}}for(const u of units.slice())if(u.o===1&&isMil(u))kill(u,null,true);const a=mkUnit('archer',0,s.x+.5,s.y+.5);window.WA=a.id;window.WS=s;return 1})()`);
    await run(30);
    r = await X(`(()=>{const a=ents.get(WA);let t=null;for(let d=5;d<=6&&!t;d++)for(const [ax,ay] of [[d,0],[-d,0],[0,d],[0,-d]]){const j=(WS.y+ay)*W+WS.x+ax;if(WS.x+ax>=3&&WS.y+ay>=3&&WS.x+ax<W-3&&WS.y+ay<H-3&&!ter[j]&&!occ[j]&&!block[j]&&!resT[j]){t=[WS.x+ax+.5,WS.y+ay+.5];break}}const e=mkUnit('knight',1,t[0],t[1]);e.stance='pas';e.hp=e.mhp=9e5;window.WE=e.id;return [a.wh,e.hp]})()`);
    ck('ambusher is hidden before the enemy comes', r[0] === 1, r);
    let d1 = 0; for (let k = 0; k < 40 && !d1; k++) { await run(5); d1 = await X(`9e5-ents.get(WE).hp`) }
    r = await X(`(()=>{const a=ents.get(WA),e=ents.get(WE);return [dmgTo(uAtk(a),U.archer.at,U.archer.bon,e),hiGround(a,e),a.wh,camoOn(a)]})()`);
    const e2 = r[0] * (r[1] > 0 ? 1.25 : r[1] < 0 ? .85 : 1) * 1.5; ck('ambush: first shot from hiding hits 50% harder and gives him away', Math.abs(d1 - e2) < 0.6 && !r[2] && !r[3], [d1, e2, r]);
    // computer units get cover too
    r = await X(`(()=>{P[1].ai=null;kill(ents.get(WA),null,true);kill(ents.get(WE),null,true);const e=mkUnit('archer',1,WS.x+.5,WS.y+.5);e.stance='hold';window.WE=e.id;return 1})()`); let cv = 0; for (let k = 0; k < 12 && !cv; k++) { await run(10); cv = await X(`(()=>{const e=ents.get(WE);return e&&e.wd&&e.wh?1:0})()`) }
    r = await X(`(()=>{const e=ents.get(WE);return [e.wd,e.wh,e.x-WS.x,e.y-WS.y,e.task&&e.task.k,e.type,e.o]})()`); r[1] = cv ? 1 : r[1]; ck('computer soldiers use cover the same way', r[0] === 1 && r[1] === 1, r);
    r = await X(`(()=>{const t=mkUnit('knight',0,WS.x+.5,WS.y+.5);return woodU(t)})()`); ck('cavalry and vehicles get no cover', r === false, r);
  });
  await sec('c', async () => {
    // the Robotic age
    await game({ startAge: 9, quick: 1 }); await run(40); await X(`for(const u of units.slice())if(U[u.type].boss)kill(u,null,true);1`); 
    r = await X(`[PHASE.length,PHASE[10],PHASE_UP[9],TECH.robotic.up,B.tc.tech.includes('robotic'),unitOk(P[0],'robot',null)]`);
    ck('eleventh age exists and follows Modern', r[0] === 11 && r[1] === 'Robotic' && r[2] === 'robotic' && r[3] === 10 && r[4] && !r[5], r);
    r = await X(`(()=>{const tc=blds.find(b=>b.o===0&&b.type==='tc');const p=P[0];tc.queue.push({t:'robotic',p:0});return [tc.queue.length]})()`);
    for (let k = 0; k < 40; k++) { await run(200); if (await X(`P[0].phase`) === 10) break }
    r = await X(`[P[0].phase,P[0].m.bhp>=1.95,document.querySelector('#age b')?document.querySelector('#age b').textContent:'']`); ck('researching it at the town centre advances the age', r[0] === 10 && r[1], r);
    r = await X(`(()=>{const o={};for(const t of ['barracks','factory','airfield'])o[t]=trainList({type:t,o:0});return [o.barracks.includes('robot')&&o.barracks.includes('robodog'),o.factory.includes('ugv')&&o.factory.includes('titan')&&!o.factory.includes('landship'),o.airfield.includes('ucav'),U.bomber.n,['robot','robodog','ugv','ucav','titan'].every(t=>unitOk(P[0],t,null))]})()`);
    ck('new units on the train lists; bombers are Stealth Bombers', r[0] && r[1] && r[2] && r[3] === 'Stealth Bomber' && r[4], r);
    r = await X(`['u_robot','u_robodog','u_ugv','u_ucav','u_stealth','u_juggernaut','u_landship','u_titan'].filter(n=>!ARTS.has(n)||!ARTS.has(n+'_b'))`); ck('all eight new paintings (front and back) are in', r.length === 0, r);
    // train each from its building
    r = await X(`(()=>{const out={};const mk=(bt,ut)=>{const b=blds.find(q=>q.o===0&&q.type===bt&&q.built>=1);if(!b){out[ut]='no '+bt;return}b.queue=[{u:ut,p:0,n:1}]};mk('barracks','robot');mk('factory','ugv');mk('airfield','ucav');return out})()`);
    for (let k = 0; k < 20; k++) { await run(200); if (await X(`['robot','ugv','ucav'].every(t=>units.some(u=>u.o===0&&u.type===t))`)) break }
    r = await X(`['robot','ugv','ucav'].map(t=>units.filter(u=>u.o===0&&u.type===t).length)`); ck('robot, robot tank and combat drone come out of their buildings', r.every(n => n >= 1), r);
    r = await X(`(()=>{const d=units.find(u=>u.o===0&&u.type==='ucav');return [d.air,AIRFUEL.ucav,d.fuel>100||d.fuel==null]})()`); ck('combat drone flies and has fuel', r[0] === 1 && r[1] === 8100, r);
    // techs
    r = await X(`(()=>{const p=P[0];const a0=p.m.gunAtk,t0=p.m.train;for(const t of ['guided','composite','computers','aitarget','reactive','automation'])if(!p.techs.includes(t))p.techs.push(t);recomputeMods(p);return [p.m.gunAtk-a0,p.m.train>t0,B.smith.tech.includes('aitarget'),B.factory.tech.includes('automation')]})()`);
    ck('three Robotic techs apply', r[0] >= 8 && r[1] && r[2] && r[3], r);
    // stealth bomber: unseen until it bombs
    r = await X(`(()=>{const tc=blds.find(b=>b.o===0&&b.type==='tc');const bm=mkUnit('bomber',0,tc.x+10,tc.y-8);bm.gnd=0;bm.fl=null;bm.alt=1;const e=mkUnit('aagun',1,tc.x+12,tc.y-8);e.stance='pas';window.SB=bm.id;window.SE=e.id;return [camoOn(bm),nearestEnemy(e,12,false)===bm,unitArtName(bm)[0]]})()`);
    ck('stealth bomber is unseen by enemy guns', r[0] && !r[1] && /stealth/.test(r[2]), r);
    await X(`(()=>{const bm=ents.get(SB);bm.wx=S.t+5;return 1})()`); r = await X(`camoOn(ents.get(SB))`); ck('it shows for a few seconds after bombing', r === false, r);
    r = await X(`(()=>{const bm=mkUnit('bomber',1,30,30);bm.gnd=0;const a=camoOn(bm);P[1].phase=10;const b=camoOn(bm);kill(bm,null,true);return [a,b]})()`); ck('stealth belongs to the Robotic age only', r[0] === false && r[1] === true, r);
    // robot dog finds hidden things
    r = await X(`(()=>{const tc=blds.find(b=>b.o===0&&b.type==='tc');const s=mkUnit('sniper',1,tc.x+14,tc.y+10);s.stance='pas';const d=mkUnit('robodog',0,tc.x+17,tc.y+10);d.stance='pas';window.SN=s.id;return camoOn(s)})()`); const hidden0 = r;
    await run(12); r = await X(`camoOn(ents.get(SN))`); ck('robot dog exposes a hidden sniper near it', hidden0 === true && r === false, [hidden0, r]);
    // great machines
    r = await X(`(()=>{const p=P[0];const a=unitOk(p,'titan',null);const f=blds.find(q=>q.o===0&&q.type==='factory'&&q.built>=1);f.queue=[{u:'titan',p:0,n:1}];const b=unitOk(p,'titan',null);return [a,b,bossHas(p)]})()`);
    ck('only one great machine: a second cannot be queued', r[0] && !r[1] && r[2], r);
    for (let k = 0; k < 30; k++) { await run(300); if (await X(`units.some(u=>u.o===0&&u.type==='titan')`)) break }
    r = await X(`(()=>{const t=units.find(u=>u.o===0&&u.type==='titan');return t?[uMaxHp(t)>=12000,t.r,unitOk(P[0],'titan',null),canHitTarget(t,{k:'u',air:1,gnd:0,type:'jet'})]:null})()`);
    ck('Titan Walker is built, huge, and can shoot aircraft', r && r[0] && r[1] > .6 && !r[2] && r[3], r);
    await X(`(()=>{const t=units.find(u=>u.o===0&&u.type==='titan');kill(t,null,true)})()`); r = await X(`unitOk(P[0],'titan',null)`); ck('after it is destroyed another can be built', r === true, r);
    // earlier ages: juggernaut at the castle (Kingdom), land battleship at the factory (Great War), conversion
    await game({ startAge: 3, quick: 1 }); await run(40); await X(`for(const u of units.slice())if(U[u.type].boss)kill(u,null,true);1`); 
    r = await X(`(()=>{let c=blds.find(b=>b.o===0&&b.type==='castle');if(!c){const tc=blds.find(b=>b.o===0&&b.type==='tc');let s=null;for(let y=tc.y-14;y<tc.y+14&&!s;y++)for(let x=tc.x-14;x<tc.x+14;x++)if(canPlace('castle',x,y,0)){s=[x,y];break}c=mkBld('castle',0,s[0],s[1],true)}window.CS=c.id;return [trainList(c).includes('juggernaut'),unitOk(P[0],'juggernaut',c)]})()`);
    ck('Kingdom age: the castle can build a War Juggernaut', r[0] && r[1], r);
    r = await X(`(()=>{const c=ents.get(CS);const j=mkUnit('juggernaut',0,c.x-2,c.y-2);window.JG=j.id;const p=P[0];p.phase=7;recomputeMods(p);eraShift(p);const u=units.find(q=>q.o===0&&U[q.type].boss);return [u&&u.type,trainList(c).includes('juggernaut'),trainList({type:'factory',o:0}).includes('landship')]})()`);
    ck('Great War: the juggernaut becomes a Land Battleship, built at the factory from then on', r[0] === 'landship' && !r[1] && r[2], r);
    r = await X(`(()=>{const p=P[0];p.phase=10;recomputeMods(p);eraShift(p);const u=units.find(q=>q.o===0&&U[q.type].boss);return u&&u.type})()`); ck('Robotic age: it becomes a Titan Walker', r === 'titan', r);
    // leaflets
    await game({ startAge: 8, peace: 0 }); await run(30);
    r = await X(`(()=>{const tc=blds.find(b=>b.o===0&&b.type==='tc');for(const u of units.slice())if(u.o===1&&isMil(u))kill(u,null,true);const x=tc.x+16,y=tc.y+4;const es=[];for(let k=0;k<5;k++){const e=mkUnit('infantry',1,x+k*.6,y);e.stance='pas';e.hp=uMaxHp(e)*(.3+k*.15);es.push(e.id)}const tk=mkUnit('tank',1,x+1,y+1);tk.stance='pas';const pl=mkUnit('transport',0,x-8,y);pl.gnd=0;pl.fl=null;pl.alt=1;window.LF={es,tk:tk.id,pl:pl.id,x,y};const g0=P[0].res.gold;const ok=cast120(pl,'leaflet',x+1,y);return [abils120(pl).includes('leaflet'),ok,g0-P[0].res.gold]})()`);
    ck('transport plane has Leaflet drop; it costs 150 gold', r[0] && r[1] && r[2] === 150, r);
    for (let k = 0; k < 20; k++) { await run(20); if (await X(`LF.es.filter(id=>ents.get(id)&&ents.get(id).o===0).length`) > 0) break }
    r = await X(`[LF.es.filter(id=>ents.get(id)&&ents.get(id).o===0).length,ents.get(LF.tk).o,ents.get(LF.es[0]).o,ents.get(LF.es[4]).o]`);
    ck('three foot soldiers change sides, the most hurt first; the tank does not', r[0] === 3 && r[1] === 1 && r[2] === 0 && r[3] === 1, r);
    r = await X(`(()=>{const h=mkUnit(CIVS[P[1].civ].hero,1,LF.x+1,LF.y+2);const e=ents.get(LF.es[4]);const rb=mkUnit('robot',1,LF.x+5,LF.y+5);return [leafOk(e),leafOk(rb),leafOk(ents.get(LF.es[0]))]})()`);
    ck('a hero nearby keeps men loyal; robots cannot be turned; nobody turns twice in a row', r[0] === false && r[1] === false && r[2] === false, r);
    // computer use of leaflets
    r = await X(`(()=>{const e=blds.find(b=>b.o===1&&b.type==='tc');for(const u of units.slice())if(u.o===0&&isMil(u))kill(u,null,true);const mine=[];for(let k=0;k<6;k++){const u=mkUnit('infantry',0,e.x-8+k*.6,e.y-8);u.stance='pas';u.hp=9e5;mine.push(u.id)}const pl=mkUnit('transport',1,e.x-12,e.y-8);pl.gnd=0;pl.fl=null;pl.alt=1;P[1].res.gold=9000;P[1].res.food=9000;window.AL={mine,pl:pl.id};return 1})()`);
    let turned = 0; for (let k = 0; k < 40 && !turned; k++) { await run(40); turned = await X(`AL.mine.filter(id=>ents.get(id)&&ents.get(id).o===1).length`); await X(`(()=>{const pl=ents.get(AL.pl),m=ents.get(AL.mine[0]);if(pl&&m){pl.fuel=200;pl.gnd=0;pl.fl=null;if(!(pl.x21&&pl.x21.run)&&Math.hypot(pl.x-m.x,pl.y-m.y)>12){pl.x=m.x-6;pl.y=m.y;pl.task=null;pl.path=null}}})()`) }
    r = await X(`(()=>{const pl=ents.get(AL.pl);return [P[1].ai.leafs||0,pl?[pl.task&&pl.task.k,pl.x21&&pl.x21.run,Math.round(pl.x),Math.round(pl.y),pl.gnd,pl.fl&&pl.fl.st]:'dead',AL.mine.map(id=>{const u=ents.get(id);return u?[u.o,Math.round(u.x),Math.round(u.y),leafOk(u),steady(u)]:'x'})]})()`); ck('computer players drop leaflets on your soldiers too', turned >= 1 && r[0] >= 1, [turned, r]);
    // hotkeys
    await game({ startAge: 2 }); await run(30); await X(`(()=>{const tc=blds.find(b=>b.o===0&&b.type==='tc');for(let k=0;k<4;k++)mkUnit('knight',0,tc.x-2,tc.y-2);sel=[];1})()`);
    await p.keyboard.press(','); r = await X(`[sel.length,units.filter(u=>u.o===0&&isMil(u)&&!u.gar).length]`); ck('comma selects the whole army', r[0] === r[1] && r[0] >= 4, r);
    await X(`sel=[];1`); await p.keyboard.press('i'); r = await X(`sel.length`); ck('I selects idle soldiers', r >= 4, r);
  });
  await sec('d', async () => {
    // review fixes
    await game({ startAge: 10, rivals: 2 }); r = await X(`(()=>{for(const q of P)quickTown(q);return P.map(q=>units.filter(u=>u.o===q.i&&U[u.type].boss).length)})()`);
    ck('a ready-made army has exactly one great machine', r.every(n => n === 1), r);
    await game({ startAge: 10, rivals: 1 }); r = await X(`(()=>{quickTown(P[1],true);return units.filter(u=>u.o===1&&U[u.type].boss).length})()`); ck('...and none when asked for none (an invader on Easy)', r === 0, r);
    await game({ startAge: 4, rivals: 1 }); r = await X(`(()=>{for(const q of P)quickTown(q);return P.map(q=>units.filter(u=>u.o===q.i&&u.type==='juggernaut').length)})()`); ck('...a Juggernaut in the earlier ages', r.every(n => n === 1), r);
    await game({ startAge: 3, rivals: 1, peace: 0 }); await run(30); await X(wipe); await run(60);
    r = await X(`[running,document.querySelector('#freeBtn').hidden]`); await p.click('#freeBtn'); await run(40);
    r = await X(`(()=>{endGame(true,'hill');return [running,S.free,document.querySelector('#end').hidden]})()`);
    ck('after Keep playing, an old Wonder or the hill cannot end the game', r[0] === true && r[1] === 1 && r[2] === true, r);
    r = await X(`(()=>{endGame(false,'lost');return [running,!document.querySelector('#end').hidden]})()`); ck('...but the game can still be lost', r[0] === false && r[1] === true, r);
    await game({ startAge: 3, rivals: 1, allies: 1, peace: 0 }); await run(30); await X(wipe); await run(60); await p.click('#freeBtn'); await run(40);
    r = await X(`(()=>{const al=P.find(q=>q.i&&q.alive&&myTeam(q.i));S.hill={x:8,y:8,o:al.i,t:500};const w=mkBld('wonder',al.i,blds.find(b=>b.o===al.i&&b.type==='tc').x+7,blds.find(b=>b.o===al.i&&b.type==='tc').y+7,true);w.wonderT=S.t-9999;window.WW=w.id;S.wonderWin=1;return [S.free,breakAlly(al.i)]})()`); await run(60);
    const r2 = await X(`[running,S.free,S.hill.t,Math.round(S.t-ents.get(WW).wonderT)]`); ck('when an ally turns, time on the hill and an old Wonder start counting afresh', r[0] === 1 && r[1] === true && r2[0] === true && r2[1] === 0 && r2[2] < 100 && r2[3] < 100, [r, r2]);
    await game({ startAge: 3, rivals: 2, peace: 0 }); await run(30);
    r = await X(`(()=>{for(const u of units.slice())if(u.o===1)kill(u,null,true);const tc=blds.find(b=>b.o===1&&b.type==='tc');const other=blds.find(b=>b.o===1&&b.type!=='tc'&&capturable(b))||mkBld('barracks',1,tc.x+7,tc.y,true);const n0=blds.filter(b=>b.o===0).length,n2=blds.filter(b=>b.o===2).length;kill(tc,0);hit(other,1,2,null);defeat(P[1]);return [blds.filter(b=>b.o===0).length-n0,blds.filter(b=>b.o===2).length-n2,S.lk[1],S.lh[1]]})()`);
    ck('the town goes to whoever struck the decisive blow, not the last to scratch it', r[0] >= 1 && r[1] === 0 && r[2] === 0, r);
    await game({ startAge: 9, rivals: 2, peace: 0 }); await run(30);
    r = await X(`(()=>{for(const u of units.slice())if(u.o===1&&!canBuild(u))kill(u,null,true);const tc=blds.find(b=>b.o===1&&b.type==='tc');S.lk={1:0};const s=trSpot(tc.x+12,tc.y+12,5,5,0);const d=mkBld('ammodump',1,s.x+1,s.y+1,true);const v=units.find(u=>u.o===1&&canBuild(u));v.x=bcx(d)+1.2;v.y=bcy(d)+1.2;v.hp=5;kill(d,2);return [v.dead===true,S.lk[1],blastBy]})()`);
    ck('a depot blast that kills a builder is credited to whoever blew up the depot', r[0] && r[1] === 2 && r[2] === -1, r);
    await game({ startAge: 3, rivals: 1, peace: 0, vmode: 'castle' }); await run(30);
    r = await X(`(()=>{const tc=blds.find(b=>b.o===1&&b.type==='tc');const c=mkBld('castle',1,tc.x+8,tc.y+8,true);const n0=blds.filter(b=>b.o===0).length;S.lh={};convert(c,0);const left=blds.filter(b=>b.o===1&&capturable(b)).length;defeat(P[1]);return [left,blds.filter(b=>b.o===0).length-n0,blds.filter(b=>b.o===1).length]})()`);
    ck('capturing the last castle hands over the rest of the town', r[0] > 0 && r[1] >= r[0] + 1 && r[2] === 0, r);
  });
  console.log('RESULT pass ' + pass + ' fail ' + fail + ' errs ' + errs.length, errs.slice(0, 3)); await b.close();
})();
