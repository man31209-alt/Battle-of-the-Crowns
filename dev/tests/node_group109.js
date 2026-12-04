const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();const p = await b.newPage({viewport:{width:844,height:390}});const errs=[];p.on('pageerror', e => errs.push(String(e.stack||e).slice(0,200)));await p.goto('http://localhost:8765/'); await p.waitForTimeout(1500);
  const X = c => p.evaluate(c => __boc.X(c), c);
  for(const sc of ['land30','land30occ','ship12','mixed40','cav+inf']){
  let r='';for(let tr=0;tr<8&&!/^ok/.test(r);tr++){
  await X(`newGame({civ:'english',map:'${sc==='ship12'?'islands':'mainland'}',size:'m',rivals:1,allies:0,diff:0,peace:60,vmode:'conquest',res:'std',pop:200,seasons:0,nofog:1,startAge:${sc==='ship12'?8:3}},false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay();paused=false`);
  r=await X(`(()=>{const tc=blds.find(b=>b.o===0&&b.type==='tc');const nav=${sc==='ship12'?1:0};
   // find open area: biggest clear spot
   const open=(x,y,r)=>{for(let yy=y-r;yy<=y+r;yy++)for(let xx=x-r;xx<=x+r;xx++){if(xx<1||yy<1||xx>=W-1||yy>=H-1)return false;if(!passXY(xx,yy,0,nav))return false}return true};
   let A=null,Bp=null;for(let r=0;r<40&&!A;r++)for(let k=0;k<60&&!A;k++){const x=Math.round(tc.x+Math.cos(k)*(8+r)),y=Math.round(tc.y+Math.sin(k)*(8+r));if(open(x,y,4))A={x,y}}
   for(let r=0;r<50&&!Bp;r++)for(let k=0;k<80&&!Bp;k++){const x=Math.round(A.x+Math.cos(k*.7)*(14+r*.3)),y=Math.round(A.y+Math.sin(k*.7)*(14+r*.3));if(open(x,y,5))Bp={x,y}}
   if(!A||!Bp)return 'noarea';const us=[];const types=${JSON.stringify({land30:[['longsword',30]],land30occ:[['longsword',30]],ship12:[['dreadnought',4],['torpboat',8]],mixed40:[['longsword',16],['xbow',14],['knight',6],['treb',4]],'cav+inf':[['knight',10],['pikeman',10]]}[sc])};
   for(const [t,n] of types)for(let i=0;i<n;i++){const u=mkUnit(t,0,A.x+(i%6)-3+.5,A.y+((i/6)|0)-2+.5);us.push(u.id)}
   if('${sc}'==='land30occ')for(let i=0;i<12;i++)mkUnit('pikeman',0,Bp.x+(i%4)-2+.5,Bp.y+((i/4)|0)-1+.5);
   window._us=us;window._B=Bp;moveGroup(us.map(i=>ents.get(i)),{x:Bp.x+.5,y:Bp.y+.5});return 'ok dist '+Math.round(Math.hypot(A.x-Bp.x,A.y-Bp.y))})()`);
  }
  console.log(sc,r);let out=sc+' '+r+' | ';let prev=null;
  for(let k=0;k<16;k++){await p.evaluate(()=>{for(let i=0;i<3;i++){__boc.X('paused=false');__boc.fast(20)}});
    const s=await X(`(()=>{const us=window._us.map(i=>ents.get(i)).filter(Boolean);const busy=us.filter(u=>u.task).length;let sx=0,sy=0;us.forEach(u=>{sx+=u.x;sy+=u.y});sx/=us.length;sy/=us.length;const spread=Math.max(...us.map(u=>Math.hypot(u.x-sx,u.y-sy)));const pos=us.map(u=>[u.x,u.y]);let mv=0;if(window._pp)pos.forEach((q,i)=>{if(!us[i].task&&window._pp[i]&&Math.hypot(q[0]-window._pp[i][0],q[1]-window._pp[i][1])>.05)mv++});window._pp=pos;let mind=9;for(let i=0;i<us.length;i++)for(let j=i+1;j<us.length;j++)mind=Math.min(mind,Math.hypot(us[i].x-us[j].x,us[i].y-us[j].y));return busy+'b/'+mv+'j/'+spread.toFixed(1)+'s/'+mind.toFixed(2)})()`);out+=s+' '}
  console.log(out)}
  console.log('errs',errs.length,errs[0]||'');await b.close()})();
