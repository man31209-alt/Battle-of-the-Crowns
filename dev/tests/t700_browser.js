// In-browser version of t700.py (no Python/Playwright needed).
// Open the game, then in the browser console:  s=document.createElement('script');s.src='dev/tests/t700_browser.js';document.head.appendChild(s)
// then:  await __run('naval')   or   await __runAll()
window.__errs = [];
addEventListener('error', e => __errs.push(String(e.message).slice(0, 200)));
window.__INV = () => __boc.X(`(()=>{const bad=[];const add=(k,m)=>{if(bad.length<12)bad.push(k+': '+m)};
 if(!S)return['no S'];
 for(const p of P){for(const r in p.res){const v=p.res[r];if(!isFinite(v))add('res',p.i+' '+r+'='+v);else if(v<-1)add('res-neg',p.i+' '+r+'='+v.toFixed(1))}}
 const ids=new Set();for(const u of units){if(ids.has(u.id))add('dup',u.id);ids.add(u.id);if(!isFinite(u.x)||!isFinite(u.y)||!isFinite(u.hp))add('nan',u.type+' '+u.x+','+u.y+' hp'+u.hp);
  else if(!u.gar&&(u.x<0||u.y<0||u.x>W||u.y>H))add('oob',u.type+' '+u.x.toFixed(1)+','+u.y.toFixed(1));
  else if(!u.gar&&!u.nav&&!u.cargoIn&&U[u.type].tag!=='shp'){const t=ter[(u.y|0)*W+(u.x|0)];if(t===1&&!(S.frozen&&typeof iced==='function'&&iced((u.y|0)*W+(u.x|0)))&&!u.dockW&&!(S.t-(u._wt||0)<3)){u._ws=(u._ws||0)+1;if(u._ws>3)add('in-water',u.type+' o'+u.o+' '+u.x.toFixed(1)+','+u.y.toFixed(1))}else u._ws=0}
  if(u.hp>uMaxHp(u)+.5)add('overheal',u.type+' '+u.hp+'/'+uMaxHp(u));if(u.dead)add('dead-listed',u.type);if(!ents.has(u.id))add('no-ent',u.type);
  // a ranged unit reloading (cd>0) is firing between samples, not stuck
  if(u.task&&!u.mv&&!u.work&&!(u.swing>0)&&!u.gar&&!(u.task.k==='atk'&&u.cd>0&&uRng(u)>0)){const k=u.task.k;u._idleT=(u._idleT||0)+1;if(u._idleT>8&&k!=='garrison'&&k!=='hold'&&k!=='guard'&&k!=='patrol'&&k!=='spy'&&k!=='heal')add('stuck',u.type+' o'+u.o+' task '+k+' at '+u.x.toFixed(1)+','+u.y.toFixed(1)+' id'+u.id)}else u._idleT=0}
 for(const b of blds){if(!isFinite(b.hp))add('bnan',b.type);if(b.hp>bMaxHp(b)+1)add('b-overhp',b.type+' '+b.hp+'/'+bMaxHp(b));if(b.built>1.001)add('built>1',b.type);if(!ents.has(b.id))add('b-no-ent',b.type);if(b.hp<=0&&!b.dead)add('b-zero-hp',b.type)}
 for(const p of P){const n=units.filter(u=>u.o===p.i&&!u.dead).length;if(p.alive!==false&&p.popCap&&n>p.popCap+60)add('pop',p.i+' '+n+'/'+p.popCap)}
 for(const a of animals){if(!isFinite(a.x)||!isFinite(a.y))add('anan',a.type)}
 return bad})()`);
