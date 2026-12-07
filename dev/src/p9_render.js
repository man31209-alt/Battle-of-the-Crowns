/* ---------- rendering ---------- */
function drawFarmAt(g,x,y,w,h,frac,o,icon){g.fillStyle='#6b4a2a';g.fillRect(x,y,w,h);g.fillStyle='#5a3c20';g.fillRect(x+1,y+1,w-2,h-2);const rows=Math.max(4,Math.round(h/6));
 const gc=frac>.5?'#7fae3e':frac>.2?'#b9b046':'#c8a050';for(let r=0;r<rows;r++){const yy=y+3+r*(h-6)/rows;g.fillStyle='#7a5530';g.fillRect(x+2,yy+2,w-4,1.4);if(frac>0){g.fillStyle=gc;for(let xx=x+3;xx<x+w-3;xx+=3.2){g.fillRect(xx,yy-1+Math.sin(xx)*0.5,1.8,2.6*Math.min(1,frac+.3))}}}
 g.strokeStyle='#3a2410';g.lineWidth=1.5;g.strokeRect(x+.5,y+.5,w-1,h-1)}
function footprint(g,x,y,w,h){const a=PJ(x,y,0),b=PJ(x+w,y,0),c=PJ(x+w,y+h,0),d=PJ(x,y+h,0);g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.lineTo(c[0],c[1]);g.lineTo(d[0],d[1]);g.closePath()}
const farmC=new Map();
function farmSprite(w,h,q,built,stage){const k=w+'x'+h+q+built+'s'+(stage||0);let c=farmC.get(k);if(c)return c;const pad=6,sc=2.5;c=document.createElement('canvas');c.width=((w+h)*HW+pad*2)*sc;c.height=((w+h)*HH+pad*2+8)*sc;
 const g=c.getContext('2d');g.scale(sc,sc);c.ox=h*HW+pad;c.oy=pad+8;c.w=c.width/sc;c.h=c.height/sc;g.translate(c.ox,c.oy);
 footprint(g,.04,.04,w-.08,h-.08);g.fillStyle=built?'#6e4b2a':'#8a6a44';g.fill();g.strokeStyle='#3e2814';g.lineWidth=1.2;g.stroke();
 footprint(g,.14,.14,w-.28,h-.28);g.fillStyle=built?'#5e3f22':'#7a5c3a';g.fill();
 // painted crops: ploughed soil while it is laid out, then green shoots and ripe wheat in turn
 const fim=typeof ptexImg==='function'?ptexImg('t_field'+(built?(stage||1):0)):null;
 if(fim){ptexFill(g,fim,PJ(0,0,0),PJ(w,0,0),PJ(0,h,0),w*.35,h*.35);if(!built){g.fillStyle='rgba(150,120,80,.3)';g.fill()}else if((stage||1)===1){g.save();g.globalCompositeOperation='screen';g.fillStyle='rgba(70,90,30,.55)';g.fill();g.restore()}footprint(g,.14,.14,w-.28,h-.28);g.strokeStyle='rgba(40,26,12,.55)';g.lineWidth=1;g.stroke()}
 else{const R=9;for(let r=0;r<R;r++){const t=.2+(h-.4)*(r+.5)/R;const a=PJ(.18,t,0),b=PJ(w-.18,t,0);g.strokeStyle='#4a2f17';g.lineWidth=1.3;g.beginPath();g.moveTo(a[0],a[1]+1);g.lineTo(b[0],b[1]+1);g.stroke();g.strokeStyle='#86603a';g.lineWidth=.7;g.beginPath();g.moveTo(a[0],a[1]-.4);g.lineTo(b[0],b[1]-.4);g.stroke();
  if(built&&q>0){const cols=['#c8a050','#b9b046','#9fb544','#86ad3c','#7aa83a'];for(let s=.24;s<w-.22;s+=.13){const p=PJ(s,t,0);const hgt=2+q*1.1;g.strokeStyle=cols[Math.min(4,q-1)];g.lineWidth=1.3;g.beginPath();g.moveTo(p[0],p[1]);g.lineTo(p[0]-.6,p[1]-hgt);g.moveTo(p[0],p[1]);g.lineTo(p[0]+1.2,p[1]-hgt*.8);g.stroke();if(q<=2){g.fillStyle='#e0c060';g.fillRect(p[0]-.8,p[1]-hgt-1.2,1.6,1.6)}}}}
 }farmC.set(k,c);return c}
// Construction: a timber outline of the building, then scaffolding that climbs as the walls rise.
function bldSil(c){if(c._sil)return c._sil;const q=document.createElement('canvas');q.width=c.width;q.height=c.height;const g=q.getContext('2d');g.drawImage(c,0,0);g.globalCompositeOperation='source-atop';g.fillStyle='#6b4a2a';g.fillRect(0,0,q.width,q.height);
 g.globalCompositeOperation='destination-out';g.fillStyle='rgba(0,0,0,.35)';for(let y=0;y<q.height;y+=Math.max(6,q.height/22))g.fillRect(0,y,q.width,Math.max(2,q.height/60));q.sc=c.sc;c._sil=q;return q}
