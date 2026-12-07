
/* ---------- airfields: landing strip, parked aircraft, take-off and landing (v116) ----------
   Every airfield lays out a landing strip on free ground beside it (b._st) and keeps it clear of buildings (stripM).
   An aircraft with nothing to do flies home, lands along the strip, taxis to a parking spot beside the hangar and
   sits there (u.gnd). Given an order it taxis out and takes off down the strip. Helicopters, and planes whose field
   has no room for a strip, set down and lift off on the spot; carrier aircraft park on the deck.
   u.fl = {st, b, slot, ...}: appr -> final -> in -> park -> out -> roll, or appr -> down -> park -> up.
   u.alt 0..1 scales the drawn height; u.gnd 1 = wheels on the ground (can be hit by anything, burns no fuel). */
let stripM=null;
const TAXI=1.35;
function stripTileOk(i,self){if(ter[i]===1||ter[i]===4||block[i]||resT[i])return false;if(stripM&&stripM[i]&&stripM[i]!==self)return false;const o=occ[i]&&ents.get(occ[i]);if(o&&o.k==='b'&&!B[o.type].road)return false;return true}
function stripFind(b,taken){let best=null;const tag=(b.id%250)+1;
 const LN=b.w+8,CN=4+(b.w>>1);const sides=[[b.x-4,b.y+b.h,1,0],[b.x-4,b.y-1,1,0],[b.x+b.w,b.y-4,0,1],[b.x-1,b.y-4,0,1]];
 for(const [sx,sy,dx,dy] of sides){const ok=[];for(let k=0;k<LN;k++){const x=sx+dx*k,y=sy+dy*k;ok.push(x>=1&&y>=1&&x<W-1&&y<H-1&&stripTileOk(y*W+x,tag)&&!(taken&&taken.has(y*W+x)))}
  /* the run of free tiles that passes the field's own side (k 3..5) */if(!ok[CN])continue;let a=CN,z=CN;while(a>0&&ok[a-1])a--;while(z<LN-1&&ok[z+1])z++;while(z-a+1>LN-2){if(CN-a>z-CN)a++;else z--}const n=z-a+1,sc=n+(sy===b.y+b.h?1.6:sx===b.x+b.w?1.1:0);/* prefer the sides in front of the hangar, where the strip is in plain view */if(n>=4&&(!best||sc>best.sc))best={x:sx+dx*a,y:sy+dy*a,dx,dy,n,sc}}
 return best}
function stripValid(b,key){const s=b[key||'_st'];if(!s||!s.n)return false;const tag=(b.id%250)+1;for(let k=0;k<s.n;k++){const i=(s.y+s.dy*k)*W+s.x+s.dx*k;if(!stripTileOk(i,tag))return false}return true}
const STK=['_st','_st2'];const stripTiles=s=>{const t=[];if(s&&s.n)for(let k=0;k<s.n;k++)t.push((s.y+s.dy*k)*W+s.x+s.dx*k);return t};
/* An air base: where there is room on one side, two long parallel runways (rows 1 and 3 out from the hangar) with an
   apron in front of the hangar (row 0, parking and helipads) and a median between the runways (row 2). Where there is
   not, the old layout: a strip along one side and, if it fits, a second on another side. */
function baseFind(b){const tag=(b.id%250)+1;let best=null;const LN=b.w+8,CN=4+(b.w>>1);
 const sides=[[b.x-4,b.y+b.h,1,0,0,1,4],[b.x+b.w,b.y-4,0,1,1,0,1.1],[b.x-4,b.y-1,1,0,0,-1,0],[b.x-1,b.y-4,0,1,-1,0,0]];
 for(const [sx,sy,dx,dy,ox,oy,bon] of sides){const ok=[];for(let k=0;k<LN;k++){let o=true;for(let d=0;d<4&&o;d++){const x=sx+dx*k+ox*d,y=sy+dy*k+oy*d;o=x>=1&&y>=1&&x<W-1&&y<H-1&&stripTileOk(y*W+x,tag)}ok.push(o)}
  if(!ok[CN])continue;let a=CN,z=CN;while(a>0&&ok[a-1])a--;while(z<LN-1&&ok[z+1])z++;const n=z-a+1;if(n<5)continue;const sc=n+bon;if(!best||sc>best.sc)best={sc,n,row:d=>({x:sx+dx*a+ox*d,y:sy+dy*a+oy*d,dx,dy,n})}}
 return best}
