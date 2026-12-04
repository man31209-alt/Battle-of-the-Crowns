// node clip.js NAME SECONDS  — records a real-time clip. Scenario code is in clips/NAME.js exporting {setup, pre, tick, speed}
const { chromium } = require('playwright');const fs=require('fs');
const [name,secs]=[process.argv[2],+process.argv[3]||60];const sc=require('./clips/'+name+'.js');
const O='/tmp/claude-0/-home-user-battle-of-the-crowns/9e441f94-d97d-5246-a897-07eea2664c09/scratchpad';
(async () => {
  const b = await chromium.launch({ args: ['--disable-background-timer-throttling', '--disable-renderer-backgrounding'] });
  const dir='vid_'+name;fs.rmSync(dir,{recursive:true,force:true});
  const ctx = await b.newContext({viewport:{width:844,height:390},recordVideo:{dir,size:{width:844,height:390}}});
  const p = await ctx.newPage();const errs=[];p.on('pageerror', e => errs.push(String(e.stack||e).slice(0,300)));const t0=Date.now();await p.goto('http://localhost:8765/'); await p.waitForTimeout(1500);
  const X = c => p.evaluate(c => __boc.X(c), c);
  await X(sc.setup);await p.waitForTimeout(1500);
  if(sc.pre)await p.evaluate(n=>{__boc.X('paused=false');__boc.fast(n)},sc.pre);
  await X(`document.querySelectorAll('.screen').forEach(e=>e.hidden=true);paused=false;S.speed=${sc.speed||1.5};window._cx=null`);
  const start=(Date.now()-t0)/1000;const log=[];
  // camera: follow the biggest fight that involves my side; else my biggest group
  const CAM=`(()=>{if(typeof dipQ!=='undefined'&&dipQ&&!document.querySelector('#dipScr').hidden){const q=dipQ;dipQ=null;document.querySelector('#dipScr').hidden=true;q.no&&q.no()}paused=false;let best=null,bs=0;const mine=units.filter(u=>u.o===0&&!u.gar&&isMil(u));const foes=units.filter(u=>isEnemy(0,u.o)&&!u.gar);
   for(const u of mine){if((u.id+S.tick)%3)continue;let a=0,e=0;for(const v of mine)if(Math.abs(v.x-u.x)<6&&Math.abs(v.y-u.y)<6)a++;for(const v of foes)if(Math.abs(v.x-u.x)<8&&Math.abs(v.y-u.y)<8)e++;const s=a+e*3+(e?10:0);if(s>bs){bs=s;best=u}}
   const t=best||blds.find(b=>b.o===0)||units.find(u=>u.o===0);if(!t)return 'none';window._cx=window._cx==null?t.x:window._cx+(t.x-window._cx)*.4;window._cy=window._cy==null?t.y:window._cy+(t.y-window._cy)*.4;cam.z=${sc.zoom||.8};centerOn(window._cx,window._cy);return JSON.stringify({t:Math.round(S.t),me:units.filter(u=>u.o===0).length,foe:foes.length,run:running})})()`;
  for(let k=0;k<secs/2;k++){if(sc.tick)await X(sc.tick).catch(e=>log.push('tickerr '+e.message.slice(0,150)));const r=await X(CAM);if(k%5===0)log.push(k*2+'s '+r);if(/"run":false/.test(r)){await p.waitForTimeout(5000);break}await p.waitForTimeout(2000)}
  await ctx.close();await b.close();
  const f=dir+'/'+fs.readdirSync(dir)[0];require('child_process').execSync(`ffmpeg -y -loglevel error -ss ${start.toFixed(1)} -i ${f} -c:v libx264 -pix_fmt yuv420p -crf 27 -movflags +faststart ${O}/boc_${name}.mp4`);
  console.log(name,log.join('\n '),'\n errs',errs.length,errs.slice(0,3).join('|'));
})();
