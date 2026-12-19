/* ---------- sprites: isometric 3D kit ---------- */
const sprC=new Map();
const HW=32,HH=16,ZS=32;
const LV=(()=>{const v=[.3,.85,1.15],n=Math.hypot(...v);return v.map(a=>a/n)})();
const VV=[.577,.577,.577];
const PJ=(x,y,z)=>[(x-y)*HW,(x+y)*HH-(z||0)];
function shade(hex,f){const n=parseInt(hex.slice(1),16);let r=n>>16,g=n>>8&255,b=n&255;if(f<0){r*=1+f;g*=1+f;b*=1+f}else{r+=(255-r)*f;g+=(255-g)*f;b+=(255-b)*f}const hx=v=>Math.round(clamp(v,0,255)).toString(16).padStart(2,'0');return'#'+hx(r)+hx(g)+hx(b)}
function mul(hex,f){const n=parseInt(hex.slice(1),16);return`rgb(${Math.min(255,(n>>16)*f)|0},${Math.min(255,(n>>8&255)*f)|0},${Math.min(255,(n&255)*f)|0})`}
function rr(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
let SOFTE=true;
/* material grain: fine and medium noise plus grime toward the base, so flat paint reads as stone, wood, cloth */
function grainPass(c,o={}){const w=c.width,h=c.height;if(!w||!h)return c;const g=c.getContext('2d');const id=readPx(c,0,0,w,h),d=id.data;const fine=o.fine??.07,med=o.med??.06,grime=o.grime??.12,sc=o.sc||3;
 const hsh=(x,y)=>{let n=(x*374761393+y*668265263)|0;n=(n^(n>>>13))*1274126177|0;return ((n^(n>>>16))>>>0)/4294967295};const vn=(x,y)=>{const xi=Math.floor(x),yi=Math.floor(y),fx=x-xi,fy=y-yi;const a=hsh(xi,yi),b=hsh(xi+1,yi),c2=hsh(xi,yi+1),e=hsh(xi+1,yi+1);const ux=fx*fx*(3-2*fx),uy=fy*fy*(3-2*fy);return (a*(1-ux)+b*ux)*(1-uy)+(c2*(1-ux)+e*ux)*uy};
 let y0=h,y1=0;for(let y=0;y<h;y++)for(let x=0;x<w;x+=3)if(d[(y*w+x)*4+3]>200){if(y<y0)y0=y;y1=y;break}const inv=1/Math.max(1,y1-y0);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const o4=(y*w+x)*4;if(d[o4+3]<200)continue;const f=1+(hsh(x,y)-.5)*2*fine+(vn(x/(sc*2.2),y/(sc*2.2))-.5)*2*med-Math.max(0,(y-y0)*inv-.7)/.3*grime-(o.streak?Math.max(0,vn(x/(sc*1.1)+50,y/(sc*14))-.62)*o.streak:0);d[o4]*=f;d[o4+1]*=f;d[o4+2]*=f}
 g.putImageData(id,0,0);return c}
/* read pixels through a scratch canvas made for reading, so sprite canvases stay fast to draw */let PXC=null,PXG=null;function readPx(c,x,y,w,h){x=Math.round(x);y=Math.round(y);w=Math.max(1,Math.round(w));h=Math.max(1,Math.round(h));if(!PXC){PXC=document.createElement('canvas');PXG=PXC.getContext('2d',{willReadFrequently:true})}if(PXC.width<w||PXC.height<h){PXC.width=Math.max(PXC.width,w);PXC.height=Math.max(PXC.height,h)}PXG.clearRect(0,0,w,h);PXG.drawImage(c,x,y,w,h,0,0,w,h);return PXG.getImageData(0,0,w,h)}
function defineEdges(c,px,col){const g=c.getContext('2d'),w=c.width,h=c.height;const id=readPx(c,0,0,w,h),d=id.data;const m=new Uint8Array(w*h);
 for(let i=0;i<w*h;i++)m[i]=d[i*4+3]>150?1:0;const n=parseInt(col.slice(1),16),cr=n>>16,cg=n>>8&255,cb=n&255;const r2=px*px+.5;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x;if(m[i])continue;let hit=false;
  for(let dy=-px;dy<=px&&!hit;dy++){const yy=y+dy;if(yy<0||yy>=h)continue;for(let dx=-px;dx<=px;dx++){if(dx*dx+dy*dy>r2)continue;const xx=x+dx;if(xx>=0&&xx<w&&m[yy*w+xx]){hit=true;break}}}
  if(hit){const o=i*4,a=d[o+3]/255;let nr=cr,ng=cg,nb=cb;for(const q of [i-1,i+1,i-w,i+w])if(q>=0&&q<w*h&&m[q]){nr=d[q*4]*.42+cr*.25;ng=d[q*4+1]*.42+cg*.25;nb=d[q*4+2]*.42+cb*.25;break}const k=SOFTE?.45:.9;d[o]=nr*k+d[o]*(1-k)*a;d[o+1]=ng*k+d[o+1]*(1-k)*a;d[o+2]=nb*k+d[o+2]*(1-k)*a;d[o+3]=255*Math.max(k,a)}}
 g.putImageData(id,0,0);return c}
function fnorm(p,c){const u=[(p[1][0]-p[0][0])*ZS,(p[1][1]-p[0][1])*ZS,p[1][2]-p[0][2]],v=[(p[2][0]-p[0][0])*ZS,(p[2][1]-p[0][1])*ZS,p[2][2]-p[0][2]];
 let n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];const l=Math.hypot(n[0],n[1],n[2])||1;n=[n[0]/l,n[1]/l,n[2]/l];
 if(c){let fx=0,fy=0,fz=0;for(const q of p){fx+=q[0];fy+=q[1];fz+=q[2]}fx/=p.length;fy/=p.length;fz/=p.length;if(n[0]*(fx-c[0])*ZS+n[1]*(fy-c[1])*ZS+n[2]*(fz-c[2])<0)n=[-n[0],-n[1],-n[2]]}return n}
function Q(p,s,t){const a0=p[0][0]+(p[1][0]-p[0][0])*s,a1=p[0][1]+(p[1][1]-p[0][1])*s,a2=p[0][2]+(p[1][2]-p[0][2])*s,b0=p[3][0]+(p[2][0]-p[3][0])*s,b1=p[3][1]+(p[2][1]-p[3][1])*s,b2=p[3][2]+(p[2][2]-p[3][2])*s;return PJ(a0+(b0-a0)*t,a1+(b1-a1)*t,a2+(b2-a2)*t)}
function seg(g,p,s0,t0,s1,t1){const a=Q(p,s0,t0),b=Q(p,s1,t1);g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1])}
function sub(g,p,s0,s1,t0,t1){const a=Q(p,s0,t0),b=Q(p,s1,t0),c=Q(p,s1,t1),d=Q(p,s0,t1);g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.lineTo(c[0],c[1]);g.lineTo(d[0],d[1]);g.closePath()}
let FNS=false;const flen=(a,c)=>Math.hypot((c[0]-a[0])*ZS,(c[1]-a[1])*ZS,c[2]-a[2]);
function face(g,p,col,tex,c,o){if(p.length===3)p=[p[0],p[1],p[2],p[2]];const n=fnorm(p,c);if(n[0]*VV[0]+n[1]*VV[1]+n[2]*VV[2]<=.002&&!(o&&o.force))return false;
 const b=.52+.55*Math.max(0,n[0]*LV[0]+n[1]*LV[1]+n[2]*LV[2]);const s=p.map(q=>PJ(q[0],q[1],q[2]));
 g.beginPath();g.moveTo(s[0][0],s[0][1]);for(let i=1;i<4;i++)g.lineTo(s[i][0],s[i][1]);g.closePath();g.fillStyle=mul(col,b);g.fill();
 if(tex){g.save();g.clip();const pt=PTX[tex];if(!(pt&&ptexFace(g,p,pt[0],b,pt[1]))){const fb=pt?pt[2]:tex;if(fb)texture(g,p,fb,col,b)}g.restore()}
 if(!(o&&o.ns)&&!FNS){g.beginPath();g.moveTo(s[0][0],s[0][1]);for(let i=1;i<4;i++)g.lineTo(s[i][0],s[i][1]);g.closePath();g.strokeStyle=mul(col,b*.5);g.lineWidth=.7;g.stroke()}
 return true}
/* painted surfaces for pieces that must join their neighbours (walls, palisades): [painting, screen px per texture tile, drawn fallback] */
const PTX={pstone:['t_wallstone',210,'stone'],psand:['t_wallsand',210,'sand'],pwood:['t_palwood',150,null],pbrick:['t_wallbrick',260,'stone'],pconc:['t_wallconc',300,'stone']};let WERA='',NOCREN=false;
// fill the current (clipped) path with a painted texture laid along the face's own axes, then shade it like the drawn faces
function ptexFace(g,p,n,b,ts){const im=typeof ptexImg==='function'?ptexImg(n):null;if(!im)return false;const s=p.map(q=>PJ(q[0],q[1],q[2]));
 const Lu=Math.hypot(s[1][0]-s[0][0],s[1][1]-s[0][1])||1,Lv=Math.hypot(s[3][0]-s[0][0],s[3][1]-s[0][1])||1;ptexFill(g,im,s[0],s[1],s[3],Lu/ts,Lv/ts);
 if(b<1){g.fillStyle=`rgba(20,14,8,${Math.min(.6,(1-b)*.9)})`;g.fill()}else if(b>1){g.fillStyle=`rgba(255,240,210,${Math.min(.25,(b-1)*.7)})`;g.fill()}return true}
function ptexFill(g,im,a,b,d,ru,rv){const pat=g.createPattern(im,'repeat');if(!pat)return;const W=im.width,H=im.height;
 // ru/rv = how many copies of the painting fit along each edge
 pat.setTransform(new DOMMatrix([(b[0]-a[0])/(ru*W),(b[1]-a[1])/(ru*W),(d[0]-a[0])/(rv*H),(d[1]-a[1])/(rv*H),a[0],a[1]]));g.fillStyle=pat;g.fill()}
