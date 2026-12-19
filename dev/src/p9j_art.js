/* ---------- painted art: AI-painted buildings, people and animals, swapped in over the drawn art when present ---------- */
const ARTS=new Set(typeof ARTLIST!=='undefined'?ARTLIST:[]);const ARTI={};const artC=new Map();
const PEOPLE={english:'west',french:'west',germans:'west',castilians:'west',poles:'west',vikings:'norse',celts:'norse',scots:'norse',rus:'norse',japanese:'east',chinese:'east',koreans:'east',mongols:'steppe',byzantines:'mid',saracens:'mid',ottomans:'mid',persians:'mid',malians:'africa',ethiopians:'africa'};
const artOn=()=>typeof SETS==='undefined'||SETS.art!==0;
// a painting counts as ready only once it is decoded (in the background), so its first draw does not stall a frame
function artImg(n){if(!ARTS.has(n))return null;let a=ARTI[n];if(!a){a=ARTI[n]={ok:false};const im=new Image();const fin=()=>{if(a.ok)return;a.ok=true;a.im=im;for(const k of [...sprC.keys()])if(sprC.get(k)&&sprC.get(k).artMiss)sprC.delete(k);for(const k of [...artC.keys()])if(k.startsWith('miss|'))artC.delete(k);if(/^t_(wall|pal|cob|field|cliff|grass|sand|snow)/.test(n))ptexReset()};im.onload=()=>{if(im.decode)im.decode().then(fin,fin);else fin()};im.onerror=()=>{ARTS.delete(n)};im.src='art/'+n+'.webp'}return a.ok?a.im:null}
// painted surface textures for pieces that join their neighbours (walls, palisades, roads, fields); when one arrives, the drawn copies are rebuilt
function ptexImg(n){if(!artOn()||!ARTS.has(n))return null;return artImg(n)}
function ptexReset(){for(const k of [...sprC.keys()]){const t=k.split('|')[0];if(B[t]&&B[t].wall)sprC.delete(k)}if(typeof roadC!=='undefined')for(const k in roadC)delete roadC[k];if(typeof farmC!=='undefined')farmC.clear();if(typeof cliffC!=='undefined')for(const k in cliffC)delete cliffC[k]}
function artPick(list){for(const n of list){if(ARTS.has(n)){const im=artImg(n);return im?[n,im]:[n,null]}}return [null,null]}
function hexHsl(h){const n=parseInt(h.slice(1),16);let r=(n>>16)/255,g=(n>>8&255)/255,b=(n&255)/255;const mx=Math.max(r,g,b),mn=Math.min(r,g,b);let H=0,S=0;const L=(mx+mn)/2;if(mx!==mn){const d=mx-mn;S=L>.5?d/(2-mx-mn):d/(mx+mn);H=mx===r?(g-b)/d+(g<b?6:0):mx===g?(b-r)/d+2:(r-g)/d+4;H/=6}return [H,S,L]}
/* team colour: shift the painted royal-blue cloth to the player's colour */
function recolor(im,col){const c=document.createElement('canvas');c.width=im.width;c.height=im.height;const g=c.getContext('2d');g.drawImage(im,0,0);if(!col)return c;
 const [TH,TS,TL]=hexHsl(col);if(Math.abs(TH-hexHsl('#2f6fe0')[0])<.01)return c;const id=readPx(c,0,0,c.width,c.height),d=id.data;
 for(let i=0;i<d.length;i+=4){if(d[i+3]<20)continue;const r=d[i]/255,gg=d[i+1]/255,b=d[i+2]/255;const mx=Math.max(r,gg,b),mn=Math.min(r,gg,b);if(mx!==b||mx-mn<.12)continue;const dl=mx-mn,L=(mx+mn)/2,S=L>.5?dl/(2-mx-mn):dl/(mx+mn);let H=(r-gg)/dl+4;H/=6;if(H<.53||H>.72||S<.25)continue;
  const nS=Math.min(1,S*(.55+TS*.6)),nL=Math.min(.95,Math.max(.04,L+(TL-.48)*.55));const q=nL<.5?nL*(1+nS):nL+nS-nL*nS,p2=2*nL-q;const hf=t=>{t=(t+1)%1;return t<1/6?p2+(q-p2)*6*t:t<.5?q:t<2/3?p2+(q-p2)*(2/3-t)*6:p2};
  d[i]=hf(TH+1/3)*255;d[i+1]=hf(TH)*255;d[i+2]=hf(TH-1/3)*255}
 g.putImageData(id,0,0);return c}
/* buildings: civ first, then architecture style, then the drawn model */
function artBld(type,sk,o,civ,er){if(!artOn()||B[type].wall||B[type].flat||B[type].road)return null;const [n,im]=artPick([er==='up'?'b_'+type+'_up_'+civ:'',er==='up'?'b_'+type+'_up_'+sk:'',/* v125: the upgraded look in the civilisation's own style */er?'b_'+type+'_'+er:'','b_'+type+'_'+civ,'b_'+type+'_'+sk,type==='dock'?'e_dock':'b_'+type]);if(!n)return null;if(!im){return 'wait'}
 const d=B[type],Wt=(d.w+d.h)*HW*(ART_BW[type]||1.06);const c=recolor(im,PCOL[o]!=null?PCOL[o]:null);const sc=im.width/Wt,Ht=im.height/sc;
 c.sc=sc;c.ox=Wt/2-(d.w-d.h)*HW/2;c.oy=Ht-(d.w+d.h)*HH-Wt*.018;c.art=1;return c}
