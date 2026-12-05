const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1100, height: 620 }, deviceScaleFactor: 2 });
  const errs = []; p.on('pageerror', e => errs.push(String(e.stack || e).slice(0, 300)));
  await p.goto('http://localhost:8765/'); await p.waitForTimeout(1500);
  const X = c => p.evaluate(c => __boc.X(c), c);
  await X("newGame({civ:'english',map:'mainland',size:'s',rivals:1,allies:0,diff:0,peace:1,vmode:'conquest',res:'high',pop:200,seasons:0,nofog:1,startAge:9},false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay();paused=false;S.peace=99999");
  console.log(await X("(()=>{let s=null,bd=1e9;const tc=blds.find(b=>b.o===0&&b.type==='tc');for(let y=8;y<H-22;y++)for(let x=8;x<W-22;x++){let ok=true;for(let yy=y;yy<y+16&&ok;yy++)for(let xx=x;xx<x+16;xx++){const i=yy*W+xx;if(ter[i]===1||ter[i]===4||ter[i]===2||occ[i]){ok=false;break}}if(!ok)continue;const d=Math.hypot(x-tc.x,y-tc.y);if(d<bd){bd=d;s=[x,y]}}for(let yy=s[1];yy<s[1]+16;yy++)for(let xx=s[0];xx<s[0]+16;xx++)clearRes(yy*W+xx);window.__s=s;const ok1=canPlace('airfield',s[0]+6,s[1]+3,0,false);const ok2=canPlace('airfield',s[0]+6,s[1]+11,0,false);return 'clear ground ok '+ok1+' | too close to edge of cleared area '+ok2+' why: '+placeWhy('airfield',s[0]+6,s[1]+11).slice(0,60)})()"));
  // show the ghost
  await X("(()=>{const s=window.__s;placing={type:'airfield',tx:s[0]+6,ty:s[1]+3,ax:null,ay:null};cam.z=1.3;const q=PJ(s[0]+7.5,s[1]+7,0);cam.x=q[0]-VW/2/cam.z;cam.y=q[1]-VH/2/cam.z})()"); await p.waitForTimeout(400); await p.screenshot({ path: '/tmp/claude-0/sp/base120_ghost.png' });
  console.log(await X("(()=>{confirmPlace();const a=blds.find(b=>b.o===0&&b.type==='airfield');a.built=1;a.hp=bMaxHp(a);window.__a=a.id;placing=null;return 'placed '+!!a})()"));
  await p.evaluate(() => { __boc.X('paused=false'); __boc.fast(60) });
  console.log(await X("(()=>{const a=ents.get(window.__a);sel=[];const r=a._st2;const q=PJ(r.x+3.5,r.y+.5,0);const sx=(q[0]-cam.x)*cam.z,sy=(q[1]-cam.y)*cam.z;tap(sx,sy,'smart',false);return 'layout below hangars: '+(a._st.y===a.y+4&&a._st2.y===a.y+6)+' | tapping runway two selects the base: '+(sel[0]===a.id)+' | house on runway allowed: '+canPlace('house',r.x+3,r.y,0,false)})()"));
  console.log('errs', errs.length, errs[0] || ''); await b.close();
})();
