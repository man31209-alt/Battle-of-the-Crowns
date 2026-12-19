
/* ---------- map generation ---------- */
const MAPS={mainland:{n:'Mainland',d:'Open land, forests and ponds.',biome:'temp'},rivers:{n:'Rivers',d:'Rivers split the land. Cross at the fords.',biome:'temp'},lakes:{n:'Great Lake',d:'A big lake in the middle. Fish and warships.',biome:'temp'},
 coast:{n:'Coastline',d:'A sea along one side of the map.',biome:'temp'},highlands:{n:'Highlands',d:'Thick forests, narrow clearings, rich in stone.',biome:'temp'},desert:{n:'Desert Oasis',d:'Sand, palm oases and lots of gold.',biome:'desert'},nordic:{n:'Nordic Fjords',d:'Snowy pine forests and cold fjords.',biome:'snow'},
 mediterranean:{n:'Inland Sea',d:'A great sea in the middle. Every kingdom has a shore.',biome:'temp'},blackforest:{n:'Black Forest',d:'Endless woods with a few paths cut through. Wood for days.',biome:'temp'},
 steppe:{n:'Steppe',d:'Wide dry grassland. Few trees, big herds, extra gold.',biome:'steppe'},jungle:{n:'Jungle',d:'Thick forest nearly everywhere, with rivers, narrow trails and hidden clearings full of gold and stone.',biome:'temp'},frozen:{n:'Frozen North',d:'Snow all year and many lakes, frozen hard except in summer. Little to gather, plenty to hunt.',biome:'snow'},volcano:{n:'Volcano',d:'A live volcano in the middle, ringed with gold, stone and iron. Now and then it erupts.',biome:'temp'},goldrush:{n:'Gold Rush',d:'A huge gold field in the middle. Fight for it.',biome:'temp'},
 fortress:{n:'Fortress',d:'Everyone starts behind stone walls with towers.',biome:'temp'},mountainpass:{n:'Mountain Pass',d:'Rock ridges you cannot cross. Hold the passes.',biome:'temp'},
 canyon:{n:'Red Canyon',d:'Desert mesas and narrow canyons.',biome:'desert'},marsh:{n:'Marshlands',d:'Shallow bogs, reeds and ponds full of fish.',biome:'temp'},
 alpine:{n:'Alpine Valley',d:'Snowy peaks ring a green valley. Rich in stone.',biome:'snow'},islands:{n:'Islands',d:'Each kingdom on its own island, linked by shallow sandbars.',biome:'temp'},fourcorners:{n:'Four Corners',d:'Four islands, one in each corner, each with its own resources. Deep water all around and no shallows: every expedition goes by boat.',biome:'temp'}};
const MKEYS=Object.keys(MAPS);
const SIZES={s:160,m:216,l:276,/* the sizes before v124, still used by missions */s0:96,m0:128,l0:160};const FC=[[.2,.2],[.8,.8],[.8,.2],[.2,.8]];
function makeNoise(seed){const r=mulberry(seed),G=64,g=new Float32Array(G*G);for(let i=0;i<G*G;i++)g[i]=r();const s=t=>t*t*(3-2*t);
 return(x,y)=>{const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi;const a=g[(yi&63)*G+(xi&63)],b=g[(yi&63)*G+((xi+1)&63)],c=g[((yi+1)&63)*G+(xi&63)],d=g[((yi+1)&63)*G+((xi+1)&63)];const u=s(xf),v=s(yf);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v}}
