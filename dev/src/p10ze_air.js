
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
function stripFind(b){let best=null;const tag=(b.id%250)+1;
 const sides=[[b.x-3,b.y+b.h,1,0],[b.x-3,b.y-1,1,0],[b.x+b.w,b.y-3,0,1],[b.x-1,b.y-3,0,1]];
 for(const [sx,sy,dx,dy] of sides){const ok=[];for(let k=0;k<9;k++){const x=sx+dx*k,y=sy+dy*k;ok.push(x>=1&&y>=1&&x<W-1&&y<H-1&&stripTileOk(y*W+x,tag))}
  /* the run of free tiles that passes the field's own side (k 3..5) */if(!ok[4])continue;let a=4,z=4;while(a>0&&ok[a-1])a--;while(z<8&&ok[z+1])z++;while(z-a+1>7){if(4-a>z-4)a++;else z--}const n=z-a+1,sc=n+(sy===b.y+b.h?1.6:sx===b.x+b.w?1.1:0);/* prefer the sides in front of the hangar, where the strip is in plain view */if(n>=4&&(!best||sc>best.sc))best={x:sx+dx*a,y:sy+dy*a,dx,dy,n,sc}}
 return best}
function stripValid(b){const s=b._st;if(!s)return false;const tag=(b.id%250)+1;for(let k=0;k<s.n;k++){const i=(s.y+s.dy*k)*W+s.x+s.dx*k;if(!stripTileOk(i,tag))return false}return true}
function airfieldTick(){if(!S||S.editor)return;if(!stripM||stripM.length!==N)stripM=new Uint8Array(N);else stripM.fill(0);
 const afs=blds.filter(b=>b.type==='airfield'&&!b.dead);
 for(const b of afs){if(b._st&&b._st.n)for(let k=0;k<b._st.n;k++)stripM[(b._st.y+b._st.dy*k)*W+b._st.x+b._st.dx*k]=(b.id%250)+1}
 for(const b of afs){if(b._st&&b._st.n&&stripValid(b))continue;if(b._st&&b._st.n){for(let k=0;k<b._st.n;k++)stripM[(b._st.y+b._st.dy*k)*W+b._st.x+b._st.dx*k]=0}
  if(b._stT>S.t)continue;const s=stripFind(b);b._st=s||{n:0};b._stT=S.t+(s?0:20);if(s)for(let k=0;k<s.n;k++)stripM[(s.y+s.dy*k)*W+s.x+s.dx*k]=(b.id%250)+1}}
const stripOf=b=>b&&b.type==='airfield'&&b._st&&b._st.n?b._st:null;
/* parking spots: the ring of tiles round the hangar that is not runway and not blocked */
function airSlots(b){const c=[];for(let y=b.y-2;y<=b.y+b.h+1;y++)for(let x=b.x-2;x<=b.x+b.w+1;x++){if(x>=b.x&&x<b.x+b.w&&y>=b.y&&y<b.y+b.h)continue;if(x<1||y<1||x>=W-1||y>=H-1)continue;const i=y*W+x;if(ter[i]===1||ter[i]===4||block[i]||resT[i]||(stripM&&stripM[i]))continue;const ring=Math.max(b.x-x,x-(b.x+b.w-1),b.y-y,y-(b.y+b.h-1));c.push({x:x+.5,y:y+.5,ring})}
 /* nearest the far end of the strip first, so the taxi is short; keep them a wingspan apart */const s=stripOf(b),ex=s?s.x+s.dx*(s.n-1)+.5:b.x+1.5,ey=s?s.y+s.dy*(s.n-1)+.5:b.y+b.h+.5;c.sort((p,q)=>(p.ring-q.ring)*3+Math.hypot(p.x-ex,p.y-ey)-Math.hypot(q.x-ex,q.y-ey));
 const out=[];for(const p of c){if(out.length>=12)break;if(out.every(q=>Math.hypot(q.x-p.x,q.y-p.y)>=1.9))out.push(p)}return out}
