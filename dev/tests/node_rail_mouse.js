const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({viewport:{width:1100,height:620},deviceScaleFactor:2}); const errs=[];
  p.on('pageerror', e => errs.push(String(e.stack||e).slice(0,300)));
  await p.goto('http://localhost:8765/'); await p.waitForTimeout(1200);
  const X = c => p.evaluate(c => __boc.X(c), c);
  await X(`newGame({civ:'english',map:'steppe',size:'m',rivals:1,diff:1,vmode:'conquest',res:'high',pop:200,startAge:6,nofog:1,seasons:0},false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay()`);
  await p.waitForTimeout(600);
  console.log(await X(`(()=>{let best=null,bs=-1;for(let y=10;y<H-22;y+=2)for(let x=10;x<W-26;x+=2){let n=0;for(let dy=0;dy<12;dy++)for(let dx=0;dx<18;dx++){const i=(y+dy)*W+x+dx;if(ter[i]===0&&!block[i]&&!occ[i])n++}if(n>bs){bs=n;best=[x,y]}}
   const [x0,y0]=best;window.__o=best;for(let i=0;i<16;i++)mkBld('rail',0,x0+1+i,y0+4,true);for(let i=1;i<6;i++)mkBld('rail',0,x0+8,y0+4+i,true);for(let i=0;i<16;i++)mkBld('road',0,x0+1+i,y0+7+(i>6&&i<10?3:0),true);
   roadSync();const a=mkUnit('infantry',0,x0+1.5,y0+4.5),c=mkUnit('infantry',0,x0+1.5,y0+2.5);a.task={k:'move',x:x0+16.5,y:y0+4.5};c.task={k:'move',x:x0+16.5,y:y0+2.5};window.__a=a;window.__c=c;
   for(let i=0;i<8;i++)mkUnit('infantry',0,x0+3+i%4,y0+9+(i>>2));
   cam.z=1.3;centerOn(x0+8,y0+6);document.getElementById('toasts').style.display='none';return 'ok '+best+' menu '+(P[0].techs.indexOf('railways'))})()`));
  await p.waitForTimeout(2500); await p.screenshot({path:'rail93a.png'});
  console.log('rail vs grass x', await X(`JSON.stringify([__a.x-__o[0],__c.x-__o[0]])`));
  // mouse: left drag selects, right drag pans
  const pos = await X(`(()=>{const [x0,y0]=__o;const a=PJ(x0+2,y0+8.5,0),b=PJ(x0+8,y0+11.5,0);const s=(q)=>[(q[0]-cam.x)*cam.z,(q[1]-cam.y)*cam.z];sel=[];return JSON.stringify([s(a),s(b),cam.x,cam.y])})()`);
  const [A,B,cx,cy]=JSON.parse(pos); const x1=Math.min(A[0],B[0])-60,x2=Math.max(A[0],B[0])+60,y1=Math.min(A[1],B[1])-40,y2=Math.max(A[1],B[1])+40;
  await p.mouse.move(x1,y1); await p.mouse.down(); await p.mouse.move((x1+x2)/2,(y1+y2)/2,{steps:5}); await p.mouse.move(x2,y2,{steps:5}); await p.screenshot({path:'rail93b.png'}); await p.mouse.up();
  console.log('selected', await X(`sel.length+' cam moved '+(cam.x!==${cx}||cam.y!==${cy})`));
  await p.mouse.move(500,300); await p.mouse.down({button:'right'}); await p.mouse.move(400,250,{steps:5}); await p.mouse.up({button:'right'});
  console.log('after right-drag', await X(`sel.length+' cam moved '+(cam.x!==${cx}||cam.y!==${cy})+' tasks '+units.filter(u=>sel.includes(u.id)&&u.task&&u.task.k==='move').length`));
  // build menu
  await X(`(()=>{const v=units.find(u=>u.o===0&&u.type==='villager');sel=[v.id];panelDirty=true})()`); await p.waitForTimeout(400);
  console.log('menu rail', await p.evaluate(()=>[...document.querySelectorAll('[data-a*="rail"]')].map(e=>e.dataset.a+':'+e.className).join(',')));
  console.log('errs',errs.length,errs.slice(0,3).join('|')); await b.close();
})();