window.__STAT = () => JSON.parse(__boc.X(`JSON.stringify({t:Math.round(S.t),run:running,endT:document.getElementById('endTitle').textContent,P:P.map(p=>({i:p.i,alive:p.alive!==false,ph:p.phase,u:units.filter(u=>u.o===p.i).length,b:blds.filter(b=>b.o===p.i).length}))})`));
window.__SC = {
 conquest: "newGame({civ:'english',map:'mainland',size:'s',rivals:2,diff:2,peace:0,vmode:'conquest',res:'std',pop:200,seasons:1},false);beginPlay()",
 wonder: "newGame({civ:'chinese',map:'rivers',size:'s',rivals:1,diff:2,peace:0,vmode:'wonder',res:'high',pop:200,seasons:0},false);beginPlay()",
 hill: "newGame({civ:'mongols',map:'steppe',size:'s',rivals:2,diff:2,peace:0,vmode:'hill',res:'std',pop:200,seasons:0},false);beginPlay()",
 regicide: "newGame({civ:'malians',map:'desert',size:'s',rivals:1,diff:2,peace:0,vmode:'regicide',res:'std',pop:200,seasons:0},false);beginPlay()",
 castle: "newGame({civ:'ottomans',map:'highlands',size:'s',rivals:1,diff:2,peace:0,vmode:'castle',res:'std',pop:200,seasons:0},false);beginPlay()",
 naval: "newGame({civ:'vikings',map:'nordic',size:'m',rivals:2,diff:2,peace:0,vmode:'conquest',res:'std',pop:200,seasons:1},false);beginPlay()",
 islands: "newGame({civ:'koreans',map:'lakes',size:'s',rivals:1,diff:3,peace:0,vmode:'conquest',res:'low',pop:200,seasons:1},false);beginPlay()",
 allies: "newGame({civ:'persians',map:'goldrush',size:'m',rivals:2,allies:1,diff:2,peace:5,vmode:'conquest',res:'std',pop:200,seasons:0},false);beginPlay()",
 spectate: "startSpectate()", sandbox: "startSandbox()", daily: "startDaily()",
 camp1: "startChapter(CAMP[0])", camp2: "startChapter(CAMP[1])", camp3: "startChapter(CAMP[2])", camp4: "startChapter(CAMP[3]);document.getElementById('storyGo').click()", camp5: "startChapter(CAMP[4])",
 m_hold: "MISS.find(m=>m.id==='hold').start()", m_rebuild: "MISS.find(m=>m.id==='rebuild').start()", m_canyon: "MISS.find(m=>m.id==='canyon').start()",
 conquestcamp: "cqNew();cqBattle(Object.keys(CQ.t||{}).find(k=>CQ.t[k].o!==0)||0,'attack')",
};
window.__run = async (name, CH = 36) => {
  const probs = []; __errs.length = 0;
  try { __boc.X(__SC[name]); } catch (e) { return { name, startFail: String(e).slice(0, 200) }; }
  await new Promise(r => setTimeout(r, 800));
  const autop = () => { if (name !== 'spectate') __boc.X(`if(P[0]&&!P[0].ai){aiInit(P[0],2);P[0]._auto=1}`) };
  autop(); let st;
  for (let k = 0; k < CH; k++) {
    try {
      __boc.X(`for(const id of ['dipScr','mercScr','storyScr','tourScr','inScr']){const e=document.getElementById(id);if(e&&!e.hidden){const y=e.querySelector('#dipYes,.big');if(y)y.click();e.hidden=true}}paused=false`);
      __boc.fast(500); autop();
    } catch (e) { probs.push('tick-exc ' + String(e).slice(0, 200)); break; }
    for (const x of __INV()) if (!probs.includes(x)) probs.push(x);
    st = __STAT(); if (!st.run) break;
    await new Promise(r => setTimeout(r, 0));
  }
  st = __STAT();
  return { name, t: st.t, run: st.run, end: st.endT, players: st.P.map(q => [q.i, q.alive, q.ph, q.u, q.b].join('/')), probs: probs.slice(0, 14), errs: __errs.slice(0, 5) };
};
window.__runAll = async (names = Object.keys(__SC), CH = 36) => { const out = []; for (const n of names) out.push(await __run(n, CH)); return out; };