function airSlotFor(u,b){const sl=airSlots(b);if(!sl.length)return{x:b.x+b.w/2,y:b.y+b.h+.5,i:0};const used=new Set();for(const o of units)if(o!==u&&o.fl&&o.fl.b===b.id&&o.fl.slot!=null)used.add(o.fl.slot);let i=0;while(used.has(i)&&i<sl.length-1)i++;return{x:sl[i].x,y:sl[i].y,i}}
const DECK=[[-.5,-.2],[.4,.25],[-.1,.5],[.6,-.4],[0,0],[-.7,.4]];
function airHome(u){let best=null,bd=1e9;for(const c of units)if(c.o===u.o&&c.type==='carrier'&&!c.dead){const d=Math.hypot(c.x-u.x,c.y-u.y);if(d<bd){bd=d;best=c}}for(const b of blds)if(b.o===u.o&&b.type==='airfield'&&b.built>=1&&!b.dead){const d=Math.hypot(b.x+1.5-u.x,b.y+1.5-u.y);if(d<bd){bd=d;best=b}}return best}
function flyTo(u,x,y,spd,dt){const dx=x-u.x,dy=y-u.y,d=Math.hypot(dx,dy);if(d<1e-4)return 0;const m=Math.min(d,spd*dt);u.x+=dx/d*m;u.y+=dy/d*m;u.mv=1;if(d>.15)faceTo(u,x,y);return d-m}
/* is another aircraft using this field's runway? (to=1: asking to taxi out) */
function stripBusy(u,bid,to){for(const o of units){if(o===u||!o.fl||o.fl.b!==bid)continue;const st=o.fl.st;if(st==='final'||st==='out'||(st==='roll'&&(o.alt||0)<.35)||(!to&&st==='in'&&(o.fl.s||0)<1e9&&Math.hypot(o.x-o.fl.px,o.y-o.fl.py)>2.5))return true}return false}
function landStart(u){const b=airHome(u);if(!b)return false;u.path=null;u.idl=0;
 if(b.k==='u'){const used=new Set();for(const o of units)if(o!==u&&o.fl&&o.fl.b===b.id)used.add(o.fl.slot);let i=0;while(used.has(i)&&i<DECK.length-1)i++;u.fl={st:'appr',b:b.id,slot:i,car:1,v:1};return true}
 const s=u.type==='heli'?null:stripOf(b),sl=airSlotFor(u,b);u.fl={st:'appr',b:b.id,slot:sl.i,px:sl.x,py:sl.y,v:s?0:1};return true}
/* runs before the normal unit logic; true = the aircraft is busy landing, parked or taking off */
function flight(u,dt){let f=u.fl;
 if(u.born==null){u.born=1;if(!f&&!u.gnd){/* fresh from the hangar (or an old save): start parked if we are at a field */const b=blds.find(q=>q.o===u.o&&q.type==='airfield'&&q.built>=1&&Math.hypot(q.x+1.5-u.x,q.y+1.5-u.y)<3.6);if(b){const sl=airSlotFor(u,b);u.x=sl.x;u.y=sl.y;u.alt=0;u.gnd=1;f=u.fl={st:'park',b:b.id,slot:sl.i,px:sl.x,py:sl.y,v:u.type==='heli'||!stripOf(b)?1:0}}}}
 if(!f){u.gnd=0;if(u.alt!=null&&u.alt<1)u.alt=Math.min(1,u.alt+dt);
  if(!u.task&&!(u.path&&u.path.length)){u.idl=(u.idl||0)+dt;const h=airHome(u);if(h){const hd=Math.hypot((h.k==='u'?h.x:h.x+1.5)-u.x,(h.k==='u'?h.y:h.y+1.5)-u.y);if(u.idl>(hd<7?2.5:9))landStart(u)}}else u.idl=0;
  return !!u.fl}
 const b=ents.get(f.b),gone=!b||b.dead||(b.k==='b'&&b.o!==u.o),spd=uSpd(u),s=!gone&&!f.v?stripOf(b):null,want=!!u.task;
 /* an order while still in the air cancels the landing; on the ground it means take off */
 if(want&&(f.st==='appr'||((f.st==='final'||f.st==='down')&&(u.alt==null?1:u.alt)>.45))){u.fl=null;u.gnd=0;return false}
 if(gone&&f.car){/* the carrier is gone: get airborne */u.fl=null;u.gnd=0;return false}
 if(gone&&f.st!=='park'&&f.st!=='up'&&f.st!=='roll'){if((u.alt==null?1:u.alt)>0){u.fl=null;u.gnd=0;return false}f.st='park'}
 const sx=s?s.x+.5:0,sy=s?s.y+.5:0,L=s?s.n-1:0;
 switch(f.st){
  case 'appr':{u.alt=1;u.gnd=0;if(f.car){const tx=b.x+DECK[f.slot][0],ty=b.y+DECK[f.slot][1];if(flyTo(u,tx,ty,spd,dt)<.3)f.st='down';break}
   if(!s){f.v=1;if(flyTo(u,f.px,f.py,spd,dt)<.2)f.st='down';break}
   if(flyTo(u,sx-s.dx*3.5,sy-s.dy*3.5,spd,dt)<.25&&!stripBusy(u,f.b,0)){f.st='final';f.s=0}break}
  case 'final':{if(!s){f.v=1;f.st='appr';break}const tot=3.5+L*.8,k=clamp(f.s/tot,0,1),v=spd+(TAXI-spd)*k;f.s+=v*dt;const q=Math.min(f.s,tot)-3.5;u.x=sx+s.dx*q;u.y=sy+s.dy*q;u.mv=1;faceTo(u,u.x+s.dx,u.y+s.dy);
   u.alt=clamp(1-f.s/(3.5+L*.3),0,1);u.gnd=u.alt<=0?1:0;if(f.s>=tot){u.alt=0;u.gnd=1;f.st='in'}break}
  case 'down':{if(f.car){u.x=b.x+DECK[f.slot][0];u.y=b.y+DECK[f.slot][1]}u.alt=Math.max(0,(u.alt==null?1:u.alt)-dt/1.3);u.mv=1;if(u.alt<=0){u.gnd=1;f.st='park'}break}
  case 'in':{u.alt=0;u.gnd=1;if(want){f.st='out';break}if(flyTo(u,f.px,f.py,TAXI,dt)<.08){f.st='park';if(s)faceTo(u,u.x+s.dx,u.y+s.dy)}break}
  case 'park':{u.alt=0;u.gnd=1;if(f.car&&!gone){u.x=b.x+DECK[f.slot][0];u.y=b.y+DECK[f.slot][1]}
   if(want){if(peace()&&u.task.k==='atk'){u.task=null;break}if(s&&stripBusy(u,f.b,1))break;f.st=s?'out':'up';break}
   /* parked aircraft still keep watch, and scramble if an enemy comes close */idleThink(u,dt);break}
  case 'out':{u.alt=0;u.gnd=1;if(!want){f.st='in';break}if(!s){f.st='up';break}if(flyTo(u,sx+s.dx*L,sy+s.dy*L,TAXI,dt)<.08){f.st='roll';f.s=0}break}
  case 'roll':{if(!s){f.st='up';break}const tot=L+2.5,k=clamp(f.s/tot,0,1),v=TAXI*.6+(spd-TAXI*.6)*k*k+.4;f.s+=v*dt;u.x=clamp(sx+s.dx*(L-f.s),.5,W-.5);u.y=clamp(sy+s.dy*(L-f.s),.5,H-.5);u.mv=1;faceTo(u,u.x-s.dx,u.y-s.dy);
   u.alt=clamp((f.s-L*.6)/(L*.4+2.5),0,1);u.gnd=u.alt<=0?1:0;if(f.s>=tot){u.alt=1;u.gnd=0;u.fl=null;u.path=null;u.idl=0;return false}break}
  case 'up':{u.gnd=0;u.alt=Math.min(1,(u.alt||0)+dt/1.1);u.mv=1;if(u.alt>=1){u.fl=null;u.path=null;u.idl=0;return false}break}
  default:u.fl=null}
 return true}