function setRes(x,y,t){if(x<1||y<1||x>=W-1||y>=H-1)return false;const i=y*W+x;if(ter[i]===4)return false;if(t!==5&&ter[i]===1)return false;if(t===5&&ter[i]!==1)return false;resT[i]=t;resA[i]=RAMT[t];block[i]=1;return true}
function clearRes(i){resT[i]=0;resA[i]=0;if(block[i]===1)block[i]=0}
function genMap(seed,type,size,np){if(type&&type.startsWith('custom:'))return customGen(type.slice(7),np,seed);alloc(SIZES[size]||128,SIZES[size]||128);rnd=mulberry(seed);const mt=MAPS[type];S.biome=mt.biome;
 const n1=makeNoise(seed+7),n2=makeNoise(seed+11),n3=makeNoise(seed+23);const C=W/2;
 /* v133: maps made in p5b_maps2.js hang their own steps on this generator (M2), and three setup switches bend any map (MO) */const M2=typeof MAP2!=='undefined'&&MAP2[type]||null,MO=(S&&S.opts)||{},WS={dry:.6,wet:1.3}[MO.mwater]||1,X={np,seed,type,rnd,n1,n2,n3,C};
 let TT=1;const water=(x,y)=>{if(x>=0&&y>=0&&x<W&&y<H)ter[y*W+x]=TT};const blobT=(cx,cy,r,rough,t)=>{TT=t;blobW(cx,cy,r,rough);TT=1};
 const blobW=(cx,cy,r,rough)=>{if(TT===1)r*=WS;for(let y=Math.floor(cy-r-3);y<=cy+r+3;y++)for(let x=Math.floor(cx-r-3);x<=cx+r+3;x++){const d=Math.hypot(x-cx,y-cy)+(n3(x/4,y/4)-.5)*rough;if(d<r)water(x,y)}};
 const river=(ax,ay,bx,by,w)=>{if(TT===1)w=Math.max(1.3,w*WS);const pts=[];const L=Math.hypot(bx-ax,by-ay);const nx=-(by-ay)/L,ny=(bx-ax)/L;const ph=rnd()*9;for(let k=0;k<=L;k+=.5){const t=k/L;const wob=Math.sin(t*6.2+ph)*W*.05+(n2(t*5,ph)-.5)*W*.06;pts.push([ax+(bx-ax)*t+nx*wob,ay+(by-ay)*t+ny*wob])}
  for(const [px,py] of pts){const ww=w+(n3(px/6,py/6)-.5)*1.2;for(let y=Math.floor(py-ww);y<=py+ww;y++)for(let x=Math.floor(px-ww);x<=px+ww;x++)if(Math.hypot(x+.5-px,y+.5-py)<ww)water(x,y)}
  const fords=TT===4?2:Math.max(3,Math.round(L/20));for(let f=0;f<fords;f++){const t=(f+.5)/fords+(rnd()-.5)*.05;const p=pts[Math.floor(t*(pts.length-1))];for(let y=Math.floor(p[1]-w-3);y<=p[1]+w+3;y++)for(let x=Math.floor(p[0]-w-3);x<=p[0]+w+3;x++){if(x<0||y<0||x>=W||y>=H)continue;const i=y*W+x;if(ter[i]===TT&&Math.hypot(x+.5-p[0],y+.5-p[1])<w+2.6)ter[i]=TT===1?2:0}}};const ridge=(ax,ay,bx,by,w)=>{TT=4;river(ax,ay,bx,by,w);TT=1};
 Object.assign(X,{blobW,blobT,river,ridge,water});
 if(M2&&M2.ter)M2.ter(X);
 else if(type==='rivers'){if(np<=2||rnd()<.5){const a=rnd()<.5;a?river(-2,W*(.3+rnd()*.4),W+2,W*(.3+rnd()*.4),2.2):river(W*(.3+rnd()*.4),-2,W*(.3+rnd()*.4),W+2,2.2)}else{river(-2,W*.5,W+2,W*.5,2);river(W*.5,-2,W*.5,W+2,2)}}
 else if(type==='lakes'){blobW(C,C,W*.15,6);for(let k=0;k<3;k++){const a=rnd()*6.28,r=W*.3;blobW(C+Math.cos(a)*r,C+Math.sin(a)*r,3+rnd()*2,3)}}
 else if(type==='coast'||type==='nordic'){const side=ri(4);const depth=W*(type==='nordic'?.14:.2);for(let y=0;y<H;y++)for(let x=0;x<W;x++){const v=[x,y,W-1-x,H-1-y][side];const lim=depth+(n1(x/8,y/8)-.5)*W*.12+(type==='nordic'?Math.sin((side%2?x:y)/W*18)*W*.05:0);if(v<lim)ter[y*W+x]=1}
  if(type==='nordic')for(let k=0;k<3;k++)blobW(W*(.25+rnd()*.5),H*(.25+rnd()*.5),2.5+rnd()*2,3)}
 else if(type==='mediterranean'){blobW(C,C,W*.2,12);for(let k=0;k<2;k++)blobT(C+(rnd()-.5)*W*.12,C+(rnd()-.5)*W*.12,2+rnd()*2,2,0)}
 else if(type==='islands'||type==='fourcorners'){for(let y=0;y<H;y++)for(let x=0;x<W;x++)ter[y*W+x]=1;if(type==='fourcorners')for(const [fx,fy] of FC)blobT(W*fx,H*fy,W*.24,7,0)}
 else if(type==='marsh'){for(let k=0;k<Math.round(W*W/700);k++)blobT(W*(.06+rnd()*.88),H*(.06+rnd()*.88),1.5+rnd()*3.5,3,2);for(let k=0;k<Math.round(W*W/2200);k++)blobW(W*(.1+rnd()*.8),H*(.1+rnd()*.8),2+rnd()*2.5,3)}
 else if(type==='canyon'){for(let k=0;k<Math.round(W*W/500);k++)blobT(W*(.04+rnd()*.92),H*(.04+rnd()*.92),2.5+rnd()*4.5,6,4);for(let k=0;k<2;k++)blobW(W*(.25+rnd()*.5),H*(.25+rnd()*.5),2+rnd()*1.5,2)}
 else if(type==='alpine'){for(let y=0;y<H;y++)for(let x=0;x<W;x++){const d=Math.hypot(x-C,y-C)/(W*.5)+(n1(x/7,y/7)-.5)*.35;if(d>.93)ter[y*W+x]=4}for(let k=0;k<Math.round(W*W/2500);k++)blobT(W*(.12+rnd()*.76),H*(.12+rnd()*.76),1.5+rnd()*2,4,4);blobW(C,C,3+rnd()*2,3)}
 else if(type==='jungle'){river(-2,W*(.25+rnd()*.5),W+2,W*(.25+rnd()*.5),1.8);if(rnd()<.6)river(W*(.25+rnd()*.5),-2,W*(.25+rnd()*.5),W+2,1.6);for(let k=0;k<Math.round(W*W/5000);k++)blobW(W*(.12+rnd()*.76),H*(.12+rnd()*.76),2+rnd()*2,3)}
 else if(type==='frozen'){for(let k=0;k<Math.round(W*W/1500);k++)blobW(W*(.08+rnd()*.84),H*(.08+rnd()*.84),2.5+rnd()*4.5,4)}
 else if(type==='volcano'){blobT(C,C,Math.max(4,W*.055),2,4);for(let k=0;k<2;k++){const a=rnd()*6.28;blobW(C+Math.cos(a)*W*.3,C+Math.sin(a)*W*.3,2.5+rnd()*2,3)}}
 else if(type==='steppe'){for(let k=0;k<2;k++)blobW(W*(.2+rnd()*.6),H*(.2+rnd()*.6),2.5+rnd()*2,3)}
 else if(type==='desert'){for(let k=0;k<Math.round(W*W/2600);k++)blobW(W*(.12+rnd()*.76),H*(.12+rnd()*.76),2.2+rnd()*2.8,3)}
 else{const n=type==='highlands'?2:Math.round(W*W/3000);for(let k=0;k<n;k++)blobW(W*(.12+rnd()*.76),H*(.12+rnd()*.76),2.5+rnd()*2.5,3)}
 if(WS>1&&!(M2&&M2.sea)&&type!=='islands'&&type!=='fourcorners')for(let k=0;k<Math.round(W*W/3500);k++){const px=W*(.1+rnd()*.8),py=H*(.1+rnd()*.8);/* never over the volcano */if(type==='volcano'&&Math.hypot(px-C,py-C)<W*.055+7)continue;blobW(px,py,1.6+rnd()*1.8,3)}
 // start positions spread around the map, nudged onto dry land
 const starts=[];const off=rnd()*6.28;const rad=W*(M2&&M2.rad||(type==='alpine'?.28:type==='mediterranean'?.36:np<=2?.34:.33));
 if(type==='fourcorners'){const ord=np===2?[0,1]:[0,2,1,3];for(let k=0;k<np;k++){const c=FC[ord[k]];starts.push([Math.round(W*c[0]-2),Math.round(H*c[1]-2)])}}
 else for(let k=0;k<np;k++){const a=off+k/np*Math.PI*2;let bx=C+Math.cos(a)*rad-2,by=C+Math.sin(a)*rad-2;if(M2&&M2.want){const q=M2.want(k,np,X,a);bx=q[0]-2;by=q[1]-2}let best=null,bs=1e9;
  for(let r=0;r<W*.3&&!best;r+=1)for(let j=0;j<24;j++){const aa=j/24*6.28;const x=Math.round(bx+Math.cos(aa)*r),y=Math.round(by+Math.sin(aa)*r);if(x<10||y<10||x>W-14||y>H-14)continue;let ok=true;
   for(let yy=y-7;yy<y+11&&ok;yy++)for(let xx=x-7;xx<x+11;xx++){if(xx<0||yy<0||xx>=W||yy>=H||ter[yy*W+xx]===1||ter[yy*W+xx]===4){ok=false;break}}
   if(ok&&starts.every(s=>Math.hypot(s[0]-x,s[1]-y)>W*(M2&&M2.sep||.3))){const sc=r;if(sc<bs){bs=sc;best=[x,y]}}}
  if(!best){best=[Math.round(clamp(bx,10,W-14)),Math.round(clamp(by,10,H-14))];for(let yy=best[1]-6;yy<best[1]+10;yy++)for(let xx=best[0]-6;xx<best[0]+10;xx++)if(xx>=0&&yy>=0&&xx<W&&yy<H)ter[yy*W+xx]=0}
  starts.push(best)}
 if(type==='islands'){const r0=W*(np<=2?.2:np===3?.17:.15);for(const s of starts)blobT(s[0]+2,s[1]+2,r0,8,0);for(let k=0;k<starts.length&&starts.length>1;k++){const a=starts[k],b=starts[(k+1)%starts.length];if(starts.length===2&&k===1)break;const L=Math.hypot(b[0]-a[0],b[1]-a[1]);for(let t=0;t<=L;t+=.5){const px=a[0]+2+(b[0]-a[0])*t/L,py=a[1]+2+(b[1]-a[1])*t/L+Math.sin(t/L*Math.PI)*W*.04;for(let y=Math.floor(py-2);y<=py+2;y++)for(let x=Math.floor(px-2);x<=px+2;x++)if(x>=0&&y>=0&&x<W&&y<H&&ter[y*W+x]===1&&Math.hypot(x+.5-px,y+.5-py)<2.2)ter[y*W+x]=2}}for(let k=0;k<Math.max(2,np);k++){const a=rnd()*6.28;blobT(C+Math.cos(a)*W*.08,C+Math.sin(a)*W*.08,3+rnd()*2,3,0)}}
 const nearStart=(x,y,r)=>starts.some(s=>Math.hypot(x-(s[0]+2),y-(s[1]+2))<r);X.starts=starts;X.nearStart=nearStart;X.off=off;if(M2&&M2.post)M2.post(X);

 {const amp={highlands:1.15,alpine:1.1,mountainpass:1,canyon:.95,mainland:.7,desert:.65,steppe:.6,fortress:.6,goldrush:.6,volcano:.6,jungle:.5,frozen:.5,rivers:.55,lakes:.55,blackforest:.6,nordic:.6,coast:.45,mediterranean:.45,islands:.35,marsh:0}[type];const A=M2&&M2.amp!=null?M2.amp:amp==null?.5:amp;const h1=makeNoise(seed+101),h2=makeNoise(seed+113);
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(ter[i]===1||ter[i]===2||ter[i]===3){elevL[i]=0;continue}const v=h1(x/26+40,y/26+40)*.75+h2(x/10,y/10)*.25;elevL[i]=Math.max(0,Math.min(2,Math.floor((v-.42)*A*6.5)))}
  for(const s of starts){const L=elevL[(s[1]+2)*W+s[0]+2];for(let y=Math.max(0,s[1]-9);y<Math.min(H,s[1]+13);y++)for(let x=Math.max(0,s[0]-9);x<Math.min(W,s[0]+13);x++){const i=y*W+x;if(ter[i]!==1&&ter[i]!==2&&ter[i]!==3&&Math.hypot(x-s[0]-2,y-s[1]-2)<11)elevL[i]=L}}
  if(type==='highlands'||type==='alpine'||type==='canyon'||type==='mountainpass'||type==='mainland'||type==='desert'||(M2&&M2.cliff)){const cn=makeNoise(seed+127),lim=type==='mainland'||type==='desert'?.66:.56;
   for(let y=2;y<H-2;y++)for(let x=2;x<W-2;x++){const i=y*W+x;if(ter[i]!==0||!elevL[i])continue;let edge=false;for(let k=0;k<4;k++){const j=(y+DY[k])*W+x+DX[k];if(elevL[j]<elevL[i]&&ter[j]!==1)edge=true}
    if(!edge||cn(x/6,y/6)<lim)continue;if(starts.some(s=>Math.hypot(x-s[0]-2,y-s[1]-2)<14))continue;ter[i]=4;cliffM[i]=1;resT[i]=0;resA[i]=0;block[i]=0}}}
 if(M2&&M2.elev)M2.elev(X);
 if(type==='mountainpass'){const ang=starts.map(s=>Math.atan2(s[1]+2-C,s[0]+2-C)).sort((a,b)=>a-b);const mids=[];for(let k=0;k<ang.length;k++){let a=ang[k],b=k+1<ang.length?ang[k+1]:ang[0]+6.283;mids.push((a+b)/2)}
  if(np===2)mids.push(...mids.map(a=>a+.6));for(const a of mids)ridge(C+Math.cos(a)*W*.1,C+Math.sin(a)*W*.1,C+Math.cos(a)*W*.64,C+Math.sin(a)*W*.64,2.6);
  for(let k=0,g=0;k<Math.round(W*W/3000)&&g<400;g++){const x=W*(.08+rnd()*.84),y=H*(.08+rnd()*.84);if(nearStart(x,y,15))continue;blobT(x,y,1.5+rnd()*2.5,4,4);k++}
  for(const s of starts)for(let y=s[1]-9;y<s[1]+13;y++)for(let x=s[0]-9;x<s[0]+13;x++)if(x>=0&&y>=0&&x<W&&y<H&&ter[y*W+x]===4)ter[y*W+x]=0}
 const thr=({highlands:.52,desert:.86,nordic:.57,blackforest:.42,jungle:.36,frozen:.6,steppe:.8,canyon:.9,alpine:.56,marsh:.6,islands:.58}[type]||(M2&&M2.thr)||.62)+({open:.09,thick:-.09}[MO.mforest]||0);
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(ter[i]===1||ter[i]===4)continue;const edge=Math.min(x,y,W-1-x,H-1-y);const v=n1(x/9,y/9)*.65+n2(x/3.5,y/3.5)*.35;
  if(edge<2||(edge<4&&v>.45)||(v>thr&&!nearStart(x,y,11)))setRes(x,y,1)}
 if(type==='desert'){for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(ter[i]===1||resT[i])continue;let nw=false;for(let k=0;k<8&&!nw;k++){const xx=x+DX[k]*2,yy=y+DY[k]*2;if(xx>=0&&yy>=0&&xx<W&&yy<H&&ter[yy*W+xx]===1)nw=true}if(nw&&rnd()<.35&&!nearStart(x,y,9))setRes(x,y,1)}}
 const blob=(t,cx,cy,count,avoid=4.5)=>{const q=[[cx,cy]];let c=0,g=0;while(q.length&&c<count&&g++<500){const k=ri(q.length);const [x,y]=q.splice(k,1)[0];if(x<2||y<2||x>=W-2||y>=H-2)continue;const i=y*W+x;if(ter[i]===1||(resT[i]&&resT[i]!==1))continue;if(nearStart(x,y,avoid))continue;if(resT[i]===1)clearRes(i);if(setRes(x,y,t))c++;q.push([x+1,y],[x-1,y],[x,y+1],[x,y-1])}return c};
 const around=(s,d)=>{for(let tries=0;tries<30;tries++){const a=rnd()*Math.PI*2;const x=Math.round(s[0]+2+Math.cos(a)*d),y=Math.round(s[1]+2+Math.sin(a)*d);if(x>3&&y>3&&x<W-4&&y<H-4&&ter[y*W+x]!==1&&ter[y*W+x]!==4)return[x,y]}return[s[0]+2,s[1]+2+d]};
 const herd=(type,x,y,n)=>{for(let k=0;k<n;k++){const ax=x+(rnd()-.5)*3,ay=y+(rnd()-.5)*3;if(passXY(Math.floor(ax),Math.floor(ay),-1,false))mkAnimal(type,ax,ay)}};
 const rich=({desert:1.4,highlands:1.2,steppe:1.5,alpine:1.3,canyon:1.3}[type]||(M2&&M2.rich)||1)*({sparse:.6,rich:1.5}[MO.mres]||1);
 for(const s of starts){let q=around(s,14);blob(6,q[0],q[1],5)}if(W>=96){blob(6,W>>1,(H>>1)-4,6,6)}
 for(const s of starts){let p=around(s,7);blob(4,p[0],p[1],7);p=around(s,10);blob(2,p[0],p[1],7);p=around(s,17);blob(2,p[0],p[1],6,8);p=around(s,11);blob(3,p[0],p[1],6);p=around(s,18);blob(3,p[0],p[1],5,8);
  p=around(s,12);for(let k=0;k<40;k++){const x=p[0]+ri(9)-4,y=p[1]+ri(9)-4;if(x>1&&y>1&&x<W-2&&y<H-2&&!resT[y*W+x]&&!nearStart(x,y,8))setRes(x,y,1)}
  p=around(s,5.5);herd('sheep',p[0],p[1],4);p=around(s,14);herd(type==='desert'?'deer':'deer',p[0],p[1],5);p=around(s,16);herd('boar',p[0],p[1],1)}
 const area=W*H;const far=(x,y)=>!nearStart(x,y,16);
 const scatter=(n,f)=>{let k=0,g=0;while(k<n&&g++<n*40){const x=4+ri(W-8),y=4+ri(H-8);if(ter[y*W+x]===1||ter[y*W+x]===4||!far(x,y))continue;f(x,y);k++}};
 scatter(Math.round(area/1700*rich),(x,y)=>blob(2,x,y,4+ri(4)));scatter(Math.round(area/2100*rich),(x,y)=>blob(3,x,y,4+ri(3)));scatter(Math.round(area/(type==='frozen'?9000:3200)),(x,y)=>blob(4,x,y,5+ri(3)));
 scatter(Math.round(area/1500),(x,y)=>herd(type==='nordic'||type==='frozen'?'deer':rnd()<.25?'sheep':'deer',x,y,3+ri(4)));scatter(Math.round(area/3800),(x,y)=>herd('boar',x,y,1+ri(2)));
 if(type==='steppe')scatter(Math.round(area/1200),(x,y)=>herd(rnd()<.5?'sheep':'deer',x,y,4+ri(4)));
 Object.assign(X,{blob,herd,scatter,around});if(M2&&M2.res)M2.res(X);if(typeof m2topup==='function')m2topup(X);/* v135: every map, not only the add-on ones, tops up a town short of wood, food, gold or stone */
 if(type==='frozen'){/* v133: little to gather, plenty to hunt */scatter(Math.round(area/1300),(x,y)=>herd('deer',x,y,4+ri(4)));scatter(Math.round(area/3000),(x,y)=>herd('boar',x,y,1+ri(2)))}
 if(type==='jungle'){/* v133: hidden clearings, each with something worth finding */scatter(Math.round(area/1500),(x,y)=>{const r=3+rnd()*1.2;for(let yy=Math.floor(y-r);yy<=y+r;yy++)for(let xx=Math.floor(x-r);xx<=x+r;xx++){if(xx<2||yy<2||xx>=W-2||yy>=H-2||Math.hypot(xx-x,yy-y)>r)continue;const i=yy*W+xx;if(resT[i]===1)clearRes(i)}blob(rnd()<.6?2:3,x,y,7+ri(5));if(rnd()<.5)herd('boar',x+2,y+1,1+ri(2))})}
 if(type==='volcano'){/* v133: the mountain is ringed with riches, inside the reach of its eruptions */const r0=Math.max(4,W*.055)+4;const o0=rnd()*6.28;for(let k=0;k<6;k++){const a=o0+k/6*6.28;blob(k%3===0?2:k%3===1?3:6,Math.round(C+Math.cos(a)*r0),Math.round(C+Math.sin(a)*r0),k%3===2?7:18,3)}}
 if(type==='goldrush'){blob(2,C,C,70,4);for(let k=0;k<4;k++){const a=rnd()*6.28;blob(2,Math.round(C+Math.cos(a)*7),Math.round(C+Math.sin(a)*7),18,4)}blob(3,Math.round(C+5),Math.round(C-6),14)}
 if(type==='alpine'||type==='canyon'||type==='mountainpass')scatter(Math.round(area/2600),(x,y)=>blob(3,x,y,5+ri(4)));
 if((M2&&M2.cut)||type==='blackforest'||type==='jungle'||type==='mountainpass'||type==='canyon'||type==='alpine'||type==='highlands'||type==='mainland'||type==='desert'){const cut=(ax,ay,bx,by,w)=>{const L=Math.hypot(bx-ax,by-ay),ph=rnd()*9;for(let k=0;k<=L;k+=.5){const t=k/L;const wob=Math.sin(t*5+ph)*3;const px=ax+(bx-ax)*t-(by-ay)/L*wob,py=ay+(by-ay)*t+(bx-ax)/L*wob;for(let y=Math.floor(py-w);y<=py+w;y++)for(let x=Math.floor(px-w);x<=px+w;x++){if(x<1||y<1||x>=W-1||y>=H-1)continue;const i=y*W+x;if(ter[i]===4&&!(M2&&M2.keepRock))ter[i]=0;if((type==='jungle'||(M2&&M2.ford))&&ter[i]===1)ter[i]=2;/* v133: a jungle trail fords the river it meets */if(resT[i]===1)clearRes(i)}}};
  for(const s of starts)cut(s[0]+2,s[1]+2,C,C,type==='blackforest'?1.6:1.3);for(let k=0;k<starts.length;k++){const a=starts[k],b=starts[(k+1)%starts.length];if(starts.length>1&&(type==='blackforest'||type==='alpine'||type==='jungle'||(M2&&M2.cutN)))cut(a[0]+2,a[1]+2,b[0]+2,b[1]+2,1.2)}}
 for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const i=y*W+x;if(ter[i]!==1||rnd()>.03)continue;let ok=true,wn=0;for(let k=0;k<8;k++){const j=(y+DY[k])*W+x+DX[k];if(resT[j]===5)ok=false;if(ter[j]===1)wn++}if(ok&&wn>=6)setRes(x,y,5)}
 for(const s of starts){for(let y=s[1]-1;y<s[1]+5;y++)for(let x=s[0]-1;x<s[0]+5;x++)if(x>=0&&y>=0&&x<W&&y<H){const i=y*W+x;clearRes(i);ter[i]=0}}
 for(let i=0;i<N;i++){if(resT[i]===1){const h=((i*2654435761)>>>0);treeK[i]=type==='jungle'?(h%4?12+(h>>3)%3:6+h%3):S.biome==='desert'?6+h%3:S.biome==='snow'?9+h%3:h%6}
  if(ter[i]===0){const x=i%W,y=(i/W)|0;for(let k=0;k<4;k++){const xx=x+DX[k],yy=y+DY[k];if(xx>=0&&yy>=0&&xx<W&&yy<H&&ter[yy*W+xx]===1){ter[i]=3;break}}}}
 if(type==='fourcorners'){for(let i=0;i<N;i++)if(ter[i]===2)ter[i]=1;const used=starts.map(s=>[s[0]+2,s[1]+2]);
  for(const [fx,fy] of FC){const cx=W*fx,cy=H*fy;const tip=[Math.round(cx+(fx<.5?-1:1)*W*.07),Math.round(cy+(fy<.5?-1:1)*H*.07)];blob(2,tip[0],tip[1],8,0);blob(3,tip[0]+(fx<.5?3:-3),tip[1]-(fy<.5?-3:3),7,0);
   if(!used.some(u=>Math.hypot(u[0]-cx,u[1]-cy)<10)){const fs=[cx,cy-2];blob(4,Math.round(cx+3),Math.round(cy-3),7,0);blob(2,Math.round(cx-4),Math.round(cy+3),7,0);blob(3,Math.round(cx+4),Math.round(cy+4),6,0);herd('sheep',cx-3,cy-3,4);herd('deer',cx+5,cy-5,4)}}}
 if(M2&&M2.fin)M2.fin(X);
 animals=animals.filter(a=>{const i=(a.y|0)*W+(a.x|0);if(ter[i]===1||ter[i]===4||block[i]){ents.delete(a.id);return false}return true});
 return starts}
