
/* ---------- ground detail, smoke and birds ---------- */
const decoCache={};let dirtM=null;
function decoSet(){const key=S.biome;if(decoCache[key])return decoCache[key];
 const mk=(w,h,f)=>{const c=document.createElement('canvas');c.width=w*3;c.height=h*3;const g=c.getContext('2d');g.scale(3,3);g.lineCap='round';g.lineJoin='round';f(g,w,h);c.w=w;c.h=h;return c};
 const bm=S.biome;const grassC=bm==='desert'?['#a89058','#8a7440','#c4aa6a']:bm==='snow'?['#8a9a7a','#6a7a5e','#f4f6fa']:bm==='steppe'?['#b4ac5a','#8e8a3e','#d0c878']:['#4f8a2e','#3a6e22','#78b048'];
 const tuft=v=>mk(20,16,(g,w,h)=>{g.fillStyle='rgba(0,0,0,.18)';g.beginPath();g.ellipse(10,14,7,2,0,0,7);g.fill();const r=mulberry(50+v);
  for(let k=0;k<9;k++){const x=4+r()*12,lean=(r()-.5)*7,ht=5+r()*(bm==='steppe'||bm==='desert'?8:7);g.strokeStyle=grassC[k%3];g.lineWidth=1.1;g.beginPath();g.moveTo(x,14);g.quadraticCurveTo(x+lean*.3,14-ht*.6,x+lean,14-ht);g.stroke()}});
 const flowers=v=>mk(20,14,(g)=>{const r=mulberry(80+v);const col=[['#f4f0e6','#f0d040'],['#d860a0','#f8e0f0'],['#f0c030','#c07018'],['#7aa0f0','#f8f8ff']][v%4];
  for(let k=0;k<6;k++){const x=3+r()*14,y=5+r()*7;g.strokeStyle='#3f7a2a';g.lineWidth=.8;g.beginPath();g.moveTo(x,y+2.5);g.lineTo(x,y+.5);g.stroke();g.fillStyle=col[0];for(let p=0;p<5;p++){const a=p/5*6.28;g.beginPath();g.arc(x+Math.cos(a)*1.1,y+Math.sin(a)*.7,.8,0,7);g.fill()}g.fillStyle=col[1];g.beginPath();g.arc(x,y,.55,0,7);g.fill()}});
 const pebbles=v=>mk(18,10,(g)=>{const r=mulberry(110+v);const base=bm==='desert'?[170,130,90]:bm==='snow'?[120,120,128]:[130,124,112];
  for(let k=0;k<4+v;k++){const x=3+r()*12,y=3+r()*5,s=1+r()*2;const sh=r()*30;g.fillStyle='rgba(0,0,0,.2)';g.beginPath();g.ellipse(x+.5,y+1,s*1.2,s*.6,0,0,7);g.fill();g.fillStyle=`rgb(${base[0]+sh},${base[1]+sh},${base[2]+sh})`;g.beginPath();g.ellipse(x,y,s*1.1,s*.7,0,0,7);g.fill();g.fillStyle='rgba(255,255,255,.35)';g.beginPath();g.ellipse(x-s*.3,y-s*.25,s*.4,s*.25,0,0,7);g.fill()}});
 const bush=v=>mk(22,18,(g)=>{g.fillStyle='rgba(0,0,0,.22)';g.beginPath();g.ellipse(11,15,8,2.6,0,0,7);g.fill();const r=mulberry(140+v);
  const cs=bm==='desert'||bm==='steppe'?['#8a7c3c','#6e6230','#a89850']:bm==='snow'?['#4e6a4a','#3a5238','#f2f4f8']:['#3f7428','#2e5a1e','#5e9a3a'];
  for(let k=0;k<7;k++){const x=5+r()*12,y=7+r()*7,s=2.4+r()*2;g.fillStyle=cs[k%2];g.beginPath();g.arc(x,y,s,0,7);g.fill()}g.fillStyle=cs[2];for(let k=0;k<4;k++){g.beginPath();g.arc(6+r()*10,6+r()*4,1.5,0,7);g.fill()}});
 const mush=v=>mk(14,10,(g)=>{for(let k=0;k<3;k++){const x=3+k*4,y=7-(k%2);g.fillStyle='#efe6d0';g.fillRect(x-.5,y-2,1.2,3);g.fillStyle=v%2?'#c03028':'#a07850';g.beginPath();g.ellipse(x,y-2,2,1.3,0,Math.PI,0);g.fill();if(v%2){g.fillStyle='#fff';g.fillRect(x-.8,y-3,.6,.6)}}});
 const reeds=v=>mk(18,22,(g)=>{const r=mulberry(170+v);for(let k=0;k<8;k++){const x=4+r()*10,ht=10+r()*9,lean=(r()-.5)*4;g.strokeStyle=k%2?'#6a8a3a':'#8aa04a';g.lineWidth=1;g.beginPath();g.moveTo(x,20);g.quadraticCurveTo(x+lean*.4,20-ht*.6,x+lean,20-ht);g.stroke();if(k%3===0){g.fillStyle='#6a4020';g.beginPath();g.ellipse(x+lean*.9,20-ht+2,.9,2.2,0,0,7);g.fill()}}
  g.strokeStyle='rgba(220,240,255,.35)';g.lineWidth=.7;g.beginPath();g.ellipse(9,20,7,1.6,0,0,7);g.stroke()});
 const lily=v=>mk(20,10,(g)=>{const r=mulberry(200+v);for(let k=0;k<3;k++){const x=4+r()*12,y=3+r()*4,s=2.2+r();g.fillStyle=k%2?'#3e7a30':'#4e8e38';g.beginPath();g.ellipse(x,y,s,s*.55,0,.4,6.0);g.lineTo(x,y);g.fill()}if(v%2){g.fillStyle='#f6e8f0';g.beginPath();g.arc(10,4.5,1.1,0,7);g.fill();g.fillStyle='#f0c040';g.beginPath();g.arc(10,4.5,.4,0,7);g.fill()}});
 const shells=v=>mk(16,8,(g)=>{const r=mulberry(230+v);if(v%2){g.strokeStyle='#8a6a48';g.lineWidth=1.6;g.beginPath();g.moveTo(2,5);g.lineTo(13,3);g.stroke();g.strokeStyle='#6a4e34';g.lineWidth=.6;g.beginPath();g.moveTo(5,4.6);g.lineTo(7,2.4);g.stroke()}else for(let k=0;k<4;k++){g.fillStyle=['#f4e8dc','#e8c8b0','#fff4ea'][k%3];g.beginPath();g.arc(3+r()*10,2+r()*4,.9,0,7);g.fill()}});
 const scree=v=>{const c=pebbles(v+3);return c};
 const cracks=v=>mk(20,10,(g)=>{const r=mulberry(260+v);g.strokeStyle='rgba(120,90,50,.45)';g.lineWidth=.7;for(let k=0;k<3;k++){let x=3+r()*14,y=2+r()*6;g.beginPath();g.moveTo(x,y);for(let j=0;j<3;j++){x+=(r()-.5)*7;y+=(r()-.5)*3;g.lineTo(x,y)}g.stroke()}});
 const set={tuft:[0,1,2,3].map(tuft),flowers:[0,1,2,3].map(flowers),pebbles:[0,1,2].map(pebbles),bush:[0,1,2].map(bush),mush:[0,1].map(mush),reeds:[0,1,2].map(reeds),lily:[0,1].map(lily),shells:[0,1].map(shells),scree:[0,1,2].map(scree),cracks:[0,1].map(cracks)};
 decoCache[key]=set;return set}
