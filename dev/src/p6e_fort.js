
/* ---------- computer players dig in: trenches with wire in front, minefields, and railways ---------- */
// can the computer spend this without touching what it is saving for the next age?
function aiSpare(p,c,k){if(!R4.every(r=>(p.res[r]||0)>=(c[r]||0)*(k||1)))return false;if(!p.ai.saving)return true;const np=PHASE_UP[p.phase],pc=np&&TECH[np].cost;return !pc||R4.every(r=>!(c[r]>0)||p.res[r]-c[r]*(k||1)>=(pc[r]||0))}
// a free builder near a spot (same rule aiBuild uses), or null
function aiBuilder(p,x,y,skip){const ws=units.filter(u=>u.o===p.i&&canBuild(u)&&!u.gar&&u!==skip&&(!u.task||u.task.k!=='build')&&!p.ai.waves.has(u.id));if(!ws.length)return null;
 ws.sort((a,b)=>Math.hypot(a.x-x,a.y-y)-Math.hypot(b.x-x,b.y-y));return ws.find(u=>ud(u).tag==='vil'&&(!u.task||u.task.k==='gather'&&u.task.rt!=='gold'))||ws[0]}
// pay for and lay a run of one-tile pieces (wire, track), one builder working down the queue
function aiLay(p,type,tiles,max){if(!tiles.length)return 0;const v=aiBuilder(p,tiles[0][0],tiles[0][1]);if(!v)return 0;const c=B[type].cost,ids=[];
 for(const [x,y] of tiles){if(ids.length>=max||!afford(p,c))break;if(!canPlace(type,x,y,p.i,false))continue;pay(p,c);ids.push(mkBld(type,p.i,x,y,false).id)}
 if(!ids.length)return 0;const give=(u,list)=>{const prev=u.task&&u.task.k!=='build'?u.task:null;if(prev&&prev.ph!=='ret')prev.ph=null;u.task={k:'build',id:list[0],q:list.slice(1),prev};u.path=null};
 give(v,ids);if(ids.length>14){const h=aiBuilder(p,tiles[tiles.length-1][0],tiles[tiles.length-1][1],v);if(h)give(h,ids.slice().reverse())}return ids.length}
function aiFort(p,ai,home,mb,army,R){if(p.phase<6||ai.t%5!==2)return;const o=p.i;
 // which way is the enemy? (looked up again every half minute)
 if(ai.frT==null||ai.t-ai.frT>=30){ai.frT=ai.t;const e=aiNearestEnemyBld(p,home,0);ai.frA=e?Math.atan2(e.y+e.h/2-home.y,e.x+e.w/2-home.x):null;ai.frD=e?Math.hypot(e.x+e.w/2-home.x,e.y+e.h/2-home.y):0}
 if(ai.frA==null)return;
 aiRail(p,ai,home,mb,R);
 if(ai.diff<1||p.phase<7)return;
 const fa=ai.frA,has=t=>mb.filter(b=>b.type===t),pend=t=>mb.some(b=>b.type===t&&b.built<1),rich=aiSpare(p,{wood:260});
 // trenches on the side facing the enemy, each held by a few riflemen
 const tr=has('trench');
 if(rich&&tr.length<1+ai.diff&&!pend('trench')&&R.wood>=260&&ai.t-(ai.trT||0)>=45){ai.trT=ai.t;const off=[0,.6,-.6,1.2,-1.2][tr.length%5],r=clamp(ai.frD*.4,9,13);aiBuild(p,'trench',home.x+Math.cos(fa+off)*r,home.y+Math.sin(fa+off)*r,0,4)}
 for(const t of tr){if(t.built<1)continue;const want=Math.min(B.trench.gar,2+ai.diff);let need=want-t.gar.length-army.filter(u=>u.task&&u.task.k==='gar'&&u.task.id===t.id).length;if(need<=0)continue;
  const c=army.filter(u=>!u.gar&&!u.nav&&!u.air&&uRng(u)>0&&ud(u).tag==='arc'&&!ud(u).hero&&!ud(u).cit&&!ai.raid.includes(u.id)&&Math.hypot(u.x-t.x,u.y-t.y)<(ai.waves.has(u.id)?22:40)&&(!u.task||u.task.k==='move'||(ai.waves.has(u.id)&&u.task.k==='atk'&&!u.swing&&u.cd<=0))).sort((a,b)=>(ai.waves.has(a.id)?50:0)-(ai.waves.has(b.id)?50:0)+Math.hypot(a.x-t.x,a.y-t.y)-Math.hypot(b.x-t.x,b.y-t.y));
  // free riflemen first; when the whole army is out on the attack, keep back the ones still close to home
  for(const u of c){if(need--<=0)break;ai.waves.delete(u.id);u.task={k:'gar',id:t.id};u.path=null}}
 // a short belt of wire three tiles out in front of every trench and bunker (short, so our own people walk round the ends)
 if(rich&&R.wood>=150&&has('wire').length<10+ai.diff*8){ai.wired=ai.wired||{};const f=mb.find(b=>(b.type==='trench'||b.type==='bunker')&&b.built>=1&&!ai.wired[b.id]);
  if(f){ai.wired[f.id]=1;const cx=f.x+.5,cy=f.y+.5,a=Math.atan2(cy-home.y,cx-home.x),px=Math.floor(cx+Math.cos(a)*3),py=Math.floor(cy+Math.sin(a)*3),vx=Math.abs(Math.cos(a))>Math.abs(Math.sin(a))?0:1,vy=1-vx;
   const tiles=[];for(let k=-2;k<=2;k++)tiles.push([px+vx*k,py+vy*k]);aiLay(p,'wire',tiles,5)}}
 // hidden minefields scattered across the approach
 if(p.phase>=8&&rich&&R.gold>=150&&R.wood>=90&&ai.t-(ai.mineT||0)>=40){const mn=has('minefield');if(mn.length<2+ai.diff*2&&!pend('minefield')){ai.mineT=ai.t;
   const a=fa+(Math.random()-.5)*1.8,r=Math.min(14+Math.random()*7,ai.frD*.55),x=home.x+Math.cos(a)*r,y=home.y+Math.sin(a)*r;if(r>=10&&!mn.some(m=>Math.hypot(m.x-x,m.y-y)<3))aiBuild(p,'minefield',x,y,0,2)}}}
