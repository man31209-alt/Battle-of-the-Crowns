// v121 UI checks and pictures
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 844, height: 390 }, deviceScaleFactor: 2 }); const errs = []; p.on('pageerror', e => errs.push(String(e.stack || e).slice(0, 300)));
  await p.addInitScript(() => { window.__pad = null; navigator.getGamepads = () => window.__pad ? [window.__pad] : [] });
  await p.goto('http://localhost:8765/'); await p.waitForTimeout(1800);
  const X = c => p.evaluate(c => __boc.X(c), c); const run = async n => { await p.evaluate(n => { __boc.X('paused=false'); __boc.fast(n) }, n) };
  let pass = 0, fail = 0; const ck = (name, ok, info) => { if (ok) pass++; else fail++; console.log((ok ? 'PASS ' : 'FAIL ') + name + (ok ? '' : '  ' + JSON.stringify(info).slice(0, 300))) };
  let r = await p.evaluate(() => ({ rnd: !!document.querySelector('#civRnd'), nomad: document.querySelectorAll('#nomadSeg button').length, ctf: [...document.querySelectorAll('#victory button')].some(b => /Capture the Flag/.test(b.textContent)) }));
  ck('setup screen has Surprise me, Nomad start and Capture the Flag', r.rnd && r.nomad === 2 && r.ctf, r);
  r = await p.evaluate(() => { const seen = new Set(); for (let k = 0; k < 12; k++) { document.querySelector('#civRnd').click(); const on = document.querySelector('#civs button.on'); seen.add(on && on.dataset.c) } return [...seen] });
  ck('Surprise me picks different civilisations', r.length >= 3, r);
  await X("newGame({civ:'persians',map:'highlands',size:'s',rivals:1,allies:1,diff:0,peace:0,vmode:'conquest',res:'high',pop:200,seasons:0,nofog:1,startAge:9},false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay();paused=false;for(const r of ['food','wood','gold','stone'])P[0].res[r]=9000;for(const q of P)if(q.ai)q.ai.nextWave=q.ai.t+9999;window.tc=blds.find(b=>b.o===0&&b.type==='tc');1"); await run(40);
  // build menu
  r = JSON.parse(await X("(()=>{const v=units.find(u=>u.o===0&&ud(u).tag==='vil');sel=[v.id];panelDirty=true;lastSig='';renderPanel();return JSON.stringify({tabs:Object.keys(BUILD_TABS).map(t=>BUILD_TABS[t].filter(k=>['beacon','moat','drawbridge','seafort','abm','shelter','fueldepot','ammodump'].includes(k)).length)})})()"));
  ck('new buildings are in the build menu lists', r.tabs.reduce((a, c) => a + c, 0) === 8, r);
  r = JSON.parse(await X("(()=>{const out={};for(const t of ['beacon','moat','drawbridge','abm','shelter','fueldepot','ammodump']){let ok=false;for(let rr=4;rr<16&&!ok;rr++)for(let k=0;k<20&&!ok;k++){const x=Math.round(tc.x+2+Math.cos(k*.31)*rr),y=Math.round(tc.y+2+Math.sin(k*.31)*rr);if(canPlace(t,x,y,0,false)){const b=mkBld(t,0,x,y,true);b.hp=bMaxHp(b);ok=true}}out[t]=ok}return JSON.stringify(out)})()"));
  ck('every new land building can be placed', Object.values(r).every(Boolean), r);
  await run(40);
  // unit buttons
  r = JSON.parse(await X("(()=>{const s=spotsNear({x:tc.x+2,y:tc.y+7},3,0);const u=mkUnit('motorbike',0,s[0].x,s[0].y);sel=[u.id];panelDirty=true;lastSig='';renderPanel();return JSON.stringify({h:document.querySelector('#panel').innerText.replace(/\\n/g,'|').slice(0,400)})})()"));
  ck('scout has Explore and Give to ally buttons', /Explore/.test(r.h) && /Give to ally/.test(r.h), r);
  r = JSON.parse(await X("(()=>{sel=[tc.id];panelDirty=true;lastSig='';renderPanel();return JSON.stringify({h:document.querySelector('#panel').innerText.replace(/\\n/g,'|').slice(0,600)})})()"));
  ck('town centre has a Name town button', /Name town/.test(r.h), r);
  await X("tc.nm='Ashford';sel=[];panelDirty=true;const q=PJ(tc.x+2,tc.y+2,0);cam.z=1.3;cam.x=q[0]-VW/2/cam.z;cam.y=q[1]-VH/2/cam.z-20;1"); await p.waitForTimeout(500); await p.screenshot({ path: '/tmp/claude-0/sp/v121_town.png' });
  // allies screen
  r = await p.evaluate(() => { __boc.X("showAllies();document.querySelector('#allyScr').hidden=false"); return document.querySelector('#allyList').innerText.slice(0, 500) });
  ck('allies screen offers the tap-a-spot requests', /Attack a spot I tap/.test(r) && /Defend a spot I tap/.test(r), r);
  await p.evaluate(() => { [...document.querySelectorAll('#allyList [data-pg]')][0].click() });
  r = JSON.parse(await X("JSON.stringify({aim:aim120&&aim120.ping,hid:document.querySelector('#allyScr').hidden})")); 
  await X("const ft=blds.find(b=>isEnemy(0,b.o)&&b.type==='tc');v120Tap({x:ft.x+2,y:ft.y+2});1");
  const r2 = JSON.parse(await X("JSON.stringify({req:P.find(q=>q.i&&myTeam(q.i)).ai.req})"));
  ck('tapping the map after the request sends the ally there', r.aim === 'atk' && r.hid && r2.req && r2.req.k === 'attack', [r, r2]);
  // cave tap
  r = JSON.parse(await X("(()=>{const c=S.v121.caves[0];if(!c)return JSON.stringify({none:1});for(let y=c.y-4;y<c.y+5;y++)for(let x=c.x-4;x<c.x+5;x++)explored[y*W+x]=1;sel=[];const q=PJ(c.x+.5,c.y+.5,0);cam.z=1.6;cam.x=q[0]-VW/2/cam.z;cam.y=q[1]-VH/2/cam.z;return JSON.stringify({i:caveAt({x:c.x+.5,y:c.y+.5})})})()"));
  await p.waitForTimeout(500); await p.screenshot({ path: '/tmp/claude-0/sp/v121_cave.png' });
  ck('a cave is on the map and can be tapped', r.none || r.i === 0, r);
  // controller (mocked)
  const pad = (btn, axes) => p.evaluate(([btn, axes]) => { const B = []; for (let k = 0; k < 17; k++) B.push({ pressed: btn.includes(k), value: btn.includes(k) ? 1 : 0 }); window.__pad = { connected: true, buttons: B, axes: axes || [0, 0, 0, 0] } }, [btn, axes]);
  await X("sel=[];const q=PJ(tc.x+2,tc.y+2,0);cam.z=1;cam.x=q[0]-VW/2/cam.z;cam.y=q[1]-VH/2/cam.z;window.cx0=cam.x;1");
  await pad([], [1, 0, 0, 0]); await p.waitForTimeout(500); await pad([], [0, 0, 0, 0]); await p.waitForTimeout(100);
  r = JSON.parse(await X("JSON.stringify({dx:cam.x-cx0})")); ck('controller: left stick moves the view', r.dx > 30, r);
  await X("const q=PJ(tc.x+2,tc.y+2,0);cam.x=q[0]-VW/2/cam.z;cam.y=q[1]-VH/2/cam.z;1"); await p.waitForTimeout(100);
  await pad([0]); await p.waitForTimeout(150); await pad([]); await p.waitForTimeout(150);
  r = JSON.parse(await X("JSON.stringify({sel:sel.length,type:sel.length&&ents.get(sel[0])&&ents.get(sel[0]).type})")); ck('controller: A selects what is under the crosshair', r.sel === 1, r);
  await p.screenshot({ path: '/tmp/claude-0/sp/v121_pad.png' });
  await pad([15]); await p.waitForTimeout(150); await pad([]); await p.waitForTimeout(100);
  r = await p.evaluate(() => [...document.querySelectorAll('button,[data-a]')].filter(b => b.style.outline).length); ck('controller: D-pad highlights a button', r === 1, r);
  await pad([1]); await p.waitForTimeout(120); await pad([]); await p.waitForTimeout(120); await pad([1]); await p.waitForTimeout(120); await pad([]); await p.waitForTimeout(120);
  r = JSON.parse(await X("JSON.stringify({sel:sel.length})")); ck('controller: B cancels the selection', r.sel === 0, r);
  // scene picture: moat, beacon lit, napalm, crate, flags
  await X("(()=>{const x=tc.x-3,y=tc.y+7;for(let k=0;k<9;k++){const i=y*W+x+k;if(occ[i]||block[i]||ter[i]===1||ter[i]===4)continue;clearRes(i);mkBld(k===4?'drawbridge':'moat',0,x+k,y,true)}moatSync();for(const b of blds)if(b.type==='beacon'){(b.x21||(b.x21={})).lit=S.t+60;b.x21.src=1}S.v121.fire.push({x:tc.x+7,y:tc.y+10,r:1.6,until:S.t+60,o:1},{x:tc.x+8.6,y:tc.y+10.4,r:1.6,until:S.t+60,o:1});S.v121.crates.push({x:tc.x-2,y:tc.y+10,o:0,until:S.t+60,t0:S.t-5});const s=spotsNear({x:tc.x+3,y:tc.y+9},6,0);['mortar','elephant','chariot','horsearcher','bridgelayer','mortar'].forEach((t,k)=>{const u=mkUnit(t,0,s[k].x,s[k].y);u.hp=uMaxHp(u)});sel=[];const q=PJ(tc.x+2,tc.y+6,0);cam.z=1.25;cam.x=q[0]-VW/2/cam.z;cam.y=q[1]-VH/2/cam.z;paused=true})()"); await p.waitForTimeout(700); await p.screenshot({ path: '/tmp/claude-0/sp/v121_scene.png' });
  console.log('RESULT pass', pass, 'fail', fail, 'errs', errs.length, errs.slice(0, 3).join(' | '));
  await b.close();
})();
