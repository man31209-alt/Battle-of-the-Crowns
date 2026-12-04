const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const errs=[];
  const mk=async()=>{const p = await b.newPage({viewport:{width:844,height:390},deviceScaleFactor:2});p.on('pageerror', e => errs.push(String(e.stack||e).slice(0,300)));await p.goto('http://localhost:8765/'); await p.waitForTimeout(1500);return p};
  const want=process.argv[2]||'all';
  if(want==='all'||want==='hb'){
   for(const id of ['b1','b2','b3','b4','b5']){const p=await mk();const X = c => p.evaluate(c => __boc.X(c), c);
    await X(`MISS.find(m=>m.id==='${id}').start()`);await p.waitForTimeout(2500);
    console.log(id,await X(`(()=>{const c=o=>{const r={};for(const u of units)if(u.o===o)r[u.type]=(r[u.type]||0)+1;return r};return JSON.stringify({ph:[P[0].phase,P[1].phase],me:c(0),foe:c(1),bl:blds.filter(b=>b.o===1&&!B[b.type].wall).map(b=>b.type).join(','),m:S.mission,bar:document.querySelector('#tutSub').textContent})})()`));
    await p.waitForTimeout(400);await p.screenshot({path:'v102_'+id+'.png'});
    await X(`(()=>{const f=units.find(u=>u.o===1)||blds.find(b=>b.o===1);const c=f.k==='u'?f:{x:f.x,y:f.y};for(const u of units)if(u.o===0&&isMil(u))u.task={k:'amove',x:c.x,y:c.y}})()`);
    for(let k=0;k<5;k++){await p.evaluate(()=>{__boc.X('paused=false');__boc.fast(1200)});const r=await X(`JSON.stringify({t:Math.round(S.t),run:running,me:units.filter(u=>u.o===0).length,foe:units.filter(u=>u.o===1).length,alive:P.map(p=>p.alive),title:document.querySelector('#endTitle').textContent,sub:document.querySelector('#endSub').textContent.slice(0,60)})`);console.log(' ',k,r);if(!await X('running'))break}
    await p.screenshot({path:'v102_'+id+'_b.png'});await p.close()}}
  if(want==='all'||want==='stand'){const p=await mk();const X = c => p.evaluate(c => __boc.X(c), c);
    await X(`showMissions()`);await p.waitForTimeout(300);await p.screenshot({path:'v102_miss.png'});
    await X(`MISS.find(m=>m.id==='stand').start()`);await p.waitForTimeout(2500);
    for(let k=0;k<14;k++){await p.evaluate(()=>{__boc.X('paused=false');__boc.fast(1600)});const r=await X(`JSON.stringify({t:Math.round(S.t),run:running,w:S.mission.wave,ph:[P[0].phase,P[1].phase],me:units.filter(u=>u.o===0).length,foe:units.filter(u=>u.o===1).length,ft:[...new Set(units.filter(u=>u.o===1).map(u=>u.type))].slice(0,6),bar:document.querySelector('#tutTxt').textContent})`);console.log(k,r);if(k===3)await p.screenshot({path:'v102_stand.png'});if(!await X('running'))break}
    console.log('end',await X(`JSON.stringify({title:document.querySelector('#endTitle').textContent,sub:document.querySelector('#endSub').textContent,best:STANDB,rep:!document.querySelector('#replayBtn').hidden,frames:REPLAY&&REPLAY.f.length})`));
    await p.screenshot({path:'v102_stand_end.png'});
    await p.evaluate(()=>document.querySelector('#replayBtn').click());await p.waitForTimeout(5000);await p.screenshot({path:'v102_replay.png'});await p.close()}
  if(want==='all'||want==='msl'){const p=await mk();const X = c => p.evaluate(c => __boc.X(c), c);
    await X(`newGame({civ:'english',map:'mainland',size:'s',rivals:2,allies:1,diff:1,peace:0,vmode:'conquest',res:'high',pop:200,startAge:9,nofog:1,quick:1,seasons:0},false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay()`);
    console.log('silo',await X(`(()=>{const tc=blds.find(b=>b.o===0&&b.type==='tc');let s=null;for(let r=4;r<16&&!s;r++)for(let a=-r;a<=r&&!s;a++)for(let c=-r;c<=r&&!s;c++)if(canPlace('silo',tc.x+a,tc.y+c,0,0))s=mkBld('silo',0,tc.x+a,tc.y+c,true);window._s=s.id;sel=[s.id];panelDirty=true;cam.z=1.3;centerOn(s.x+1,s.y+1);return JSON.stringify({icon:!!ICON.b_silo,tab:BUILD_TABS.def.includes('silo')})})()`));
    await p.waitForTimeout(600);await p.screenshot({path:'v102_silo.png'});
    console.log('fire',await X(`(()=>{const e=blds.find(b=>isEnemy(0,b.o)&&b.o>0&&b.type==='tc');window._e=e.id;window._hp=e.hp;P[0].res.gold=5000;const s=ents.get(window._s);mslAct(s);const a=missAim;const ok=mslFire(s,e.x+2,e.y+2);missAim=0;return JSON.stringify({a,ok,msl:S.msl,gold:P[0].res.gold})})()`));
    await p.evaluate(()=>{__boc.X('paused=false');__boc.fast(60)});await X(`(()=>{const m=S.msl[0];const k=(S.t-m.t0)/m.dur;cam.z=.8;centerOn(m.x0+(m.x-m.x0)*k,m.y0+(m.y-m.y0)*k-3);paused=true})()`);await p.waitForTimeout(500);await p.screenshot({path:'v102_msl_a.png'});
    for(let k=0;k<12;k++){await p.evaluate(()=>{__boc.X('paused=false');__boc.fast(20)});if(!await X('S.msl.length')){await X(`(()=>{const e=ents.get(window._e)||{x:0,y:0};cam.z=1;centerOn(e.x+2,e.y+2);paused=true})()`);await p.waitForTimeout(250);await p.screenshot({path:'v102_msl_b.png'});break}}
    console.log('hit',await X(`(()=>{const e=ents.get(window._e);return JSON.stringify({before:Math.round(window._hp),after:e?Math.round(e.hp):'destroyed',left:S.msl.length})})()`));
    // interception
    console.log('sam',await X(`(()=>{const tc=blds.find(b=>b.o===0&&b.type==='tc');let s=null;for(let r=2;r<9&&!s;r++)for(let a=-r;a<=r&&!s;a++)for(let c=-r;c<=r&&!s;c++)if(canPlace('sam',tc.x+a,tc.y+c,0,0))s=mkBld('sam',0,tc.x+a,tc.y+c,true);const eo=P.findIndex((q,i)=>i&&isEnemy(0,i));let es=null;const et=blds.find(b=>b.o===eo&&b.type==='tc');for(let r=4;r<16&&!es;r++)for(let a=-r;a<=r&&!es;a++)for(let c=-r;c<=r&&!es;c++)if(canPlace('silo',et.x+a,et.y+c,eo,0))es=mkBld('silo',eo,et.x+a,et.y+c,true);P[eo].res.gold=9000;let shot=0,land=0;const hp0=tc.hp;for(let k=0;k<10;k++){es.mT=0;s.icd=0;mslFire(es,tc.x+2,tc.y+2);const m=S.msl[S.msl.length-1];m.t0=S.t-m.dur*.8;const n0=S.msl.length;mslTick();if(S.msl.length<n0)shot++;else{S.msl.pop();land++}}return JSON.stringify({shot,land})})()`));
    // AI fires on its own
    console.log('ai',await X(`(()=>{const eo=P.findIndex((q,i)=>i&&isEnemy(0,i)),p=P[eo];p.res.gold=9000;const es=blds.find(b=>b.o===eo&&b.type==='silo');es.mT=0;p.ai.t=9;aiMissile(p,p.ai);return JSON.stringify({n:S.msl.length,tgt:S.msl[0]&&[Math.round(S.msl[0].x),Math.round(S.msl[0].y)]})})()`));
    // leaders, allies panel, tree
    await p.evaluate(()=>{__boc.X('paused=false');__boc.fast(120)});
    console.log('ldr',await X(`JSON.stringify(P.filter(p=>p.i).map(p=>[leaderName(p),persOf(p),leaderSrc(p)]))`));
    await X(`showAllies()`);await p.waitForTimeout(600);await p.screenshot({path:'v102_allies.png'});await X(`document.querySelector('#allyScr').hidden=true;treeChart()`);await p.waitForTimeout(700);await p.screenshot({path:'v102_tree.png'});await X(`document.querySelector('#treeScr').hidden=true`);
    console.log('ask',await X(`(()=>{const al=P.find(p=>p.i&&!isEnemy(0,p.i)&&p.ai);if(!al)return 'no ally';al.res.wood=20;P[0].res.wood=2000;al.ai.askT=0;allyAskTick();const shown=!document.querySelector('#dipScr').hidden;const txt=document.querySelector('#dipTxt').textContent.slice(0,120);return JSON.stringify({shown,txt})})()`));
    await p.waitForTimeout(400);await p.screenshot({path:'v102_ask.png'});
    console.log('yes',await X(`(()=>{const w=P[0].res.wood;document.querySelector('#dipYes').click();return w-P[0].res.wood})()`));
    // firing fx
    console.log('fire fx',await X(`(()=>{const tc=blds.find(b=>b.o===0&&b.type==='tc');const sp=spotsNear({x:tc.x+2,y:tc.y+8},8,0);const eo=P.findIndex((q,i)=>i&&isEnemy(0,i));sp.slice(0,4).forEach((q,k)=>{const u=mkUnit(['mbt','rocket','mgun','marine'][k],0,q.x,q.y);u.hp=uMaxHp(u)});sp.slice(4,8).forEach(q=>{const u=mkUnit('mbt',eo,q.x+5,q.y+3);u.hp=9999});cam.z=1.8;centerOn(sp[0].x+2,sp[0].y+1);return sp.length})()`));
    let best=0;for(let k=0;k<40;k++){await p.evaluate(()=>{__boc.X('paused=false');__boc.fast(2)});const n=await X(`units.filter(u=>u.o===0&&u.fT!=null&&S.t-u.fT<.1).length`);if(n>=2){await X('paused=true');await p.waitForTimeout(200);await p.screenshot({path:'v102_fire.png'});best=n;break}}
    console.log('flash units',best);await p.close()}
  console.log('errs',errs.length,errs.slice(0,4).join('|')); await b.close();
})();