// railways (after the Railways research): a spur from the town centre towards the front, then lines out to the far work sites
function aiRail(p,ai,home,mb,R){if(ai.t%20!==7)return;
 // the research first: walk back down what Railways needs and queue the first missing step at an idle market
 if(p.techs.indexOf('railways')<0){let tid='railways';for(let k=0;k<6&&TECH[tid].req&&p.techs.indexOf(TECH[tid].req)<0;k++)tid=TECH[tid].req;
  if(techOk(p,tid)){const bt=Object.keys(B).find(k=>B[k].tech&&B[k].tech.indexOf(tid)>=0),b=mb.find(x=>x.type===bt&&x.built>=1&&!x.queue.length),c=costOf(p,TECH[tid].cost,'t');if(b&&R4.every(r=>(R[r]||0)>=(c[r]||0)*1.1)){pay(p,c);b.queue.push({t:tid,p:0})}
   // late computers run short of wood while sitting on gold: buy the planks for it
   else if(b&&R.wood<(c.wood||0)*1.1&&R.gold>(c.gold||0)+1500){barter(p,'wood',true);barter(p,'wood',true)}}return}if(R.wood<260||R.stone<160)return;
 const o=p.i,room=24+ai.diff*22-mb.filter(b=>b.type==='rail').length;if(room<4)return;const tc=mb.find(b=>b.type==='tc'&&b.built>=1);if(!tc)return;ai.railed=ai.railed||{};
 let g=null;
 if(!ai.railed.front&&ai.diff>=1){ai.railed.front=1;const r=clamp(ai.frD*.5,8,20),x=clamp(Math.round(home.x+Math.cos(ai.frA)*r),1,W-2),y=clamp(Math.round(home.y+Math.sin(ai.frA)*r),1,H-2);g=[x,y,x,y,false]}
 else{const want=['storehouse','farmstead','market','factory','refinery','barracks','airfield','workshop','castle','stable','range'];let best=null,bd=8.9;
  for(const b of mb){if(b.built<1||ai.railed[b.id]||want.indexOf(b.type)<0)continue;const d=Math.hypot(b.x+b.w/2-home.x,b.y+b.h/2-home.y);if(d>bd&&d<=38){bd=d;best=b}}
  if(best){ai.railed[best.id]=1;g=[best.x,best.y,best.x+best.w-1,best.y+best.h-1,true]}}
 if(!g)return;
 // start on the free tile beside the town centre that is nearest the goal
 let s=null,sd=1e9;for(let y=tc.y-1;y<=tc.y+tc.h;y++)for(let x=tc.x-1;x<=tc.x+tc.w;x++){if(x<0||y<0||x>=W||y>=H||!pass(y*W+x,o,0))continue;const d=Math.hypot(x-(g[0]+g[2])/2,y-(g[1]+g[3])/2);if(d<sd){sd=d;s=[x,y]}}
 if(!s)return;const r=findPath(o,0,s[0]+.5,s[1]+.5,g[0],g[1],g[2],g[3],g[4]);if(r.pts.length<4)return;
 // the path wanders and steps diagonally; track only joins edge to edge and looks best in long straight runs, so replace it with as few straight legs as will fit
 const free=(x,y,strict)=>{if(x<0||y<0||x>=W||y>=H)return false;const i=y*W+x;return pass(i,o,0)&&(!strict||!occ[i]||(roadM&&roadM[i]===2))};
 const leg=(a,b,xf,strict)=>{const out=[];let x=a[0],y=a[1];const sx=Math.sign(b[0]-x),sy=Math.sign(b[1]-y);for(let k=0;k<2;k++){if(k===0?xf:!xf){while(x!==b[0]){x+=sx;if(!free(x,y,strict))return null;out.push([x,y])}}else{while(y!==b[1]){y+=sy;if(!free(x,y,strict))return null;out.push([x,y])}}}return out};
 const raw=[s];for(const q of r.pts)raw.push([q.x|0,q.y|0]);const tiles=[s];let i=0,xf=Math.abs(raw[raw.length-1][0]-s[0])>=Math.abs(raw[raw.length-1][1]-s[1]);
 while(i<raw.length-1){let l=null,j=Math.min(raw.length-1,i+40);for(;j>i+1;j--){l=leg(raw[i],raw[j],xf,true)||leg(raw[i],raw[j],!xf,true);if(l)break}
  if(!l){j=i+1;l=leg(raw[i],raw[j],xf,false)||leg(raw[i],raw[j],!xf,false)||[raw[j]]}for(const t of l)tiles.push(t);i=j}
 aiLay(p,'rail',tiles,Math.min(room,40))}

