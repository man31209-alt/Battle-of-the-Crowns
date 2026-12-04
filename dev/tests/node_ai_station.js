const { chromium } = require('playwright');
(async () => {
  const AGE=+process.argv[2]||6, DIFF=+process.argv[3]||2, MAP=process.argv[4]||'mainland', OUT=process.argv[5]||'', N=+(process.argv[6]||40);
  const b = await chromium.launch(); const p = await b.newPage({viewport:{width:844,height:390},deviceScaleFactor:OUT?2:1}); const errs=[];
  p.on('pageerror', e => errs.push(String(e.stack||e).slice(0,300)));
  await p.goto('http://localhost:8765/'); await p.waitForTimeout(1500);
  const X = c => p.evaluate(c => __boc.X(c), c);
  await X(`newGame({civ:'english',map:'${MAP}',size:'s',rivals:1,diff:${DIFF},peace:20,vmode:'conquest',res:'high',pop:200,startAge:${AGE},nofog:1,quick:1,seasons:0},false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay();aiInit(P[0],${DIFF});P[0]._auto=1`);
  for(let k=0;k<N;k++){
    await p.evaluate(()=>{__boc.X(`paused=false;for(const id of ['dipScr','mercScr','storyScr','tourScr','inScr']){const e=document.getElementById(id);if(e&&!e.hidden){const y=e.querySelector('#dipYes,.big');if(y)y.click();e.hidden=true}}`);__boc.fast(600)});
    const r=await X(`JSON.stringify(P.map(q=>{const c=t=>blds.filter(b=>b.o===q.i&&b.type===t);const tr=units.filter(u=>u.o===q.i&&u.type==='train');return {ph:q.phase,rw:q.techs.includes('railways')?1:0,rail:c('rail').length+'/'+c('rail').filter(b=>b.built<1).length,st:c('station').map(b=>(b.built>=1?'B':'u')+railLinks(b).length).join(','),tr:tr.map(u=>u.rt&&u.rt.route?'run'+(u.rt.runs||0):'idle').join(','),railG:Math.round(q.st.rail||0),mk:c('market').length,carts:units.filter(u=>u.o===q.i&&u.type==='trader').length,gold:Math.round(q.res.gold)}}))+' t'+Math.round(S.t/60)+(running?'':' runfalse')`);
    if(k%4===3||/runfalse/.test(r))console.log(k,r);
    if(/runfalse/.test(r))break;
  }
  if(OUT){await X(`(()=>{for(const id of ['dipScr','mercScr','storyScr','tourScr','inScr']){const e=document.getElementById(id);if(e)e.hidden=true}paused=true;const t=units.find(u=>u.type==='train'&&u.rt&&u.rt.route&&u.rt.s>3&&u.rt.s<u.rt.route.length-4)||units.find(u=>u.type==='train')||blds.find(b=>b.type==='station');if(t){cam.z=1.25;centerOn(t.x,t.y)}sel=[]})()`);await p.waitForTimeout(500);await p.screenshot({path:OUT});}
  console.log('errs',errs.length,errs.slice(0,2).join('|')); await b.close();
})();