function texture(g,p,k,col,b){const Lu=flen(p[0],p[1]),Lv=Math.max(flen(p[0],p[3]),flen(p[1],p[2]));const dark=mul(col,b*.6),lite=mul(col,Math.min(1.4,b*1.22));g.lineWidth=.7;
 if(k==='stone'){const rows=Math.max(2,Math.round(Lv/5.5)),cols=Math.max(2,Math.round(Lu/9));{let sd=Math.round(Lu*13+Lv*7)+1;const rn=()=>{sd=(sd*9301+49297)%233280;return sd/233280};for(let r=0;r<rows;r++)for(let c=0;c<=cols;c++){const v=rn();const s0=(c-(r%2?.5:0))/cols;g.fillStyle=v<.5?`rgba(0,0,0,${.03+v*.16})`:`rgba(255,248,230,${(v-.5)*.2})`;sub(g,p,Math.max(0,s0),Math.min(1,s0+1/cols),r/rows,(r+1)/rows);g.fill();if(r>=rows-2&&rn()<.25){g.fillStyle='rgba(70,100,40,.22)';sub(g,p,Math.max(0,s0),Math.min(1,s0+.6/cols),(r+.5)/rows,(r+1)/rows);g.fill()}}}g.fillStyle='rgba(255,255,255,.08)';for(let r=0;r<rows;r++)for(let c=0;c<cols;c++)if((r*7+c*13)%4===0){sub(g,p,(c+(r%2?.5:0))/cols,(c+.9+(r%2?.5:0))/cols,r/rows,(r+.9)/rows);g.fill()}
  g.fillStyle='rgba(0,0,0,.07)';for(let r=0;r<rows;r++)for(let c=0;c<cols;c++)if((r*5+c*3)%5===0){sub(g,p,c/cols,(c+.9)/cols,r/rows,(r+.9)/rows);g.fill()}
  g.strokeStyle=dark;g.globalAlpha=.7;g.beginPath();for(let r=1;r<rows;r++)seg(g,p,0,r/rows,1,r/rows);for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){const s=(c+(r%2?.5:0))/cols;if(s>0&&s<1)seg(g,p,s,r/rows,s,(r+1)/rows)}g.stroke();g.strokeStyle=lite;g.globalAlpha=.35;g.beginPath();for(let r=1;r<rows;r++)seg(g,p,0,(r+.12)/rows,1,(r+.12)/rows);g.stroke();g.globalAlpha=1}
 else if(k==='plank'){g.strokeStyle=dark;g.beginPath();const n=Math.max(3,Math.round(Lu/4));for(let i=1;i<n;i++)seg(g,p,i/n,0,i/n,1);g.stroke();g.strokeStyle=lite;g.globalAlpha=.4;g.beginPath();for(let i=0;i<n;i++)seg(g,p,(i+.3)/n,0,(i+.3)/n,1);g.stroke();g.globalAlpha=1}
 else if(k==='log'){const n=Math.max(3,Math.round(Lv/4));for(let i=0;i<n;i++){g.strokeStyle=dark;g.beginPath();seg(g,p,0,i/n,1,i/n);g.stroke();g.strokeStyle=lite;g.globalAlpha=.5;g.beginPath();seg(g,p,0,(i+.5)/n,1,(i+.5)/n);g.stroke();g.globalAlpha=1}}
 else if(k==='timber'){g.fillStyle='rgba(120,110,95,.55)';sub(g,p,0,1,0,.22);g.fill();g.strokeStyle='#4a2f1a';g.lineWidth=1.5;g.beginPath();seg(g,p,0,.22,1,.22);seg(g,p,0,.6,1,.6);seg(g,p,0,.97,1,.97);const n=Math.max(2,Math.round(Lu/13));for(let i=0;i<=n;i++)seg(g,p,i/n,.22,i/n,1);for(let i=0;i<n;i++){if(i%2)seg(g,p,i/n,.6,(i+1)/n,.97);else seg(g,p,(i+1)/n,.6,i/n,.97)}g.stroke()}
 else if(k==='east'){g.strokeStyle='#3b2a20';g.lineWidth=1.5;g.beginPath();const n=Math.max(2,Math.round(Lu/12));for(let i=0;i<=n;i++)seg(g,p,i/n,0,i/n,1);seg(g,p,0,.95,1,.95);seg(g,p,0,.16,1,.16);g.stroke();g.fillStyle='#5a4a40';sub(g,p,0,1,0,.15);g.fill()}
 else if(k==='sand'){g.strokeStyle=mul(col,b*.86);g.beginPath();const rows=Math.max(2,Math.round(Lv/7));for(let r=1;r<rows;r++)seg(g,p,0,r/rows,1,r/rows);g.stroke();g.fillStyle='rgba(255,255,255,.12)';sub(g,p,0,1,.9,1);g.fill()}
 else if(k==='tile'){const rows=Math.max(3,Math.round(Lv/3.4)),cols=Math.max(3,Math.round(Lu/3.6));{let sd=Math.round(Lu*11+Lv*5)+3;const rn=()=>{sd=(sd*9301+49297)%233280;return sd/233280};for(let r=0;r<rows;r++){g.fillStyle='rgba(0,0,0,.14)';sub(g,p,0,1,(r+.72)/rows,(r+1)/rows);g.fill();for(let c=0;c<cols;c++){const v=rn();if(v<.35||v>.75){const s0=(c+(r%2?.5:0))/cols;g.fillStyle=v<.35?`rgba(40,10,0,${.05+v*.25})`:`rgba(255,220,170,${(v-.75)*.45})`;sub(g,p,Math.max(0,s0),Math.min(1,s0+1/cols),r/rows,(r+.75)/rows);g.fill()}}}}g.strokeStyle=dark;g.beginPath();for(let r=1;r<rows;r++)seg(g,p,0,r/rows,1,r/rows);g.stroke();
  g.globalAlpha=.55;g.beginPath();for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){const s=(c+(r%2?.5:0))/cols;if(s>0&&s<1)seg(g,p,s,r/rows,s,(r+.8)/rows)}g.stroke();
  g.strokeStyle=lite;g.globalAlpha=.4;g.beginPath();for(let r=0;r<rows;r++)seg(g,p,0,(r+.2)/rows,1,(r+.2)/rows);g.stroke();g.globalAlpha=1}
 else if(k==='thatch'){let sd=Math.round(Lu*7+Lv*3);const rnd2=()=>{sd=(sd*9301+49297)%233280;return sd/233280};const n=Math.round(Lu*Lv/7);g.lineWidth=.8;
  for(let i=0;i<n;i++){const s=rnd2(),t=rnd2();g.strokeStyle=rnd2()<.5?dark:lite;g.globalAlpha=.7;g.beginPath();seg(g,p,s,t,s+(rnd2()-.5)*.04,Math.min(1,t+.14));g.stroke()}
  g.globalAlpha=.5;g.strokeStyle=dark;g.lineWidth=1.1;g.beginPath();for(let r=1;r<5;r++)seg(g,p,0,r/5,1,r/5);g.stroke();g.globalAlpha=1}
 else if(k==='slate'){const rows=Math.max(3,Math.round(Lv/3.2));g.strokeStyle=dark;g.beginPath();for(let r=1;r<rows;r++)seg(g,p,0,r/rows,1,r/rows);g.stroke();g.strokeStyle=lite;g.globalAlpha=.5;g.beginPath();const cols=Math.max(3,Math.round(Lu/3));for(let c=1;c<cols;c++)seg(g,p,c/cols,0,c/cols,1);g.stroke();g.globalAlpha=1}
 if(k!=='tile'&&k!=='thatch'&&k!=='slate'){const A=Q(p,.5,0),Bq=Q(p,.5,.4);const gr=g.createLinearGradient(A[0],A[1],Bq[0],Bq[1]);gr.addColorStop(0,'rgba(0,0,0,.3)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;sub(g,p,0,1,0,.4);g.fill()}}
function box3(g,x,y,z,w,d,h,col,tex,topCol,topTex,feat){const c=[x+w/2,y+d/2,z+h/2];
 const fx=[[x+w,y,z],[x+w,y+d,z],[x+w,y+d,z+h],[x+w,y,z+h]],fy=[[x+w,y+d,z],[x,y+d,z],[x,y+d,z+h],[x+w,y+d,z+h]],top=[[x,y,z+h],[x+w,y,z+h],[x+w,y+d,z+h],[x,y+d,z+h]];
 if(face(g,fx,col,tex,c)&&feat&&feat.x)feat.x(fx);if(face(g,fy,col,tex,c)&&feat&&feat.y)feat.y(fy);if(topCol)face(g,top,topCol,topTex,c);return{fx,fy,top}}
function door(g,f,w,h,s,col){g.fillStyle='#22140a';sub(g,f,s-w/2,s+w/2,0,h);g.fill();g.strokeStyle='#0f0804';g.lineWidth=.9;g.stroke();g.fillStyle='rgba(120,80,40,.6)';sub(g,f,s-w/2+.02,s+w/2-.02,0,h*.9);g.fill();g.strokeStyle='rgba(30,16,6,.8)';g.lineWidth=.6;g.beginPath();seg(g,f,s,0,s,h*.9);g.stroke();if(col){g.fillStyle=col;sub(g,f,s-w/2,s+w/2,h,h+.07);g.fill()}}
function win(g,f,s,px,t0=.45,t1=.75){const w=(px||4.5)/flen(f[0],f[1]);const L=flen(f[0],f[1]);if(L>6){g.fillStyle='rgba(235,225,200,.85)';sub(g,f,s-w/2-.6/L,s+w/2+.6/L,t1,t1+.05);g.fill();g.fillStyle='rgba(60,40,25,.85)';sub(g,f,s-w/2-.5/L,s+w/2+.5/L,t0-.05,t0);g.fill();const sw=w*.42;g.fillStyle='#5a3a22';sub(g,f,s-w/2-sw,s-w/2,t0,t1);g.fill();sub(g,f,s+w/2,s+w/2+sw,t0,t1);g.fill();g.strokeStyle='rgba(20,10,4,.7)';g.lineWidth=.4;g.beginPath();seg(g,f,s-w/2-sw/2,t0,s-w/2-sw/2,t1);seg(g,f,s+w/2+sw/2,t0,s+w/2+sw/2,t1);g.stroke();
  if(((s*97+t0*31)*7|0)%3===0){g.fillStyle='#6a4426';sub(g,f,s-w/2,s+w/2,t0-.08,t0-.02);g.fill();for(let k=0;k<4;k++){g.fillStyle=['#d8384a','#f0d040','#e86aa0','#ffffff'][k];sub(g,f,s-w/2+k*w/4,s-w/2+(k+.6)*w/4,t0-.02,t0+.02);g.fill()}g.fillStyle='#3f7a2e';sub(g,f,s-w/2,s+w/2,t0-.03,t0-.01);g.fill()}}g.fillStyle='#24160c';sub(g,f,s-w/2,s+w/2,t0,t1);g.fill();g.fillStyle='rgba(255,205,120,.5)';sub(g,f,s-w/2,s,t0,(t0+t1)/2);g.fill();g.strokeStyle='rgba(25,14,6,.85)';g.lineWidth=.8;sub(g,f,s-w/2,s+w/2,t0,t1);g.stroke();g.fillStyle='rgba(255,255,255,.25)';sub(g,f,s-w/2-.01,s+w/2+.01,t0-.04,t0);g.fill()}
function gable(g,x,y,z,w,d,rh,ov,col,tex,wcol,axis){const M=axis==='y'?(a,b,c)=>[b,a,c]:(a,b,c)=>[a,b,c];let X=x,Y=y,Wd=w,D=d;if(axis==='y'){X=y;Y=x;Wd=d;D=w}
 const zr=z+rh,ze=z-ov/(D/2)*rh,ex0=X-ov,ex1=X+Wd+ov,ey0=Y-ov,ey1=Y+D+ov,ym=Y+D/2;const c=M(X+Wd/2,Y+D/2,z+rh/3);
 face(g,[M(ex1,ey0,ze),M(ex0,ey0,ze),M(ex0,ym,zr),M(ex1,ym,zr)],col,tex,c);face(g,[M(X,Y+D,z),M(X,Y,z),M(X,ym,zr)],wcol,null,c);
 const e1=[M(X+Wd,Y,z),M(X+Wd,Y+D,z),M(X+Wd,ym,zr)];face(g,e1,wcol,null,c);face(g,[M(ex0,ey1,ze),M(ex1,ey1,ze),M(ex1,ym,zr),M(ex0,ym,zr)],col,tex,c);
 const a=PJ(...M(ex0,ym,zr)),b=PJ(...M(ex1,ym,zr));g.strokeStyle='rgba(255,240,215,.4)';g.lineWidth=1.3;g.beginPath();g.moveTo(a[0],a[1]-.4);g.lineTo(b[0],b[1]-.4);g.stroke();return{e1,M,X,Y,Wd,D,zr,ym}}
function hip(g,x,y,z,w,d,rh,ov,col,tex,up){const ex0=x-ov,ex1=x+w+ov,ey0=y-ov,ey1=y+d+ov,ze=z-ov*.6*rh/Math.max(.3,Math.min(w,d)/2);let r0,r1;
 if(w>=d){r0=[x+d/2,y+d/2,z+rh];r1=[x+w-d/2,y+d/2,z+rh]}else{r0=[x+w/2,y+w/2,z+rh];r1=[x+w/2,y+d-w/2,z+rh]}const c=[x+w/2,y+d/2,z];
 let N,Wf,Sf,E;if(w>=d){N=[[ex1,ey0,ze],[ex0,ey0,ze],r0,r1];Wf=[[ex0,ey0,ze],[ex0,ey1,ze],r0,r0];Sf=[[ex0,ey1,ze],[ex1,ey1,ze],r1,r0];E=[[ex1,ey1,ze],[ex1,ey0,ze],r1,r1]}
 else{N=[[ex1,ey0,ze],[ex0,ey0,ze],r0,r0];Wf=[[ex0,ey0,ze],[ex0,ey1,ze],r1,r0];Sf=[[ex0,ey1,ze],[ex1,ey1,ze],r1,r1];E=[[ex1,ey1,ze],[ex1,ey0,ze],r0,r1]}
 face(g,N,col,tex,c);face(g,Wf,col,tex,c);face(g,E,col,tex,c);face(g,Sf,col,tex,c);
 g.strokeStyle='rgba(255,240,215,.3)';g.lineWidth=1.1;g.beginPath();for(const [a,b] of [[[ex1,ey1,ze],r1],[[ex0,ey1,ze],w>=d?r0:r1],[[ex1,ey0,ze],w>=d?r1:r0]]){const A=PJ(...a),Bp=PJ(...b);g.moveTo(A[0],A[1]);g.lineTo(Bp[0],Bp[1])}g.stroke();
 if(up){g.strokeStyle=mul(col,.7);g.lineWidth=2.2;g.lineCap='round';for(const q of [[ex0,ey1],[ex1,ey1],[ex1,ey0],[ex0,ey0]]){const A=PJ(q[0],q[1],ze),dx=(q[0]-(x+w/2))-(q[1]-(y+d/2));g.beginPath();g.moveTo(A[0],A[1]);g.quadraticCurveTo(A[0]+Math.sign(dx)*4,A[1],A[0]+Math.sign(dx)*6,A[1]-6);g.stroke()}g.lineCap='butt'}}
function cyl(g,cx,cy,z,r,h,col,tex,topCol){const n=14,c=[cx,cy,z+h/2],pts=[];for(let i=0;i<n;i++){const a=i/n*Math.PI*2;pts.push([cx+Math.cos(a)*r,cy+Math.sin(a)*r])}
 for(let i=0;i<n;i++){const a=pts[i],b=pts[(i+1)%n];face(g,[[a[0],a[1],z],[b[0],b[1],z],[b[0],b[1],z+h],[a[0],a[1],z+h]],col,tex,c,{ns:1})}
 if(topCol){const s=pts.map(p=>PJ(p[0],p[1],z+h));g.beginPath();g.moveTo(s[0][0],s[0][1]);for(const q of s)g.lineTo(q[0],q[1]);g.closePath();g.fillStyle=mul(topCol,1);g.fill();g.strokeStyle=mul(topCol,.5);g.lineWidth=.7;g.stroke()}}
function cone(g,cx,cy,z,r,h,col,tex){const n=14,c=[cx,cy,z+h/3];for(let i=0;i<n;i++){const a=i/n*Math.PI*2,b=(i+1)/n*Math.PI*2;face(g,[[cx+Math.cos(a)*r,cy+Math.sin(a)*r,z],[cx+Math.cos(b)*r,cy+Math.sin(b)*r,z],[cx,cy,z+h]],col,tex,c,{ns:1})}}
function dome(g,cx,cy,z,r,col){const lat=6,lon=16,R=r*ZS,c=[cx,cy,z];for(let i=0;i<lat;i++){const p0=i/lat*Math.PI/2,p1=(i+1)/lat*Math.PI/2;for(let j=0;j<lon;j++){const a0=j/lon*Math.PI*2,a1=(j+1)/lon*Math.PI*2;
 const pt=(p,a)=>[cx+Math.cos(a)*Math.cos(p)*r,cy+Math.sin(a)*Math.cos(p)*r,z+Math.sin(p)*R*.95];face(g,[pt(p0,a0),pt(p0,a1),pt(p1,a1),pt(p1,a0)],col,null,c,{ns:1})}}
 const t=PJ(cx,cy,z+R*.95);g.strokeStyle='#e8c15a';g.lineWidth=1.6;g.beginPath();g.moveTo(t[0],t[1]);g.lineTo(t[0],t[1]-7);g.stroke();g.fillStyle='#e8c15a';g.beginPath();g.arc(t[0],t[1]-7.5,1.6,0,7);g.fill()}
function banner(g,x,y,z,col,h=18){const p=PJ(x,y,z);g.strokeStyle='#2a1c10';g.lineWidth=1.5;g.beginPath();g.moveTo(p[0],p[1]);g.lineTo(p[0],p[1]-h);g.stroke();
 g.fillStyle=col;g.beginPath();g.moveTo(p[0],p[1]-h);g.quadraticCurveTo(p[0]+7,p[1]-h+1,p[0]+13,p[1]-h+3.5);g.quadraticCurveTo(p[0]+7,p[1]-h+6.5,p[0],p[1]-h+8);g.fill();g.strokeStyle='rgba(0,0,0,.45)';g.lineWidth=.6;g.stroke();
 g.fillStyle='#e8c15a';g.beginPath();g.arc(p[0],p[1]-h-1,1.4,0,7);g.fill()}
function hull(pts){pts=pts.slice().sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const cr=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]);const lo=[],up=[];for(const p of pts){while(lo.length>=2&&cr(lo[lo.length-2],lo[lo.length-1],p)<=0)lo.pop();lo.push(p)}for(let i=pts.length-1;i>=0;i--){const p=pts[i];while(up.length>=2&&cr(up[up.length-2],up[up.length-1],p)<=0)up.pop();up.push(p)}up.pop();lo.pop();return lo.concat(up)}
function shadow3(g,x,y,w,d,h){const k=h/ZS,ox=-LV[0]/LV[2]*k*.9,oy=-LV[1]/LV[2]*k*.9;const pts=[];for(const [a,b] of [[x,y],[x+w,y],[x+w,y+d],[x,y+d]]){pts.push(PJ(a,b,0),PJ(a+ox,b+oy,0))}
 const hp=hull(pts);g.fillStyle='rgba(20,15,5,.3)';g.beginPath();g.moveTo(hp[0][0],hp[0][1]);for(const q of hp)g.lineTo(q[0],q[1]);g.closePath();g.fill()}
function merlons(g,x,y,z,w,d,col,tex){const s=.25,m=.14;FNS=true;const list=[];for(let t=.04;t<w-.05;t+=s){list.push([x+t,y]);list.push([x+t,y+d-m])}for(let t=.04+s;t<d-.05;t+=s){list.push([x,y+t]);list.push([x+w-m,y+t])}
 list.sort((a,b)=>a[0]+a[1]-b[0]-b[1]);for(const [a,b] of list)box3(g,a,b,z,m,m,5,col,null,shade(col,.15));FNS=false}
const SP={
 west:{wall:'#efe3c6',wallTex:'timber',big:'#d8c094',bigTex:'stone',stone:'#ccb68c',roof:'#bc5a30',roofTex:'tile',kind:'gable',wood:'#6b4a2c'},
 east:{wall:'#efe9da',wallTex:'east',big:'#ece5d3',bigTex:'east',stone:'#b9b4a6',roof:'#4b5d67',roofTex:'slate',kind:'pagoda',wood:'#5a3a26'},
 mid:{wall:'#dcbf8b',wallTex:'sand',big:'#d6b884',bigTex:'sand',stone:'#ccb689',roof:'#e4cd9c',roofTex:null,kind:'flat',dome:'#3f8f93',wood:'#7a5636'},
 norse:{wall:'#8b6443',wallTex:'log',big:'#806048',bigTex:'plank',stone:'#9a958a',roof:'#9a8650',roofTex:'thatch',kind:'steep',wood:'#5e4129'}};
function sroof(g,st,x,y,z,w,d,rh,ov,axis,wcol){const k=st.kind;
 if(k==='gable')return gable(g,x,y,z,w,d,rh,ov,st.roof,st.roofTex,wcol,axis);
 if(k==='steep'){const r=gable(g,x,y,z,w,d,rh*1.45,ov+.04,st.roof,st.roofTex,wcol,axis);const a=PJ(...r.M(r.X+r.Wd,r.ym,r.zr));g.strokeStyle='#3a2716';g.lineWidth=2;g.lineCap='round';g.beginPath();g.moveTo(a[0]-6,a[1]+7);g.lineTo(a[0]+4,a[1]-6);g.moveTo(a[0]+6,a[1]+7);g.lineTo(a[0]-4,a[1]-6);g.stroke();g.lineCap='butt';return r}
 if(k==='pagoda')return hip(g,x,y,z,w,d,rh*.85,ov+.12,st.roof,st.roofTex,true);
 if(k==='yurt')return hip(g,x,y,z,w,d,rh*.75,.03,st.roof,st.roofTex,false);
 merlons(g,x,y,z,w,d,shade(wcol,-.06))}
