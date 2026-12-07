
/* ---------- strategic resources: iron and horses ---------- */
// horse herds were removed from the maps (v76): cavalry always pays the gold equivalent (5 gold per horse)
const STRAT=['iron','oil'],STRATG={iron:4,horse:5,oil:5};
/* oil (Great War on): refineries pump it; engines are built with it and burn a little on the move. Without oil a
   vehicle costs gold instead (5 per barrel) and a dry army crawls at three-quarter speed. */
const NOMOTOR={mgun:1,howitzer:1,aagun:1,gatling:1,artillery:1,fieldgun:1};
function isMotor(key){const d=U[key];return !!d&&d.ph>=7&&!NOMOTOR[key]&&(!!d.air||d.tag==='sie'||key==='armcar'||(d.tag==='shp'&&key!=='fishboat'&&key!=='merchant'&&key!=='cog'))}
function oilCap(p){return 300+200*(p._refN||0)+400*(p._fdN||0)}
function oilTick(dt){for(const p of P){if(p.alive===false||p.phase<7)continue;if(p.res.oil==null)p.res.oil=0;let n=0,mv=0;for(const u of units)if(u.o===p.i&&isMotor(u.type)){n++;if(u.mv)mv++}
  p._fdN=blds.filter(b=>b.o===p.i&&b.type==='fueldepot'&&b.built>=1).length;p._refN=blds.filter(b=>b.o===p.i&&(b.type==='refinery'||b.type==='oilrig')&&b.built>=1).length;p.res.oil=Math.max(0,Math.min(Math.max(p.res.oil,oilCap(p)),p.res.oil+(p._refN*.9-mv*.05)*dt));
  const dry=p.res.oil<=0&&n>0;if(dry&&!p.dry&&p.i===0&&S.t>5)toast(p._refN?'Out of oil! Your vehicles are slowing down. Build more refineries.':'No oil! Build an Oil Refinery to fuel your vehicles.','bad');p.dry=dry}}

function stratReq(kind,key){if(kind==='u'){const d=U[key];if(!d||d.hero)return null;const o={};if(isMotor(key)){o.oil=d.air?40:d.tag==='shp'?60:30;return o}if(d.ph>=6)return null;if(d.tag==='cav')o.horse=(d.cost.gold||0)>=60?20:10;
  if((d.tag==='inf'||d.tag==='cav')&&d.arm&&d.arm[0]>=2)o.iron=d.tag==='cav'?10:15;if(key==='ram'||key==='treb')o.iron=20;return Object.keys(o).length?o:null}
 if(kind==='t'){const t=TECH[key];if(!t||t.up||t.upg)return null;if(t.ic==='shield')return {iron:(t.ph||1)*25};if(/barding|paladin|cavalier|lightcav/.test(key))return {horse:30};return null}return null}
function stratCost(p,o,kind,key){const req=stratReq(kind,key);if(!req)return o;for(const r in req){const n=req[r];if(r!=='horse'&&(p.res[r]||0)>=n)o[r]=n;else o.gold=(o.gold||0)+n*STRATG[r]}return o}
function stratInit(p){for(const r of STRAT)if(p.res[r]==null)p.res[r]=0}
/* AI: send a few villagers to iron and horses */
function stratAITick(){for(const p of P){stratInit(p);if(!p.ai||p.alive===false||p.phase<1)continue;const home=blds.find(b=>b.o===p.i&&b.type==='tc');if(!home)continue;
 for(const [r,rt,want] of [['iron',6,2]]){if(p.res[r]>150)continue;const on=units.filter(u=>u.o===p.i&&u.task&&u.task.k==='gather'&&u.task.rt===r).length;if(on>=want)continue;
  const v=units.find(u=>u.o===p.i&&ud(u).tag==='vil'&&u.task&&u.task.k==='gather'&&u.task.rt!=='iron'&&u.task.rt!=='horse');if(!v)continue;const i=nearestResFor(v,rt,28,home.x+2,home.y+2);if(i<0)continue;
  v.task={k:'gather',rt:r,tx:i%W,ty:(i/W)|0};v.path=null}}}