function scaffold(g,b,cy){const base=[[b.x+.05,b.y+.05],[b.x+b.w-.05,b.y+.05],[b.x+b.w-.05,b.y+b.h-.05],[b.x+.05,b.y+b.h-.05]].map(([a,c])=>PJ(a,c,0));const top=Math.min(...base.map(p=>p[1]))-Math.max(18,(b.w+b.h)*7),lim=Math.max(cy-6,top);
 g.lineCap='round';const pole=(p,h)=>{g.strokeStyle='#4e351e';g.lineWidth=2.2;g.beginPath();g.moveTo(p[0],p[1]);g.lineTo(p[0],h);g.stroke();g.strokeStyle='#9a7448';g.lineWidth=.9;g.beginPath();g.moveTo(p[0]-.5,p[1]);g.lineTo(p[0]-.5,h);g.stroke()};
 pole(base[0],Math.max(lim,base[0][1]-90));const front=[base[3],base[2],base[1]];
 for(const p of front)pole(p,Math.max(lim,p[1]-90));
 for(let k=1;k<6;k++){const off=k*11;for(const [a,c] of [[front[0],front[1]],[front[1],front[2]]]){const ya=a[1]-off,yc=c[1]-off;if(Math.min(ya,yc)<lim)continue;
  g.strokeStyle='#5a3d22';g.lineWidth=1.6;g.beginPath();g.moveTo(a[0],ya);g.lineTo(c[0],yc);g.stroke();g.strokeStyle='#b08a58';g.lineWidth=2.6;g.globalAlpha=.9;g.beginPath();g.moveTo(a[0]+(c[0]-a[0])*.1,ya+(yc-ya)*.1+1.5);g.lineTo(a[0]+(c[0]-a[0])*.9,ya+(yc-ya)*.9+1.5);g.stroke();g.globalAlpha=1;
  if(k%2){g.strokeStyle='#6a4a2a';g.lineWidth=1;g.beginPath();g.moveTo(a[0],ya);g.lineTo(c[0],yc+11);g.stroke()}}}
 g.lineCap='butt'}
function drawBld(g,b){const c=B[b.type].gate?gateSprite(b):B[b.type].wall?bSprite(b.type,P[b.o].style,b.o,bTier(b.o),wallMask(b)):(lifted(b)&&padSprite(b))||bSprite(b.type,P[b.o].style,b.o,bTier(b.o),undefined,undefined,b.lvl&&UPG[b.type]?1:0);const p=PJ(b.x,b.y,0);const X=p[0]-c.ox,Y=p[1]-c.oy,w=c.width/c.sc,h=c.height/c.sc;
 if(b.built<1){footprint(g,b.x,b.y,b.w,b.h);g.fillStyle='rgba(95,68,38,.55)';g.fill();g.setLineDash([4,3]);g.strokeStyle='#d6b47a';g.lineWidth=1.2;g.stroke();g.setLineDash([]);
  const bot=PJ(b.x+b.w,b.y+b.h,0)[1]+6,cy=bot-(bot-Y)*(.1+.9*b.built);
  const sil=bldSil(c);g.save();g.beginPath();g.rect(X,Y-2,w,Math.max(0,cy-Y+2));g.clip();g.globalAlpha=.1+.22*Math.min(1,b.built*2.5);g.drawImage(sil,X,Y,w,h);g.restore();
  if(b.built>0){g.save();g.beginPath();g.rect(X,cy,w,h);g.clip();g.drawImage(c,X,Y,w,h);g.restore()}
  scaffold(g,b,cy);return}
 if(B[b.type].gate){gateDraw(g,b,c,X,Y,w,h);gateDamageFx(g,b)}else g.drawImage(g===ctx&&typeof mipOf==='function'?mipOf(c,h*cam.z*DPR):c,X,Y,w,h);
 if(b.type==='corral'&&b.built>=1){if(!b._sh)b._sh=[[.55,.8,0],[1.35,.6,1],[1.1,1.35,0]].map(([x,y,f])=>({type:'sheep',face:f,mv:0,an:0,x,y}));const n=Math.min(3,1+(b.slots?b.slots.length:0));const t=performance.now()/1000;for(let k=0;k<n;k++){const sh=b._sh[k];if((t*.25+k*.37+b.id*.1)%1<.02)sh.face^=1;const sp=animalSprite(sh),q=PJ(b.x+sh.x,b.y+sh.y,0);g.drawImage(sp,q[0]-sp.ox,q[1]-sp.oy,sp.w,sp.h)}}
 if(B[b.type].wall&&b.gar.length&&(b.o===0||vis[b.y*W+b.x])){const gu=ents.get(b.gar[0]);if(gu){const sp=unitSprite(gu,'idle'),q=PJ(b.x+.5,b.y+.5,(ZMX[b.type]||56)*.82);g.drawImage(sp,q[0]-sp.ox*.8,q[1]-sp.oy*.8,sp.w*.8,sp.h*.8)}}
 const f=b.hp/bMaxHp(b);if(f<.6&&!B[b.type].wall){const n=f<.3?3:1,cc=PJ(b.x+b.w/2,b.y+b.h/2,(ZMX[b.type]||100)*.35);for(let k=0;k<n;k++){const t=(performance.now()/1000+k*.7+b.id)%2;g.fillStyle=`rgba(60,55,50,${.5*(1-t/2)})`;g.beginPath();g.arc(cc[0]+(k-1)*12,cc[1]-t*20,5+t*7,0,7);g.fill()}
  g.fillStyle='rgba(255,140,40,.85)';g.beginPath();g.arc(cc[0],cc[1]+6+Math.sin(performance.now()/90),3.5,0,7);g.fill()}}
