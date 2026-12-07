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
    r = await X(`[AIRFUEL.jet,AIRFUEL.biplane,AIRFUEL.drone]`); ck('aircraft fuel doubled', r[0] === 220 && r[1] === 140 && r[2] === 400, r);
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
  console.log('RESULT pass ' + pass + ' fail ' + fail + ' errs ' + errs.length, errs.slice(0, 3)); await b.close();
})();
