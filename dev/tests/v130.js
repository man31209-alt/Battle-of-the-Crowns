// checks for v130. part a: formations
const { chromium } = require('playwright');
(async () => {
  const part = process.argv[2] || 'all';
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); const errs = []; p.on('pageerror', e => errs.push(String(e.stack || e).slice(0, 300)));
  await p.goto('http://localhost:8765/'); await p.waitForTimeout(3500);
  const X = c => p.evaluate(c => __boc.X(c), c); const run = n => p.evaluate(n => { __boc.X('paused=false'); __boc.fast(n) }, n);
  let pass = 0, fail = 0; const ck = (n, ok, d) => { ok ? pass++ : fail++; console.log((ok ? 'PASS ' : 'FAIL ') + n + (ok ? '' : '  ' + JSON.stringify(d))) };
  const game = (o) => X(`newGame(Object.assign({civ:'english',map:'mainland',size:'m',rivals:1,allies:0,diff:1,peace:99,vmode:'conquest',res:'std',pop:200,seasons:0},${JSON.stringify(o || {})}),false);document.querySelectorAll('.screen').forEach(s=>s.hidden=true);if(!running)beginPlay();paused=false;1`);
  // helpers inside the game: an open patch near the town, spawn a block of units, wipe test units
  const H0 = `window.T9={ids:[],open(){const tc=blds.find(b=>b.o===0&&b.type==='tc');let best=null,bd=1e9;for(let y=14;y<H-14;y+=2)for(let x=14;x<W-14;x+=2){let ok=true;for(let yy=y-9;yy<=y+9&&ok;yy++)for(let xx=x-9;xx<=x+9&&ok;xx++){const i=yy*W+xx;if(ter[i]!==0||block[i]||occ[i])ok=false}if(!ok)continue;const d=Math.hypot(x-tc.x,y-tc.y);if(d>14&&d<bd){bd=d;best={x,y}}}return best},
   mk(t,n,o,x,y){const out=[];for(let i=0;i<n;i++){const u=mkUnit(t,o,x+(i%5)*.9,y+Math.floor(i/5)*.9);u.hp=uMaxHp(u);out.push(u);this.ids.push(u.id)}return out},
   wipe(){for(const id of this.ids){const u=ents.get(id);if(u)kill(u,null,true)}this.ids=[];S.v130.bnd=[];S.v130.rings=[]},
   rows(us,f){const fx=f[0],fy=f[1];const v=us.map(u=>u.x*fx+u.y*fy).sort((a,b)=>a-b);const out=[];let last=-1e9,g=0;for(const x of v){if(x-last>.45)g++;last=x;out.push(g)}return out}};1`;
  let r;
  if (part === 'all' || part === 'a') {
    await game({ startAge: 2, peace: 0 }); await X(H0); await run(20); await X(`P[1].ai=null;for(const u of units.slice())if(u.o===1&&isMil(u))kill(u,null,true);window.O9=T9.open();1`);
    r = await X(`(()=>{const o={};for(const ph of [2,5,7,9]){P[0].phase=ph;o[ph]=FORM_LAND.filter(k=>formOk(k,ph)).join(',')}P[0].phase=2;return o})()`);
    ck('formations on offer change with the age', /shield/.test(r[2]) && /square/.test(r[2]) && !/spread|spear|bound|volley/.test(r[2]) && /volley/.test(r[5]) && !/shield/.test(r[5]) && /spread/.test(r[7]) && /spear/.test(r[7]) && /bound/.test(r[9]) && !/square|shield|volley/.test(r[9]), r);
    // picker
    r = await X(`(()=>{const us=T9.mk('spear',8,0,O9.x-2,O9.y+4);sel=us.map(u=>u.id);panelDirty=true;window.A9=us.map(u=>u.id);return 1})()`); await run(4);
    r = await X(`(()=>{const b=[...document.querySelectorAll('#acts button')].find(q=>/^Form:/.test(q.textContent.trim()));if(b)b.click();return !!b})()`); await run(4);
    r = await X(`(()=>{const bs=[...document.querySelectorAll('#acts button')].map(q=>q.textContent.trim());const b=[...document.querySelectorAll('#acts button')].find(q=>/Shield wall/.test(q.textContent));if(b)b.click();return [bs.join('|'),S.form]})()`);
    ck('the Form button opens a picker and choosing sets the formation', /Shield wall/.test(r[0]) && /Pike square/.test(r[0]) && /Face/.test(r[0]) && /Hold shape/.test(r[0]) && r[1] === 'shield', r);
    await X(`formOpen=false;1`);
    // shield wall: two tight rows, slower, arrows from the front hurt less
    r = await X(`(()=>{const us=A9.map(id=>ents.get(id));const s0=uSpd(us[0]);S.form='shield';groupTask(us,{x:O9.x,y:O9.y-3},'move');return [s0,uSpd(us[0]),us.every(u=>u.fm&&u.fm.k==='shield')]})()`);
    ck('a shield wall marches slower', r[2] && r[1] < r[0] * .8, r);
    await run(500);
    r = await X(`(()=>{const us=A9.map(id=>ents.get(id));const f=[us[0].fm.fx,us[0].fm.fy];const rows=[...new Set(T9.rows(us,f))].length;const ok=us.every(u=>u.fm&&u.fm.ok);const t=us[0];
      const front={k:'u',type:'archer',o:1,x:t.x+f[0]*5,y:t.y+f[1]*5,fm:null},back={k:'u',type:'archer',o:1,x:t.x-f[0]*5,y:t.y-f[1]*5,fm:null},sw={k:'u',type:'longsword',o:1,x:t.x+f[0],y:t.y+f[1],fm:null};
      return {rows,ok,front:fmHit(t,100,front),back:fmHit(t,100,back),melee:fmHit(t,100,sw)}})()`);
    ck('it stands in two rows and arrows from the front do much less, from behind the same', r.rows === 2 && r.ok && Math.abs(r.front - 55) < .01 && r.back === 100 && r.melee === 100, r);
    // real fight: archers shooting a shield wall from the front versus the same men loose
    r = await X(`(()=>{const us=A9.map(id=>ents.get(id));const f=[us[0].fm.fx,us[0].fm.fy];let cx=0,cy=0;for(const u of us){cx+=u.x;cy+=u.y;u.stance='hold'}cx/=8;cy/=8;const ar=T9.mk('elitearcher',8,1,cx+f[0]*5-2,cy+f[1]*5);for(const a of ar)a.stance='hold';window.H0=us.reduce((s,u)=>s+u.hp,0);return 1})()`);
    await run(300); const lossWall = await X(`H0-A9.reduce((s,id)=>s+(ents.get(id)?ents.get(id).hp:0),0)`);
    await X(`(()=>{for(const id of A9){const u=ents.get(id);if(u){u.hp=uMaxHp(u);u.fm=null}}window.H0=A9.reduce((s,id)=>s+(ents.get(id)?ents.get(id).hp:0),0);return 1})()`);
    await run(300); const lossLoose = await X(`H0-A9.reduce((s,id)=>s+(ents.get(id)?ents.get(id).hp:0),0)`);
    ck('in a real fight the wall loses clearly less to archers than the same men out of formation', lossWall > 0 && lossWall < lossLoose * .85, [lossWall, lossLoose]);
    await X(`T9.wipe()`);
    // pike square against cavalry
    r = await X(`(()=>{const us=T9.mk('pikeman',8,0,O9.x-2,O9.y+3).concat(T9.mk('archer',3,0,O9.x,O9.y+5));S.form='square';groupTask(us,{x:O9.x,y:O9.y},'move');window.A9=us.map(u=>u.id);return us.every(u=>u.fm&&u.fm.k==='square')})()`);
    await run(500);
    r = await X(`(()=>{const us=A9.map(id=>ents.get(id));let cx=0,cy=0;for(const u of us){cx+=u.x;cy+=u.y}cx/=us.length;cy/=us.length;const ar=us.filter(u=>u.type==='archer'),pk=us.filter(u=>u.type==='pikeman');const dA=Math.max(...ar.map(u=>Math.hypot(u.x-cx,u.y-cy))),dP=Math.min(...pk.map(u=>Math.hypot(u.x-cx,u.y-cy)));
      const kn=T9.mk('knight',1,1,cx+8,cy)[0];const h0=kn.hp;const d=fmHit(pk[0],100,kn);const d2=fmHit(pk[0],100,{k:'u',type:'longsword',o:1,x:0,y:0});return {dA,dP,ok:us.every(u=>u.fm.ok),d,d2,refl:h0-kn.hp}})()`);
    ck('a pike square puts the archers inside, blunts cavalry and hurts them back', r.dA < r.dP && r.ok && r.d === 60 && r.d2 === 100 && r.refl > 0, r);
    await X(`T9.wipe()`);
    // column
    r = await X(`(()=>{const us=T9.mk('longsword',8,0,O9.x-2,O9.y+4);const s0=uSpd(us[0]);S.form='column';groupTask(us,{x:O9.x,y:O9.y-4},'move');window.A9=us.map(u=>u.id);return [s0,uSpd(us[0])]})()`);
    await run(500);
    const col = await X(`(()=>{const us=A9.map(id=>ents.get(id));const f=[us[0].fm.fx,us[0].fm.fy];return {rows:[...new Set(T9.rows(us,f))].length,hit:fmHit(us[0],100,null)}})()`);
    ck('a column is two wide, faster, and takes more damage', r[1] > r[0] * 1.1 && col.rows === 4 && col.hit === 120, [r, col]);
    await X(`T9.wipe()`);
    // skirmish screen
    r = await X(`(()=>{const us=T9.mk('longsword',6,0,O9.x-2,O9.y+4).concat(T9.mk('archer',5,0,O9.x-2,O9.y+6));S.form='skirm';groupTask(us,{x:O9.x,y:O9.y},'move');window.A9=us.map(u=>u.id);return 1})()`);
    await run(500);
    r = await X(`(()=>{const us=A9.map(id=>ents.get(id));const f=[us[0].fm.fx,us[0].fm.fy];const pr=u=>u.x*f[0]+u.y*f[1];const ar=us.filter(u=>u.type==='archer'),sw=us.filter(u=>u.type==='longsword');const before=Math.min(...ar.map(pr))-Math.max(...sw.map(pr));
      const a0=ar[0];const en=T9.mk('longsword',1,1,a0.x+f[0]*2,a0.y+f[1]*2)[0];en.stance='pas';window.EN9=en.id;return before})()`);
    await run(160);
    const sk = await X(`(()=>{const us=A9.map(id=>ents.get(id)).filter(Boolean);const f=[us[0].fm.fx,us[0].fm.fy];const pr=u=>u.x*f[0]+u.y*f[1];const ar=us.filter(u=>u.type==='archer'),sw=us.filter(u=>u.type==='longsword');return {back:ar.filter(u=>u.fm&&u.fm.back).length,behind:Math.max(...ar.filter(u=>u.fm&&u.fm.back).map(pr))<Math.max(...sw.map(pr))+.5}})()`);
    ck('skirmishers stand out in front, and fall back behind the line when the enemy closes', r > 1.5 && sk.back >= 1 && sk.behind, [r, sk]);
    await X(`T9.wipe()`);
    // crescent, volley, line, wedge, box bonuses
    r = await X(`(()=>{const mk=(k,t,n)=>{const us=T9.mk(t,n,0,O9.x-2,O9.y+3);S.form=k;groupTask(us,{x:O9.x,y:O9.y},'move');return us.map(u=>u.id)};window.G9={cr:mk('crescent','longsword',7)};return 1})()`); await run(400);
    const cr = await X(`(()=>{const us=G9.cr.map(id=>ents.get(id));const f=[us[0].fm.fx,us[0].fm.fy];const pr=u=>u.x*f[0]+u.y*f[1],lat=u=>u.x*-f[1]+u.y*f[0];const s=us.slice().sort((a,b)=>lat(a)-lat(b));const tgt={k:'u',type:'longsword',o:1,x:0,y:0,hp:100};return {wings:pr(s[0])>pr(s[3])+.8&&pr(s[6])>pr(s[3])+.8,d:fmHit(tgt,100,us[0])}})()`);
    ck('a crescent has its wings forward and its melee hit harder', cr.wings && Math.abs(cr.d - 110) < .01, cr);
    await X(`T9.wipe();P[0].phase=5;1`);
    r = await X(`(()=>{const us=T9.mk('musketeer',9,0,O9.x-2,O9.y+3);S.form='volley';groupTask(us,{x:O9.x,y:O9.y},'move');window.A9=us.map(u=>u.id);return 1})()`); await run(400);
    r = await X(`(()=>{const us=A9.map(id=>ents.get(id)).filter(Boolean);const f=[us[0].fm.fx,us[0].fm.fy];return {n:us.length,t:us[0].type,rows:[...new Set(T9.rows(us,f))].length,d:fmHit({k:'u',type:'longsword',o:1,x:0,y:0},100,us[0])}})()`);
    ck('volley ranks stand three deep and shoot harder', r.rows === 3 && Math.abs(r.d - 115) < .01, r);
    await X(`T9.wipe();P[0].phase=2;1`);
    // circle guard follows its charge
    r = await X(`(()=>{const k=T9.mk('monk',1,0,O9.x,O9.y+4)[0];const us=T9.mk('longsword',8,0,O9.x-2,O9.y+5);S.form='circle';groupTask(us.concat([k]),{x:O9.x,y:O9.y},'move');window.A9=us.map(u=>u.id);window.K9=k.id;return S.v130.rings.length})()`);
    await run(500);
    const c1 = await X(`(()=>{const k=ents.get(K9);const us=A9.map(id=>ents.get(id));const ds=us.map(u=>Math.hypot(u.x-k.x,u.y-k.y));return {min:Math.min(...ds),max:Math.max(...ds),core:!!(k.fm&&k.fm.core),hit:fmHit(k,100,null),ok:k.fm&&k.fm.ok}})()`);
    await X(`(()=>{const k=ents.get(K9);k.task={k:'move',x:O9.x+6,y:O9.y-5,fm:1};k.path=null;return 1})()`); await run(700);
    const c2 = await X(`(()=>{const k=ents.get(K9);const us=A9.map(id=>ents.get(id));const ds=us.map(u=>Math.hypot(u.x-k.x,u.y-k.y));return {kd:Math.hypot(k.x-O9.x-6,k.y-O9.y+5),min:Math.min(...ds),max:Math.max(...ds)}})()`);
    ck('circle guard rings its charge, shields it, and goes where it goes', r === 1 && c1.core && c1.min > .8 && c1.max < 3.6 && c1.hit === 85 && c2.kd < 1.5 && c2.max < 4.2, [r, c1, c2]);
    // guard a chosen unit
    await X(`T9.wipe()`);
    r = await X(`(()=>{const w=T9.mk('wagon',1,0,O9.x+3,O9.y+3)[0]||null;const us=T9.mk('longsword',6,0,O9.x-3,O9.y+4);return w?[ringGuard(us,w),S.v130.rings.length,us.every(u=>u.fm&&u.fm.k==='circle')]:null})()`);
    ck('soldiers can be told to guard any one unit', r && r[0] && r[1] === 1 && r[2], r);
    await X(`T9.wipe()`);
    // face
    r = await X(`(()=>{const us=T9.mk('longsword',8,0,O9.x-2,O9.y+3);S.form='line';groupTask(us,{x:O9.x,y:O9.y},'move');window.A9=us.map(u=>u.id);return 1})()`); await run(400);
    r = await X(`(()=>{const us=A9.map(id=>ents.get(id));const f0=[us[0].fm.fx,us[0].fm.fy];let cx=0,cy=0;for(const u of us){cx+=u.x;cy+=u.y}cx/=8;cy/=8;faceGroup(us,{x:cx+9,y:cy});return [f0,[us[0].fm.fx,us[0].fm.fy]]})()`); await run(300);
    const fc = await X(`(()=>{const us=A9.map(id=>ents.get(id));const xs=us.map(u=>Math.round(u.x*2)/2);return [...new Set(xs)].length})()`);
    ck('Face turns the formation where it stands', Math.abs(r[1][0] - 1) < .01 && Math.abs(r[1][1]) < .01 && fc <= 4, [r, fc]);
    // hold shape
    r = await X(`(()=>{const us=A9.map(id=>ents.get(id));S.v130.hold=1;const u=us[0];u.stance='agg';const en=T9.mk('longsword',1,1,u.x+4,u.y)[0];en.stance='pas';en.hp=9999;window.EN9=en.id;u.task={k:'atk',id:en.id,auto:1};u.path=null;window.U9=u.id;return [u.home.x,u.home.y]})()`);
    await run(260);
    const hd = await X(`(()=>{const u=ents.get(U9);return Math.hypot(u.x-u.home.x,u.y-u.home.y)})()`);
    await X(`(()=>{S.v130.hold=0;const u=ents.get(U9);u.task={k:'atk',id:EN9,auto:1};u.path=null;return 1})()`); await run(200);
    const hd2 = await X(`(()=>{const u=ents.get(U9),e=ents.get(EN9);return Math.hypot(u.x-e.x,u.y-e.y)})()`);
    ck('with Hold shape on a soldier comes back to his place; with it off he chases', hd < 3 && hd2 < 2, [hd, hd2]);
    await X(`T9.wipe();S.v130.hold=0;1`);
    // groups remember their formation
    r = await X(`(()=>{const us=T9.mk('longsword',5,0,O9.x-2,O9.y+3);sel=us.map(u=>u.id);S.form='crescent';saveGroup(4);S.form='loose';sel=[];tapGroup(4);return [S.form,sel.length]})()`);
    ck('a control group remembers its formation', r[0] === 'crescent' && r[1] === 5, r);
    // save and load keep the formation
    r = await X(`(()=>{const us=sel.map(id=>ents.get(id));groupTask(us,{x:O9.x,y:O9.y},'move');const k0=us[0].fm.k;const ok=save('boc-t130');const ld=load('boc-t130');localStorage.removeItem('boc-t130');const u=ents.get(us[0].id);return [k0,ok,ld!==false,u&&u.fm&&u.fm.k]})()`);
    ck('formations survive saving and loading', r[0] === 'crescent' && r[1] && r[2] && r[3] === 'crescent', r);
  }
  console.log('RESULT pass ' + pass + ' fail ' + fail + (errs.length ? ' ERRS ' + JSON.stringify(errs.slice(0, 4)) : '')); await b.close();
})();