const airTiles=b=>stripTiles(b._st).concat(stripTiles(b._st2),b._ap?stripTiles(b._ap[0]).concat(stripTiles(b._ap[1])):[]);
function airLayOk(b){if(!b._st||!b._st.n||!stripValid(b,'_st'))return false;if(b._st2&&b._st2.n&&!stripValid(b,'_st2'))return false;if(b._ap){const tag=(b.id%250)+1;for(const r of b._ap)for(const i of stripTiles(r))if(!stripTileOk(i,tag))return false}return true}
function airfieldTick(){if(!S||S.editor)return;if(!stripM||stripM.length!==N)stripM=new Uint8Array(N);else stripM.fill(0);
 const afs=blds.filter(b=>isAirB(b)&&!b.dead);
 for(const b of afs)for(const i of airTiles(b))stripM[i]=(b.id%250)+1;
 for(const b of afs){const tag=(b.id%250)+1,busy=()=>units.some(u=>u.fl&&u.fl.b===b.id&&u.fl.st!=='park');
  if(airLayOk(b)){/* a cramped field grows into a full base when the ground is cleared (a forward airstrip stays one strip) */if(b._ap||B[b.type].fstrip||(b._upT||0)>S.t)continue;b._upT=S.t+30;if(busy())continue;for(const i of airTiles(b))stripM[i]=0;const L=baseFind(b);if(L){b._st=L.row(1);b._st2=L.row(3);b._ap=[L.row(0),L.row(2)];airRepark(b)}for(const i of airTiles(b))stripM[i]=tag;continue}
  for(const i of airTiles(b))stripM[i]=0;if(b._stT>S.t){b._st={n:0};b._st2={n:0};b._ap=null;continue}
  const L=B[b.type].fstrip?null:baseFind(b);if(L){b._st=L.row(1);b._st2=L.row(3);b._ap=[L.row(0),L.row(2)]}else if(B[b.type].fstrip){b._st=stripFind(b,null)||{n:0};b._st2={n:0};b._ap=null}else{const s1=stripFind(b,null);b._st=s1||{n:0};b._st2=(s1&&stripFind(b,new Set(stripTiles(s1))))||{n:0};b._ap=null}
  b._stT=S.t+(b._st.n?0:20);for(const i of airTiles(b))stripM[i]=tag;airRepark(b)}}
/* the layout changed under parked aircraft: move them to the new parking spots */
function airRepark(b){for(const u of units)if(u.fl&&u.fl.b===b.id&&u.fl.st==='park'&&!u.fl.car){u.fl.slot=null;const sl=airSlotFor(u,b);u.fl.slot=sl.i;u.fl.px=sl.x;u.fl.py=sl.y;u.x=sl.x;u.y=sl.y;u.fl.ri=0}}
const stripOf=(b,ri)=>{if(!b||b.k!=='b'||!isAirB(b))return null;const s=ri?b._st2:b._st;return s&&s.n?s:ri&&b._st&&b._st.n?b._st:null};
/* parking spots: the apron in front of the hangar first (its far end is the helipads), then the ring of free tiles round the hangar */
function airSlots(b){const out=[];if(b._ap){const r=b._ap[0];for(let k=r.n-1;k>=0;k-=2){const x=r.x+r.dx*k,y=r.y+r.dy*k,i=y*W+x;if(block[i])continue;out.push({x:x+.5,y:y+.5,pad:out.length<2?1:0})}}
 const c=[];for(let y=b.y-2;y<=b.y+b.h+1;y++)for(let x=b.x-2;x<=b.x+b.w+1;x++){if(x>=b.x&&x<b.x+b.w&&y>=b.y&&y<b.y+b.h)continue;if(x<1||y<1||x>=W-1||y>=H-1)continue;const i=y*W+x;if(ter[i]===1||ter[i]===4||block[i]||resT[i]||(stripM&&stripM[i]))continue;const ring=Math.max(b.x-x,x-(b.x+b.w-1),b.y-y,y-(b.y+b.h-1));c.push({x:x+.5,y:y+.5,ring})}
 const s=stripOf(b),ex=s?s.x+s.dx*(s.n-1)+.5:b.x+1.5,ey=s?s.y+s.dy*(s.n-1)+.5:b.y+b.h+.5;c.sort((p,q)=>(p.ring-q.ring)*3+Math.hypot(p.x-ex,p.y-ey)-Math.hypot(q.x-ex,q.y-ey));
 for(const p of c){if(out.length>=18)break;if(out.every(q=>Math.hypot(q.x-p.x,q.y-p.y)>=1.9))out.push(p)}return out}
