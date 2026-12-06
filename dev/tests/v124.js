// checks for the v124 playtest punch list
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); const errs = []; p.on('pageerror', e => errs.push(String(e.stack || e).slice(0, 300)));
  await p.goto('http://localhost:8765/'); await p.waitForTimeout(3500);
  const X = c => p.evaluate(c => __boc.X(c), c); const run = n => p.evaluate(n => { __boc.X('paused=false'); __boc.fast(n) }, n);
  let pass = 0, fail = 0; const ck = (n, ok, d) => { ok ? pass++ : fail++; console.log((ok ? 'PASS ' : 'FAIL ') + n + (ok ? '' : '  ' + JSON.stringify(d))) };
  const game = (o) => X(`newGame(Object.assign({civ:'english',map:'mainland',size:'s',rivals:1,allies:0,diff:1,peace:99,vmode:'conquest',res:'std',pop:200,seasons:0},${JSON.stringify(o || {})}),false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay();paused=false;for(const r in P[0].res)P[0].res[r]=9999;1`);
  let r;
  // 11 map sizes
  r = []; for (const s of ['s', 'm', 'l']) { await game({ size: s }); r.push(await X('W')) }
  ck('map sizes: small 160, medium 216, large 276 (three times the old large area)', r.join() === '160,216,276', r);
  await X(`showTitle();MISS.find(m=>m.id==='t6').start()`); await p.waitForTimeout(400); await p.click('#storyGo'); await p.waitForTimeout(2500); r = await X(`[W,S.mission&&S.mission.id]`);
  ck('map sizes: missions and lessons keep the size they were built for', r[0] === 96 || r[0] === 128, r); await X(`running=false;showTitle()`); await p.waitForTimeout(300);
  // 1 screen shake
  await game(); r = await X(`(()=>{const tc=blds.find(b=>b.o===0);centerOn(tc.x,tc.y);for(let k=0;k<20;k++)impact(tc.x,tc.y,6,4,'#fff',1);const s=shk();return [SHAKE,s[0],s[1]]})()`);
  ck('screen shake: explosions no longer move the screen', r.every(v => v === 0), r);
  // 2 old units
  r = await X(`(()=>{const tc=blds.find(b=>b.o===0);P[0].phase=7;recomputeMods(P[0]);eraShift(P[0]);const q=freeAround(tc);const L=['archer','knight','ram','pikeman','militia','lightcav','longbow','stower'];for(const t of L)mkUnit(t,0,q.x+Math.random(),q.y+Math.random())._w=t;return 1})()`);
  await run(20 * 6); r = await X(`units.filter(u=>u.o===0&&u._w).map(u=>u._w+'>'+u.type+':'+U[u.type].ph)`);
  ck('old units: stragglers that turn up after the age changed are re-equipped within a few seconds', r.length === 8 && r.every(s => +s.split(':')[1] >= 5), r);
  r = await X(`(()=>{const tc=blds.find(b=>b.o===0);const q=freeAround(tc);const h=mkUnit('villager',0,q.x,q.y),m=mkUnit('monk',0,q.x,q.y);return 1})()`); await run(20 * 6);
  r = await X(`[units.filter(u=>u.o===0&&u.type==='villager').length>0,units.filter(u=>u.o===0&&u.type==='monk').length>0]`); ck('old units: villagers and priests are left alone', r[0] && r[1], r);
  // 3 modern computer does not build siege towers
  await game({ startAge: 9, peace: 0, diff: 2 }); await X(`(()=>{const tc=blds.find(b=>b.o===0);for(let k=0;k<10;k++){for(const [x,y] of [[tc.x-4+k,tc.y-4],[tc.x-4+k,tc.y+7]]){const i=y*W+x;if(!ter[i]&&!occ[i]&&!block[i])mkBld('wall',0,x,y,true)}}for(const u of units)if(u.o===0)u.hp=1e6;for(const b of blds)if(b.o===0)b.hp=1e7})()`);
  await run(20 * 60 * 5); r = await X(`[aiScout(P[1])&&P[1].ai.seen.walls,units.filter(u=>u.o===1&&(u.type==='stower'||u.type==='ram'||u.type==='treb')).length,blds.filter(b=>b.o===1).reduce((a,b)=>a+b.queue.filter(q=>q.u==='stower').length,0)]`);
  ck('modern computer: sees the walls but does not build siege towers, rams or trebuchets', r[0] >= 6 && r[1] === 0 && r[2] === 0, r);
  // 6 play styles
  await game({ rivals: 3, size: 'm' }); r = await X(`P.filter(q=>q.ai).map(q=>q.ai.pers)`); ck('play styles: three rivals get three different styles', new Set(r).size === 3, r);
  r = await X(`[Object.keys(AIPERS).length,Object.keys(AIPERS).every(k=>PERS_D[k]&&TAUNT_P[k]&&AISPREAD[k]),aiTowCap({pers:'turtle',diff:1}),aiTowCap({pers:'rusher',diff:1})]`); ck('play styles: five styles, each with a description, lines and a spread', r[0] === 5 && r[1] && r[2] > r[3], r);
  await game({ rivals: 3, size: 's', diff: 3, startAge: 7, peace: 0 }); await X(`S.spectate=1;for(const u of units)if(u.o===0)u.hp=1e6;for(const b of blds)if(b.o===0)b.hp=1e7`); await run(20 * 60 * 9); await run(20 * 60 * 9);
  r = await X(`P.filter(q=>q.ai).map(q=>blds.filter(b=>b.o===q.i&&/^(tower|sentry|btower|bunker)$/.test(b.type)).length)`); ck('play styles: on Hardest from the Great War, nobody has more than 16 towers and bunkers after 18 minutes', r.every(n => n <= 16), r);
  await game({ rivals: 3, size: 'm' });
  // 7 pace
  r = await X(`(()=>{const a=P[1];const out=[];a.ai.diff=0;a.phase=0;P[0].phase=0;a.ai.pacePh=null;out.push(aiPaceHold(a));P[0].phase=1;out.push(aiPaceHold(a));P[0].phase=0;a.ai.diff=1;out.push(aiPaceHold(a));a.phase=1;a.ai.pacePh=null;out.push(aiPaceHold(a));a.ai.diff=3;out.push(aiPaceHold(a));a.ai.diff=1;a.ai.paceS=S.t-400;out.push(aiPaceHold(a));return out})()`);
  ck('pace: Easy waits for the player, Normal stays one age ahead at most, Hardest never waits, and nobody waits for ever', JSON.stringify(r) === '[true,false,false,true,false,false]', r);
  // 8 upgraded looks
  await game(); r = await X(`(()=>{const L=['tc','house','sentry','tower','storehouse','farmstead','barracks','range','stable','market'];return L.filter(t=>!ARTS.has('b_'+t+'_up'))})()`); ck('upgrades: ten upgraded paintings are in the art list', r.length === 0, r);
  await p.waitForTimeout(1500); r = await X(`(()=>{const a=bSprite('tc','west',0,2),b=bSprite('tc','west',0,2,undefined,undefined,1);return [a!==b,!!b.art,a.width+'x'+a.height,b.width+'x'+b.height]})()`); await p.waitForTimeout(1500);
  r = await X(`(()=>{sprC.clear&&0;const a=bSprite('tc',P[0].style,0,2),b=bSprite('tc',P[0].style,0,2,undefined,undefined,1);return [a!==b,!!b.art]})()`); ck('upgrades: an upgraded Town Center draws a different painting (the Keep)', r[0] && r[1], r);
  r = await X(`(()=>{P[0].phase=6;const a=bSprite('tc',P[0].style,0,2),b=bSprite('tc',P[0].style,0,2,undefined,undefined,1);P[0].phase=0;return a===b})()`); ck('upgrades: from the Renaissance on the era painting takes over', r === true, r);
  // 9 moat
  await game(); r = await X(`(()=>{const tc=blds.find(b=>b.o===0&&b.type==='tc');let cx=0,cy=0,ok=false;for(let t=0;t<400&&!ok;t++){cx=tc.x-14+((Math.random()*28)|0);cy=tc.y-14+((Math.random()*28)|0);ok=true;for(let y=cy-2;y<=cy+8&&ok;y++)for(let x=cx-2;x<=cx+8;x++){const i=y*W+x;if(x<2||y<2||x>W-3||y>H-3||ter[i]||occ[i]){ok=false;break}}}if(!ok)return 'nospot';for(let y=cy-2;y<=cy+8;y++)for(let x=cx-2;x<=cx+8;x++){const i=y*W+x;if(resT[i])clearRes(i);block[i]=0}for(const u of units.slice())if(Math.abs(u.x-cx-3)<6&&Math.abs(u.y-cy-3)<6){u.x=tc.x-1;u.y=tc.y-1}window.MC=[cx,cy];for(let k=0;k<7;k++)for(const [x,y] of [[cx+k,cy],[cx+k,cy+6],[cx,cy+k],[cx+6,cy+k]]){if(!occ[y*W+x])mkBld(x===cx+3&&y===cy+6?'drawbridge':'moat',0,x,y,true)}return blds.filter(b=>B[b.type].moat).length})()`);
  ck('moat: a ring of 23 moat pieces and a drawbridge is laid', r === 24, r); await run(30);
  r = await X(`(()=>{const [cx,cy]=MC;const mine=findPath(0,0,cx+3.5,cy+9.5,cx+3,cy+3,cx+3,cy+3,false),foe=findPath(1,0,cx+3.5,cy+9.5,cx+3,cy+3,cx+3,cy+3,false);const b=blds.find(b=>b.type==='drawbridge');const side=findPath(0,0,cx-2.5,cy+3.5,cx+3,cy+3,cx+3,cy+3,false);return [mine.partial,foe.partial,mine.pts.some(q=>(q.x|0)===b.x&&(q.y|0)===b.y),side.partial,side.pts.some(q=>(q.x|0)===b.x&&(q.y|0)===b.y),block[cy*W+cx],block[b.y*W+b.x]]})()`);
  ck('moat: your own side crosses only by the drawbridge, and the enemy cannot cross at all', r[0] === false && r[1] === true && r[2] && r[3] === false && r[4] && r[5] === 2 && r[6] === 3, r);
  r = await X(`(()=>{const [cx,cy]=MC;const m=blds.find(b=>b.type==='moat');kill(m,1);return [block[m.y*W+m.x],occ[m.y*W+m.x]]})()`); ck('moat: a filled-in piece is passable again', r[0] === 0 && r[1] === 0, r);
  r = await X(`(()=>{const [cx,cy]=MC;const m=blds.find(b=>b.type==='moat'&&!ents.get(occ[b.y*W+b.x]).dead);S.peace=0;P[1].team=1;const v=mkUnit('villager',0,cx+3.5,cy+3.5);v.hp=1e5;const m2=blds.find(b=>b.type==='moat'&&b.y===cy&&b.x===cx+3);if(!m2)mkBld('moat',0,cx+3,cy,true);const out=[];for(let k=0;k<4;k++){const u=mkUnit('longsword',1,cx-3+k*.5,cy+3.5);u.task={k:'atk',id:v.id};out.push(u.id)}window.AT=out;window.VV=v.id;return blds.filter(b=>B[b.type].moat).length})()`);
  const m0 = r; await run(20 * 40); r = await X(`[blds.filter(b=>B[b.type].moat).length,AT.map(id=>ents.get(id)).filter(u=>u&&!u.dead).map(u=>Math.round(Math.hypot(u.x-MC[0]-3.5,u.y-MC[1]-3.5)))]`);
  ck('moat: blocked attackers fill the ditch in and get through', r[0] < m0 && r[1].some(d => d <= 3), [m0, r]);
  await game(); r = await X(`(()=>{const tc=blds.find(b=>b.o===0&&b.type==='tc');for(let k=0;k<300;k++){const x=tc.x-12+((Math.random()*24)|0),y=tc.y-12+((Math.random()*24)|0),i=y*W+x;if(ter[i]||occ[i]||block[i]||resT[i])continue;const b=mkBld('moat',0,x,y,false);const b0=block[i];onBuilt(b,true);return [b0,block[i]]}return null})()`);
  ck('moat: a piece blocks from the moment it is finished', r && r[0] === 0 && r[1] === 2, r);
  await game({ size: 'l' }); r = await X(`(()=>{const u=units.find(u=>u.o===0);u.x=268.5;u.y=270.5;REPLAY=null;replayTick();const f=REPLAY.f[REPLAY.f.length-1];let ok=false;for(let i=0;i<f.u.length;i+=3)if(f.u[i]===268&&f.u[i+1]===270)ok=true;return [ok,f.u.constructor.name,f.b.constructor.name]})()`);
  ck('replay: positions past tile 255 on a Large map are recorded correctly', r[0] && r[1] === 'Uint16Array' && r[2] === 'Uint16Array', r);
  await game({ size: 'm', peace: 30 }); await X(`(()=>{const a=P[1];a.ai.pers='expander';a.ai.diff=3;for(const r in a.res)a.res[r]=6000;a.phase=2;recomputeMods(a)})()`); await run(20 * 60 * 5); await X(`for(const r in P[1].res)P[1].res[r]=Math.max(P[1].res[r],4000)`); await run(20 * 60 * 5);
  r = await X(`(()=>{const t=blds.filter(b=>b.o===1&&b.type==='tc');return [t.length,t.length>1?Math.round(Math.hypot(t[0].x-t[1].x,t[0].y-t[1].y)):0]})()`); ck('play styles: an Expansionist founds a second town well away from the first', r[0] >= 2 && r[1] >= 20, r);
  // 12 explore for every soldier
  await game({ fog: 1 }); r = await X(`(()=>{const tc=blds.find(b=>b.o===0&&b.type==='tc');const q=freeAround(tc);const a=mkUnit('militia',0,q.x,q.y),v=units.find(u=>u.o===0&&u.type==='villager');sel=[a.id];panelDirty=true;lastSig='';renderPanel();window.EX=a.id;return [abils120(a).indexOf('explore')>=0,abils120(v).indexOf('explore')>=0,[...document.querySelectorAll('#acts button')].some(e=>/Explore/.test(e.textContent)),explored.reduce((s,v)=>s+v,0)]})()`);
  ck('explore: a swordsman has the Explore button, a villager does not', r[0] && !r[1] && r[2], r); const e0 = r[3];
  await X(`cast120(ents.get(EX),'explore')`); await run(20 * 90); r = await X(`[explored.reduce((s,v)=>s+v,0),ents.get(EX)&&ents.get(EX).x21&&ents.get(EX).x21.auto]`);
  ck('explore: the swordsman walks off and uncovers the map on his own', r[0] > e0 * 1.5 && r[1] === 1, [e0, r]);
  // 4/5 hints
  await game(); r = await X(`(()=>{S.t=60;const v=V1();if(!v.caves.length)v.caves.push({x:blds[0].x+6,y:blds[0].y+6,m:(blds[0].y+6)*W+blds[0].x+7,k:'gold',amt:200});const c=v.caves[0];explored[c.y*W+c.x]=1;SETS.msg='all';toastEl.innerHTML='';hint124();const tc=blds.find(b=>b.o===0&&b.type==='tc');const t1=[...toastEl.children].map(e=>e.textContent).join('|');const q=freeAround(tc);mkBld('tunnel',0,Math.round(q.x)+3,Math.round(q.y)+3,true);hint124();mkBld('tunnel',0,Math.round(q.x)+6,Math.round(q.y)+3,true);hint124();return [t1,[...toastEl.children].map(e=>e.textContent).join('|'),S.h124]})()`);
  ck('hints: finding a cave, digging one tunnel entrance and joining two each explain what to do', /cave/i.test(r[0]) && /second entrance/.test(r[1]) && /come out of the other/.test(r[1]) && r[2].cave && r[2].t1 && r[2].t2, r);
  r = await p.evaluate(() => { const c = document.querySelector('#chatBtn'); const rr = c.getBoundingClientRect(); return [c.hidden, c.textContent.trim(), Math.round(rr.width)] }); ck('chat: the button says Talk and is on screen', r[0] === false && /Talk/.test(r[1]) && r[2] > 50, r);
  await p.click('#menuBtn').catch(() => { }); await p.waitForTimeout(300); r = await p.evaluate(() => { const c = document.querySelector('#chatBtn2'); return [document.querySelector('#pause').hidden, c && !c.hidden && !!c.offsetParent] });
  if (r[0]) { await X(`paused=true;$('#pause').hidden=false`); r = await p.evaluate(() => { const c = document.querySelector('#chatBtn2'); return [document.querySelector('#pause').hidden, c && !c.hidden && !!c.offsetParent] }) }
  await p.click('#chatBtn2'); await p.waitForTimeout(300); const r2 = await p.evaluate(() => [document.querySelector('#pause').hidden, document.querySelector('#chatScr').hidden]);
  ck('chat: the pause menu has Talk to leaders, and it opens the chat', r[1] && r2[0] && r2[1] === false, [r, r2]); await p.evaluate(() => document.querySelector('#chatClose').click());
  // 10 editor
  await X(`showTitle()`); await p.waitForTimeout(300); await p.evaluate(() => { document.querySelector('#edScr').hidden = false; document.querySelector('#edNew').click() }); await p.waitForTimeout(1200);
  r = await X(`[cam.x,cam.y]`); await p.waitForTimeout(2000); const c1 = await X(`[cam.x,cam.y]`); ck('editor: the map stays still', r[0] === c1[0] && r[1] === c1[1], [r, c1]);
  r = await p.evaluate(() => { const m = document.querySelector('#edMini'); if (!m) return null; const q = m.getBoundingClientRect(); const d = m.getContext('2d').getImageData(144, 72, 1, 1).data; return [m.hidden, Math.round(q.width), Math.round(q.left + q.width * .5), Math.round(q.top + q.height * .25), d[3]] });
  ck('editor: a preview of the whole map is shown', r && !r[0] && r[1] > 150 && r[4] === 255, r);
  await p.mouse.click(r[2], r[3]); await p.waitForTimeout(300); const c2 = await X(`(()=>{const w=toWorld(VW/2,VH/2);return [Math.round(w.x),Math.round(w.y),W]})()`);
  ck('editor: tapping the preview jumps to that spot (top quarter = far corner)', c2[0] < c2[2] * .35 && c2[1] < c2[2] * .35, c2);
  await p.click('#edPrev'); await p.waitForTimeout(300); r = await p.evaluate(() => { const q = document.querySelector('#edMini').getBoundingClientRect(); return [Math.round(q.width), Math.round(q.left + q.width * .5), Math.round(q.top + q.height * .75)] });
  await p.screenshot({ path: 'v124_edprev.png' }); await p.mouse.click(r[1], r[2]); await p.waitForTimeout(300); const c3 = await X(`(()=>{const w=toWorld(VW/2,VH/2);return [Math.round(w.x),Math.round(w.y),W]})()`); const w2 = await p.evaluate(() => Math.round(document.querySelector('#edMini').getBoundingClientRect().width));
  ck('editor: Preview makes it big, a tap goes there and it shrinks again', r[0] > 600 && c3[0] > c3[2] * .65 && c3[1] > c3[2] * .65 && w2 < 250, [r, c3, w2]);
  await X(`edChanged=0`); await p.evaluate(() => document.querySelector('#edExit').click()); await p.waitForTimeout(400); r = await p.evaluate(() => { const m = document.querySelector('#edMini'); return m.hidden }); ck('editor: the preview goes away with the editor', r === true, r);
  console.log('RESULT pass', pass, 'fail', fail, 'errs', errs.length, errs.slice(0, 3)); await b.close(); process.exit(fail || errs.length ? 1 : 0)
})();
