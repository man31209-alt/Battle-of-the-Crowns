const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const ids=(process.argv[2]||'b3').split(',');const bot=process.argv[3]||'_smart';
  await Promise.all(ids.map(async id=>{const p = await b.newPage({viewport:{width:844,height:390}});await p.goto('http://localhost:8765/'); await p.waitForTimeout(1500);
  const X = c => p.evaluate(c => __boc.X(c), c);const ORD=require('./clips/'+bot+'.js');
  await X(`MISS.find(m=>m.id==='${id}').start()`);await p.waitForTimeout(2000);
  const cnt=`(()=>{const c=o=>{const r={};for(const u of units)if(u.o===o)r[u.type]=(r[u.type]||0)+1;return JSON.stringify(r)};return 'me '+c(0)+' foe '+c(1)})()`;
  const st=await X(cnt);let last='';
  for(let k=0;k<90;k++){await X(ORD);await p.evaluate(()=>{__boc.X('paused=false');__boc.fast(100)});
   last=await X(`(()=>{const hq=S.mission&&ents.get(S.mission.obj);return 't'+Math.round(S.t)+' hq '+(hq?Math.round(hq.hp/bMaxHp(hq)*100)+'%':'-')+' me '+units.filter(u=>u.o===0).length+' foe '+units.filter(u=>u.o===1).length+' run '+running+' '+document.querySelector('#endTitle').textContent})()`);if(/run false/.test(last))break}
  console.log(id,bot,'\n start',st,'\n end',last,await X(cnt))}));
  await b.close()})();
