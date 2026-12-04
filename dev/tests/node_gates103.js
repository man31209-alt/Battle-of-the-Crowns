const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({viewport:{width:844,height:390},deviceScaleFactor:2});const errs=[];p.on('pageerror', e => errs.push(String(e.stack||e).slice(0,300)));await p.goto('http://localhost:8765/'); await p.waitForTimeout(1500);
  const X = c => p.evaluate(c => __boc.X(c), c);
  const runs=(process.argv[2]||'english:0,english:2,saracens:2,english:4,english:6,english:8').split(',');
  for(const r of runs){const [civ,age]=r.split(':');
   await X(`newGame({civ:'${civ}',map:'mainland',size:'s',rivals:1,allies:0,diff:0,peace:1,vmode:'conquest',res:'high',pop:200,startAge:${age},nofog:1,quick:1,seasons:0},false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay()`);
   await p.evaluate(()=>{__boc.X('paused=false');__boc.fast(20)});await p.waitForTimeout(1500);
   const info=await X(`(()=>{const tc=blds.find(b=>b.o===0&&b.type==='tc');const wt=${age}>=4||${age}>=1?'wall':'palisade',gt=${age}>=1?'gate':'pgate';const wT=${age}==0?'palisade':'wall';
    // find a clear 13x9 patch
    let o=null;for(let r=5;r<30&&!o;r++)for(let a=-r;a<=r&&!o;a+=2)for(let c=-r;c<=r&&!o;c+=2){const x0=tc.x+a,y0=tc.y+c;let ok=x0>2&&y0>2&&x0+14<W&&y0+10<H;for(let y=y0;ok&&y<y0+10;y++)for(let x=x0;x<x0+14;x++)if(block[y*W+x]||occ[y*W+x]||ter[y*W+x]===1||ter[y*W+x]===4){ok=false;break}if(ok)o=[x0,y0]}
    if(!o)return 'nospace';const [x0,y0]=o;for(let x=x0;x<x0+13;x++)mkBld(wT,0,x,y0+2,true);for(let y=y0+3;y<y0+10;y++)mkBld(wT,0,x0+12,y,true);
    const t1=gateTurn(gt,x0+5,y0+2,0),t2=gateTurn(gt,x0+12,y0+6,0);const place=(t,cx,cy)=>{const d=B[t],gx=d.w===3?cx-1:cx,gy=d.h===3?cy-1:cy;if(!canPlace(t,gx,gy,0,false))return 'cant '+t;for(let yy=gy;yy<gy+d.h;yy++)for(let xx=gx;xx<gx+d.w;xx++){const sw=swapWall(t,xx,yy,0);if(sw)kill(sw,0,true)}return mkBld(t,0,gx,gy,true).type};
    const r1=place(t1,x0+5,y0+2),r2=place(t2,x0+12,y0+6);window._g=[x0,y0];cam.z=1.25;centerOn(x0+7,y0+5);for(const u of units)if(u.o===0){u.x=tc.x+1;u.y=tc.y+6}return [r1,r2,blds.filter(b=>B[b.type].gate).map(b=>b.type+':'+b.w+'x'+b.h+' hp'+b.hp).join(' ')].join(' | ')})()`);
   console.log(r,info);await p.evaluate(()=>__boc.fast(30));await p.waitForTimeout(900);await X('paused=true');await p.waitForTimeout(300);await p.screenshot({path:`g103_${civ}_${age}_shut.png`});
   await X(`(()=>{paused=false;const [x0,y0]=window._g;const us=units.filter(u=>u.o===0).slice(0,6);us.forEach((u,i)=>{if(i<3){u.x=x0+4+i*.8;u.y=y0+3.3}else{u.x=x0+11;u.y=y0+5.2+(i-3)*.8}u.task=null;u.path=null})})()`);
   await p.evaluate(()=>__boc.fast(40));await p.waitForTimeout(900);await X('paused=true');await p.waitForTimeout(300);await p.screenshot({path:`g103_${civ}_${age}_open.png`});
   // walk through test
   const thru=await X(`(()=>{paused=false;const [x0,y0]=window._g;const u=units.find(u=>u.o===0);u.x=x0+5.5;u.y=y0+4;u.task={k:'move',x:x0+5.5,y:y0+.5};u.path=null;window._u=u.id;return 1})()`);
   await p.evaluate(()=>__boc.fast(160));await p.waitForTimeout(2500);console.log(' walked to',await X(`(()=>{const u=ents.get(window._u),[x0,y0]=window._g;return (u.x-x0).toFixed(1)+','+(u.y-y0).toFixed(1)})()`));
  }
  console.log('errs',errs.length,errs.slice(0,3).join('|')); await b.close()})();
