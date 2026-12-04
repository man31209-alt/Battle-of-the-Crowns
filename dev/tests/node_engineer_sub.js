const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({viewport:{width:844,height:390}}); const errs=[];
  p.on('pageerror', e => errs.push(String(e.stack||e).slice(0,300)));
  await p.goto('http://localhost:8765/'); await p.waitForTimeout(1500);
  const X = c => p.evaluate(c => __boc.X(c), c);
  await X(`newGame({civ:'english',map:'coast',size:'s',rivals:1,diff:0,peace:0,vmode:'conquest',res:'high',pop:200,startAge:8,nofog:1,quick:1,seasons:0},false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay()`);
  // engineer and mines
  console.log(await X(`(()=>{const tc=blds.find(b=>b.o===0&&b.type==='tc');let s=null;for(let r=5;r<14&&!s;r++)for(let a=0;a<6.3&&!s;a+=.3){const x=Math.round(tc.x+Math.cos(a)*r),y=Math.round(tc.y+Math.sin(a)*r);let ok=true;for(let d=0;d<7;d++)if(!canPlace('minefield',x+d,y,1))ok=false;if(ok)s={x,y}}window._s=s;const m1=mkBld('minefield',1,s.x+4,s.y,true),m2=mkBld('minefield',1,s.x+6,s.y,true);const e=mkUnit('engineer',0,s.x+.5,s.y+.5);window._e=e.id;window._m=[m1.id,m2.id];return JSON.stringify({s,list:trainList(blds.find(b=>b.o===0&&b.type==='barracks')||{type:'barracks',o:0})})})()`));
  for(let k=0;k<8;k++){await p.evaluate(()=>{__boc.X('paused=false');__boc.fast(40)});
    console.log(k,await X(`(()=>{const e=ents.get(window._e);return JSON.stringify({e:e&&[+e.x.toFixed(1),+e.y.toFixed(1),e.hp|0,e.task&&e.task.k],m:window._m.map(i=>{const b=ents.get(i);return b?[b.rev&&b.rev[0]>S.t?1:0,b.dug||0]:'gone'})})})()`));}
  await p.screenshot({path:'eng99.png'});
  // a rifleman walks onto a mine: still goes off
  console.log(await X(`(()=>{const s=window._s;const m=mkBld('minefield',1,s.x+2,s.y,true);const u=mkUnit('rifleman',0,s.x+2.5,s.y+.5);window._r=u.id;window._m3=m.id;return 1})()`));
  await p.evaluate(()=>{__boc.X('paused=false');__boc.fast(60)});
  console.log('rifleman on mine', await X(`JSON.stringify({mine:!!ents.get(window._m3),r:ents.get(window._r)?ents.get(window._r).hp|0:'dead'})`));
  // submarines
  console.log(await X(`(()=>{let w=null;for(let i=0;i<W*H&&!w;i++){const x=i%W,y=(i/W)|0;if(x<8||y<8||x>W-9||y>H-9)continue;let ok=true;for(let dy=-7;dy<=7&&ok;dy++)for(let dx=-7;dx<=7;dx++)if(ter[(y+dy)*W+x+dx]!==1){ok=false;break}if(ok)w={x,y}}if(!w)return 'no water';window._w=w;const sub=mkUnit('submarine',1,w.x,w.y);sub.stance='hold';const mine=mkUnit('dreadnought',0,w.x+5,w.y);mine.stance='hold';window._sub=sub.id;window._dn=mine.id;return JSON.stringify(w)})()`));
  const st=async(l)=>console.log(l,await X(`(()=>{const s=ents.get(window._sub),d=ents.get(window._dn);return JSON.stringify({sub:s?{hp:s.hp|0,seen:s.seen,camo:camoOn(s),exp:s.exposed>S.t,task:s.task&&s.task.k}:'dead',dn:d?{hp:d.hp|0,task:d.task&&d.task.k}:'dead'})})()`));
  await p.evaluate(()=>{__boc.X('paused=false');__boc.fast(40)}); await st('5 apart');
  await p.evaluate(()=>{__boc.X('paused=false');__boc.fast(200)}); await st('after 10s');
  await X(`(()=>{const w=window._w;const d=mkUnit('destroyer',0,w.x-4,w.y+3);d.stance='hold';window._dd=d.id})()`);
  await p.evaluate(()=>{__boc.X('paused=false');__boc.fast(60)}); await st('destroyer near');
  await p.evaluate(()=>{__boc.X('paused=false');__boc.fast(300)}); await st('later');
  console.log('errs',errs.length,errs.slice(0,2).join('|')); await b.close();
})();
