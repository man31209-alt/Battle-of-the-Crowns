// checks for v129: helipad, landing in town, C-17, new carriers and support units, Land all / Scramble all, routes, groups, colours
const { chromium } = require('playwright');
(async () => {
  const part = process.argv[2] || 'all';
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); const errs = []; p.on('pageerror', e => errs.push(String(e.stack || e).slice(0, 300)));
  await p.goto('http://localhost:8765/'); await p.waitForTimeout(3500);
  const X = c => p.evaluate(c => __boc.X(c), c); const run = n => p.evaluate(n => { __boc.X('paused=false'); __boc.fast(n) }, n);
  let pass = 0, fail = 0; const ck = (n, ok, d) => { ok ? pass++ : fail++; console.log((ok ? 'PASS ' : 'FAIL ') + n + (ok ? '' : '  ' + JSON.stringify(d))) };
  const game = (o) => X(`newGame(Object.assign({civ:'english',map:'mainland',size:'m',rivals:1,allies:0,diff:1,peace:99,vmode:'conquest',res:'std',pop:200,seasons:0},${JSON.stringify(o || {})}),false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay();paused=false;for(const r in P[0].res)P[0].res[r]=99999;explored.fill(1);1`);
  // open ground near the player's town centre for a w x h building, at least `far` tiles away
  const SPOT = `window.spot=(w,h,far,o)=>{o=o||0;const tc=blds.find(b=>b.o===o&&b.type==='tc');let best=null,bd=1e9;for(let y=4;y<H-h-4;y++)for(let x=4;x<W-w-4;x++){let ok=true;for(let yy=y-1;yy<=y+h&&ok;yy++)for(let xx=x-1;xx<=x+w&&ok;xx++){const i=yy*W+xx;if(ter[i]||block[i]||occ[i]||resT[i]||(stripM&&stripM[i]))ok=false}if(!ok)continue;const d=Math.hypot(x-tc.x,y-tc.y);if(d<(far||6))continue;if(d<bd){bd=d;best={x,y}}}return best};1`;
  let r;
  if (part === 'all' || part === 'a') {
    // ---- A: helipad and helicopters ----
    await game({ startAge: 9 }); await X(SPOT); await run(20);
    r = await X(`(()=>{const af=blds.find(b=>b.o===0&&b.type==='airfield');return {af:!!af,airTrain:B.airfield.train.join(','),padTrain:B.helipad.train.join(','),tab:BUILD_TABS.mil.includes('helipad')&&BUILD_TABS.mil.includes('fstrip')}})()`);
    ck('helicopters are trained at the Helipad, not the Airfield', !/heli/.test(r.airTrain) && /heli/.test(r.padTrain) && /theli/.test(r.padTrain) && r.tab, r);
    r = await X(`(()=>{const s=spot(2,2,7);const b=mkBld('helipad',0,s.x,s.y,true);b.hp=B.helipad.hp;window.HP=b.id;return [trainList(b),canPlace('helipad',s.x+4,s.y,0,false)]})()`);
    ck('the Helipad offers attack, transport, medical and heavy-lift helicopters', ['heli', 'theli', 'mheli', 'hheli'].every(t => r[0].includes(t)), r);
    await X(`(()=>{const b=ents.get(HP);b.queue.push({u:'theli',p:0},{u:'heli',p:0});return 1})()`); await run(1700);
    r = await X(`(()=>{const b=ents.get(HP);const hs=units.filter(u=>u.o===0&&(u.type==='theli'||u.type==='heli'));return hs.map(u=>({t:u.type,gnd:u.gnd,st:u.fl&&u.fl.st,fb:u.fl&&u.fl.b===HP,d:Math.hypot(u.x-(b.x+1),u.y-(b.y+1))}))})()`);
    ck('helicopters come out of the Helipad parked on and beside it', r.length === 2 && r.every(h => h.gnd && h.st === 'park' && h.fb && h.d < 4), r);
    // transport helicopter: fly somewhere in town, it sets down there
    r = await X(`(()=>{const h=units.find(u=>u.o===0&&u.type==='theli');const tc=blds.find(b=>b.o===0&&b.type==='tc');const s=spot(1,1,5);window.TH=h.id;window.TS=s;h.task={k:'move',x:s.x+.5,y:s.y+.5};h.path=null;return [s,h.x,h.y]})()`);
    await run(700);
    r = await X(`(()=>{const h=ents.get(TH);return {gnd:h.gnd,fld:h.fl&&h.fl.fld,st:h.fl&&h.fl.st,d:Math.hypot(h.x-TS.x-.5,h.y-TS.y-.5),home:Math.hypot(h.x-ents.get(HP).x,h.y-ents.get(HP).y)}})()`);
    ck('a transport helicopter sets down where it was sent, not back at the pad', r.gnd && r.fld && r.st === 'park' && r.d < 3, r);
    // board on the spot, fly again, land again
    r = await X(`(()=>{const h=ents.get(TH);const ids=[];for(let i=0;i<4;i++){const u=mkUnit('marine',0,h.x+1.5+i*.3,h.y+1);u.hp=uMaxHp(u);ids.push(u.id)}sel=ids.slice();const mine=ids.map(i=>ents.get(i));v120Command(mine,{x:h.x,y:h.y},h,null,null,null);window.MR=ids;return ids.map(i=>ents.get(i).lift)})()`);
    await run(300);
    r = await X(`(()=>{const h=ents.get(TH);return [(h.cargo||[]).length,liftText(h)]})()`);
    ck('soldiers board a helicopter standing in the field', r[0] === 4 && /4\/6/.test(r[1]), r);
    await X(`(()=>{const h=ents.get(TH);const s=spot(1,1,16);window.TS=s;h.task={k:'move',x:s.x+.5,y:s.y+.5};h.path=null;return 1})()`); await run(900);
    r = await X(`(()=>{const h=ents.get(TH);const ok=cast120(h,'setdown');return {gnd:h.gnd,d:Math.hypot(h.x-TS.x-.5,h.y-TS.y-.5),ok,out:MR.filter(i=>!ents.get(i).gar).length}})()`);
    ck('it carries them across town, lands and lets them out', r.gnd && r.d < 3 && r.ok && r.out === 4, r);
    // attack helicopter: idle in the air patrols; low fuel -> helipad
    r = await X(`(()=>{const h=units.find(u=>u.o===0&&u.type==='heli');window.AH=h.id;const s=spot(1,1,14);h.task={k:'move',x:s.x+.5,y:s.y+.5};h.path=null;return 1})()`); await run(900);
    r = await X(`(()=>{const h=ents.get(AH);return {gnd:h.gnd,pl:!!h.pl,fl:!!h.fl}})()`);
    ck('an attack helicopter with nothing to do patrols the town', !r.gnd && r.pl, r);
    await X(`(()=>{const h=ents.get(AH);h.fuel=1;return 1})()`); await run(1500);
    r = await X(`(()=>{const h=ents.get(AH),b=ents.get(HP);const af=blds.find(q=>q.o===0&&q.type==='airfield');return {fuel:h.fuel,gnd:h.gnd,fb:h.fl&&h.fl.b,hp:HP,af:af&&af.id,d:Math.hypot(h.x-b.x-1,h.y-b.y-1)}})()`);
    ck('low on fuel it flies to the nearest pad or field and refuels', r.fuel > 3000 || r.gnd, r);
    // rooftop pad
    r = await X(`(()=>{const tc=blds.find(b=>b.o===0&&b.type==='tc');const h=mkUnit('theli',0,tc.x+8,tc.y+8);h.hp=uMaxHp(h);h.born=1;h.alt=1;const a=padB(tc),b=airSite(h,tc);P[0].phase=7;const c=padB(tc);P[0].phase=9;window.RH=h.id;h.task={k:'move',x:tc.x+tc.w/2,y:tc.y+tc.h/2};h.path=null;return [a,b,c]})()`);
    await run(600);
    { const g = await X(`(()=>{const h=ents.get(RH),tc=blds.find(b=>b.o===0&&b.type==='tc');return {gnd:h.gnd,b:h.fl&&h.fl.b===tc.id,d:Math.hypot(h.x-tc.x-tc.w/2,h.y-tc.y-tc.h/2)}})()`);
      ck('in the Modern age a helicopter can land on the town centre roof (not before)', r[0] && r[1] && !r[2] && g.gnd && g.b && g.d < 1, [r, g]) }
    await p.screenshot({ path: '/tmp/claude-0/sp/v129_pad.png' });
  }
  if (part === 'all' || part === 'b') {
    // ---- B: the C-17 ----
    await game({ startAge: 9 }); await X(SPOT); await run(20);
    r = await X(`(()=>{const s=spot(14,11,9);const af=mkBld('airfield',0,s.x+4,s.y,true);af.hp=B.airfield.hp;airfieldTick();window.AF=af.id;af.queue.push({u:'c17',p:0});return [trainList(af).includes('c17'),trainList(af).includes('tanker'),trainList(af).includes('glider')]})()`);
    ck('the airfield builds the C-17, the tanker and the glider', r[0] && r[1] && r[2], r);
    await run(1700);
    r = await X(`(()=>{const c=units.find(u=>u.o===0&&u.type==='c17');if(!c)return null;window.C17=c.id;return {gnd:c.gnd,st:c.fl&&c.fl.st}})()`);
    ck('a C-17 rolls out and parks at the airfield', r && r.gnd && r.st === 'park', r);
    // 55 soldiers and 12 vehicles try to board: 50 and 10 get on
    r = await X(`(()=>{const c=ents.get(C17);const ids=[];for(let i=0;i<55;i++){const u=mkUnit('marine',0,c.x+2+(i%8)*.4,c.y+2+((i/8)|0)*.4);u.hp=uMaxHp(u);ids.push(u.id)}for(let i=0;i<12;i++){const u=mkUnit(i%2?'mbt':'armcar',0,c.x-2-(i%4)*.6,c.y+2+((i/4)|0)*.6);u.hp=uMaxHp(u);ids.push(u.id)}const mine=ids.map(i=>ents.get(i));v120Command(mine,{x:c.x,y:c.y},c,null,null,null);window.LD=ids;return [mine.filter(u=>u.lift===c.id&&!isVeh(u)).length,mine.filter(u=>u.lift===c.id&&isVeh(u)).length]})()`);
    ck('only 50 soldiers and 10 vehicles are sent aboard', r[0] === 50 && r[1] === 10, r);
    await run(900);
    r = await X(`(()=>{const c=ents.get(C17);const L=liftLoad(c);return [L.s,L.v,liftText(c),(c.cargo||[]).length]})()`);
    ck('they board on the ground: 50 soldiers and 10 vehicles aboard', r[0] === 50 && r[1] === 10 && r[3] === 60, r);
    // cannot unload in the air; airdrop parachutes soldiers and two vehicles
    r = await X(`(()=>{const c=ents.get(C17);const s=spot(4,4,24);window.DZ=s;c.task={k:'move',x:s.x+2,y:s.y+2};c.path=null;return s})()`);
    await run(260);
    r = await X(`(()=>{const c=ents.get(C17);return {gnd:c.gnd,alt:c.alt,fl:c.fl&&c.fl.st}})()`);
    await run(700);
    r = await X(`(()=>{const c=ents.get(C17);const far=Math.hypot(c.x-DZ.x-2,c.y-DZ.y-2);const sd=cast120(c,'setdown');const n0=(c.cargo||[]).length;const ad=cast120(c,'airdrop');const left=(c.cargo||[]).map(i=>ents.get(i).type);const out=LD.map(i=>ents.get(i)).filter(u=>u&&!u.gar&&u.drop>S.t);return {gnd:c.gnd,far,sd,n0,ad,left:left.length,leftVeh:left.every(t=>t==='mbt'||t==='armcar'),outS:out.filter(u=>!isVehT(u)).length,outV:out.filter(u=>isVehT(u)).length,near:out.every(u=>Math.hypot(u.x-c.x,u.y-c.y)<7)}})()`);
    ck('in the air it cannot simply unload', !r.gnd && r.sd === false && r.n0 === 60, r);
    ck('Airdrop parachutes all 50 soldiers and two vehicles; eight vehicles stay aboard', r.ad && r.left === 8 && r.leftVeh && r.outS === 50 && r.outV === 2 && r.near, r);
    await p.screenshot({ path: '/tmp/claude-0/sp/v129_drop.png' });
    // forward airstrip: build one, the C-17 lands there and unloads the rest
    r = await X(`(()=>{const s=spot(2,2,30);let ok=null;for(let k=0;k<1;k++){const b=mkBld('fstrip',0,s.x,s.y,true);b.hp=B.fstrip.hp;window.FS=b.id}airfieldTick();const b=ents.get(FS);return {n:b._st&&b._st.n,ap:!!b._ap,site:airSite(ents.get(C17),b)}})()`);
    ck('a forward airstrip lays out one runway and counts as a landing place', r.n >= 4 && !r.ap && r.site, r);
    await X(`(()=>{const c=ents.get(C17),b=ents.get(FS);c.task={k:'move',x:b.x+1,y:b.y+1};c.path=null;return 1})()`); await run(1500);
    r = await X(`(()=>{const c=ents.get(C17);const g=c.gnd,fb=c.fl&&c.fl.b===FS;const ok=cast120(c,'setdown');return {g,fb,ok,left:(c.cargo||[]).length,fuel:c.fuel}})()`);
    ck('the C-17 lands at the forward airstrip and unloads the vehicles', r.g && r.fb && r.ok && r.left === 0, r);
    await p.screenshot({ path: '/tmp/claude-0/sp/v129_strip.png' });
    // tanker tops up a plane flying beside it
    r = await X(`(()=>{const c=ents.get(C17);const t=mkUnit('tanker',0,c.x+10,c.y+10);t.hp=uMaxHp(t);t.born=1;t.alt=1;const j=mkUnit('jet',0,c.x+11,c.y+10);j.hp=uMaxHp(j);j.born=1;j.alt=1;j.fuel=500;t.task={k:'move',x:t.x+20,y:t.y};j.task={k:'move',x:j.x+20,y:j.y};window.JT=j.id;return 1})()`); await run(60);
    r = await X(`ents.get(JT).fuel`); ck('an air tanker refuels aircraft flying near it', r > 3000, r);
  }
  if (part === 'all' || part === 'c') {
    // ---- C: the other new units ----
    await game({ startAge: 9, map: 'lakes' }); await X(SPOT); await run(20);
    r = await X(`(()=>{const P0=P[0];const out={};const has=(bt,ut)=>{const s=spot(B[bt].w,B[bt].h,6);const b=blds.find(q=>q.o===0&&q.type===bt)||mkBld(bt,0,s.x,s.y,true);return trainList(b).includes(ut)};out.apc=has('factory','apc');out.bal=has('workshop','balloon');const dk=blds.find(q=>q.o===0&&q.type==='dock');out.dock=dk?[trainList(dk).includes('hover'),trainList(dk).includes('minelayer')]:[B.dock.train.includes('hover'),B.dock.train.includes('minelayer')];return out})()`);
    ck('factory builds the APC, workshop the balloon, dock the hovercraft and minelayer', r.apc && r.bal && r.dock[0] && r.dock[1], r);
    // APC
    r = await X(`(()=>{const s=spot(3,3,8);const a=mkUnit('apc',0,s.x+1.5,s.y+1.5);a.hp=uMaxHp(a);const ids=[];for(let i=0;i<10;i++){const u=mkUnit('marine',0,s.x+.5+(i%3),s.y+3.5);u.hp=uMaxHp(u);ids.push(u.id)}const mine=ids.map(i=>ents.get(i));v120Command(mine,{x:a.x,y:a.y},a,null,null,null);window.AP=a.id;window.AM=ids;return mine.filter(u=>u.lift===a.id).length})()`);
    await run(300);
    { const g = await X(`(()=>{const a=ents.get(AP);return [(a.cargo||[]).length,abils120(a)]})()`); ck('eight soldiers board the APC (the other two stay)', r === 8 && g[0] === 8 && g[1].includes('setdown'), [r, g]) }
    r = await X(`(()=>{const a=ents.get(AP);const s=spot(2,2,20);window.AS=s;a.task={k:'move',x:s.x+.5,y:s.y+.5};a.path=null;return 1})()`); await run(700);
    r = await X(`(()=>{const a=ents.get(AP);const d=Math.hypot(a.x-AS.x-.5,a.y-AS.y-.5);const inside=AM.map(i=>ents.get(i)).filter(u=>u.gar===a.id).every(u=>Math.hypot(u.x-a.x,u.y-a.y)<.1);const ok=cast120(a,'setdown');return {d,inside,ok,out:AM.map(i=>ents.get(i)).filter(u=>!u.gar&&Math.hypot(u.x-a.x,u.y-a.y)<6).length}})()`);
    ck('the APC drives them across the map and sets them down', r.d < 3 && r.inside && r.ok && r.out === 8, r);
    // empty APC is a vehicle for the C-17 and the heavy-lift helicopter; a loaded one is not
    r = await X(`(()=>{const a=ents.get(AP);const h=mkUnit('hheli',0,a.x+2,a.y);h.hp=uMaxHp(h);h.born=1;h.alt=0;h.gnd=1;h.fl={st:'park',fld:1,px:h.x,py:h.y,v:1};window.HHL=h.id;const e=isVeh(a);const room=liftRoom(h,a);const m=ents.get(AM[0]);const rs=liftRoom(h,m);v120Command([a],{x:h.x,y:h.y},h,null,null,null);return [e,room,rs,a.lift===h.id]})()`);
    await run(200);
    { const g = await X(`(()=>{const h=ents.get(HHL),a=ents.get(AP),m=ents.get(AM[0]);return [(h.cargo||[]).length,a.gar===h.id,liftRoom(h,m),liftText(h)]})()`);
      ck('the heavy-lift helicopter takes one vehicle, and then no soldiers', r[0] && r[1] === 1 && r[2] === 10 && r[3] && g[0] === 1 && g[1] && g[2] < 0, [r, g]) }
    r = await X(`(()=>{const h=ents.get(HHL);const s=spot(2,2,14);window.HS=s;h.task={k:'move',x:s.x+.5,y:s.y+.5};h.path=null;return 1})()`); await run(700);
    r = await X(`(()=>{const h=ents.get(HHL),a=ents.get(AP);const g=h.gnd;const ok=cast120(h,'setdown');return {g,ok,out:!a.gar,d:Math.hypot(a.x-HS.x,a.y-HS.y)}})()`);
    ck('it flies the vehicle across and sets it down in the field', r.g && r.ok && r.out && r.d < 6, r);
    // medical helicopter heals when landed
    r = await X(`(()=>{const s=spot(3,3,10);const h=mkUnit('mheli',0,s.x+1.5,s.y+1.5);h.hp=uMaxHp(h);h.born=1;h.alt=1;const ids=[];for(let i=0;i<4;i++){const u=mkUnit('marine',0,s.x+.5+i*.6,s.y+3.2);u.hp=10;ids.push(u.id)}const t=mkUnit('mbt',0,s.x+3.5,s.y+1.5);t.hp=50;window.MH=h.id;window.MW=ids;window.MT=t.id;return 1})()`); await run(500);
    r = await X(`(()=>{const h=ents.get(MH);return {gnd:h.gnd,hp:MW.map(i=>Math.round(ents.get(i).hp)),mx:uMaxHp(ents.get(MW[0])),tank:ents.get(MT).hp}})()`);
    ck('a medical helicopter lands where it is and heals the soldiers round it (not vehicles)', r.gnd && r.hp.every(v => v > 60) && r.tank <= 60, r);
    // balloon: stays put, guns near it shoot farther
    r = await X(`(()=>{const s=spot(3,3,12);const bl=mkUnit('balloon',0,s.x+1.5,s.y+1.5);bl.hp=uMaxHp(bl);bl.born=1;bl.alt=1;const g=mkUnit('howitzer',0,s.x+2.5,s.y+2.5);const far=mkUnit('howitzer',0,s.x+20,s.y+2.5);window.BL=bl.id;window.BG=[g.id,far.id];window.BP=[bl.x,bl.y];return [uRng(g),uRng(far),ud(bl).los]})()`); await run(200);
    { const g = await X(`(()=>{const bl=ents.get(BL);return {moved:Math.hypot(bl.x-BP[0],bl.y-BP[1]),gnd:bl.gnd,fl:!!bl.fl,rng:BG.map(i=>uRng(ents.get(i)))}})()`);
      ck('the balloon stays where it is and artillery beside it out-ranges the rest', g.moved < .5 && !g.fl && g.rng[0] === g.rng[1] + 2 && r[0] === r[1] && r[2] >= 16, [r, g]) }
    // glider: load at the airfield, fly, land, unload, gone
    r = await X(`(()=>{const s=spot(14,11,9);const af=mkBld('airfield',0,s.x+4,s.y,true);af.hp=B.airfield.hp;airfieldTick();const q=freeAround(af);const g=mkUnit('glider',0,af.x+af.w/2,af.y+af.h+.5);g.hp=uMaxHp(g);window.GL=g.id;return 1})()`); await run(40);
    r = await X(`(()=>{const g=ents.get(GL);const ids=[];for(let i=0;i<8;i++){const u=mkUnit('marine',0,g.x+1+(i%4)*.4,g.y+1.2+((i/4)|0)*.4);u.hp=uMaxHp(u);ids.push(u.id)}v120Command(ids.map(i=>ents.get(i)),{x:g.x,y:g.y},g,null,null,null);window.GM=ids;return {gnd:g.gnd,st:g.fl&&g.fl.st}})()`);
    await run(400);
    { const g = await X(`(()=>{const g=ents.get(GL);const n=(g.cargo||[]).length;const s=spot(3,3,26);window.GS=s;g.task={k:'move',x:s.x+1.5,y:s.y+1.5};g.path=null;return n})()`); ck('eight soldiers board a glider parked at the airfield', r.gnd && g === 8, [r, g]) }
    await run(1300);
    r = await X(`(()=>{const g=ents.get(GL);const us=GM.map(i=>ents.get(i)).filter(Boolean);return {gone:!g||!!g.dead,alive:us.length,out:us.filter(u=>!u.gar).length,near:us.every(u=>Math.hypot(u.x-GS.x-1.5,u.y-GS.y-1.5)<8)}})()`);
    ck('the glider lands where it was sent, the men get out and the glider is used up', r.gone && r.alive === 8 && r.out === 8 && r.near, r);
    // hovercraft: crosses water with soldiers and a vehicle; minelayer lays a mine
    r = await X(`(()=>{let w=null;for(let y=8;y<H-8&&!w;y++)for(let x=8;x<W-8&&!w;x++){const i=y*W+x;if(ter[i]!==1)continue;let land=0,wat=0;for(let k=1;k<=3;k++){{const t=ter[i-k];if(t!==1&&t!==2&&t!==4&&!block[i-k]&&!occ[i-k]&&!resT[i-k])land++}if(ter[i+k]===1)wat++}if(land===3&&wat===3)w={x,y}}if(!w)return null;const h=mkUnit('hover',0,w.x-1.5,w.y+.5);h.hp=uMaxHp(h);const ids=[];for(let i=0;i<3;i++){const u=mkUnit('marine',0,w.x-2.5,w.y+.5);u.hp=uMaxHp(u);ids.push(u.id)}const t=mkUnit('armcar',0,w.x-2.5,w.y+.5);ids.push(t.id);v120Command(ids.map(i=>ents.get(i)),{x:h.x,y:h.y},h,null,null,null);window.HV=h.id;window.HVW=w;const ml=mkUnit('minelayer',0,w.x+2.5,w.y+.5);ml.hp=uMaxHp(ml);window.ML=ml.id;return [w,mvNav(h),uSpd(h)]})()`);
    if (r) {
      await run(200);
      r = await X(`(()=>{const h=ents.get(HV);const L=liftLoad(h);h.task={k:'move',x:HVW.x+2.5,y:HVW.y+.5};h.path=null;return [L.s,L.v]})()`); await run(160);
      { const g = await X(`(()=>{const h=ents.get(HV);return {wet:ter[(h.y|0)*W+(h.x|0)]===1,spd:uSpd(h),base:ud(h).spd,x:h.x,hw:HVW.x}})()`); ck('a hovercraft takes soldiers and a vehicle aboard and rides out over the water at full speed', r[0] === 3 && r[1] === 1 && g.wet && g.spd >= g.base * .85, [r, g]) }
      r = await X(`(()=>{const ml=ents.get(ML);const n0=blds.filter(b=>b.type==='seamine'&&b.o===0).length;const g0=P[0].res.gold;const ok=cast120(ml,'laymine');const again=cast120(ml,'laymine');const m=blds.filter(b=>b.type==='seamine'&&b.o===0);return {ok,again,n:m.length-n0,paid:g0-P[0].res.gold,built:m.length&&m[m.length-1].built,d:m.length?Math.hypot(m[m.length-1].x-ml.x,m[m.length-1].y-ml.y):9}})()`);
      ck('the minelayer drops a sea mine where it is, for the usual price, with a pause before the next', r.ok && !r.again && r.n === 1 && r.paid > 0 && r.built >= 1 && r.d < 2.5, r);
    } else console.log('SKIP hovercraft and minelayer (no straight shore)');
    await p.screenshot({ path: '/tmp/claude-0/sp/v129_units.png' });
  }
  if (part === 'all' || part === 'd') {
    // ---- D: controls ----
    await game({ startAge: 9 }); await X(SPOT); await run(20);
    r = await X(`(()=>{const s=spot(14,11,9);const af=mkBld('airfield',0,s.x+4,s.y,true);af.hp=B.airfield.hp;airfieldTick();window.AF=af.id;const ids=[];for(let i=0;i<3;i++){const j=mkUnit('jet',0,af.x+af.w/2,af.y+af.h+.5);j.hp=uMaxHp(j);ids.push(j.id)}const t=mkUnit('transport',0,af.x+af.w/2,af.y+af.h+.5);t.hp=uMaxHp(t);window.JS=ids;window.TP=t.id;return 1})()`); await run(60);
    r = await X(`(()=>{sel=[AF];panelDirty=true;lastSig='';return JS.map(i=>ents.get(i).gnd)})()`); await p.waitForTimeout(400);
    { const g = await p.evaluate(() => [...document.querySelectorAll('#acts [data-a]')].filter(b => /scramble|landall/.test(b.dataset.a)).map(b => [b.dataset.a, b.textContent, b.classList.contains('no')]));
      ck('the airfield panel has Scramble all and Land all', r.every(v => v) && g.length === 2 && /4 parked/.test(g[0][1]) && !g[0][2] && g[1][2], [r, g]) }
    await p.evaluate(() => document.querySelector('#acts [data-a="v120:scramble"]').click()); await run(700);
    r = await X(`({jets:JS.map(i=>{const u=ents.get(i);return [u.gnd?1:0,u.pl?1:0]}),tp:ents.get(TP).gnd})`);
    ck('Scramble all sends the parked aircraft up to patrol', r.jets.every(j => !j[0]) && r.jets.some(j => j[1]), r);
    await X(`sel=[AF];panelDirty=true;lastSig='';1`); await p.waitForTimeout(400);
    await p.evaluate(() => document.querySelector('#acts [data-a="v120:landall"]').click()); await run(1500);
    r = await X(`JS.map(i=>{const u=ents.get(i);return [u.gnd?1:0,u.fl&&u.fl.st,u.pl?1:0]})`);
    ck('Land all brings them back down and they stay parked', r.every(j => j[0] && j[1] === 'park'), r);
    await run(300); r = await X(`JS.map(i=>ents.get(i).gnd?1:0)`); ck('landed aircraft do not take off again by themselves', r.every(v => v), r);
    // helipad too
    r = await X(`(()=>{const s=spot(2,2,7);const b=mkBld('helipad',0,s.x,s.y,true);b.hp=B.helipad.hp;const [h]=v121Panel(b);return /scramble/.test(h)&&/landall/.test(h)})()`); ck('the Helipad has the same two buttons', r, r);
    // looping route
    r = await X(`(()=>{const tc=blds.find(b=>b.o===0&&b.type==='tc');const s=spot(8,8,10);const u=mkUnit('marine',0,s.x+.5,s.y+.5);u.hp=uMaxHp(u);window.RU=u.id;window.RS=s;u.task={k:'move',x:s.x+6.5,y:s.y+.5};u.oq=[{x:s.x+6.5,y:s.y+6.5,hu:0,hb:0},{x:s.x+.5,y:s.y+6.5,hu:0,hb:0}];const [h0]=v120UnitBtns([u]);routeLoop([u]);const [h1]=v120UnitBtns([u]);return {btn:/Loop route/.test(h0),stop:/Stop route/.test(h1),n:u.rt9&&u.rt9.p.length}})()`);
    ck('with orders queued a Loop route button appears and sets the route', r.btn && r.stop && r.n === 4, r);
    { const seen = new Set(); for (let k = 0; k < 14; k++) { await run(120); const q = await X(`(()=>{const u=ents.get(RU);return [Math.round(u.x-RS.x),Math.round(u.y-RS.y),u.rt9?1:0]})()`); seen.add((q[0] > 3 ? 'E' : 'W') + (q[1] > 3 ? 'S' : 'N')) }
      r = await X(`(()=>{const u=ents.get(RU);return [u.rt9?u.rt9.i:-1,!!u.task]})()`); ck('the unit goes round and round its route', seen.size === 4 && r[0] >= 0, [[...seen], r]) }
    r = await X(`(()=>{const u=ents.get(RU);u.task={k:'move',x:u.x+3,y:u.y};u.path=null;return 1})()`); await run(40); r = await X(`!!ents.get(RU).rt9`); ck('a new order ends the route', r === false, r);
    // nine groups
    r = await X(`(()=>{const u=ents.get(RU);sel=[u.id];saveGroup(7);sel=[];tapGroup(7);const a=sel.slice();sel=[];return [a.length,S.groups.length,a[0]===u.id]})()`);
    ck('group 8 can be saved and recalled', r[0] === 1 && r[1] >= 8 && r[2], r);
    await X(`sel=[RU];1`); await p.keyboard.press('Shift+Digit5'); await X(`sel=[];1`); await p.keyboard.press('Digit5'); r = await X(`[sel.length,sel[0]===RU]`); ck('Shift+5 saves a group and 5 selects it', r[0] === 1 && r[1], r);
    r = await p.evaluate(() => { const pg = document.querySelector('#grpPg'); pg.click(); const t = [...document.querySelectorAll('#groups [data-g]')].map(b => b.firstChild.nodeValue + ':' + b.querySelector('.badge').textContent); return [t, pg.textContent] });
    ck('the page button shows groups 4 to 6 on the three buttons', r[0][0].startsWith('4') && r[0][1] === '5:1' && r[1] === '7-9', r);
    await p.evaluate(() => { document.querySelector('#grpPg').click(); document.querySelector('#grpPg').click() });
    // save and load keep groups, route, cargo
    r = await X(`(()=>{const u=ents.get(RU);u.rt9={p:[{x:u.x,y:u.y},{x:u.x+3,y:u.y}],i:0};const ok0=save('boc-t129');const ok=load('boc-t129');const v=ents.get(RU);return [ok,S.groups.length,!!(v&&v.rt9),units.filter(q=>q.type==='jet').length]})()`);
    ck('groups and routes survive save and load', r[0] && r[1] >= 8 && r[2] && r[3] === 3, r);
    // colour-blind colours
    r = await X(`(()=>{const a=PCOL.slice();SETS.cb=1;applyColors(colLast);const b=PCOL.slice();SETS.cb=0;applyColors(colLast);const c=PCOL.slice();applySets();return [a,b,c]})()`);
    ck('colour-blind colours swap the team colours and swap back', r[1][0] === '#0072b2' && r[1][1] === '#e69f00' && r[0].join() === r[2].join() && r[0].join() !== r[1].join(), r);
    await X(`paused=true;showSets();1`); r = await p.evaluate(() => { const b = document.querySelector('[data-cb="1"]'); if (!b) return null; b.click(); return [document.querySelector('[data-cb="1"]').classList.contains('on')] });
    { const g = await X(`[SETS.cb,PCOL[0]]`); ck('the option is in Settings and works', r && r[0] && g[0] === 1 && g[1] === '#0072b2', [r, g]) }
    await X(`document.querySelector('#setScr').hidden=true;paused=false;1`); await run(10); await p.screenshot({ path: '/tmp/claude-0/sp/v129_cb.png' });
    await X(`SETS.cb=0;applySets();applyColors(colLast);1`);
  }
  if (part === 'all' || part === 'e') {
    // ---- E: computer players ----
    await game({ startAge: 9, diff: 2, peace: 0, rivals: 2 }); await run(20);
    const seen = {}; let lifts = 0, pads = 0, strips = 0, mines = 0, drops = 0;
    for (let k = 0; k < 30; k++) {
      await X(`for(const p of P)if(p.ai){for(const r in p.res)p.res[r]=Math.max(p.res[r],9000);p.popCap=Math.max(p.popCap,160)}for(const u of units)if(u.o===0&&u.hp<uMaxHp(u))u.hp=uMaxHp(u);for(const b of blds)if(b.o===0)b.hp=B[b.type].hp;1`);
      await run(800);
      const q = await X(`(()=>{const t={};for(const u of units)if(P[u.o].ai&&['c17','mheli','hheli','tanker','glider','balloon','apc','hover','minelayer','theli','heli'].includes(u.type))t[u.type]=(t[u.type]||0)+1;let lifts=0;for(const p of P)if(p.ai)lifts+=p.ai.lifts||0;return {t,lifts,pads:blds.filter(b=>P[b.o].ai&&b.type==='helipad').length,strips:blds.filter(b=>P[b.o].ai&&b.type==='fstrip').length,nan:units.filter(u=>!(u.x===u.x)||!(u.hp===u.hp)).length,ph:P.filter(p=>p.ai).map(p=>p.phase),carg:units.filter(u=>P[u.o].ai&&(u.cargo||[]).length).map(u=>u.type+':'+u.cargo.length)}})()`);
      for (const t in q.t) seen[t] = Math.max(seen[t] || 0, q.t[t]); lifts = Math.max(lifts, q.lifts); pads = Math.max(pads, q.pads); strips = Math.max(strips, q.strips);
      if (q.nan) { ck('no broken units', false, q); break }
      if (k % 6 === 5) console.log('  ..', JSON.stringify(q));
    }
    ck('the computer builds a Helipad and trains helicopters there', pads >= 1 && (seen.theli || seen.heli || seen.mheli), [pads, seen]);
    ck('the computer builds personnel carriers', seen.apc >= 1, seen);
    ck('the computer builds a medical helicopter or other new aircraft', (seen.mheli || 0) + (seen.hheli || 0) + (seen.c17 || 0) + (seen.tanker || 0) >= 1, seen);
    ck('the computer carries soldiers into battle', lifts >= 1, lifts);
    console.log('  seen', JSON.stringify(seen), 'lifts', lifts, 'pads', pads, 'strips', strips);
  }
  if (part === 'all' || part === 'f') {
    // ---- F: review fixes ----
    await game({ startAge: 9, map: 'islands' }); await X(SPOT); await run(20);
    r = await X(`(()=>{const o={};const d=blds.find(b=>b.o===0&&b.type==='dock')||mkBld('dock',0,6,6,true);const p0=P[0].phase;for(const ph of [6,7,9,10]){P[0].phase=ph;o[ph]=trainList(d).filter(t=>t==='hover'||t==='minelayer').join(',')}P[0].phase=p0;return o})()`);
    ck('the dock offers the minelayer from the Great War and the hovercraft from Modern', r[6] === '' && r[7] === 'minelayer' && r[9] === 'minelayer,hover' && r[10] === 'minelayer,hover', r);
    r = await X(`(()=>{const tc=blds.find(b=>b.o===0&&b.type==='tc');const a=mkUnit('apc',0,tc.x-4,tc.y+5);a.task={k:'move',x:a.x+3,y:a.y};a.oq=[{x:a.x+3,y:a.y+3},{x:a.x,y:a.y+3}];routeLoop([a]);window.RA9=a.id;const on=!!a.rt9;sel=[a.id];panelDirty=true;return on})()`);
    await run(40); const hadRoute = r;
    r = await X(`(()=>{const a=ents.get(RA9);const b=[...document.querySelectorAll('#acts button')].find(q=>/^Stop$/.test(q.textContent.trim()));if(b)b.click();return [!!b,!!a.rt9,!!a.task]})()`);
    await run(60); const r2 = await X(`(()=>{const a=ents.get(RA9);return [!!a.rt9,!!a.task]})()`);
    ck('Stop ends a looping route', hadRoute && r[0] && !r[1] && !r2[0] && !r2[1], [hadRoute, r, r2]);
    // glider on a one-tile rock: passengers must not be lost with the glider
    r = await X(`(()=>{let p=null;for(let y=6;y<H-6&&!p;y++)for(let x=6;x<W-6&&!p;x++){let w=true;for(let dy=-5;dy<=5&&w;dy++)for(let dx=-5;dx<=5&&w;dx++)if(ter[(y+dy)*W+x+dx]!==1)w=false;if(w)p={x,y}}if(!p)return null;const i=p.y*W+p.x;ter[i]=0;block[i]=0;const g=mkUnit('glider',0,p.x+.5,p.y+.5);g.cargo=[];for(let k=0;k<3;k++){const u=mkUnit('apc',0,g.x,g.y);u.gar=g.id;g.cargo.push(u.id)}window.GC9=g.cargo.slice();g.gnd=1;g.alt=0;g.fl={st:'park',fld:1,px:g.x,py:g.y};window.GL9=g.id;return p})()`);
    await run(60);
    const r3 = await X(`(()=>({gone:!ents.get(GL9),out:GC9.map(id=>{const u=ents.get(id);return u?[u.gar||0,Math.round(u.x),Math.round(u.y)]:null})}))()`);
    ck('a glider with no room round it still lets its passengers out', r && r3.gone && r3.out.every(o => o && o[0] === 0), [r, r3]);
    r = await X(`(()=>{const tc=blds.find(b=>b.o===0&&b.type==='tc');const a=mkUnit('apc',0,tc.x-6,tc.y+7),c=mkUnit('apc',0,tc.x-6,tc.y+9),m=mkUnit('marine',0,tc.x-5,tc.y+7);a.gar=c.id;(c.cargo=c.cargo||[]).push(a.id);m.lift=a.id;m.task={k:'move',x:a.x,y:a.y,lift:a.id};window.MB9=m.id;window.AB9=a.id;return 1})()`);
    await run(60); r = await X(`(()=>{const m=ents.get(MB9),a=ents.get(AB9);return [m.gar||0,m.lift||0,(a.cargo||[]).length]})()`);
    ck('nobody boards a carrier that has itself gone aboard something', r[0] === 0 && r[1] === 0 && r[2] === 0, r);
  }
  console.log('RESULT pass ' + pass + ' fail ' + fail + (errs.length ? ' ERRS ' + JSON.stringify(errs.slice(0, 4)) : '')); await b.close();
})();
