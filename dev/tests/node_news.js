const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const errs=[];
  const run=async(label,init,shot)=>{const ctx=await b.newContext({viewport:{width:844,height:390},deviceScaleFactor:2,hasTouch:true});const p=await ctx.newPage();p.on('pageerror',e=>errs.push(String(e).slice(0,200)));
    await p.goto('http://localhost:8765/');await p.evaluate(init);await p.reload();await p.waitForTimeout(1800);
    console.log(label,await p.evaluate(()=>({shown:!document.getElementById('newsScr').hidden,ver:localStorage.getItem('boc-ver'),h3:[...document.querySelectorAll('#newsBody h3')].map(e=>e.textContent)})));
    if(shot){await p.screenshot({path:shot});await p.evaluate(()=>document.getElementById('newsClose').click());await p.waitForTimeout(200);console.log(' closed',await p.evaluate(()=>document.getElementById('newsScr').hidden));
      await p.reload();await p.waitForTimeout(1500);console.log(' second visit shown',await p.evaluate(()=>!document.getElementById('newsScr').hidden));
      await p.evaluate(()=>{document.getElementById('helpScr').hidden=false;document.getElementById('newsBtn').click()});await p.waitForTimeout(300);console.log(' from help',await p.evaluate(()=>({shown:!document.getElementById('newsScr').hidden,help:document.getElementById('helpScr').hidden,h3:[...document.querySelectorAll('#newsBody h3')].length})));}
    await ctx.close()};
  await run('new player',()=>{localStorage.clear()},null);
  await run('v98 player',()=>{localStorage.clear();localStorage.setItem('boc-ver','98')},'news99.png');
  await run('old player, no version',()=>{localStorage.clear();localStorage.setItem('boc-ach','{}')},null);
  console.log('errs',errs.length,errs.join('|'));await b.close();
})();