function hut(g,st,x,y,w,d,h,rh,axis,o={}){const flat=st.kind==='flat';const wc=o.wall||st.wall;box3(g,x,y,0,w,d,h,wc,o.tex||st.wallTex,flat?st.roof:null,null,o.feat);sroof(g,st,x,y,h,w,d,rh,o.ov??.12,axis,wc)}
const ZMX={wire:36,trench:30,btower:140,well:50,pgate:56,tc:150,castle:150,tower:140,palisade:46,wall:56,gate:78,field:10,farmstead:100,storehouse:70,dock:70,pier:50,market:100,temple:170,sentry:100,outpost:80,corral:44,wonder:240,barracks:110,range:110,stable:100,smith:110,workshop:110,house:90};
function model(g,type,sk,col,tier=2,o=-1){let st=tierStyle(sk,tier);if(o===0&&tier>=1&&S&&S.opts&&ROOFS[S.opts.roof]&&st.kind!=='flat')st=Object.assign({},st,ROOFS[S.opts.roof]);const bigO=(feat)=>({wall:st.big,tex:st.bigTex,feat});
 switch(type==='btower'?'tower':type==='factory'||type==='airfield'?'smith':type==='radar'||type==='sam'?'outpost':type==='bunker'||type==='coastgun'?'tower':type==='refinery'||type==='powerplant'?'smith':type==='station'?'storehouse':type){
 case 'well':{shadow3(g,.1,.1,.8,.8,30);cyl(g,.5,.5,0,.36,8,'#a09a8e','stone','#2c4a66');FNS=true;box3(g,.16,.46,0,.07,.07,24,'#6b4a2c',null,'#7a5634');box3(g,.78,.46,0,.07,.07,24,'#6b4a2c',null,'#7a5634');FNS=false;box3(g,.08,.34,24,.86,.32,4,'#7a4a2c','thatch','#9a6a3a');break}
 case 'house':{shadow3(g,.3,.35,1.4,1.3,40);hut(g,st,.3,.35,1.4,1.3,20,16,'x',{feat:{y:f=>{door(g,f,.2,.62,.3,col);win(g,f,.72)},x:f=>win(g,f,.5)}});
  if(st.kind==='flat'){box3(g,.45,.5,20,.6,.55,10,st.wall,st.wallTex,st.roof,null,{x:f=>win(g,f,.5,3.5,.3,.7)});merlons(g,.45,.5,30,.6,.55,st.wall)}else box3(g,1.2,.55,26,.18,.18,16,st.stone,'stone',shade(st.stone,-.2));break}
 case 'tc':{shadow3(g,.25,.25,3.5,3.5,90);hut(g,st,.25,.25,3.5,3.5,24,16,'x',bigO({y:f=>{door(g,f,.13,.62,.5,col);for(const s of [.16,.3,.7,.84])win(g,f,s,4)},x:f=>{for(const s of [.18,.39,.61,.82])win(g,f,s,4)}}));
  const kz=st.kind==='flat'?24:30;box3(g,1.3,1.3,kz,1.4,1.4,62-kz+12,st.big,st.bigTex,st.kind==='flat'?st.roof:null,null,{y:f=>{win(g,f,.35,5,.45,.75);win(g,f,.65,5,.45,.75)},x:f=>{win(g,f,.5,5,.45,.75)}});
  if(st.kind==='flat'){merlons(g,1.3,1.3,74,1.4,1.4,st.big);dome(g,2,2,74,.5,st.dome);banner(g,2.7,2.7,79,col,20)}else{sroof(g,st,1.3,1.3,74,1.4,1.4,20,.12,'y',st.big);banner(g,2,2,74+(st.kind==='steep'?30:21),col,20)}
  for(const [a,b] of [[.25,3.75],[3.75,3.75]]){const p=PJ(a,b,0);g.fillStyle='#4a3a2a';g.fillRect(p[0]-2,p[1]-8,4,8)}break}
 case 'farmstead':{shadow3(g,.3,.3,1.4,1.4,50);hut(g,st,.3,.3,1.4,1.4,28,18,'x',{feat:{y:f=>door(g,f,.2,.6,.5,col),x:f=>win(g,f,.5)}});
  const c=PJ(1,1.72,22);g.save();g.translate(c[0],c[1]);for(let a=0;a<4;a++){g.save();g.rotate(a*Math.PI/2+.35);g.fillStyle='#efe5c8';g.fillRect(3,-3.2,20,6.4);g.strokeStyle='#5a4028';g.lineWidth=1;g.strokeRect(3,-3.2,20,6.4);g.beginPath();for(let k=1;k<4;k++){g.moveTo(3+k*5,-3.2);g.lineTo(3+k*5,3.2)}g.stroke();g.strokeStyle='#4a3020';g.lineWidth=1.6;g.beginPath();g.moveTo(0,0);g.lineTo(24,0);g.stroke();g.restore()}g.fillStyle='#3a2716';g.beginPath();g.arc(0,0,2.6,0,7);g.fill();g.restore();
  box3(g,.5,1.75,0,.25,.25,6,'#c9b27a','plank','#e0cc90');box3(g,.85,1.78,0,.22,.22,5,'#c9b27a','plank','#e0cc90');break}
case 'storehouse':{shadow3(g,.25,.25,1.5,1.1,40);for(const [a,b] of [[.3,.3],[1.55,.3]])box3(g,a,b,0,.1,.1,18,st.wood,'plank',st.wood);box3(g,.25,.25,0,1.5,.4,18,st.wall,st.wallTex,null);
  for(const [a,b] of [[.3,1.2],[1.55,1.2]])box3(g,a,b,0,.1,.1,18,st.wood,'plank',st.wood);st.kind==='flat'?box3(g,.2,.2,18,1.6,1.15,3,st.roof,null,st.roof):sroof(g,st,.25,.25,18,1.5,1.05,12,.1,'x',st.wall);
  box3(g,.25,1.45,0,.85,.36,8,'#7a5230','log','#c49a64');box3(g,.35,1.5,8,.6,.28,5,'#7a5230','log','#c49a64');cone(g,1.45,1.62,0,.3,11,'#e2b632');cone(g,1.72,1.3,0,.26,9,'#a29e96');break}
 case 'barracks':{shadow3(g,.25,.35,2.5,1.7,60);hut(g,st,.25,.35,2.5,1.7,28,18,'x',bigO({y:f=>{door(g,f,.14,.62,.5,col);win(g,f,.18);win(g,f,.82)},x:f=>{win(g,f,.3);win(g,f,.7)}}));
  for(let k=0;k<4;k++){const a=PJ(.6+k*.28,2.55,0);g.strokeStyle='#5a3b22';g.lineWidth=1.3;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(a[0]+1,a[1]-22);g.stroke();g.fillStyle='#cfd3d8';g.beginPath();g.moveTo(a[0]+1,a[1]-26);g.lineTo(a[0]+2.6,a[1]-21);g.lineTo(a[0]-.6,a[1]-21);g.fill()}
  box3(g,.5,2.5,0,1.2,.08,10,st.wood,'plank',st.wood);banner(g,2.8,2.6,0,col,44);break}
 case 'range':{shadow3(g,.3,.25,1.5,2.4,56);hut(g,st,.3,.25,1.5,2.4,26,16,'y',bigO({x:f=>{door(g,f,.14,.6,.5,col);win(g,f,.2);win(g,f,.8)},y:f=>win(g,f,.5)}));
  for(const yy of [.9,2.1]){const p=PJ(2.55,yy,0);g.strokeStyle='#5a3b22';g.lineWidth=1.4;g.beginPath();g.moveTo(p[0]-4,p[1]);g.lineTo(p[0],p[1]-16);g.lineTo(p[0]+4,p[1]);g.stroke();
   g.fillStyle='#d8c07a';g.beginPath();g.ellipse(p[0],p[1]-16,7,8,0,0,7);g.fill();g.strokeStyle='#8a6a30';g.lineWidth=.8;g.stroke();g.fillStyle='#c0392b';g.beginPath();g.ellipse(p[0],p[1]-16,4.4,5,0,0,7);g.fill();g.fillStyle='#f3e8c8';g.beginPath();g.ellipse(p[0],p[1]-16,2.4,2.8,0,0,7);g.fill();g.fillStyle='#c0392b';g.beginPath();g.ellipse(p[0],p[1]-16,1,1.2,0,0,7);g.fill()}
  banner(g,2.8,2.85,0,col,40);break}
 case 'stable':{shadow3(g,.25,.3,2.5,1.4,48);hut(g,st,.25,.3,2.5,1.4,22,16,'x',{feat:{y:f=>{for(const s of [.2,.5,.8])door(g,f,.13,.6,s,null)},x:f=>win(g,f,.5)}});
  for(let k=0;k<=5;k++){const x=.3+k*.5;box3(g,x,2.55,0,.07,.07,10,st.wood,null,st.wood)}const a=PJ(.3,2.58,7),b=PJ(2.8,2.58,7),a2=PJ(.3,2.58,3.5),b2=PJ(2.8,2.58,3.5);g.strokeStyle=st.wood;g.lineWidth=1.5;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.moveTo(a2[0],a2[1]);g.lineTo(b2[0],b2[1]);g.stroke();
  box3(g,2.3,1.9,0,.35,.3,8,'#cdb26a','thatch','#dcc27a');banner(g,.2,2.8,0,col,36);break}
 case 'smith':{shadow3(g,.4,.4,2.1,2.0,60);hut(g,st,.4,.4,2.1,2.0,24,18,'x',bigO({y:f=>{door(g,f,.16,.62,.4,col);win(g,f,.78)},x:f=>{const w0=4/flen(f[0],f[1]);g.fillStyle='#ff9a3a';sub(g,f,.5-w0,.5+w0,.15,.5);g.fill();g.strokeStyle='#2a160a';g.stroke()}}));
  box3(g,1.95,.6,20,.32,.32,30,st.stone,'stone',shade(st.stone,-.3));const sm=PJ(2.1,.76,52);for(let k=0;k<3;k++){g.fillStyle=`rgba(110,105,100,${.35-k*.09})`;g.beginPath();g.arc(sm[0]+k*4,sm[1]-k*7,3+k*2,0,7);g.fill()}
  const an=PJ(2.75,2.4,0);g.fillStyle='#3a3a3e';g.fillRect(an[0]-6,an[1]-8,12,3);g.fillRect(an[0]-2,an[1]-5,4,4);g.fillRect(an[0]-4,an[1]-1.5,8,1.5);break}
 case 'workshop':{shadow3(g,.3,.3,2.3,1.9,64);hut(g,st,.3,.3,2.3,1.9,30,20,'x',bigO({y:f=>door(g,f,.32,.75,.55,col),x:f=>win(g,f,.5)}));
  const w0=PJ(.7,2.5,10);g.strokeStyle='#4a3020';g.lineWidth=2.2;g.beginPath();g.ellipse(w0[0],w0[1],9,10,0,0,7);g.stroke();g.lineWidth=1.2;g.beginPath();for(let a=0;a<4;a++){g.moveTo(w0[0]+Math.cos(a*.8)*9,w0[1]+Math.sin(a*.8)*10);g.lineTo(w0[0]-Math.cos(a*.8)*9,w0[1]-Math.sin(a*.8)*10)}g.stroke();
  box3(g,1.5,2.4,0,.9,.35,6,st.wood,'log',shade(st.wood,.2));banner(g,2.75,2.6,0,col,40);break}
 case 'castle':{shadow3(g,0,0,4,4,110);const sc=st.stone,wt=.42,wh=32,stx=sk==='mid'?'sand':'stone';
  const tower=(x,y)=>{if(sk==='west'||sk==='norse'){cyl(g,x,y,0,.5,46,sc,stx,shade(sc,-.1));cone(g,x,y,46,.6,sk==='west'?28:34,st.roof,st.roofTex)}
   else if(sk==='east'){box3(g,x-.45,y-.45,0,.9,.9,44,st.big,'east',null);hip(g,x-.45,y-.45,44,.9,.9,14,.22,st.roof,'slate',true)}
   else{box3(g,x-.45,y-.45,0,.9,.9,46,sc,'sand',sc);merlons(g,x-.45,y-.45,46,.9,.9,sc);dome(g,x,y,46,.32,st.dome)}};
  tower(.45,.45);box3(g,.45,.2,0,3.1,wt,wh,sc,stx,shade(sc,.08));merlons(g,.45,.2,wh,3.1,wt,sc);box3(g,.2,.45,0,wt,3.1,wh,sc,stx,shade(sc,.08));merlons(g,.2,.45,wh,wt,3.1,sc);
  box3(g,1.3,1.3,0,1.4,1.4,64,st.big,st.bigTex,st.kind==='flat'?st.roof:null,null,{y:f=>{win(g,f,.35,4,.6,.8);win(g,f,.65,4,.6,.8)},x:f=>win(g,f,.5,4,.6,.8)});
  if(st.kind==='flat'){merlons(g,1.3,1.3,64,1.4,1.4,st.big);dome(g,2,2,64,.5,st.dome)}else sroof(g,st,1.3,1.3,64,1.4,1.4,22,.1,'x',st.big);
  tower(3.55,.45);tower(.45,3.55);
  box3(g,3.38,.45,0,wt,3.1,wh,sc,stx,shade(sc,.08));merlons(g,3.38,.45,wh,wt,3.1,sc);
  box3(g,.45,3.38,0,3.1,wt,wh,sc,stx,shade(sc,.08),null,{y:f=>{door(g,f,.14,.72,.5,col)}});merlons(g,.45,3.38,wh,3.1,wt,sc);
  tower(3.55,3.55);banner(g,2,2,sk==='mid'?82:94,col,24);banner(g,3.55,3.55,sk==='east'?60:sk==='mid'?68:76,col,16);banner(g,.45,3.55,sk==='east'?60:sk==='mid'?68:76,col,16);break}
 case 'tower':{shadow3(g,.15,.15,.7,.7,80);const sc=st.stone;
  if(sk==='west'){box3(g,.17,.17,0,.66,.66,54,sc,'stone',null,null,{y:f=>{win(g,f,.5,3,.55,.75);door(g,f,.3,.3,.5,null)},x:f=>win(g,f,.5,3,.55,.75)});hip(g,.17,.17,54,.66,.66,22,.1,st.roof,'tile')}
  else if(sk==='east'){box3(g,.2,.2,0,.6,.6,34,st.big,'east',null,null,{y:f=>win(g,f,.5,3)});hip(g,.2,.2,34,.6,.6,10,.18,st.roof,'slate',true);box3(g,.26,.26,40,.48,.48,16,st.big,'east',null);hip(g,.26,.26,56,.48,.48,12,.16,st.roof,'slate',true)}
  else if(sk==='mid'){box3(g,.18,.18,0,.64,.64,54,sc,'sand',sc,null,{y:f=>win(g,f,.5,3,.6,.8),x:f=>win(g,f,.5,3,.6,.8)});merlons(g,.18,.18,54,.64,.64,sc);dome(g,.5,.5,54,.24,st.dome)}
  else{box3(g,.18,.18,0,.64,.64,50,st.big,'plank',null,null,{y:f=>win(g,f,.5,3,.6,.8)});hip(g,.18,.18,50,.64,.64,28,.08,st.roof,'thatch')}
  banner(g,.5,.5,sk==='east'?70:sk==='mid'?68:sk==='norse'?78:76,col,14);break}
 case 'palisade':{shadow3(g,.1,.1,.8,.8,24);const ps=[];for(const a of [.14,.38,.62,.86])for(const b of [.14,.38,.62,.86])ps.push([a,b]);FNS=true;ps.sort((p,q)=>p[0]+p[1]-q[0]-q[1]);
  for(const [a,b] of ps){const hh=22+Math.round((a*31+b*17)%3)*2;box3(g,a-.1,b-.1,0,.2,.2,hh,'#8a6239','pwood',null);hip(g,a-.1,b-.1,hh,.2,.2,7,0,'#a07648',null)}FNS=false;break}
 case 'wall':{shadow3(g,0,0,1,1,30);box3(g,0,0,0,1,1,26,st.stone,sk==='mid'?'sand':'stone',shade(st.stone,.1));merlons(g,0,0,26,1,1,st.stone);break}
 case 'gate':{shadow3(g,0,0,1,1,36);box3(g,0,0,0,1,1,30,st.stone,sk==='mid'?'sand':'stone',shade(st.stone,.1),null,{x:f=>door(g,f,.5,.7,.5,col),y:f=>door(g,f,.5,.7,.5,col)});merlons(g,0,0,30,1,1,st.stone);banner(g,.5,.5,35,col,12);break}

 case 'corral':{const posts=[];for(let k=0;k<=4;k++){posts.push([.15+k*.425,.15],[.15+k*.425,1.85]);if(k>0&&k<4)posts.push([.15,.15+k*.425],[1.85,.15+k*.425])}posts.sort((a,b)=>a[0]+a[1]-b[0]-b[1]);FNS=true;
  const rail=(a,b,z)=>{const p=PJ(...a,z),q=PJ(...b,z);g.strokeStyle='#6b4a2c';g.lineWidth=1.6;g.beginPath();g.moveTo(p[0],p[1]);g.lineTo(q[0],q[1]);g.stroke()};
  rail([.15,.15],[1.85,.15],8);rail([.15,.15],[.15,1.85],8);rail([.15,.15],[1.85,.15],4);rail([.15,.15],[.15,1.85],4);
  for(const [a,b] of posts)box3(g,a-.04,b-.04,0,.08,.08,11,'#7a5634',null,'#9a7448');box3(g,.9,.6,0,.5,.22,5,'#6b4a2c','plank','#5a7ab0');box3(g,.4,1.1,0,.35,.3,7,'#cdb26a','thatch','#dcc27a');
  rail([1.85,.15],[1.85,1.85],8);rail([.15,1.85],[1.85,1.85],8);rail([1.85,.15],[1.85,1.85],4);rail([.15,1.85],[1.85,1.85],4);FNS=false;break}
 case 'pier':{const deck='#8a6440';FNS=true;for(const [a,b] of [[.1,.1],[1.9,.1],[.1,1.9],[1.9,1.9]])box3(g,a-.06,b-.06,-6,.12,.12,12,'#5a4028');box3(g,0,0,5,2,2,2,deck);box3(g,1.3,.15,7,.5,.5,9,'#7a5a3a');break}
 case 'dock':{const deck='#8a6440';FNS=true;for(const [a,b] of [[.1,.1],[1.9,.1],[.1,1.9],[1.9,1.9],[1,.1],[.1,1],[1.9,1],[1,1.9]])box3(g,a-.06,b-.06,-6,.12,.12,12,'#5a3e26',null,null);FNS=false;
  box3(g,0,0,4,2,2,3,deck,'plank',deck,'plank');box3(g,.2,.2,7,.7,.7,14,st.wall,st.wallTex,st.kind==='flat'?st.roof:null);if(st.kind!=='flat')sroof(g,st,.2,.2,21,.7,.7,9,.06,'x',st.wall);
  const c=PJ(1.6,1.5,7),t=PJ(1.6,1.5,40);g.strokeStyle='#4a3020';g.lineWidth=2;g.beginPath();g.moveTo(c[0],c[1]);g.lineTo(t[0],t[1]);g.lineTo(t[0]-16,t[1]+6);g.stroke();g.lineWidth=.8;g.beginPath();g.moveTo(t[0]-16,t[1]+6);g.lineTo(t[0]-16,t[1]+20);g.stroke();
  box3(g,1.2,1.3,7,.3,.25,5,'#7a5230','plank','#9a7040');banner(g,1.9,1.9,7,col,22);break}
 case 'market':{shadow3(g,.2,.2,2.6,2.6,30);box3(g,.1,.1,0,2.8,2.8,2,'#a89a84','stone','#b8ab94','stone');
  const stall=(x,y,c1)=>{FNS=true;for(const [a,b] of [[x,y],[x+.8,y],[x,y+.8],[x+.8,y+.8]])box3(g,a,b,2,.07,.07,16,st.wood,null,st.wood);FNS=false;
   box3(g,x+.05,y+.5,2,.75,.3,6,'#8a6440','plank','#a88050');gable(g,x-.05,y-.05,18,.95,.95,7,.06,c1,null,c1,'x');
   const p=PJ(x+.3,y+.65,8);g.fillStyle='#d04040';g.beginPath();g.arc(p[0],p[1],1.6,0,7);g.fill();g.fillStyle='#e8c040';g.beginPath();g.arc(p[0]+3,p[1]+1,1.6,0,7);g.fill();g.fillStyle='#6fa040';g.beginPath();g.arc(p[0]+5.5,p[1]+2,1.6,0,7);g.fill()};
  stall(.3,.3,'#b23a3a');stall(1.6,.3,'#d9b13a');stall(.3,1.6,'#3a6ab2');stall(1.6,1.6,col);box3(g,1.3,1.35,2,.35,.35,8,'#7a5230','plank','#c49a64');banner(g,2.85,2.85,2,col,30);break}
 case 'temple':{if(sk==='west'){shadow3(g,.3,.6,2.4,1.6,90);hut(g,st,.3,.6,2.0,1.6,30,20,'x',{wall:st.stone,tex:'stone',feat:{y:f=>{for(const s of [.25,.5,.75])win(g,f,s,4,.4,.85)},x:f=>{door(g,f,.24,.6,.5,col);win(g,f,.5,6,.7,.92)}}});
   box3(g,2.25,.75,0,.7,.7,74,st.stone,'stone',null,null,{y:f=>{win(g,f,.5,4,.75,.92)},x:f=>{door(g,f,.4,.35,.5,null);win(g,f,.5,4,.75,.92)}});hip(g,2.25,.75,74,.7,.7,34,.06,st.roof,'tile');
   const tp=PJ(2.6,1.1,108);g.strokeStyle='#e8c15a';g.lineWidth=1.6;g.beginPath();g.moveTo(tp[0],tp[1]);g.lineTo(tp[0],tp[1]-10);g.moveTo(tp[0]-3,tp[1]-7);g.lineTo(tp[0]+3,tp[1]-7);g.stroke()}
  else if(sk==='mid'){shadow3(g,.3,.3,2.4,2.4,80);box3(g,.3,.3,0,2.4,2.4,30,st.wall,st.wallTex,st.roof,null,{y:f=>{door(g,f,.18,.7,.5,col);win(g,f,.2,4);win(g,f,.8,4)},x:f=>{win(g,f,.3,4);win(g,f,.7,4)}});merlons(g,.3,.3,30,2.4,2.4,st.wall);
   cyl(g,1.5,1.5,30,.75,10,st.wall,'sand',st.wall);dome(g,1.5,1.5,40,.75,st.dome);cyl(g,2.55,2.55,0,.18,84,st.wall,'sand',st.wall);dome(g,2.55,2.55,84,.2,st.dome)}
  else if(sk==='east'){shadow3(g,.4,.4,2.2,2.2,100);box3(g,.3,.3,0,2.4,2.4,4,st.stone,'stone',st.stone,'stone');let z=4;for(const [i,s] of [[0,1.8],[1,1.4],[2,1.0]]){const o0=1.5-s/2;box3(g,o0,o0,z,s,s,20-i*3,st.big,'east',null,null,i===0?{y:f=>door(g,f,.22,.6,.5,col)}:null);z+=20-i*3;hip(g,o0,o0,z,s,s,10,.28,st.roof,'slate',true);z+=6}
   const tp=PJ(1.5,1.5,z+6);g.strokeStyle='#c9a24a';g.lineWidth=1.8;g.beginPath();g.moveTo(tp[0],tp[1]+6);g.lineTo(tp[0],tp[1]-12);g.stroke()}
  else{shadow3(g,.4,.4,2.2,2.2,110);hut(g,st,.4,.4,2.2,2.2,22,22,'x',{wall:st.big,tex:'plank',feat:{y:f=>door(g,f,.2,.65,.5,col),x:f=>win(g,f,.5)}});box3(g,1.05,1.05,40,.9,.9,16,st.big,'plank',null);hip(g,1.05,1.05,56,.9,.9,22,.12,st.roof,'thatch');
   const tp=PJ(1.5,1.5,78);g.strokeStyle='#3a2716';g.lineWidth=1.8;g.beginPath();g.moveTo(tp[0],tp[1]);g.lineTo(tp[0],tp[1]-14);g.stroke()}
  break}
 case 'trench':{shadow3(g,.04,.04,.92,.92,9);box3(g,.1,.1,0,.8,.8,2,'#4a3a28',null,'#2e241a');for(const [a,b,w,d] of [[.03,.03,.94,.15],[.03,.2,.15,.6],[.82,.2,.15,.6],[.03,.82,.94,.15]]){box3(g,a,b,0,w,d,6,'#a8926a','psand','#bca67c');box3(g,a+.02,b+.02,6,w-.04,d-.04,4,'#9c8660','psand','#b29c72')}break}
case 'sentry':{shadow3(g,.2,.2,.6,.6,60);FNS=true;for(const [a,b] of [[.2,.2],[.72,.2],[.2,.72],[.72,.72]])box3(g,a,b,0,.08,.08,40,st.wood,null,st.wood);FNS=false;
  box3(g,.12,.12,40,.76,.76,4,st.wood,'plank',st.wood,'plank');box3(g,.15,.15,44,.7,.7,12,st.wood,'plank',null,null,{y:f=>win(g,f,.5,4,.3,.7)});hip(g,.12,.12,56,.76,.76,14,.06,st.roof,st.roofTex||'tile');banner(g,.5,.5,70,col,12);break}
 case 'outpost':{shadow3(g,.3,.3,.4,.4,40);box3(g,.4,.4,0,.2,.2,40,st.wood,'plank',st.wood);box3(g,.25,.25,40,.5,.5,3,st.wood,'plank',st.wood,'plank');
  const p=PJ(.5,.5,46);g.fillStyle='#ffb040';g.beginPath();g.moveTo(p[0]-4,p[1]);g.quadraticCurveTo(p[0],p[1]-14,p[0]+4,p[1]);g.fill();g.fillStyle='#fff0a0';g.beginPath();g.moveTo(p[0]-2,p[1]);g.quadraticCurveTo(p[0],p[1]-7,p[0]+2,p[1]);g.fill();banner(g,.3,.7,43,col,14);break}
 case 'wonder':{shadow3(g,.3,.3,4.4,4.4,200);
  if(sk==='west'){box3(g,.2,.2,0,4.6,4.6,3,st.stone,'stone',st.stone,'stone');hut(g,st,.6,1.4,3.2,2.2,52,30,'x',{wall:st.stone,tex:'stone',feat:{y:f=>{for(const s of [.15,.32,.5,.68,.85])win(g,f,s,5,.35,.8)}}});
   hut(g,st,1.5,.6,1.2,3.8,46,26,'y',{wall:st.stone,tex:'stone',feat:{y:f=>{door(g,f,.4,.55,.5,col);win(g,f,.5,9,.65,.9)}}});
   for(const yy of [.9,3.1]){box3(g,3.75,yy,0,.9,.9,110,st.stone,'stone',null,null,{x:f=>{win(g,f,.5,4,.5,.62);win(g,f,.5,4,.75,.88)},y:f=>win(g,f,.5,4,.75,.88)});hip(g,3.75,yy,110,.9,.9,44,.06,st.roof,'tile')}
   box3(g,3.75,1.8,0,.9,1.3,64,st.stone,'stone',null,null,{x:f=>{door(g,f,.32,.4,.5,col);const c=Q(f,.5,.72);g.fillStyle='#3a5a9a';g.beginPath();g.arc(c[0],c[1],7,0,7);g.fill();g.strokeStyle='#e8c15a';g.lineWidth=1.2;g.stroke();for(let a=0;a<8;a++){g.beginPath();g.moveTo(c[0],c[1]);g.lineTo(c[0]+Math.cos(a*.785)*7,c[1]+Math.sin(a*.785)*7);g.stroke()}}});gable(g,3.75,1.8,64,.9,1.3,20,.06,st.roof,'tile',st.stone,'y');banner(g,4.2,1.35,154,col,24)}
  else if(sk==='mid'){box3(g,.3,.3,0,4.4,4.4,44,st.wall,st.wallTex,st.roof,null,{y:f=>{door(g,f,.14,.7,.5,col);for(const s of [.18,.32,.68,.82])win(g,f,s,5,.4,.8)},x:f=>{for(const s of [.2,.4,.6,.8])win(g,f,s,5,.4,.8)}});merlons(g,.3,.3,44,4.4,4.4,st.wall);
   for(const [a,b] of [[.6,.6],[4.4,.6],[.6,4.4]])cyl(g,a,b,0,.28,120,st.wall,'sand',st.wall);cyl(g,2.5,2.5,44,1.4,24,st.wall,'sand',st.wall);dome(g,2.5,2.5,68,1.4,st.dome);
   cyl(g,4.4,4.4,0,.28,120,st.wall,'sand',st.wall);for(const [a,b] of [[.6,.6],[4.4,.6],[.6,4.4],[4.4,4.4]])dome(g,a,b,120,.3,st.dome)}
  else if(sk==='east'){box3(g,.2,.2,0,4.6,4.6,5,st.stone,'stone',st.stone,'stone');let z=5;for(let i=0;i<5;i++){const s=3.4-i*.55,o0=2.5-s/2;box3(g,o0,o0,z,s,s,26-i*3,st.big,'east',null,null,i===0?{y:f=>door(g,f,.2,.6,.5,col),x:f=>win(g,f,.5,6)}:{y:f=>win(g,f,.5,5),x:f=>win(g,f,.5,5)});z+=26-i*3;hip(g,o0,o0,z,s,s,12,.32,st.roof,'slate',true);z+=7}
   const tp=PJ(2.5,2.5,z+8);g.strokeStyle='#d8b04a';g.lineWidth=2.4;g.beginPath();g.moveTo(tp[0],tp[1]+8);g.lineTo(tp[0],tp[1]-18);g.stroke();for(let k=0;k<4;k++){g.beginPath();g.arc(tp[0],tp[1]-k*5,2.4,0,7);g.stroke()}}
  else{hut(g,st,.4,1.3,4.2,2.4,42,46,'x',{wall:st.big,tex:'plank',feat:{y:f=>{door(g,f,.12,.6,.5,col);for(const s of [.2,.35,.65,.8])win(g,f,s,5)},x:f=>door(g,f,.3,.6,.5,null)}});
   hut(g,st,1.7,.3,1.6,4.4,34,36,'y',{wall:st.big,tex:'plank'});box3(g,2.2,2.2,60,.6,.6,40,st.big,'plank',null);hip(g,2.2,2.2,100,.6,.6,40,.1,st.roof,'thatch');banner(g,2.5,2.5,150,col,22)}
  break}
 }}