const ART_BW={bunker:1.25,btower:1.35,well:1.3,sentry:1.35,outpost:1.4,tower:1.4,house:1.12,wonder:1.04,castle:1.05};
/* people, animals, siege and ships */
const ART_H={vil:29,inf:31,arc:30,mon:30,kng:33,spy:29,cav:38,trd:30,sie:42,shp:46,ani:16};
const ART_AH={sheep:15,deer:22,boar:16,bear:24,wolf:17,bandit:30,pirate:46};
const REGFB={steppe:'east',africa:'mid',norse:'west',east:'west',mid:'west'};
function unitArtName(u){if(u.type==='sheep')return ['a_sheep'];if(U[u.type]&&U[u.type].art)u={type:U[u.type].art,o:u.o};if(u.type==='bomber'&&typeof P!=='undefined'&&P&&P[u.o]&&P[u.o].phase>=10)u={type:'stealth',o:u.o};/* v126 */const t=u.type==='cog'?'merchant':u.type==='mangonel_'?'':u.type,civ=P[u.o]&&P[u.o].civ,reg=PEOPLE[civ]||'west';const fb=REGFB[reg],er=typeof eraOf==='function'?eraOf(u.o):'';return [er?'u_'+t+'_'+er:null,er==='e3'?'u_'+t+'_e2':null,'u_'+t+'_'+civ,'u_'+t+'_'+reg,fb?'u_'+t+'_'+fb:null,'u_'+t].filter(Boolean)}
function artSprite(names,o){const key=names.join(',')+'|'+o;let c=artC.get(key);if(c)return c;const [n,im]=artPick(names);if(!n||!im){if(!n)artC.set(key,null);return null}c=recolor(im,o!=null&&o>=0?PCOL[o]:null);c.bf=(typeof ARTMETA!=='undefined'&&ARTMETA[n])||1;c.lc=legCentre(c);artC.set(key,c);return c}
function legCentre(c){try{const h=c.height,w=c.width,y0=Math.floor(h*.8),d=readPx(c,0,y0,w,h-y0).data;let sx=0,n=0;for(let y=0;y<h-y0;y++)for(let x=0;x<w;x++)if(d[(y*w+x)*4+3]>100){sx+=x;n++}return n?sx/n/w:.5}catch(_){return .5}}
// Real walking: the legs of the painting are cut into strips and swung like pendulums from the hip,
// the forward leg lifting as it swings; horses alternate front and back legs. Phase follows ground distance.
// Paintings are much bigger than they appear on screen (a 256 px soldier is drawn about 50 px tall, a 640 px building
// about 250). Shrinking a big image on every draw is slow on phone graphics chips, so half-size copies are made once
// (halved step by step, which also looks cleaner) and the smallest copy that is still big enough is drawn instead.
let mipFr=0,mipNew=0;
function mipOf(c,need){if(!c||!(need>0))return c;let L=0,h=c.height;while(L<3&&h/2>=need*1.15&&h/2>=24){h/=2;L++}if(!L)return c;const M=c._mip||(c._mip=[]);for(let l=L;l>=1;l--)if(M[l])return l===L?M[l]:(mipMake(c,L)||M[l]);return mipMake(c,L)||c}
function mipMake(c,L){const fr=(performance.now()/16)|0;if(fr!==mipFr){mipFr=fr;mipNew=0}if(mipNew>=3)return null;mipNew++;const M=c._mip;let src=c;for(let l=1;l<=L;l++){if(!M[l]){const d=document.createElement('canvas');d.width=Math.max(1,Math.round(c.width/(1<<l)));d.height=Math.max(1,Math.round(c.height/(1<<l)));const g=d.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(src,0,0,d.width,d.height);M[l]=d}src=M[l]}return M[L]}
// Walk cycles are drawn once into a strip of ready-made frames, at about the size they appear on screen, and reused:
// one image draw per walking unit instead of 17 (37 for a horse), and from a small image instead of the full painting.
// Zoomed far in (where the strip would be no smaller than the painting) units are drawn the detailed way.
const WF_N=16,WF_B=[48,64,96,128,192,256];let wfFr=0,wfNew=0;
function walkStrip(c,w,H,quad,back,gfx,hb){const key=(quad?1:0)+'|'+(back?1:0)+'|'+(gfx?1:0)+'|'+hb+'|'+Math.round(H*8);const M=c._wf||(c._wf=new Map());let a=M.get(key);if(a)return a;
 const fr=(performance.now()/16)|0;if(fr!==wfFr){wfFr=fr;wfNew=0}if(wfNew>=2)return null;wfNew++;
 const q=hb/H,px=.14*H+1.5,cwd=Math.ceil((w+2*px)*q),chd=Math.ceil((H+3)*q);const cv2=document.createElement('canvas');cv2.width=cwd*WF_N;cv2.height=chd;const g2=cv2.getContext('2d');g2.imageSmoothingQuality='high';
 for(let i=0;i<WF_N;i++){g2.setTransform(1,0,0,1,0,0);g2.save();g2.beginPath();g2.rect(i*cwd,0,cwd,chd);g2.clip();g2.setTransform(q,0,0,q,i*cwd+(w/2+px)*q,1.5*q);walkDrawRaw(g2,c,w,H,0,quad,back,(i+.5)/WF_N*6.2832,gfx);g2.restore()}
 a={cv:cv2,cwd,chd,q,px};M.set(key,a);return a}
