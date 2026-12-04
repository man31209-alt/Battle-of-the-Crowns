const { chromium } = require('playwright');
(async () => {
  const AGE=+process.argv[2]||6, OUT=process.argv[3]||'train99';
  const b = await chromium.launch(); const p = await b.newPage({viewport:{width:844,height:390},deviceScaleFactor:2}); const errs=[];
  p.on('pageerror', e => errs.push(String(e.stack||e).slice(0,300)));
  await p.goto('http://localhost:8765/'); await p.waitForTimeout(1500);
  const X = c => p.evaluate(c => __boc.X(c), c);
  await X(`newGame({civ:'english',map:'mainland',size:'s',rivals:1,diff:0,peace:600,vmode:'conquest',res:'high',pop:200,startAge:${AGE},nofog:1,quick:1,seasons:0},false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay()`);
  console.log(await X(`(()=>{const p=P[0];p.techs.push('railways');for(const r of R4)p.res[r]=5000;const tc=blds.find(b=>b.o===0&&b.type==='tc');
   // find a straight free run of 16 tiles
   let s=null;const okRun=(x0,y)=>{for(let k=0;k<16;k++)if(!canPlace('rail',x0+k,y,0,0))return false;for(let k=1;k<=5;k++)if(!canPlace('rail',x0+15,y-k,0,0))return false;return canPlace('station',x0-2,y-2,0,0)&&canPlace('station',x0+16,y-6,0,0)};
   for(let r=3;r<34&&!s;r++)for(let dy=-r;dy<=r&&!s;dy++)for(let dx=-r;dx<=r&&!s;dx++){if(Math.max(Math.abs(dx),Math.abs(dy))!==r)continue;const x0=tc.x+dx,y=tc.y+dy;if(x0<4||y<8||x0>W-22||y>H-4)continue;if(okRun(x0,y))s={x:x0,y}}
   if(!s)return 'no run';window._s=s;for(let k=0;k<16;k++)mkBld('rail',0,s.x+k,s.y,true);/* a bend */for(let k=1;k<=5;k++)mkBld('rail',0,s.x+15,s.y-k>=0?s.y-k:0,true);roadDirty=true;
   const a=mkBld('station',0,s.x-2,s.y-2,true),c=mkBld('station',0,s.x+16,s.y-6,true);a.hp=bMaxHp(a);c.hp=bMaxHp(c);window._a=a.id;window._c=c.id;calcPop(p);
   return JSON.stringify({s,links:railLinks(a).map(l=>[l.b.id,l.len]),ok:unitOk(p,'train',a),list:trainList(a),gold:p.res.gold})})()`));
  await X(`(()=>{const a=ents.get(window._a);a.queue.push({u:'train',p:0});sel=[a.id];panelDirty=true;centerOn(window._s.x+7,window._s.y-2);cam.z=1.6})()`).catch(e=>console.log('ERR',e.message.slice(0,200)));
  for(let k=0;k<6;k++){await p.evaluate(()=>{__boc.X('paused=false');__boc.fast(200)});
    console.log(k,await X(`(()=>{const t=units.filter(u=>u.o===0&&u.type==='train');return JSON.stringify({gold:Math.round(P[0].res.gold),t:t.map(u=>[+u.x.toFixed(1),+u.y.toFixed(1),u.rt&&u.rt.route?u.rt.dir+'@'+u.rt.s.toFixed(1)+'/'+u.rt.route.length+(u.rt.wait>0?'w':''):'noroute'])})})()`));
    if(k===1){await X(`(()=>{const t=units.find(u=>u.type==='train');if(t){centerOn(t.x,t.y)}paused=true})()`);await p.waitForTimeout(400);await p.screenshot({path:OUT+'_a.png'});}
  }
  // troops
  console.log(await X(`(()=>{const a=ents.get(window._a);for(let k=0;k<6;k++){const u=mkUnit('rifleman',0,a.x-1.5,a.y+k*.4);u.task={k:'gar',id:a.id}}return 1})()`));
  await p.evaluate(()=>{__boc.X('paused=false');__boc.fast(120)});
  console.log('in station',await X(`ents.get(window._a).gar.length`));
  await X(`(()=>{const a=ents.get(window._a);sel=[a.id];panelDirty=true;lastSig='';paused=true;centerOn(a.x,a.y)})()`);await p.waitForTimeout(500);await p.screenshot({path:OUT+'_panel.png'});
  console.log('buttons',await p.evaluate(()=>[...document.querySelectorAll('[data-a^="rsend"],[data-a^="train:"]')].map(e=>e.dataset.a+':'+e.className+':'+e.textContent.trim().slice(0,30))));
  await p.evaluate(()=>{const e=document.querySelector('[data-a^="rsend"]');if(e)e.click()});
  for(let k=0;k<5;k++){await p.evaluate(()=>{__boc.X('paused=false');__boc.fast(50)});
    console.log('troop',k,await X(`(()=>{const t=units.filter(u=>u.type==='train');const c=ents.get(window._c);return JSON.stringify({trains:t.map(u=>[+u.x.toFixed(1),+u.y.toFixed(1),u.rt&&u.rt.troop?'T'+(u.cargo||[]).length:'G']),rifles:units.filter(u=>u.type==='rifleman'&&u.o===0).map(u=>u.gar?'in':Math.round(Math.hypot(u.x-c.x,u.y-c.y)))})})()`));
    if(k===0){await X(`(()=>{const t=units.find(u=>u.type==='train'&&u.rt&&u.rt.troop);if(t)centerOn(t.x,t.y);paused=true})()`);await p.waitForTimeout(300);await p.screenshot({path:OUT+'_troop.png'});}}
  // cut the line: goods train should wait, not crash
  console.log(await X(`(()=>{const s=window._s;const r=blds.find(b=>b.type==='rail'&&b.x===s.x+8&&b.y===s.y);kill(r,null,true);roadDirty=true;return 'cut'})()`));
  for(let k=0;k<3;k++){await p.evaluate(()=>{__boc.X('paused=false');__boc.fast(200)});console.log('cut',k,await X(`JSON.stringify(units.filter(u=>u.type==='train').map(u=>[+u.x.toFixed(1),+u.y.toFixed(1),u.rt&&u.rt.route?'r':'idle']))`));}
  // save / load round trip
  console.log('save',await X(`(()=>{try{const s=JSON.stringify(typeof snapshot==='function'?snapshot():0);return s.length}catch(e){return 'ERR '+e.message}})()`));
  console.log('errs',errs.length,errs.slice(0,3).join('|')); await b.close();
})();
