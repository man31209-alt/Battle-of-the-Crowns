// hands-on with the mouse: hire mercenaries, capture a building, build a railway and ride a train
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); const errs = []; p.on('pageerror', e => errs.push(String(e.stack || e).slice(0, 300)));
  p.on('dialog', d => d.accept());
  await p.goto('http://localhost:8765/?seed=' + (process.env.SEED || 7)); await p.waitForTimeout(2500);
  const X = c => p.evaluate(c => __boc.X(c), c); const run = n => p.evaluate(n => { __boc.X('paused=false'); __boc.fast(n) }, n);
  let pass = 0, fail = 0; const ck = (n, ok, d) => { ok ? pass++ : fail++; console.log((ok ? 'PASS ' : 'FAIL ') + n + (ok ? '' : '  ' + JSON.stringify(d).slice(0, 700))) };
  const scr = async (x, y) => JSON.parse(await X(`(()=>{const q=PJ(${x},${y},0);return JSON.stringify([(q[0]-cam.x)*cam.z,(q[1]-cam.y)*cam.z])})()`));
  const tap = async (x, y, o) => { await noPopup(); const [sx, sy] = await scr(x, y); await p.mouse.click(sx, sy, o || {}); await p.waitForTimeout(150) };
  const noPopup = async () => { for (let k = 0; k < 3; k++) { const open = await p.evaluate(() => { const e = document.querySelector('#dipScr'); return e && !e.hidden }); if (!open) return; await p.waitForTimeout(600); await p.click('#dipNo').catch(() => {}); await p.waitForTimeout(200); await X(`paused=false;1`) } };
  const panelClick = async a => { await noPopup(); const box = await p.evaluate(a => { const e = document.querySelector('#panel [data-a="' + a + '"]'); if (!e) return null; e.scrollIntoView({ block: 'nearest' }); const r = e.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, no: e.classList.contains('no') } }, a); if (!box) return null; await p.mouse.click(box.x, box.y); await p.waitForTimeout(200); return box };
  const start = async (age, map) => { await X(`newGame({civ:'english',map:'${map}',size:'m',rivals:1,diff:0,peace:99,vmode:'conquest',res:'high',pop:200,startAge:${age},nofog:1,seasons:0},false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay();paused=false;document.getElementById('toasts').style.pointerEvents='none';1`); await p.waitForTimeout(700); await run(20) };

  // ---------- mercenary camp ----------
  await start(1, 'mainland');
  let r = JSON.parse(await X(`(()=>{const s=(S.sites||[]).find(s=>s.kind==='merc');if(!s)return JSON.stringify({none:1});for(let y=s.y-3;y<s.y+s.h+3;y++)for(let x=s.x-3;x<s.x+s.w+3;x++)if(x>=0&&y>=0&&x<W&&y<H)explored[y*W+x]=1;const sp=spotsNear({x:s.x+2,y:s.y+s.h+1},1,0)[0];const u=mkUnit('militia',0,sp.x,sp.y);P[0].res.gold=5000;cam.z=1;centerOn(s.x+2,s.y+2);sel=[];window.__s=s;return JSON.stringify({x:s.x,y:s.y,n:units.filter(u=>u.o===0).length,offers:s.offers})})()`));
  if (r.none) ck('a mercenary camp exists on the map', false, r); else {
    await p.waitForTimeout(400); await tap(r.x + 2, r.y + 2); await p.waitForTimeout(400);
    const open = await p.evaluate(() => { const e = document.querySelector('#mercScr'); return e && !e.hidden }); ck('clicking the camp with a unit beside it opens the hire screen', open, r);
    await p.screenshot({ path: 'play135_merc.png' });
    if (open) { const bt = await p.$('#mercList [data-hire].on'); if (bt) await bt.click(); await p.waitForTimeout(300); const r2 = JSON.parse(await X(`JSON.stringify({n:units.filter(u=>u.o===0).length,g:P[0].res.gold,st:__s.offers.map(o=>o.stock)})`)); ck('Hire adds the soldiers and takes the gold', r2.n > r.n && r2.g < 5000, [r, r2]); await p.keyboard.press('Escape'); await X(`document.querySelectorAll('.screen').forEach(e=>e.hidden=true);paused=false;1`) }
  }
  // ---------- capturing a building ----------
  r = JSON.parse(await X(`(()=>{S.peace=0;for(const u of units.slice())if(u.o===1&&ud(u).tag!=='vil')kill(u,null,true);const tc=blds.find(b=>b.o===1&&b.type==='tc');for(let r=7;r<16;r++){let ok=0;for(let a=0;a<24&&!ok;a++){const x=Math.round(tc.x+Math.cos(a/24*6.283)*r),y=Math.round(tc.y+Math.sin(a/24*6.283)*r);let f=1;for(let dy=-1;dy<=2&&f;dy++)for(let dx=-1;dx<=2&&f;dx++){const i=(y+dy)*W+x+dx;if(ter[i]!==0||block[i]||occ[i]||resT[i])f=0}if(f&&mkBld('house',1,x,y,true))ok=1}if(ok)break}let h=null,bd=-1;for(const b of blds){if(b.o!==1||b.dead||b.built<1||B[b.type].nocap||B[b.type].flat||B[b.type].wall||b.type==='tc'||(B[b.type].atk))continue;const d=Math.hypot(b.x-tc.x,b.y-tc.y);if(d>bd){bd=d;h=b}}if(!h)return JSON.stringify({none:1});const sp=spotsNear({x:h.x+B[h.type].w/2,y:h.y+B[h.type].h+1.5},6,0);const us=sp.map(q=>mkUnit('militia',0,q.x,q.y));window.__h=h;window.__us=us.map(u=>u.id);cam.z=1;centerOn(h.x+1,h.y+1);sel=[];return JSON.stringify({x:h.x,y:h.y,w:B[h.type].w,hh:B[h.type].h,type:h.type,cp:h.cp,ux:sp[0].x,uy:sp[0].y,n:us.length,cap:us.map(u=>capturer(u))})})()`));
  if (r.none) ck('an enemy building to capture exists', false, r); else {
    await p.waitForTimeout(400);
    // box-select the soldiers with a left-drag, then right-click the building
    const pts = JSON.parse(await X(`JSON.stringify(__us.map(i=>{const u=ents.get(i);const q=PJ(u.x,u.y,0);return [(q[0]-cam.x)*cam.z,(q[1]-cam.y)*cam.z]}))`)); const xs = pts.map(q => q[0]), ys = pts.map(q => q[1]);
    await p.mouse.move(Math.min(...xs) - 30, Math.min(...ys) - 50); await p.mouse.down({ button: 'right' }); await p.mouse.move(Math.max(...xs) + 30, Math.max(...ys) + 30, { steps: 6 }); await p.mouse.up({ button: 'right' }); await p.waitForTimeout(200);
    let n = await X(`sel.filter(i=>__us.includes(i)).length`); if (!n) { await p.mouse.move(Math.min(...xs) - 30, Math.min(...ys) - 50); await p.mouse.down(); await p.mouse.move(Math.max(...xs) + 30, Math.max(...ys) + 30, { steps: 6 }); await p.mouse.up(); await p.waitForTimeout(200); n = await X(`sel.filter(i=>__us.includes(i)).length`) }
    ck('a drag box selects the soldiers', n >= 4, [n, r]);
    await tap(r.x + r.w / 2, r.y + r.hh / 2, { button: 'right' }); const tk = JSON.parse(await X(`JSON.stringify(__us.map(i=>{const u=ents.get(i);return u&&u.task?u.task.k+':'+(u.task.id===__h.id):null}))`));
    let done = null; for (let i = 0; i < 40 && !done; i++) { await run(100); const s = JSON.parse(await X(`JSON.stringify({o:__h.o,cp:Math.round(__h.cp),dead:!!__h.dead,hp:Math.round(__h.hp)})`)); if (s.o === 0 || s.dead) done = s; if (i === 39) done = s }
    ck('right-clicking an enemy ' + r.type + ' with melee soldiers captures it', done.o === 0 && !done.dead, [tk, done, r]);
    await p.screenshot({ path: 'play135_capture.png' });
  }
  // ---------- railway ----------
  await start(6, 'steppe');
  r = JSON.parse(await X(`(()=>{const p=P[0];for(const k in p.res)p.res[k]=90000;let best=null,bs=-1;const tc=blds.find(b=>b.o===0&&b.type==='tc');if(!blds.some(b=>b.o===0&&b.type==='market'))for(let r=6;r<20;r++){let ok=0;for(let a=0;a<24&&!ok;a++){const x=Math.round(tc.x+Math.cos(a/24*6.283)*r),y=Math.round(tc.y+Math.sin(a/24*6.283)*r);let f=1;for(let dy=-1;dy<=3&&f;dy++)for(let dx=-1;dx<=3&&f;dx++){const i=(y+dy)*W+x+dx;if(ter[i]!==0||block[i]||occ[i]||resT[i])f=0}if(f&&mkBld('market',0,x,y,true))ok=1}if(ok)break}for(let y=10;y<H-16;y+=1)for(let x=10;x<W-30;x+=1){if(Math.hypot(x-tc.x,y-tc.y)>30)continue;let n=0;for(let dy=0;dy<8;dy++)for(let dx=0;dx<24;dx++){const i=(y+dy)*W+x+dx;if(ter[i]===0&&!block[i]&&!occ[i]&&!resT[i])n++}if(n>bs){bs=n;best=[x,y]}}window.__o=best;const vs=units.filter(u=>u.o===0&&ud(u).tag==='vil');for(let i=vs.length;i<8;i++){const q=spotsNear({x:best[0]+10,y:best[1]+7},1,0)[0];vs.push(mkUnit(vs[0].type,0,q.x,q.y))}window.__vs=vs.map(u=>u.id);for(const u of vs){u.x=best[0]+8+Math.random()*4;u.y=best[1]+6.5+Math.random();u.task=null;u.path=null}return JSON.stringify({best,bs,has:p.techs.includes('railways'),w:B.station.w,h:B.station.h,tq:B.station.tq||null,rtq:B.rail.tq||null})})()`));
  console.log('rail site', JSON.stringify(r));
  if (!r.has) { // research it by clicking, wherever it lives
    const mid = await X(`blds.find(b=>b.o===0&&b.type==='market').id`); let got = [];
    for (let k = 0; k < 6; k++) { await X(`sel=[${mid}];panelDirty=true;lastSig='';for(const k in P[0].res)P[0].res[k]=90000;1`); await p.waitForTimeout(120); const a = await p.evaluate(() => { const e = document.querySelector('#panel .ab:not(.no)[data-a^="tech:"]'); return e ? e.dataset.a : null }); if (!a) { if (await X(`P[0].techs.includes('railways')`)) break; await run(600); continue } await panelClick(a); got.push(a); await run(2400) }
    await run(3000); const has = await X(`P[0].techs.includes('${r.tq || 'railways'}')`); ck('Railways can be researched by clicking it', has, got);
  }
  const [x0, y0] = r.best; const A = [x0 + 2, y0 + 2], Bq = [x0 + 18, y0 + 2];
  await X(`sel=__vs.slice();panelDirty=true;lastSig='';cam.z=.8;centerOn(${x0 + 11},${y0 + 4});1`); await p.waitForTimeout(400);
  const place = async (t, x, y) => { await panelClick('tab:ind'); const bx = await panelClick('build:' + t); if (!bx || bx.no) return bx || { missing: t }; await p.mouse.move(...await scr(x, y)); await tap(x, y); return bx };
  const w = r.w, h = r.h;
  let pa = await place('station', A[0] + w / 2, A[1] + h / 2); await p.keyboard.press('Escape'); await X(`sel=__vs.slice();panelDirty=true;lastSig='';1`); await p.waitForTimeout(250);
  let pb = await place('station', Bq[0] + w / 2, Bq[1] + h / 2); await p.keyboard.press('Escape'); await p.waitForTimeout(200);
  let st = JSON.parse(await X(`JSON.stringify(blds.filter(b=>b.o===0&&b.type==='station').map(b=>({id:b.id,x:b.x,y:b.y,built:b.built})))`));
  const why = await X(`JSON.stringify({toast:[...document.querySelectorAll('#toasts > *')].map(e=>e.textContent).slice(-3),place:typeof placing!=='undefined'&&placing?placing.type||placing:null,A:[${A}],scr:${JSON.stringify(await scr(A[0]+1,A[1]+1))},why:(typeof canPlace==='function')?String(canPlace('station',${A[0]},${A[1]},0)):'?',sel:sel.length,vil:sel.filter(i=>ents.get(i)&&ud(ents.get(i)).tag==='vil').length})`); ck('two stations are placed from the build menu with the mouse', st.length === 2, [pa, pb, st, why]);
  await p.screenshot({ path: 'play135_rail1.png' });
  if (st.length === 2) {
    st.sort((a, c) => a.x - c.x); const ry = st[0].y + h; // lay the track along the row just below both stations
    await X(`sel=__vs.slice();panelDirty=true;lastSig='';1`); await p.waitForTimeout(250);
    await panelClick('tab:ind'); const bx = await panelClick('build:rail'); const s1 = await scr(st[0].x + .5, ry + .5), s2 = await scr(st[1].x + w - .5, ry + .5);
    await p.mouse.move(s1[0], s1[1]); await p.mouse.down(); await p.mouse.move((s1[0] + s2[0]) / 2, (s1[1] + s2[1]) / 2, { steps: 8 }); await p.mouse.move(s2[0], s2[1], { steps: 8 }); await p.mouse.up(); await p.waitForTimeout(300); await p.keyboard.press('Escape');
    const nr = await X(`blds.filter(b=>b.o===0&&b.type==='rail').length`); ck('dragging lays a line of track', nr >= 14, [bx, nr]);
    // let the workers build; put them back to work on anything unfinished
    let built = null; for (let i = 0; i < 40; i++) { await X(`(()=>{const todo=blds.filter(b=>b.o===0&&b.built<1&&!b.dead);if(!todo.length)return;let k=0;for(const id of __vs){const u=ents.get(id);if(u&&!u.dead&&(!u.task||u.task.k!=='build')){u.task={k:'build',id:todo[k++%todo.length].id};u.path=null}}})()`); await run(300); built = JSON.parse(await X(`JSON.stringify({left:blds.filter(b=>b.o===0&&b.built<1&&!b.dead).length,rail:blds.filter(b=>b.o===0&&b.type==='rail'&&b.built>=1).length})`)); if (!built.left) break }
    ck('the workers finish both stations and the track', built.left === 0, built);
    const link = JSON.parse(await X(`(()=>{roadDirty=true;const a=ents.get(${st[0].id}),c=ents.get(${st[1].id});return JSON.stringify({l:railLinks(a).map(l=>l.b.id),want:c.id})})()`)); ck('the two stations are joined by the line', link.l.includes(link.want), link);
    // soldiers board at station A, the train goes to B
    r = JSON.parse(await X(`(()=>{const a=ents.get(${st[0].id});const sp=spotsNear({x:a.x+1,y:a.y-1.5},5,0);const us=sp.map(q=>mkUnit('infantry',0,q.x,q.y));window.__us=us.map(u=>u.id);sel=__us.slice();panelDirty=true;lastSig='';cam.z=.8;centerOn(${x0 + 11},${y0 + 4});return us.length})()`)); await p.waitForTimeout(300);
    await tap(st[0].x + w / 2, st[0].y + h / 2, { button: 'right' }); await run(400);
    const gar = await X(`ents.get(${st[0].id}).gar.length`); ck('right-clicking the station sends the selected soldiers inside', gar >= 4, gar);
    await tap(st[0].x + w / 2, st[0].y + h / 2); await p.waitForTimeout(300);
    const btns = await p.evaluate(() => [...document.querySelectorAll('#panel [data-a]')].map(e => e.dataset.a + (e.classList.contains('no') ? '(no)' : '')).join(' ')); const selOk = await X(`sel[0]===${st[0].id}`);
    const sent = await panelClick('rsend:' + st[1].id); await p.screenshot({ path: 'play135_rail2.png' });
    ck('clicking the station shows a Send train button for the other station', selOk && !!sent && !sent.no, btns);
    let arr = null; for (let i = 0; i < 30; i++) { await run(100); arr = JSON.parse(await X(`(()=>{const c=ents.get(${st[1].id});return JSON.stringify({who:__us.slice(0,3).map(i=>{const u=ents.get(i);return u?[Math.round(u.x),Math.round(u.y),u.gar||0,u.dead?1:0]:null}),tr:units.filter(u=>u.o===0&&u.type==='train').map(u=>[Math.round(u.x),Math.round(u.y),u.rt&&Math.round(u.rt.s),u.rt&&u.rt.route&&u.rt.route.length,u.rt&&u.rt.wait,u.rt&&u.rt.cut,u.cargo&&u.cargo.length]),B:[c.x,c.y],near:__us.filter(i=>{const u=ents.get(i);return u&&!u.dead&&!u.gar&&Math.hypot(u.x-c.x-1,u.y-c.y-1)<7}).length,inB:c.gar.length,inA:ents.get(${st[0].id}).gar.length,trains:(S.trains||[]).length})})()`)); if (arr.near >= 4 || arr.inB >= 4) break }
    ck('the train carries the soldiers to the far station', arr.near >= 4 || arr.inB >= 4, arr);
    await p.screenshot({ path: 'play135_rail3.png' });
  }
  ck('no page errors', errs.length === 0, errs.slice(0, 3));
  console.log('RESULT pass', pass, 'fail', fail); await b.close();
})();