function walkDraw(g,c,w,H,y0,quad,back,ph,gfx){const m=g.getTransform(),need=H*Math.hypot(m.a,m.b);let hb=0;for(const b of WF_B)if(b>=need){hb=b;break}
 if(!hb||hb>=c.height)return walkDrawRaw(g,c,w,H,y0,quad,back,ph,gfx);
 const a=walkStrip(c,w,H,quad,back,gfx,hb);if(!a)return walkDrawRaw(g,c,w,H,y0,quad,back,ph,gfx);
 let t=ph/6.2832;t-=Math.floor(t);const i=Math.min(WF_N-1,(t*WF_N)|0);g.drawImage(a.cv,i*a.cwd,0,a.cwd,a.chd,-w/2-a.px,y0-1.5,a.cwd/a.q,a.chd/a.q)}
function walkDrawRaw(g,c,w,H,y0,quad,back,ph,gfx){if(quad&&(c.bf||1)>.6&&c.height/c.width<1.6)return horseWalk(g,c,w,H,y0,back,ph,gfx);const k=H/c.height,cw=c.width,ch=c.height,lf=(quad?.31:.47)*(c.bf||1),hy=Math.round(ch*(1-lf)),Lh=ch-hy,lc=Math.round((c.lc||.5)*cw),s=Math.sin(ph),co=Math.cos(ph);
 const rise=Math.abs(co)*(quad?.55:.4);g.drawImage(c,0,0,cw,hy+1,-w/2,y0-rise,w,(hy+1)*k);
 const N=gfx?8:5,A=(quad?.2:.24)*Lh,Lift=(quad?.16:.13)*Lh;
 for(let i=0;i<N;i++){const sy=hy+Lh*i/N,sh=Lh/N+1,dm=(i+.5)/N,r=rise*(1-dm);let ox1=0,ox2=0,oy1=0,oy2=0;
  if(!back){ox1=s*A*dm;ox2=-s*A*dm;oy1=-Math.max(0,co)*Lift*dm*dm;oy2=-Math.max(0,-co)*Lift*dm*dm}
  else{oy1=-Math.max(0,s)*Lift*1.3*dm;oy2=-Math.max(0,-s)*Lift*1.3*dm;ox1=-s*A*.25*dm;ox2=s*A*.25*dm}
  g.drawImage(c,0,sy,lc,sh,-w/2+ox1*k,y0+(sy+oy1)*k-r,lc*k,sh*k);g.drawImage(c,lc,sy,cw-lc,sh,-w/2+(lc+ox2)*k,y0+(sy+oy2)*k-r,(cw-lc)*k,sh*k)}}
// Actions: the upper body pivots at the hips (riders at the waist) while the feet stay planted.
const easeIO=x=>x<0?0:x>1?1:x*x*(3-2*x);
function actCurve(mode,p){if(mode==='strike'){if(p<.55)return{a:-.2*easeIO(p/.55),dx:-.6*easeIO(p/.55)};if(p<.68){const k=easeIO((p-.55)/.13);return{a:-.2+.52*k,dx:-.6+2.2*k,dy:1.6*k}}const k=easeIO((p-.68)/.32);return{a:.32*(1-k),dx:1.6*(1-k),dy:1.6*(1-k)}}
 if(mode==='gentle'){const k=.5-.5*Math.cos(p*6.2832);return{a:.13*k,dx:.6*k,dy:.8*k}}
 if(mode==='melee'){if(p<.2){const k=easeIO(p/.2);return{a:-.16+.5*k,dx:3*k,dy:.8*k}}const k=easeIO((p-.2)/.8);return{a:.34*(1-k),dx:3*(1-k),dy:.8*(1-k)}}
 if(mode==='shoot'){const k=Math.sin(Math.PI*Math.min(1,p*1.4));return{a:-.08*k,dx:-1*k}}return{a:0,dx:0}}
function actDraw(g,c,w,H,y0,quad,mode,p){const k=H/c.height,cw=c.width,ch=c.height,lf=(quad?.6:.47)*(c.bf||1),hy=Math.round(ch*(1-lf)),lc=(c.lc||.5)*cw,m=actCurve(mode,p);
 const whole=quad?m.dx*.35:0;g.drawImage(c,0,hy-1,cw,ch-hy+1,-w/2+whole,y0+(hy-1)*k,w,(ch-hy+1)*k);
 const px=-w/2+lc*k+whole,py=y0+hy*k;g.save();g.translate(px+(m.dx||0)*(quad?.6:.5),py+(m.dy||0)*(quad?.3:.5));g.rotate(m.a*(quad?.8:1));g.drawImage(c,0,0,cw,hy+4,-lc*k,-hy*k,w,(hy+4)*k);g.restore()}
