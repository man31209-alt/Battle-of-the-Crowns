// v120 through the real buttons and taps (touch flow)
const { chromium } = require('playwright');
let pass = 0, fail = 0; const ok = (n, c, i) => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + '  ' + JSON.stringify(i)) };
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 844, height: 390 }, hasTouch: true });
  const errs = []; p.on('pageerror', e => errs.push(String(e.stack || e).slice(0, 300))); p.on('dialog', d => d.accept('Sgt Rock'));
  await p.goto('http://localhost:8765/'); await p.waitForTimeout(1500);
  const X = c => p.evaluate(c => __boc.X(c), c); const run = async n => { await p.evaluate(n => { __boc.X('paused=false'); __boc.fast(n) }, n) };
  await X("newGame({civ:'english',map:'islands',size:'s',rivals:1,allies:0,diff:0,peace:1,vmode:'conquest',res:'high',pop:200,seasons:0,nofog:1,deep:1,startAge:9},false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay();paused=false;S.peace=0;for(const r of ['food','wood','gold','stone'])P[0].res[r]=9000;for(const u of units.filter(u=>u.o===1&&isMil(u)))kill(u,null,true);P[1].ai=null");
  const look = (x, y) => X("(()=>{cam.z=1.2;const q=PJ(" + x + "," + y + ",0);cam.x=q[0]-VW/2/cam.z;cam.y=q[1]-VH/2/cam.z})()");
  const tapW = (x, y, mode) => X("(()=>{const q=PJ(" + x + "," + y + ",0);tap((q[0]-cam.x)*cam.z,(q[1]-cam.y)*cam.z,'" + (mode || 'smart') + "',false);renderPanel()})()");
  const click = a => p.evaluate(a => { const e = document.querySelector('[data-a="' + a + '"]'); if (!e) return 'no button ' + a; e.click(); return 'ok' }, a);
  // 1 build an oil rig from the villager build menu on deep water
  let r = await X("(()=>{const v=units.find(u=>u.o===0&&u.type==='villager');sel=[v.id];panelDirty=true;lastSig='';renderPanel();const tc=blds.find(b=>b.o===0&&b.type==='tc');let s=null,bd=1e9;for(let y=6;y<H-6;y++)for(let x=6;x<W-6;x++){if(!canPlace('oilrig',x,y,0,false))continue;const d=Math.hypot(x-tc.x,y-tc.y);if(d<bd){bd=d;s={x,y}}}window.rg=s;return {s,tabs:[...document.querySelectorAll('#panel [data-a]')].map(e=>e.dataset.a).filter(a=>/tab|build/.test(a)).slice(0,12)}})()");
  console.log('menu', JSON.stringify(r).slice(0, 300));
  r = await X("(()=>{act('build:oilrig');return placing&&placing.type})()"); await look('rg.x+1', 'rg.y+1'); await tapW('rg.x+.5', 'rg.y+.5', 'smart');
  let r2 = await X("(()=>{const g=placing&&{tx:placing.tx,ty:placing.ty};confirmPlace();const b=blds.find(b=>b.o===0&&b.type==='oilrig');return {g,made:!!b,built:b&&b.built}})()");
  await run(1400);
  let r3 = await X("(()=>{const b=blds.find(b=>b.o===0&&b.type==='oilrig');const v=units.filter(u=>u.o===0&&u.task&&u.task.k==='build'&&u.task.id===b.id).length;return {built:b.built,hp:Math.round(b.hp),max:bMaxHp(b),stuckBuilders:v}})()");
  ok('oil rig placed from the build menu and builds itself', r === 'oilrig' && r2.made && r3.built >= 1 && r3.hp === r3.max && r3.stuckBuilders === 0, [r, r2, r3]);
  // 2 sea mine likewise
  r = await X("(()=>{placing=null;const v=units.find(u=>u.o===0&&u.type==='villager');sel=[v.id];act('build:seamine');let s=null;for(let d=4;d<14&&!s;d++)for(const [dx,dy] of [[d,0],[0,d],[-d,0],[0,-d],[d,d],[-d,-d]])if(!s&&canPlace('seamine',rg.x+dx,rg.y+dy,0,false))s={x:rg.x+dx,y:rg.y+dy};window.sm=s;return placing&&placing.type})()"); await tapW('sm.x+.5', 'sm.y+.5', 'smart');
  r2 = await X("(()=>{confirmPlace();placing=null;return blds.filter(b=>b.o===0&&b.type==='seamine').length})()"); await run(200);
  r3 = await X("blds.filter(b=>b.o===0&&b.type==='seamine'&&b.built>=1).length");
  ok('sea mine placed and armed', r === 'seamine' && r2 >= 1 && r3 >= 1, [r, r2, r3]);
  // 3 command post: button, then tap the map
  r = await X("(()=>{const tc=blds.find(b=>b.o===0&&b.type==='tc');const s=aiSpot(0,'cmdpost',tc.x+2,tc.y+2,4,10);const c=mkBld('cmdpost',0,s[0],s[1],true);c.hp=bMaxHp(c);window.cp=c.id;const g=spotsNear({x:tc.x+2,y:tc.y+9},1,0)[0];const e=mkUnit('infantry',1,g.x,g.y);e.stance='pas';window.en=e.id;window.eg=g;sel=[c.id];panelDirty=true;lastSig='';renderPanel();return [...document.querySelectorAll('#panel [data-a^=\"v120:\"]')].map(e=>e.dataset.a+(e.disabled?'(off)':''))})()");
  const c1 = await click('v120:call.art'); await look('eg.x', 'eg.y'); await tapW('eg.x', 'eg.y', 'smart');
  r2 = await X("({calls:V().calls.length,aim:!!aim120})"); await run(160);
  r3 = await X("({enemyAlive:ents.has(en),calls:V().calls.length})");
  ok('command post: press Artillery barrage, tap the map, shells land', /call.art/.test(r.join()) && c1 === 'ok' && r2.calls === 1 && !r2.aim && !r3.enemyAlive, [r, c1, r2, r3]);
  // 4 aimed ability from the unit panel: smoke
  r = await X("(()=>{const g=spotsNear({x:eg.x+3,y:eg.y},1,0)[0];const h=mkUnit('howitzer',0,g.x,g.y);window.hz=h.id;sel=[h.id];panelDirty=true;lastSig='';renderPanel();return [...document.querySelectorAll('#panel [data-a^=\"v120:\"]')].map(e=>e.dataset.a)})()");
  const c2 = await click('v120:ab.smoke'); await tapW('eg.x+1', 'eg.y+3', 'smart');
  r2 = await X("({smoke:V().smoke.length,aim:!!aim120})");
  ok('howitzer: press Smoke screen, tap the map', c2 === 'ok' && r2.smoke === 1 && !r2.aim, [r, r2]);
  // 5 queue toggle button and name button
  const c3 = await click('v120:queue'); r = await X("queueOn"); await click('v120:queue'); const c4 = await click('v120:name'); r2 = await X("ents.get(hz).nm");
  ok('Queue orders toggles; Name button names the unit', c3 === 'ok' && r === true && c4 === 'ok' && r2 === 'Sgt Rock', [r, r2]);
  // 6 a building you cannot afford becomes a plan, shown and cancellable
  r = await X("(()=>{const v=units.find(u=>u.o===0&&u.type==='villager');sel=[v.id];const sv=Object.assign({},P[0].res);for(const k of ['food','wood','gold','stone'])P[0].res[k]=0;act('build:house');const tc=blds.find(b=>b.o===0&&b.type==='tc');const s=aiSpot(0,'house',tc.x+2,tc.y+2,5,12);window.hs=s;window.sv=sv;return placing&&placing.type})()"); await look('hs[0]', 'hs[1]'); await tapW('hs[0]+.5', 'hs[1]+.5', 'smart');
  r2 = await X("(()=>{confirmPlace();placing=null;const n=V().plans.length;sel=[units.find(u=>u.o===0&&u.type==='villager').id];panelDirty=true;lastSig='';renderPanel();const has=!!document.querySelector('[data-a=\"v120:noplans\"]');return {n,has}})()");
  const c5 = await click('v120:noplans'); r3 = await X("(()=>{Object.assign(P[0].res,sv);return V().plans.length})()");
  ok('unaffordable building becomes a plan; Clear plans removes it', r === 'house' && r2.n === 1 && r2.has && c5 === 'ok' && r3 === 0, [r, r2, r3]);
  // 7 embargo through the leader chat
  r = await X("(()=>{const p1=P[1];aiInit(p1,0);const before=embMul(1);chatSay(p1,'embargo');return {before,after:embMul(1),has:CHAT_ASKS.some(a=>a.k==='embargo'||a[0]==='embargo'||a.id==='embargo')}})()");
  ok('embargo asked for in the leader chat halves the rival trade', r.before === 1 && r.after === .5, r);
  await p.screenshot({ path: '/tmp/claude-0/sp/ui120.png' });
  console.log('RESULT pass', pass, 'fail', fail, 'errs', errs.length, errs.slice(0, 3).join(' | ')); await b.close();
})();
