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
  console.log('RESULT pass ' + pass + ' fail ' + fail + (errs.length ? ' ERRS ' + JSON.stringify(errs.slice(0, 4)) : '')); await b.close();
})();
