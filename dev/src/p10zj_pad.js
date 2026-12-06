/* ---------- v121: controller support, random civilisation, computer players' use of the v121 things, stealth chapters ---------- */
/* --- controller: left stick moves the view, triggers or right stick zoom, A select, X order, B cancel, D-pad walks the buttons --- */
let padT=-99,padPrev=[],padFocus=null,padCross=null,padRep=0;
function padBtns(){const scr=[...document.querySelectorAll('.screen,#end,#title')].filter(e=>!e.hidden&&e.offsetParent!==null);const root=scr.length?scr[scr.length-1]:document.body;return [...root.querySelectorAll('button,[data-a],select,input[type=range]')].filter(b=>{if(b.disabled||b.hidden)return false;const r=b.getBoundingClientRect();return r.width>4&&r.height>4&&r.bottom>0&&r.top<innerHeight&&r.right>0&&r.left<innerWidth&&b.offsetParent!==null})}
function padMove(dx,dy){const L=padBtns();if(!L.length)return;if(!padFocus||!document.contains(padFocus)||L.indexOf(padFocus)<0){padSet(L[0]);return}const a=padFocus.getBoundingClientRect(),ax=a.left+a.width/2,ay=a.top+a.height/2;let best=null,bs=1e9;for(const b of L){if(b===padFocus)continue;const r=b.getBoundingClientRect(),x=r.left+r.width/2-ax,y=r.top+r.height/2-ay,along=x*dx+y*dy,off=Math.abs(x*dy)+Math.abs(y*dx);if(along<6)continue;const s=along+off*2.5;if(s<bs){bs=s;best=b}}if(best)padSet(best)}
function padSet(b){if(padFocus)padFocus.style.outline='';padFocus=b;if(b){b.style.outline='3px solid #f2cf6a';b.style.outlineOffset='1px';if(b.scrollIntoView)b.scrollIntoView({block:'nearest',inline:'nearest'})}}
function padInGame(){return typeof running!=='undefined'&&running&&S&&!document.querySelector('.screen:not([hidden])')&&$('#end').hidden&&$('#title').hidden}
function padLoop(){requestAnimationFrame(padLoop);let g=null;try{const L=navigator.getGamepads?navigator.getGamepads():[];for(const q of L)if(q&&q.connected&&q.buttons&&q.buttons.length>=10){g=q;break}}catch(e){return}if(!g){if(padCross)padCross.hidden=true;return}
 const now=performance.now()/1000,B=g.buttons.map(b=>b&&(b.pressed||b.value>.5)),hit=i=>B[i]&&!padPrev[i],dz=v=>Math.abs(v)<.18?0:v,lx=dz(g.axes[0]||0),ly=dz(g.axes[1]||0),ry=dz(g.axes[3]||0);
 if(lx||ly||ry||B.some(Boolean)){if(now-padT>30&&typeof toast==='function'&&padInGame())toast('Controller: left stick moves the view, A selects, X gives an order, B cancels, triggers zoom, D-pad walks the buttons.','good');padT=now}
 const game=padInGame();
 if(game&&typeof cam!=='undefined'){const sp=14/cam.z;cam.x+=lx*sp;cam.y+=ly*sp;const zf=1+((B[7]?1:0)-(B[6]?1:0)-ry)*.02;if(zf!==1){const cx=cam.x+VW/2/cam.z,cy=cam.y+VH/2/cam.z;cam.z=clamp(cam.z*zf,.45,3.2);cam.x=cx-VW/2/cam.z;cam.y=cy-VH/2/cam.z}if(typeof clampCam==='function')clampCam()}
 /* d-pad, with repeat */const dx=(B[15]?1:0)-(B[14]?1:0),dy=(B[13]?1:0)-(B[12]?1:0);if(dx||dy){if(now>padRep){padRep=now+(padRep?.16:.32);padMove(dx,dy)}}else padRep=0;
 if(!game&&(lx||ly)&&now>padRep){padRep=now+.2;padMove(Math.abs(lx)>Math.abs(ly)?Math.sign(lx):0,Math.abs(lx)>Math.abs(ly)?0:Math.sign(ly))}
 if(hit(0)){if(padFocus&&document.contains(padFocus)&&(!game||padBtns().indexOf(padFocus)>=0)){padFocus.click()}else if(game)tap(VW/2,VH/2,'sel')}
 if(hit(2)&&game)tap(VW/2,VH/2,'cmd');
 if(hit(1)){if(padFocus){padSet(null)}else if(game){sel=[];panelDirty=true;lastSig='';if(typeof aim120!=='undefined')aim120=null}else{const L=padBtns(),c=L.find(b=>/close|back|cancel|^✕$|^×$/i.test((b.id||'')+' '+(b.textContent||'').trim()));if(c)c.click()}}
 if(hit(9)){const p=$('#pauseBtn');if(p&&game)p.click()}
 if(hit(3)&&game){/* Y: every soldier on screen */const ids=[];for(const u of units){if(u.o!==0||u.gar||!isMil(u))continue;const p=PJ(u.x,u.y,0),sx=(p[0]-cam.x)*cam.z,sy=(p[1]-cam.y)*cam.z;if(sx>0&&sy>0&&sx<VW&&sy<VH)ids.push(u.id)}if(ids.length){sel=ids;panelDirty=true;lastSig='';sfx('ackS')}}
 if((hit(4)||hit(5))&&game){/* bumpers: jump between your town centres */const T=blds.filter(b=>b.o===0&&(b.type==='tc'||b.type==='castle'));if(T.length){padLoop.k=((padLoop.k||0)+(hit(5)?1:T.length-1))%T.length;const b=T[padLoop.k],q=PJ(b.x+b.w/2,b.y+b.h/2,0);cam.x=q[0]-VW/2/cam.z;cam.y=q[1]-VH/2/cam.z;if(typeof clampCam==='function')clampCam()}}
 padPrev=B;
 if(!padCross){padCross=document.createElement('div');padCross.style.cssText='position:fixed;left:50%;top:50%;width:22px;height:22px;margin:-11px 0 0 -11px;border:2px solid rgba(242,207,106,.9);border-radius:50%;z-index:5;pointer-events:none;box-shadow:0 0 0 1px rgba(0,0,0,.5)';padCross.innerHTML='<i style="position:absolute;left:8px;top:8px;width:2px;height:2px;background:#f2cf6a"></i>';document.body.appendChild(padCross)}
 padCross.hidden=!(game&&now-padT<6)}