function makeBSprite(type,sk,o,tier,mask,civ){CUR_CIV=civ||(typeof P!=='undefined'&&P&&P[o]?P[o].civ:null);const d=B[type],w=d.w,h=d.h,zm=ZMX[type]||100,pad=22,sc=2.5;const c=document.createElement('canvas');
 c.width=Math.ceil(((w+h)*HW+pad*2+40)*sc);c.height=Math.ceil(((w+h)*HH+zm+pad*2)*sc);const g=c.getContext('2d');g.scale(sc,sc);c.ox=h*HW+pad;c.oy=zm+pad;c.sc=sc;g.translate(c.ox,c.oy);
 if(B[type].wall){const mk=mask||0;wallModel(g,type,sk,PCOL[o],tier,mk);return mk?c:defineEdges(c,2,'#1c120a')}model(g,type,sk,PCOL[o],tier,o);civDeco(g,type,tierStyle(sk,tier),PCOL[o]);if(tier>=3&&!B[type].wall&&!B[type].flat&&B[type].w>=2)royalTrim(g,type,PCOL[o]);if(tier===0&&!B[type].wall&&!B[type].flat&&B[type].w>=2&&type!=='dock')rusticBits(g,type);else if(!B[type].wall&&!B[type].flat&&B[type].w>=2&&!['dock','wonder','castle','tower','sentry','gate','field'].includes(type)&&typeof SETS!=='undefined'&&SETS.gfx>0)yardProps(g,type,B[type].w,B[type].h);defineEdges(c,2,'#1c120a');return typeof SETS!=='undefined'&&SETS.gfx>0?grainPass(lightPass(c,{k:4,rim:.12,sh:.07,top:.04,bot:.1,sat:1.08}),{fine:.06,med:.07,grime:.14,sc:3,streak:.35}):c}