/* the strip painted on the ground: packed earth in the Great War, tarmac with markings afterwards */
function stripDraw(cull,showAll){if(!S)return;for(const b of blds){const s=stripOf(b);if(!s)continue;if(!showAll&&b.o!==0&&!explored[b.y*W+b.x])continue;const c=PJ(s.x+s.dx*s.n/2+.5,s.y+s.dy*s.n/2+.5,0);if(!cull(c[0],c[1],0))continue;
  const ph=P[b.o]?P[b.o].phase||0:0,tar=ph>=8,m=.07,x0=s.x+(s.dx?0:m),y0=s.y+(s.dy?0:m),x1=s.x+(s.dx?s.n:1-m),y1=s.y+(s.dy?s.n:1-m);
  const quad=(a,bb,cc,d,fill)=>{const p1=PJ(a,bb,0),p2=PJ(cc,bb,0),p3=PJ(cc,d,0),p4=PJ(a,d,0);ctx.fillStyle=fill;ctx.beginPath();ctx.moveTo(p1[0],p1[1]);ctx.lineTo(p2[0],p2[1]);ctx.lineTo(p3[0],p3[1]);ctx.lineTo(p4[0],p4[1]);ctx.closePath();ctx.fill()};
  ctx.globalAlpha=b.built<1?.35+.5*b.built:1;
  quad(x0-.05,y0-.05,x1+.05,y1+.05,tar?'rgba(30,31,34,.55)':'rgba(70,58,36,.35)');quad(x0,y0,x1,y1,tar?'#4b4d52':'#a08c62');
  /* along = distance down the strip, across = -.5..+.5 */const bar=(a0,a1,c0,c1,fill)=>{if(s.dx)quad(s.x+a0,s.y+.5+c0,s.x+a1,s.y+.5+c1,fill);else quad(s.x+.5+c0,s.y+a0,s.x+.5+c1,s.y+a1,fill)};
  if(tar){const w='rgba(240,240,232,.9)';bar(.1,s.n-.1,-.4,-.37,w);bar(.1,s.n-.1,.37,.4,w);for(let a=.9;a<s.n-1.1;a+=.8)bar(a,a+.42,-.025,.025,w);for(const e of [.18,s.n-.48])for(let k=-3;k<=3;k++){if(!k)continue;bar(e,e+.3,k*.095-.03,k*.095+.03,w)}
   /* tyre marks where they touch down */bar(s.n*.28,s.n*.5,-.16,-.09,'rgba(20,20,22,.28)');bar(s.n*.28,s.n*.5,.09,.16,'rgba(20,20,22,.28)')}
  else{const w='rgba(245,240,225,.75)';for(const e of [.12,s.n-.3])bar(e,e+.18,-.36,.36,w);bar(.4,s.n-.4,-.14,-.09,'rgba(80,64,40,.3)');bar(.4,s.n-.4,.09,.14,'rgba(80,64,40,.3)')}
  ctx.globalAlpha=1}}
