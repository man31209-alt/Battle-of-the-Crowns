/* ---------- visual polish: soft shadows, colour grade, shoreline foam ---------- */
let TT=0,_shd=null,_grade=null;
/* v137 natural look (SETS.look): cast shadows, a quieter ground and a warmer colour pass.
   Shadows: while SHON is set, every picture drawn on the main canvas first throws a dark, flattened copy of its own outline to the right, the way a low sun from the upper left would. */
let SHON=0,_shCtx=null,_shA=0;const _shSil=new WeakMap();
function lookNat(){return typeof SETS!=='undefined'&&SETS.look===1&&SETS.gfx!==0}
function shUnit(u){const d=U[u.type];return !((d.air&&!u.gnd)||u.gar||u.hid)}
function shSil(c){let s=_shSil.get(c);if(s)return s;const k=Math.min(1,112/Math.max(c.width,c.height,1));s=document.createElement('canvas');s.width=Math.max(2,Math.round(c.width*k));s.height=Math.max(2,Math.round(c.height*k));const g=s.getContext('2d');try{g.drawImage(c,0,0,s.width,s.height);g.globalCompositeOperation='source-in';g.fillStyle='#0a0914';g.fillRect(0,0,s.width,s.height)}catch(e){}_shSil.set(c,s);return s}
function shWrap(){_shA=lookNat()?.36*(1-.85*(typeof nightF==='function'?nightF():0)):0;if(_shCtx===ctx)return;_shCtx=ctx;const c=ctx,d0=c.drawImage;
 c.drawImage=function(im,x,y,w,h){if(SHON&&_shA>.02&&arguments.length===5&&im&&h>9&&w>4&&im.width>3){const yb=y+h*.93,kx=.95,ky=.4,a=c.globalAlpha;c.save();c.globalAlpha=a*_shA;c.transform(1,0,-kx,ky,yb*kx,yb*(1-ky));d0.call(c,shSil(im),x,y,w,h);c.restore()}return d0.apply(c,arguments)}}
function lookApply(){try{cv.style.filter=lookNat()?'contrast(1.07) saturate(.94) sepia(.06)':''}catch(e){}}
function SHD(){if(_shd)return _shd;const c=document.createElement('canvas');c.width=64;c.height=24;const g=c.getContext('2d');g.setTransform(1,0,0,24/64,0,0);
 const gr=g.createRadialGradient(32,32,2,32,32,32);gr.addColorStop(0,'rgba(10,8,4,.46)');gr.addColorStop(.55,'rgba(10,8,4,.3)');gr.addColorStop(1,'rgba(10,8,4,0)');g.fillStyle=gr;g.fillRect(0,0,64,64);return _shd=c}
function GRADE(){if(typeof SETS!=='undefined'&&SETS.gfx===0)return;if(!_grade||_grade.w!==VW||_grade.h!==VH){const c=document.createElement('canvas');const s=Math.min(1,480/Math.max(VW,VH));c.width=Math.ceil(VW*s);c.height=Math.ceil(VH*s);const g=c.getContext('2d');
  const lg=g.createLinearGradient(0,0,c.width*.4,c.height);lg.addColorStop(0,'rgba(255,240,200,.12)');lg.addColorStop(.6,'rgba(255,240,200,.03)');lg.addColorStop(1,'rgba(40,40,60,.05)');g.fillStyle=lg;g.fillRect(0,0,c.width,c.height);
  const rg=g.createRadialGradient(c.width/2,c.height*.48,Math.min(c.width,c.height)*.35,c.width/2,c.height/2,Math.max(c.width,c.height)*.75);rg.addColorStop(0,'rgba(0,0,0,0)');rg.addColorStop(1,'rgba(20,14,4,.16)');g.fillStyle=rg;g.fillRect(0,0,c.width,c.height);
  _grade=c;c.w=VW;c.h=VH}
 ctx.save();ctx.setTransform(DPR,0,0,DPR,0,0);ctx.drawImage(_grade,0,0,VW,VH);ctx.restore()}
let shoreM=null,shoreFor=null;
function shoreMask(){if(shoreFor===ter&&shoreM&&(S.t|0)%30!==0)return shoreM;shoreFor=ter;shoreM=new Uint8Array(N);for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const i=y*W+x;if(ter[i]!==1)continue;let m=0;if(ter[i-W]!==1)m|=1;if(ter[i+1]!==1)m|=2;if(ter[i+W]!==1)m|=4;if(ter[i-1]!==1)m|=8;shoreM[i]=m}return shoreM}
function SHOREFX(){if(!S||(typeof SETS!=='undefined'&&SETS.gfx===0))return;const m=shoreMask();const cs=[toWorld(0,0),toWorld(VW,0),toWorld(0,VH),toWorld(VW,VH)];
 const x0=Math.max(1,Math.floor(Math.min(...cs.map(c=>c.x)))),x1=Math.min(W-2,Math.ceil(Math.max(...cs.map(c=>c.x)))),y0=Math.max(1,Math.floor(Math.min(...cs.map(c=>c.y)))),y1=Math.min(H-2,Math.ceil(Math.max(...cs.map(c=>c.y))));if((x1-x0)*(y1-y0)>12000)return;
 const E=[[0,0,1,0,0,1],[1,0,1,1,-1,0],[0,1,1,1,0,-1],[0,0,0,1,1,0]];
 for(const pass of [0,1]){ctx.beginPath();for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const i=y*W+x,mm=m[i];if(!mm)continue;const h=(x*73856093^y*19349663)>>>0;
   const w=(Math.sin(TT*1.3+(h%50)*.2)+1)/2;const off=pass?.1+w*.22:.05+w*.08;
   for(let k=0;k<4;k++){if(!(mm&(1<<k)))continue;const e=E[k];const ax=x+e[0]+e[4]*off,ay=y+e[1]+e[5]*off,bx=x+e[2]+e[4]*off,by=y+e[3]+e[5]*off;const a=PJ(ax,ay,0),b=PJ(bx,by,0),c=PJ((ax+bx)/2+e[4]*.06,(ay+by)/2+e[5]*.06,0);ctx.moveTo(a[0],a[1]);ctx.quadraticCurveTo(c[0],c[1],b[0],b[1])}}
  ctx.strokeStyle=pass?`rgba(240,250,255,${.22+.1*Math.sin(TT*1.3)})`:'rgba(245,250,250,.55)';ctx.lineWidth=pass?1.2:2.2;ctx.stroke()}}

