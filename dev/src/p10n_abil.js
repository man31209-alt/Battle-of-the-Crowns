
/* ---------- special abilities ---------- */
const ABIL={charge:{n:'Charge',cd:40,dur:6,ic:'st_agg',d:'Speed +60% and harder first hit',c:'#e8a030'},wall:{n:'Shield wall',cd:45,dur:10,ic:'st_hold',d:'+4/+6 armor, half speed',c:'#6ab0e8'},
 volley:{n:'Volley',cd:40,dur:8,ic:'amove',d:'Arrows hit an area for +40%',c:'#e85a3a'},heal:{n:'Healing aura',cd:50,dur:10,ic:'u_monk',d:'Heals nearby troops',c:'#7ae87a'},
 inspire:{n:'Inspire',cd:60,dur:15,ic:'st_agg',d:'Troops nearby +20% attack and healed',c:'#f2cf6a'},cry:{n:'Battle cry',cd:60,dur:5,ic:'st_agg',d:'Nearby enemies flee in terror',c:'#c060e0'},
 brace:{n:'Brace',cd:45,dur:12,ic:'st_hold',d:'Siege engine +3 range while braced, cannot move',c:'#b0b0b0'}};
function abilOf(u){const d=ud(u);if(u.o<0)return null;if(d.hero)return (U[u.type]&&Object.keys(U).indexOf(u.type)%2)?'cry':'inspire';if(u.type==='mangonel'||u.type==='treb'||u.type==='bombard'||u.type==='fieldgun'||u.type==='artillery'||u.type==='howitzer'||u.type==='rocket')return 'brace';return {cav:'charge',inf:'wall',arc:'volley',mon:'heal'}[d.tag]||null}
const abOn=(u,k)=>u.ab&&u.ab.k===k&&u.ab.until>S.t;
function useAbil(u,k){if(abilOf(u)!==k||(u.abCd||0)>S.t)return false;const A=ABIL[k];u.ab={k,until:S.t+A.dur};u.abCd=S.t+A.cd;fx.push({k:'ring',x:u.x,y:u.y,t:0,life:.8,c:A.c});
 if(k==='cry'){for(const e of units)if(isEnemy(u.o,e.o)&&!e.gar&&!ud(e).hero&&Math.hypot(e.x-u.x,e.y-u.y)<6){e.flee=S.t+A.dur;const dx=e.x-u.x,dy=e.y-u.y,L=Math.hypot(dx,dy)||1;e.task={k:'move',x:clamp(e.x+dx/L*6,1,W-2),y:clamp(e.y+dy/L*6,1,H-2)};e.path=null}}
 if(k==='inspire')for(const f of units)if(f.o===u.o&&!f.gar&&Math.hypot(f.x-u.x,f.y-u.y)<8){f.insp=S.t+A.dur;f.hp=Math.min(uMaxHp(f),f.hp+uMaxHp(f)*.15)}
 if(k==='brace'){u.task=null;u.path=null}return true}
function abilAct(k){const us=sel.map(id=>ents.get(id)).filter(u=>u&&u.k==='u'&&u.o===0);let n=0,wait=1e9;for(const u of us){if(abilOf(u)!==k)continue;if((u.abCd||0)>S.t){wait=Math.min(wait,u.abCd-S.t);continue}if(useAbil(u,k))n++}
 if(n){sfx(k==='charge'||k==='cry'?'horn':k==='heal'||k==='inspire'?'built':'clang');if(us[0])voice('atk',us[0]);panelDirty=true}else toast(wait<1e9?`${ABIL[k].n} is ready in ${Math.ceil(wait)} s.`:'None of these units can do that.','bad')}
function abilButtons(es){const ks={};for(const u of es){if(u.k!=='u'||u.o!==0)continue;const k=abilOf(u);if(!k)continue;const r=Math.max(0,(u.abCd||0)-S.t);if(!(k in ks)||r<ks[k])ks[k]=r}
 return Object.entries(ks).map(([k,r])=>btn('abil:'+k,ABIL[k].ic,ABIL[k].n,null,r<=0,r<=0?'ok':'',r>0?Math.ceil(r)+'s':'Ready')).join('')}
function abilTick(){if(!S)return;if(S.tick%20===0&&sel.some(id=>{const u=ents.get(id);return u&&u.k==='u'&&u.abCd>S.t-1}))panelDirty=true;for(const u of units){if(!u.ab)continue;if(u.ab.until<=S.t){u.ab=null;continue}
  if(u.ab.k==='heal')for(const f of units){if(f.gar||isEnemy(u.o,f.o)||ud(f).tag==='sie'||ud(f).tag==='shp')continue;if(Math.abs(f.x-u.x)>4||Math.abs(f.y-u.y)>4)continue;const mx=uMaxHp(f);if(f.hp<mx){f.hp=Math.min(mx,f.hp+1.5);if(Math.random()<.15)fx.push({k:'ring',x:f.x,y:f.y,t:0,life:.5,c:'#7ae87a'})}}}
 /* computer players use abilities too */
 if(S.tick%40!==0)return;for(const u of units){if(u.o===0&&!S.spectate&&!(S.hot))continue;const p=P[u.o];if(!p||(!p.ai&&!S.spectate))continue;const k=abilOf(u);if(!k||(u.abCd||0)>S.t)continue;
  const t=u.task&&u.task.k==='atk'&&ents.get(u.task.id);const near=(r)=>units.filter(e=>isEnemy(u.o,e.o)&&!e.gar&&Math.abs(e.x-u.x)<r&&Math.abs(e.y-u.y)<r).length;
  if(k==='charge'&&t&&Math.hypot(t.x-u.x,t.y-u.y)>2.5)useAbil(u,k);else if(k==='wall'&&near(5)>=3&&u.hp<uMaxHp(u)*.8)useAbil(u,k);else if(k==='volley'&&t&&near(7)>=4)useAbil(u,k);
  else if(k==='heal'&&units.some(f=>f.o===u.o&&f.hp<uMaxHp(f)*.6&&Math.hypot(f.x-u.x,f.y-u.y)<4))useAbil(u,k);else if((k==='inspire'||k==='cry')&&near(6)>=5)useAbil(u,k);else if(k==='brace'&&t&&t.k==='b')useAbil(u,k)}}
function abilFx(g,u,p){if(!u.ab||u.ab.until<=S.t)return;const A=ABIL[u.ab.k];const t=performance.now()/1000;g.strokeStyle=A.c;g.globalAlpha=.55+.25*Math.sin(t*6);g.lineWidth=1.6;g.beginPath();g.ellipse(p[0],p[1],9,4,0,0,7);g.stroke();
 if(u.ab.k==='wall'){g.fillStyle='#6ab0e8';g.globalAlpha=.75;g.beginPath();g.moveTo(p[0]-4,p[1]-46);g.lineTo(p[0]+4,p[1]-46);g.lineTo(p[0]+4,p[1]-41);g.lineTo(p[0],p[1]-38);g.lineTo(p[0]-4,p[1]-41);g.fill()}
 if(u.ab.k==='charge'&&u.mv){g.fillStyle='rgba(140,120,90,.35)';for(let k=0;k<3;k++){g.beginPath();g.arc(p[0]-u.face*(8+k*6),p[1]-2,4+k*2,0,7);g.fill()}}g.globalAlpha=1}