let lastTapT=0,lastTapId=0;
// the block of map tiles that can be on screen (x, y, width, height, with a margin): the ground, fog, ice and flood
// layers draw only this part instead of the whole map every frame
function viewTiles(){const c=[toWorld(0,0),toWorld(VW,0),toWorld(0,VH),toWorld(VW,VH)];let x0=W,y0=H,x1=0,y1=0;for(const q of c){if(q.x<x0)x0=q.x;if(q.x>x1)x1=q.x;if(q.y<y0)y0=q.y;if(q.y>y1)y1=q.y}
 x0=Math.max(0,Math.floor(x0)-3);y0=Math.max(0,Math.floor(y0)-3);x1=Math.min(W,Math.ceil(x1)+3);y1=Math.min(H,Math.ceil(y1)+3);return [x0,y0,Math.max(1,x1-x0),Math.max(1,y1-y0)]}
function render(){const z=cam.z;TT=performance.now()/1000;ctx.setTransform(DPR,0,0,DPR,0,0);{let fc='#0c0905';if(S&&!S.editor){const bg=(BIOME[S.biome]||BIOME.temp).g;fc='rgb('+Math.round(bg[0]*.42)+','+Math.round(bg[1]*.42)+','+Math.round(bg[2]*.42)+')'}ctx.fillStyle=fc}ctx.fillRect(0,0,VW,VH);if(!S)return;const sh=shk();
 ctx.setTransform(DPR*z,0,0,DPR*z,(-cam.x*z+sh[0])*DPR,(-cam.y*z+sh[1])*DPR);ctx.imageSmoothingEnabled=true;
 const S2=groundCv.width/W,VT=viewTiles();ctx.save();ctx.transform(HW/S2,HH/S2,-HW/S2,HH/S2,0,0);ctx.drawImage(groundCv,VT[0]*S2,VT[1]*S2,VT[2]*S2,VT[3]*S2,VT[0]*S2,VT[1]*S2,VT[2]*S2,VT[3]*S2);ctx.restore();GROUNDDETAIL();SEASONTINT();WATERFX();ICE();WXFX();
 const cs=[toWorld(0,0),toWorld(VW,0),toWorld(0,VH),toWorld(VW,VH)];
 const x0=Math.max(0,Math.floor(Math.min(...cs.map(c=>c.x)))-2),x1=Math.min(W-1,Math.ceil(Math.max(...cs.map(c=>c.x)))+5),y0=Math.max(0,Math.floor(Math.min(...cs.map(c=>c.y)))-2),y1=Math.min(H-1,Math.ceil(Math.max(...cs.map(c=>c.y)))+5);
 const vr=cam.x+VW/z,vb=cam.y+VH/z;const cull=(px,py,up)=>px>cam.x-130&&px<vr+130&&py>cam.y-30&&py-up<vb+30;const showAll=!running;
 for(const r of rubble){const c=PJ(r.x+r.w/2,r.y+r.h/2,0);if(!cull(c[0],c[1],0))continue;drawRubble(r)}AFTERMATH(cull);
 stripDraw(cull,showAll);V120GROUND(cull,showAll);
 for(const b of blds){if(!B[b.type].flat||B[b.type].canal||B[b.type].moat)continue;const c=PJ(b.x+b.w/2,b.y+b.h/2,0);if(!cull(c[0],c[1],0))continue;if(!showAll&&b.o!==0&&!explored[b.y*W+b.x])continue;if(B[b.type].ttrap){ttDraw(b,c);continue}
  if(B[b.type].road){const sp=b.type==='rail'?railSprite(roadMask(b)):roadSprite(roadMask(b),eraOf(b.o));const p=PJ(b.x,b.y,0);ctx.globalAlpha=b.built<1?.25+.6*b.built:1;if(b.br)bridgeDraw(ctx,b,p);ctx.drawImage(sp,p[0]-sp.ox,p[1]-sp.oy,sp.w,sp.h);ctx.globalAlpha=1;continue}
  if(B[b.type].mine){const found=b.rev&&b.rev[0]>S.t&&b.o!==0;if(!showAll&&b.o!==0&&!(typeof isEnemy==='function'&&!isEnemy(0,b.o))&&!found)continue;const m=PJ(b.x+.5,b.y+.5,0);ctx.globalAlpha=b.built<1?.4:.9;if(B[b.type].smine){/* a horned iron ball bobbing in the swell */const by=m[1]-3+Math.sin(performance.now()/600+b.x*1.7+b.y)*1.2;ctx.fillStyle='rgba(255,255,255,.35)';ctx.beginPath();ctx.ellipse(m[0],m[1]+2,8,3,0,0,7);ctx.fill();ctx.strokeStyle='#15171a';ctx.lineWidth=1.4;for(let k=0;k<6;k++){const an=k*1.047-.3;ctx.beginPath();ctx.moveTo(m[0]+Math.cos(an)*4,by+Math.sin(an)*4);ctx.lineTo(m[0]+Math.cos(an)*7.2,by+Math.sin(an)*7.2);ctx.stroke()}const g=ctx.createRadialGradient(m[0]-1.6,by-1.8,.5,m[0],by,5.4);g.addColorStop(0,'#6b7076');g.addColorStop(1,'#1c1f23');ctx.fillStyle=g;ctx.beginPath();ctx.arc(m[0],by,5.2,0,7);ctx.fill()}else for(const [dx,dy] of [[-9,0],[7,-3],[0,5]]){ctx.fillStyle='#3a3a34';ctx.beginPath();ctx.ellipse(m[0]+dx,m[1]+dy,4.2,2.3,0,0,7);ctx.fill();ctx.fillStyle='#6a6a5e';ctx.beginPath();ctx.ellipse(m[0]+dx,m[1]+dy-.6,1.5,.8,0,0,7);ctx.fill()}ctx.strokeStyle=found?'rgba(255,70,50,.95)':'rgba(240,200,60,.8)';ctx.lineWidth=found?1.6:1;ctx.setLineDash([3,3]);ctx.beginPath();ctx.ellipse(m[0],m[1]+1,17,8.5,0,0,7);ctx.stroke();ctx.setLineDash([]);ctx.globalAlpha=1;continue}
  const q=b.built<1?0:4;const sp=farmSprite(b.w,b.h,q,b.built>=1,1+((Math.floor(S.t/90)+b.id)%2));const p=PJ(b.x,b.y,0);ctx.drawImage(sp,p[0]-sp.ox,p[1]-sp.oy,sp.w,sp.h)}
 DETAIL(x0,x1,y0,y1,cull,showAll);HILL(cull);RELICS(cull);

 const selSet=new Set(sel);
 for(const id of sel){const e=ents.get(id);if(!e)continue;ctx.strokeStyle=e.o===0?'#f4f0d8':'#ff7a6a';ctx.lineWidth=1.6;
  if(e.k==='u'){if(e.gar)continue;const p=PJ(e.x,e.y,0);const r=e.r*1.25*(typeof BIGSHIP!=='undefined'&&BIGSHIP[e.type]?1.9:1);ctx.beginPath();ctx.ellipse(p[0],p[1],r*HW*1.25,r*HH*1.25,0,0,7);ctx.stroke()}else{footprint(ctx,e.x-.05,e.y-.05,e.w+.1,e.h+.1);ctx.stroke()}}
 const L=[];
 for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const i=y*W+x;if(ter[i]===4&&(showAll||explored[i])){const p=PJ(x+.5,y+.5,0);if(cull(p[0],p[1],90))L.push([x+y+1,4,i,p]);continue}if(!resT[i]||!(showAll||explored[i]))continue;const p=PJ(x+.5,y+.5,0);if(cull(p[0],p[1],90))L.push([x+y+1,0,i,p])}
 for(const b of blds){if(B[b.type].flat)continue;if(!showAll&&b.o!==0&&!explored[(b.y+(b.h>>1))*W+b.x+(b.w>>1)])continue;const c=PJ(b.x+b.w/2,b.y+b.h,0);if(!cull(c[0],c[1],(ZMX[b.type]||100)+40))continue;L.push([b.x+b.y+(b.w+b.h)/2,1,b])}
 for(const u of units){if(u.gar)continue;if(!showAll&&u.o!==0&&!vis[(u.y|0)*W+(u.x|0)])continue;const p=PJ(u.x,u.y,0);if(!cull(p[0],p[1],u.air?190:70))continue;/* aircraft are drawn last, over trees and roofs */L.push([u.x+u.y+(u.air&&!u.gnd?1e5:0),2,u,p])}
 for(const a of animals){if(!showAll&&!vis[(a.y|0)*W+(a.x|0)]&&!(a.carc&&explored[(a.y|0)*W+(a.x|0)]))continue;const p=PJ(a.x,a.y,0);if(!cull(p[0],p[1],40))continue;L.push([a.x+a.y-.01,3,a,p])}
 if(S.sites)for(const s of S.sites){if(!showAll&&!explored[(s.y+2)*W+s.x+2])continue;const c=PJ(s.x+2,s.y+4,0);if(!cull(c[0],c[1],140))continue;L.push([s.x+s.y+4,5,s])}
 for(const f of FOLK){const i=(f.y|0)*W+(f.x|0);if(f.o!==0&&f.o!=null&&!vis[i])continue;if(f.kind==='walk'&&!vis[i])continue;const c=PJ(f.x,f.y,0);if(!cull(c[0],c[1],30))continue;L.push([f.x+f.y,6,f])}
 L.sort((a,b)=>a[0]-b[0]);
 for(const it of L){if(it[1]===0){const i=it[2],x=i%W,y=(i/W)|0,t=resT[i],p=it[3];const h=(x*73856093^y*19349663)>>>0;
   if(t===1){const kk=treeV[treeK[i]]?treeK[i]:h%6,tf=treeF[kk];const sp=tf&&SETS.gfx>0?tf[Math.round((Math.sin(TT*1.6+(h%97)*.29+x*.17)+1)*1.5)]:treeV[kk];const s=(.88+((h>>4)%5)*.06)*1.45;const ox=((h>>8)%9)-4,oy=((h>>11)%5)-2;ctx.drawImage(sp,p[0]-24*s+ox,p[1]-51*s+oy,44*s,56*s)}
   else{const sp=resV[t][h%3];const f=(t===5?1:.7+.3*Math.min(1,resA[i]/RAMT[t]))*1.55;ctx.drawImage(sp,p[0]-17*f,p[1]-25*f+4,34*f,30*f)}}
  else if(it[1]===4){const i=it[2],x=i%W,y=(i/W)|0,p=it[3];const h=(x*73856093^y*19349663)>>>0;const sp=cliffM&&cliffM[i]?cliffSprite(h%3):rockSprite(h%4);const s=cliffM&&cliffM[i]?1:1.15+((h>>5)%5)*.08;ctx.drawImage(sp,p[0]-sp.w*s/2,p[1]-sp.h*s+16,sp.w*s,sp.h*s)}
  else if(it[1]===1){drawBld(ctx,it[2]);if(it[2].lvl||it[2].upgT)upgFx(ctx,it[2]);if(it[2].revolt)revoltFx(ctx,it[2])}
  else if(it[1]===5)drawSite(ctx,it[2]);
  else if(it[1]===6)drawFolk(ctx,it[2]);
  else if(it[1]===3){const a=it[2],p=it[3];if(!a.carc)ctx.drawImage(SHD(),p[0]-10,p[1]-4,20,8);if(!artAnimal(ctx,a,p)){const sp=animalSprite(a);ctx.drawImage(sp,p[0]-sp.ox,p[1]-sp.oy,sp.w,sp.h)}}
  else{const u=it[2],p=it[3];if(camoOn(u)&&isEnemy(0,u.o)&&!S.spectate)continue;const st=u.mv?'walk':u.work?'work':u.swing>0?'atk':'idle';const tg=U[u.type].tag;if(tg!=='shp'){const rx=(tg==='sie'?16:tg==='cav'?11.5:7.5)*US,ry=(tg==='sie'?5:tg==='cav'?4:3.3)*US;if(tg==='sie'&&U[u.type].ph>=7){ctx.save();ctx.globalAlpha=.38;ctx.fillStyle=PCOL[u.o]||'#888';ctx.beginPath();ctx.ellipse(p[0],p[1],rx*1.25,ry*1.7,0,0,7);ctx.fill();ctx.restore()}ctx.drawImage(SHD(),p[0]-rx+1.2,p[1]-ry+.4,rx*2,ry*2)}
   const cm=camoOn(u);if(cm&&isEnemy(0,u.o)&&!S.spectate)continue;if(cm)ctx.globalAlpha=.55;climbFx(ctx,u,p);if(u.ab)abilFx(ctx,u,p);const fk=fireKick(u);if(fk){p[0]-=Math.cos(u.fA)*fk;p[1]-=Math.sin(u.fA)*fk*.5}if(U[u.type].rail)drawTrain(ctx,u);else if(!artUnit(ctx,u,st,p)){const sp=unitSprite(u,st);ctx.drawImage(sp,p[0]-sp.ox,p[1]-sp.oy,sp.w,sp.h)}if(cm)ctx.globalAlpha=1;fireFx(ctx,u,p);if(u.flagB||u.drumB)drawBanner(ctx,u,p);if(u.dockW)bridgeFx(ctx,u,p);if(cam.z>=HI_Z)closeUpFx(ctx,u,p);if(u.hungry>=3)supplyFx(ctx,u,p);blessFx(ctx,u,p)}}
 MSLDRAW();V120DRAW(cull);V121DRAW(cull,showAll);V124DRAW(cull,showAll);V126DRAW(cull,showAll);V128DRAW(cull,showAll);V129DRAW(cull,showAll);V130DRAW(cull,showAll);SMOKEFX(cull);FIREFX(cull);ARMSFX();STUCKDRAW(cull);PFXDRAW(running&&!paused?Math.min(.05,(S.speed||1)/60):0);
 for(const pr of projs){const f=Math.min(1,pr.t/pr.dur);const x=pr.x0+(pr.tx-pr.x0)*f,y=pr.y0+(pr.ty-pr.y0)*f;const arc=pr.kind==='rock'?70:pr.kind==='shot'?0:pr.kind==='ball'?10:14+Math.min(30,Math.hypot(pr.tx-pr.x0,pr.ty-pr.y0)*4);const zz=16+Math.sin(f*Math.PI)*arc;const p=PJ(x,y,zz);
  if(pr.kind==='rock'){ctx.fillStyle='#4a4038';ctx.beginPath();ctx.arc(p[0],p[1],4.5,0,7);ctx.fill();ctx.strokeStyle='#1a140e';ctx.lineWidth=1;ctx.stroke()}
  else if(pr.kind==='ball'&&pr.shell){/* a modern shell: a short bright streak along its flight, not a round cannonball */const q=PJ(pr.x0+(pr.tx-pr.x0)*Math.max(0,f-.07),pr.y0+(pr.ty-pr.y0)*Math.max(0,f-.07),zz);ctx.lineCap='round';ctx.strokeStyle='rgba(255,214,130,.55)';ctx.lineWidth=3.4;ctx.beginPath();ctx.moveTo(q[0],q[1]);ctx.lineTo(p[0],p[1]);ctx.stroke();ctx.strokeStyle='#fff3cf';ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo((q[0]+p[0])/2,(q[1]+p[1])/2);ctx.lineTo(p[0],p[1]);ctx.stroke();ctx.lineCap='butt'}
  else if(pr.kind==='ball'){ctx.fillStyle='#1c1a18';ctx.beginPath();ctx.arc(p[0],p[1],3.2,0,7);ctx.fill()}
  else if(pr.kind==='shot'){const q=PJ(pr.x0+(pr.tx-pr.x0)*Math.max(0,f-.12),pr.y0+(pr.ty-pr.y0)*Math.max(0,f-.12),16);ctx.strokeStyle='rgba(255,236,170,.8)';ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(q[0],q[1]);ctx.lineTo(p[0],p[1]);ctx.stroke()}
  else{const f2=Math.min(1,f+.05);const q=PJ(pr.x0+(pr.tx-pr.x0)*f2,pr.y0+(pr.ty-pr.y0)*f2,16+Math.sin(f2*Math.PI)*arc);const a=Math.atan2(q[1]-p[1],q[0]-p[0]);ctx.strokeStyle='#4a3018';ctx.lineWidth=1.3;ctx.beginPath();ctx.moveTo(p[0],p[1]);ctx.lineTo(p[0]-Math.cos(a)*10,p[1]-Math.sin(a)*10);ctx.stroke();ctx.strokeStyle='#e8e0cc';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(p[0]-Math.cos(a)*8,p[1]-Math.sin(a)*8);ctx.lineTo(p[0]-Math.cos(a)*10.5,p[1]-Math.sin(a)*10.5);ctx.stroke();ctx.fillStyle='#b8b8c0';ctx.fillRect(p[0]-.8,p[1]-.8,1.6,1.6);if(f>=.97&&!pr._st&&Math.random()<.55){pr._st=1;const e=PJ(pr.tx+(Math.random()-.5)*.5,pr.ty+(Math.random()-.5)*.5,0);stickArrow(e[0],e[1],a)}}}
 for(const f of fx){const k=f.t/f.life,p=PJ(f.x,f.y,0);
  if(f.k==='ring'){ctx.strokeStyle=f.c;ctx.globalAlpha=1-k;ctx.lineWidth=2;const r=(1-k)*14+6;ctx.beginPath();ctx.ellipse(p[0],p[1],r,r*.5,0,0,7);ctx.stroke();ctx.globalAlpha=1}
  else if(f.k==='chute'){const a=1-f.t/f.life,py=p[1]-10-a*70;ctx.save();ctx.globalAlpha=Math.min(1,a*3+.15);ctx.strokeStyle='rgba(60,60,60,.7)';ctx.lineWidth=.6;ctx.beginPath();ctx.moveTo(p[0]-8,py);ctx.lineTo(p[0],py+13);ctx.lineTo(p[0]+8,py);ctx.stroke();ctx.fillStyle='#f1eee4';ctx.beginPath();ctx.ellipse(p[0],py,9,6,0,Math.PI,0);ctx.fill();ctx.fillStyle='rgba(120,130,110,.55)';ctx.beginPath();ctx.ellipse(p[0],py,9,6,0,Math.PI*1.33,Math.PI*1.66);ctx.fill();ctx.restore()}else if(f.k==='boom'){const s=f.s||1,py=p[1]-(f.air?26:0)-4,px=p[0];ctx.save();
   // soft smoke first (under the fire), rising and fading
   if(k>.12){const sa=.38*(1-k)*Math.min(1,(k-.12)/.15);for(let q=0;q<3;q++){const a=q*2.1+f.x*7,rr=(7+k*14)*s,sx=px+Math.cos(a)*rr*.6,sy=py-k*20*s+Math.sin(a)*rr*.25;const sg=ctx.createRadialGradient(sx,sy,0,sx,sy,rr);sg.addColorStop(0,'rgba(40,36,32,'+sa+')');sg.addColorStop(1,'rgba(40,36,32,0)');ctx.fillStyle=sg;ctx.beginPath();ctx.arc(sx,sy,rr,0,7);ctx.fill()}}
   // fireball: bright core, additive so it glows without hiding what is under it
   if(k<.7){const r=(8+Math.sqrt(k)*22)*s,fa=Math.pow(1-k/.7,1.4);ctx.globalCompositeOperation='lighter';const gr=ctx.createRadialGradient(px,py,0,px,py,r);gr.addColorStop(0,'rgba(255,250,215,'+fa+')');gr.addColorStop(.3,'rgba(255,190,70,'+fa*.9+')');gr.addColorStop(.65,'rgba(235,95,20,'+fa*.55+')');gr.addColorStop(1,'rgba(160,30,0,0)');ctx.fillStyle=gr;ctx.beginPath();ctx.arc(px,py,r,0,7);ctx.fill();
    if(k<.35){ctx.strokeStyle='rgba(255,225,140,'+(1-k/.35)+')';ctx.lineWidth=1.3;ctx.beginPath();for(let q=0;q<7;q++){const a=q*.9+f.y*5,r0=(6+k*30)*s,r1=(10+k*52)*s;ctx.moveTo(px+Math.cos(a)*r0,py+Math.sin(a)*r0*.6);ctx.lineTo(px+Math.cos(a)*r1,py+Math.sin(a)*r1*.6)}ctx.stroke()}}
   ctx.restore()}
  else if(f.k==='die'){ctx.globalAlpha=(1-k)*.85;ctx.fillStyle='#7a1515';ctx.beginPath();ctx.ellipse(p[0]+2,p[1],9,4,0,0,7);ctx.fill();ctx.fillStyle=f.c;ctx.beginPath();ctx.ellipse(p[0]-2,p[1]-2,7,3,0,0,7);ctx.fill();ctx.globalAlpha=1}
  else if(f.k==='smoke'){if(k<.12){ctx.fillStyle=`rgba(255,214,120,${1-k*8})`;ctx.beginPath();ctx.arc(p[0],p[1]-12,5*f.s+3,0,7);ctx.fill()}ctx.fillStyle=`rgba(226,222,212,${.55*(1-k)})`;for(let j=0;j<5;j++){ctx.beginPath();ctx.arc(p[0]+Math.cos(j*2.1)*k*f.s*16+k*6,p[1]-12+Math.sin(j*1.3)*k*f.s*7-k*22*f.s,(5+k*13)*f.s+2,0,7);ctx.fill()}}
  else if(f.k==='dust'){ctx.fillStyle=`rgba(120,105,85,${.6*(1-k)})`;for(let j=0;j<7;j++){ctx.beginPath();ctx.arc(p[0]+Math.cos(j)*k*f.s*22,p[1]+Math.sin(j*1.7)*k*f.s*10-k*20,8+k*14,0,7);ctx.fill()}}}
 DEBRIS();
 if(running){ctx.save();ctx.transform(HW,HH,-HW,HH,0,0);ctx.imageSmoothingEnabled=true;{const v=viewTiles();ctx.drawImage(fogCv,v[0],v[1],v[2],v[3],v[0],v[1],v[2],v[3])}ctx.restore()}
 NIGHT();WEATHER();WXSCREEN();GRADE();ED_OVERLAY();
 for(const id of sel){const e=ents.get(id);if(e)hpBar(e)}
 for(const u of units)if(!u.gar&&!selSet.has(u.id)&&u.hp<uMaxHp(u)&&(u.o===0||vis[(u.y|0)*W+(u.x|0)])&&S.t-(u.dmgT||-9)<4)hpBar(u);
 for(const b of blds)if(!selSet.has(b.id)&&b.built>=1&&b.hp<bMaxHp(b)&&S.t-(b.dmgT||-9)<5&&(b.o===0||vis[b.y*W+b.x]))hpBar(b);
 OVERLAYS(selSet);BIRDS();
 const sb=sel.length===1&&ents.get(sel[0]);if(sb&&sb.k==='b'&&sb.o===0&&sb.rally){const q=PJ(sb.rally.x,sb.rally.y,0);flagAt(q[0],q[1])}
 if(placing&&placing.tx!=null){const d=B[placing.type];const tiles=lineDrag(d)?wallLine(placing.ax??placing.tx,placing.ay??placing.ty,placing.tx,placing.ty):[[placing.tx,placing.ty]];
  /* v128: a dragged canal is judged the way it will be dug: from the water end, each piece touching the one before, stopping at the first gap */let cOk=null;if(d.canal&&tiles.length>1){cOk=new Map();let ts=tiles;if(!canPlace(placing.type,ts[0][0],ts[0][1],0,false))ts=ts.slice().reverse();let prev=0,cut=0;for(const [x,y] of ts){canalChain=prev;let ok=false;try{ok=!cut&&canPlace(placing.type,x,y,0,false)}finally{canalChain=0}if(!ok&&prev)cut=1;prev=ok?1:0;cOk.set(x+','+y,ok)}}
  tiles.sort((a,b)=>a[0]+a[1]-b[0]-b[1]);
  for(const [x,y] of tiles){const ok=cOk?cOk.get(x+','+y):canPlace(placing.type,x,y,0,false);if(placing.type==='airfield'){footprint(ctx,x+AIR_G.dx,y+AIR_G.dy,AIR_G.w,AIR_G.h);ctx.fillStyle=ok?'rgba(110,230,90,.22)':'rgba(240,70,50,.3)';ctx.fill();ctx.strokeStyle=ok?'#9cff7c':'#ff6a50';ctx.lineWidth=1.2;ctx.setLineDash([5,4]);ctx.stroke();ctx.setLineDash([])}footprint(ctx,x,y,d.w,d.h);ctx.fillStyle=ok?'rgba(110,230,90,.3)':'rgba(240,70,50,.4)';ctx.fill();ctx.strokeStyle=ok?'#9cff7c':'#ff6a50';ctx.lineWidth=1.5;ctx.stroke();
   ctx.globalAlpha=.6;if(d.road){const sp=placing.type==='rail'?railSprite(10):roadSprite(15),p=PJ(x,y,0);ctx.drawImage(sp,p[0]-sp.ox,p[1]-sp.oy,sp.w,sp.h)}else if(d.ttrap){ttDraw({built:1},PJ(x+.5,y+.5,0))}else if(d.flat){const sp=farmSprite(d.w,d.h,0,false),p=PJ(x,y,0);ctx.drawImage(sp,p[0]-sp.ox,p[1]-sp.oy,sp.w,sp.h)}else{const c=(d.gate&&gateSprite({type:placing.type,o:0,open:0}))||bSprite(placing.type,P[0].style,0,bTier(0)),p=PJ(x,y,0);ctx.drawImage(c,p[0]-c.ox,p[1]-c.oy,c.width/c.sc,c.height/c.sc)}ctx.globalAlpha=1}}
 ctx.setTransform(DPR,0,0,DPR,0,0);
 if(gest&&gest.type==='box'){const x=Math.min(gest.sx,gest.cx),y=Math.min(gest.sy,gest.cy),w=Math.abs(gest.cx-gest.sx),h=Math.abs(gest.cy-gest.sy);ctx.fillStyle='rgba(244,240,216,.12)';ctx.fillRect(x,y,w,h);ctx.strokeStyle='#f4f0d8';ctx.lineWidth=1.5;ctx.strokeRect(x+.5,y+.5,w,h)}}