// Horses walk in four beats: each leg column (hind-outer, hind-inner, front-inner, front-outer) swings on its own quarter of the cycle.
function legCuts(c){if(c._cuts)return c._cuts;let cuts=[.3,.5,.7];try{const h=c.height,w=c.width,lf=.31*(c.bf||1),y0=Math.floor(h*(1-lf*.45)),d=readPx(c,0,y0,w,h-y0).data;const col=new Float32Array(w);let tot=0;
  for(let y=0;y<h-y0;y++)for(let x=0;x<w;x++)if(d[(y*w+x)*4+3]>110){col[x]++;tot++}if(tot>50){const q=[.25,.5,.75],r=[];let acc=0,k=0;for(let x=0;x<w&&k<3;x++){acc+=col[x];while(k<3&&acc>=tot*q[k]){r.push(x/w);k++}}if(r.length===3)cuts=r}}catch(_){}c._cuts=cuts;return cuts}
function horseWalk(g,c,w,H,y0,back,ph,gfx){const k=H/c.height,cw=c.width,ch=c.height,lf=.31*(c.bf||1),hy=Math.round(ch*(1-lf)),Lh=ch-hy,cu=legCuts(c).map(v=>Math.round(v*cw)),xs=[0,cu[0],cu[1],cu[2],cw];
 const PH=[0,Math.PI,Math.PI*1.5,Math.PI*.5],rise=(.5+.5*Math.cos(ph*2))*.6;
 g.drawImage(c,0,0,cw,hy+1,-w/2,y0-rise,w,(hy+1)*k);
 const N=gfx?9:6,A=.17*Lh,Lift=.15*Lh;
 for(let i=0;i<N;i++){const sy=hy+Lh*i/N,sh=Lh/N+1,dm=(i+.5)/N,r=rise*(1-dm);
  for(let b=0;b<4;b++){const p=ph+PH[b],sx=xs[b],sw=xs[b+1]-xs[b];if(sw<=0)continue;let ox=Math.sin(p)*A*dm,oy=-Math.max(0,Math.cos(p))*Lift*dm*dm;if(back){oy=-Math.max(0,Math.sin(p))*Lift*1.3*dm;ox*=.25}
   g.drawImage(c,sx,sy,sw,sh,-w/2+(sx+ox)*k,y0+(sy+oy)*k-r,sw*k,sh*k)}}}
// Pose frames: painted wind-up and strike poses, drawn at the base painting's scale and foot position.
function workKind(u){const t=u.task;if(!t)return null;if(t.k==='build'||t.k==='repair')return 'build';if(t.k==='field')return 'farm';if(t.k==='hunt')return 'farm';if(t.k==='gather'){const r=t.rt;return r==='wood'?'chop':r==='gold'||r==='stone'?'mine':'farm'}return null}
function poseFrame(u,st,tg){if(SETS.gfx===0)return null;const [bn]=artPick(unitArtName(u));if(!bn)return null;let key=null,k2=0;
 if(st==='work'&&tg==='mon'){const ph=((u.an||0)/6.2832)%1;key=ph>.12&&ph<.88?'heal1':null}
 else if(st==='work'&&tg==='vil'){const wk=workKind(u);if(!wk)return null;const ph=((u.an||0)/6.2832)%1;key=ph<.22?null:ph<.58?wk+'1':ph<.8?wk+'2':null;k2=ph}
 else if(st==='atk'||(u.task&&u.task.k==='atk'&&!u.mv)){const rate=uRate(u)||1.5,cd=u.cd||0,rng=uRng(u)>1.5;if(u.swing>0)key=rng?null:'atk2';else if(cd>0&&cd<Math.min(.55,rate*.4))key=rng?'draw':'atk1'}
 if(!key)return null;const fn=bn+'__'+key;if(!ARTS.has(fn))return null;const fc=artSprite([fn],u.o);if(!fc)return null;const m=(typeof FRAMEMETA!=='undefined'&&FRAMEMETA[fn])||[0,0];return {c:fc,dx:m[0],dy:m[1]}}
function stepPhase(o,H,quad){if(o._wx!=null){const mx=o.x-o._wx,my=o.y-o._wy,dpx=Math.hypot((mx-my)*HW,(mx+my)*HH);if(dpx<40)o._wp=(o._wp||0)+dpx/(H*(quad?1.25:1.05))*6.2832}o._wx=o.x;o._wy=o.y;return o._wp||0}

