const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();const p = await b.newPage({viewport:{width:844,height:390},deviceScaleFactor:2});const errs=[];p.on('pageerror', e => errs.push(String(e.stack||e).slice(0,300)));await p.goto('http://localhost:8765/'); await p.waitForTimeout(1500);
  const X = c => p.evaluate(c => __boc.X(c), c);
  let r='';for(let tr=0;tr<10&&!/^ok/.test(r);tr++){await X(`newGame({civ:'english',map:'lakes',size:'s',rivals:1,allies:0,diff:0,peace:60,vmode:'conquest',res:'high',pop:200,seasons:0,nofog:1,startAge:2},false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay();paused=false`);
  r=await X(`(()=>{const tc=blds.find(b=>b.o===0&&b.type==='tc');
    // find a straight run across water along x: land, then 5..9 water tiles, then land
    let A=null;for(let rr=4;rr<70&&!A;rr++)for(let k=0;k<70&&!A;k++){const x=Math.round(tc.x+Math.cos(k)*rr),y=Math.round(tc.y+Math.sin(k)*rr);if(x<3||y<3||x>W-16||y>H-4)continue;if(ter[y*W+x]===1||ter[y*W+x]===4||block[y*W+x])continue;let n=0;while(n<12&&ter[y*W+x+1+n]===1)n++;if(n>=3&&n<=12&&ter[y*W+x+1+n]!==1&&landAt(x,y)===landAt(tc.x-1,tc.y))A={x,y,n}}
    if(!A)return 'norun';window._A=A;const s0=P[0].res.stone;placing={type:'wall',tx:A.x+A.n+1,ty:A.y,ax:A.x,ay:A.y};const v=units.filter(u=>u.o===0&&U[u.type].tag==='vil').slice(0,3);sel=v.map(u=>u.id);confirmPlace();const ws=blds.filter(b=>b.o===0&&b.type==='wall');
    cam.z=1.5;cam.x=PJ(A.x+A.n/2,A.y,0)[0]-VW/2/cam.z;cam.y=PJ(A.x+A.n/2,A.y,0)[1]-VH/2/cam.z;return 'ok run '+A.n+' walls placed '+ws.length+' inWater '+ws.filter(seaB).length+' stone spent '+(s0-P[0].res.stone)+' (wall cost '+B.wall.cost.stone+')'})()`)}
  console.log(r);
  for(let k=0;k<6;k++){await p.evaluate(()=>{for(let i=0;i<5;i++){__boc.X('paused=false');__boc.fast(100)}});console.log(await X(`'t'+Math.round(S.t)+' built '+blds.filter(b=>b.o===0&&b.type==='wall'&&b.built>=1).length+'/'+blds.filter(b=>b.o===0&&b.type==='wall').length`))}
  // swap middle three for a gate, built instantly; test ships
  console.log(await X(`(()=>{const A=window._A;blds.filter(b=>b.o===0&&b.type==='wall').forEach(b=>{b.built=1;b.hp=bMaxHp(b)});const gx=A.x+2,ok=canPlace('gate',gx,A.y,0,false);const s0=P[0].res.stone;placing={type:'gate',tx:gx,ty:A.y,ax:null,ay:null};confirmPlace();const g=blds.find(b=>b.o===0&&B[b.type].gate);if(!g)return 'nogate canPlace '+ok;g.built=1;g.hp=bMaxHp(g);
    // ships: mine north of the wall, enemy too; both ordered to a point south
    const wy=A.y,wx=A.x+3;let n=null,s=null;for(let d=1;d<8;d++){if(!n&&passXY(wx,wy-d,0,1))n={x:wx+.5,y:wy-d+.5};if(!s&&passXY(wx,wy+d,0,1))s={x:wx+.5,y:wy+d+.5}}if(!n||!s)return 'nowater n'+!!n+' s'+!!s;
    const a=mkUnit('galley',0,n.x,n.y),e=mkUnit('galley',1,n.x,n.y-0);a.task={k:'move',x:s.x,y:s.y};e.task={k:'move',x:s.x,y:s.y};window._a=a.id;window._e=e.id;window._s=s;return 'gate '+g.type+' cost '+(s0-P[0].res.stone)+' ships placed'})()`));
  await p.evaluate(()=>{for(let i=0;i<4;i++){__boc.X('paused=false');__boc.fast(100)}});await p.waitForTimeout(400);await p.screenshot({path:'/tmp/claude-0/sp/sea111.png'});
  console.log(await X(`(()=>{const a=ents.get(window._a),e=ents.get(window._e),s=window._s;return 'my ship dist to goal '+(a?Math.hypot(a.x-s.x,a.y-s.y).toFixed(1):'dead')+' enemy ship dist '+(e?Math.hypot(e.x-s.x,e.y-s.y).toFixed(1):'dead')})()`),'errs',errs.length,errs[0]||'');
  await b.close()})();
