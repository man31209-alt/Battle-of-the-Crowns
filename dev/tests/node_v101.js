const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const errs=[];
  const mk=async()=>{const p = await b.newPage({viewport:{width:844,height:390},deviceScaleFactor:2});p.on('pageerror', e => errs.push(String(e.stack||e).slice(0,300)));await p.goto('http://localhost:8765/'); await p.waitForTimeout(1500);return p};
  const want=process.argv[2]||'all';
  if(want==='all'||want==='camp'){
  for(const k of [2,3,4]){const p=await mk();const X = c => p.evaluate(c => __boc.X(c), c);
    await X(`startChapter(CAMP2[${k}])`);await p.waitForTimeout(200);await p.evaluate(()=>document.querySelector('#storyGo').click());await p.waitForTimeout(2500);
    console.log('k'+(k+1),await X(`(()=>{const c={};for(const b of blds)if(b.o>0&&['trench','wire','bunker','minefield','coastgun'].includes(b.type))c[b.type]=(c[b.type]||0)+1;const mine={};for(const u of units)if(u.o===0&&isMil(u))mine[u.type]=(mine[u.type]||0)+1;const f=blds.find(b=>b.o>0&&b.type==='trench')||blds.find(b=>b.o>0&&b.type==='bunker');if(f){cam.z=1.1;centerOn(f.x,f.y)}S.opts.nofog=1;const po={};for(const b of blds)if(b.o>0&&b.type==='trench')po[b.o]=(po[b.o]||0)+1;return JSON.stringify({c,mine,po,gar:blds.filter(b=>b.type==='trench'&&b.gar.length).length})})()`));
    await p.waitForTimeout(500);await X(`for(let i=0;i<N;i++)vis[i]=1`);await p.screenshot({path:'v101_k'+(k+1)+'.png'});
    await p.evaluate(()=>{__boc.X('paused=false');__boc.fast(600)});console.log(' after',await X(`JSON.stringify({t:Math.round(S.t),run:running,foes:P.filter(q=>q.i&&q.alive).length,trn:blds.filter(b=>b.o>0&&b.type==='trench').length})`));await p.close()}}
  if(want==='all'||want==='misc'){
  const p=await mk();const X = c => p.evaluate(c => __boc.X(c), c);
  await X(`newGame({civ:'english',map:'rivers',size:'s',rivals:1,diff:0,peace:0,vmode:'conquest',res:'high',pop:200,startAge:8,nofog:1,quick:1,seasons:1},false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay()`);
  // train loot
  console.log('loot',await X(`(()=>{P[1].ai=null;const tc=blds.find(b=>b.o===0&&b.type==='tc');const t=mkUnit('train',1,tc.x+6,tc.y+6);t.rt={route:[[tc.x+6,tc.y+6]],s:0,runs:4};const g0=P[0].res.gold;kill(t,0);return P[0].res.gold-g0})()`));
  // merc camp
  console.log('merc',await X(`(()=>{const m=S.sites.find(s=>s.kind==='merc');if(!m)return 'none';cam.z=1.6;centerOn(m.x+2,m.y+2);return m.x+','+m.y})()`));
  await p.waitForTimeout(500);await p.screenshot({path:'v101_merc.png'});
  // night with searchlights
  console.log('night',await X(`(()=>{const tc=blds.find(b=>b.o===0&&b.type==='tc');for(const [t,dx,dy] of [['tower',6,0],['bunker',0,7],['sam',-5,2]]){let done=0;for(let r=0;r<6&&!done;r++)for(let a=-r;a<=r&&!done;a++)for(let c=-r;c<=r&&!done;c++)if(canPlace(t,tc.x+dx+a,tc.y+dy+c,0,0)){mkBld(t,0,tc.x+dx+a,tc.y+dy+c,true);done=1}}const sp=spotsNear({x:tc.x+2,y:tc.y+6},3,0);sp.forEach(q=>{const u=mkUnit('tank',0,q.x,q.y);u.task={k:'move',x:q.x+9,y:q.y+3}});S.t=DAY_LEN*.5;cam.z=1.1;centerOn(tc.x+2,tc.y+3);return nightF()})()`));
  await p.evaluate(()=>{__boc.X('paused=false');__boc.fast(20)});await p.waitForTimeout(500);await p.screenshot({path:'v101_night.png'});
  // rocket
  console.log('rocket',await X(`(()=>{const tc=blds.find(b=>b.o===0&&b.type==='tc');S.wonderWin=true;let w=null;for(let r=5;r<20&&!w;r++)for(let a=-r;a<=r&&!w;a++)for(let c=-r;c<=r&&!w;c++)if(canPlace('wonder',tc.x+a,tc.y+c,0,0))w=mkBld('wonder',0,tc.x+a,tc.y+c,true);if(!w)return 'no';w.wonderT=S.t-593;window._w=w.id;S.t+=0;cam.z=1.2;centerOn(w.x+2,w.y+1);return JSON.stringify([w.x,w.y,w.w])})()`));
  for(const [n,f] of [['a',40],['b',160],['c',40],['d',40]]){await p.evaluate(f=>{__boc.X('paused=false');__boc.fast(f)},f);await p.waitForTimeout(400);console.log(' ',n,await X(`(()=>{const w=ents.get(window._w);return JSON.stringify({left:+(600-(S.t-w.wonderT)).toFixed(1),run:running,end:!document.querySelector('#end').hidden,title:document.querySelector('#endTitle').textContent})})()`));await p.screenshot({path:'v101_rocket_'+n+'.png'})}
  await p.close()}
  if(want==='all'||want==='ai'){
  const p=await mk();const X = c => p.evaluate(c => __boc.X(c), c);
  await X(`newGame({civ:'english',map:'rivers',size:'s',rivals:1,diff:2,peace:0,vmode:'conquest',res:'high',pop:200,startAge:7,nofog:1,quick:1,seasons:0},false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay()`);
  console.log('isles',await X(`(()=>{const a=blds.find(b=>b.o===0&&b.type==='tc'),c=blds.find(b=>b.o===1&&b.type==='tc');return JSON.stringify([isleAt(a.x+1,a.y+1),isleAt(c.x+1,c.y+1)])})()`));
  for(let k=0;k<10;k++){await p.evaluate(()=>{__boc.X('paused=false');__boc.fast(1200)});console.log(k,await X(`(()=>{const a=blds.find(b=>b.o===0&&b.type==='tc'),c=blds.find(b=>b.o===1&&b.type==='tc');return JSON.stringify({t:Math.round(S.t),br:blds.filter(b=>b.br).map(b=>[b.o,b.x,b.y,+b.built.toFixed(1)]).slice(0,12),isl:a&&c?[isleAt(a.x+1,a.y+1),isleAt(c.x+1,c.y+1)]:0,brN:P[1].ai&&P[1].ai.brN,rg:units.filter(u=>u.o===1&&(u.type==='railgun'||u.type==='atrain')).map(u=>[u.type,Math.round(u.x),Math.round(u.y)]),st:blds.filter(b=>b.o===1&&b.type==='station').length,run:running})})()`));if(!await X('running'))break}
  const br=await X(`(()=>{const b=blds.find(b=>b.br&&b.o===1);if(b){cam.z=1.3;centerOn(b.x,b.y)}return !!b})()`);await p.waitForTimeout(400);if(br)await p.screenshot({path:'v101_bridge.png'});
  await p.close()}
  console.log('errs',errs.length,errs.slice(0,3).join('|')); await b.close();
})();