const isVtol=u=>!!VTOL[u.type];
function airSlotFor(u,b){const sl=airSlots(b);if(!sl.length)return{x:b.x+b.w/2,y:b.y+b.h+.5,i:0};const used=new Set();for(const o of units)if(o!==u&&o.fl&&o.fl.b===b.id&&o.fl.slot!=null)used.add(o.fl.slot);const vt=isVtol(u);let i=-1;
 /* helicopters take the helipads, aeroplanes the stands */for(let k=0;k<sl.length&&i<0;k++)if(!used.has(k)&&(!!sl[k].pad===vt))i=k;for(let k=0;k<sl.length&&i<0;k++)if(!used.has(k))i=k;if(i<0)i=sl.length-1;return{x:sl[i].x,y:sl[i].y,i}}
const DECK=[[-.5,-.2],[.4,.25],[-.1,.5],[.6,-.4],[0,0],[-.7,.4]];
function airHome(u){let best=null,bd=1e9;for(const c of units)if(c.o===u.o&&c.type==='carrier'&&!c.dead){const d=Math.hypot(c.x-u.x,c.y-u.y);if(d<bd){bd=d;best=c}}for(const b of blds)if(b.o===u.o&&b.built>=1&&!b.dead&&airSite(u,b)){const d=Math.hypot(b.x+b.w/2-u.x,b.y+b.h/2-u.y);if(d<bd){bd=d;best=b}}return best}
function flyTo(u,x,y,spd,dt){const dx=x-u.x,dy=y-u.y,d=Math.hypot(dx,dy);if(d<1e-4)return 0;const m=Math.min(d,spd*dt);u.x+=dx/d*m;u.y+=dy/d*m;u.mv=1;if(d>.15)faceTo(u,x,y);return d-m}
/* is another aircraft using this field's runway? (to=1: asking to taxi out) */
function stripBusy(u,bid,to,ri){ri=ri||0;const hb=ents.get(bid),two=hb&&hb._st2&&hb._st2.n;for(const o of units){if(o===u||!o.fl||o.fl.b!==bid)continue;if(two&&(o.fl.ri||0)!==ri)continue;const st=o.fl.st;if(st==='final'||st==='out'||(st==='roll'&&(o.alt||0)<.35)||(!to&&st==='in'&&(o.fl.s||0)<1e9&&Math.hypot(o.x-o.fl.px,o.y-o.fl.py)>2.5))return true}return false}
function landStart(u){const b=airHome(u);if(!b)return false;u.path=null;u.idl=0;
 if(b.k==='u'){const used=new Set();for(const o of units)if(o!==u&&o.fl&&o.fl.b===b.id)used.add(o.fl.slot);let i=0;while(used.has(i)&&i<DECK.length-1)i++;u.fl={st:'appr',b:b.id,slot:i,car:1,v:1};return true}
 const vt=isVtol(u),s=vt?null:stripOf(b),sl=isAirB(b)?airSlotFor(u,b):padSlot(u,b);u.fl={st:'appr',b:b.id,slot:sl.i,px:sl.x,py:sl.y,v:s?0:1,ri:s?stripPick(u,b):0};return true}