const BIGSHIP={carrier:1,destroyer:1,dreadnought:1,ironclad:1,shipline:1,carrack:1};
/* aircraft fly well above the treetops (a tree is about 80 high) */
const AIRALT={jet:98,fighter:92,bomber:94,transport:90,biplane:82,heli:66,theli:70,drone:100,awacs:104};const airAlt=u=>u&&u.air?(AIRALT[u.type]||88)*(u.alt==null?1:u.alt):0;
function artUnit(g,u,st,p){if(!artOn())return false;
 // which way is the unit heading on screen? remember it between frames
 if(u._ax!=null){const mx=u.x-u._ax,my=u.y-u._ay;if(Math.abs(mx)+Math.abs(my)>.002){const sx=(mx-my),sy=(mx+my);u._sf=sx<-.001?-1:sx>.001?1:(u._sf||1);u._sb=sy<-.001}}u._ax=u.x;u._ay=u.y;
 if(st==='atk'||st==='work'){u._sf=u.face<0?-1:1;u._sb=st==='work'&&!!u._wb}
 const nm=unitArtName(u);const back=u._sb&&st!=='atk';let c=back?artSprite(nm.map(n=>n+'_b'),u.o):null;if(!c)c=artSprite(nm,u.o);if(!c)return false;
 const d=ud(u),tg=d.tag;let H=(ART_H[tg]||31)*(d.hero?1.12:1)*(u.type==='king'?1.08:1)*(d.artH||1);if(u.type==='gatling')H*=.8;if(u.type==='mgun')H*=.7;if(u.type==='armcar')H*=.85;if(u.type==='tank'||u.type==='mtank'||u.type==='mbt'||u.type==='rocket')H*=1.1;if(tg==='shp')H*=u.type==='fishboat'?.7:u.type==='shipline'?1.5:u.type==='dreadnought'?1.7:u.type==='biplane'?.85:u.type==='fighter'?.85:u.type==='jet'?.9:u.type==='heli'?.95:u.type==='destroyer'?1.6:u.type==='carrier'?1.75:u.type==='bomber'?1.05:u.type==='transport'?1.1:u.type==='submarine'?.8:u.type==='ironclad'?1.25:u.type==='carrack'?1.3:u.type==='galley'||u.type==='cog'?1.05:1;
 if(BIGSHIP[u.type])p=[p[0],p[1]+H*.2];
 H/=c.bf||1;const w=c.width*H/c.height,t=performance.now()/1000;let dx=0,tilt=0,bob=0;
 if(st==='atk'){const k=clamp((u.swing||0)/.3,0,1);dx=k*2.2;tilt=k*.06}
 else if(st==='work'){const k=Math.max(0,Math.sin(u.an));tilt=k*.07}
 if(tg==='shp'){bob=Math.sin(t*1.4+u.id)*.7;tilt=Math.sin(t*1.1+u.id)*.025}
 if(d.air){const al=u.alt==null?1:u.alt;bob=airAlt(u)+Math.sin(t*1.7+u.id)*1.6*al;tilt=Math.sin(t*.9+u.id)*.03*al;g.save();g.globalAlpha=.26;g.fillStyle='#000';g.beginPath();g.ellipse(p[0],p[1],H*.5,H*.14,0,0,7);g.fill();g.restore()}
 if(tg==='shp'&&!d.air&&SETS.gfx>0){if(u._sx2!=null){const mx=u.x-u._sx2,my=u.y-u._sy2;if(Math.abs(mx)+Math.abs(my)>.0005){u._wk=Math.min(1,(u._wk||0)+.08);u._wd=[(mx-my)*HW,(mx+my)*HH]}else u._wk=Math.max(0,(u._wk||0)-.03)}u._sx2=u.x;u._sy2=u.y;
  if(u._wk>0&&u._wd){const L=Math.hypot(u._wd[0],u._wd[1])||1,dx=-u._wd[0]/L,dy=-u._wd[1]/L,nx=-dy,ny=dx,sz=H*.62;g.save();g.globalAlpha=.62*u._wk;g.strokeStyle='#f4fbff';g.lineCap='round';
   for(let k=0;k<4;k++){const ph=(t*1.15+k/4)%1,d=sz*(.28+ph*1.35),sp=sz*(.2+ph*.58);g.lineWidth=2.5*(1-ph);g.globalAlpha=.68*u._wk*(1-ph);g.beginPath();g.moveTo(p[0]+dx*d+nx*sp,p[1]+dy*d*.6+ny*sp*.5);g.lineTo(p[0]+dx*(d-sz*.15),p[1]+dy*(d-sz*.15)*.6);g.lineTo(p[0]+dx*d-nx*sp,p[1]+dy*d*.6-ny*sp*.5);g.stroke()}
   g.fillStyle='rgba(245,252,255,.55)';g.globalAlpha=.62*u._wk;g.beginPath();g.ellipse(p[0]+dx*sz*.32,p[1]+dy*sz*.18,sz*.26,sz*.09,0,0,7);g.fill();
   g.strokeStyle='rgba(180,230,236,.35)';g.lineWidth=1.4;g.globalAlpha=.4*u._wk;g.beginPath();g.moveTo(p[0]+dx*sz*.2,p[1]+dy*sz*.12);g.lineTo(p[0]+dx*sz*1.5,p[1]+dy*sz*.9);g.stroke();g.restore()}}
 const f=(u._sf||1)<0?-1:1,legs=tg!=='shp'&&tg!=='sie'&&tg!=='trd'&&!(d.hero&&tg==='cav'&&heroEra(u)>=3),ph=legs?stepPhase(u,H*(c.bf||1),tg==='cav'||tg==='ani'):0,walking=legs&&st==='walk'&&SETS.gfx>0;if(walking)tilt=.03;const acting=legs&&!walking&&SETS.gfx>0&&(st==='atk'||st==='work');const pf=!walking&&legs&&!back?poseFrame(u,st,tg):null;const hasPose=pf||(!walking&&legs&&(()=>{const [bn]=artPick(unitArtName(u));if(!bn||back)return false;const wk=tg==='vil'&&st==='work'?workKind(u):null;return wk?ARTS.has(bn+'__'+wk+'1'):tg==='mon'?ARTS.has(bn+'__heal1'):ARTS.has(bn+'__atk1')||ARTS.has(bn+'__draw')})());let amode='strike',aph=0;if(acting){dx=0;tilt=0;if(st==='atk'){aph=1-clamp((u.swing||0)/.3,0,1);amode=ud(u).rng>1.5&&tg!=='cav'?'shoot':'melee'}else{aph=((u.an||0)/6.2832)%1;amode=tg==='mon'||u.ct==='food'?'gentle':'strike'}}g.save();g.translate(p[0]+dx*f,p[1]-bob);if(tilt)g.rotate(tilt*f);g.scale(f,1);if(walking)walkDraw(g,c,w,H,-H*.97,tg==='cav'||tg==='ani',back,ph,SETS.gfx>1);else if(pf){const k=H/c.height;g.drawImage(mipOf(pf.c,pf.c.height*k*cam.z*DPR),-w/2+pf.dx*k,-H*.97+pf.dy*k,pf.c.width*k,pf.c.height*k)}else if(acting&&!hasPose)actDraw(g,c,w,H,-H*.97,tg==='cav',amode,aph);else g.drawImage(mipOf(c,H*cam.z*DPR),-w/2,-H*(tg==='shp'?.78:.97),w,H);g.restore();
 if(walking){const st2=Math.floor(ph/Math.PI);if(u._st!==st2){u._st=st2;if(tg==='cav'||Math.random()<.6)pfx(p[0]+(Math.random()-.5)*w*.4,p[1]-1,'dust',tg==='cav'?2:1)}}
 if(acting&&st==='work'&&amode==='strike'){const hit=aph>.6&&aph<.75;if(hit&&!u._hit){u._hit=1;const fx2=p[0]+f*w*.38,fy=p[1]-H*.18;const kd=u.ct==='wood'?'chip':u.ct==='gold'?'spark':u.ct==='stone'?'stone':'build';pfx(fx2,fy,kd,kd==='spark'?6:4)}else if(!hit)u._hit=0}
 if(S.t-(u.dmgT||-9)<.12&&!u.dead){g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.35;g.translate(p[0],p[1]);g.scale(f,1);g.drawImage(c,-w/2,-H*.97,w,H);g.restore()}
 if(u.carry>0&&u.ct&&tg==='vil'&&!back){const cc={wood:'#8a5c32',gold:'#f0c43c',stone:'#a9a9a9',food:'#c23a3a'}[u.ct]||'#aaa';g.fillStyle='#a88a5c';g.beginPath();g.ellipse(p[0]-f*3.5,p[1]-H*.55,2.6,3.2,0,0,7);g.fill();g.fillStyle=cc;g.beginPath();g.ellipse(p[0]-f*3.5,p[1]-H*.68,2.2,1.4,0,0,7);g.fill()}
 return true}
