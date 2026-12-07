
/* ---------- smarter AI: adapts to the player, uses siege towers, taunts ---------- */
function aiScout(p){const ai=p.ai;if(ai.seenT&&S.t-ai.seenT<60)return ai.seen;ai.seenT=S.t;const foe=units.filter(u=>isEnemy(p.i,u.o)&&isMil(u)&&!u.gar);const n=foe.length||1;
 const c={cav:0,arc:0,inf:0,sie:0};for(const u of foe){const t=ud(u).tag;if(c[t]!=null)c[t]++}
 const forts=blds.filter(b=>isEnemy(p.i,b.o)&&((B[b.type].wall&&b.type!=='wire')||b.type==='tower'||b.type==='sentry'||b.type==='castle')).length;
 const rush=lastHitBy0(p)<480;ai.seen={cav:c.cav/n,arc:c.arc/n,inf:c.inf/n,n:foe.length,forts,walls:blds.filter(b=>isEnemy(p.i,b.o)&&isWallB(b)).length,rush};return ai.seen}
function lastHitBy0(p){return p.ai.firstHit!=null?p.ai.firstHit:1e9}
function aiCounterPick(p,opts,b){const s=aiScout(p);if(!s||!opts.length)return null;const w=opts.map(t=>{const d=U[t];let v=1;
  if(s.cav>.35&&(/spear|pike|halberd|mameluke/.test(t)))v*=3.2;if(s.arc>.35&&d.tag==='cav')v*=2.6;if(s.arc>.35&&/woad|samurai|militia|manatarms|longsword/.test(t))v*=1.4;if(s.inf>.5&&d.tag==='arc')v*=2.2;
  if(t==='stower')v*=s.walls>=6?2.5:0;if((t==='ram'||t==='treb'||t==='mangonel'||t==='bombard'||t==='fieldgun'||t==='artillery'||t==='howitzer'||t==='rocket')&&s.forts>=5)v*=2.2;if(d.ph>=4)v*=2.5;if(d.ph>=5)v*=1.6;if(d.ph>=6)v*=1.5;if(d.ph>=7)v*=1.5;if(d.ph>=8)v*=1.5;if(d.ph>=9)v*=1.5;if(t==='aagun')v*=.4;if(d.uu)v*=1.5;if(isHero(t))v*=.6;if(d.ph>=10)v*=t==='robodog'?1:3;/* v126: a great machine only for a computer that can well afford it */if(d.boss)v*=(p.ai&&p.ai.diff>=1&&(p.res.gold||0)>(d.cost.gold||0)*1.3&&(p.res.wood||0)>(d.cost.wood||0)*1.2)?2.5:0;/* v124: styles lean their armies */const ps=p.ai&&p.ai.pers;if(ps==='rusher'&&d.tag==='cav')v*=1.5;if(ps==='turtle'&&(d.tag==='arc'||d.tag==='sie'))v*=1.4;if(ps==='expander'&&d.tag==='inf')v*=1.25;return v});
 const tot=w.reduce((a,b)=>a+b,0);if(!tot)return null;let r=Math.random()*tot;for(let i=0;i<opts.length;i++){r-=w[i];if(r<=0)return opts[i]}return opts[0]}