function decoFor(i,x,y,h){const t=ter[i];if(resT[i]&&resT[i]!==5)return null;if(t===4)return null;if(occ[i]||(stripM&&stripM[i]))return null;const r=h%100;
 const nearT=(tv)=>{for(let k=0;k<4;k++){const xx=x+DX[k],yy=y+DY[k];if(xx>=0&&yy>=0&&xx<W&&yy<H&&ter[yy*W+xx]===tv)return true}return false};
 if(t===1){if(resT[i])return null;if(S.biome!=='temp'||!nearT(3)&&!nearT(0))return null;return r<10?'lily':r<22?'reeds':null}
 if(t===2)return r<55?'reeds':null;
 if(nearT(4))return r<70?'scree':null;
 if(t===3)return r<22?'shells':null;
 if(dirtM&&dirtM[i])return r<14?'pebbles':null;
 if(S.space&&wAt(x,y)>0)return r<16?'pebbles':null;/* v131: nothing grows on the Moon or Mars */
 const b=S.biome;
 if(b==='desert')return r<18?'pebbles':r<30?'tuft':r<38?'bush':r<46?'cracks':null;
 if(b==='snow')return r<14?'tuft':r<24?'pebbles':r<30?'bush':null;
 if(b==='steppe')return r<40?'tuft':r<46?'pebbles':r<52?'bush':r<56?'flowers':null;
 return r<22?'tuft':r<32?'flowers':r<42?'pebbles':r<47?'bush':r<49?'mush':null}
