const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 844, height: 390 } });
  await p.goto('http://localhost:8765/'); await p.waitForTimeout(1500);
  const X = c => p.evaluate(c => __boc.X(c), c);
  for (let i = 0; i < 14; i++) {
    await X("MISS.find(m=>m.id==='n3').start()"); await p.waitForTimeout(300); await p.evaluate(() => { const g = document.querySelector('#storyGo'); g && g.onclick && g.onclick() }); await p.waitForTimeout(700);
    console.log(await X(`(()=>{explored.fill(1);let n=0,w=0,deep=0,t1=0,t2=0,t3=0;for(let y=0;y<H;y++)for(let x=0;x<W;x++){const t=ter[y*W+x];if(t===1)t1++;if(t===2)t2++;if(t===3)t3++;if(canPlace('oilrig',x,y,0))n++;if(v120Place('oilrig',x,y,0))deep++}return JSON.stringify({W,seed:S.seed,spots:n,deepRule:deep,t1,t2,t3})})()`));
  }
  await b.close();
})();
