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
  const H0 = `window.T9={ids:[],open(R,dm){R=R||9;dm=dm||14;for(let d=dm;d>=6;d-=8)for(let r=R;r>=3;r--){const q=this.open1(r,d);if(q)return q}return null},open1(R,dm){const tc=blds.find(b=>b.o===0&&b.type==='tc');let best=null,bd=1e9;for(let y=14;y<H-14;y+=2)for(let x=14;x<W-14;x+=2){let ok=true;for(let yy=y-R;yy<=y+R&&ok;yy++)for(let xx=x-R;xx<=x+R&&ok;xx++){const i=yy*W+xx;if(ter[i]!==0||block[i]||occ[i])ok=false}if(!ok)continue;const d=Math.hypot(x-tc.x,y-tc.y);if(d>dm&&d<bd){bd=d;best={x,y}}}return best},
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
    // real fight: archers shooting the wall from the front; count what their arrows would have done and what they did
    r = await X(`(()=>{const us=A9.map(id=>ents.get(id));const f=[us[0].fm.fx,us[0].fm.fy];let cx=0,cy=0;for(const u of us){cx+=u.x;cy+=u.y;u.stance='hold'}cx/=8;cy/=8;const ar=T9.mk('elitearcher',8,1,cx+f[0]*5-2,cy+f[1]*5);for(const a of ar)a.stance='hold';
      window.RAW9=0;window.GOT9=0;window.FH9=fmHit;fmHit=function(t,d,a){const g=FH9(t,d,a);if(t.o===0&&t.type==='spear'&&a&&a.type==='elitearcher'){RAW9+=d;GOT9+=g}return g};return 1})()`);
    await run(240); r = await X(`(()=>{fmHit=FH9;return [Math.round(RAW9),Math.round(GOT9)]})()`);
    ck('in a real fight arrows from the front do 45% less to the wall', r[0] > 40 && Math.abs(r[1] / r[0] - .55) < .03, r);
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
  if (part === 'all' || part === 'b') {
    await game({ startAge: 9, peace: 0 }); await X(H0); await run(20); await X(`P[1].ai=null;for(const u of units.slice())if(u.o===1&&isMil(u))kill(u,null,true);window.O9=T9.open();1`);
    // spread out
    r = await X(`(()=>{const us=T9.mk('marine',9,0,O9.x-2,O9.y+3);S.form='spread';groupTask(us,{x:O9.x,y:O9.y},'move');window.A9=us.map(u=>u.id);return us[0].type})()`); await run(500);
    r = await X(`(()=>{const us=A9.map(id=>ents.get(id));let mn=99;for(const a of us)for(const b of us)if(a!==b)mn=Math.min(mn,Math.hypot(a.x-b.x,a.y-b.y));const art={k:'u',type:'howitzer',o:1,x:0,y:0},inf={k:'u',type:'marine',o:1,x:0,y:0};return {mn,ok:us.every(u=>u.fm&&u.fm.ok),shell:fmHit(us[0],100,art),bullet:fmHit(us[0],100,inf),bomb:fmHit(us[0],100,null)}})()`);
    ck('Spread out leaves wide gaps and shells and bombs do less', r.mn > 1.7 && r.ok && r.shell === 70 && r.bullet === 100 && r.bomb === 70, r);
    await X(`T9.wipe()`);
    // armoured spearhead
    r = await X(`(()=>{const us=T9.mk('mbt',4,0,O9.x-3,O9.y+5).concat(T9.mk('marine',5,0,O9.x-2,O9.y+3),T9.mk('apc',1,0,O9.x+2,O9.y+5),T9.mk('rocket',2,0,O9.x+3,O9.y+3));S.form='spear';groupTask(us,{x:O9.x,y:O9.y-2},'move');window.A9=us.map(u=>u.id);return us.map(u=>u.type).join(',')})()`); await run(600);
    r = await X(`(()=>{const us=A9.map(id=>ents.get(id));const f=[us[0].fm.fx,us[0].fm.fy];const pr=u=>u.x*f[0]+u.y*f[1];const by=t=>us.filter(u=>u.type===t).map(pr);const tk=us.filter(fmVeh),ar=us.filter(u=>u.type==='rocket'),inf=us.filter(u=>!fmVeh(u)&&u.type!=='rocket');
      return {tk:tk.length,front:Math.min(...tk.map(pr))>Math.max(...inf.map(pr))-.3,last:Math.max(...ar.map(pr))<Math.min(...inf.map(pr))+.3,lead:Math.max(...tk.map(pr))-Math.min(...tk.map(pr))>1,d:fmHit(tk[0],100,null)}})()`);
    ck('the spearhead puts tanks in a wedge in front, infantry and carriers behind, guns last', r.tk === 4 && r.front && r.last && r.lead && r.d === 90, r);
    await X(`T9.wipe()`);
    // bounding advance
    r = await X(`(()=>{const us=T9.mk('marine',8,0,O9.x-2,O9.y+6);S.form='bound';groupTask(us,{x:O9.x,y:O9.y-6},'move');window.A9=us.map(u=>u.id);return [S.v130.bnd.length,us.filter(u=>u.fm.cover).length,us.filter(u=>u.task&&u.task.k==='move').length]})()`);
    ck('a bounding advance starts with half moving and half covering', r[0] === 1 && r[1] === 4 && r[2] === 4, r);
    let swaps = 0, lastCov = ''; for (let i = 0; i < 40; i++) { await run(40); const c = await X(`A9.map(id=>{const u=ents.get(id);return u&&u.fm&&u.fm.cover?1:0}).join('')`); if (c !== lastCov) { swaps++; lastCov = c } if (!(await X(`S.v130.bnd.length`))) break }
    r = await X(`(()=>{const us=A9.map(id=>ents.get(id));const cov=us.find(u=>u.fm);cov.fm.cover=1;const d=fmHit({k:'u',type:'marine',o:1,x:0,y:0},100,cov);cov.fm.cover=0;return {left:S.v130.bnd.length,far:Math.max(...us.map(u=>Math.hypot(u.x-u.fm.tx,u.y-u.fm.ty))),d}})()`);
    ck('the halves take turns and everyone arrives; the covering half shoots harder', swaps >= 3 && r.left === 0 && r.far < 1.6 && Math.abs(r.d - 115) < .01, [swaps, r]);
    await X(`T9.wipe()`);
    // fleets
    await game({ startAge: 9, peace: 0, map: 'islands' }); await X(H0); await run(20); await X(`P[1].ai=null;for(const u of units.slice())if(u.o===1&&isMil(u))kill(u,null,true);1`);
    r = await X(`(()=>{let p=null;for(let y=12;y<H-12&&!p;y+=2)for(let x=12;x<W-12&&!p;x+=2){let w=true;for(let dy=-9;dy<=9&&w;dy++)for(let dx=-9;dx<=9&&w;dx++)if(ter[(y+dy)*W+x+dx]!==1)w=false;if(w)p={x,y}}window.W9=p;if(!p)return null;const us=T9.mk('destroyer',5,0,p.x-2,p.y+5);S.formN='fline';groupTask(us,{x:p.x,y:p.y-4},'move');window.A9=us.map(u=>u.id);return us.every(u=>u.fm&&u.fm.k==='fline')})()`);
    await run(700);
    const fl = await X(`(()=>{const us=A9.map(id=>ents.get(id));const f=[us[0].fm.fx,us[0].fm.fy];const lat=us.map(u=>u.x*-f[1]+u.y*f[0]),pr=us.map(u=>u.x*f[0]+u.y*f[1]);return {w:Math.max(...lat)-Math.min(...lat),l:Math.max(...pr)-Math.min(...pr),ok:us.every(u=>u.fm.ok),d:fmHit({k:'u',type:'destroyer',o:1,x:0,y:0},100,us[0])}})()`);
    ck('line of battle: warships in line ahead, hitting harder', r && fl.w < 1.6 && fl.l > 6 && fl.ok && Math.abs(fl.d - 110) < .01, [r, fl]);
    await X(`T9.wipe()`);
    r = await X(`(()=>{const p=W9;const us=T9.mk('carrier',1,0,p.x,p.y+5).concat(T9.mk('torpboat',5,0,p.x-2,p.y+7));S.formN='screen';groupTask(us,{x:p.x,y:p.y-3},'move');window.A9=us.map(u=>u.id);return us.map(u=>u.fm&&(u.fm.core?'core':u.fm.k)).join(',')})()`);
    await run(700);
    const sc = await X(`(()=>{const us=A9.map(id=>ents.get(id));const c=us[0];const ds=us.slice(1).map(u=>Math.hypot(u.x-c.x,u.y-c.y));return {min:Math.min(...ds),max:Math.max(...ds),d:fmHit(c,100,null)}})()`);
    ck('escort screen: small ships ring the carrier, which takes less', /^core,screen/.test(r) && sc.min > 2 && sc.max < 6.5 && sc.d === 85, [r, sc]);
    await X(`T9.wipe();S.formN='loose';1`);
    // flying V
    r = await X(`(()=>{const tc=blds.find(b=>b.o===0&&b.type==='tc');const us=[];for(const t of ['jet','jet','jet','jet','bomber','bomber']){const u=mkUnit(t,0,tc.x+us.length,tc.y-8);u.gnd=0;u.fl=null;u.alt=1;u.born=1;us.push(u);T9.ids.push(u.id)}S.formA='vee';groupTask(us,{x:tc.x+14,y:tc.y-20},'move');window.A9=us.map(u=>u.id);return us.map(u=>u.fm?u.fm.k:'-').join(',')})()`);
    await run(60);
    const ve = await X(`(()=>{const us=A9.map(id=>ents.get(id));const f=[us[0].fm.fx,us[0].fm.fy];const lat=u=>Math.abs((u.task?u.task.x:u.x)*-f[1]+(u.task?u.task.y:u.y)*f[0]);const js=us.filter(u=>u.type!=='bomber'),bs=us.filter(u=>u.type==='bomber');const c=js.reduce((s,u)=>s+(u.task?u.task.x:u.x)*-f[1]+(u.task?u.task.y:u.y)*f[0],0)/js.length;const off=u=>Math.abs((u.task?u.task.x:u.x)*-f[1]+(u.task?u.task.y:u.y)*f[0]-c);return {jw:Math.max(...js.map(off)),bw:Math.max(...bs.map(off)),d:(()=>{us[0].fm.ok=1;return fmHit({k:'u',type:'jet',o:1,x:0,y:0,air:1},100,us[0])})()}})()`);
    ck('aircraft fly a V with the bombers inside, and fight aircraft better', /^vee,vee,vee,vee,vee,vee$/.test(r) && ve.jw > 1.4 && ve.bw < .8 && Math.abs(ve.d - 110) < .01, [r, ve]);
    await X(`T9.wipe();S.formA='loose';1`);
  }
  if (part === 'all' || part === 'c') {
    // the computer uses formations
    const seen = {}; let fleet = 0, air = 0;
    for (const age of [2, 5, 9]) {
      await game({ startAge: age, peace: 0, diff: 2, rivals: 2, map: age === 9 ? 'islands' : 'mainland' }); await run(40);
      for (let i = 0; i < 16; i++) { await run(900); r = await X(`(()=>{const o={};let ok=0,fl=0,ar=0;for(const u of units){if(u.o>0&&u.fm&&u.fm.ai){if(u.nav&&!u.air)fl++;else if(u.air)ar++;else{o[u.fm.k]=(o[u.fm.k]||0)+1;if(u.fm.ok)ok++}}}return {o,ok,fl,ar,t:Math.round(S.t),forms:P.filter(p=>p.ai).map(p=>p.ai.form||'')}})()`); for (const k in r.o) seen[age + ':' + k] = (seen[age + ':' + k] || 0) + r.o[k]; fleet += r.fl; air += r.ar; if (Object.keys(r.o).length && i > 5) break }
    }
    console.log('  seen', JSON.stringify(seen), 'fleet', fleet, 'air', air);
    const ks = Object.keys(seen);
    ck('computer attack waves march in a formation fitting their age', ks.some(k => /^2:/.test(k)) && ks.some(k => /^5:/.test(k)) && ks.some(k => /^9:/.test(k)) && !ks.some(k => /^9:(shield|square|volley)/.test(k)) && !ks.some(k => /^2:(spread|spear|volley)/.test(k)), seen);
    r = await X(`(()=>{let p=null;for(let y=12;y<H-12&&!p;y+=2)for(let x=12;x<W-12&&!p;x+=2){let w=true;for(let dy=-4;dy<=4&&w;dy++)for(let dx=-4;dx<=4&&w;dx++)if(ter[(y+dy)*W+x+dx]!==1)w=false;if(w)p={x,y}}const o=P.find(q=>q.ai).i;const sh=[],ar=[];for(let i=0;i<3;i++){sh.push(mkUnit('destroyer',o,p.x+i*2-2,p.y));const j=mkUnit('jet',o,p.x+i,p.y+3);j.gnd=0;j.fl=null;j.alt=1;j.born=1;ar.push(j)}aiFormTick();return [sh.map(u=>u.fm&&u.fm.k).join(','),ar.map(u=>u.fm&&u.fm.k).join(',')]})()`);
    ck('computer fleets keep a line and its aircraft a V', r[0] === 'fline,fline,fline' && r[1] === 'vee,vee,vee', r);
  }
  console.log('RESULT pass ' + pass + ' fail ' + fail + (errs.length ? ' ERRS ' + JSON.stringify(errs.slice(0, 4)) : '')); await b.close();
})();