function artAnimal(g,a,p){if(!artOn())return false;
 // a carcass: painted lying-down animal; it shrinks a little as it is butchered
 if(a.carc){const k=artSprite(['a_'+a.type+'_carc'],-1);if(!k)return false;const f0=a.food0||(a.food0=Math.max(a.food,1)),left=Math.max(.55,Math.min(1,a.food/f0)),w=(ART_AH[a.type]||16)*1.75*(.85+.15*left),h=k.height*w/k.width,f=a._sf2||(a.face?-1:1);
  g.save();g.translate(p[0],p[1]);g.scale(f,1);g.drawImage(k,-w/2,-h*.8,w,h);g.restore();return true}
 const c=artSprite(['a_'+a.type],-1);if(!c)return false;const H=(ART_AH[a.type]||16)/(c.bf||1),w=c.width*H/c.height,t=performance.now()/1000;const bob=0;
 // facing and walking come from how the animal actually moves on screen
 const now=performance.now();if(a._lx!=null){const mx=a.x-a._lx,my=a.y-a._ly,sx=mx-my;if(Math.abs(mx)+Math.abs(my)>.0004){a._mvT=now;if(Math.abs(sx)>.0003)a._sf2=sx<0?-1:1}}a._lx=a.x;a._ly=a.y;const moving=now-(a._mvT||0)<250;const f=a._sf2||(a.face?-1:1);
 const ph=stepPhase(a,H*(c.bf||1)*.8,true);g.save();g.translate(p[0],p[1]-bob);g.scale(f,1);if(moving&&SETS.gfx>0)walkDraw(g,c,w,H,-H*.97,true,false,ph,SETS.gfx>1);else g.drawImage(c,-w/2,-H*.97,w,H);g.restore();return true}
