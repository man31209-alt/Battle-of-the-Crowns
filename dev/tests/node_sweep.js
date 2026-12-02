// usage: node sweep.js CH par mode1 mode2 ...
const {chromium}=require('playwright');const fs=require('fs');
const H=fs.readFileSync('/home/user/battle-of-the-crowns/dev/tests/t700_browser.js','utf8');
(async()=>{const [CH,par,...modes0]=process.argv.slice(2);const b=await chromium.launch({args:['--disable-background-timer-throttling','--disable-renderer-backgrounding']});
let modes=modes0;if(!modes.length){const p=await b.newPage();await p.goto('http://localhost:8765/');await p.waitForTimeout(1500);await p.evaluate(H);modes=await p.evaluate('Object.keys(__SC)');await p.close()}
const q=[...modes];const out=[];
async function worker(){while(q.length){const m=q.shift();const p=await b.newPage({viewport:{width:844,height:390}});
 const pe=[];p.on('pageerror',e=>pe.push(String(e).slice(0,200)));
 await p.goto('http://localhost:8765/');await p.waitForTimeout(1500);await p.evaluate(H);
 let r;try{r=await p.evaluate(([m,c])=>__run(m,+c),[m,CH])}catch(e){r={name:m,fail:String(e).slice(0,300)}}
 r.pe=pe.slice(0,3);console.log(JSON.stringify(r));out.push(r);await p.close()}}
await Promise.all(Array.from({length:+par},worker));await b.close()})();