const BIOME={temp:{g:[78,122,42],gv:[48,46,22],dirt:[168,132,82],sand:[214,190,128]},desert:{g:[196,162,96],gv:[34,28,18],dirt:[168,128,78],sand:[220,192,124]},snow:{g:[214,222,232],gv:[20,18,16],dirt:[142,134,124],sand:[186,188,186]},steppe:{g:[154,150,68],gv:[44,38,18],dirt:[178,146,92],sand:[216,194,128]}};
/* rc=[x0,y0,x1,y1] in tiles repaints only that patch (a cleared tree, a dug canal) instead of the whole map */
let rgA=null;
function renderGround(seed,rc){const gox=gOrg?gOrg[0]:0,goy=gOrg?gOrg[1]:0,gex=gOrg?gOrg[2]:W;const S2=Math.max(gOrg&&gOrg[3]?6:10,Math.min(20,Math.floor((gOrg&&gOrg[3]||3072)/gex))),gw=gex*S2;if(rc&&groundCv.width!==gw)rc=null;if(!rc){groundCv.width=gw;groundCv.height=gw}const g=groundCv.getContext('2d');
 const px0=rc?Math.max(0,rc[0]-gox)*S2:0,py0=rc?Math.max(0,rc[1]-goy)*S2:0,px1=rc?Math.min(gex,rc[2]+1-gox)*S2:gw,py1=rc?Math.min(gex,rc[3]+1-goy)*S2:gw,pw=px1-px0,ph=py1-py0;if(pw<=0||ph<=0)return;const id=g.createImageData(pw,ph),d=id.data;
 const n1=makeNoise(seed+3),n2=makeNoise(seed+5),n3=makeNoise(seed+9);const bm=BIOME[S.biome]||BIOME.temp;
 /* v134: a patch works out its water, sand and forest fields only round the patch (eight tiles of margin, more than the five-tile reach of the depth field), not over the whole map: on a map with the Moon and Mars every small repaint was costing as much as a quarter of a million tiles */
 if(!rgA||rgA.n!==N)rgA={n:N,dist:new Uint8Array(N),landD:new Uint8Array(N),wA:new Float32Array(N),sA:new Float32Array(N),dA:new Float32Array(N),cA:new Float32Array(N),kA:new Float32Array(N),fA:new Float32Array(N),uA:new Float32Array(N),fN:new Uint8Array(N)};
 const ax0=rc?Math.max(0,rc[0]-8):0,ay0=rc?Math.max(0,rc[1]-8):0,ax1=rc?Math.min(W,rc[2]+9):W,ay1=rc?Math.min(H,rc[3]+9):H;
 const dist=rgA.dist;for(let y=ay0;y<ay1;y++)for(let x=ax0;x<ax1;x++){const i=y*W+x;dist[i]=(ter[i]===1||ter[i]===2)?9:0}for(let pass=1;pass<=6;pass++)for(let y=ay0;y<ay1;y++)for(let x=ax0;x<ax1;x++){const i=y*W+x;if(dist[i]!==9)continue;for(let k=0;k<4;k++){const xx=x+DX[k],yy=y+DY[k];if(xx>=0&&yy>=0&&xx<W&&yy<H&&dist[yy*W+xx]===pass-1){dist[i]=pass;break}}}
 const landD=rgA.landD;for(let y=ay0;y<ay1;y++)for(let x=ax0;x<ax1;x++){const i=y*W+x;landD[i]=(ter[i]===1||ter[i]===2)?0:9}for(let pass=1;pass<=4;pass++)for(let y=ay0;y<ay1;y++)for(let x=ax0;x<ax1;x++){const i=y*W+x;if(landD[i]!==9)continue;for(let k=0;k<4;k++){const xx=x+DX[k],yy=y+DY[k];if(xx>=0&&yy>=0&&xx<W&&yy<H&&landD[yy*W+xx]===pass-1){landD[i]=pass;break}}}
 const tcs=blds.filter(b=>b.type==='tc').map(b=>[b.x+2,b.y+2]);dirtM=new Uint8Array(N);for(const c of tcs)for(let y=Math.max(0,c[1]-8);y<Math.min(H,c[1]+8);y++)for(let x=Math.max(0,c[0]-8);x<Math.min(W,c[0]+8);x++)if(Math.hypot(x+.5-c[0],y+.5-c[1])<6.6)dirtM[y*W+x]=1;
 if(typeof roadSync==='function'&&typeof roadDirty!=='undefined'&&roadDirty)roadSync();
 const wA=rgA.wA,sA=rgA.sA,dA=rgA.dA,cA=rgA.cA,kA=rgA.kA,fA=rgA.fA,uA=rgA.uA;
 for(let y=ay0;y<ay1;y++)for(let x=ax0;x<ax1;x++){const i=y*W+x;wA[i]=(ter[i]===1||ter[i]===2)?1:0;sA[i]=ter[i]===3?1:landD[i]<=2&&ter[i]!==4?clamp(1-landD[i]/2.35,0,.92):0;cA[i]=ter[i]===4?1:0;dA[i]=(ter[i]===1||ter[i]===2)?Math.min(dist[i],6):0;kA[i]=dirtM[i]?1:0;fA[i]=0;uA[i]=0}
 for(const b of blds){if(b.dead)continue;const x0=Math.max(ax0,b.x-1),y0=Math.max(ay0,b.y-1),x1=Math.min(ax1,b.x+b.w+1),y1=Math.min(ay1,b.y+b.h+1);
  if(b.type==='field'){for(let y=Math.max(ay0,b.y);y<Math.min(ay1,b.y+b.h);y++)for(let x=Math.max(ax0,b.x);x<Math.min(ax1,b.x+b.w);x++)fA[y*W+x]=1}
  if(typeof roadM!=='undefined'&&roadM&&B[b.type]&&B[b.type].road&&b.type!=='rail'){for(let y=Math.max(ay0,b.y);y<Math.min(ay1,b.y+b.h);y++)for(let x=Math.max(ax0,b.x);x<Math.min(ax1,b.x+b.w);x++)kA[y*W+x]=Math.max(kA[y*W+x],.15)}
  if(!B[b.type]||B[b.type].flat||B[b.type].road||B[b.type].wall)continue;
  for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){const i=y*W+x;if(ter[i]===1||ter[i]===4)continue;const dx=x+.5-(b.x+b.w/2),dy=y+.5-(b.y+b.h/2);uA[i]=Math.max(uA[i],clamp(1-Math.hypot(dx,dy)/(Math.max(b.w,b.h)*.85+1.4),0,1))}}
 const bil=(A,wx,wy)=>{const X=wx-.5,Y=wy-.5,xi=Math.floor(X),yi=Math.floor(Y),fx=X-xi,fy=Y-yi;const x0=xi<0?0:xi>=W?W-1:xi,x1=xi+1<0?0:xi+1>=W?W-1:xi+1,y0=yi<0?0:yi>=H?H-1:yi,y1=yi+1<0?0:yi+1>=H?H-1:yi+1;return (A[y0*W+x0]*(1-fx)+A[y0*W+x1]*fx)*(1-fy)+(A[y1*W+x0]*(1-fx)+A[y1*W+x1]*fx)*fy};
 const smth=t=>{t=clamp(t,0,1);return t*t*(3-2*t)};
 const fN=rgA.fN;for(let y=Math.max(1,ay0);y<Math.min(H-1,ay1);y++)for(let x=Math.max(1,ax0);x<Math.min(W-1,ax1);x++){let c=0;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++)if(resT[(y+dy)*W+x+dx]===1)c++;fN[y*W+x]=c}
 const snowB=S.biome==='snow'||S.biome==='ice',photo=typeof gtexRGB==='function'&&typeof SETS!=='undefined'&&SETS.gfx>0;
 const blendRGB=(rgb,r,gg,b,k)=>rgb?[r*(1-k)+rgb[0]*k,gg*(1-k)+rgb[1]*k,b*(1-k)+rgb[2]*k]:[r,gg,b];
 const hn=(x,y)=>{const xi=Math.floor(x),yi=Math.floor(y),fx=x-xi,fy=y-yi;const h=(a,b)=>{let n=Math.imul(a,374761393)+Math.imul(b,668265263)+seed;n=Math.imul(n^(n>>>13),1274126177);return ((n^(n>>>16))>>>0)/4294967296};const u=fx*fx*(3-2*fx),vv=fy*fy*(3-2*fy);const a=h(xi,yi),b=h(xi+1,yi),c=h(xi,yi+1),d=h(xi+1,yi+1);return a+(b-a)*u+(c-a)*vv+(a-b-c+d)*u*vv};
 const E=(xx,yy)=>elevL[(yy<0?0:yy>=H?H-1:yy)*W+(xx<0?0:xx>=W?W-1:xx)];
 for(let y=py0;y<py1;y++)for(let x=px0;x<px1;x++){const wx=x/S2+gox,wy=y/S2+goy;
  const v=hn(wx/7,wy/7)*.55+hn(wx/2.1,wy/2.1)*.3+hn(wx*1.4,wy*1.4)*.15;
  const warpX=wx+(hn(wx*.55,wy*.55)-.5)*1.2+(hn(wx*1.7,wy*1.7)-.5)*.42;
  const warpY=wy+(hn(wx*.55+19,wy*.55)-.5)*1.2+(hn(wx*1.7+8,wy*1.7)-.5)*.42;
  const ti=clamp(wy|0,0,H-1)*W+clamp(wx|0,0,W-1);let t=ter[ti];let r,gg,b;
  const nearShore=landD[ti]<=3||t===1||t===2||t===3;
  const waterW=nearShore?bil(wA,warpX,warpY):0,sandW=nearShore?bil(sA,warpX,warpY):0,cliffW=cA[ti]||cA[clamp((wy|0)+1,0,H-1)*W+(wx|0)]||cA[(wy|0)*W+clamp((wx|0)+1,0,W-1)]?bil(cA,warpX,warpY):0,dirtW=kA[ti]?bil(kA,warpX,warpY):0,fieldW=fA[ti]?bil(fA,warpX,warpY):0,wear=uA[ti]?bil(uA,warpX,warpY):0;
  const shoreN=nearShore?hn(wx*1.15,wy*1.15):.5;
  if(t!==4){if(waterW>.5)t=1;else if(t===1||t===2)t=sandW>.35?3:0}
  if(t===1||t===2){const dd=Math.min(6,bil(dA,warpX,warpY)+(shoreN-.5)*1.15);const deep=clamp(dd/5.1,0,1);
   const sh=snowB?[96,176,168]:[78,176,148],md=snowB?[28,92,128]:[16,112,124],dp=snowB?[10,36,78]:[5,28,64];
   const u=deep<.38?deep/.38:1,src=deep<.38?sh:md,dst=deep<.38?md:dp,k=deep<.38?u:(deep-.38)/.62;
   r=src[0]+(dst[0]-src[0])*k;gg=src[1]+(dst[1]-src[1])*k;b=src[2]+(dst[2]-src[2])*k;
   if(dd<1.35){const s=1-dd/1.35;r=r*(1-s*.55)+168*s*.55;gg=gg*(1-s*.35)+176*s*.35;b=b*(1-s*.22)+132*s*.22}
   const wave=hn(wx*1.35,wy*1.15)*.6+hn(wx*3.1,wy*2.6)*.4;r+=(wave-.5)*10*(1-deep*.7);gg+=(wave-.5)*12*(1-deep*.7);b+=(wave-.5)*8*(1-deep*.7);
   const foamBand=smth(1-Math.abs(waterW-.5)/.16)*(.35+.65*shoreN);if(foamBand>.08){const k=foamBand*.55;r=r+(236-r)*k;gg=gg+(242-gg)*k;b=b+(238-b)*k}}
  else{r=bm.g[0]+v*bm.gv[0];gg=bm.g[1]+v*bm.gv[1];b=bm.g[2]+v*bm.gv[2];
   const meadow=hn(wx/11,wy/11),patch=hn(wx/4.2,wy/4.2),hollow=hn(wx/6.4,wy/6.4);
   if(S.biome==='temp'){r+=(meadow-.5)*16+(patch-.5)*8;gg+=(meadow-.5)*18+(patch-.5)*9-(hollow<.38?(0.38-hollow)*22:0);b+=(meadow-.5)*6+(patch-.5)*3;
    if(meadow>.62){r+=8;gg+=10;b-=2}if(patch<.32){r+=12;gg+=6;b-=4}}
   else{r+=(meadow-.5)*8+(patch-.5)*4;gg+=(meadow-.5)*8+(patch-.5)*5;b+=(meadow-.5)*3}
   if(S.biome==='desert'){let near=false;const k0=wy|0,k1=wx|0;for(let yy=k0-3;yy<=k0+3&&!near;yy+=3)for(let xx=k1-3;xx<=k1+3;xx+=3)if(xx>=0&&yy>=0&&xx<W&&yy<H&&(ter[yy*W+xx]===1||ter[yy*W+xx]===2))near=true;if(near){r=r*.5+60;gg=gg*.5+70;b=b*.5+25}}
   const forest=resT[ti]===1?1:fN[ti]/9;if(forest>0){const k=forest*.42;r=r*(1-k)+38*k;gg=gg*(1-k)+52*k;b=b*(1-k)+28*k}
   const sandF=smth((sandW+(shoreN-.5)*.28-.12)/.52);if(sandF>0){r=r*(1-sandF)+(bm.sand[0]+v*18)*sandF;gg=gg*(1-sandF)+(bm.sand[1]+v*14)*sandF;b=b*(1-sandF)+(bm.sand[2]+v*10)*sandF}
   let dirt=dirtW;for(const c of tcs){const dd=Math.hypot(warpX-c[0],warpY-c[1]);dirt=Math.max(dirt,smth((5.9+hn(wx*.9,wy*.9)*2.1-dd)/2.15))}
   dirt=Math.max(dirt,wear*.72);if(dirt>0){r=r*(1-dirt)+(bm.dirt[0]+v*22)*dirt;gg=gg*(1-dirt)+(bm.dirt[1]+v*16)*dirt;b=b*(1-dirt)+(bm.dirt[2]+v*12)*dirt}
   const wet=smth((waterW-.08)/.34)*(1-sandF*.2);if(wet>0&&waterW<.55){const k=wet*.55;r=r*(1-k)+bm.sand[0]*.62*k;gg=gg*(1-k)+bm.sand[1]*.58*k;b=b*(1-k)+bm.sand[2]*.5*k}
   const cliffF=smth((cliffW-.22)/.5);if(cliffF>0){const rk=S.biome==='desert'?[156,88,54]:snowB?[124,126,134]:S.biome==='mars'?[148,78,52]:S.biome==='moon'?[118,118,124]:[104,100,92];r=r*(1-cliffF)+rk[0]*cliffF;gg=gg*(1-cliffF)+rk[1]*cliffF;b=b*(1-cliffF)+rk[2]*cliffF}
   if(photo){let rgb=null,blend=.82;
    if(cliffF>.45){rgb=gtexRGB('cliff',wx,wy);blend=.86}
    else if(snowB){rgb=gtexRGB('snow',wx,wy);blend=.8}
    else if(fieldW>.4){rgb=gtexRGB('field1',wx,wy);blend=.78}
    else if(dirt>.45){rgb=gtexRGB('dirt',wx,wy);blend=.8}
    else if(sandF>.4||S.biome==='desert'){rgb=gtexRGB('sand',wx,wy);blend=.8}
    else if(S.biome!=='moon'&&S.biome!=='mars'){rgb=gtexRGB('grass',wx,wy);blend=.84}
    if(rgb){r=r*(1-blend)+rgb[0]*blend;gg=gg*(1-blend)+rgb[1]*blend;b=b*(1-blend)+rgb[2]*blend}
    else if(typeof gtexAt==='function'){const kk=snowB?'snow':sandF>.4?'sand':'grass';const m=1+(gtexAt(kk,wx,wy)-1)*.7;r*=m;gg*=m;b*=m}
    if(typeof roadM!=='undefined'&&roadM&&roadM[ti]===1){const cr=gtexRGB('cobble',wx,wy);if(cr){r=r*.28+cr[0]*.72;gg=gg*.28+cr[1]*.72;b=b*.28+cr[2]*.72}}}
   if(cliffF>.2||forest>.4){const ao=cliffF*.18+forest*.12;r*=1-ao;gg*=1-ao;b*=1-ao}}
  if(t!==1&&t!==2&&elevL){const xi=wx|0,yi=wy|0,fx=wx-xi,fy=wy-yi;const e00=E(xi,yi),e10=E(xi+1,yi),e01=E(xi,yi+1),e11=E(xi+1,yi+1);
   const sm=(e00*(1-fx)+e10*fx)*(1-fy)+(e01*(1-fx)+e11*fx)*fy;const gx=E(xi+1,yi)-E(xi-1,yi),gy=E(xi,yi+1)-E(xi,yi-1);let lit=1+sm*.12+gx*.18+gy*.13;
   const drop=Math.max(0,sm-E(xi+1,yi),sm-E(xi,yi+1),sm-E(xi-1,yi),sm-E(xi,yi-1));if(drop>.4)lit*=1-clamp(drop,0,1.4)*.16;
   const nb=(E(xi-1,yi)+E(xi+1,yi)+E(xi,yi-1)+E(xi,yi+1))*.25;if(nb>sm)lit*=1-clamp(nb-sm,0,1)*.24;r*=lit;gg*=lit;b*=lit;
   {const sx=sm+.5,f=sx-Math.floor(sx);if(sm>.15&&sm<1.85&&Math.abs(f-.5)<.09){const k=.68+Math.abs(f-.5)*1.7;r*=k;gg*=k;b*=k}else if(sm>.15&&Math.abs(f-.5)<.2){const k=1.09;r*=k;gg*=k;b*=k}}}
  const o=((y-py0)*pw+(x-px0))*4;d[o]=clamp(r,0,255);d[o+1]=clamp(gg,0,255);d[o+2]=clamp(b,0,255);d[o+3]=255}
 g.putImageData(id,px0,py0)}