// Painted portraits for the selection panel: head and shoulders for people, the whole painting for buildings.
const PORT=new Map();
function artPortrait(kind,type,o){if(!artOn()||!P[o])return null;const key=kind+type+'|'+o;if(PORT.has(key))return PORT.get(key);
 let c=null,sx=0,sy=0,sw=0,sh=0;
 if(kind==='u'){c=artSprite(unitArtName({type,o}),o);if(!c)return null;const bodyTop=c.height*(1-(c.bf||1)),bh=c.height-bodyTop,s=Math.min(c.width,bh*(U[type]&&U[type].tag==='cav'?.62:.5));
  let cx=c.width/2;try{const d=readPx(c,0,Math.round(bodyTop),c.width,Math.round(s*.35)).data;let n=0,t=0;for(let y=0;y<Math.round(s*.35);y++)for(let x=0;x<c.width;x++)if(d[(y*c.width+x)*4+3]>120){t+=x;n++}if(n)cx=t/n}catch(_){}
  sx=clamp(cx-s/2,0,c.width-s);sy=Math.max(0,bodyTop-s*.06);sw=sh=s}
 else{const d=B[type];if(!d||d.wall||d.flat||d.road)return null;const [n,im]=artPick([eraOf(o)?'b_'+type+'_'+eraOf(o):'','b_'+type+'_'+P[o].civ,'b_'+type+'_'+P[o].style,'b_'+type]);if(!n||!im)return null;c=recolor(im,PCOL[o]);const s=Math.max(c.width,c.height);sx=(c.width-s)/2;sy=(c.height-s)/2;sw=sh=s}
 const q=document.createElement('canvas');q.width=q.height=112;const g=q.getContext('2d');const gr=g.createRadialGradient(56,46,8,56,56,80);gr.addColorStop(0,'#5a4a34');gr.addColorStop(1,'#1e1710');g.fillStyle=gr;g.fillRect(0,0,112,112);
 g.drawImage(c,sx,sy,sw,sh,kind==='u'?0:6,kind==='u'?4:6,kind==='u'?112:100,kind==='u'?112:100);const url=q.toDataURL('image/webp',.85);PORT.set(key,url);return url}
const portU=(t,o)=>artPortrait('u',t,o)||ICON['u_'+t],portB=(t,o)=>artPortrait('b',t,o)||ICON['b_'+t];

// Small world particles: footstep dust, wood chips, stone chips, gold sparks, building dust.
const PFX=[];
function pfx(x,y,kind,n){if(SETS.gfx===0||PFX.length>260)return;for(let i=0;i<n;i++){const a=Math.random()*Math.PI-(kind==='dust'?0:Math.PI);const sp=kind==='dust'?6+Math.random()*6:20+Math.random()*30;
 PFX.push({x,y,vx:Math.cos(a)*sp*(kind==='dust'?1.4:1),vy:kind==='dust'?-2-Math.random()*3:-25-Math.random()*25,kind,t:0,life:kind==='dust'?.7+Math.random()*.4:kind==='spark'?.35+Math.random()*.2:.6+Math.random()*.3,r:kind==='dust'?2+Math.random()*2:.8+Math.random()*1.1,rot:Math.random()*6})}}
const PFXC={chip:['#9a6a3a','#c8995a','#7a4e26'],stone:['#9a958a','#6e6a62','#c4beb2'],spark:['#fff2a0','#ffc840','#ffe070'],build:['#b89a70','#8a7050']};
function PFXDRAW(dt){if(!PFX.length)return;for(let i=PFX.length-1;i>=0;i--){const q=PFX[i];q.t+=dt;if(q.t>q.life){PFX.splice(i,1);continue}q.x+=q.vx*dt;q.y+=q.vy*dt;if(q.kind!=='dust')q.vy+=110*dt;else{q.vx*=.96;q.r+=dt*5}
 const k=q.t/q.life;if(q.kind==='dust'){ctx.globalAlpha=(1-k)*.32;ctx.fillStyle='#b8a888';ctx.beginPath();ctx.arc(q.x,q.y,q.r,0,7);ctx.fill()}
 else if(q.kind==='spark'){ctx.globalAlpha=1-k;ctx.fillStyle=PFXC.spark[i%3];ctx.fillRect(q.x-.6,q.y-.6,1.3,1.3)}
 else{ctx.globalAlpha=Math.min(1,(1-k)*2);ctx.fillStyle=(PFXC[q.kind]||PFXC.chip)[i%3];ctx.save();ctx.translate(q.x,q.y);ctx.rotate(q.rot+q.t*9);ctx.fillRect(-q.r,-q.r*.5,q.r*2,q.r);ctx.restore()}}ctx.globalAlpha=1}
// Arrows that land stay stuck in the ground for a while.
const STUCK=[];
function stickArrow(x,y,a){if(STUCK.length>140)STUCK.shift();STUCK.push({x,y,a,t:performance.now()/1000})}
function STUCKDRAW(cull){const now=performance.now()/1000;for(let i=STUCK.length-1;i>=0;i--){const s=STUCK[i],age=now-s.t;if(age>9){STUCK.splice(i,1);continue}if(!cull(s.x,s.y,20))continue;ctx.globalAlpha=Math.min(1,(9-age)/2);
 const dx=Math.cos(s.a)*6,dy=Math.sin(s.a)*6;ctx.strokeStyle='#5a3e22';ctx.lineWidth=1.1;ctx.beginPath();ctx.moveTo(s.x,s.y);ctx.lineTo(s.x-dx,s.y-dy-2);ctx.stroke();ctx.fillStyle='#e8e0cc';ctx.fillRect(s.x-dx-1,s.y-dy-3,2,1.6)}ctx.globalAlpha=1}