if(typeof requestAnimationFrame==='function')requestAnimationFrame(padLoop);

/* --- random civilisation button --- */
{const r=$('#civRnd');if(r)r.onclick=()=>{const k=CKEYS[(Math.random()*CKEYS.length)|0],b=document.querySelector('#civs [data-c="'+k+'"]');if(b){b.click();if(b.scrollIntoView)b.scrollIntoView({block:'nearest'})}}}

/* --- computer players --- */
function ai121(){if(!S||S.editor)return;for(const p of P){if(!p.ai||p.alive===false||trHold(p.i))continue;ai121p(p)}}
function ai121p(p){const ai=p.ai,o=p.i,v=ai.v121||(ai.v121={n:o*2});v.n++;const tc=blds.find(b=>b.o===o&&(b.type==='tc'||b.type==='castle')&&b.built>=1);if(!tc)return;
 const hx=bcx(tc),hy=bcy(tc),d=ai.diff,war=!peace();
 const cnt=t=>{let n=0;for(const u of units)if(u.o===o&&u.type===t)n++;for(const b of blds)if(b.o===o&&b.queue)for(const q of b.queue)if(q.u===t)n++;return n};
 const nb=t=>{let n=0;for(const b of blds)if(b.o===o&&b.type===t)n++;return n};
 const train=(ut,max)=>{const D=U[ut];if(!D||D.ph>p.phase||ai.saving||p.popCap-p.pop<2||cnt(ut)>=max)return false;const b=blds.find(b=>b.o===o&&b.built>=1&&b.queue&&b.queue.length<2&&trainList(b).indexOf(ut)>=0);if(!b||!unitOk(p,ut,b))return false;const c=costOf(p,D.cost,'u',ut);if(!afford(p,c)||!aiSpare(p,c,1.3))return false;pay(p,c);b.queue.push({u:ut,p:0});return true};
 if(v.n%5===2){train('mortar',1+d)||(d>=1&&train('awacs',1))||(p.phase<6&&train('elephant',1+d))||(p.phase<6&&train('horsearcher',2+d))||(p.phase<3&&train('chariot',2))}
 /* v125: a Defender or Builder digs a short moat with a drawbridge across the way to the enemy. Never a ring: its own people walk round the ends */
 if(v.n%3===1&&d>=1&&p.phase>=1&&p.phase<=5&&S.t>420&&!ai.saving&&!S.mission&&(ai.pers==='turtle'||ai.pers==='boomer')){
  if(!v.moat&&!(v.moatNo>S.t)){const e=aiNearestEnemyBld(p,{x:hx,y:hy},0);if(e){const a=Math.atan2(e.y+e.h/2-hy,e.x+e.w/2-hx);/* nearer or further lines are tried when the usual one is off the map or all water */for(const d of [9,7,11,6]){const cx=hx+Math.cos(a)*d,cy=hy+Math.sin(a)*d,pts=[],seen={};for(let i=-5;i<=5;i+=.5){const x=Math.round(cx-Math.sin(a)*i),y=Math.round(cy+Math.cos(a)*i),k=x+','+y;if(seen[k]||x<2||y<2||x>W-3||y>H-3)continue;seen[k]=1;pts.push([x,y,0])}if(pts.filter(q=>canPlace('moat',q[0],q[1],o)).length>=3){pts[pts.length>>1][2]=1;v.moat={pts,k:0};break}}if(!v.moat)v.moatNo=S.t+240}}
  const M=v.moat;if(M&&M.k<M.pts.length){const q=M.pts[M.k],ty=q[2]?'drawbridge':'moat';if(occ[q[1]*W+q[0]]||roadM&&roadM[q[1]*W+q[0]]||!canPlace(ty,q[0],q[1],o))M.k++;else if(aiSpare(p,B[ty].cost,1.2)&&aiBuild(p,ty,q[0],q[1],0,0))M.k++}}
 if(v.n%8===5&&!ai.saving){let done=false;const foeAir=units.some(u=>u.air&&ud(u).atk>0&&isEnemy(o,u.o)),foeSilo=blds.some(b=>b.type==='silo'&&isEnemy(o,b.o))||units.some(u=>CRUISERS[u.type]&&isEnemy(o,u.o));
  if(!done&&p.phase<=5&&S.t>240&&nb('beacon')<2&&aiSpare(p,B.beacon.cost,2))done=!!aiBuild(p,'beacon',hx,hy,9,15);
  if(!done&&p.phase>=7&&!nb('shelter')&&(foeAir||d>=2)&&aiSpare(p,B.shelter.cost,1.5))done=!!aiBuild(p,'shelter',hx,hy,5,15);
  if(!done&&p.phase>=7&&!nb('fueldepot')&&(nb('refinery')+nb('oilrig')>0)&&aiSpare(p,B.fueldepot.cost,1.5))done=!!aiBuild(p,'fueldepot',hx,hy,7,13);
  if(!done&&p.phase>=7&&d>=1&&!nb('ammodump')&&aiSpare(p,B.ammodump.cost,1.5))done=!!aiBuild(p,'ammodump',hx,hy,7,13);
  if(!done&&p.phase>=9&&!nb('abm')&&foeSilo&&aiSpare(p,B.abm.cost,1.2))done=!!aiBuild(p,'abm',hx,hy,5,20);
  if(!done&&p.phase>=5&&ai.overseas&&nb('seafort')<1+(d>=2?1:0)&&afford(p,B.seafort.cost)&&aiSpare(p,B.seafort.cost,1.5)){const cp=coastPoint(bIsle(tc),hx,hy);const s=cp&&Math.hypot(cp.x-hx,cp.y-hy)<30&&ai120Sea(o,'seafort',cp.x,cp.y,3,9);if(s){pay(p,B.seafort.cost);mkBld('seafort',o,s[0],s[1],false);done=true}}}
 if(war&&v.n%3===1){let n=0;for(const u of units){if(n>=1)break;if(u.o!==o||u.dead||u.gar)continue;const ab=abils120(u);
   if(ab.indexOf('cruise')>=0&&!cd120(u,'cruise')&&afford(p,AB120.cruise.cost)&&aiSpare(p,AB120.cruise.cost,2)){let best=null,bv=0;for(const b of blds){if(!isEnemy(o,b.o)||b.dead||B[b.type].flat||B[b.type].wall)continue;const dd=Math.hypot(bcx(b)-u.x,bcy(b)-u.y);if(dd>33)continue;const val=(b.type==='silo'?5:b.type==='airfield'||b.type==='factory'?3:B[b.type].arr?2:1)+Math.random();if(val>bv){bv=val;best=b}}if(best&&cast120(u,'cruise',bcx(best),bcy(best))){ai.cruises=(ai.cruises||0)+1;n++}}
   else if(ab.indexOf('napalm')>=0&&!cd120(u,'napalm')&&!u.gnd&&!(u.alt!=null&&u.alt<1)){let best=null,bn=2;for(const e of units){if(!isEnemy(o,e.o)||!groundU(e)||Math.abs(e.x-u.x)>16||Math.abs(e.y-u.y)>16)continue;let k=0;for(const f of units)if(isEnemy(o,f.o)&&groundU(f)&&Math.abs(f.x-e.x)<2.5&&Math.abs(f.y-e.y)<2.5)k++;let own=0;for(const f of units)if(f.o===o&&groundU(f)&&Math.abs(f.x-e.x)<3.5&&Math.abs(f.y-e.y)<3.5)own++;if(k>bn&&!own){bn=k;best=e}}if(best&&cast120(u,'napalm',best.x,best.y))n++}
   else if(ab.indexOf('supply')>=0&&!cd120(u,'supply')&&!u.gnd&&!(u.alt!=null&&u.alt<1)&&afford(p,AB120.supply.cost)&&aiSpare(p,AB120.supply.cost,2)){let best=null,bn=3;for(const e of units){if(e.o!==o||!groundU(e)||e.hp>uMaxHp(e)*.6)continue;let k=0;for(const f of units)if(f.o===o&&groundU(f)&&f.hp<uMaxHp(f)*.7&&Math.abs(f.x-e.x)<4&&Math.abs(f.y-e.y)<4)k++;if(k>bn){bn=k;best=e}}if(best&&cast120(u,'supply',best.x,best.y)){ai.sups=(ai.sups||0)+1;n++}}}}
 /* the early-warning plane circles over home */
 for(const u of units)if(u.o===o&&u.type==='awacs'&&!u.task&&!u.orb&&!u.dead){u.task={k:'move',x:clamp(hx+6,2,W-3),y:clamp(hy-4,2,H-3)};u.path=null}}