// ---- trade: when the gold seams near home run out, the computer earns its gold the way a player does:
// a second market a good walk from the first, trade carts between the two, and more factories.
function aiTrade(p,ai,home,mb,my,R,room){if(p.phase<3||ai.t%10!==4)return;
 if(ai.t%60===4||ai.dry==null)ai.dry=nearestRes(RT.gold,home.x,home.y,36,false,0)<0?1:0;const dry=ai.dry;
 const mks=mb.filter(b=>b.type==='market'&&b.built>=1),pend=mb.some(b=>b.type==='market'&&b.built<1);
 const want=dry?4+ai.diff*2:p.phase>=5?1+ai.diff:0;if(!want)return;const sv=ai.saving;
 if(dry&&p.phase>=6&&mb.filter(b=>b.type==='factory').length<2+ai.diff&&afford(p,B.factory.cost)){ai.saving=false;aiBuild(p,'factory',home.x,home.y,7,18);ai.saving=sv}
 if(mks.length===1&&!pend&&R.wood>=B.market.cost.wood+60){const m0=mks[0],lc=landAt(home.x,home.y),base=(ai.frA!=null?ai.frA:ai.t)+Math.PI;ai.saving=false;
  out:for(const r of [28,23,18])for(const da of [0,.6,-.6,1.2,-1.2,1.9,-1.9,2.6,-2.6]){const x=Math.round(m0.x+Math.cos(base+da)*r),y=Math.round(m0.y+Math.sin(base+da)*r);if(x<4||y<4||x>W-5||y>H-5||landAt(x,y)!==lc)continue;
   if(units.some(u=>isEnemy(p.i,u.o)&&Math.hypot(u.x-x,u.y-y)<10)||blds.some(b=>isEnemy(p.i,b.o)&&!B[b.type].flat&&Math.hypot(b.x-x,b.y-y)<14))continue;if(aiBuild(p,'market',x,y,0,5))break out}
  ai.saving=sv;return}
 if(mks.length<2)return;let a=mks[0],b=mks[1],bd=0;for(const m of mks)for(const n of mks){const d=Math.hypot(m.x-n.x,m.y-n.y);if(d>bd){bd=d;a=m;b=n}}if(bd<10)return;
 const carts=my.filter(u=>u.type==='trader');for(const c of carts)if(!c.task&&!(c.noTr>S.t)){c.task={k:'trade',a:a.id,b:b.id,leg:0};c.path=null}
 if(carts.length<want&&room>0&&!carts.some(c=>c.noTr>S.t)){const mk=mks.find(m=>m.queue.length<1),c=costOf(p,U.trader.cost,'u','trader');if(mk&&afford(p,c)&&unitOk(p,'trader',mk)){pay(p,c);mk.queue.push({u:'trader',p:0})}}}