const eraOf=o=>{const ph=typeof P!=='undefined'&&P&&P[o]?P[o].phase||0:0;return ph>=8?'e3':ph>=6?'e2':ph>=4?'e1':''};
function bSprite(type,sk,o,tier=2,mask,civ,up){const cv=civ||(typeof P!=='undefined'&&P&&P[o]?P[o].civ:'');const er0=civ?'':eraOf(o),er=up&&!er0&&mask==null?'up':/* v128: a Robotic-age painting (b_<type>_e4) where there is one */er0==='e3'&&P[o].phase>=10&&typeof ARTS!=='undefined'&&ARTS.has('b_'+type+'_e4')?'e4':er0;/* v124: 'up' = the upgraded medieval look (Keep, Manor, Drill Yard...) */const k=type+'|'+sk+'|'+o+'|'+tier+'|'+cv+'|'+er+(mask!=null?'|m'+mask:'');let c=sprC.get(k);if(!c){const a=mask==null&&typeof artBld==='function'?artBld(type,sk,o,cv,er):null;if(a&&a!=='wait')c=a;else{WERA=er0;try{c=makeBSprite(type,sk,o,tier,mask,cv)}finally{WERA=''}if(a==='wait')c.artMiss=1}sprC.set(k,c)}return c}
const treeV=[],resV={2:[],3:[],4:[]};
/* lighting pass: rim light from the top-left, core shadow on the bottom-right, ambient occlusion toward the feet, a touch more colour */
function lightPass(c,o={}){const w=c.width,h=c.height;if(!w||!h)return c;const g=c.getContext('2d');const id=readPx(c,0,0,w,h),d=id.data;
 const k=o.k||3,rim=o.rim??.2,sh=o.sh??.16,top=o.top??.06,bot=o.bot??.16,sat=o.sat??1.1;let y0=h,y1=0;for(let y=0;y<h;y++){const r=y*w*4;for(let x=0;x<w;x++)if(d[r+x*4+3]>200){if(y<y0)y0=y;y1=y;break}}if(y1<=y0)return c;
 const A=(x,y)=>x<0||y<0||x>=w||y>=h?0:d[(y*w+x)*4+3];const inv=1/(y1-y0);
 for(let y=y0;y<=y1;y++){const gy=1+top-(top+bot)*(y-y0)*inv;for(let x=0;x<w;x++){const o4=(y*w+x)*4;if(d[o4+3]<200)continue;let f=gy;
  if(A(x-k,y-k)<60||A(x-k,y)<60&&A(x,y-k)<60)f+=rim;else if(A(x+k,y+k)<60)f-=sh;
  let r=d[o4],gg=d[o4+1],b=d[o4+2];const l=.3*r+.59*gg+.11*b;r=l+(r-l)*sat;gg=l+(gg-l)*sat;b=l+(b-l)*sat;d[o4]=r*f;d[o4+1]=gg*f;d[o4+2]=b*f}}
 g.putImageData(id,0,0);return c}
/* detailed trees: many lit leaf clumps, bark, roots; pines with needle fringes */
function paintTree(g,v){const R=mulberry(700+v*31);g.fillStyle='rgba(8,18,0,.34)';g.beginPath();g.ellipse(24,51,15,5.2,0,0,7);g.fill();
 if(v<4){const base=['#2f6b2a','#3a7a2e','#2b6230','#44802f'][v];const cx=22,cy=24+(v&1),rx=14.5+(v===3?1.5:0),ry=13.5;
  // trunk with bark and roots
  g.fillStyle='#4a3019';g.beginPath();g.moveTo(19,52);g.quadraticCurveTo(20.5,42,20.6,30);g.lineTo(24.4,30);g.quadraticCurveTo(24.8,42,27,52);g.closePath();g.fill();
  g.fillStyle='#6a4a2a';g.beginPath();g.moveTo(19.6,52);g.quadraticCurveTo(21,42,21.2,30);g.lineTo(22.6,30);g.quadraticCurveTo(22.4,42,22,52);g.closePath();g.fill();
  g.strokeStyle='#2e1c0c';g.lineWidth=.45;for(let k=0;k<7;k++){const y=33+k*2.7;g.beginPath();g.moveTo(21+R()*1.5,y);g.lineTo(21.6+R()*2.5,y+1.8);g.stroke()}
  g.fillStyle='#4a3019';g.beginPath();g.moveTo(16,52);g.quadraticCurveTo(19,49.5,20.5,47);g.lineTo(21.5,51);g.fill();g.beginPath();g.moveTo(29.5,52);g.quadraticCurveTo(26,49.5,25,47);g.lineTo(24.5,51);g.fill();
  g.strokeStyle='#4a3019';g.lineWidth=1.3;g.lineCap='round';for(const [a,l] of [[-2.3,8],[-.7,8],[-1.6,7]]){g.beginPath();g.moveTo(22.5,32);g.lineTo(22.5+Math.cos(a)*l,32+Math.sin(a)*l);g.stroke()}
  // canopy: dark mass, then lit clumps back to front, then sunlit specks
  const cl=[];for(let k=0;k<64;k++){const a=R()*Math.PI*2,r=Math.sqrt(R());const x=cx+Math.cos(a)*rx*r*.92,y=cy+Math.sin(a)*ry*r*.9;cl.push([x,y,2.6+R()*2.6])}
  cl.sort((p,q)=>p[1]-q[1]);g.fillStyle=shade(base,-.42);for(const [x,y,r] of cl){g.beginPath();g.arc(x+.6,y+1.2,r+1,0,7);g.fill()}
  for(const [x,y,r] of cl){const l=clamp(.5-((x-cx)/rx)*.38-((y-cy)/ry)*.42,0,1);g.fillStyle=shade(base,-.34+l*.58);g.beginPath();g.arc(x,y,r,0,7);g.fill();
   g.fillStyle=shade(base,-.1+l*.6);g.beginPath();g.arc(x-r*.32,y-r*.36,r*.48,0,7);g.fill()}
  for(let k=0;k<26;k++){const a=R()*Math.PI*2,r=Math.sqrt(R());const x=cx+Math.cos(a)*rx*r,y=cy+Math.sin(a)*ry*r;const l=.5-((x-cx)/rx)*.5-((y-cy)/ry)*.5;if(l<.45)continue;g.fillStyle=shade(base,.38+l*.2);g.fillRect(x,y,.9,.9)}
}
 else{const base=v===4?'#24553a':'#2c5f3c';g.fillStyle='#3e2814';g.beginPath();g.moveTo(20.4,52);g.lineTo(21.4,38);g.lineTo(23,38);g.lineTo(24,52);g.fill();g.fillStyle='#5a3c22';g.fillRect(21,40,1,12);
  for(let k=0;k<5;k++){const yy=7+k*7.6,ww=5+k*3.9,yb=yy+10;
   const pts=[[22,yy-6]];const n=7;for(let j=0;j<=n;j++){const x=22+ww-2*ww*j/n;pts.push([x,yb+(j%2?-1.6:.8)+R()*.8])}
   g.fillStyle=shade(base,-.32);g.beginPath();g.moveTo(22.6,yy-5);for(const [x,y] of pts.slice(1))g.lineTo(x+.7,y+1);g.fill();
   g.fillStyle=shade(base,-.08);g.beginPath();g.moveTo(pts[0][0],pts[0][1]);for(const [x,y] of pts.slice(1))g.lineTo(x,y);g.closePath();g.fill();
   g.fillStyle=shade(base,.2);g.beginPath();g.moveTo(22,yy-6);for(const [x,y] of pts.slice(Math.ceil(n/2)+1))g.lineTo(x,y);g.lineTo(22,yb-1);g.closePath();g.fill();
   g.fillStyle=shade(base,-.22);g.beginPath();g.moveTo(22,yy-6);g.lineTo(22+ww*.55,yb-.5);g.lineTo(22+ww*.1,yb-1);g.closePath();g.fill();
   g.strokeStyle=shade(base,.34);g.lineWidth=.4;for(let j=0;j<4;j++){const x=22-ww*.2-j*ww*.18;g.beginPath();g.moveTo(x,yb-2-R()*3);g.lineTo(x-1,yb-.5);g.stroke()}}}}
/* wind sway: shear each sprite row by its height above the trunk base */
const treeF=[];
function makeSway(){treeF.length=0;const amp=[-1,-.35,.35,1];for(let v=0;v<treeV.length;v++){const src=treeV[v];if(!src){treeF.push(null);continue}const fr=[];
 for(const a of amp){const c=document.createElement('canvas');c.width=src.width;c.height=src.height;const g=c.getContext('2d');const base=src.height*.9,sc=src.width/44;
  for(let y=0;y<src.height;y+=2){const up=Math.max(0,base-y)/base;const dx=a*1.7*sc*up*up;g.drawImage(src,0,y,src.width,2,dx,y,src.width,2)}c.w=src.w;c.h=src.h;fr.push(c)}treeF.push(fr)}}
function makeResSprites(){const mk=(w,h,f,ec)=>{const c=document.createElement('canvas');c.width=w*3;c.height=h*3;const g=c.getContext('2d');g.scale(3,3);f(g);c.w=w;c.h=h;return grainPass(lightPass(defineEdges(c,2,ec||'#16210f'),{k:4,rim:.16,sh:.14,top:.05,bot:.12,sat:1.08}),{fine:.08,med:.08,grime:.05})};const r=mulberry(99);
 for(let v=0;v<6;v++)treeV.push(mk(44,56,g=>paintTree(g,v),'#101a0c'));
 const rock=(g,base,hi,n)=>{const gold=base==='#e1b52f';g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(17,25,15,5.2,0,0,7);g.fill();
  const rc=gold?['#8a7a5c','#7a6c52','#968464']:['#a9a59b','#9c988e','#b4b0a6'];const L=[];for(let k=0;k<n+2;k++)L.push([5+r()*24,13+r()*10,3.6+r()*4.2]);L.sort((p,q)=>p[1]-q[1]);
  for(const [x,y,s0] of L){const nv=9,pts=[];for(let j=0;j<nv;j++){const a=j/nv*6.283,rr=s0*(.78+r()*.32);pts.push([x+Math.cos(a)*rr*1.15,y+Math.sin(a)*rr*.82])}
   const col=rc[(x*7|0)%3];g.fillStyle=shade(col,-.38);g.beginPath();g.moveTo(pts[0][0]+.8,pts[0][1]+1);for(const p of pts)g.lineTo(p[0]+.8,p[1]+1);g.fill();
   g.fillStyle=col;g.beginPath();g.moveTo(pts[0][0],pts[0][1]);for(const p of pts)g.lineTo(p[0],p[1]);g.fill();
   g.fillStyle=shade(col,-.2);g.beginPath();g.moveTo(x+s0*1.1,y);g.lineTo(x+s0*.7,y+s0*.65);g.lineTo(x-s0*.2,y+s0*.78);g.lineTo(x+s0*.1,y+s0*.15);g.fill();
   g.fillStyle=shade(col,.22);g.beginPath();g.moveTo(x-s0*.85,y-s0*.15);g.lineTo(x-s0*.35,y-s0*.7);g.lineTo(x+s0*.35,y-s0*.62);g.lineTo(x,y-s0*.15);g.fill();
   g.strokeStyle=shade(col,-.45);g.lineWidth=.35;g.beginPath();g.moveTo(x-s0*.2,y-s0*.4);g.lineTo(x+s0*.1,y+s0*.1);g.lineTo(x+s0*.05,y+s0*.5);g.stroke();
   if(gold)for(let j=0;j<4+(s0|0);j++){const nx=x+(r()-.55)*s0*1.5,ny=y+(r()-.65)*s0*1.1,ns=.5+r()*1.1;g.fillStyle='#b8861c';g.beginPath();g.ellipse(nx+.2,ny+.2,ns*1.1,ns*.8,0,0,7);g.fill();g.fillStyle=base;g.beginPath();g.ellipse(nx,ny,ns,ns*.72,0,0,7);g.fill();g.fillStyle=hi;g.fillRect(nx-ns*.5,ny-ns*.45,ns*.6,ns*.35)}
   else{g.fillStyle='rgba(255,255,255,.18)';g.fillRect(x-s0*.4,y-s0*.5,s0*.5,s0*.18)}}
  if(gold)for(let j=0;j<5;j++){const nx=4+r()*26,ny=22+r()*5;g.fillStyle=base;g.beginPath();g.ellipse(nx,ny,.9,.6,0,0,7);g.fill();g.fillStyle=hi;g.fillRect(nx-.4,ny-.4,.5,.3)}
  else for(let j=0;j<6;j++){const nx=4+r()*26,ny=22+r()*5;g.fillStyle=rc[j%3];g.beginPath();g.ellipse(nx,ny,1,.65,0,0,7);g.fill()}};
 makeStratSprites(mk,rock);
 for(let v=0;v<3;v++){resV[2].push(mk(34,30,g=>rock(g,'#e1b52f','#fff2a8',4),'#3a2a0c'));resV[3].push(mk(34,30,g=>rock(g,'#9e9a92','#e3e0da',4),'#2a2722'));
  resV[4].push(mk(34,30,g=>{g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(17,25,13,4.5,0,0,7);g.fill();for(const [x,y,s] of [[11,17,7],[22,16,8],[16,11,7]]){g.fillStyle='#2f6a2c';g.beginPath();g.arc(x,y,s,0,7);g.fill();g.fillStyle='#3f8436';g.beginPath();g.arc(x-1.5,y-2,s*.6,0,7);g.fill()}for(let k=0;k<12;k++){g.fillStyle=k%3?'#c8304a':'#e24b5c';g.beginPath();g.arc(6+r()*22,8+r()*14,1.6,0,7);g.fill()}},'#14240f'))}}


function makeResSprites2(){const mk=(w,h,f,ec)=>{const c=document.createElement('canvas');c.width=w*3;c.height=h*3;const g=c.getContext('2d');g.scale(3,3);f(g);c.w=w;c.h=h;return lightPass(defineEdges(c,2,ec||'#16210f'),{k:4,rim:.16,sh:.14,top:.05,bot:.12,sat:1.08})};
 for(let v=0;v<3;v++)treeV[6+v]=mk(44,56,g=>{g.fillStyle='rgba(10,20,0,.3)';g.beginPath();g.ellipse(24,51,12,4,0,0,7);g.fill();const lean=(v-1)*3;
  g.strokeStyle='#7a5a36';g.lineWidth=3.4;g.lineCap='round';g.beginPath();g.moveTo(23,51);g.quadraticCurveTo(22+lean,32,24+lean,16);g.stroke();g.strokeStyle='#5a4026';g.lineWidth=.6;for(let k=0;k<8;k++){g.beginPath();g.moveTo(21+lean*k/8,48-k*4);g.lineTo(25+lean*k/8,47-k*4);g.stroke()}
  const tx=24+lean,ty=16;for(let k=0;k<7;k++){const a=-Math.PI+k/6*Math.PI+(v*.2);const ex=tx+Math.cos(a)*15,ey=ty+Math.sin(a)*7+6;g.strokeStyle=k%2?'#3f7a2e':'#4f8f36';g.lineWidth=3;g.beginPath();g.moveTo(tx,ty);g.quadraticCurveTo((tx+ex)/2,ty-6+Math.abs(Math.cos(a))*4,ex,ey);g.stroke()}
  g.fillStyle='#6a4a2a';for(const [dx,dy] of [[-1.5,1.5],[1.5,2],[0,3]]){g.beginPath();g.arc(tx+dx,ty+dy,1.4,0,7);g.fill()}},'#14200c');
 for(let v=0;v<3;v++)treeV[9+v]=mk(44,56,g=>{g.fillStyle='rgba(10,20,30,.25)';g.beginPath();g.ellipse(24,51,13,4.5,0,0,7);g.fill();g.fillStyle='#4e3420';g.fillRect(20,42,4,10);const base=v===1?'#1f4a34':'#24503a';
  for(let k=0;k<4;k++){const yy=10+k*9+v,ww=7+k*4.6;g.fillStyle=shade(base,-.18);g.beginPath();g.moveTo(22,yy-6);g.lineTo(22+ww+1,yy+9);g.lineTo(22-ww+1,yy+9);g.fill();g.fillStyle=base;g.beginPath();g.moveTo(22,yy-7);g.lineTo(22+ww,yy+8);g.lineTo(22-ww,yy+8);g.fill();
   g.fillStyle='#f4f8fc';g.beginPath();g.moveTo(22,yy-7);g.lineTo(22+ww*.55,yy+2);g.quadraticCurveTo(22,yy+.5,22-ww*.6,yy+2.6);g.closePath();g.fill()}},'#14202a');
 resV[5]=[];for(let v=0;v<3;v++)resV[5].push(mk(34,30,g=>{g.fillStyle='rgba(18,70,78,.18)';g.beginPath();g.ellipse(17,21,11,4.2,0,0,7);g.fill();
  for(const [x,y,a] of [[11,18,.2],[20,21,-.3],[16,24,.1]].slice(0,2+v%2)){g.save();g.translate(x,y);g.rotate(a);g.fillStyle='#1d4a62';g.beginPath();g.ellipse(0,0,4.2,1.55,0,0,7);g.fill();g.fillStyle='#2f6a78';g.beginPath();g.ellipse(-.4,-.2,2.2,.7,0,0,7);g.fill();g.beginPath();g.moveTo(-3.6,0);g.lineTo(-6.2,-1.8);g.lineTo(-6.2,1.8);g.fill();g.restore()}},'#1a3040'))}

