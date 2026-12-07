/* ---------- v124: the playtest punch list. Stray old units are re-equipped, moats look like water and the drawbridge like a drawbridge,
   hints for caves, tunnels and the chat, a preview map in the map editor ---------- */

/* ---- old units: anything that turns up after the age changed (a gift from an ally, a converted enemy, a reward, a straggler from a
   queue) is brought up to date the same way eraShift does it on the day the age arrives ---- */
function eraSweep(p){if(!S||S.editor||!p)return 0;let n=0;
 for(const u of units){if(u.o!==p.i||u.dead||ud(u).hero)continue;let t=u.type;
  for(let k=0;k<8;k++){let nt=p.upg&&p.upg[t]?p.upg[t]:t;if(nt===t&&p.phase>=5)nt=eraType(p,t);if(nt===t||!U[nt])break;t=nt}
  if(t===u.type||!!U[t].nav!==!!U[u.type].nav||!!U[t].air!==!!U[u.type].air)continue;
  const f=u.hp/uMaxHp(u);u.type=t;u._sp=null;u.r=RAD[U[t].tag]||.3;u.hp=Math.max(1,f*uMaxHp(u));if(u.task&&(u.task.k==='gather'||u.task.k==='dock'))u.task=null;n++}
 if(n){evictSprites(p.i);if(typeof panelDirty!=='undefined'){panelDirty=true;lastSig=''}}return n}

/* ---- moat and drawbridge drawing ---- */
const DBR=new WeakMap();
function moatDraw(b,T){const d=B[b.type],x=b.x,y=b.y,ok=moatM&&moatM.length===N,mo=(xx,yy)=>ok&&xx>=0&&yy>=0&&xx<W&&yy<H&&moatM[yy*W+xx]>0;
 footprint(ctx,x,y,1,1);if(b.built<1){ctx.fillStyle='rgba(70,52,30,'+(.3+.4*b.built)+')';ctx.fill();return}
 /* an earth bank where the ditch ends, open water where it joins the next piece */
 ctx.fillStyle='#5a4630';ctx.fill();const l=mo(x-1,y)?0:.14,r=mo(x+1,y)?0:.14,u=mo(x,y-1)?0:.14,dn=mo(x,y+1)?0:.14;
 footprint(ctx,x+l,y+u,1-l-r,1-u-dn);ctx.fillStyle='#2f6f97';ctx.fill();
 {const l2=l?l+.08:0,r2=r?r+.08:0,u2=u?u+.08:0,d2=dn?dn+.08:0;footprint(ctx,x+l2,y+u2,1-l2-r2,1-u2-d2)}ctx.fillStyle='#3d86ab';ctx.fill();
 const c=PJ(x+.5,y+.5,0);ctx.lineWidth=1;for(let k=0;k<3;k++){const ph=T*.8+x*1.7+y*2.3+k*2.1,px=c[0]+Math.sin(ph)*HW*.22,py=c[1]+(k-1)*HH*.3,a=.25+.25*Math.sin(ph*1.7);ctx.strokeStyle='rgba(220,240,252,'+a.toFixed(2)+')';ctx.beginPath();ctx.moveTo(px-5,py);ctx.quadraticCurveTo(px,py-1.5,px+5,py);ctx.stroke()}
 if(d.dbr)dbrDraw(b,mo)}