/* fine ground detail: a world-space texture of grass blades / sand grain, masked to land */
let gdC=null,gdP=null,gdBiome=null,landCv=null,landFor=null,landT=-1;
function landMaskCv(){if(landCv&&landFor===ter&&((S.t|0)%30!==1||landT===(S.t|0)))return landCv;landFor=ter;landT=S.t|0;landCv=landCv||document.createElement('canvas');landCv.width=W;landCv.height=H;const g=landCv.getContext('2d');const id=g.createImageData(W,H);
 for(let i=0;i<N;i++){const t=ter[i];id.data[i*4+3]=t===1||t===4?0:t===2?90:t===3?160:dirtM&&dirtM[i]?60:255}g.putImageData(id,0,0);return landCv}
function gdPattern(){if(gdP&&gdBiome===S.biome)return gdP;gdBiome=S.biome;const c=document.createElement('canvas');c.width=c.height=96;const g=c.getContext('2d');const R=mulberry(4242);
 const pal={temp:['rgba(18,40,8,.34)','rgba(190,225,120,.22)','rgba(60,90,30,.28)'],steppe:['rgba(60,50,10,.3)','rgba(240,230,150,.22)','rgba(110,100,40,.26)'],desert:['rgba(90,60,30,.22)','rgba(255,240,200,.22)','rgba(150,110,60,.2)'],snow:['rgba(120,140,170,.22)','rgba(255,255,255,.4)','rgba(170,185,205,.2)']}[S.biome]||['rgba(18,40,8,.34)','rgba(190,225,120,.22)','rgba(60,90,30,.28)'];
 const blades=S.biome==='temp'||S.biome==='steppe';for(let k=0;k<(blades?340:260);k++){const x=R()*96,y=R()*96;g.fillStyle=pal[k%3];if(blades){const h=1.6+R()*2.4,l=(R()-.5)*1.4;g.beginPath();g.moveTo(x,y+h);g.lineTo(x+l,y);g.lineTo(x+.9,y+h);g.fill()}else{const s=.6+R()*1.2;g.fillRect(x,y,s,s*.6)}}
 for(let k=0;k<4;k++)for(const dx of [-96,0,96])for(const dy of [-96,0,96]){}
 gdP=ctx.createPattern(c,'repeat');return gdP}
let gdK=null;
function GROUNDDETAIL(){if(typeof SETS!=='undefined'&&SETS.gfx<2||cam.z<.62)return;const z=cam.z;if(!gdC)gdC=document.createElement('canvas');const sc=Math.min(DPR,2),M=160;
 const need=!gdK||gdK.z!==z||gdK.vw!==VW||gdK.vh!==VH||gdK.ter!==ter||Math.abs(cam.x-gdK.x)*z>M*.8||Math.abs(cam.y-gdK.y)*z>M*.8||(S.t|0)%30===1&&gdK.t!==(S.t|0);
 if(need){const cw=Math.ceil((VW+2*M)*sc),ch=Math.ceil((VH+2*M)*sc);if(gdC.width!==cw||gdC.height!==ch){gdC.width=cw;gdC.height=ch}const ox=cam.x-M/z,oy=cam.y-M/z;
  const g=gdC.getContext('2d');g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';g.clearRect(0,0,cw,ch);g.setTransform(sc*z,0,0,sc*z,-ox*z*sc,-oy*z*sc);g.fillStyle=gdPattern();g.fillRect(ox,oy,(VW+2*M)/z,(VH+2*M)/z);
  g.globalCompositeOperation='destination-in';g.imageSmoothingEnabled=true;g.save();g.transform(HW,HH,-HW,HH,0,0);g.drawImage(landMaskCv(),0,0);g.restore();g.globalCompositeOperation='source-over';gdK={z,vw:VW,vh:VH,ter,x:cam.x,y:cam.y,ox,oy,t:S.t|0}}
 ctx.save();ctx.globalAlpha=clamp((z-.62)/.4,0,1);ctx.drawImage(gdC,gdK.ox,gdK.oy,gdC.width/(sc*z),gdC.height/(sc*z));ctx.restore()}