function aiSiegeTick(){for(const u of units){if(u.type!=='stower'||!P[u.o]||!P[u.o].ai||u.dockW)continue;if(u.task&&u.task.k==='dock')continue;if(u.task&&u.task.k==='move'&&Math.random()<.5)continue;
  let best=null,bd=1e9;for(const w of blds){if(!isWallB(w)||!isEnemy(u.o,w.o)||(w.noR&&w.noR[u.o]>S.t))continue;const d=Math.hypot(w.x-u.x,w.y-u.y);if(d<bd){bd=d;best=w}}if(best){u.task={k:'dock',id:best.id};u.path=null}}
 for(const p of P){if(!p.ai||p.alive===false)continue;aiScout(p);const s=p.ai.seen;if(!s)continue;
  if(p.phase>=2&&p.phase<5&&s.walls>=6){/* v124: siege towers and ladders belong to the middle ages */if(!blds.some(b=>b.o===p.i&&b.type==='workshop')&&p.res.wood>=320&&!p.ai.wsT){p.ai.wsT=1;const home=blds.find(b=>b.o===p.i&&b.type==='tc');if(home)aiBuild(p,'workshop',home.x+2+(Math.random()-.5)*14,home.y+2+(Math.random()-.5)*14)}const has=k=>p.techs.has?p.techs.has(k):p.techs.includes(k);
   if(!has('ladders')&&techOk(p,'ladders')){const br=blds.find(b=>b.o===p.i&&b.type==='barracks'&&b.built>=1&&!b.queue.length);const c=costOf(p,TECH.ladders.cost,'t');if(br&&afford(p,c)){pay(p,c);br.queue.push({t:'ladders',p:0})}}
   if(units.filter(u=>u.o===p.i&&u.type==='stower').length<(p.ai.diff>=2?2:1)){const ws=blds.find(b=>b.o===p.i&&b.type==='workshop'&&b.built>=1&&!b.queue.length);const c=costOf(p,U.stower.cost,'u','stower');if(ws&&afford(p,c)&&p.pop<p.popCap){pay(p,c);ws.queue.push({u:'stower',p:0,n:1})}}}
  if(s.rush&&!p.ai.rushDef&&S.t<900){p.ai.rushDef=1;const home=blds.find(b=>b.o===p.i&&b.type==='tc');if(home&&p.res.wood>=120)aiBuild(p,'sentry',home.x+2+(Math.random()-.5)*8,home.y+2+(Math.random()-.5)*8)}}}
/* taunts */
const TAUNT={wave:['Your walls will crumble before us!','Our army marches. Pray for mercy.','We are coming for your crown!','Hide your villagers, we are close!'],
 win:['Ha! Another of your buildings burns.','Is that all your kingdom can muster?','Your realm grows smaller by the hour.'],
 lose:['Enough! We will remember this.','You fight well... for now.','Our scouts warned us about you.'],
 mercy:['Mercy! Name your price and spare our town!','We yield! Let us speak of peace.','Stay your blades, we beg you!'],
 phase:['Our kingdom grows mighty. Tremble!','Behold our new age of glory!']};
function taunt(p,kind){if(!p||!p.ai||S.spectate||!isEnemy(0,p.i)||SETS.adv===0)return;p.ai.tauntT=p.ai.tauntT||0;if(S.t-p.ai.tauntT<90&&kind!=='mercy')return;p.ai.tauntT=S.t;const l=TAUNT[kind];const m=(typeof leaderLine==='function'&&leaderLine(p,kind))||l[(Math.random()*l.length)|0];
 toastH(`${leaderImg(p,34)}<b>${leaderName(p)}</b><br>“${m}”`,'chat');if(SETS.voice!==0&&window.speechSynthesis&&AU.set.sfx)try{const ut=new SpeechSynthesisUtterance(m);const lang=VLANG[p.civ]||'en-GB';const v=pickVoice('en-GB');ut.lang='en-GB';if(v)ut.voice=v;ut.pitch=.6+((p.i*.13)%.3);ut.rate=1;ut.volume=.8;speechSynthesis.cancel();speechSynthesis.speak(ut)}catch(e){}}
function tauntTick(){if(!S||S.spectate||S.sandbox)return;for(const p of P){if(!p.ai||p.alive===false||!isEnemy(0,p.i))continue;const ai=p.ai;const nw=ai.waves?ai.waves.size:0;if(nw>3&&!(ai._wv>3))taunt(p,'wave');ai._wv=nw;
 if(ai._ph!=null&&p.phase>ai._ph)taunt(p,'phase');ai._ph=p.phase;
 const tc=blds.find(b=>b.o===p.i&&b.type==='tc');const army=units.filter(u=>u.o===p.i&&isMil(u)).length,mine=units.filter(u=>u.o===0&&isMil(u)).length;
 if(tc&&(tc.hp<bMaxHp(tc)*.4||army<3&&mine>15)&&S.t-(ai.mercyT||-999)>300){ai.mercyT=S.t;taunt(p,'mercy')}}}
function noteAIKill(e,by){if(by==null||by===0||!P[by]||!P[by].ai)return;if(e.o===0&&e.k==='b'&&!B[e.type].wall)taunt(P[by],'win');}
function noteP0Hit(t,ao){if(ao===0&&t.o>0&&P[t.o]&&P[t.o].ai&&P[t.o].ai.firstHit==null)P[t.o].ai.firstHit=S.t}
