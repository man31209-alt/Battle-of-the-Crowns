
/* ---------- morale: routs and rallies ---------- */
const steady=(u)=>units.some(f=>f.o===u.o&&f!==u&&!f.gar&&(ud(f).hero||f.flagB)&&Math.abs(f.x-u.x)<6&&Math.abs(f.y-u.y)<6);
let routToastT=-99,rallyToastT=-99;
function routTick(){/* v126: soldiers no longer break and run; only a Battle Cry or a panicking elephant makes anyone flee. What is left here is rallying to a banner or hero. */if(!S||peace())return;const rec=DEATHS.filter(d=>S.t-d.t<15);
 for(const u of units){if(u.gar||u.nav||!isMil(u))continue;const d=ud(u);if(d.hero||d.tag==='sie'||d.tag==='kng'||u.stance==='hold')continue;
  if(u.flee>S.t){if(u.routed&&steady(u)){u.flee=0;u.routed=0;u.task=null;u.path=null;fx.push({k:'ring',x:u.x,y:u.y,t:0,life:.8,c:'#f2cf6a'});if(u.o===0&&S.t-rallyToastT>15){rallyToastT=S.t;toast('Your troops rally to the banner!','good',{x:u.x,y:u.y})}}continue}
  continue;/* v126: nobody starts to flee here any more */
  if(S.t-(u.rallyT||-99)<20)continue;let fr=0,en=0;for(const e of units){if(e.gar||!isMil(e))continue;const dx=e.x-u.x,dy=e.y-u.y;if(dx>5||dx<-5||dy>5||dy<-5)continue;if(e.o===u.o)fr++;else if(isEnemy(u.o,e.o))en++}if(!en)continue;
  const lost=rec.filter(x=>x.o===u.o&&Math.abs(x.x-u.x)<6&&Math.abs(x.y-u.y)<6).length;const hpF=u.hp/uMaxHp(u);
  if((lost>=4&&lost>fr&&hpF<.8)||(en>=3*Math.max(1,fr)&&hpF<.6)){if(steady(u))continue;const home=blds.find(b=>b.o===u.o&&(b.type==='tc'||b.type==='castle'));if(!home)continue;
   u.flee=S.t+9;u.routed=1;u.task={k:'move',x:home.x+home.w/2,y:home.y+home.h+.6};u.path=null;if(u.o===0&&S.t-routToastT>20){routToastT=S.t;toast('Your troops are breaking and running! Select them and tap Rally, or bring a hero or banner.','bad',{x:u.x,y:u.y})}}}}
function rallyAct(){const us=sel.map(id=>ents.get(id)).filter(u=>u&&u.k==='u'&&u.o===0);const lead=us.some(u=>ud(u).hero||u.flagB);let n=0;
 for(const u of units){if(u.o!==0||!(u.flee>S.t))continue;const inSel=us.includes(u);const near=lead&&us.some(l=>(ud(l).hero||l.flagB)&&Math.hypot(l.x-u.x,l.y-u.y)<8);if(!inSel&&!near)continue;if(S.t-(u.rallyT||-99)<30&&!near)continue;u.flee=0;u.routed=0;u.rallyT=S.t;u.task=null;u.path=null;n++;fx.push({k:'ring',x:u.x,y:u.y,t:0,life:.8,c:'#f2cf6a'})}
 if(n){sfx('horn');toast(`${n} soldier${n>1?'s':''} rallied!`,'good')}else toast('No fleeing troops to rally (each can be rallied once every 30 s).','bad');panelDirty=true}
/* ---------- supply lines ---------- */
const SUPPLY_R=32;let supToastT=-99;
function supplied(u){if(S.mission&&S.mission.nosup)return true;const ok=b=>!isEnemy(u.o,b.o)&&(b.type==='tc'||b.type==='castle'||b.type==='outpost'||b.type==='tower'||b.type==='barracks'||b.type==='dock')&&b.built>=1;
 for(const b of blds)if(ok(b)&&Math.abs(b.x-u.x)<SUPPLY_R&&Math.abs(b.y-u.y)<SUPPLY_R&&Math.hypot(b.x+b.w/2-u.x,b.y+b.h/2-u.y)<SUPPLY_R)return true;
 for(const w of units)if(w.type==='wagon'&&!isEnemy(u.o,w.o)&&Math.abs(w.x-u.x)<12&&Math.abs(w.y-u.y)<12)return true;
 if(S.sites)for(const s of S.sites)if(s.kind==='village'&&s.o>=0&&!isEnemy(u.o,s.o)&&Math.hypot(s.x+2-u.x,s.y+2-u.y)<18)return true;return false}
function supplyTick(){if(!S||S.editor)return;let starving=0;for(const u of units){if(u.gar||u.nav||!isMil(u)||u.w0>0/* v131: colonies supply their own */){u.hungry=0;continue}const d=ud(u);if(d.tag==='sie'&&u.type!=='stower'){u.hungry=0;continue}
  if(supplied(u)){u.hungry=0;continue}u.hungry=(u.hungry||0)+1;if(u.hungry>=3){if(u.hp>uMaxHp(u)*.5)u.hp-=Math.max(1,uMaxHp(u)*.02);if(u.o===0)starving++}}
 if(starving>=3&&S.t-supToastT>60){supToastT=S.t;toast(`${starving} of your soldiers are far from supplies and growing weak. Build an outpost or tower nearby, or bring a Supply Wagon.`,'bad')}}
