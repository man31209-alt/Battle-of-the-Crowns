const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 844, height: 390 }, deviceScaleFactor: 2 }); await p.goto('http://localhost:8765/'); await p.waitForTimeout(1500);
  const X = c => p.evaluate(c => __boc.X(c), c);
  const look = (x, y, z) => X(`sel=[];panelDirty=true;const q=PJ(${x},${y},0);cam.z=${z};cam.x=q[0]-VW/2/cam.z;cam.y=q[1]-VH/2/cam.z;1`);
  const S = '/tmp/claude-0/sp/';
  // capture the flag
  await X("newGame({civ:'japanese',map:'highlands',size:'s',rivals:1,allies:0,diff:1,peace:0,vmode:'ctf',res:'high',pop:200,seasons:0,nofog:1,startAge:2},false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay();paused=false");
  await p.evaluate(() => __boc.fast(200));
  let r = await X("(()=>{const f=S.v121.flags.find(f=>f.o===0)||S.v121.flags[0];const s=spotsNear({x:f.x+2,y:f.y+1},6,0);['horsearcher','horsearcher','horsearcher','samurai','spear','spear'].forEach((t,k)=>{if(U[t]&&s[k]){const u=mkUnit(t,0,s[k].x,s[k].y);u.hp=uMaxHp(u)}});return JSON.stringify([f.x,f.y])})()");
  let [fx, fy] = JSON.parse(r); await look(fx, fy, 1.5); await p.waitForTimeout(600); await p.screenshot({ path: S + 'v121_ctf.png' });
  // pirates
  await X("newGame({civ:'byzantines',map:'islands',size:'s',rivals:1,allies:0,diff:1,peace:0,vmode:'conquest',res:'high',pop:200,seasons:0,nofog:1,startAge:3},false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay();paused=false");
  await p.evaluate(() => __boc.fast(100));
  r = await X("(()=>{const tc=blds.find(b=>b.o===0&&b.type==='tc');const w=openShore(tc.x+2,tc.y+2,36);const s=seaSpots(w,8);const a=mkAnimal('pirate',s[0].x,s[0].y),a2=mkAnimal('pirate',s[3].x,s[3].y);['fishboat','merchant','galley'].forEach((t,k)=>{if(U[t]&&s[k+4]){const u=mkUnit(t,0,s[k+4].x,s[k+4].y);u.hp=uMaxHp(u)}});return JSON.stringify([s[2].x,s[2].y])})()");
  [fx, fy] = JSON.parse(r); await p.evaluate(() => __boc.fast(20)); await look(fx, fy, 1.6); await p.waitForTimeout(600); await p.screenshot({ path: S + 'v121_pirates.png' });
  // stealth chapter
  await X(`MISS.find(m=>m.id==='q1').start()`); await p.waitForTimeout(300); await p.evaluate(() => { const g = document.querySelector('#storyGo'); g && g.onclick && g.onclick() }); await p.waitForTimeout(800);
  await X(`document.querySelectorAll('.screen').forEach(e=>e.hidden=true);if(typeof beginPlay==='function')beginPlay();paused=false`);
  r = await X("(()=>{const m=S.mission,a=ents.get(m.a),t=ents.get(m.t);const s=spotsNear({x:t.x+5,y:t.y+5},1,0)[0];a.x=s.x;a.y=s.y;a.task=null;a.path=null;for(let y=0;y<H;y++)for(let x=0;x<W;x++){explored[y*W+x]=1}return JSON.stringify([t.x+2,t.y+2])})()");
  [fx, fy] = JSON.parse(r); await p.evaluate(() => __boc.fast(40)); await X("sel=[S.mission.a];panelDirty=true;1"); const q = await X(`const q=PJ(${fx},${fy},0);cam.z=1.3;cam.x=q[0]-VW/2/cam.z;cam.y=q[1]-VH/2/cam.z;1`); await p.waitForTimeout(700); await p.screenshot({ path: S + 'v121_stealth.png' });
  await b.close();
})();