/* ---------- mountain rocks ---------- */
const rockCache={};
function rockSprite(v){const key=S.biome+v;if(rockCache[key])return rockCache[key];const w=72,h=70,c=document.createElement('canvas');c.width=w*3;c.height=h*3;const g=c.getContext('2d');g.scale(3,3);
 const r=mulberry(911+v*37);const pal=S.biome==='desert'?['#c27a4e','#9a5a38','#6e3c26','#e0a070']:S.biome==='snow'?['#9a9aa2','#74747e','#50505a','#f4f6fa']:['#9a958a','#76716a','#53504a','#b8b2a4'];
 g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.ellipse(36,h-12,32,10,0,0,7);g.fill();
 const peaks=2+v%2;for(let k=0;k<peaks;k++){const cx=18+k*(36/(peaks-1||1))+(r()-.5)*8,top=8+r()*18+(k%2)*8,bw=22+r()*6,base=h-12;
  const L=[cx-bw,base],T=[cx+(r()-.5)*6,top],Rr=[cx+bw,base],M=[cx+(r()-.5)*5,base+3];
  g.fillStyle=pal[0];g.beginPath();g.moveTo(...L);g.lineTo(cx-bw*.55,top+(base-top)*.45);g.lineTo(...T);g.lineTo(...M);g.closePath();g.fill();
  g.fillStyle=pal[1];g.beginPath();g.moveTo(...T);g.lineTo(cx+bw*.5,top+(base-top)*.4);g.lineTo(...Rr);g.lineTo(...M);g.closePath();g.fill();
  g.strokeStyle=pal[2];g.lineWidth=.8;for(let j=0;j<4;j++){const yy=top+(base-top)*(.3+j*.17);g.beginPath();g.moveTo(cx-bw*(.2+j*.15)+r()*3,yy);g.lineTo(cx-bw*(.05+j*.1),yy+3+r()*2);g.stroke();g.beginPath();g.moveTo(cx+bw*(.15+j*.14),yy-1);g.lineTo(cx+bw*(.3+j*.14),yy+4);g.stroke()}
  if(S.biome!=='desert'){g.fillStyle=pal[3];g.beginPath();g.moveTo(T[0],T[1]);const sd=(base-top)*(S.biome==='snow'?.42:.22);g.lineTo(T[0]-sd*.8,T[1]+sd);g.lineTo(T[0]-sd*.3,T[1]+sd*.8);g.lineTo(T[0],T[1]+sd*1.1);g.lineTo(T[0]+sd*.4,T[1]+sd*.75);g.lineTo(T[0]+sd*.7,T[1]+sd*.9);g.closePath();g.fill()}
  else{g.fillStyle='rgba(255,220,170,.25)';for(let j=1;j<4;j++){const yy=top+(base-top)*j/4;g.fillRect(cx-bw*j/4,yy,bw*j/2,1.4)}}}
 c.w=w;c.h=h;const out=defineEdges(c,2,S.biome==='desert'?'#3a1c10':'#22201c');rockCache[key]=out;return out}

/* ---------- architecture that improves with each phase ---------- */
const TIERS={
 west:[{wall:'#9a7650',wallTex:'log',big:'#8e6c4a',bigTex:'plank',stone:'#8c8577',roof:'#b39a5e',roofTex:'thatch',kind:'steep',wood:'#5a3e24'},
       {wall:'#e2d3b0',wallTex:'timber',big:'#d8c8a4',bigTex:'timber',stone:'#9e978a',roof:'#6e5038',roofTex:'slate',kind:'gable',wood:'#5e3f26'},null,
       {wall:'#f2ead8',wallTex:'timber',big:'#d2cbbd',bigTex:'stone',stone:'#c4bdae',roof:'#585e6c',roofTex:'slate',kind:'gable',wood:'#4a2e1a'}],
 east:[{wall:'#a8865c',wallTex:'plank',big:'#9c7c56',bigTex:'plank',stone:'#8e8a7e',roof:'#b29c62',roofTex:'thatch',kind:'gable',wood:'#5a3a26'},
       {wall:'#e6dcc4',wallTex:'east',big:'#d9cfb6',bigTex:'plank',stone:'#a8a496',roof:'#6a5a48',roofTex:'slate',kind:'pagoda',wood:'#5a3a26'},null,
       {wall:'#f6f1e4',wallTex:'east',big:'#f2ecdc',bigTex:'east',stone:'#c8c4b6',roof:'#2e6a58',roofTex:'slate',kind:'pagoda',wood:'#7a1e1a'}],
 mid:[{wall:'#b48e62',wallTex:'sand',big:'#ad885e',bigTex:'sand',stone:'#a8936c',roof:'#a88a5e',roofTex:null,kind:'flat',dome:'#8a7050',wood:'#6a4a2e'},
      {wall:'#cdb080',wallTex:'sand',big:'#c8aa7c',bigTex:'sand',stone:'#bca97e',roof:'#d8c08e',roofTex:null,kind:'flat',dome:'#a06a3a',wood:'#7a5636'},null,
      {wall:'#efe2c2',wallTex:'sand',big:'#eadcb8',bigTex:'sand',stone:'#ddd0aa',roof:'#f4e6c0',roofTex:null,kind:'flat',dome:'#2a8aa8',wood:'#7a5636'}],
 norse:[{wall:'#6e5038',wallTex:'log',big:'#6a4e36',bigTex:'log',stone:'#857f74',roof:'#7c8a4a',roofTex:'thatch',kind:'steep',wood:'#4a3220'},
        {wall:'#8b6443',wallTex:'log',big:'#806048',bigTex:'plank',stone:'#948f84',roof:'#9a8650',roofTex:'thatch',kind:'steep',wood:'#5e4129'},
        {wall:'#94704c',wallTex:'plank',big:'#a29c90',bigTex:'stone',stone:'#a29c90',roof:'#6a4c32',roofTex:'slate',kind:'steep',wood:'#4e3420'},
        {wall:'#9a7250',wallTex:'plank',big:'#bcb6a8',bigTex:'stone',stone:'#b4ae9f',roof:'#4a4a52',roofTex:'slate',kind:'steep',wood:'#3e2a1a'}]};
let CUR_CIV=null;function tierStyle(sk,tier){const t=(TIERS[sk]&&TIERS[sk][tier])||SP[sk];const a=CUR_CIV&&CIVARCH[CUR_CIV];if(!a||tier<1)return a&&a.t0?Object.assign({},t,a.t0):t;if(tier===1)return Object.assign({},t,a.t2,{big:t.big,bigTex:t.bigTex,roof:shade(a.t2.roof||t.roof,-.12),roofTex:(a.t2.roofTex==='tile'?'slate':a.t2.roofTex)||t.roofTex,deco:null});return tier===2?Object.assign({},SP[sk],a.t2):Object.assign({},SP[sk],a.t2,a.t3||{})}
function bTier(o){const p=P&&P[o];return p?Math.min(3,p.phase||0):2}
function evictSprites(o){for(const k of [...sprC.keys()]){const a=k.split('|');if(a[2]==String(o))sprC.delete(k)}}
function royalTrim(g,type,col){const d=B[type],w=d.w,h=d.h;const zm=ZMX[type]||100;
 for(const [x,y] of [[.15,h-.1],[w-.1,h-.1]]){banner(g,x,y,0,col,Math.min(46,zm*.42))}
 const p=PJ(w/2,h-.05,0);g.fillStyle='#e8c15a';g.strokeStyle='#6a4a10';g.lineWidth=.8;g.beginPath();g.arc(p[0],p[1]-zm*.22,3.4,0,7);g.fill();g.stroke();g.fillStyle=col;g.beginPath();g.arc(p[0],p[1]-zm*.22,1.8,0,7);g.fill()}
function rusticBits(g,type){const d=B[type],w=d.w,h=d.h;
 const p=PJ(w-.15,h*.55,0);g.fillStyle='#6b4a2c';for(let k=0;k<3;k++){g.beginPath();g.ellipse(p[0]+k*2.4,p[1]-k*2.6,4.6,2,0,0,7);g.fill();g.fillStyle=k%2?'#6b4a2c':'#7a5636'}g.fillStyle='#c8a868';for(let k=0;k<3;k++){g.beginPath();g.arc(p[0]-3+k*3.4,p[1]-2.6*k-1,1,0,7);g.fill()}
 const q=PJ(.2,h-.2,0);g.fillStyle='#c9ad62';g.strokeStyle='#7a6030';g.lineWidth=.8;g.beginPath();g.ellipse(q[0],q[1]-4,6,4.5,0,0,7);g.fill();g.stroke();g.beginPath();g.moveTo(q[0]-5,q[1]-4);g.lineTo(q[0]+5,q[1]-4);g.stroke();
 yardProps(g,type,w,h)}
/* barrels, crates, sacks and a cart: lived-in clutter around buildings */
function barrel(g,x,y,s=1){const gr=g.createLinearGradient(x-3*s,0,x+3*s,0);gr.addColorStop(0,'#5a3a20');gr.addColorStop(.4,'#9a6a3c');gr.addColorStop(1,'#4a2e18');g.fillStyle=gr;g.beginPath();g.moveTo(x-2.6*s,y);g.quadraticCurveTo(x-3.3*s,y-3.5*s,x-2.6*s,y-7*s);g.lineTo(x+2.6*s,y-7*s);g.quadraticCurveTo(x+3.3*s,y-3.5*s,x+2.6*s,y);g.closePath();g.fill();g.fillStyle='#7a5432';g.beginPath();g.ellipse(x,y-7*s,2.6*s,1.1*s,0,0,7);g.fill();g.strokeStyle='#2e2a26';g.lineWidth=.7*s;for(const k of [1.4,5.4]){g.beginPath();g.moveTo(x-3*s,y-k*s);g.quadraticCurveTo(x,y-(k-.9)*s,x+3*s,y-k*s);g.stroke()}}
function crate(g,x,y,s=1){g.fillStyle='#8a6438';g.beginPath();g.moveTo(x,y);g.lineTo(x+4*s,y-2*s);g.lineTo(x+4*s,y-7*s);g.lineTo(x,y-5*s);g.closePath();g.fill();g.fillStyle='#6a4a28';g.beginPath();g.moveTo(x,y);g.lineTo(x-4*s,y-2*s);g.lineTo(x-4*s,y-7*s);g.lineTo(x,y-5*s);g.closePath();g.fill();g.fillStyle='#b08a52';g.beginPath();g.moveTo(x,y-5*s);g.lineTo(x+4*s,y-7*s);g.lineTo(x,y-9*s);g.lineTo(x-4*s,y-7*s);g.closePath();g.fill();g.strokeStyle='#3e2a14';g.lineWidth=.5*s;g.beginPath();g.moveTo(x,y);g.lineTo(x+4*s,y-7*s);g.moveTo(x,y);g.lineTo(x-4*s,y-7*s);g.stroke()}
function sack(g,x,y,s=1){g.fillStyle='#c8b080';g.beginPath();g.moveTo(x-2.4*s,y);g.quadraticCurveTo(x-3*s,y-4*s,x-.6*s,y-5.4*s);g.lineTo(x+.6*s,y-5.4*s);g.quadraticCurveTo(x+3*s,y-4*s,x+2.4*s,y);g.closePath();g.fill();g.fillStyle='rgba(0,0,0,.18)';g.beginPath();g.moveTo(x+.4*s,y);g.quadraticCurveTo(x+2.6*s,y-3*s,x+.6*s,y-5.2*s);g.lineTo(x+2.4*s,y);g.fill();g.strokeStyle='#6a5030';g.lineWidth=.6*s;g.beginPath();g.moveTo(x-.8*s,y-5*s);g.lineTo(x+.8*s,y-5*s);g.stroke()}
function yardProps(g,type,w,h){const R=mulberry(type.length*131+w*7);const spots=[[w+.05,h*.25],[w*.3,h+.1],[w+.1,h*.85],[w*.75,h+.15]];const n=type==='house'?1:type==='tc'||type==='market'||type==='storehouse'||type==='dock'?4:2;for(let k=0;k<n;k++){const [sx,sy]=spots[k%4];const p=PJ(sx,sy,0);const r=R();if(r<.4){barrel(g,p[0],p[1],.9);if(R()<.5)barrel(g,p[0]+5,p[1]+1.5,.8)}else if(r<.75){crate(g,p[0],p[1],.9);if(R()<.5)sack(g,p[0]-6,p[1]+1,.9)}else{sack(g,p[0],p[1]);sack(g,p[0]+4,p[1]+1.2,.9)}}}

/* ---------- walls that join up with their neighbours ---------- */
function crenel(g,x,y,z,w,d,axis,col){if(NOCREN)return;const m=.13;FNS=true;const L=[];if(axis==='y'){for(let t=.03;t<d-.04;t+=.25){L.push([x,y+t]);L.push([x+w-m,y+t])}}else{for(let t=.03;t<w-.04;t+=.25){L.push([x+t,y]);L.push([x+t,y+d-m])}}
 L.sort((a,b)=>a[0]+a[1]-b[0]-b[1]);for(const [a,b] of L)box3(g,a,b,z,m,m,5,col,null,shade(col,.15));FNS=false}