AI120_ONLY.mortar=1;AI120_ONLY.awacs=1;AI120_ONLY.bridgelayer=1;AI120_ONLY.assassin=1;

/* --- stealth chapters --- */
function sneakGuards(o,cx,cy,types,r){const out=[];types.forEach((t,k)=>{const a=k/types.length*6.283,sp=spotsNear({x:cx+Math.cos(a)*r,y:cy+Math.sin(a)*r},1,0)[0],sq=spotsNear({x:cx+Math.cos(a+2.2)*r,y:cy+Math.sin(a+2.2)*r},1,0)[0];if(!sp||!sq)return;const u=mkUnit(t,o,sp.x,sp.y);if(!u)return;u.hp=uMaxHp(u);u.task={k:'patrol',ax:sp.x,ay:sp.y,bx:sq.x,by:sq.y};u.x21={pat:[sp.x,sp.y,sq.x,sq.y]};out.push(u)});return out}
function sneakBase(m){const tc=blds.find(b=>b.o===0&&b.type==='tc'),ft=blds.find(b=>b.o===1&&b.type==='tc');for(const u of units.slice())if(u.o===0&&isMil(u))kill(u,null,true);const s=spotsNear({x:tc.x+2,y:tc.y+6},1,0)[0];const a=mkUnit('assassin',0,s.x,s.y);a.hp=uMaxHp(a);m.a=a.id;m.soft=0;for(let y=ft.y-9;y<ft.y+13;y++)for(let x=ft.x-9;x<ft.x+13;x++)if(x>=0&&y>=0&&x<W&&y<H)explored[y*W+x]=1;sel=[a.id];return [tc,ft,a]}
/* stealth rules: nothing can kill the agent. A soldier within two tiles raises an alarm, and every further five seconds in sight raises another;
   three alarms and the agent is caught. Soldiers hunting the agent move cautiously (slow21), so running away works, and they give up once the
   agent is more than two tiles off. The agent can only strike after five seconds unseen. Returns true while "hot". */
