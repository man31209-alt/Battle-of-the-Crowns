// showcase picture of the new v120 units and buildings
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1100, height: 640 }, deviceScaleFactor: 2 });
  const errs = []; p.on('pageerror', e => errs.push(String(e.stack || e).slice(0, 300)));
  await p.goto('http://localhost:8765/'); await p.waitForTimeout(1500);
  const X = c => p.evaluate(c => __boc.X(c), c); const run = async n => { await p.evaluate(n => { __boc.X('paused=false'); __boc.fast(n) }, n) };
  await X("newGame({civ:'english',map:'islands',size:'m',rivals:1,allies:0,diff:0,peace:1,vmode:'conquest',res:'high',pop:200,seasons:0,nofog:1,deep:1,startAge:9},false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay();paused=false;S.peace=99999;P[0].popCap=200");
  console.log(await X("(()=>{const tc=blds.find(b=>b.o===0&&b.type==='tc');let s=null,bd=1e9;for(let y=6;y<H-16;y++)for(let x=6;x<W-16;x++){let o=true;for(let yy=y;yy<y+9&&o;yy++)for(let xx=x;xx<x+12;xx++){const i=yy*W+xx;if(ter[i]||occ[i]){o=false;break}}if(!o)continue;const d=Math.hypot(x-tc.x,y-tc.y);if(d<bd){bd=d;s={x,y}}}if(!s)return 'no spot';for(let yy=s.y;yy<s.y+9;yy++)for(let xx=s.x;xx<s.x+12;xx++)clearRes(yy*W+xx);window.s0=s;const MB=(t,x,y)=>{const b=mkBld(t,0,x,y,true);b.hp=bMaxHp(b)};const MU=(t,x,y,f)=>{const u=mkUnit(t,0,x,y);u.hp=uMaxHp(u);u.stance='pas';return u};MB('cmdpost',s.x+1,s.y+1);MB('cipher',s.x+4,s.y+1);MB('lighthouse',s.x+8,s.y+1);MB('tunnel',s.x+10,s.y+2);['flamer','motorbike','amtank','dozer','jammer'].forEach((t,k)=>MU(t,s.x+1.5+k*2.2,s.y+5.5));const h=MU('theli',s.x+3,s.y+7.5);const d=MU('drone',s.x+7,s.y+7.5);let w=null,wd=1e9;for(let y=6;y<H-10;y++)for(let x=6;x<W-16;x++){let o=true;for(let yy=y-2;yy<y+6&&o;yy++)for(let xx=x-1;xx<x+13;xx++)if(ter[yy*W+xx]!==1||occ[yy*W+xx])o=false;if(!o)continue;const d=Math.hypot(x-s.x,y-s.y);if(d<wd){wd=d;w={x,y}}}window.w0=w;if(w){MB('oilrig',w.x+1,w.y);MB('seamine',w.x+5,w.y);MB('seamine',w.x+7,w.y+1);MU('minesweeper',w.x+6,w.y+2.5);MU('repairship',w.x+9.5,w.y+1.5)}return JSON.stringify(s)+' water '+JSON.stringify(w)})()"));
  await run(60);
  await X("(()=>{cam.z=1.55;const q=PJ(s0.x+6,s0.y+8,0);cam.x=q[0]-VW/2/cam.z;cam.y=q[1]-VH/2/cam.z})()"); await p.waitForTimeout(600);
  await p.screenshot({ path: '/tmp/claude-0/sp/show120.png' });
  await X("(()=>{cam.z=1.7;const q=PJ(w0.x+6,w0.y+2,0);cam.x=q[0]-VW/2/cam.z;cam.y=q[1]-VH/2/cam.z})()"); await p.waitForTimeout(600);
  await p.screenshot({ path: '/tmp/claude-0/sp/show120sea.png' });
  console.log('errs', errs.length, errs[0] || ''); await b.close();
})();
