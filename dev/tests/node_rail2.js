const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({viewport:{width:844,height:390},deviceScaleFactor:2}); const errs=[];
  p.on('pageerror', e => errs.push(String(e.stack||e).slice(0,300)));
  await p.goto('http://localhost:8765/'); await p.waitForTimeout(1500);
  const X = c => p.evaluate(c => __boc.X(c), c);
  await X(`newGame({civ:'english',map:'mainland',size:'s',rivals:1,diff:0,peace:0,vmode:'conquest',res:'high',pop:200,startAge:7,nofog:1,quick:1,seasons:0},false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay()`);
  console.log(await X(`(()=>{const p=P[0];p.techs.push('railways');for(const r of R4)p.res[r]=9000;P[1].ai=null;const tc=blds.find(b=>b.o===0&&b.type==='tc');
   let s=null;const okRun=(x0,y)=>{for(let k=0;k<18;k++)if(!canPlace('rail',x0+k,y,0,0)||ter[y*W+x0+k]===1)return false;return canPlace('station',x0-2,y-2,0,0)&&canPlace('barracks',x0+8,y+12,0,0)};
   for(let r=8;r<40&&!s;r++)for(let dy=-r;dy<=r&&!s;dy++)for(let dx=-r;dx<=r&&!s;dx++){if(Math.max(Math.abs(dx),Math.abs(dy))!==r)continue;const x0=tc.x+dx,y=tc.y+dy;if(x0<4||y<8||x0>W-24||y>H-18)continue;if(okRun(x0,y))s={x:x0,y}}
   if(!s)return 'no run';window._s=s;for(let k=0;k<18;k++)mkBld('rail',0,s.x+k,s.y,true);roadDirty=true;const a=mkBld('station',0,s.x-2,s.y-2,true);a.hp=bMaxHp(a);window._a=a.id;calcPop(p);
   const at=mkUnit('atrain',0,s.x+.5,s.y+.5),rg=mkUnit('railgun',0,s.x+3.5,s.y+.5);at.hp=uMaxHp(at);rg.hp=uMaxHp(rg);return JSON.stringify({s,peace:peace()})})()`));
  await p.evaluate(()=>{__boc.X('paused=false');__boc.fast(60)});
  console.log(await X(`(()=>{const s=window._s;const at=units.find(u=>u.type==='atrain'),rg=units.find(u=>u.type==='railgun');at.task={k:'move',x:s.x+17,y:s.y};rg.task={k:'move',x:s.x+6,y:s.y};
    for(let k=0;k<6;k++){const e=mkUnit('rifleman',1,s.x+15+k*.5,s.y+4);e.hp=uMaxHp(e);e.stance='hold'}
    const eb=mkBld('barracks',1,s.x+8,s.y+12,true);eb.hp=bMaxHp(eb);window._eb=eb.id;return 'ok'})()`));
  for(let k=0;k<6;k++){await p.evaluate(()=>{__boc.X('paused=false');__boc.fast(100)});
    console.log(k,await X(`(()=>{const eb=ents.get(window._eb);return JSON.stringify({u:units.filter(u=>U[u.type].rfree).map(u=>[u.type,+u.x.toFixed(1),+u.y.toFixed(1),Math.round(u.hp),+(u.cd||0).toFixed(1)]),foes:units.filter(u=>u.o===1&&u.type==='rifleman').map(u=>Math.round(u.hp)),eb:eb?Math.round(eb.hp):'dead'})})()`));
    if(k===0){await X(`(()=>{const t=units.find(u=>u.type==='atrain');cam.z=1.5;centerOn(t.x-1,t.y+1);paused=true})()`);await p.waitForTimeout(400);await p.screenshot({path:'at100_a.png'});
      await X(`(()=>{const t=units.find(u=>u.type==='railgun');cam.z=1.5;centerOn(t.x,t.y);sel=[t.id];panelDirty=true})()`);await p.waitForTimeout(400);await p.screenshot({path:'at100_b.png'});await X('sel=[]')}}
  console.log('errs',errs.length,errs.slice(0,3).join('|')); await b.close();
})();