function wallModel(g,type,sk,col,tier,m){NOCREN=WERA==='e3'&&type!=='palisade'&&type!=='pgate';try{wallModel0(g,type,sk,col,tier,m)}finally{NOCREN=false}}
function wallModel0(g,type,sk,col,tier,m){const st=tierStyle(sk,tier);const N=m&1,E=m&2,S=m&4,Wm=m&8;
 if(type==='wire'){const pts=[];if(N)pts.push([.5,.02]);if(S)pts.push([.5,.98]);if(Wm)pts.push([.02,.5]);if(E)pts.push([.98,.5]);if(!m)pts.push([.08,.5],[.92,.5]);shadow3(g,.3,.4,.4,.2,10);
  const post=(a,b)=>{FNS=true;box3(g,a-.035,b-.035,0,.07,.07,17,'#5c4832',null,'#6e563c');FNS=false};
  for(const [a,b] of pts){g.lineCap='round';for(const z of [5,10,15]){const p=PJ(.5,.5,z),q=PJ(a,b,z);g.strokeStyle=z===10?'#7b7f85':'#9a9ea4';g.lineWidth=.9;g.beginPath();g.moveTo(p[0],p[1]);g.lineTo(q[0],q[1]);g.stroke()}
   g.strokeStyle='#5f6368';g.lineWidth=.8;g.beginPath();for(let k=0;k<=16;k++){const f=k/16,p=PJ(.5+(a-.5)*f,.5+(b-.5)*f,8+Math.sin(k*1.9)*6);k?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])}g.stroke();
   if(a>.06&&a<.94&&b>.06&&b<.94)post(a,b)}post(.5,.5);return}
 if(type==='palisade'||type==='pgate'){const pts=[[.5,.5]];if(N)pts.push([.5,.28],[.5,.07]);if(S)pts.push([.5,.72],[.5,.93]);if(Wm)pts.push([.28,.5],[.07,.5]);if(E)pts.push([.72,.5],[.93,.5]);
  if(!m)pts.push([.3,.3],[.7,.3],[.3,.7],[.7,.7]);if(type==='pgate'){const ax=E||Wm||!(N||S)?'x':'y';const ps=ax==='x'?[[.08,.5],[.92,.5]]:[[.5,.08],[.5,.92]];FNS=true;
   for(const [a,b] of ps){box3(g,a-.1,b-.1,0,.2,.2,38,'#6e4a2a','pwood',null);hip(g,a-.1,b-.1,38,.2,.2,7,0,'#8a6239',null)}
   if(ax==='x')box3(g,.12,.42,30,.76,.16,4,'#6e4a2a','pwood','#7a5636');else box3(g,.42,.12,30,.16,.76,4,'#6e4a2a','pwood','#7a5636');
   FNS=false;const p=PJ(.5,.5,40);g.fillStyle=col;g.fillRect(p[0]-5,p[1]-3,10,5);return}
  shadow3(g,.3,.3,.4,.4,20);FNS=true;pts.sort((p,q)=>p[0]+p[1]-q[0]-q[1]);const ptw=!((N&&S&&!E&&!Wm)||(E&&Wm&&!N&&!S));for(const [a,b] of pts){const c=ptw&&a===.5&&b===.5,r=c?.15:.1,hh=c?36:22+Math.round((a*31+b*17)%3)*2;box3(g,a-r,b-r,0,r*2,r*2,hh,c?'#7c5630':'#8a6239','pwood',null);hip(g,a-r,b-r,hh,r*2,r*2,c?10:7,0,'#a07648',null)}FNS=false;return}
 const sc=WERA==='e3'?'#b4b4ae':WERA==='e2'?'#9c5646':st.stone,tex=WERA==='e3'?'pconc':WERA==='e2'?'pbrick':sk==='mid'?'psand':'pstone',top=shade(sc,.1);const hw=WERA==='e3'?22:26,t0=.27,tw=.46;
 if(type==='gate'){const ax=E||Wm||!(N||S)?'x':'y';shadow3(g,0,0,1,1,34);
  const T=.2,G0=t0-.1,GW=tw+.2,TH=50,MH=42;
  if(ax==='x'){box3(g,0,G0-.04,0,T,GW+.08,TH,sc,tex,top);box3(g,T,G0,0,1-2*T,GW,MH,shade(sc,-.04),tex,top);box3(g,1-T,G0-.04,0,T,GW+.08,TH,sc,tex,top);crenel(g,0,G0-.04,TH,T,GW+.08,'x',sc);crenel(g,1-T,G0-.04,TH,T,GW+.08,'x',sc);crenel(g,T,G0,MH,1-2*T,GW,'x',sc)}
  else{box3(g,G0-.04,0,0,GW+.08,T,TH,sc,tex,top);box3(g,G0,T,0,GW,1-2*T,MH,shade(sc,-.04),tex,top);box3(g,G0-.04,1-T,0,GW+.08,T,TH,sc,tex,top);crenel(g,G0-.04,0,TH,GW+.08,T,'y',sc);crenel(g,G0-.04,1-T,TH,GW+.08,T,'y',sc);crenel(g,G0,T,MH,GW,1-2*T,'y',sc)}
  banner(g,.5,.5,MH+6,col,13);return}
 /* a plain run only where the wall carries straight on; every end, corner and junction gets a raised turret */
 const straightY=N&&S&&!E&&!Wm,straightX=E&&Wm&&!N&&!S;
 if(straightY){const y0=N?0:t0,y1=S?1:t0+tw;shadow3(g,t0,y0,tw,y1-y0,hw);box3(g,t0,y0,0,tw,y1-y0,hw,sc,tex,top);crenel(g,t0,y0,hw,tw,y1-y0,'y',sc);return}
 if(straightX){const x0=Wm?0:t0,x1=E?1:t0+tw;shadow3(g,x0,t0,x1-x0,tw,hw);box3(g,x0,t0,0,x1-x0,tw,hw,sc,tex,top);crenel(g,x0,t0,hw,x1-x0,tw,'x',sc);return}
 shadow3(g,0,0,1,1,hw);const arm=(x,y,w,d,ax)=>{box3(g,x,y,0,w,d,hw,sc,tex,top);crenel(g,x,y,hw,w,d,ax,sc)};
 if(N)arm(t0,0,tw,t0,'y');if(Wm)arm(0,t0,t0,tw,'x');const ph=hw+15,tx=t0-.1,ts=tw+.2;box3(g,tx,tx,0,ts,ts,ph,shade(sc,.03),tex,top);if(!NOCREN)merlons(g,tx,tx,ph,ts,ts,sc);else box3(g,tx-.03,tx-.03,ph,ts+.06,ts+.06,3,shade(sc,-.1),null,shade(sc,.06));if(E)arm(t0+tw,t0,1-t0-tw,tw,'x');if(S)arm(t0,t0+tw,tw,1-t0-tw,'y')}
function wallMask(b){let m=0;const D=[[0,-1,1],[1,0,2],[0,1,4],[-1,0,8]];for(const [dx,dy,bit] of D){const x=b.x+dx,y=b.y+dy;if(x<0||y<0||x>=W||y>=H)continue;const n=ents.get(occ[y*W+x]);if(n&&n.k==='b'&&n.o===b.o&&B[n.type].wall&&((n.type==='palisade'||!!B[n.type].wood)===(b.type==='palisade'||!!B[b.type].wood))&&((n.type==='wire')===(b.type==='wire')))m|=bit}return m}

/* ---------- live gates: a portcullis that lifts and doors that swing ---------- */
const gateAxis=b=>{const m=wallMask(b);return (m&2)||(m&8)||!((m&1)||(m&4))?'x':'y'};
function drawGateLive(g,b){const op=b.open||0,ax=gateAxis(b);
 if(b.type==='gate'){const t0=.27,tw=.46,F=t0-.1+tw+.2;const a=.25,c=.75,h0=30,ar=(c-a)/2;
  const P3=(u,z)=>ax==='x'?PJ(b.x+u,b.y+F,z):PJ(b.x+F,b.y+u,z);const arch=[];arch.push(P3(a,0));for(let k=0;k<=10;k++){const th=Math.PI-k/10*Math.PI;arch.push(P3(.5+Math.cos(th)*ar,h0-ar*36*.6+Math.sin(th)*ar*36*.6))}arch.push(P3(c,0));
  const path=()=>{g.beginPath();g.moveTo(arch[0][0],arch[0][1]);for(const q of arch)g.lineTo(q[0],q[1]);g.closePath()};
  g.save();path();g.fillStyle='#120c08';g.fill();g.strokeStyle='#5a5248';g.lineWidth=2.2;g.stroke();g.clip();
  const lift=op*h0*.95;g.strokeStyle='#4a4b54';g.lineWidth=2;g.beginPath();for(let u=a+.035;u<c;u+=.065){const p0=P3(u,lift),p1=P3(u,lift+h0+4);g.moveTo(p0[0],p0[1]);g.lineTo(p1[0],p1[1])}
  for(let z=lift+4;z<lift+h0+4;z+=6){const p0=P3(a,z),p1=P3(c,z);g.moveTo(p0[0],p0[1]);g.lineTo(p1[0],p1[1])}g.stroke();
  g.strokeStyle='rgba(190,195,210,.45)';g.lineWidth=.7;g.beginPath();for(let u=a+.035;u<c;u+=.065){const p0=P3(u+.008,lift+1),p1=P3(u+.008,lift+h0+3);g.moveTo(p0[0],p0[1]);g.lineTo(p1[0],p1[1])}g.stroke();g.strokeStyle='rgba(190,195,210,.35)';g.lineWidth=.6;g.beginPath();for(let z=lift+4.6;z<lift+h0+4;z+=6){const p0=P3(a,z),p1=P3(c,z);g.moveTo(p0[0],p0[1]);g.lineTo(p1[0],p1[1])}g.stroke();
  g.fillStyle='#2c2c32';for(let u=a+.035;u<c;u+=.065){const p=P3(u,lift);g.beginPath();g.moveTo(p[0]-1.6,p[1]-1);g.lineTo(p[0]+1.6,p[1]-1);g.lineTo(p[0],p[1]+3.5);g.fill()}
  if(b.locked){const p=P3(.5,h0*.45);g.fillStyle='#e8c15a';g.fillRect(p[0]-3,p[1]-3,6,6)}g.restore();return}
 /* two wooden doors hinged on the posts, swinging inward */
 const ang=op*Math.PI*.46,H=26,L=.4;const leaves=[];
 for(const s of [-1,1]){const hu=.5+s*.42;const hx=ax==='x'?b.x+hu:b.x+.5,hy=ax==='x'?b.y+.5:b.y+hu;const dx=ax==='x'?-s:0,dy=ax==='x'?0:-s;const nx=ax==='x'?0:-1,ny=ax==='x'?-1:0;
  const ex=hx+(dx*Math.cos(ang)+nx*Math.sin(ang))*L,ey=hy+(dy*Math.cos(ang)+ny*Math.sin(ang))*L;leaves.push({hx,hy,ex,ey,d:(hx+ex)/2+(hy+ey)/2})}
 leaves.sort((p,q)=>p.d-q.d);for(const l of leaves){const q=[PJ(l.hx,l.hy,0),PJ(l.ex,l.ey,0),PJ(l.ex,l.ey,H),PJ(l.hx,l.hy,H)];
  g.beginPath();g.moveTo(q[0][0],q[0][1]);for(const v of q)g.lineTo(v[0],v[1]);g.closePath();g.fillStyle=shade('#9a7046',-.12*Math.sin(ang));g.fill();g.strokeStyle='#3a2414';g.lineWidth=1;g.stroke();
  g.strokeStyle='rgba(50,30,14,.6)';g.lineWidth=.7;g.beginPath();for(let k=1;k<4;k++){const t=k/4;const a0=PJ(l.hx+(l.ex-l.hx)*t,l.hy+(l.ey-l.hy)*t,0),a1=PJ(l.hx+(l.ex-l.hx)*t,l.hy+(l.ey-l.hy)*t,H);g.moveTo(a0[0],a0[1]);g.lineTo(a1[0],a1[1])}g.stroke();
  g.strokeStyle='#3a3a40';g.lineWidth=1.6;g.beginPath();for(const z of [5,H-5]){const a0=PJ(l.hx,l.hy,z),a1=PJ(l.ex,l.ey,z);g.moveTo(a0[0],a0[1]);g.lineTo(a1[0],a1[1])}g.stroke()}}

/* ---------- cobbled stone roads that join with their neighbours ---------- */
const roadC={};
/* railway track: ballast, sleepers and two rails along each joined direction */
const railC={};function railSprite(m){if(railC[m])return railC[m];const sc=2.5,pad=4,c=document.createElement('canvas');c.width=(HW*2+pad*2)*sc;c.height=(HH*2+pad*2)*sc;const g=c.getContext('2d');g.scale(sc,sc);g.translate(pad+HW,pad);const P2=(x,y)=>[(x-y)*HW,(x+y)*HH];
 const arms=[];if(m&1)arms.push([.5,.5,.5,0]);if(m&4)arms.push([.5,.5,.5,1]);if(m&8)arms.push([.5,.5,0,.5]);if(m&2)arms.push([.5,.5,1,.5]);if(!arms.length)arms.push([.5,.5,0,.5],[.5,.5,1,.5]);if(arms.length===1){const a=arms[0];arms.push([.5,.5,.5+(.5-a[2])*.7,.5+(.5-a[3])*.7])}
 const band=(x0,y0,x1,y1,hw,col)=>{const dx=x1-x0,dy=y1-y0,L=Math.hypot(dx,dy)||1,px=-dy/L*hw,py=dx/L*hw,a=P2(x0+px,y0+py),b=P2(x1+px,y1+py),d=P2(x1-px,y1-py),e=P2(x0-px,y0-py);g.fillStyle=col;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.lineTo(d[0],d[1]);g.lineTo(e[0],e[1]);g.closePath();g.fill()};
 if(m===3||m===6||m===12||m===9){/* a bend: the track sweeps round in a quarter circle instead of meeting at a right angle */
  const cx=(m&2)?1:0,cy=(m&1)?0:1,a0=Math.atan2(.5-cy,.5-cx)-Math.PI/4,N=10,pt=(r,k)=>{const a=a0+Math.PI/2*k/N;return [cx+Math.cos(a)*r,cy+Math.sin(a)*r]};
  const ring=(r0,r1,col)=>{g.fillStyle=col;g.beginPath();for(let k=0;k<=N;k++){const q=pt(r1,k<0?0:k),v=P2(q[0],q[1]);k?g.lineTo(v[0],v[1]):g.moveTo(v[0],v[1])}for(let k=N;k>=0;k--){const q=pt(r0,k),v=P2(q[0],q[1]);g.lineTo(v[0],v[1])}g.closePath();g.fill()};
  ring(.2,.8,'#857d70');ring(.26,.74,'#978f82');for(let k=0;k<6;k++){const f=(k+.5)/6*N,a=pt(.28,f),b=pt(.72,f);band(a[0],a[1],b[0],b[1],.035,'#4c3a2a')}
  for(const r of [.38,.62]){ring(r-.022,r+.022,'#2a2c30');ring(r-.008,r+.008,'#b4bac2')}
  c.ox=pad+HW;c.oy=pad;c.w=c.width/sc;c.h=c.height/sc;railC[m]=c;return c}
 for(const [x0,y0,x1,y1] of arms)band(x0-(x1-x0)*.5,y0-(y1-y0)*.5,x1,y1,.3,'#857d70');for(const [x0,y0,x1,y1] of arms)band(x0-(x1-x0)*.4,y0-(y1-y0)*.4,x1,y1,.24,'#978f82');
 for(const [x0,y0,x1,y1] of arms){const dx=x1-x0,dy=y1-y0;for(let k=0;k<4;k++){const f=.08+k*.25,cx=x0+dx*f,cy=y0+dy*f,L=Math.hypot(dx,dy)||1;band(cx-dx/L*.035,cy-dy/L*.035,cx+dx/L*.035,cy+dy/L*.035,.22,'#4c3a2a')}}
 for(const [x0,y0,x1,y1] of arms){const dx=x1-x0,dy=y1-y0,L=Math.hypot(dx,dy)||1,px=-dy/L*.12,py=dx/L*.12;for(const s of [-1,1]){band(x0+px*s,y0+py*s,x1+px*s,y1+py*s,.022,'#2a2c30');band(x0+px*s,y0+py*s,x1+px*s,y1+py*s,.008,'#b4bac2')}}
 c.ox=pad+HW;c.oy=pad;c.w=c.width/sc;c.h=c.height/sc;railC[m]=c;return c}