/* the runway with the fewest aircraft on it or coming in */
function stripPick(u,b){if(!(b._st2&&b._st2.n))return 0;const n=[0,0];for(const o of units){if(o===u||!o.fl||o.fl.b!==b.id)continue;const st=o.fl.st;if(st==='appr'||st==='final'||st==='out'||st==='roll'||st==='in')n[o.fl.ri?1:0]++}return n[1]<n[0]?1:0}
/* runs before the normal unit logic; true = the aircraft is busy landing, parked or taking off */
function flight(u,dt){let f=u.fl;
 if(u.born==null){u.born=1;if(!f&&!u.gnd){/* fresh from the hangar (or an old save): start parked if we are at a field */const b=blds.find(q=>q.o===u.o&&q.built>=1&&!q.dead&&airSite(u,q)&&Math.hypot(q.x+q.w/2-u.x,q.y+q.h/2-u.y)<q.w/2+2.2);if(b){const sl=isAirB(b)?airSlotFor(u,b):padSlot(u,b);u.x=sl.x;u.y=sl.y;u.alt=0;u.gnd=1;f=u.fl={st:'park',b:b.id,slot:sl.i,px:sl.x,py:sl.y,v:isVtol(u)||!stripOf(b)?1:0}}}}
 if(!f){u.gnd=0;if(u.alt!=null&&u.alt<1)u.alt=Math.min(1,u.alt+dt);
  /* v128: with nothing to do an aircraft patrols a loop round one of its towns (airIdle); it lands when it is sent to the field, runs low on fuel or is badly hurt */
  if(!u.task&&!(u.path&&u.path.length))airIdle(u,dt);else{u.idl=0;if(u.task){u.lk=u.task.k==='move'&&!u.task.auto&&!u.task.orb&&!u.task.plb?1:0;if(!u.task.auto&&!u.task.plb&&!u.task.rtb)u.plb=0}}
  return !!u.fl}
 const b=f.fld?null:ents.get(f.b),gone=!f.fld&&(!b||b.dead||(b.k==='b'&&b.o!==u.o)),spd=uSpd(u),s=!gone&&!f.v?stripOf(b,f.ri):null,want=!!u.task;
 /* an order while still in the air cancels the landing; on the ground it means take off */
 if(want&&(f.st==='appr'||((f.st==='final'||f.st==='down')&&(u.alt==null?1:u.alt)>.45))){u.fl=null;u.gnd=0;return false}
 if(gone&&f.car){/* the carrier is gone: get airborne */u.fl=null;u.gnd=0;return false}
 if(gone&&f.st!=='park'&&f.st!=='up'&&f.st!=='roll'){if((u.alt==null?1:u.alt)>0){u.fl=null;u.gnd=0;return false}f.st='park'}
 const sx=s?s.x+.5:0,sy=s?s.y+.5:0,L=s?s.n-1:0;
 switch(f.st){
  case 'appr':{u.alt=1;u.gnd=0;if(f.car){const tx=b.x+DECK[f.slot][0],ty=b.y+DECK[f.slot][1];if(flyTo(u,tx,ty,spd,dt)<.3)f.st='down';break}
   if(!s){f.v=1;if(flyTo(u,f.px,f.py,spd,dt)<.2)f.st='down';break}
   if(flyTo(u,sx-s.dx*3.5,sy-s.dy*3.5,spd,dt)<.25&&!stripBusy(u,f.b,0,f.ri)){f.st='final';f.s=0}else if(s&&b._st2&&b._st2.n&&Math.hypot(u.x-(sx-s.dx*3.5),u.y-(sy-s.dy*3.5))<.3){/* our runway is in use: go round to the other one if it is free */const o2=f.ri?0:1;if(!stripBusy(u,f.b,0,o2))f.ri=o2}break}
  case 'final':{if(!s){f.v=1;f.st='appr';break}const tot=3.5+L*.8,k=clamp(f.s/tot,0,1),v=spd+(TAXI-spd)*k;f.s+=v*dt;const q=Math.min(f.s,tot)-3.5;u.x=sx+s.dx*q;u.y=sy+s.dy*q;u.mv=1;faceTo(u,u.x+s.dx,u.y+s.dy);
   u.alt=clamp(1-f.s/(3.5+L*.3),0,1);u.gnd=u.alt<=0?1:0;if(f.s>=tot){u.alt=0;u.gnd=1;f.st='in'}break}
  case 'down':{if(f.car){u.x=b.x+DECK[f.slot][0];u.y=b.y+DECK[f.slot][1]}u.alt=Math.max(0,(u.alt==null?1:u.alt)-dt/1.3);u.mv=1;if(u.alt<=0){u.gnd=1;f.st='park'}break}
  case 'in':{u.alt=0;u.gnd=1;if(want){f.st='out';break}if(flyTo(u,f.px,f.py,TAXI,dt)<.08){f.st='park';if(s)faceTo(u,u.x+s.dx,u.y+s.dy)}break}
  case 'park':{u.alt=0;u.gnd=1;if(f.car&&!gone){u.x=b.x+DECK[f.slot][0];u.y=b.y+DECK[f.slot][1]}
   if(want){if(peaceO(u.o)&&u.task.k==='atk'){u.task=null;break}if(typeof stormHold==='function'&&stormHold(u))break;if(s&&stripBusy(u,f.b,1,f.ri)){const o2=f.ri?0:1;if(b._st2&&b._st2.n&&!stripBusy(u,f.b,1,o2))f.ri=o2;break}f.st=s?'out':'up';break}
   /* parked aircraft still keep watch, and scramble if an enemy comes close */idleThink(u,dt);break}
  case 'out':{u.alt=0;u.gnd=1;if(!want){f.st='in';break}if(!s){f.st='up';break}if(flyTo(u,sx+s.dx*L,sy+s.dy*L,TAXI,dt)<.08){f.st='roll';f.s=0}break}
  case 'roll':{if(!s){f.st='up';break}const tot=L+2.5,k=clamp(f.s/tot,0,1),v=TAXI*.6+(spd-TAXI*.6)*k*k+.4;f.s+=v*dt;u.x=clamp(sx+s.dx*(L-f.s),.5,W-.5);u.y=clamp(sy+s.dy*(L-f.s),.5,H-.5);u.mv=1;faceTo(u,u.x-s.dx,u.y-s.dy);
   u.alt=clamp((f.s-L*.6)/(L*.4+2.5),0,1);u.gnd=u.alt<=0?1:0;if(f.s>=tot){u.alt=1;u.gnd=0;u.fl=null;u.path=null;u.idl=0;return false}break}
  case 'up':{u.gnd=0;u.alt=Math.min(1,(u.alt||0)+dt/1.1);u.mv=1;if(u.alt>=1){u.fl=null;u.path=null;u.idl=0;return false}break}
  default:u.fl=null}
 return true}