function DETAIL(x0,x1,y0,y1,cull,showAll){if(cam.z<.4||(typeof SETS!=='undefined'&&SETS.gfx===0))return;const set=decoSet();
 for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const i=y*W+x;if(!(showAll||explored[i]))continue;const h=((x*92837111)^(y*689287499)^S.seed)>>>0;const k=decoFor(i,x,y,h);if(!k)continue;
  const arr=set[k],sp=arr[(h>>>8)%arr.length];const ox=((h>>>12)%100)/100*.6+.2,oy=((h>>>18)%100)/100*.6+.2;const p=PJ(x+ox,y+oy,0);if(!cull(p[0],p[1],30))continue;ctx.drawImage(sp,p[0]-sp.w/2,p[1]-sp.h+2,sp.w,sp.h)}}
/* chimney smoke */
const SMOKE={tc:[[.35,-.62],[ -.2,-.7]],house:[[.18,-.8]],blacksmith:[[.2,-.75]],farmstead:[[.2,-.7]],storehouse:[[.1,-.7]],castle:[[.25,-.8]]};
function SMOKEFX(cull){if(SETS.gfx===0)return;const t=performance.now()/1000;ctx.save();
 for(const b of blds){const sm=SMOKE[b.type];if(!sm||b.built<1)continue;if(!vis[(b.y+1)*W+b.x+1]&&b.o!==0)continue;const c=PJ(b.x+b.w/2,b.y+b.h/2,0);if(!cull(c[0],c[1],140))continue;const zm=ZMX[b.type]||100;
  for(let s=0;s<sm.length;s++){const bx=c[0]+sm[s][0]*b.w*16,by=c[1]+sm[s][1]*zm;for(let k=0;k<5;k++){const ph=((t*.35+k/5+b.id*.13+s*.3)%1);const yy=by-ph*34,xx=bx+Math.sin(ph*4+b.id)*4+ph*10;ctx.globalAlpha=(1-ph)*.5*(ph<.1?ph*10:1);ctx.fillStyle=ph<.3?'#e4e0d8':'#c4c0b8';ctx.beginPath();ctx.arc(xx,yy,3+ph*8,0,7);ctx.fill()}}}
 ctx.restore()}
/* birds */
let flock=null;
function BIRDS(){if(!S||!running||SETS.gfx===0)return;const t=performance.now()/1000;const vw=VW/cam.z,vh=VH/cam.z;
 if(!flock||flock.x>cam.x+vw+200||flock.x<cam.x-400||flock.y<cam.y-400||flock.y>cam.y+vh+300){if(flock&&t<flock.next)return;const dir=Math.random()<.5?1:-1;
  flock={x:dir>0?cam.x-150:cam.x+vw+150,y:cam.y+vh*(.15+Math.random()*.5),vx:dir*(40+Math.random()*25),vy:(Math.random()-.5)*12,n:3+((Math.random()*5)|0),t0:t,last:t,next:t+12+Math.random()*25};flock.next=t+12+Math.random()*25}
 const dt=Math.min(.1,t-flock.last);flock.last=t;flock.x+=flock.vx*dt;flock.y+=flock.vy*dt;
 for(let k=0;k<flock.n;k++){const row=Math.ceil(k/2),side=k%2?1:-1;const bx=flock.x-Math.sign(flock.vx)*row*14,by=flock.y+side*row*9;const flap=Math.sin(t*9+k*1.7)*3.2;
  ctx.fillStyle='rgba(0,0,0,.12)';ctx.beginPath();ctx.ellipse(bx+20,by+70,3.5,1.3,0,0,7);ctx.fill();
  ctx.strokeStyle='#2a2622';ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(bx-5,by-flap);ctx.quadraticCurveTo(bx-2,by-1,bx,by);ctx.quadraticCurveTo(bx+2,by-1,bx+5,by-flap);ctx.stroke()}}