function hpBar(e){let mx,x,y,w;if(e.k==='u'){if(e.gar)return;mx=uMaxHp(e);const p=PJ(e.x,e.y,0),tg=U[e.type].tag;w=tg==='cav'||tg==='sie'?30:22;x=p[0]-w/2;y=p[1]-(tg==='cav'?44:tg==='sie'?50:36)-airAlt(e)}
 else{mx=bMaxHp(e);const p=PJ(e.x+e.w/2,e.y+e.h/2,0);w=Math.min(72,e.w*22);x=p[0]-w/2;y=p[1]-(ZMX[e.type]||100)*.8}
 const f=clamp(e.hp/mx,0,1);ctx.fillStyle='rgba(0,0,0,.65)';ctx.fillRect(x-1,y-1,w+2,5);ctx.fillStyle=e.o===0?(f>.5?'#6fd25a':f>.25?'#e8c040':'#e85a3a'):'#e8483a';ctx.fillRect(x,y,w*f,3)}
function flagAt(x,y){ctx.strokeStyle='#2a1c10';ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x,y-20);ctx.stroke();ctx.fillStyle=PCOL[0];ctx.beginPath();ctx.moveTo(x,y-20);ctx.lineTo(x+12,y-16);ctx.lineTo(x,y-12);ctx.fill()}