// Painted nature: trees, gold, stone, iron and berry bushes swap in for the drawn versions once their paintings load.
const ENVSWAP={tree:[0,1,2,3,4,5].map(v=>['e_tree_'+v,v]),palm:[[ 'e_palm_0',6],['e_palm_1',7],['e_palm_0',8]],snow:[['e_snowtree_0',9],['e_snowtree_1',10],['e_snowtree_0',11]],jungle:[['e_jungle_0',12],['e_jungle_1',13],['e_jungle_2',14]]};
function envFit(im,w,h,baseY,cx,maxH,maxW){const c=document.createElement('canvas');c.width=w*3;c.height=h*3;const g=c.getContext('2d');const sc=Math.min(maxH*3/im.height,maxW*3/im.width);const dw=im.width*sc,dh=im.height*sc;
 g.fillStyle='rgba(8,18,0,.28)';g.beginPath();g.ellipse(cx*3,baseY*3,dw*.32,dw*.09,0,0,7);g.fill();g.drawImage(im,cx*3-dw/2,baseY*3-dh*.97,dw,dh);c.w=w;c.h=h;c.envArt=1;return c}
let envDone=0;
function envArtTick(){if(envDone||!artOn()||typeof treeV==='undefined'||!treeV.length)return;let pend=0,any=0;const get=n=>{if(!ARTS.has(n))return null;const im=artImg(n);if(!im){pend++;return null}return im};
 for(const list of Object.values(ENVSWAP))for(const [n,ix] of list){const im=get(n);if(im&&!(treeV[ix]&&treeV[ix].envArt)){treeV[ix]=envFit(im,44,56,51,24,54,44);any=1}}
 for(const [t,n,mh,mw] of [[2,'e_gold',26,34],[3,'e_stone',26,34],[4,'e_berry',25,30],[6,'e_iron',26,34],[8,'e_he3',26,34],[9,'e_ice',26,34]]){const im=get(n);if(im&&resV[t]&&!(resV[t][0]&&resV[t][0].envArt)){for(let v=0;v<3;v++)resV[t][v]=envFit(im,34,30,25,17,mh*(1-v*.08),mw);any=1}}
 if(any&&typeof makeSway==='function')makeSway();if(!pend)envDone=1}
setInterval(()=>{try{envArtTick()}catch(e){}},1500);
// Painted ground textures add fine detail to the ground's own colours.
const GTEX={};
function gtexLoad(){let nw=0;for(const k of ['grass','dirt','sand','snow','cliff','cobble','field0','field1','field2']){const n='t_'+k;if(GTEX[k]||!ARTS.has(n))continue;const im=artImg(n);if(!im)continue;const S0=1024,c=document.createElement('canvas');c.width=S0;c.height=S0;const g=c.getContext('2d');g.drawImage(im,0,0,S0,S0);const d=g.getImageData(0,0,S0,S0).data;const rgb=new Uint8Array(S0*S0*3),L=new Float32Array(S0*S0);let m=0;for(let i=0;i<S0*S0;i++){rgb[i*3]=d[i*4];rgb[i*3+1]=d[i*4+1];rgb[i*3+2]=d[i*4+2];const v=d[i*4]*.3+d[i*4+1]*.55+d[i*4+2]*.15;L[i]=v;m+=v}m/=S0*S0;for(let i=0;i<L.length;i++)L[i]=clamp(L[i]/m,.55,1.45);GTEX[k]={w:S0,rgb,L};nw=1}if(nw&&typeof S!=='undefined'&&S&&S.seed!=null&&typeof renderGround==='function'){if(typeof groundAll==='function')groundAll();else renderGround(S.seed)}}
setInterval(()=>{try{if(typeof ARTS!=='undefined')gtexLoad()}catch(e){}},1500);
function gtexAt(k,wx,wy){const T=GTEX[k];if(!T)return 1;if(T.L){const w=T.w,x=((wx*42)|0)&(w-1),y=((wy*42)|0)&(w-1);return T.L[y*w+x]}const x=((wx*42)|0)&255,y=((wy*42)|0)&255;return T[y*256+x]}
function gtexRGB(k,wx,wy){const T=GTEX[k];if(!T||!T.rgb)return null;const w=T.w,rgb=T.rgb;
 const samp=(sc,ox,oy)=>{const x=((wx*sc+ox)|0)&(w-1),y=((wy*sc+oy)|0)&(w-1),i=(y*w+x)*3;return [rgb[i],rgb[i+1],rgb[i+2]]};
 const a=samp(46,0,0),b=samp(19,w*0.37,w*0.21);return [a[0]*.62+b[0]*.38,a[1]*.62+b[1]*.38,a[2]*.62+b[2]*.38]}
