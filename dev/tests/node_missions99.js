const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({viewport:{width:844,height:390},deviceScaleFactor:2,hasTouch:true}); const errs=[];
  p.on('pageerror', e => errs.push(String(e.stack||e).slice(0,300)));
  await p.goto('http://localhost:8765/'); await p.waitForTimeout(1200);
  const X = c => p.evaluate(c => __boc.X(c), c);
  const ids=process.argv.slice(2).length?process.argv.slice(2):['road','rails','beach'];
  for(const id of ids){
    await X(`MISS.find(m=>m.id==='${id}').start()`); await p.waitForTimeout(2500);
    console.log(id, await X(`JSON.stringify({m:S.mission,ph:P.map(p=>p.phase),mine:blds.filter(b=>b.o===0).length,foe:blds.filter(b=>b.o===1).length,u0:units.filter(u=>u.o===0).length,u1:units.filter(u=>u.o===1).length,ships:units.filter(u=>u.nav&&!u.air).map(u=>u.o+u.type+(ter[(u.y|0)*W+(u.x|0)]===1?'':'!LAND')).join(','),w:blds.filter(b=>b.type==='wire').length,mf:blds.filter(b=>b.type==='minefield').length,bk:blds.filter(b=>b.type==='bunker').length,run:running})`));
    await p.waitForTimeout(500); await p.screenshot({path:'m99_'+id+'_a.png'});
    if(id==='road'){
      for(let k=0;k<14;k++){
        await X(`(()=>{const m=S.mission,cs=ents.get(m.castle),k=ents.get(m.king);if(!cs||!k)return;for(const u of units)if(u.o===0&&u.type!=='king'&&(!u.task||u.task.k==='move'))u.task={k:'amove',x:cs.x+2,y:cs.y+5};const esc=units.filter(u=>u.o===0&&u.type!=='king'&&u.type!=='monk');let cx=0,cy=0;for(const u of esc){cx+=u.x;cy+=u.y}if(esc.length){k.task={k:'move',x:cx/esc.length,y:cy/esc.length};k.path=null}else{k.task={k:'move',x:cs.x+2,y:cs.y+5};k.path=null}})()`);
        await p.evaluate(()=>{__boc.X('paused=false');__boc.fast(600)});
        const r=await X(`JSON.stringify({t:Math.round(S.t),u0:units.filter(u=>u.o===0).length,u1:units.filter(u=>u.o===1).length,over:!running,bar:document.getElementById('tutSub').textContent,end:document.getElementById('end').hidden?'':document.getElementById('endTitle').textContent})`);
        console.log(' ',k,r); if(/"over":true/.test(r))break;
        if(k===2){await X(`(()=>{const k=ents.get(S.mission.king);cam.z=1.1;centerOn(k.x,k.y)})()`);await p.waitForTimeout(400);await p.screenshot({path:'m99_road_b.png'});}
      }
    } else if(id==='rails'){
      // play it: lay a line and stations with a helper
      console.log(' setup',await X(`(()=>{const tc=blds.find(b=>b.o===0&&b.type==='tc');let LN=26;const okRun=(x0,y)=>{for(let k=0;k<LN;k++)if(!canPlace('rail',x0+k,y,0,0))return false;return canPlace('station',x0-2,y-2,0,0)&&canPlace('station',x0+LN,y-2,0,0)};let s=null;for(LN=26;LN>=14&&!s;LN-=4)for(let r=3;r<44&&!s;r++)for(let dy=-r;dy<=r&&!s;dy++)for(let dx=-r;dx<=r&&!s;dx++){if(Math.max(Math.abs(dx),Math.abs(dy))!==r)continue;const x0=tc.x+dx,y=tc.y+dy;if(x0<4||y<8||x0>W-32||y>H-4)continue;if(okRun(x0,y))s={x:x0,y,LN}}if(!s)return 'no run';LN=s.LN;for(let k=0;k<LN;k++)mkBld('rail',0,s.x+k,s.y,true);roadDirty=true;const a=mkBld('station',0,s.x-2,s.y-2,true),c=mkBld('station',0,s.x+LN,s.y-2,true);a.queue.push({u:'train',p:0});c.queue.push({u:'train',p:0});window._a=a.id;return JSON.stringify(s)})()`));
      for(let k=0;k<12;k++){await p.evaluate(()=>{__boc.X('paused=false');__boc.fast(600)});
        const r=await X(`JSON.stringify({t:Math.round(S.t),g:Math.round(P[0].st.rail||0),tr:units.filter(u=>u.type==='train').length,over:!running,bar:document.getElementById('tutTxt').textContent+' | '+document.getElementById('tutSub').textContent,end:document.getElementById('end').hidden?'':document.getElementById('endTitle').textContent})`);
        console.log(' ',k,r); if(/"over":true/.test(r))break;
        if(k===0){await X(`(()=>{const a=ents.get(window._a);if(!a)return;cam.z=1;centerOn(a.x+6,a.y+2)})()`);await p.waitForTimeout(400);await p.screenshot({path:'m99_rails_b.png'});}}
    } else {
      await X(`(()=>{const u=units.find(u=>u.o===0&&u.type==='cog');if(u){cam.z=.95;centerOn(u.x,u.y)}})()`);await p.waitForTimeout(500);await p.screenshot({path:'m99_beach_b.png'});
      await X(`(()=>{const tc=ents.get(S.mission.tc);cam.z=.62;centerOn(tc.x+2,tc.y+2);S.opts.nofog=1})()`);await p.waitForTimeout(600);await p.screenshot({path:'m99_beach_c.png'});
      for(let k=0;k<6;k++){await p.evaluate(()=>{__boc.X('paused=false');__boc.fast(1200)});
        console.log(' ',k,await X(`JSON.stringify({t:Math.round(S.t),u0:units.filter(u=>u.o===0).length,u1:units.filter(u=>u.o===1).length,sh0:units.filter(u=>u.o===0&&u.nav&&!u.air).length,sh1:units.filter(u=>u.o===1&&u.nav&&!u.air).length,over:!running,bar:document.getElementById('tutTxt').textContent})`));}
    }
    await X(`running=false;document.getElementById('end').hidden=true;document.getElementById('title').hidden=false`).catch(()=>{});
  }
  console.log('errs',errs.length,errs.slice(0,3).join('|')); await b.close();
})();