/* ---------- minimap ---------- */
const mini=$('#mini');mini.width=288;mini.height=144;const mctx=mini.getContext('2d');const mcv=document.createElement('canvas');const mcx=mcv.getContext('2d');let mimg=null;
let pings=[];
const toMini=(x,y)=>{const a=144/W;return[(x-y)*a+144,(x+y)*a/2]};
function drawMini(){if(!mimg||mcv.width!==W){mcv.width=W;mcv.height=H;mimg=mcx.createImageData(W,H)}const d=mimg.data;for(let i=0;i<N;i++){const o=i*4;if(!explored[i]){d[o]=8;d[o+1]=6;d[o+2]=4;d[o+3]=255;continue}const t=resT[i];let c=ter[i]===1?(t===5?[90,140,190]:[44,92,150]):ter[i]===4?[122,112,104]:t===1?[38,82,34]:t===2?[230,190,50]:t===3?[160,158,150]:t===4?[190,80,100]:t===6?[96,88,84]:t===7?[160,120,70]:(S.biome==='desert'?[188,164,108]:S.biome==='snow'?[214,220,228]:[96,132,58]);if(!vis[i])c=c.map(v=>v*.55);d[o]=c[0];d[o+1]=c[1];d[o+2]=c[2];d[o+3]=255}
 mcx.putImageData(mimg,0,0);const mf=typeof mmF==='undefined'?0:mmF;if(mf===4){mcx.fillStyle='rgba(0,0,0,.45)';mcx.fillRect(0,0,W,H);for(let i=0;i<N;i++){const t=resT[i];if(!explored[i]||!t||t===1||t===5)continue;mcx.fillStyle=t===2?'#ffd84a':t===3?'#e8e6e0':t===4?'#ff7a9a':t===6?'#b8b0aa':'#ffb060';mcx.fillRect(i%W-.5,(i/W|0)-.5,2,2)}}
 for(const b of blds){if(mf===1||mf===4||(mf===3&&!isEnemy(0,b.o)))continue;if(b.o!==0&&!explored[b.y*W+b.x])continue;if(B[b.type].mine&&isEnemy(0,b.o)&&!(S&&S.spectate))continue;mcx.fillStyle=b.type==='field'?shade(PCOL[b.o],-.3):PCOL[b.o];mcx.fillRect(b.x,b.y,b.w,b.h)}
 for(const u of units){if(u.gar||mf===2||mf===4||(mf===3&&!isEnemy(0,u.o))||(mf===1&&!isMil(u)))continue;if(u.o!==0&&!vis[(u.y|0)*W+(u.x|0)])continue;if(u.o!==0&&isEnemy(0,u.o)&&camoOn(u)&&!(S&&S.spectate))continue;mcx.fillStyle=u.o===0?'#a9d0ff':'#ff9a8a';mcx.fillRect(Math.floor(u.x)-.5,Math.floor(u.y)-.5,1.6,1.6)}
 mctx.setTransform(1,0,0,1,0,0);mctx.clearRect(0,0,288,144);mctx.imageSmoothingEnabled=false;{const a=144/W;mctx.setTransform(a,a/2,-a,a/2,144,0)}mctx.drawImage(mcv,0,0);mctx.setTransform(1,0,0,1,0,0);
 const now=S?S.t:0;pings=pings.filter(p=>now-p.t<4);for(const p of pings){const m=toMini(p.x,p.y);mctx.strokeStyle='#ff4a3a';mctx.lineWidth=2.5;mctx.beginPath();mctx.arc(m[0],m[1],5+((now-p.t)*10)%12,0,7);mctx.stroke()}
 const cs=[toWorld(0,0),toWorld(VW,0),toWorld(VW,VH),toWorld(0,VH)].map(c=>toMini(c.x,c.y));mctx.strokeStyle='#fff';mctx.lineWidth=2;mctx.beginPath();mctx.moveTo(cs[0][0],cs[0][1]);for(const c of cs)mctx.lineTo(c[0],c[1]);mctx.closePath();mctx.stroke()}

