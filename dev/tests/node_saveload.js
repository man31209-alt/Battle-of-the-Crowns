const {chromium}=require('playwright');const fs=require('fs');const H=fs.readFileSync('/home/user/battle-of-the-crowns/dev/tests/t700_browser.js','utf8');
const IB=`(()=>{const o=[];for(const u of units){if(u.gar||u.nav||u.cargoIn||U[u.type].tag==='shp')continue;const i=(u.y|0)*W+(u.x|0);if(block[i]&&block[i]!==3&&!(u.task&&u.task.k==='field'))o.push(u.id+':'+u.type+':o'+u.o+':'+u.x.toFixed(2)+','+u.y.toFixed(2)+':b'+block[i]+':mv'+(u.mv?1:0)+':'+(u.task&&u.task.k))}return o})()`;
(async()=>{const b=await chromium.launch({args:['--disable-background-timer-throttling','--disable-renderer-backgrounding']});
for(const m of process.argv.slice(2)){for(let rep=0;rep<3;rep++){const p=await b.newPage({viewport:{width:844,height:390}});const pe=[];p.on('pageerror',e=>pe.push(String(e).slice(0,200)));
await p.goto('http://localhost:8765/');await p.waitForTimeout(1200);await p.evaluate(H);
await p.evaluate(m=>{__boc.X(__SC[m])},m);await p.waitForTimeout(2500);
const out=await p.evaluate(async([m,IB,rep])=>{const X=__boc.X;const close=()=>X(`for(const id of ['dipScr','mercScr','storyScr','tourScr','inScr']){const e=document.getElementById(id);if(e&&!e.hidden){const y=e.querySelector('#dipYes,.big');if(y)y.click();e.hidden=true}}paused=false`);
 const res=[];for(let k=0;k<10+rep*8;k++){close();X(`if(P[0]&&!P[0].ai){aiInit(P[0],2);P[0]._auto=1}`);__boc.fast(500);await __yield()}
 const before=X(IB);X('save()');X('load()');await new Promise(r=>setTimeout(r,700));const after=X(IB);
 const later=[];for(let k=0;k<8;k++){close();X(`if(P[0]&&!P[0].ai){aiInit(P[0],2);P[0]._auto=1}`);__boc.fast(60);later.push(X(IB).length)}
 return {before,after,later,t:X('Math.round(S.t)')}},[m,IB,rep]);
console.log(m,rep,JSON.stringify(out),pe);await p.close()}}await b.close()})();