function fortressWalls(tc){const cx=tc.x+2,cy=tc.y+2,R=12,V=[];for(let k=0;k<8;k++){const a=(k+.5)/8*Math.PI*2;V.push([Math.round(cx+Math.cos(a)*R),Math.round(cy+Math.sin(a)*R)])}
 const seen=new Set(),tiles=[];for(let k=0;k<8;k++){for(const [x,y] of wallLine(V[k][0],V[k][1],V[(k+1)%8][0],V[(k+1)%8][1])){const key=y*W+x;if(!seen.has(key)){seen.add(key);tiles.push([x,y])}}}
 const gateAt=(x,y)=>(Math.abs(x-cx)<=1&&Math.abs(y-cy)>R-3)||(Math.abs(y-cy)<=1&&Math.abs(x-cx)>R-3);
 for(const [x,y] of tiles){if(x<1||y<1||x>=W-1||y>=H-1)continue;const i=y*W+x;if(ter[i]===1||ter[i]===4||occ[i])continue;if(resT[i]===1)clearRes(i);if(block[i])continue;
  if(animals.some(a=>(a.x|0)===x&&(a.y|0)===y))continue;  mkBld('wall',tc.o,x,y,true)}
 for(const [x,y] of V){if(x<1||y<1||x>=W-1||y>=H-1)continue;const i=y*W+x;const o=occ[i]&&ents.get(occ[i]);if(o&&o.type==='wall'){stampB(o,false);ents.delete(o.id);blds.splice(blds.indexOf(o),1)}if(!occ[i]&&!block[i]&&ter[i]!==1&&ter[i]!==4)mkBld('tower',tc.o,x,y,true)}
 /* one gatehouse a side: take the place of three wall pieces, as near the middle of the side as the ground allows */
 const isW=(x,y)=>{if(x<0||y<0||x>=W||y>=H)return null;const e=occ[y*W+x]&&ents.get(occ[y*W+x]);return e&&e.type==='wall'&&e.o===tc.o?e:null};
 for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){let done=false;for(const k of [0,1,-1,2,-2,3,-3]){for(let r=R-3;r<=R+1&&!done;r++){const mx=cx+dx*r+(dx?0:k),my=cy+dy*r+(dy?0:k);const ws=[-1,0,1].map(j=>isW(mx+(dx?0:j),my+(dy?0:j)));if(ws.some(w=>!w))continue;
   for(const e of ws){stampB(e,false);ents.delete(e.id);blds.splice(blds.indexOf(e),1)}mkBld(dx?'gatev':'gate',tc.o,dx?mx:mx-1,dy?my:my-1,true);done=true}if(done)break}}}