function dbrDraw(b,mo){const x=b.x,y=b.y;let st=b.dbs;if(!st){/* the bridge spans the ditch: across the line the moat runs in; its hinge is on the owner's side */const alongX=mo(x,y-1)||mo(x,y+1)||!(mo(x-1,y)||mo(x+1,y));let tc=null,td=1e9;for(const q of blds){if(q.o!==b.o||(q.type!=='tc'&&q.type!=='castle'))continue;const dd=Math.hypot(q.x+q.w/2-x,q.y+q.h/2-y);if(dd<td){td=dd;tc=q}}
   const he=tc?(alongX?(tc.x+tc.w/2<x+.5?0:1):(tc.y+tc.h/2<y+.5?0:1)):0;st=b.dbs={alongX,he,a:0}}
 let up=b.dbm===1;if(!b.dbm)for(const u of units)if(isEnemy(b.o,u.o)&&!u.gar&&!u.air&&Math.abs(u.x-x)<4&&Math.abs(u.y-y)<4){up=true;break}
 st.a+=((up?1:0)-st.a)*.1;if(Math.abs((up?1:0)-st.a)<.01)st.a=up?1:0;
 const ang=st.a*1.2,a0=st.he?1:0,dir=st.he?-1:1,a1=a0+dir*Math.cos(ang),z1=Math.sin(ang)*HW*1.25,PT=(a,c,z)=>st.alongX?PJ(x+a,y+c,z):PJ(x+c,y+a,z);
 const A=PT(a0,.2,0),Bq=PT(a0,.8,0),C=PT(a1,.8,z1),D=PT(a1,.2,z1);
 /* deck */ctx.beginPath();ctx.moveTo(A[0],A[1]);ctx.lineTo(Bq[0],Bq[1]);ctx.lineTo(C[0],C[1]);ctx.lineTo(D[0],D[1]);ctx.closePath();ctx.fillStyle=st.a>.5?'#7a5630':'#93693c';ctx.fill();ctx.strokeStyle='#3d2a17';ctx.lineWidth=1.6;ctx.stroke();
 ctx.strokeStyle='rgba(55,36,18,.75)';ctx.lineWidth=1;for(let k=1;k<6;k++){const f=k/6,p=[A[0]+(D[0]-A[0])*f,A[1]+(D[1]-A[1])*f],q=[Bq[0]+(C[0]-Bq[0])*f,Bq[1]+(C[1]-Bq[1])*f];ctx.beginPath();ctx.moveTo(p[0],p[1]);ctx.lineTo(q[0],q[1]);ctx.stroke()}
 /* gate posts at the hinge and the chains that lift the far end */const ph=26;for(const [P0,P1] of [[A,D],[Bq,C]]){ctx.fillStyle='#4a3520';ctx.fillRect(P0[0]-2,P0[1]-ph,4,ph);ctx.fillStyle='#2b2b2b';ctx.fillRect(P0[0]-2.5,P0[1]-ph-2,5,3);
  const e=[P0[0]+(P1[0]-P0[0])*.82,P0[1]+(P1[1]-P0[1])*.82];ctx.strokeStyle='rgba(30,30,30,.85)';ctx.lineWidth=1;ctx.setLineDash([2,1.5]);ctx.beginPath();ctx.moveTo(P0[0],P0[1]-ph);ctx.lineTo(e[0],e[1]);ctx.stroke();ctx.setLineDash([])}}

/* ---- hints: caves, tunnels, chat ---- */
function hint124(){{const cb=$('#chatBtn2');if(cb)cb.hidden=$('#chatBtn').hidden}if(!S||S.editor||S.spectate||S.demo)return;const h=S.h124||(S.h124={});
 const v=S.v121;if(v&&v.caves&&!h.cave)for(const c of v.caves){if(!explored[c.y*W+c.x])continue;h.cave=1;toast('A cave. Select soldiers on foot and '+(FINE?'right-click':'tap')+' the cave to send them in: some hold treasure, and some run right through the mountain.','good',{x:c.x+.5,y:c.y+.5});break}
 const tn=blds.filter(b=>b.o===0&&B[b.type].tun&&b.built>=1);
 if(tn.length===1&&!h.t1){h.t1=1;toast('Tunnel entrance dug. Build a second entrance somewhere else and the two join up underground.','good',{x:tn[0].x+.5,y:tn[0].y+.5})}
 if(tn.length>=2&&!h.t2){h.t2=1;toast('The tunnel is open. Select soldiers on foot and '+(FINE?'right-click':'tap')+' either entrance: they come out of the other one.','good',{x:tn[1].x+.5,y:tn[1].y+.5})}
 if(!h.chat&&S.t>50&&running&&!S.mission&&!S.tut&&!$('#chatBtn').hidden){h.chat=1;let n=0;try{n=+localStorage.getItem('boc-h124chat')||0;localStorage.setItem('boc-h124chat',n+1)}catch(e){}if(n<3)toast('You can talk to the other leaders: press the 💬 Talk button below the little map'+(FINE?' (or the C key)':'')+' to ask for peace, make a deal or trade insults.','good')}}
