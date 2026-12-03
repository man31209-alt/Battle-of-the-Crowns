const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const errs=[];
  for (const [nm,vp] of [['l',{width:844,height:390}],['p',{width:390,height:844}]]) {
  const p = await b.newPage({viewport:vp,deviceScaleFactor:2,hasTouch:true,isMobile:true});
  p.on('pageerror', e => errs.push(String(e.stack||e).slice(0,300)));
  await p.goto('http://localhost:8765/'); await p.waitForTimeout(1500);
  await p.screenshot({path:'msg_title_'+nm+'.png'});
  const X = c => p.evaluate(c => __boc.X(c), c);
  await X(`newGame({civ:'english',map:'mainland',size:'s',rivals:1,diff:1,vmode:'conquest',res:'std',pop:200,seasons:0},false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay()`);
  await p.waitForTimeout(800);
  await X(`(()=>{const v=units.find(u=>u.o===0&&u.type==='villager');sel=[v.id];panelDirty=true})()`); await p.waitForTimeout(500);
  await X(`toast('Villager trained.');toast('Research complete: Loom','good');toast('Your town center is under attack! Tap to look.','bad',{x:20,y:20})`);
  await p.waitForTimeout(400); await p.screenshot({path:'msg_small_'+nm+'.png'});
  console.log(nm, await p.evaluate(()=>{const t=document.getElementById('toasts').getBoundingClientRect(),pn=document.getElementById('panel').getBoundingClientRect();return JSON.stringify({toast:[t.left|0,t.top|0,t.right|0,t.bottom|0],panelTop:pn.top|0,menu:[...document.querySelectorAll('#acts .ab')].length})}));
  await X(`SETS.msg='warn';applySets();sel=[];panelDirty=true`); await p.waitForTimeout(4000);
  await X(`toast('Villager trained.');toast('Not enough wood','bad')`); await p.waitForTimeout(300);
  console.log(' warn mode shows', await p.evaluate(()=>[...document.querySelectorAll('.toast')].map(e=>e.textContent).join('|')));
  await X(`SETS.msg='big';applySets()`); await p.waitForTimeout(3800); await X(`toast('Villager trained.')`); await p.waitForTimeout(300); await p.screenshot({path:'msg_big_'+nm+'.png'});
  await X(`SETS.msg='small';applySets()`);
  await p.close(); }
  console.log('errs',errs.length,errs.slice(0,2).join('|')); await b.close();
})();