function sneakSeen(m,a){const dt=Math.min(2,Math.max(0,S.t-(m.lastT||S.t)));m.lastT=S.t;a.hp=uMaxHp(a);a.exposed=0;let near=false;
 for(const e of units){if(e.o!==1||e.dead||e.gar||e.id===m.t||!isMil(e))continue;const d=Math.abs(e.x-a.x)+Math.abs(e.y-a.y),chasing=e.task&&e.task.k==='atk'&&e.task.id===a.id;
  if(d<=2)near=true;if(chasing){e.slow21=S.t+1.5;if(d>3){const q=e.x21&&e.x21.pat;e.task=q?{k:'patrol',ax:q[0],ay:q[1],bx:q[2],by:q[3]}:null;e.path=null}}}
 const wasHot=m.seenT!=null&&S.t-m.seenT<5;
 if(near){let up=false;if(!wasHot){up=true;m.grab=0}else{m.grab=(m.grab||0)+dt;if(m.grab>=5){up=true;m.grab=0}}
  if(up){m.alarms=(m.alarms||0)+1;if(m.alarms>=3)m.caught=1;else{toast('Spotted! Alarm '+m.alarms+' of 3. Break away and stay out of sight for five seconds.','bad');sfx('horn')}}
  m.seenT=S.t;m.hot=1}
 else if(!wasHot&&m.alarms>0&&m.seenT!=null&&S.t-m.seenT>=30){m.alarms--;m.seenT=S.t-5;toast('The camp settles down. Alarms: '+m.alarms+' of 3.','good')}
 else if(!wasHot&&m.hot){m.hot=0;m.grab=0;if(P[1].ai&&P[1].ai.waves)P[1].ai.waves=new Set();toast('They have lost you. Carry on.','good')}
 return near||wasHot}