function V124DRAW(cull,showAll){if(!S||S.editor)return;const v=S.v121;ctx.font='700 9px system-ui,sans-serif';ctx.textAlign='center';
 const tag=(p,t)=>{ctx.lineWidth=2.5;ctx.strokeStyle='rgba(20,14,8,.85)';ctx.strokeText(t,p[0],p[1]);ctx.fillStyle='#f6ecd5';ctx.fillText(t,p[0],p[1])};
 if(v&&v.caves)for(const c of v.caves){if(!showAll&&!explored[c.y*W+c.x])continue;const mx=c.m%W,my=c.m/W|0,p=PJ((c.x+.5)*.62+(mx+.5)*.38,(c.y+.5)*.62+(my+.5)*.38,0);if(!cull(p[0],p[1],40))continue;tag([p[0],p[1]+9],c.k==='gold'?(c.done?'Empty cave':'Cave'):(c.known?'Cave passage':'Cave'))}
 /* a selected tunnel entrance shows where it comes out */for(const id of sel){const b=ents.get(id);if(!b||b.k!=='b'||!B[b.type].tun||b.o!==0)continue;const m=tunnelMate(b);if(!m)continue;const a=PJ(bcx(b),bcy(b),0),e=PJ(bcx(m),bcy(m),0);ctx.strokeStyle='rgba(242,207,106,.7)';ctx.setLineDash([4,5]);ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(e[0],e[1]);ctx.stroke();ctx.setLineDash([]);tag([e[0],e[1]-14],'Comes out here')}
 ctx.textAlign='left'}

/* ---- map editor: a preview of the whole map. Tap it to jump there; Preview makes it big ---- */
let edMiniEl=null,edMiniT=1,edBig=false;
function edMiniGo(e){if(!S||!S.editor)return;const r=edMiniEl.getBoundingClientRect(),mx=(e.clientX-r.left)/r.width*288,my=(e.clientY-r.top)/r.height*144,a=144/W,u=(mx-144)/a,v=my*2/a;centerOn(clamp((v+u)/2,0,W-1),clamp((v-u)/2,0,H-1));edMiniT=1}
function edMiniSize(){if(!edMiniEl)return;edMiniEl.classList.toggle('big',edBig);const pb=$('#edPrev');if(pb)pb.classList.toggle('on',edBig)}
function edMiniTick(dt){const on=!!(S&&S.editor&&$('#title').hidden&&!$('#edBar').hidden);
 if(!on){if(edMiniEl&&!edMiniEl.hidden){edMiniEl.hidden=true;edBig=false;edMiniSize()}return}
 if(!edMiniEl){edMiniEl=document.createElement('canvas');edMiniEl.id='edMini';edMiniEl.width=288;edMiniEl.height=144;edMiniEl.setAttribute('aria-label','Map preview: tap to go there');document.body.appendChild(edMiniEl);let down=false;
  edMiniEl.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();down=true;try{edMiniEl.setPointerCapture(e.pointerId)}catch(err){}edMiniGo(e)});
  edMiniEl.addEventListener('pointermove',e=>{if(down&&!edBig)edMiniGo(e)});
  const upF=e=>{if(down&&edBig){edBig=false;edMiniSize()}down=false};edMiniEl.addEventListener('pointerup',upF);edMiniEl.addEventListener('pointercancel',()=>{down=false});edMiniEl.addEventListener('contextmenu',e=>e.preventDefault())}
 edMiniEl.hidden=false;edMiniT+=dt;if(edMiniT<.3)return;edMiniT=0;drawMini();const g=edMiniEl.getContext('2d');g.clearRect(0,0,288,144);g.drawImage(mini,0,0);
 g.font='700 9px system-ui,sans-serif';g.textAlign='center';g.textBaseline='middle';(S.edStarts||[]).forEach((s,i)=>{const m=toMini(s[0]+2,s[1]+2);g.fillStyle=PCOL[i]||'#fff';g.strokeStyle='#000';g.lineWidth=1.5;g.beginPath();g.arc(m[0],m[1],6,0,7);g.fill();g.stroke();g.fillStyle='#fff';g.fillText(String(i+1),m[0],m[1]+.5)})}
{const pb=$('#edPrev');if(pb)pb.onclick=()=>{edBig=!edBig;edMiniSize();edMiniT=1};const cb=$('#chatBtn2');if(cb)cb.onclick=()=>{$('#resumeBtn').click();chatOpen()}}
