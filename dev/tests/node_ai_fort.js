const { chromium } = require('playwright');
(async () => {
  const AGE=+process.argv[2]||8, DIFF=+process.argv[3]||2, MAP=process.argv[4]||'mainland', OUT=process.argv[5]||'';
  const b = await chromium.launch(); const p = await b.newPage({viewport:{width:844,height:390},deviceScaleFactor:OUT?2:1}); const errs=[];
  p.on('pageerror', e => errs.push(String(e.stack||e).slice(0,300)));
  await p.goto('http://localhost:8765/'); await p.waitForTimeout(1500);
  const X = c => p.evaluate(c => __boc.X(c), c);
  await X(`newGame({civ:'english',map:'${MAP}',size:'s',rivals:1,diff:${DIFF},peace:0,vmode:'conquest',res:'high',pop:200,startAge:${AGE},nofog:1,quick:1,seasons:0},false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay();aiInit(P[0],${DIFF});P[0]._auto=1`);
  for(let k=0;k<+(process.argv[6]||30);k++){
    await p.evaluate(()=>{__boc.X('paused=false');__boc.fast(600)});
    const r=await X(`JSON.stringify(P.map(q=>{const c=t=>blds.filter(b=>b.o===q.i&&b.type===t);return {ph:q.phase,rw:q.techs.includes('railways')?1:0,tr:c('trench').map(b=>b.gar.length+(b.built<1?'u':'')).join('/'),wire:c('wire').length+'/'+c('wire').filter(b=>b.built<1).length,mine:c('minefield').length,rail:c('rail').length+'/'+c('rail').filter(b=>b.built<1).length,bunk:c('bunker').length,w:Math.round(q.res.wood),s:Math.round(q.res.stone),g:Math.round(q.res.gold),sav:q.ai&&q.ai.saving?1:0,f:Math.round(q.res.food),js:q.techs.includes('jointstock')?1:0,ok:techOk(q,'jointstock')?1:0,mq:blds.filter(b=>b.o===q.i&&b.type==='market').map(b=>b.built+':'+b.queue.map(z=>z.t||z.u).join(',')).join('|'),np:JSON.stringify((TECH[PHASE_UP[q.phase]]||{}).cost),fr:q.ai&&q.ai.frA!=null?1:0}}))+' t'+Math.round(S.t)+' run'+running`);
    console.log(k,r);
    if(/runfalse/.test(r))break;
  }
  if(OUT){for(const ty of ['rail','trench','minefield']){await X(`(()=>{for(const id of ['dipScr','mercScr','storyScr','tourScr','inScr']){const e=document.getElementById(id);if(e)e.hidden=true}paused=true;let bo=1,bn=-1;for(const q of P){const n=blds.filter(b=>b.o===q.i&&b.type==='${ty}').length;if(n>bn){bn=n;bo=q.i}}const l=blds.filter(b=>b.o===bo&&b.type==='${ty}');const t=l[l.length>>1]||blds.find(b=>b.o===bo&&b.type==='tc');if(t){cam.z=.85;centerOn(t.x,t.y)}})()`);await p.waitForTimeout(1200);await p.screenshot({path:OUT.replace('.png','_'+ty+'.png')})}}
  console.log('errs',errs.length,errs.slice(0,2).join('|')); await b.close();
})();