const sneakBar=m=>' · alarms '+(m.alarms||0)+' of 3';
const CAMP4=[
 {id:'q1',n:'The Knife in the Dark',intro:'The warlord across the valley has a hundred spears and you have none to spare. But he sleeps in a tent like any other man, and there is one in your service who can walk through a camp unseen.',
  goal:'Within 12 minutes, get the assassin next to the enemy warlord beside his town centre. Guards only notice the assassin within two tiles, and towers never do. Being spotted raises an alarm, and the assassin cannot strike until out of sight for five seconds. Every five seconds in sight raises another. Three alarms and the assassin is caught; an alarm is forgotten after 30 quiet seconds.',outro:'By morning the camp is in uproar and the hundred spears have nobody to follow.',
  o:{map:'mainland',size:'s',rivals:1,diff:1,peace:0,res:'std',vmode:'conquest',startAge:2,wild:false},
  setup(){const m=S.mission,[tc,ft]=sneakBase(m);m.end=12*60;const hs=spotsNear({x:ft.x+2,y:ft.y+5.5},1,0)[0],h=mkUnit(CIVS[P[1].civ].hero,1,hs.x,hs.y);h.hp=uMaxHp(h);h.stance='hold';m.t=h.id;sneakGuards(1,ft.x+2,ft.y+2,['spear','manatarms','archer','spear','manatarms'],8);sneakGuards(1,ft.x+2,ft.y+2,['spear','spear','spear'],13);[0,3.14].forEach(an=>{const q=spotsNear({x:h.x+Math.cos(an+.5)*3.6,y:h.y+Math.sin(an+.5)*3.6},1,0)[0];if(q){const g=mkUnit('manatarms',1,q.x,q.y);g.hp=uMaxHp(g);g.stance='def'}});sneakGuards(1,h.x,h.y,['spear'],5);toast('Select the assassin and walk around the patrols. Stay more than two tiles from every guard.','good')},
  tick(m){const a=ents.get(m.a),t=ents.get(m.t);if(P[1].ai)P[1].ai.nextWave=P[1].ai.t+600;if(!a||a.dead||m.caught)return 'The assassin was caught.';const hot=sneakSeen(m,a);if(m.caught)return 'The assassin was caught.';if(t&&!t.dead&&!hot&&Math.hypot(t.x-a.x,t.y-a.y)<1.4){fx.push({k:'ring',x:t.x,y:t.y,t:0,life:1,c:'#ff5a3c'});kill(t,0)}if(!t||t.dead)return 'win';if(S.t>=m.end)return 'Dawn came, and the warlord rode out with his army.';
   return [`<b>Ch. 1 · The Knife in the Dark</b> · ${fmt(m.end-S.t)} left${sneakBar(m)}`,hot?'<b>Spotted!</b> You cannot strike until you have been out of sight for five seconds.':'Reach the warlord beside the enemy town centre. Keep more than two tiles from every guard.']}},
 {id:'q2',n:'Lights Out',intro:'The enemy missile cannot fly without its radar and its power. Bombers would never get through. One agent with two satchel charges might.',
  goal:'Within 14 minutes, stand the agent beside the enemy radar for three seconds, then beside the power plant, to blow them up. Soldiers notice the agent within two tiles; towers and guns never do. Being spotted raises an alarm, and no charge can be planted until the agent has been out of sight for five seconds. Every five seconds in sight raises another. Three alarms and the agent is caught; an alarm is forgotten after 30 quiet seconds.',outro:'The lights go out across the valley, and the missile sits blind on its pad.',
  o:{map:'highlands',size:'s',rivals:1,diff:1,peace:0,res:'std',vmode:'conquest',startAge:9,wild:false},
  setup(){const m=S.mission,[tc,ft]=sneakBase(m);m.end=14*60;m.tg=[];m.pt={};for(const t of ['radar','powerplant']){const b=blds.find(q=>q.o===1&&q.type===t)||c3put(t,1,ft.x+2,ft.y+2,5,11);if(b){b.built=1;b.hp=bMaxHp(b);m.tg.push(b.id)}}sneakGuards(1,ft.x+2,ft.y+2,['infantry','infantry','smg','infantry','mgun','infantry','smg','infantry'],8);sneakGuards(1,ft.x+2,ft.y+2,['armcar','infantry','infantry','motorbike'],13);toast('Select the agent and slip past the patrols to the radar and the power plant.','good')},
  tick(m){const a=ents.get(m.a);if(P[1].ai)P[1].ai.nextWave=P[1].ai.t+600;if(!a||a.dead||m.caught)return 'The agent was caught.';const hot=sneakSeen(m,a);if(m.caught)return 'The agent was caught.';let left=0;for(const id of m.tg){const b=ents.get(id);if(!b||b.dead)continue;left++;if(!hot&&rectDist(a.x,a.y,b.x,b.y,b.w,b.h)<1.6){if(!m.pt[id])m.pt[id]=S.t;else if(S.t-m.pt[id]>=3){fx.push({k:'boom',x:bcx(b),y:bcy(b),t:0,life:1.2,s:2.2});sfx('boom',bcx(b),bcy(b));kill(b,0);left--;toast(left?'Charge blown. One more to go.':'Both charges blown!','good')}}else m.pt[id]=0}
   if(!left)return 'win';if(S.t>=m.end)return 'Time ran out: the missile was fuelled and launched.';return [`<b>Ch. 2 · Lights Out</b> · ${fmt(m.end-S.t)} left${sneakBar(m)}`,hot?'<b>Spotted!</b> You cannot plant a charge until you have been out of sight for five seconds.':`Targets left: ${left}. Stand beside each for three seconds.`]}}];
U.assassin.atk=0;
CAMP4.forEach(c=>{const ch=c;MISS.push({id:c.id,camp:1,n:c.n,d:c.goal,start(){startChapter(ch)},tick(){const m=S.mission;const r=ch.tick(m);if(r==='win'){missionWin(ch.outro);return true}if(typeof r==='string'){endGame(false,r);return true}objBar(r[0],r[1]);return false}})});
CAMPS.push({n:'Shadow Work',sub:'Two stealth chapters. One agent, no army: slip past the patrols and strike.',c:CAMP4});
