const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({viewport:{width:844,height:390},deviceScaleFactor:2});const errs=[];p.on('pageerror', e => errs.push(String(e.stack||e).slice(0,300)));await p.goto('http://localhost:8765/'); await p.waitForTimeout(1500);
  const X = c => p.evaluate(c => __boc.X(c), c);
  // 1. player placement through the real UI path, on a wall, then build it
  await X(`newGame({civ:'english',map:'mainland',size:'s',rivals:1,allies:0,diff:0,peace:1,vmode:'conquest',res:'high',pop:200,startAge:2,nofog:1,quick:1,seasons:0},false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay()`);
  await p.evaluate(()=>{__boc.X('paused=false');__boc.fast(20)});await p.waitForTimeout(1500);
  console.log(await X(`(()=>{const tc=blds.find(b=>b.o===0&&b.type==='tc');let o=null;for(let r=5;r<30&&!o;r++)for(let a=-r;a<=r&&!o;a+=2)for(let c=-r;c<=r&&!o;c+=2){const x0=tc.x+a,y0=tc.y+c;let ok=x0>2&&y0>2&&x0+14<W&&y0+10<H;for(let y=y0;ok&&y<y0+10;y++)for(let x=x0;x<x0+14;x++)if(block[y*W+x]||occ[y*W+x]||ter[y*W+x]===1||ter[y*W+x]===4){ok=false;break}if(ok)o=[x0,y0]}
   const [x0,y0]=o;window._g=o;for(let y=y0;y<y0+9;y++)mkBld('wall',0,x0+6,y,true);const nW=blds.filter(b=>b.type==='wall').length;
   sel=units.filter(u=>u.o===0&&U[u.type].tag==='vil').slice(0,4).map(u=>u.id);for(const id of sel){const u=ents.get(id);u.x=x0+3;u.y=y0+4}
   act('build:gate');const t0=placing&&placing.type;setGhost({x:x0+6.5,y:y0+4.5});const t1=placing.type,tx=placing.tx,ty=placing.ty;const st=P[0].res.stone;cam.z=1.3;centerOn(x0+6,y0+4);window._r=[t0,t1,tx-x0,ty-y0,nW,st];return JSON.stringify(window._r)})()`));
  await p.waitForTimeout(500);await X('paused=true');await p.waitForTimeout(200);await p.screenshot({path:'g103_ghost.png'});
  console.log(await X(`(()=>{paused=false;confirmPlace();const g=blds.find(b=>B[b.type].gate);return g?[g.type,g.w,g.h,g.built,blds.filter(b=>b.type==='wall').length,P[0].res.stone].join(','):'none'})()`));
  await p.evaluate(()=>__boc.fast(120));await p.waitForTimeout(2500);await X('paused=true');await p.waitForTimeout(200);await p.screenshot({path:'g103_building.png'});await X('paused=false');
  await p.evaluate(()=>__boc.fast(500));await p.waitForTimeout(6000);console.log('built',await X(`(()=>{const g=blds.find(b=>B[b.type].gate);return g.built+' hp'+g.hp})()`));
  await X(`(()=>{const g=blds.find(b=>B[b.type].gate);sel=[g.id];panelDirty=true})()`);await p.waitForTimeout(600);await X('paused=true');await p.screenshot({path:'g103_panel.png'});
  // enemy cannot pass, lock works
  console.log('pass', await X(`(()=>{const g=blds.find(b=>B[b.type].gate);const r=[];for(let y=g.y;y<g.y+g.h;y++)for(let x=g.x;x<g.x+g.w;x++)r.push(pass(y*W+x,0,0)+'/'+pass(y*W+x,1,0));g.locked=true;r.push('locked '+pass(g.y*W+g.x,0,0));g.locked=false;return r.join(' ')})()`));
  // 2. save / load keeps gate; 3. legacy save converts
  console.log('saveload', await X(`(()=>{save('boc-t103');const n=blds.filter(b=>B[b.type].gate).map(b=>b.type+b.x+','+b.y+':'+b.w+b.h).join();load('boc-t103');const m=blds.filter(b=>B[b.type].gate).map(b=>b.type+b.x+','+b.y+':'+b.w+b.h).join();return n+' => '+m})()`));
  console.log('legacy', await X(`(()=>{const d=JSON.parse(localStorage.getItem('boc-t103'));const [x0,y0]=window._g;for(const q of d.B)if(q.type==='gatev'){q.type='gate';q.y+=1;delete q.g3;q.hp=1100}
    let id=90000;d.B.push({id:id++,type:'wall',o:0,x:x0+6,y:y0+3,hp:100,built:1,queue:[],gar:[],slots:[]},{id:id++,type:'wall',o:0,x:x0+6,y:y0+5,hp:100,built:1,queue:[],gar:[],slots:[]});
    for(let k=0;k<3;k++)d.B.push({id:id++,type:'gate',o:0,x:x0+9+k,y:y0+1,hp:2200,built:1,queue:[],gar:[],slots:[]});d.B.push({id:id++,type:'pgate',o:0,x:x0+1,y:y0+7,hp:500,built:1,queue:[],gar:[],slots:[]});
    localStorage.setItem('boc-t103',JSON.stringify(d));load('boc-t103');const bad=[];const seen={};for(const b of blds)for(let y=b.y;y<b.y+b.h;y++)for(let x=b.x;x<b.x+b.w;x++){if(B[b.type].flat)continue;const k=y*W+x;if(seen[k])bad.push('overlap '+b.type);seen[k]=1;if(occ[k]!==b.id)bad.push('occ '+b.type)}
    return blds.filter(b=>B[b.type].gate).map(b=>b.type+(b.x-x0)+','+(b.y-y0)+':'+b.w+b.h+' hp'+b.hp).join(' ; ')+' bad:'+bad.join()})()`));
  // 4. fortress
  await X(`newGame({civ:'french',map:'mainland',size:'s',rivals:1,allies:0,diff:0,peace:1,vmode:'conquest',res:'high',pop:200,startAge:2,nofog:1,quick:1,seasons:0,fortress:1,walls:1,mode:'fortress'},false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay()`);
  await p.evaluate(()=>{__boc.X('paused=false');__boc.fast(20)});await p.waitForTimeout(1200);
  console.log('fort', await X(`(()=>{let tc=blds.find(b=>b.o===0&&b.type==='tc');if(!blds.some(b=>B[b.type].gate))fortressWalls(tc);cam.z=.62;centerOn(tc.x+2,tc.y+2);return blds.filter(b=>B[b.type].gate&&b.o===0).map(b=>b.type+':'+(b.x-tc.x)+','+(b.y-tc.y)).join(' ')})()`));
  await p.evaluate(()=>__boc.fast(20));await p.waitForTimeout(1200);await X('paused=true;document.querySelector("#pauseBanner")&&(document.querySelector("#pauseBanner").style.display="none")');await p.waitForTimeout(300);await p.screenshot({path:'g103_fort.png'});
  console.log('errs',errs.length,errs.slice(0,3).join('|')); await b.close()})();