/* the strip painted on the ground: packed earth in the Great War, tarmac with markings afterwards */
function stripDraw(cull,showAll){if(!S)return;apronDraw(cull,showAll);for(const b of blds)for(const sk of STK){if(!isAirB(b))continue;const s=b[sk];if(!s||!s.n)continue;if(!showAll&&b.o!==0&&!explored[b.y*W+b.x])continue;const c=PJ(s.x+s.dx*s.n/2+.5,s.y+s.dy*s.n/2+.5,0);if(!cull(c[0],c[1],0))continue;
  const ph=P[b.o]?P[b.o].phase||0:0,tar=ph>=8,m=.07,x0=s.x+(s.dx?0:m),y0=s.y+(s.dy?0:m),x1=s.x+(s.dx?s.n:1-m),y1=s.y+(s.dy?s.n:1-m);
  const quad=(a,bb,cc,d,fill)=>{const p1=PJ(a,bb,0),p2=PJ(cc,bb,0),p3=PJ(cc,d,0),p4=PJ(a,d,0);ctx.fillStyle=fill;ctx.beginPath();ctx.moveTo(p1[0],p1[1]);ctx.lineTo(p2[0],p2[1]);ctx.lineTo(p3[0],p3[1]);ctx.lineTo(p4[0],p4[1]);ctx.closePath();ctx.fill()};
  ctx.globalAlpha=b.built<1?.35+.5*b.built:1;
  quad(x0-.05,y0-.05,x1+.05,y1+.05,tar?'rgba(30,31,34,.55)':'rgba(70,58,36,.35)');quad(x0,y0,x1,y1,tar?'#5d6066':'#a08c62');
  /* along = distance down the strip, across = -.5..+.5 */const bar=(a0,a1,c0,c1,fill)=>{if(s.dx)quad(s.x+a0,s.y+.5+c0,s.x+a1,s.y+.5+c1,fill);else quad(s.x+.5+c0,s.y+a0,s.x+.5+c1,s.y+a1,fill)};
  if(tar){const w='rgba(240,240,232,.9)';bar(.1,s.n-.1,-.4,-.37,w);bar(.1,s.n-.1,.37,.4,w);for(let a=.9;a<s.n-1.1;a+=.8)bar(a,a+.42,-.025,.025,w);for(const e of [.18,s.n-.48])for(let k=-3;k<=3;k++){if(!k)continue;bar(e,e+.3,k*.095-.03,k*.095+.03,w)}
   /* tyre marks where they touch down */bar(s.n*.28,s.n*.5,-.16,-.09,'rgba(20,20,22,.28)');bar(s.n*.28,s.n*.5,.09,.16,'rgba(20,20,22,.28)')}
  else{const w='rgba(245,240,225,.75)';for(const e of [.12,s.n-.3])bar(e,e+.18,-.36,.36,w);bar(.4,s.n-.4,-.14,-.09,'rgba(80,64,40,.3)');bar(.4,s.n-.4,.09,.14,'rgba(80,64,40,.3)')}
  ctx.globalAlpha=1}}

