// adversarial checks on the era rules, abilities and carrier
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();const p = await b.newPage({ viewport: { width: 844, height: 390 }, deviceScaleFactor: 2 });
  const errs = [];p.on('pageerror', e => errs.push((e.stack || String(e)).slice(0, 400)));
  await p.goto('http://localhost:8765/');await p.waitForTimeout(1500);
  const X = c => p.evaluate(c => __boc.X(c), c).catch(e => 'EVAL ERR ' + e.message.slice(0, 400));
  const start = async (map, civ) => { await X(`newGame({civ:'${civ||'english'}',map:'${map}',size:'m',rivals:1,diff:0,peace:0,vmode:'conquest',res:'high',pop:500,seasons:0},false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay()`); await p.waitForTimeout(900) };
  const fast = n => p.evaluate(n => __boc.fast(n), n).catch(e => console.log('FAST ERR', e.message.slice(0, 400)));
  // ---------- A: every unit type through every age ----------
  for (const civ of ['english', 'mongols', 'japanese']) {
    await start('islands', civ);
    console.log('A', civ, await X(`(()=>{S.peace=1e9;const tc=blds.find(b=>b.o===0&&b.type==='tc');let w=null;for(let r=1;r<50&&!w;r++)for(let dy=-r;dy<=r&&!w;dy++)for(let dx=-r;dx<=r&&!w;dx++){const xx=tc.x+dx,yy=tc.y+dy;if(xx<3||yy<3||xx>=W-3||yy>=H-3)continue;let ok=true;for(let a=-2;a<=2;a++)for(let c=-2;c<=2;c++){const t=ter[(yy+a)*W+xx+c];if(t!==1&&t!==2)ok=false}if(ok)w=[xx,yy]}
      window.__w=w;let n=0,sk=[];for(const t in U){const d=U[t];if(d.tag==='ani'||t==='sheep'||d.custom)continue;if(d.hero&&t!==CIVS[P[0].civ].hero)continue;try{if(d.nav&&!d.air){if(!w){sk.push(t);continue}mkUnit(t,0,w[0]+(n%5)-2,w[1]+((n/5|0)%5)-2)}else mkUnit(t,0,tc.x+5+(n%8)*.8,tc.y+5+((n/8|0)%8)*.8);n++}catch(e){sk.push(t+':'+e.message)}}
      for(const t of ['palisade','pgate','sentry','btower','outpost','wall','gate','tower'])try{mkBld(t,0,tc.x-4-(n++%6),tc.y+6+(n%3),true)}catch(e){sk.push('b'+t)}
      return n+' made, skipped '+sk.join(',')+' water '+w})()`));
    for (let ph = 1; ph <= 9; ph++) {
      const r = await X(`(()=>{const q=P[0];q.phase=${ph};recomputeMods(q);q.res={food:9e5,wood:9e5,stone:9e5,gold:9e5};eraTick();const bad=[];
        for(const u of units){if(u.o!==0)continue;const d=U[u.type];if(!d){bad.push('notype '+u.type);continue}if(eraOut(q,u.type)&&!d.hero)bad.push('obsolete '+u.type);const mx=uMaxHp(u);if(!(u.hp>0)||u.hp>mx+.01||isNaN(u.hp))bad.push('hp '+u.type+' '+u.hp+'/'+mx);if(isNaN(uAtk(u))||isNaN(uSpd(u))||isNaN(uRng(u)))bad.push('nan '+u.type);if(!!u.nav!==!!d.nav&&!(d.air))bad.push('nav mismatch '+u.type+' u.nav='+u.nav)}
        for(const bb of blds){if(bb.o!==0)continue;const d=B[bb.type];if(d.out&&q.phase>=d.out)bad.push('old bld '+bb.type);if(!(bb.hp>0)||bb.hp>bMaxHp(bb)+.01)bad.push('bhp '+bb.type);
          if(d.train){const tl=trainList(bb);for(const t of tl){if(!U[t])bad.push('train? '+t);else if(eraOut(q,t))bad.push(bb.type+' trains obsolete '+t)}if(!tl.length&&bb.type!=='castle')bad.push('empty train list '+bb.type)}
          if(d.tech)for(const id of d.tech){if(!TECH[id])bad.push('tech? '+id)}}
        // menus: anything in build tabs whose requirement is lower age but is out
        const menu=[];for(const tab in BUILD_TABS)for(const t of BUILD_TABS[tab]){const d=B[t];if(d.out&&q.phase>=d.out)continue;if(d.ph<=q.phase)menu.push(t)}
        return JSON.stringify({ph:${ph},bad:[...new Set(bad)],types:[...new Set(units.filter(u=>u.o===0).map(u=>u.type))].length,menu:menu.length})})()`);
      console.log(' ', r);
      await fast(120);
    }
    console.log('  after 9:', await X(`[...new Set(units.filter(u=>u.o===0).map(u=>u.type))].sort().join(' ')`));
    console.log('  save/load', await X(`(()=>{const a=units.filter(u=>u.o===0).map(u=>u.type).sort().join(',');save('t90');load('t90');const b2=units.filter(u=>u.o===0).map(u=>u.type).sort().join(',');return a===b2})()`));
  }
  // ---------- B: train everything every building offers at every age ----------
  await start('islands');
  console.log('B', await X(`(()=>{S.peace=1e9;const q=P[0];const tc=blds.find(b=>b.o===0&&b.type==='tc');let k=0;const out=[];window.__bb=[];for(const t in B){if(!B[t].train||t==='tc'||t==='dock')continue;try{const bb=mkBld(t,0,tc.x+6+(k%4)*5,tc.y-12+((k/4)|0)*5,true);__bb.push(bb.id);k++}catch(e){out.push('nobld '+t)}}const dk=blds.find(b=>b.o===0&&b.type==='dock');out.push('dock '+!!dk);return out.join(',')+' blds '+k})()`));
  for (let ph = 0; ph <= 9; ph++) {
    const r = await X(`(()=>{const q=P[0];q.phase=${ph};recomputeMods(q);eraTick();q.res={food:9e5,wood:9e5,stone:9e5,gold:9e5};calcPop(q);q.popCap=9999;const bad=[];let n=0;
      for(const bb of blds){if(bb.o!==0||!B[bb.type].train||bb.built<1)continue;if(B[bb.type].ph>q.phase)continue;bb.queue=[];for(const t of trainList(bb)){const d=U[t];if(d.ph>q.phase)continue;if(!unitOk(q,t,bb))continue;const n0=units.length;try{spawn(bb,t)}catch(e){bad.push('spawn '+t+' '+e.message)}if(units.length===n0)bad.push('no spawn '+bb.type+'>'+t);else{const u=units[units.length-1];if(u.type!==t)bad.push('spawned '+u.type+' for '+t);if(eraOut(q,t))bad.push('obsolete offered '+t);n++}}}
      return JSON.stringify({ph:${ph},n,bad})})()`);
    console.log(' ', r); await fast(60);
  }
  console.log('errors so far', errs.length, errs.slice(0, 4));
  // ---------- D: ability misuse ----------
  await start('islands');
  console.log('D', await X(`(()=>{for(const q of P){q.phase=9;recomputeMods(q);q.res={food:9e5,wood:9e5,stone:9e5,gold:9e5}}eraTick();const tc=blds.find(b=>b.o===0&&b.type==='tc');const x=tc.x+7,y=tc.y+2;const out={};
     const cm=mkUnit('commando',0,x,y);const eb=mkBld('house',1,x,y+1,true);S.peace=S.t+50;const h0=eb.hp;out.demoInPeace=useAbil(cm,'demo')+' dmg '+(h0-eb.hp);S.peace=0;cm.abCd=0;
     const own=mkBld('house',0,x+3,y+1,true);const c2=mkUnit('commando',0,x+3,y);out.demoOwn=useAbil(c2,'demo');
     calcPop(P[0]);const pc=P[0].popCap;P[0].popCap=P[0].pop;let w=null;for(let r=1;r<50&&!w;r++)for(let dy=-r;dy<=r&&!w;dy++)for(let dx=-r;dx<=r&&!w;dx++){const xx=tc.x+dx,yy=tc.y+dy;if(xx<3||yy<3||xx>=W-3||yy>=H-3)continue;let ok=true;for(let a=-2;a<=2;a++)for(let c=-2;c<=2;c++){const t=ter[(yy+a)*W+xx+c];if(t!==1&&t!==2)ok=false}if(ok)w=[xx,yy]}
     const cv=mkUnit('carrier',0,w[0],w[1]);P[0].popCap=P[0].pop;out.sortieAtCap=useAbil(cv,'sortie');P[0].popCap=pc+50;P[0].res.gold=0;out.sortieBroke=useAbil(cv,'sortie');P[0].res.gold=9e5;
     P[0].phase=8;out.sortiePh8=useAbil(cv,'sortie')+' '+units[units.length-1].type;P[0].phase=9;
     const bz=mkUnit('bazooka',0,x+5,y+3);useAbil(bz,'digin');bz.task={k:'move',x:x+12,y:y+3};window.__d={bz:bz.id,bx:bz.x,cv:cv.id,cm:cm.id};
     const sn=mkUnit('sniper',1,x+9,y+6);sn.stance='pas';__d.sn=sn.id;return JSON.stringify(out)})()`));
  await fast(200);
  console.log('  digin move:', await X(`(()=>{const bz=ents.get(__d.bz);return JSON.stringify({moved:Math.abs(bz.x-__d.bx)>.2,task:bz.task&&bz.task.k,ab:bz.ab&&bz.ab.k})})()`));
  await fast(900);
  console.log('  after digin ends:', await X(`(()=>{const bz=ents.get(__d.bz);return JSON.stringify({moved:Math.abs(bz.x-__d.bx)>.2,task:bz.task&&bz.task.k})})()`));
  // tap on hidden enemy sniper
  const pos = await X(`(()=>{const sn=ents.get(__d.sn);vis.fill(1);explored.fill(1);cam.z=1.5;centerOn(sn.x,sn.y);return JSON.stringify({camo:camoOn(sn)})})()`);
  await fast(3);await p.waitForTimeout(300);
  const sp = await X(`(()=>{const sn=ents.get(__d.sn);const q=PJ(sn.x,sn.y,0);const r=document.querySelector('canvas').getBoundingClientRect();return JSON.stringify({camo:camoOn(sn),x:(q[0]-cam.x)*cam.z+r.left,y:(q[1]-cam.y)*cam.z+r.top,cam:[cam.x,cam.y,cam.z]})})()`);
  console.log('  hidden sniper', pos, sp);
  await p.screenshot({ path: 'tear_sniper.png' });
  // ---------- E: save/load with ability state ----------
  console.log('E', await X(`(()=>{const cv=ents.get(__d.cv);const a=[cv.abCd>S.t,cv.abCd2>S.t];useAbil(cv,'strike');const cd2=cv.abCd2;save('t90');load('t90');const c=ents.get(__d.cv);return JSON.stringify({before:a,cd2kept:Math.abs((c.abCd2||0)-cd2)<.01,planes:units.filter(u=>u.air&&u.o===0).length})})()`));
  await fast(100);
  // ---------- G: panels ----------
  for (const [nm, code] of [['carrier', `sel=[__d.cv]`], ['commando', `sel=[__d.cm]`], ['mixed', `sel=units.filter(u=>u.o===0&&!u.gar).slice(0,40).map(u=>u.id)`], ['villager', `sel=[units.find(u=>u.o===0&&u.type==='villager').id]`], ['tc', `sel=[blds.find(b=>b.o===0&&b.type==='tc').id]`], ['dock', `sel=[(blds.find(b=>b.o===0&&b.type==='dock')||blds.find(b=>b.o===0&&b.type==='tc')).id]`]]) {
    console.log('G', nm, await X(`(()=>{${code};const e=ents.get(sel[0]);centerOn(e.x,e.y);panelDirty=true;return 'ok'})()`));
    await fast(2);await p.waitForTimeout(350);await p.screenshot({ path: 'tear_' + nm + '.png' });
  }
  console.log('errors', errs.length, errs.slice(0, 5));await b.close();
})();
