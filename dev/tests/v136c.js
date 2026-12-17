/* v136 part C: Tower Defence. node v136c.js  (server on :8765) */
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); const errs = []; p.on('pageerror', e => errs.push(String(e.stack || e).slice(0, 400)));
  await p.goto('http://localhost:8765/?seed=' + (process.env.SEED || 7)); await p.waitForTimeout(3000);
  const X = c => p.evaluate(c => __boc.X(c), c); const J = async c => JSON.parse(await X(c)); const run = n => p.evaluate(n => { __boc.X('paused=false'); __boc.fast(n) }, n);
  let pass = 0, fail = 0; const ck = (n, v, x) => { v ? pass++ : fail++; console.log((v ? 'PASS ' : 'FAIL ') + n + (v ? '' : '  ' + JSON.stringify(x))) };
  const begin = async () => { await X(`MISS.find(m=>m.id==='td').start();1`); await p.waitForTimeout(6000); await X(`document.querySelectorAll('.screen').forEach(s=>s.hidden=true);if(!running)beginPlay();paused=false;1`) };
  await X(`showMissions();1`); const card = await p.evaluate(() => { const e = document.querySelector('[data-mi="td"]'); return e ? e.parentElement.textContent.slice(0, 60) : null });
  ck('Tower Defence is on the missions screen', card && /Tower Defence/.test(card), card);
  await p.click('[data-mi="td"]'); await p.waitForTimeout(6000); await X(`document.querySelectorAll('.screen').forEach(s=>s.hidden=true);if(!running)beginPlay();paused=false;1`);
  const s0 = await J(`(()=>{const m=S.mission;const bk=(()=>{const tc=ents.get(m.tc);for(let r=5;r<20;r++)for(let a=0;a<40;a++){const x=tc.x+Math.round(Math.cos(a)*r),y=tc.y+Math.round(Math.sin(a)*r);if(canPlace('barracks',x,y,0,false)&&v120Place('barracks',x,y,0))return mkBld('barracks',0,x,y,true)}})();return JSON.stringify({id:m.id,road:m.road.length/2,wp:m.wp.length/2,lives:m.lives,mil:units.filter(u=>u.o===0&&isMil(u)).length,foe:units.filter(u=>u.o===1).length+blds.filter(b=>b.o===1).length,tc:trainList(ents.get(m.tc)),bk:bk?trainList(bk):null,exp:explored[m.sy*W+m.sx]})})()`);
  ck('it starts with a road to the town, no soldiers and no enemy town', s0.id === 'td' && s0.road > 20 && s0.wp > 3 && s0.lives === 25 && s0.mil === 0 && s0.foe === 0 && s0.exp === 1, s0);
  ck('only villagers can be trained, even from a barracks', s0.tc.length === 1 && s0.tc[0] === 'villager' && s0.bk && s0.bk.length === 0, s0);
  const pl = await J(`(()=>{const m=S.mission,rd=m.road,i=2*(rd.length>>2),x=rd[i],y=rd[i+1];P[0].res={food:9e4,wood:9e4,gold:9e4,stone:9e4};const on=canPlace('tower',x,y,0,false)&&v120Place('tower',x,y,0),why=v120Why('tower',x,y);let side=null;for(const [dx,dy] of [[2,2],[-2,-2],[2,-2],[-2,2],[3,0],[0,3],[-3,0],[0,-3]]){if(canPlace('tower',x+dx,y+dy,0,false)&&v120Place('tower',x+dx,y+dy,0)){side=mkBld('tower',0,x+dx,y+dy,true);break}}window.__tw=side&&side.id;return JSON.stringify({on,why,side:!!side})})()`);
  ck('nothing can be built on the road, but a tower goes up beside it', pl.on === false && /road must stay open/.test(pl.why) && pl.side, pl);
  const g0 = await X(`P[0].res.gold=1000;S.mission.next=S.t+1;1`); await run(60);
  const w1 = await J(`JSON.stringify({w:S.mission.wave,n:S.mission.ids.length,st:S.mission.ids.map(id=>ents.get(id).stance).filter(s=>s!=='pas').length})`);
  ck('a wave appears at the far end of the road', w1.w === 1 && w1.n >= 4 && w1.st === 0, w1);
  for (let i = 0; i < 5; i++) await run(400);
  const w2 = await J(`(()=>{const m=S.mission,t=ents.get(window.__tw);return JSON.stringify({lives:m.lives,k:m.k,n:m.ids.length,thp:t?t.hp:0,tmax:t?bMaxHp(t):0,gold:P[0].res.gold,tc:!!ents.get(m.tc),tchp:ents.get(m.tc).hp===bMaxHp(ents.get(m.tc))})})()`);
  ck('the attackers walk past the tower without fighting; those that arrive cost lives, those shot pay gold', w2.thp === w2.tmax && w2.tchp && w2.lives < 25 && w2.k + (25 - w2.lives) >= w1.n && (w2.k === 0 || w2.gold > 1000), w2);
  // save and load in the middle of a wave
  await X(`S.mission.next=S.t+1;1`); await run(120);
  const sv = await J(`(()=>{const m=S.mission;const a=m.ids.map(id=>{const u=ents.get(id);return [u.x,u.y]});const d=JSON.parse(JSON.stringify(saveData()));const ok=loadData(d);return JSON.stringify({ok,id:S.mission&&S.mission.id,n:S.mission.ids.length,n0:a.length,road:S.mission.road.length/2,lives:S.mission.lives,l0:m.lives})})()`);
  await X(`paused=false;S.mission.lives=25;1`); for (let i = 0; i < 3; i++) await run(400);
  const sv2 = await J(`JSON.stringify({n:S.mission.ids.length,lives:S.mission.lives,k:S.mission.k,w:S.mission.wave,tl:trainList(ents.get(S.mission.tc))})`);
  ck('a saved game carries on: the wave takes up the road again', sv.ok && sv.id === 'td' && sv.n === sv.n0 && sv.n > 0 && sv.road > 20 && (sv2.lives < sv.lives || sv2.k > 0) && sv2.tl.join() === 'villager', { sv, sv2 });
  // a new age on wave 4
  await begin();
  const a0 = await J(`(()=>{const m=S.mission;m.lives=25;m.wave=3;m.next=S.t+1;const ph=P[0].phase;const st=P[0].res.stone;return JSON.stringify({ph,st})})()`); await run(60);
  const a1 = await J(`JSON.stringify({ph:P[0].phase,fph:P[1].phase,w:S.mission.wave})`);
  ck('wave 4 brings a new age for both sides', a1.w === 4 && a1.ph === a0.ph + 1 && a1.fph === a1.ph, { a0, a1 });
  // win
  await X(`(()=>{const m=S.mission;for(const id of m.ids.slice()){const u=ents.get(id);if(u)kill(u,null,true)}m.ids=[];m.wave=20;m.lives=21;try{delete STARS.td}catch(e){}})();1`); await run(40);
  const win = await J(`JSON.stringify({end:!document.getElementById('end').hidden,ti:document.getElementById('endTitle').textContent,msg:document.getElementById('end').textContent.slice(0,400),stars:STARS.td,done:missDone.td})`);
  ck('twenty waves held is a victory with stars', win.end && /waves are broken/.test(win.msg) && win.stars && win.stars.s === 3 && win.done, win);
  // lose
  await begin(); await X(`S.mission.lives=1;S.mission.next=S.t+1;1`); for (let i = 0; i < 6; i++) await run(400);
  const lose = await J(`JSON.stringify({end:!document.getElementById('end').hidden,ti:document.getElementById('endTitle').textContent,lives:S.mission&&S.mission.lives})`);
  ck('the last life lost ends the game', lose.end && /Tower Defence: wave/.test(lose.ti), lose);
  // an ordinary game is untouched
  await X(`newGame({civ:'english',map:'mainland',size:'s',rivals:1,diff:1,peace:0,vmode:'conquest',res:'high',pop:200,seasons:0},false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay();paused=false;1`); await run(100);
  const nrm = await J(`(()=>{const tc=blds.find(b=>b.o===0&&b.type==='tc');return JSON.stringify({m:!!S.mission,tl:trainList(tc).length,why:v120Why('tower',tc.x+6,tc.y+6)||''})})()`);
  ck('an ordinary game keeps its soldiers and has no road rule', !nrm.m && nrm.tl > 1 && !/road must/.test(nrm.why), nrm);
  console.log('RESULT pass', pass, 'fail', fail, 'errs', JSON.stringify(errs.slice(0, 4))); await b.close();
})();