const hungryMul=u=>u.hungry>=3?.85:1;
function supplyFx(g,u,p){if(!(u.hungry>=3)||(u.o!==0&&!vis[(u.y|0)*W+(u.x|0)]))return;g.fillStyle='#e8c070';g.strokeStyle='#5a3a18';g.lineWidth=.8;g.beginPath();g.ellipse(p[0]+8,p[1]-40,3.2,2.2,0,0,7);g.fill();g.stroke();g.strokeStyle='#c03a2a';g.lineWidth=1.2;g.beginPath();g.moveTo(p[0]+5,p[1]-43);g.lineTo(p[0]+11,p[1]-37);g.stroke()}
/* ---------- spies ---------- */
const camoOn=u=>((u.type==='sniper'?!u.mv:u.type==='submarine')&&!u.seen&&!(u.exposed>S.t))||!!u.wh||u.hid>S.t/* v130: in ambush or under a net */ /* v126: lying in wait at the edge of a wood */||(u.type==='bomber'&&P[u.o]&&P[u.o].phase>=10&&!u.gnd&&!(u.wx>S.t)&&!(u.exposed>S.t))/* stealth bomber */;
const spyHidden=u=>u.type==='spy'&&!(u.exposed>S.t);
function doSpy(u,t,dt){const b=ents.get(t.id);if(!b||b.dead||!isEnemy(u.o,b.o)||peaceO(u.o)){u.task=null;return}if(rectDist(u.x,u.y,b.x,b.y,b.w,b.h)<1.1){u.path=null;u.task=null;spyStrike(u,b);return}
 if(!u.path||!u.path.length){if(u.rp>0||pathBusy(u))return;t.n=(t.n||0)+1;if(t.n>8){u.task=null;return}u.rp=.6;pathToEnt(u,b)}step(u,dt)}
function spyStrike(u,b){if((u.spyCd||0)>S.t){if(u.o===0)toast(`Your spy must lie low for ${Math.ceil(u.spyCd-S.t)} more seconds.`,'bad');return}u.spyCd=S.t+60;u.exposed=S.t+15;const P0=P[u.o],V=P[b.o];
 if(b.type==='tc'||b.type==='market'||b.type==='castle'){const g=Math.min(200,Math.floor(V.res.gold*.15));V.res.gold-=g;P0.res.gold+=g;if(u.o===0)toast(`Your spy stole ${g} gold from the ${V.civN}!`,'good',{x:u.x,y:u.y});else if(b.o===0)toast(`A ${P0.civN} spy stole ${g} gold from your ${B[b.type].n.toLowerCase()}!`,'bad',{x:u.x,y:u.y});if(typeof chron==='function')chron(u.o===0?`Our spy stole ${g} gold from the ${V.civN}.`:b.o===0?`A spy of the ${P0.civN} stole ${g} gold from us.`:'')}
 else{b.burn=1;hit(b,bMaxHp(b)*.2,-1,0);const r=b.type==='farmstead'?'food':b.type==='storehouse'?'wood':null;if(r)V.res[r]=Math.max(0,V.res[r]-100);if(u.o===0)toast(`Sabotage! Your spy set the ${V.civN} ${B[b.type].n.toLowerCase()} ablaze.`,'good',{x:u.x,y:u.y});else if(b.o===0)toast(`Saboteurs set your ${B[b.type].n.toLowerCase()} on fire!`,'bad',{x:b.x+1,y:b.y+1});if(typeof chron==='function'&&(u.o===0||b.o===0))chron(u.o===0?`Our spy set fire to a ${V.civN} ${B[b.type].n.toLowerCase()}.`:`Saboteurs of the ${P0.civN} burned our ${B[b.type].n.toLowerCase()}.`)}
 sfx('crash',b.x,b.y)}
/* AI spies: occasionally send one */
function aiSpyTick(){if(!S)return;for(const p of P){if(!p.ai||p.alive===false||p.phase<1||peaceO(p.i))continue;const spies=units.filter(u=>u.o===p.i&&u.type==='spy');
 if(!spies.length&&p.res.gold>500&&Math.random()<.3){const m=blds.find(b=>b.o===p.i&&(b.type==='market'||b.type==='tc')&&b.built>=1&&!b.queue.length);if(m&&trainList(m).includes('spy')){const c=costOf(p,U.spy.cost,'u','spy');if(afford(p,c)&&p.pop<p.popCap){pay(p,c);m.queue.push({u:'spy',p:0,n:1})}}}
 for(const s of spies){if(s.task||(s.spyCd||0)>S.t)continue;const ts=blds.filter(b=>isEnemy(p.i,b.o)&&['tc','market','farmstead','storehouse'].includes(b.type));if(!ts.length)continue;const b=ts[(Math.random()*ts.length)|0];s.task={k:'spy',id:b.id};s.path=null}}}
