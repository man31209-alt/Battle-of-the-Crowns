/* ---------- visual polish: soft shadows, colour grade, shoreline foam ---------- */
let TT=0,_shd=null,_grade=null;
function SHD(){if(_shd)return _shd;const c=document.createElement('canvas');c.width=64;c.height=24;const g=c.getContext('2d');g.setTransform(1,0,0,24/64,0,0);
 const gr=g.createRadialGradient(30,30,2,34,34,32);gr.addColorStop(0,'rgba(8,10,4,.55)');gr.addColorStop(.5,'rgba(8,10,4,.32)');gr.addColorStop(1,'rgba(8,10,4,0)');g.fillStyle=gr;g.fillRect(0,0,64,64);return _shd=c}
/* directional sunlight shadow + contact AO; sun sits upper-left so the shade falls lower-right */
function sunShadow(g,px,py,rx,ry,a){if(typeof SETS!=='undefined'&&SETS.gfx===0)return;g.save();g.globalAlpha=a==null?.42:a;g.fillStyle='#0a1208';g.beginPath();g.ellipse(px+rx*.28,py+ry*.22,rx,ry,.18,0,7);g.fill();
 g.globalAlpha=(a==null?.42:a)*.55;g.beginPath();g.ellipse(px,py+1,rx*.72,ry*.62,0,0,7);g.fill();g.restore()}
function bldShadow(g,b){if(!b||b.built<.2)return;const d=B[b.type];if(!d||d.flat||d.road||d.wall)return;const c=PJ(b.x+b.w/2,b.y+b.h/2,0);const rx=(b.w+b.h)*HW*.42,ry=(b.w+b.h)*HH*.38;sunShadow(g,c[0],c[1]+2,rx,ry,.38*Math.min(1,b.built))}
function GRADE(){if(typeof SETS!=='undefined'&&SETS.gfx===0)return;if(!_grade||_grade.w!==VW||_grade.h!==VH){const c=document.createElement('canvas');const s=Math.min(1,480/Math.max(VW,VH));c.width=Math.ceil(VW*s);c.height=Math.ceil(VH*s);const g=c.getContext('2d');
  const lg=g.createLinearGradient(0,0,c.width*.4,c.height);lg.addColorStop(0,'rgba(255,240,200,.12)');lg.addColorStop(.6,'rgba(255,240,200,.03)');lg.addColorStop(1,'rgba(40,40,60,.05)');g.fillStyle=lg;g.fillRect(0,0,c.width,c.height);
  const rg=g.createRadialGradient(c.width/2,c.height*.48,Math.min(c.width,c.height)*.35,c.width/2,c.height/2,Math.max(c.width,c.height)*.75);rg.addColorStop(0,'rgba(0,0,0,0)');rg.addColorStop(1,'rgba(20,14,4,.16)');g.fillStyle=rg;g.fillRect(0,0,c.width,c.height);
  _grade=c;c.w=VW;c.h=VH}
 ctx.save();ctx.setTransform(DPR,0,0,DPR,0,0);ctx.drawImage(_grade,0,0,VW,VH);ctx.restore()}
let shoreM=null,shoreFor=null,shoreN=0;
function shoreDirty(){shoreFor=null}
function shoreMask(){if(shoreFor===ter&&shoreM&&shoreN===N)return shoreM;shoreFor=ter;shoreN=N;shoreM=new Uint8Array(N);for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const i=y*W+x;if(ter[i]!==1)continue;let m=0;if(ter[i-W]!==1)m|=1;if(ter[i+1]!==1)m|=2;if(ter[i+W]!==1)m|=4;if(ter[i-1]!==1)m|=8;shoreM[i]=m}return shoreM}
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
 const pal={temp:['rgba(18,40,8,.34)','rgba(190,225,120,.22)','rgba(60,90,30,.28)'],steppe:['rgba(60,50,10,.3)','rgba(240,230,150,.22)','rgba(110,100,40,.26)'],desert:['rgba(90,60,30,.22)','rgba(255,240,200,.22)','rgba(150,110,60,.2)'],snow:['rgba(120,140,170,.22)','rgba(255,255,255,.4)','rgba(170,185,205,.2)'],moon:['rgba(70,70,76,.28)','rgba(210,210,216,.22)','rgba(110,110,118,.24)'],mars:['rgba(90,40,24,.28)','rgba(230,160,110,.2)','rgba(140,70,44,.24)'],ice:['rgba(120,150,170,.24)','rgba(240,248,255,.36)','rgba(170,196,214,.22)']}[S.biome]||['rgba(18,40,8,.34)','rgba(190,225,120,.22)','rgba(60,90,30,.28)'];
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