/* apron, taxi links and helipads of a full air base */
function apronDraw(cull,showAll){for(const b of blds){if(b.type!=='airfield'||!b._ap)continue;if(!showAll&&b.o!==0&&!explored[b.y*W+b.x])continue;const r=b._ap[0],m=b._ap[1],c=PJ(r.x+r.dx*r.n/2+.5,r.y+r.dy*r.n/2+.5,0);if(!cull(c[0],c[1],0))continue;
  const tar=(P[b.o]?P[b.o].phase||0:0)>=8;const quad=(a,bb,cc,d,fill)=>{const p1=PJ(a,bb,0),p2=PJ(cc,bb,0),p3=PJ(cc,d,0),p4=PJ(a,d,0);ctx.fillStyle=fill;ctx.beginPath();ctx.moveTo(p1[0],p1[1]);ctx.lineTo(p2[0],p2[1]);ctx.lineTo(p3[0],p3[1]);ctx.lineTo(p4[0],p4[1]);ctx.closePath();ctx.fill()};
  const rect=(row,k0,k1,fill,in0)=>{const i=in0||0;if(row.dx)quad(row.x+k0,row.y+i,row.x+k1,row.y+1-i,fill);else quad(row.x+i,row.y+k0,row.x+1-i,row.y+k1,fill)};
  ctx.globalAlpha=b.built<1?.35+.5*b.built:1;
  rect(r,0,r.n,tar?'#8d9094':'#a89468');/* taxi links across the median at both ends and the middle */for(const k of [0,(r.n/2)|0,r.n-1])rect(m,k+.15,k+.85,tar?'#7d8085':'#9c885e');
  if(tar){/* yellow taxi line down the apron */rect(r,.2,r.n-.2,'rgba(232,196,60,.85)',.47);
   const sl=airSlots(b);for(const q of sl){if(!q.pad)continue;const p=PJ(q.x,q.y,0);ctx.strokeStyle='rgba(245,245,238,.9)';ctx.lineWidth=1.3;ctx.beginPath();ctx.ellipse(p[0],p[1],15,7.5,0,0,7);ctx.stroke();ctx.fillStyle='rgba(245,245,238,.9)';ctx.fillRect(p[0]-4,p[1]-3.5,1.6,7);ctx.fillRect(p[0]+2.4,p[1]-3.5,1.6,7);ctx.fillRect(p[0]-4,p[1]-.7,8,1.4)}}
  ctx.globalAlpha=1}}

/* The air base is placed as one building: hangars, apron and both runways. AIR_G is the ground in front that comes with it. */
const AIR_G={dx:-4,dy:5,w:13,h:4};
function airGround(x,y){for(let yy=y+AIR_G.dy;yy<y+AIR_G.dy+AIR_G.h;yy++)for(let xx=x+AIR_G.dx;xx<x+AIR_G.dx+AIR_G.w;xx++){if(xx<1||yy<1||xx>=W-1||yy>=H-1)return false;const i=yy*W+xx;if(ter[i]===1||ter[i]===2||ter[i]===4||block[i]||resT[i]||occ[i]||(stripM&&stripM[i])||!explored[i])return false}return true}
/* tapping the apron or a runway selects the base it belongs to */
function airAt(w){if(!stripM)return null;const x=Math.floor(w.x),y=Math.floor(w.y);if(x<0||y<0||x>=W||y>=H)return null;const tag=stripM[y*W+x];if(!tag)return null;return blds.find(b=>isAirB(b)&&!b.dead&&(b.id%250)+1===tag&&airTiles(b).includes(y*W+x))||null}

/* an airfield from a save made before the 5x5 base: grow it in place if the ring of ground round it is free */
function airGrow(b){const x=b.x-1,y=b.y-1;if(x<1||y<1||x+5>=W||y+5>=H)return;for(let yy=y;yy<y+5;yy++)for(let xx=x;xx<x+5;xx++){if(xx>=b.x&&xx<b.x+3&&yy>=b.y&&yy<b.y+3)continue;const i=yy*W+xx;if(ter[i]===1||ter[i]===4||block[i]||occ[i]||resT[i])return}stampB(b,false);b.x=x;b.y=y;b.w=b.h=5;b._st=b._st2=null;b._ap=null;stampB(b,true)}
