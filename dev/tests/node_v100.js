const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({viewport:{width:844,height:390},deviceScaleFactor:2}); const errs=[];
  p.on('pageerror', e => errs.push(String(e.stack||e).slice(0,300)));
  await p.goto('http://localhost:8765/'); await p.waitForTimeout(1500);
  const X = c => p.evaluate(c => __boc.X(c), c);
  // campaign screen
  await X(`showCampaign(1)`);await p.waitForTimeout(300);await p.screenshot({path:'v100_camp.png'});
  console.log('camp',await p.evaluate(()=>document.querySelector('#campList').innerText.slice(0,200).replace(/\n/g,' | ')));
  // chapter 2: launch and run waves
  await X(`startChapter(CAMP2[1])`);await p.waitForTimeout(200);await p.evaluate(()=>document.querySelector('#storyGo').click());await p.waitForTimeout(2500);
  console.log('k2',await X(`JSON.stringify({m:S.mission,ph:P[0].phase,mine:units.filter(u=>u.o===0&&isMil(u)).length})`));
  for(let k=0;k<4;k++){await p.evaluate(()=>{__boc.X('paused=false');__boc.fast(600)});console.log(' t',await X(`JSON.stringify({t:Math.round(S.t),wave:S.mission&&S.mission.wave,foe:units.filter(u=>u.o===1).length,mine:units.filter(u=>u.o===0&&isMil(u)).length,tc:!!blds.find(b=>b.o===0&&b.type==='tc'),run:running,bar:document.querySelector('#tutTxt').textContent})`))}
  // force a win with veterans to check stars, guard and report
  console.log('win',await X(`(()=>{if(!running)return 'already over';const us=units.filter(u=>u.o===0&&isMil(u)).slice(0,5);us.forEach((u,k)=>{gainXp(u,100+k*90);u.kills=3+k*4});P[0].st.rail=1500;S.t=S.mission.end+1;return us.length})()`));
  await p.evaluate(()=>{__boc.X('paused=false');__boc.fast(30)});await p.waitForTimeout(600);
  console.log('end',await X(`JSON.stringify({end:!document.querySelector('#end').hidden,title:document.querySelector('#endTitle').textContent,stars:STARS,guard:GUARD&&GUARD.list.length,next:!document.querySelector('#nextBtn').hidden})`));
  await p.screenshot({path:'v100_end.png'});
  // next chapter: guard arrives
  await p.evaluate(()=>document.querySelector('#nextBtn').click());await p.waitForTimeout(300);await p.evaluate(()=>document.querySelector('#storyGo').click());await p.waitForTimeout(2500);
  console.log('k3',await X(`JSON.stringify({id:S.mission.id,guard:units.filter(u=>u.guard).map(u=>[u.type,u.rank,u.vn,u.kills]),tanks:units.filter(u=>u.o===0&&u.type==='tank').length})`));
  // editor
  await X(`running=false;document.querySelector('#end').hidden=true;showTitle();document.querySelector('#edBase').dataset.v='rivers';startEditor(null)`);await p.waitForTimeout(800);
  console.log('ed',await X(`(()=>{let w=0,f=0;for(let i=0;i<N;i++){if(ter[i]===1)w++;if(resT[i]===1)f++}const before=ter[10*W+10];edTool='water';edBrush=3;edMirror=true;edStroke=null;edPaint({x:10.5,y:10.5});const a=[ter[10*W+10],ter[(H-11)*W+(W-11)]];edUndoGo();const c=[ter[10*W+10],ter[(H-11)*W+(W-11)]];edTool='iron';edMirror=false;edPaint({x:20.5,y:20.5});return JSON.stringify({W,water:w,forest:f,starts:S.edStarts,before,a,c,iron:resT[20*W+20],undo:edUndo.length})})()`));
  await p.waitForTimeout(700);await p.screenshot({path:'v100_ed.png'});
  console.log('errs',errs.length,errs.slice(0,3).join('|')); await b.close();
})();