function roadMask(b){let m=0;const D=[[0,-1,1],[1,0,2],[0,1,4],[-1,0,8]];for(const [dx,dy,bit] of D){const x=b.x+dx,y=b.y+dy;if(x<0||y<0||x>=W||y>=H)continue;const n=ents.get(occ[y*W+x]);if(n&&n.type===b.type)m|=bit}return m}
function roadSprite(m,er){er=er||'';const key=(S&&S.biome||'temp')+m+er;if(roadC[key])return roadC[key];const sc=2.5,pad=4,c=document.createElement('canvas');c.width=(HW*2+pad*2)*sc;c.height=(HH*2+pad*2)*sc;const g=c.getContext('2d');g.scale(sc,sc);g.translate(pad+HW,pad);
 const P2=(x,y)=>[(x-y)*HW,(x+y)*HH];const r=mulberry(500+m);const base=S&&S.biome==='desert'?[176,150,112]:S&&S.biome==='snow'?[150,150,156]:[138,130,118];
 const quad=(x0,y0,x1,y1)=>{const a=P2(x0,y0),b=P2(x1,y0),cc=P2(x1,y1),d=P2(x0,y1);g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.lineTo(cc[0],cc[1]);g.lineTo(d[0],d[1]);g.closePath()};
 // the paved area: a centre square plus arms toward each joined neighbour (a full tile when it has 3+ neighbours)
 const n=((m&1)?1:0)+((m&2)?1:0)+((m&4)?1:0)+((m&8)?1:0);const e=.12;const parts=n>=3||!m?[[e*(m&8?0:1),e*(m&1?0:1),1-e*(m&2?0:1),1-e*(m&4?0:1)]]:[[e,e,1-e,1-e]];
 if(n>0&&n<3){if(m&1)parts.push([e,0,1-e,e]);if(m&4)parts.push([e,1-e,1-e,1]);if(m&8)parts.push([0,e,e,1-e]);if(m&2)parts.push([1-e,e,1,1-e])}
 if(n===2){if((m&1)&&(m&2))parts.push([1-e,0,1,e]);if((m&2)&&(m&4))parts.push([1-e,1-e,1,1]);if((m&4)&&(m&8))parts.push([0,1-e,e,1]);if((m&8)&&(m&1))parts.push([0,0,e,e])}
 g.save();g.beginPath();for(const [x0,y0,x1,y1] of parts){const a=P2(x0,y0),b=P2(x1,y0),cc=P2(x1,y1),d=P2(x0,y1);g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.lineTo(cc[0],cc[1]);g.lineTo(d[0],d[1]);g.closePath()}g.clip();
 const rim=typeof ptexImg==='function'?ptexImg(er==='e3'?'t_asphalt':er==='e2'?'t_setts':'t_cobble'):null;
 if(rim){g.beginPath();g.rect(-HW,0,HW*2,HH*2);ptexFill(g,rim,P2(0,0),P2(1,0),P2(0,1),.22,.22);const tint=er==='e3'?null:S&&S.biome==='desert'?'rgba(214,180,120,.28)':S&&S.biome==='snow'?'rgba(236,240,248,.32)':null;if(tint){g.fillStyle=tint;g.fill()}}
 else{g.fillStyle=`rgb(${base[0]-62},${base[1]-62},${base[2]-60})`;g.fillRect(-HW,0,HW*2,HH*2);}
 if(!rim)for(let yy=0;yy<1;yy+=.17)for(let xx=-.05+(Math.round(yy/.17)%2)*.09;xx<1.05;xx+=.18){const w=.14+r()*.03,h=.13+r()*.02,sh=(r()-.5)*28;const cx=xx+w/2,cy=yy+h/2;
  const pts=[P2(cx-w/2,cy-h/2),P2(cx+w/2,cy-h/2),P2(cx+w/2,cy+h/2),P2(cx-w/2,cy+h/2)];g.fillStyle=`rgb(${base[0]+18+sh|0},${base[1]+18+sh|0},${base[2]+18+sh|0})`;g.beginPath();g.moveTo(pts[0][0],pts[0][1]-.6);for(const q of pts)g.lineTo(q[0],q[1]-.6);g.closePath();g.fill();
  g.strokeStyle='rgba(255,255,255,.18)';g.lineWidth=.5;g.beginPath();g.moveTo(pts[0][0],pts[0][1]-.6);g.lineTo(pts[1][0],pts[1][1]-.6);g.stroke()}
 g.restore();g.strokeStyle='rgba(44,34,24,.85)';g.lineWidth=1.5;const ln=(a,b)=>{const A=P2(a[0],a[1]),Bp=P2(b[0],b[1]);g.beginPath();g.moveTo(A[0],A[1]);g.lineTo(Bp[0],Bp[1]);g.stroke()};
 const [x0,y0,x1,y1]=parts[0];if(!(m&1))ln([x0,y0],[x1,y0]);if(!(m&2))ln([x1,y0],[x1,y1]);if(!(m&4))ln([x1,y1],[x0,y1]);if(!(m&8))ln([x0,y1],[x0,y0]);
 if(n>0&&n<3){const NE=n===2&&(m&1)&&(m&2),SE=n===2&&(m&2)&&(m&4),SW=n===2&&(m&4)&&(m&8),NW=n===2&&(m&8)&&(m&1);
  if(m&1){if(!NW)ln([e,0],[e,e]);if(!NE)ln([1-e,0],[1-e,e])}if(m&4){if(!SW)ln([e,1-e],[e,1]);if(!SE)ln([1-e,1-e],[1-e,1])}if(m&8){if(!NW)ln([0,e],[e,e]);if(!SW)ln([0,1-e],[e,1-e])}if(m&2){if(!NE)ln([1-e,e],[1,e]);if(!SE)ln([1-e,1-e],[1,1-e])}}
 c.ox=pad+HW;c.oy=pad;c.w=c.width/sc;c.h=c.height/sc;roadC[key]=c;return c}

/* ---------- each civilization's own architecture ---------- */
const CIVARCH={
 english:{t2:{wall:'#efe4c8',wallTex:'timber',roof:'#8a3a28',roofTex:'tile'},t3:{roof:'#7a2e22',roofTex:'tile',big:'#e0dacb'}},
 french:{t2:{wall:'#f0e6cc',wallTex:'stone',big:'#e4dcc6',roof:'#4a5870',roofTex:'slate',kind:'steep',deco:'spire'},t3:{roof:'#36425a',big:'#f2ecdc'}},
 germans:{t2:{wall:'#d8c49c',wallTex:'timber',roof:'#6a2a20',roofTex:'tile',kind:'steep',deco:'spire'},t3:{roof:'#2e5a46',roofTex:'slate',big:'#d8d0c0'}},
 castilians:{t2:{wall:'#f4efe4',wallTex:'sand',big:'#e8dcc0',roof:'#c0632e',roofTex:'tile'},t3:{roof:'#a84e24',big:'#f2e6cc'}},
 byzantines:{t2:{wall:'#c89a78',wallTex:'stone',big:'#c49478',stone:'#b88c70',dome:'#c8a040'},t3:{dome:'#e8c050',big:'#dcc0a8'}},
 saracens:{t2:{dome:'#3f8f93'},t3:{dome:'#2a8aa8',big:'#efe2c2'}},
 vikings:{t2:{wall:'#6e4e34',wallTex:'log',roof:'#5e7a3a',roofTex:'thatch',kind:'steep'},t3:{roof:'#3e5a32',roofTex:'slate',big:'#a8a49a',bigTex:'stone'}},
 celts:{t2:{wall:'#9a948a',wallTex:'stone',roof:'#a8925a',roofTex:'thatch',kind:'steep'},t3:{roof:'#9a8248',roofTex:'thatch',big:'#b0aaa0',bigTex:'stone'}},
 japanese:{t2:{wall:'#efe9da',wallTex:'east',roof:'#3e4a52'},t3:{roof:'#2a343c',wood:'#2a1a14'}},
 chinese:{t2:{wall:'#e8dcc4',wallTex:'east',roof:'#c89a30',roofTex:'tile',wood:'#8a2a1e'},t3:{roof:'#2e7a50',roofTex:'tile'}},
 mongols:{t0:{kind:'yurt'},t2:{wall:'#efe8dc',wallTex:'plank',roof:'#8a6a48',roofTex:'thatch',kind:'yurt'},t3:{roof:'#b8903a',roofTex:'tile'}},
 scots:{t2:{wall:'#8e8a80',wallTex:'stone',big:'#9a968c',bigTex:'stone',roof:'#4a4e56',roofTex:'slate',kind:'steep'},t3:{big:'#b4b0a6',roof:'#3a3e46'}},
 poles:{t2:{wall:'#a8865a',wallTex:'plank',roof:'#4a7a5a',roofTex:'slate',kind:'steep'},t3:{roof:'#8a3a2a',roofTex:'tile',big:'#e6dccb',wall:'#e8dcc4',wallTex:'timber'}},
 rus:{t2:{wall:'#8a6040',wallTex:'log',roof:'#6a5038',roofTex:'slate',kind:'steep',dome:'#3a7ac8',deco:'onion'},t3:{dome:'#e0b040',big:'#f0ece2',bigTex:'stone',roof:'#3a6a58'}},
 ottomans:{t2:{wall:'#ece6da',wallTex:'sand',big:'#e8e2d4',dome:'#7a8088',deco:'minaret'},t3:{dome:'#8a929c',big:'#f6f2ea'}},
 persians:{t2:{wall:'#d8b88a',dome:'#2aa0b0',deco:'minaret'},t3:{dome:'#1fb8c8',big:'#e8d4b0'}},
 koreans:{t2:{wall:'#f4f0e6',wallTex:'east',roof:'#6a7480',wood:'#2e6a4a'},t3:{roof:'#56606c',wood:'#8a2a22'}},
 malians:{t0:{wall:'#a87a4e'},t2:{wall:'#b8875a',wallTex:'sand',big:'#b0805a',stone:'#a87a52',roof:'#b8875a',dome:'#a07048',deco:'torons'},t3:{wall:'#c8946a',big:'#c49068'}},
 ethiopians:{t2:{wall:'#a89078',wallTex:'stone',big:'#9a8670',stone:'#a08a72',roof:'#a8925a',roofTex:'thatch',kind:'steep',dome:'#a8925a',deco:'stele'},t3:{roof:'#6a5a48',roofTex:'slate',big:'#b8a48a'}}};
const BIGB={tc:1,castle:1,temple:1,wonder:1,market:1};
function onion(g,cx,cy,z,r,col){const p=PJ(cx,cy,z);const R=r*HW*1.4;g.fillStyle=shade(col,-.1);g.strokeStyle='#1c1410';g.lineWidth=1;g.beginPath();g.moveTo(p[0]-R*.55,p[1]);g.bezierCurveTo(p[0]-R*1.15,p[1]-R*.7,p[0]-R*.6,p[1]-R*1.5,p[0],p[1]-R*2.1);g.bezierCurveTo(p[0]+R*.6,p[1]-R*1.5,p[0]+R*1.15,p[1]-R*.7,p[0]+R*.55,p[1]);g.closePath();g.fill();g.stroke();
 g.fillStyle='rgba(255,255,255,.35)';g.beginPath();g.ellipse(p[0]-R*.35,p[1]-R*.9,R*.18,R*.5,-.3,0,7);g.fill();g.strokeStyle='#d8b040';g.lineWidth=1.3;g.beginPath();g.moveTo(p[0],p[1]-R*2.1);g.lineTo(p[0],p[1]-R*2.1-9);g.moveTo(p[0]-3,p[1]-R*2.1-6);g.lineTo(p[0]+3,p[1]-R*2.1-6);g.stroke()}
function civDeco(g,type,st,col){const dc=st.deco;if(!dc||!BIGB[type])return;const d=B[type],w=d.w,h=d.h,zm=ZMX[type]||100;
 if(dc==='onion'){const pts=type==='tc'||type==='market'?[[w/2,h/2,.34]]:[[w/2,h/2,.42],[w*.22,h*.22,.22],[w*.78,h*.22,.22]];for(const [x,y,r] of pts){const z=zm*(r>.3?.6:.45);cyl(g,x,y,z-14,r*.55,14,st.big||st.wall,null,st.big||st.wall);onion(g,x,y,z,r,st.dome||'#3a7ac8')}}
 else if(dc==='spire'&&(type==='temple'||type==='wonder'||type==='castle')){const x=type==='castle'?w/2:w*.72,y=type==='castle'?h/2:h*.3;const z=zm*(type==='castle'?.55:.62);cyl(g,x,y,z-18,.2,18,st.big||st.stone,'stone',st.big);cone(g,x,y,z,.24,46,st.roof,st.roofTex);const p=PJ(x,y,z+46);g.strokeStyle='#d8b040';g.lineWidth=1.4;g.beginPath();g.moveTo(p[0],p[1]);g.lineTo(p[0],p[1]-10);g.moveTo(p[0]-3,p[1]-6);g.lineTo(p[0]+3,p[1]-6);g.stroke()}
 else if(dc==='minaret'&&(type==='temple'||type==='wonder')){for(const [x,y] of [[.25,.25],[w-.25,.25],[.25,h-.25],[w-.25,h-.25]].slice(0,type==='wonder'?4:2)){const hh=zm*.95;cyl(g,x,y,0,.13,hh,st.big||st.wall,'sand',st.big);cyl(g,x,y,hh*.72,.18,4,st.big||st.wall,null,shade(st.big||st.wall,.1));cone(g,x,y,hh,.15,20,st.dome||'#7a8088',null)}}
 else if(dc==='torons'){g.strokeStyle='#5a3a1e';g.lineWidth=2;g.lineCap='round';for(const z of [zm*.22,zm*.4]){for(let k=1;k<w*2;k++){const p=PJ(k/2,h+.02,z),q=PJ(k/2,h+.22,z+1);g.beginPath();g.moveTo(p[0],p[1]);g.lineTo(q[0],q[1]);g.stroke()}for(let k=1;k<h*2;k++){const p=PJ(w+.02,k/2,z),q=PJ(w+.22,k/2,z+1);g.beginPath();g.moveTo(p[0],p[1]);g.lineTo(q[0],q[1]);g.stroke()}}g.lineCap='butt';
  if(type==='wonder'||type==='temple')for(const [x,y] of [[.3,.3],[w-.3,.3],[.3,h-.3]]){cone(g,x,y,0,.32,zm*.75,st.wall,'sand')}}
 else if(dc==='stele'&&type==='wonder'){const x=w-.5,y=h-.5;box3(g,x-.25,y-.25,0,.5,.5,zm*.85,'#8a8070','stone','#9a9080');const p=PJ(x,y,zm*.85);g.fillStyle='#9a9080';g.beginPath();g.ellipse(p[0],p[1],10,5,0,Math.PI,0);g.fill()}}

const cliffC={};
function cliffSprite(v){const key=S.biome+v;if(cliffC[key])return cliffC[key];const w=70,h=54,c=document.createElement('canvas');c.width=w*3;c.height=h*3;const g=c.getContext('2d');g.scale(3,3);const r=mulberry(733+v*19);
 const pal=S.biome==='desert'?['#b8744a','#8a5034','#d89a68']:S.biome==='snow'?['#8e8e96','#6a6a74','#f2f4f8']:['#8a8478','#666058','#6f9a42'];const top=S.biome==='snow'?'#eef2f8':S.biome==='desert'?'#c8a068':'#6f9a42';
 const cx=35,by=h-10,hh=20+r()*6;const P=(x,y)=>[cx+(x-y)*32*.5,by-16+(x+y)*16*.5];
 g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.ellipse(cx,by,30,9,0,0,7);g.fill();
 const L=[cx-32,by-16],R=[cx+32,by-16],F=[cx,by],T=[cx,by-32];
 // painted rock faces and a painted ground top when the textures are in
 const rk=typeof ptexImg==='function'?ptexImg('t_cliff'):null,tg=rk?ptexImg(S.biome==='snow'?'t_snow':S.biome==='desert'?'t_sand':'t_grass'):null;
 if(rk){const tint=S.biome==='desert'?'rgba(190,110,60,.28)':S.biome==='snow'?'rgba(200,210,235,.25)':null;
  const fc=(A,Bp,sh)=>{g.beginPath();g.moveTo(A[0],A[1]-hh);g.lineTo(Bp[0],Bp[1]-hh);g.lineTo(Bp[0],Bp[1]);g.lineTo(A[0],A[1]);g.closePath();ptexFill(g,rk,[A[0],A[1]-hh],[Bp[0],Bp[1]-hh],[A[0],A[1]],Math.hypot(Bp[0]-A[0],Bp[1]-A[1])/60,hh/60);if(tint){g.fillStyle=tint;g.fill()}g.fillStyle=`rgba(20,14,8,${sh})`;g.fill()};
  fc(L,F,.08);fc(F,R,.34);
  g.beginPath();g.moveTo(L[0],L[1]-hh);g.lineTo(T[0],T[1]-hh);g.lineTo(R[0],R[1]-hh);g.lineTo(F[0],F[1]-hh);g.closePath();if(tg)ptexFill(g,tg,[T[0],T[1]-hh],[R[0],R[1]-hh],[L[0],L[1]-hh],.35,.35);else{g.fillStyle=top;g.fill()}g.strokeStyle='rgba(0,0,0,.3)';g.lineWidth=.8;g.stroke();
  c.w=w;c.h=h;const out=defineEdges(c,2,'#221a12');cliffC[key]=out;return out}
 g.fillStyle=pal[0];g.beginPath();g.moveTo(L[0],L[1]-hh);g.lineTo(F[0],F[1]-hh);g.lineTo(F[0],F[1]);g.lineTo(L[0],L[1]);g.closePath();g.fill();
 g.fillStyle=pal[1];g.beginPath();g.moveTo(F[0],F[1]-hh);g.lineTo(R[0],R[1]-hh);g.lineTo(R[0],R[1]);g.lineTo(F[0],F[1]);g.closePath();g.fill();
 g.strokeStyle='rgba(0,0,0,.28)';g.lineWidth=.8;for(let k=1;k<4;k++){const yy=hh*k/4;g.beginPath();g.moveTo(L[0],L[1]-yy+(r()-.5)*2);g.lineTo(F[0],F[1]-yy+(r()-.5)*2);g.lineTo(R[0],R[1]-yy+(r()-.5)*2);g.stroke()}
 for(let k=0;k<6;k++){const t=r();const x=L[0]+(F[0]-L[0])*t,y=L[1]+(F[1]-L[1])*t-hh*r();g.beginPath();g.moveTo(x,y);g.lineTo(x+(r()-.5)*3,y+4+r()*4);g.stroke()}
 g.fillStyle=top;g.beginPath();g.moveTo(L[0],L[1]-hh);g.lineTo(T[0],T[1]-hh);g.lineTo(R[0],R[1]-hh);g.lineTo(F[0],F[1]-hh);g.closePath();g.fill();g.strokeStyle='rgba(0,0,0,.3)';g.stroke();
 c.w=w;c.h=h;const out=defineEdges(c,2,'#221a12');cliffC[key]=out;return out}