/* resource art */
function makeStratSprites(mk,rock){resV[6]=[];resV[7]=[];resV[8]=[];for(let v=0;v<3;v++){resV[8].push(mk(34,30,g=>{rock(g,'#4fa8ba','#d8fbff',4);g.fillStyle='#e8ffff';for(let k=0;k<5;k++){const x=9+((v*5+k*9)%16),y=9+((v*7+k*5)%12);g.fillRect(x,y,1.6,2.6)}},'#0e2c34'));resV[6].push(mk(34,30,g=>{rock(g,'#4d4a48','#9a9590',4);g.fillStyle='#b8552a';for(let k=0;k<6;k++){const x=8+((v*7+k*11)%18),y=10+((v*5+k*7)%12);g.fillRect(x,y,2.4,1.6)}},'#1a1614'));
 resV[7].push(mk(34,30,g=>{g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.ellipse(17,25,14,4.5,0,0,7);g.fill();g.fillStyle='#7aa04a';g.beginPath();g.ellipse(17,24,14,5,0,0,7);g.fill();
  const hs=[[10,20,v%2?'#6a4428':'#d8d0c0',1],[22,22,'#4a3020',-1],[17,16,v===2?'#9a6a3a':'#2a2220',1]];for(const [x,y,c,f] of hs){g.save();g.translate(x,y);g.scale(f*.55,.55);g.fillStyle=c;g.beginPath();g.ellipse(0,-8,7,3.6,0,0,7);g.fill();g.beginPath();g.moveTo(5,-10);g.lineTo(10,-16);g.lineTo(12,-14);g.lineTo(8,-8);g.fill();g.fillRect(-6,-6,1.6,7);g.fillRect(-3,-6,1.6,7);g.fillRect(3,-6,1.6,7);g.fillRect(5.4,-6,1.6,7);g.fillStyle='#1a1410';g.beginPath();g.moveTo(-7,-9);g.quadraticCurveTo(-11,-6,-9,-1);g.lineTo(-7.5,-7);g.fill();g.restore()}},'#1e2a10'))}}
function stratIcon(r){const c=document.createElement('canvas');c.width=c.height=48;const g=c.getContext('2d');g.scale(2,2);
 if(r==='oil'){g.fillStyle='#55606c';g.beginPath();g.moveTo(5,5);g.lineTo(19,5);g.lineTo(19,20);g.quadraticCurveTo(12,23,5,20);g.closePath();g.fill();g.fillStyle='#7d8a98';g.beginPath();g.ellipse(12,5,7,2.2,0,0,7);g.fill();g.fillStyle='#8f9cab';g.fillRect(5,9.4,14,1.5);g.fillRect(5,15.6,14,1.5);g.fillStyle='#1a1614';g.beginPath();g.ellipse(12,5,3,.9,0,0,7);g.fill();g.fillStyle='#f0c050';g.beginPath();g.moveTo(12,10.6);g.quadraticCurveTo(15.6,15,12,17);g.quadraticCurveTo(8.4,15,12,10.6);g.fill()}
 else if(r==='iron'){g.fillStyle='#5a5652';g.beginPath();g.moveTo(3,18);g.lineTo(6,8);g.lineTo(13,4);g.lineTo(20,9);g.lineTo(21,18);g.closePath();g.fill();g.fillStyle='#8a8580';g.beginPath();g.moveTo(6,8);g.lineTo(13,4);g.lineTo(14,11);g.lineTo(8,13);g.fill();g.fillStyle='#c0602a';g.fillRect(9,10,3,2);g.fillRect(15,13,3,2);g.fillRect(6,15,2,2)}
 else{g.fillStyle='#7a4a28';g.beginPath();g.ellipse(11,13,7,4,0,0,7);g.fill();g.beginPath();g.moveTo(16,11);g.lineTo(20,4);g.lineTo(22,6);g.lineTo(19,13);g.fill();g.fillRect(5,15,2,6);g.fillRect(8,15,2,6);g.fillRect(13,15,2,6);g.fillRect(16,15,2,6);g.fillStyle='#2a1a10';g.beginPath();g.moveTo(4,11);g.quadraticCurveTo(0,14,2,19);g.lineTo(5,13);g.fill()}
 return c.toDataURL()}
