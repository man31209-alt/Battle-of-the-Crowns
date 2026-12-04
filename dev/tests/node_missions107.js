const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--disable-background-timer-throttling', '--disable-renderer-backgrounding'] });
  await Promise.all(['drop','drop2'].map(async tag=>{const id=tag.replace('2','');
    const p = await b.newPage({viewport:{width:844,height:390}});const errs=[];p.on('pageerror', e => errs.push(String(e.stack||e).slice(0,200)));await p.goto('http://localhost:8765/'); await p.waitForTimeout(1500);
    const X = c => p.evaluate(c => __boc.X(c), c);
    await X(`MISS.find(m=>m.id==='${id}').start();document.querySelectorAll('.screen').forEach(e=>e.hidden=true);if(typeof beginPlay==='function')beginPlay();paused=false;window._para=${tag==='drop2'?1:0}`);
    await p.waitForTimeout(800);
    console.log(tag,'START',await X(`'mil '+[0,1].map(o=>{const c={};units.filter(u=>u.o===o&&isMil(u)).forEach(u=>c[u.type]=(c[u.type]||0)+1);return JSON.stringify(c)}).join(' VS ')+' def '+blds.filter(b=>b.o===1&&B[b.type].atk).map(b=>b.type).join(',')`));
    let r='';
    for(let k=0;k<200;k++){await p.evaluate(()=>{__boc.X(`if(typeof dipQ!=="undefined"&&dipQ&&!document.querySelector("#dipScr").hidden){const q=dipQ;dipQ=null;document.querySelector("#dipScr").hidden=true;q.no&&q.no()};paused=false;
      (()=>{const tc=blds.find(b=>b.o===1&&b.type==='tc')||blds.find(b=>b.o===1);if(!tc)return;const wait=S.mission.id==='drop'?185:5;if(S.t<wait)return;
        for(const u of units){if(u.o!==0||!isMil(u)||u.gar)continue;
          if(u.type==='transport'){if(!window._para)continue;if(Math.hypot(u.x-tc.x-2,u.y-tc.y-5)>3)u.task={k:'move',x:tc.x+2,y:tc.y+5};else useAbil(u,'paradrop');continue}
          if(u.type==='ram'){let best=null,bd=1e9;for(const w of blds)if(w.o===1&&(B[w.type].wall||B[w.type].gate)){const d=Math.hypot(w.x-u.x,w.y-u.y);if(d<bd){bd=d;best=w}}const inside=Math.hypot(u.x-tc.x-2,u.y-tc.y-2)<6;const t=inside||!best?tc:best;if(!u.task||u.task.k!=='atk'||!ents.get(u.task.id)||(inside&&u.task.id!==tc.id))u.task={k:'atk',id:t.id};continue}
          if(S.mission.id==='canyon'){const ram=units.find(q=>q.o===0&&q.type==='ram');if(ram){if(!u.task||u.task.auto||u.task.k==='move')u.task={k:'amove',x:ram.x,y:ram.y};continue}}
          if(!u.task||u.task.auto||u.task.k==='move')u.task={k:'amove',x:tc.x+2,y:tc.y+2}}})()`);__boc.fast(100)});
      r=await X(`'t'+Math.round(S.t)+' mil '+[0,1].map(o=>units.filter(u=>u.o===o&&isMil(u)).length).join('/')+' rams '+units.filter(u=>u.o===0&&u.type==='ram').length+' walls '+blds.filter(w=>w.o===1&&B[w.type].wall).length+' tcHp '+Math.round((blds.find(b=>b.o===1&&b.type==='tc')||{hp:0}).hp)+' run '+running+(running?'':' '+document.querySelector('#endTitle').textContent+': '+document.querySelector('#endSub').textContent.slice(0,70))`);
      if(k%12===11)console.log(tag,r);if(/run false/.test(r))break}
    console.log(tag,'END',r,'errs',errs.length,errs[0]||'');
  }));await b.close()})();
