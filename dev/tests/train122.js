// plays every training lesson: checks each step is reachable with the player's own tools and that the lesson ends in a win
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--disable-background-timer-throttling', '--disable-renderer-backgrounding'] });
  const only = process.argv.slice(2);
  // per lesson, one action per step (run inside the game closure). Each returns a short note.
  const cmd = "const C=(us,x,y,hu,hb,ha)=>command(us,{x,y},hu||null,hb||null,ha||null,'cmd');const mine=t=>{const ts=[t,eraType(P[0],t)];let n=0,q=t;while(P[0].upg&&P[0].upg[q]&&n++<8){q=P[0].upg[q];ts.push(q)}return units.filter(u=>u.o===0&&ts.indexOf(u.type)>=0)};const m=S.mission;const menu=t=>{const d=B[t],p=P[0];const tab=Object.keys(BUILD_TABS).find(k=>BUILD_TABS[k].indexOf(t)>=0);return (tab?'':'NOTAB ')+(d.ph>p.phase?'PHASE ':'')+(d.out&&p.phase>=d.out?'OUT ':'')+(d.tq&&p.techs.indexOf(d.tq)<0?'TECH ':'')};const put=(t,n)=>{let note=menu(t);for(let k=0;k<(n||1);k++){const s=trSpot(m.hx+8+k*2,m.hy-8,B[t].w+1,B[t].h+1,0);if(!canPlace(t,s.x,s.y,0,false))note+='CANTPLACE ';mkBld(t,0,s.x,s.y,true)}return t+' '+(note||'menu ok')};";
  const ACT = {
    t1: ["(()=>{const us=mine('elephant').concat(mine('horsearcher'),mine('chariot'));let n=0;for(const id of m.huts){const h=ents.get(id);if(h){C(us,bcx(h),bcy(h),null,h);n++;break}}return 'attack '+us.length+' '+n})()", "put('moat',3)", "put('drawbridge')", "(()=>{const d=blds.find(b=>b.o===0&&b.type==='drawbridge');sel=[d.id];panelDirty=true;lastSig='';renderPanel();const el=document.querySelector('[data-a=\"dbm:1\"]');if(!el)return 'NO BUTTON';el.click();return 'raise pressed, dbm '+d.dbm})()", "put('beacon')",
      "(()=>{const r=blds.find(b=>b.o===0&&b.type==='range');sel=[r.id];panelDirty=true;lastSig='';renderPanel();const el=[...document.querySelectorAll('[data-a]')].find(e=>/firearrow/.test(e.dataset.a));if(!el)return 'NO BUTTON';const a=el.dataset.a,no=el.classList.contains('no');el.click();return 'button '+a+(no?' DISABLED':'')+' queue '+JSON.stringify(r.queue||r.rq||0).slice(0,60)})()"],
    t2: ["(()=>{const u=mine('bridgelayer')[0];return 'ab '+abils120(u)+' cast '+cast120(u,'laybridge',m.rx,m.ry)})()", "(()=>{const us=mine('mortar');const h=ents.get(m.huts[0]);C(us,bcx(h),bcy(h),null,h);return 'mortars '+us.length})()", "put('tunnel',1)+(()=>{const s=trSpot(m.hx-10,m.hy-10,2,2,0);mkBld('tunnel',0,s.x,s.y,true);return ' second'})()",
      "(()=>{const us=mine('infantry');const t=blds.find(b=>b.o===0&&b.type==='tunnel');return 'cmd '+v120Command(us,{x:t.x,y:t.y},null,t,null,'cmd')})()"],
    t3: ["(()=>{const u=mine('bomber')[0];return 'ab '+abils120(u)+' cast '+cast120(u,'napalm',m.hx+14,m.hy-12)})()", "(()=>{const u=mine('transport')[0],s=mine('infantry')[0];return 'ab '+abils120(u)+' cast '+cast120(u,'supply',s.x+1,s.y)})()",
      "(()=>{const h=ents.get(m.h),us=mine('infantry');return 'board '+v120Command(us,{x:h.x,y:h.y},h,null,null,'cmd')})()", "(()=>{const h=ents.get(m.h);if(Math.hypot(h.x-m.hx,h.y-m.hy)<13){if(!h.task){const s=trSpot(m.hx+16,m.hy+4,2,2,0);h.task={k:'move',x:s.x+1,y:s.y+1};h.path=null}return 'flying '+(h.cargo||[]).length}return 'setdown '+cast120(h,'setdown')})()"],
    t4: ["(()=>{const b=ents.get(m.cp),h=ents.get(m.huts[0]);return 'art '+callIn(b,'art',bcx(h),bcy(h))})()", "(()=>{const b=ents.get(m.cp);return 'sat '+callIn(b,'sat',m.hx+25,m.hy)})()", "(()=>{const b=ents.get(m.cp);return 'air '+callIn(b,'air',m.hx-2,m.hy+18)})()", "(()=>{const d=mine('drone')[0];C([d],m.hx+12,m.hy+12);return 'drone '+!!d})()"],
    t5: ["put('shelter')", "put('abm')", "put('fueldepot')", "put('ammodump')", "(()=>{const tc=blds.find(b=>b.o===0&&b.type==='tc');const old=window.prompt;window.prompt=()=>'Ashford';sel=[tc.id];const r=v121Act('town',null,{es:[tc]});window.prompt=old;return 'named '+r+' '+tc.nm})()"],
    t6: ["(()=>{const u=mine('scout')[0]||units.find(u=>u.o===0&&SCOUTS[u.type]);return 'ab '+(u&&abils120(u))+' cast '+(u&&cast120(u,'explore'))})()", "(()=>{const c=V1().caves[m.cv];const u=mine('spear')[0]||units.find(u=>u.o===0&&isMil(u)&&!SCOUTS[u.type]);return 'cave cmd '+v121Command([u],{x:c.x+.5,y:c.y+.5},null,null,null,'cmd')+' '+(u.x21&&u.x21.cave)})()"],
    t7: ["(()=>{const a=animals.find(a=>a.id===m.pir);const us=mine('destroyer').concat(mine('torpboat'));if(!a)return 'no pirate';tap&&0;for(const u of us){u.task={k:'atk',id:a.id};u.path=null}return 'attack pirate d'+Math.round(Math.hypot(a.x-us[0].x,a.y-us[0].y))})()", "(()=>{const u=mine('destroyer')[0];return 'ab '+abils120(u)+' cast '+cast120(u,'cruise',u.x+8,u.y+3)})()", "(()=>{const u=mine('torpboat')[0];return 'ab '+abils120(u)+' cast '+cast120(u,'depth')})()"],
    t10: ["(()=>{const a=mine('apc')[0],us=mine('infantry').filter(u=>!u.gar);if((a.cargo||[]).length<4){v120Command(us,{x:a.x,y:a.y},a,null,null,null);return 'boarding '+(a.cargo||[]).length}return 'setdown '+cast120(a,'setdown')})()",
      "(()=>{const c=mine('c17')[0],us=mine('marine').concat(mine('mbt')).filter(u=>!u.gar&&!u.lift);if(us.length)v120Command(us,{x:c.x,y:c.y},c,null,null,null);return 'c17 '+liftText(c)+' gnd '+c.gnd})()",
      "(()=>{const c=mine('c17')[0],q=m.dq||(m.dq=trSpot(m.hx,m.hy,5,5,11)),tx=q.x+2.5,ty=q.y+2.5,d=Math.hypot(c.x-tx,c.y-ty);if(!c.gnd&&!c.fl&&d<5)return 'airdrop '+cast120(c,'airdrop');if(!c.task||Math.hypot(c.task.x-tx,c.task.y-ty)>1){c.task={k:'move',x:tx,y:ty};c.path=null}return 'flying '+d.toFixed(1)})()",
      "(()=>{const h=mine('theli')[0];if(!h.task&&!(h.fl&&h.fl.fld)){h.task={k:'move',x:m.hx+7,y:m.hy+9};h.path=null}return 'heli '+h.gnd+' '+JSON.stringify(h.fl||0).slice(0,60)})()",
      "(()=>{const b=ents.get(m.af);sel=[b.id];panelDirty=true;lastSig='';renderPanel();const el=document.querySelector('[data-a=\"v120:scramble\"]');if(!el)return 'NO BUTTON';el.click();return 'scramble pressed'})()",
      "(()=>{const b=ents.get(m.af);sel=[b.id];panelDirty=true;lastSig='';renderPanel();const el=document.querySelector('[data-a=\"v120:landall\"]');if(!el)return 'NO BUTTON';if(el.classList.contains('no'))return 'not yet';el.click();return 'land pressed'})()"],
    t9: ["(()=>{const u=mine('transport')[0];return 'ab '+abils120(u)+' cast '+cast120(u,'leaflet',m.fx,m.fy)})()", "(()=>{const us=mine('infantry');C(us,m.wx+.5,m.wy+.5);return 'to woods '+us.length+' at '+m.wx+','+m.wy})()", "(()=>{const us=mine('titan');const h=(m.huts||[]).map(id=>ents.get(id)).find(b=>b&&!b.dead);if(h)C(us,bcx(h),bcy(h),null,h);return 'titan '+us.length})()"],
    t11: ["(()=>{const click=a=>{panelDirty=true;lastSig='';renderPanel();const el=document.querySelector('[data-a=\"'+a+'\"]');if(!el)return 'NO BUTTON '+a;el.click();return 'pressed '+a};const us=units.filter(u=>u.o===0&&isMil(u));sel=us.map(u=>u.id);return click('form')+' '+click('fm:shield')})()", "(()=>{const us=units.filter(u=>u.o===0&&isMil(u));C(us,m.hx+9,m.hy+13);return 'march '+us.length})()",
      "(()=>{const click=a=>{panelDirty=true;lastSig='';renderPanel();const el=document.querySelector('[data-a=\"'+a+'\"]');if(!el)return 'NO BUTTON '+a;el.click();return 'pressed '+a};const us=units.filter(u=>u.o===0&&isMil(u));sel=us.map(u=>u.id);const r=click('form')+' '+click('fm:square');C(us,m.hx+5,m.hy+13);return r})()", "(()=>{const click=a=>{panelDirty=true;lastSig='';renderPanel();const el=document.querySelector('[data-a=\"'+a+'\"]');if(!el)return 'NO BUTTON '+a;el.click();return 'pressed '+a};const us=units.filter(u=>u.o===0&&isMil(u));sel=us.map(u=>u.id);formOpen=true;const r=click('fmface');faceGroup(us,{x:us[0].x+8,y:us[0].y+1});return r+' mode '+cmdMode})()"],
    t12: ["(()=>{const click=a=>{panelDirty=true;lastSig='';renderPanel();const el=document.querySelector('[data-a=\"'+a+'\"]');if(!el)return 'NO BUTTON '+a;el.click();return 'pressed '+a};const us=mine('infantry');sel=us.map(u=>u.id);return click('v120:ambush')})()", "(()=>{const us=mine('infantry'),t=ents.get(m.tk);return 'ride '+v120Command(us,{x:t.x,y:t.y},t,null,null,'cmd')})()",
      "(()=>{const click=a=>{panelDirty=true;lastSig='';renderPanel();const el=document.querySelector('[data-a=\"'+a+'\"]');if(!el)return 'NO BUTTON '+a;el.click();return 'pressed '+a};sel=[m.tk];return click('v120:retreat')})()", "(()=>{const sp=ents.get(m.sp),w=ents.get(m.walls[1]);C([sp],bcx(w),bcy(w),null,w);return 'sapper sent '+(sp.task&&sp.task.k)})()", "'waiting for the recovery vehicle'",
      "(()=>{const click=a=>{panelDirty=true;lastSig='';renderPanel();const el=document.querySelector('[data-a=\"'+a+'\"]');if(!el)return 'NO BUTTON '+a;el.click();return 'pressed '+a};const us=mine('infantry').filter(u=>!u.gar);sel=us.length?[us[0].id]:[units.find(u=>u.o===0&&!u.gar).id];const r=click('v120:army');const open=!document.querySelector('#armyScr').hidden;document.querySelector('#armyClose').click();return r+' open '+open})()"],
    t8: ["(()=>{const u=mine('spear')[0]||units.find(u=>u.o===0&&isMil(u));return 'ab '+abils120(u)+' cast '+cast120(u,'give')})()", "(()=>{const al=P.find(p=>p.i&&p.ai&&myTeam(p.i));return 'rows '+/data-pg/.test(allyRows121(al))+' tap '+v121Tap({ping:'atk',who:al.i},{x:m.hx+20,y:m.hy})})()"],
  };
  let fail = 0;
  for (const id of Object.keys(ACT)) {
    if (only.length && !only.includes(id)) continue;
    const p = await b.newPage({ viewport: { width: 844, height: 390 } }); const errs = []; p.on('pageerror', e => errs.push(String(e.stack || e).slice(0, 300))); await p.goto('http://localhost:8765/'); await p.waitForTimeout(1500);
    const X = c => p.evaluate(c => __boc.X(c), c);
    await X(`MISS.find(m=>m.id==='${id}').start()`); await p.waitForTimeout(300); await p.evaluate(() => { const g = document.querySelector('#storyGo'); g && g.onclick && g.onclick() }); await p.waitForTimeout(800);
    await X(`document.querySelectorAll('.screen').forEach(e=>e.hidden=true);if(typeof beginPlay==='function')beginPlay();paused=false`);
    await p.evaluate(() => __boc.fast(30));
    const notes = []; let ok = true;
    const nSteps = await X(`TRAIN.find(l=>l.id==='${id}').steps.length`);
    for (let s = 0; s < nSteps; s++) {
      let st = await X('S.mission?S.mission.step:-1'); if (st !== s) { notes.push('step ' + s + ' was already past (' + st + ')'); }
      let note = ''; let done = false;
      for (let tries = 0; tries < 40 && !done; tries++) {
        if (tries === 0 || (id === 't10' && (s === 2 || tries % 3 === 0)) || id + s === 't33' || ((id + s === 't10' || id + s === 't21' || id + s === 't70') && tries % 4 === 0)) { try { note = await X(cmd + ACT[id][s]) } catch (e) { note = 'ERR ' + String(e).slice(0, 200) } }
        await p.evaluate(() => { __boc.X('paused=false'); __boc.fast(60) });
        done = !(await X('running')) || (await X('S.mission.step')) > s;
      }
      notes.push((done ? 'ok  ' : 'STUCK ') + s + ': ' + note); if (!done) { ok = false; break }
    }
    await p.evaluate(() => __boc.fast(40));
    const end = await X(`'run '+running+' '+document.querySelector('#endTitle').textContent+' done '+!!missDone['${id}']+' bar '+(document.querySelector('#tutTxt')||{}).textContent`);
    const won = /run false Victory/.test(end) && /done true/.test(end);
    if (!ok || !won || errs.length) fail++;
    console.log((ok && won && !errs.length ? 'PASS ' : 'FAIL ') + id + ' | ' + end + ' | errs ' + errs.length + ' ' + (errs[0] || '') + '\n   ' + notes.join('\n   '));
    await p.screenshot({ path: '/tmp/claude-0/sp/train_' + id + '.png' }); await p.close();
  }
  console.log('RESULT fail', fail); await b.close();
})();
