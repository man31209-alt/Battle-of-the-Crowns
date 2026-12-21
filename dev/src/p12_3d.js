/* ---------- 3D engine prototype (Three.js / WebGL2) ----------
   Rendering and 3D input only. Simulation, AI, pathfinding, saves and the HUD stay on the 2D game state.
   Tile (x,y) maps to world (X=x, Y=height, Z=y). Toggle with SETS.view3d; falls back to Canvas if WebGL is missing. */
const R3D={on:0,ok:0,fail:'',yaw:Math.PI*.25,pitch:.78,dist:26,tx:0,tz:0,ty:0,ready:0};
const r3dOn=()=>!!(R3D.on&&R3D.ok);
let r3dCv=null,r3dRen=null,r3dSc=null,r3dCam=null,r3dSun=null,r3dHemi=null,r3dAmb=null;
let r3dTerr=null,r3dTerrMat=null,r3dWater=null,r3dWaterMat=null,r3dSky=null;
let r3dH=null,r3dHW=0,r3dHH=0,r3dKey='',r3dPlaza=null,r3dFogTex=null,r3dFogCv=null,r3dFogCtx=null,r3dDepTex=null,r3dDepCv=null,r3dDepCtx=null;
let r3dTex={},r3dTexWait=0,r3dEnt=new Map(),r3dTrees=null,r3dProps=null,r3dWalls=null,r3dFound=null;
let r3dRings=null,r3dHp=null,r3dProj=null,r3dRally=null,r3dGhost=null,r3dPlace=null;
let r3dRefl=null,r3dReflCam=null,r3dRay=null,r3dPtr=null,r3dDummy=null,r3dClock=0;
let r3dOrbit=null,r3dPan3=null,r3dShadowSpan=56;
const R3D_SEA=0,R3D_PLAZA={tc:1,castle:1,market:1,palace:1};

function r3dWant(){return typeof SETS!=='undefined'&&SETS.view3d!==0&&SETS.view3d!=='0'}
function r3dHash(x,y){let n=(Math.imul(x|0,374761393)+Math.imul(y|0,668265263))|0;n=Math.imul(n^(n>>>13),1274126177);return ((n^(n>>>16))>>>0)/4294967296}
function r3dNoise(x,y){const x0=Math.floor(x),y0=Math.floor(y),fx=x-x0,fy=y-y0,ux=fx*fx*(3-2*fx),uy=fy*fy*(3-2*fy);
 const a=r3dHash(x0,y0),b=r3dHash(x0+1,y0),c=r3dHash(x0,y0+1),d=r3dHash(x0+1,y0+1);return (a*(1-ux)+b*ux)*(1-uy)+(c*(1-ux)+d*ux)*uy}
function r3dFbm(x,y){return r3dNoise(x,y)*.55+r3dNoise(x*2.1,y*2.1)*.28+r3dNoise(x*4.3,y*4.3)*.17}
function r3dTile(x,y){x=clamp(x|0,0,W-1);y=clamp(y|0,0,H-1);return y*W+x}
function r3dIsWater(i){return ter[i]===1||ter[i]===2}

function r3dMakeTex(src,repeat){if(!src||typeof THREE==='undefined')return null;const t=new THREE.Texture(src);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=r3dRen?Math.min(8,r3dRen.capabilities.getMaxAnisotropy()):4;t.colorSpace=THREE.SRGBColorSpace;t.needsUpdate=true;if(repeat)t.repeat.set(repeat,repeat);return t}
function r3dLoadGroundTex(){const names={grass:'t_grass',dirt:'t_dirt',sand:'t_sand',cliff:'t_cliff',snow:'t_snow',cobble:'t_cobble',field:'t_field0'};
 let wait=0;for(const k in names){if(r3dTex[k])continue;const im=typeof artImg==='function'?artImg(names[k]):null;if(im){r3dTex[k]=r3dMakeTex(im)}else wait=1}
 r3dTexWait=wait;if(r3dTerrMat)r3dBindTerrUniforms()}

function r3dInit(){if(R3D.ready)return R3D.ok;R3D.ready=1;
 if(typeof THREE==='undefined'){R3D.fail='Three.js missing';return 0}
 try{r3dCv=document.getElementById('game3d');if(!r3dCv){r3dCv=document.createElement('canvas');r3dCv.id='game3d';document.body.insertBefore(r3dCv,cv)}
  r3dRen=new THREE.WebGLRenderer({canvas:r3dCv,antialias:true,alpha:false,powerPreference:'high-performance'});
  if(!r3dRen.getContext())throw new Error('no webgl');
 }catch(e){R3D.fail=String(e&&e.message||e);R3D.ok=0;return 0}
 r3dRen.setPixelRatio(Math.min(2,window.devicePixelRatio||1));r3dRen.setSize(innerWidth,innerHeight,false);
 r3dRen.shadowMap.enabled=true;r3dRen.shadowMap.type=THREE.PCFShadowMap;r3dRen.outputColorSpace=THREE.SRGBColorSpace;
 r3dRen.toneMapping=THREE.ACESFilmicToneMapping;r3dRen.toneMappingExposure=1.12;
 r3dSc=new THREE.Scene();r3dSc.background=new THREE.Color('#87b7d8');r3dSc.fog=new THREE.FogExp2('#d7c49a',0.0075);
 r3dCam=new THREE.PerspectiveCamera(42,innerWidth/Math.max(1,innerHeight),.12,520);
 r3dHemi=new THREE.HemisphereLight('#ffe7c4','#5d6a3c',1.05);r3dSc.add(r3dHemi);
 r3dAmb=new THREE.AmbientLight('#ffd9a8',.28);r3dSc.add(r3dAmb);
 r3dSun=new THREE.DirectionalLight('#ffe0b0',3.15);r3dSun.castShadow=true;r3dSun.shadow.mapSize.set(2048,2048);
 r3dSun.shadow.camera.near=2;r3dSun.shadow.camera.far=160;r3dSun.shadow.bias=-0.00018;r3dSun.shadow.normalBias=.02;r3dSun.shadow.radius=1.1;
 r3dSc.fog=new THREE.FogExp2('#d8c49a',0.0062);
 r3dSc.add(r3dSun);r3dSc.add(r3dSun.target);
 r3dRay=new THREE.Raycaster();r3dPtr=new THREE.Vector2();r3dDummy=new THREE.Object3D();
 r3dReflCam=new THREE.PerspectiveCamera();r3dRefl=new THREE.WebGLRenderTarget(1024,1024,{samples:0});
 r3dSky=new THREE.Mesh(new THREE.SphereGeometry(380,24,16),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,
  uniforms:{uTop:{value:new THREE.Color('#6eadd4')},uHor:{value:new THREE.Color('#f0d7a4')},uBot:{value:new THREE.Color('#c9b48a')}},
  vertexShader:'varying vec3 vP;void main(){vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
  fragmentShader:'uniform vec3 uTop,uHor,uBot;varying vec3 vP;void main(){float h=normalize(vP).y;vec3 c=h>0.0?mix(uHor,uTop,pow(h,.65)):mix(uHor,uBot,pow(-h,.7));gl_FragColor=vec4(c,1.0);}'}));
 r3dSc.add(r3dSky);
 r3dRings=new THREE.Group();r3dHp=new THREE.Group();r3dProj=new THREE.Group();r3dRally=new THREE.Group();r3dPlace=new THREE.Group();
 r3dSc.add(r3dRings);r3dSc.add(r3dHp);r3dSc.add(r3dProj);r3dSc.add(r3dRally);r3dSc.add(r3dPlace);
 R3D.ok=1;r3dResize();return 1}

function r3dResize(){if(!R3D.ok)return;const dpr=Math.min(typeof SETS!=='undefined'?[1,1.5,2][SETS.gfx]:2,window.devicePixelRatio||1);
 r3dRen.setPixelRatio(dpr);r3dRen.setSize(innerWidth,innerHeight,false);r3dCam.aspect=innerWidth/Math.max(1,innerHeight);r3dCam.updateProjectionMatrix();
 const rw=Math.max(256,Math.min(1024,(innerWidth*dpr*.5)|0)),rh=Math.max(256,Math.min(1024,(innerHeight*dpr*.5)|0));if(r3dRefl)r3dRefl.setSize(rw,rh)}

function r3dSetOn(v){const want=!!v&&r3dWant()!==false;if(want&&!R3D.ok)r3dInit();
 const on=want&&R3D.ok;R3D.on=on?1:0;document.body.classList.toggle('r3d',!!on);
 if(r3dCv)r3dCv.style.display=on?'block':'none';
 if(on){r3dSyncFrom2D();r3dResize()}
 const btn=document.getElementById('view3dBtn');if(btn){btn.textContent=on?'3D':'2D';btn.classList.toggle('on',!!on);btn.title=on?'3D view: drag to pan, Q/E or middle-drag to rotate, wheel to zoom':'2D view'}
 return on}

function r3dSyncFrom2D(){if(!S)return;const cx=cam.x+VW/cam.z/2,cy=cam.y+VH/cam.z/2;const x=(cx/HW+cy/HH)/2,y=(cy/HH-cx/HW)/2;
 R3D.tx=clamp(x,1,W-2);R3D.tz=clamp(y,1,H-2);R3D.ty=r3dHeightAt(R3D.tx,R3D.tz);R3D.dist=clamp(26/Math.max(.45,cam.z),12,78)}
function r3dSyncTo2D(){const p=PJ(R3D.tx,R3D.tz,0);cam.z=clamp(26/R3D.dist,.4,3.2);cam.x=p[0]-VW/cam.z/2;cam.y=p[1]-VH/cam.z/2}

function r3dRawH(x,y){const i=r3dTile(x,y),t=ter[i],e=elevL?elevL[i]:0,n=r3dFbm(x*.17,y*.17),ridge=Math.abs(r3dFbm(x*.09+8,y*.09)-.5)*2;
 if(t===1){let d=0;for(let r=1;r<=9;r++){let land=0;for(let k=0;k<8;k++){const xx=x+DX[k]*r,yy=y+DY[k]*r;if(xx<0||yy<0||xx>=W||yy>=H)continue;if(!r3dIsWater(yy*W+xx)){land=1;break}}if(land){d=r;break}d=10}return R3D_SEA-.22-d*.16-(n-.5)*.05}
 if(t===2)return R3D_SEA-.08-(n-.5)*.03;
 if(t===3)return .05+e*.28+(n-.5)*.05;
 if(t===4)return .72+e*1.55+.38*n+.22*ridge+((cliffM&&cliffM[i])?.28:0);
 let h=.14+e*1.38+(n-.5)*.16+ridge*.22;if(S&&S.biome==='snow')h+=.06;if(S&&(S.biome==='moon'||S.biome==='mars'))h+=e*.28;return h}

function r3dBuildHeights(){r3dHW=W+1;r3dHH=H+1;r3dH=new Float32Array(r3dHW*r3dHH);
 for(let y=0;y<=H;y++)for(let x=0;x<=W;x++){let s=0,n=0;for(let oy=-1;oy<=0;oy++)for(let ox=-1;ox<=0;ox++){const xx=x+ox,yy=y+oy;if(xx<0||yy<0||xx>=W||yy>=H)continue;s+=r3dRawH(xx,yy);n++}r3dH[y*r3dHW+x]=n?s/n:0}
 const tmp=new Float32Array(r3dH);for(let pass=0;pass<2;pass++){for(let y=1;y<H;y++)for(let x=1;x<W;x++){const i=y*r3dHW+x;tmp[i]=(r3dH[i]*2+r3dH[i-1]+r3dH[i+1]+r3dH[i-r3dHW]+r3dH[i+r3dHW])/6}r3dH.set(tmp)}
 r3dPlaza=new Uint8Array(N);if(blds)for(const b of blds){if(!R3D_PLAZA[b.type]||b.built<1)continue;const cx=b.x+b.w/2,cy=b.y+b.h/2,R=b.type==='castle'?6.5:b.type==='tc'?5.8:4.4;
  const x0=Math.max(0,Math.floor(cx-R-1)),x1=Math.min(W-1,Math.ceil(cx+R+1)),y0=Math.max(0,Math.floor(cy-R-1)),y1=Math.min(H-1,Math.ceil(cy+R+1));
  for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const d=Math.hypot(x+.5-cx,y+.5-cy)+(r3dFbm(x*.4,y*.4)-.5)*1.3;if(d<R&&!r3dIsWater(y*W+x)&&ter[y*W+x]!==4)r3dPlaza[y*W+x]=1}}
 if(blds)for(const b of blds){if(b.dead||B[b.type].flat||B[b.type].road)continue;let s=0,n=0;for(let yy=b.y;yy<b.y+b.h;yy++)for(let xx=b.x;xx<b.x+b.w;xx++){if(xx<0||yy<0||xx>=W||yy>=H)continue;s+=r3dH[yy*r3dHW+xx];n++}const hv=n?s/n:.12;
  for(let yy=b.y;yy<=b.y+b.h;yy++)for(let xx=b.x;xx<=b.x+b.w;xx++){if(xx<0||yy<0||xx>W||yy>H)continue;r3dH[yy*r3dHW+xx]=hv}}}

function r3dHeightAt(x,y){if(!r3dH)return .1;x=clamp(x,0,W);y=clamp(y,0,H);const x0=Math.min(W-1,Math.floor(x)),y0=Math.min(H-1,Math.floor(y)),fx=x-x0,fy=y-y0;
 const i=y0*r3dHW+x0,a=r3dH[i],b=r3dH[i+1],c=r3dH[i+r3dHW],d=r3dH[i+r3dHW+1];return (a*(1-fx)+b*fx)*(1-fy)+(c*(1-fx)+d*fx)*fy}

function r3dTerrShader(){return {uniforms:{tGrass:{value:r3dTex.grass||null},tDirt:{value:r3dTex.dirt||null},tSand:{value:r3dTex.sand||null},tCliff:{value:r3dTex.cliff||null},tSnow:{value:r3dTex.snow||null},tCobble:{value:r3dTex.cobble||null},tField:{value:r3dTex.field||null},tSplat:{value:null},tFog:{value:null},uMap:{value:new THREE.Vector2(W,H)},uSun:{value:new THREE.Vector3(.55,.78,.28).normalize()},uTime:{value:0},uHasTex:{value:0}},
  vertexShader:`varying vec2 vUv;varying vec3 vW;varying vec3 vN;
   void main(){vUv=uv;vec4 wp=modelMatrix*vec4(position,1.0);vW=wp.xyz;vN=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*wp;}`,
  fragmentShader:`precision highp float;varying vec2 vUv;varying vec3 vW;varying vec3 vN;
   uniform sampler2D tGrass,tDirt,tSand,tCliff,tSnow,tCobble,tField,tSplat,tFog;uniform vec2 uMap;uniform vec3 uSun;uniform float uTime,uHasTex;
   float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
   float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);float a=hash(i),b=hash(i+vec2(1,0)),c=hash(i+vec2(0,1)),d=hash(i+vec2(1,1));return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);}
   vec3 samp(sampler2D t,vec2 uv){vec3 a=texture2D(t,uv).rgb;vec3 b=texture2D(t,uv*2.37+vec2(.17,.41)).rgb;return mix(a,b,.38);}
   void main(){
    vec2 tile=vUv*uMap;vec2 warp=vec2(noise(tile*.21),noise(tile*.21+19.7))-.5;vec2 tw=tile+warp*1.55;
    vec4 sp=texture2D(tSplat, (tw+.5)/uMap);
    float grass=sp.r,dirt=sp.g,sand=sp.b,rock=sp.a;
    vec4 sp2=texture2D(tSplat, (tw+.5)/uMap); float snow=0.0;
    vec3 gC=uHasTex>.5?samp(tGrass,vW.xz*.085):vec3(.38,.52,.22);
    vec3 dC=uHasTex>.5?samp(tDirt,vW.xz*.09):vec3(.45,.34,.20);
    vec3 sC=uHasTex>.5?samp(tSand,vW.xz*.08):vec3(.76,.68,.46);
    vec3 rC=uHasTex>.5?samp(tCliff,vW.xz*.07):vec3(.48,.46,.42);
    vec3 nC=uHasTex>.5?samp(tSnow,vW.xz*.08):vec3(.86,.88,.90);
    vec3 cC=uHasTex>.5?samp(tCobble,vW.xz*.11):vec3(.55,.52,.48);
    vec3 fC=uHasTex>.5?samp(tField,vW.xz*.1):vec3(.42,.38,.18);
    float plaza=texture2D(tFog, (tile+.5)/uMap).g;
    float field=texture2D(tFog, (tile+.5)/uMap).b;
    float biomeSnow=texture2D(tFog, (tile+.5)/uMap).a;
    vec3 col=gC*grass+dC*dirt+sC*sand+rC*rock;
    float sum=max(.001,grass+dirt+sand+rock);col/=sum;
    col=mix(col,nC,biomeSnow*grass);
    col=mix(col,fC,field);
    col=mix(col,cC,plaza);
    float nd=max(.18,dot(normalize(vN),normalize(uSun)));
    col*=.42+nd*.78;
    float fog=texture2D(tFog,(tile+.5)/uMap).r;
    col*=mix(.18,1.0,fog);
    float dist=length(vW.xz-cameraPosition.xz);col=mix(col,vec3(.78,.70,.52),smoothstep(70.0,160.0,dist)*.28);
    gl_FragColor=vec4(col,1.0);
   }`}}

function r3dWaterShader(){return {uniforms:{tRefl:{value:null},tFog:{value:null},uMap:{value:new THREE.Vector2(W,H)},uTime:{value:0},uSun:{value:new THREE.Vector3(.55,.78,.28).normalize()},uCam:{value:new THREE.Vector3()}},
  transparent:true,depthWrite:false,
  vertexShader:`varying vec2 vUv;varying vec3 vW;varying vec4 vClip;uniform float uTime;
   void main(){vUv=uv;vec3 p=position;p.y+=sin(p.x*1.7+uTime*1.3)*.035+sin(p.z*2.1-uTime*1.1)*.028;vec4 wp=modelMatrix*vec4(p,1.0);vW=wp.xyz;vClip=projectionMatrix*viewMatrix*wp;gl_Position=vClip;}`,
  fragmentShader:`precision highp float;varying vec2 vUv;varying vec3 vW;varying vec4 vClip;
   uniform sampler2D tRefl,tFog;uniform vec2 uMap;uniform float uTime;uniform vec3 uSun,uCam;
   float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
   float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
   void main(){
    vec2 tile=vW.xz;float depth=texture2D(tFog,tile/uMap).g;
    float n1=noise(vW.xz*1.9+vec2(uTime*.22,uTime*.13));
    float n2=noise(vW.xz*3.8-vec2(uTime*.27,uTime*.09));
    float n3=noise(vW.xz*8.2+vec2(uTime*.36,-uTime*.21));
    vec3 N=normalize(vec3((n1-.5)*.7+(n3-.5)*.28,1.0,(n2-.5)*.7+(n3-.5)*.22));
    vec3 V=normalize(uCam-vW);vec3 L=normalize(uSun);vec3 H=normalize(L+V);
    float spec=pow(max(0.0,dot(N,H)),128.0)*1.8+pow(max(0.0,dot(N,H)),22.0)*.22;
    float fres=pow(1.0-max(0.0,dot(N,V)),2.8);
    vec3 shallow=vec3(.12,.55,.52);vec3 mid=vec3(.04,.34,.46);vec3 deep=vec3(.01,.05,.18);
    float d=clamp(depth,0.0,1.0);vec3 water=mix(shallow,mid,smoothstep(0.0,.14,d));water=mix(water,deep,smoothstep(.12,.62,d));
    vec2 suv=vClip.xy/vClip.w*.5+.5;suv+=N.xz*.022;vec3 refl=texture2D(tRefl,suv).rgb;
    vec3 col=mix(water,refl,.34+fres*.38);col+=vec3(1.0,.86,.52)*spec;
    float shore=smoothstep(.32,.02,d);float foam=shore*(.42+.58*noise(vW.xz*11.0+uTime*.55));
    col=mix(col,vec3(.90,.94,.90),foam*.82);
    float fog=texture2D(tFog,tile/uMap).r;col*=mix(.22,1.0,fog);
    float alpha=mix(.42,.94,smoothstep(0.0,.35,d))+fres*.08;
    gl_FragColor=vec4(col,clamp(alpha,.38,.96));
   }`}}

function r3dDataTex(data,w,h,old){if(old&&old.image&&old.image.width===w&&old.image.height===h){old.image.data.set(data);old.needsUpdate=true;return old}
 const t=new THREE.DataTexture(data,w,h,THREE.RGBAFormat);t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearFilter;t.wrapS=t.wrapT=THREE.ClampToEdgeWrapping;t.flipY=false;t.colorSpace=THREE.NoColorSpace;t.needsUpdate=true;t.generateMipmaps=false;return t}
function r3dVisF(i){if(!running||!explored)return 1;if(S&&S.opts&&(S.opts.nofog||S.opts.reveal))return 1;return explored[i]?(vis[i]?1:.48):.08}

function r3dMakeSplat(){const data=new Uint8Array(N*4);
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x,o=i*4,t=ter[i],n=r3dFbm(x*.33,y*.33);
  let grass=0,dirt=0,sand=0,rock=0;
  if(t===1||t===2){sand=.55;dirt=.15;grass=.05}
  else if(t===3){sand=.82+n*.1;dirt=.12;grass=.06}
  else if(t===4){rock=.78;dirt=.18;grass=.04}
  else{grass=.72+n*.2;dirt=.18*(1-n);sand=.04;if(elevL&&elevL[i]>=2){rock=.35;grass=.5}}
  if(r3dPlaza&&r3dPlaza[i]){dirt=.22;grass=.08;sand=.04;rock=.02}
  data[o]=grass*255;data[o+1]=dirt*255;data[o+2]=sand*255;data[o+3]=rock*255}
 return r3dDataTex(data,W,H,null)}

function r3dUpdateFogTex(){const snow=S&&(S.biome==='snow'||S.biome==='ice')?255:0;
 const fog=new Uint8Array(N*4),dep=new Uint8Array(N*4);
 for(let i=0;i<N;i++){const o=i*4;const visF=r3dVisF(i);
  fog[o]=visF*255;fog[o+1]=(r3dPlaza&&r3dPlaza[i])?255:0;
  let field=0;if(occ&&occ[i]){const e=ents.get(occ[i]);if(e&&e.k==='b'&&e.type==='field')field=1}
  fog[o+2]=field*255;fog[o+3]=snow;
  dep[o]=visF*255;let d=0;
  if(ter[i]===1||ter[i]===2){d=ter[i]===2?.12:1;for(let r=1;r<=8;r++){let land=0;const x=i%W,y=(i/W)|0;for(let k=0;k<8;k++){const xx=x+DX[k]*r,yy=y+DY[k]*r;if(xx<0||yy<0||xx>=W||yy>=H)continue;if(ter[yy*W+xx]!==1&&ter[yy*W+xx]!==2){land=1;break}}if(land){d=Math.min(d,r/8);break}}}
  dep[o+1]=d*255;dep[o+2]=0;dep[o+3]=255}
 r3dFogTex=r3dDataTex(fog,W,H,r3dFogTex);r3dDepTex=r3dDataTex(dep,W,H,r3dDepTex)}

function r3dMakeTerrMat(){const m=new THREE.MeshLambertMaterial({color:0xffffff});
 m.userData.su={tGrass:{value:r3dTex.grass||null},tDirt:{value:r3dTex.dirt||null},tSand:{value:r3dTex.sand||null},tCliff:{value:r3dTex.cliff||null},tSnow:{value:r3dTex.snow||null},tCobble:{value:r3dTex.cobble||null},tField:{value:r3dTex.field||null},tSplat:{value:null},tFog:{value:null},uMap:{value:new THREE.Vector2(W,H)},uHasTex:{value:0}};
 m.onBeforeCompile=sh=>{Object.assign(sh.uniforms,m.userData.su);
  sh.vertexShader='varying vec2 vTile;\n'+sh.vertexShader.replace('#include <common>','#include <common>\nuniform vec2 uMap;');
  sh.vertexShader='varying vec3 vRN;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvTile=vec2(position.x,position.z);\nvRN=normalize(normal);');
  sh.fragmentShader=`uniform sampler2D tGrass,tDirt,tSand,tCliff,tSnow,tCobble,tField,tSplat,tFog;uniform vec2 uMap;uniform float uHasTex;varying vec2 vTile;varying vec3 vRN;
   float r3dHash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
   float r3dNoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(r3dHash(i),r3dHash(i+vec2(1,0)),f.x),mix(r3dHash(i+vec2(0,1)),r3dHash(i+vec2(1,1)),f.x),f.y);}
   vec3 r3dSamp(sampler2D t,vec2 uv){return mix(texture2D(t,uv).rgb,texture2D(t,uv*2.37+vec2(.17,.41)).rgb,.38);}
   vec3 r3dSplat(vec2 tile){vec2 warp=vec2(r3dNoise(tile*.21),r3dNoise(tile*.21+19.7))-.5;vec2 tw=tile+warp*1.55;vec4 sp=texture2D(tSplat,(tw+.5)/uMap);
    vec3 gC=uHasTex>.5?r3dSamp(tGrass,tile*.085):vec3(.38,.52,.22);vec3 dC=uHasTex>.5?r3dSamp(tDirt,tile*.09):vec3(.45,.34,.20);
    vec3 sC=uHasTex>.5?r3dSamp(tSand,tile*.08):vec3(.76,.68,.46);vec3 rC=uHasTex>.5?r3dSamp(tCliff,tile*.07):vec3(.48,.46,.42);
    vec3 nC=uHasTex>.5?r3dSamp(tSnow,tile*.08):vec3(.86,.88,.90);vec3 cC=uHasTex>.5?r3dSamp(tCobble,tile*.11):vec3(.55,.52,.48);vec3 fC=uHasTex>.5?r3dSamp(tField,tile*.1):vec3(.42,.38,.18);
    float wt=sp.r+sp.g+sp.b+sp.a;vec3 col=wt>.04?(gC*sp.r+dC*sp.g+sC*sp.b+rC*sp.a)/wt:gC;
    float slope=1.0-clamp(vRN.y,0.0,1.0);col=mix(col,rC,smoothstep(.16,.52,slope));
    vec4 fg=texture2D(tFog,(tile+.5)/uMap);col=mix(col,nC,fg.a*sp.r);col=mix(col,fC,fg.b);col=mix(col,cC,fg.g);
    float wet=texture2D(tSplat,(tile+.5)/uMap).b; if(sp.b>.35&&slope<.2) col*=.62;
    col*=mix(.22,1.0,fg.r);return col;}
  `+sh.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\ndiffuseColor.rgb=r3dSplat(vTile);')};
 m.customProgramCacheKey=()=>'r3dTerr'+W+'x'+H;return m}
function r3dBindTerrUniforms(){if(!r3dTerrMat||!r3dTerrMat.userData.su)return;const u=r3dTerrMat.userData.su;u.tGrass.value=r3dTex.grass;u.tDirt.value=r3dTex.dirt;u.tSand.value=r3dTex.sand;u.tCliff.value=r3dTex.cliff;u.tSnow.value=r3dTex.snow;u.tCobble.value=r3dTex.cobble;u.tField.value=r3dTex.field;u.uHasTex.value=(r3dTex.grass&&r3dTex.dirt&&r3dTex.sand)?1:0;u.uMap.value.set(W,H);r3dTerrMat.needsUpdate=true}

function r3dBuildWorld(){if(!R3D.ok||!S||!ter)return;r3dLoadGroundTex();r3dBuildHeights();r3dUpdateFogTex();
 if(r3dTerr){r3dSc.remove(r3dTerr);r3dTerr.geometry.dispose()}
 const geo=new THREE.PlaneGeometry(W,H,W,H);geo.rotateX(-Math.PI/2);geo.translate(W/2,0,H/2);
 const pos=geo.attributes.position;for(let i=0;i<pos.count;i++){const x=pos.getX(i),z=pos.getZ(i);pos.setY(i,r3dH[Math.round(z)*r3dHW+Math.round(x)])}
 pos.needsUpdate=true;geo.computeVertexNormals();
 r3dTerrMat=r3dMakeTerrMat();r3dTerrMat.userData.su.tSplat.value=r3dMakeSplat();r3dTerrMat.userData.su.tFog.value=r3dFogTex;r3dBindTerrUniforms();
 r3dTerr=new THREE.Mesh(geo,r3dTerrMat);r3dTerr.receiveShadow=true;r3dTerr.castShadow=false;r3dSc.add(r3dTerr);
 if(r3dWater){r3dSc.remove(r3dWater);r3dWater.geometry.dispose()}
 const wg=new THREE.PlaneGeometry(W+8,H+8,Math.min(96,W),Math.min(96,H));wg.rotateX(-Math.PI/2);wg.translate(W/2,R3D_SEA,H/2);
 const ws=r3dWaterShader();r3dWaterMat=new THREE.ShaderMaterial({uniforms:ws.uniforms,vertexShader:ws.vertexShader,fragmentShader:ws.fragmentShader,transparent:true,depthWrite:false});
 r3dWaterMat.uniforms.tFog.value=r3dDepTex;r3dWaterMat.uniforms.tRefl.value=r3dRefl.texture;r3dWaterMat.uniforms.uMap.value.set(W,H);
 r3dWater=new THREE.Mesh(wg,r3dWaterMat);r3dWater.renderOrder=2;r3dSc.add(r3dWater);
 if(typeof r3dPreloadGlb==='function')r3dPreloadGlb();
 r3dBuildTrees();r3dBuildProps();r3dBuildWalls();r3dKey=W+'x'+H+'|'+S.seed+'|'+(S.space?1:0)}

function r3dSpriteMat(map,alpha){const cut=alpha==null?.38:alpha;const m=new THREE.MeshLambertMaterial({map,transparent:true,alphaTest:cut,side:THREE.DoubleSide,depthWrite:true});
 m.customDepthMaterial=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map,alphaTest:cut,side:THREE.DoubleSide});
 m.customDistanceMaterial=new THREE.MeshDistanceMaterial({map,alphaTest:cut,side:THREE.DoubleSide});return m}
function r3dTexFrom(src){if(!src)return null;if(src._r3dTex){src._r3dTex.needsUpdate=true;return src._r3dTex}const t=src instanceof HTMLCanvasElement||src instanceof HTMLImageElement||src instanceof ImageBitmap?new THREE.Texture(src):null;if(!t)return null;t.colorSpace=THREE.SRGBColorSpace;t.generateMipmaps=false;t.minFilter=THREE.LinearFilter;t.magFilter=THREE.LinearFilter;t.needsUpdate=true;t.premultiplyAlpha=false;src._r3dTex=t;return t}
function r3dBillboard(src,worldH){const tex=r3dTexFrom(src);if(!tex)return null;const aspect=(src.width||1)/Math.max(1,src.height||1);const h=worldH,w=h*aspect;const geo=new THREE.PlaneGeometry(w,h);geo.translate(0,h/2,0);const mesh=new THREE.Mesh(geo,r3dSpriteMat(tex,.32));mesh.castShadow=true;mesh.receiveShadow=true;const g=new THREE.Group();g.add(mesh);g.userData.billboard=1;return g}
function r3dBldHeight(b){const d=B[b.type]||{w:2,h:2};const span=Math.max(d.w||2,d.h||2);if(b.type==='castle'||b.type==='wonder')return 3.5;if(b.type==='tc')return 3.1;if(b.type==='tower'||b.type==='sentry'||b.type==='btower')return 2.6;if(b.type==='dock')return 1.7;return 1.35+span*.42}
function r3dUnitHeight(u){const tag=U[u.type]&&U[u.type].tag;if(u.nav||tag==='shp')return u.type==='fishboat'?1.15:1.7;if(tag==='cav')return 1.55;if(tag==='sie')return 1.45;return 1.25}
function r3dAnimHeight(a){return a.type==='deer'||a.type==='bear'?1.05:a.type==='chicken'?.42:a.type==='sheep'?.62:.72}
function r3dFaceSprite(mesh){mesh.rotation.order='YXZ';mesh.rotation.set(-R3D.pitch,R3D.yaw,0)}

function r3dTreeImage(k){const n=k<=5?'e_tree_'+k:k<=8?'e_palm_'+(k===7?1:0):k<=11?'e_snowtree_'+(k===10?1:0):'e_jungle_'+((k-12)%3);const im=typeof artImg==='function'?artImg(n):null;if(im)return im;if(typeof treeV!=='undefined'&&treeV[k])return treeV[k];return typeof treeV!=='undefined'?treeV[0]:null}

function r3dBuildTrees(){if(r3dTrees){r3dSc.remove(r3dTrees);r3dTrees=null}
 r3dTrees=new THREE.Group();
 const oaks=[],pines=[];for(let i=0;i<N;i++){if(resT[i]!==1)continue;const k=treeK[i]||0;((k===2||k===4||k>=9)?pines:oaks).push(i)}
 const plant=(list,name)=>{if(!list.length||typeof r3dGlbClone!=='function')return;const src=r3dGlbClone(name);if(!src)return;
  src.updateMatrixWorld(true);
  src.traverse(mesh=>{if(!mesh.isMesh)return;const inst=new THREE.InstancedMesh(mesh.geometry,mesh.material,list.length);inst.castShadow=true;inst.receiveShadow=true;inst.frustumCulled=false;if(mesh.customDepthMaterial)inst.customDepthMaterial=mesh.customDepthMaterial;inst.userData={kind:name,list,local:mesh.matrixWorld.clone()};r3dTrees.add(inst)})};
 plant(oaks,'oak');plant(pines,'pine');
 r3dSc.add(r3dTrees);r3dPoseTrees()}

function r3dPoseTrees(){if(!r3dTrees)return;const t=r3dClock||0;for(const mesh of r3dTrees.children){const list=mesh.userData.list;if(!list)continue;let n=0;
  for(let j=0;j<list.length;j++){const i=list[j],x=i%W,y=(i/W)|0;if(running&&explored&&!explored[i])continue;const hsh=(x*73856093^y*19349663)>>>0;const s=.95+((hsh>>4)%5)*.06;
   const sway=Math.sin(t*1.25+x*.35+y*.28)*.04;r3dDummy.position.set(x+.5,r3dHeightAt(x+.5,y+.5),y+.5);r3dDummy.rotation.set(sway,((hsh>>8)%20)/20*6.28,sway*.5);r3dDummy.scale.setScalar(s);r3dDummy.updateMatrix();
   r3dDummy.matrix.multiply(mesh.userData.local);mesh.setMatrixAt(n++,r3dDummy.matrix)}
  mesh.count=n;mesh.instanceMatrix.needsUpdate=true}}

function r3dResImage(t){const names={2:'e_gold',3:'e_stone',4:'e_berry',5:null,6:'e_iron',8:'e_he3',9:'e_ice'};const n=names[t];if(n&&typeof artImg==='function'){const im=artImg(n);if(im)return im}if(typeof resV!=='undefined'&&resV[t]&&resV[t][0])return resV[t][0];return null}

function r3dBuildProps(){if(r3dProps){r3dSc.remove(r3dProps);r3dProps=null}
 r3dProps=new THREE.Group();
 const buckets=new Map();for(let i=0;i<N;i++){const t=resT[i];if(!t||t===1)continue;if(!buckets.has(t))buckets.set(t,[]);buckets.get(t).push(i)}
 for(const [t,list] of buckets){const name=typeof r3dResModel==='function'?r3dResModel(t):null;const src=name&&r3dGlbClone?r3dGlbClone(name):null;if(!src)continue;src.updateMatrixWorld(true);
  src.traverse(mesh=>{if(!mesh.isMesh)return;let mat=mesh.material;if(t===5)mat=new THREE.MeshLambertMaterial({color:'#8fd4cf',transparent:true,opacity:.34,depthWrite:false,side:THREE.DoubleSide});const inst=new THREE.InstancedMesh(mesh.geometry,mat,list.length);inst.castShadow=t!==5;inst.receiveShadow=t!==5;inst.frustumCulled=false;inst.renderOrder=t===5?1:0;if(t!==5&&mesh.customDepthMaterial)inst.customDepthMaterial=mesh.customDepthMaterial;inst.userData={list,t,local:mesh.matrixWorld.clone()};r3dProps.add(inst)})}
 r3dSc.add(r3dProps);r3dPoseProps()}

function r3dPoseProps(){if(!r3dProps)return;const tnow=r3dClock||0;for(const mesh of r3dProps.children){const list=mesh.userData.list,t=mesh.userData.t;if(!list)continue;let n=0;
  for(let j=0;j<list.length;j++){const i=list[j],x=i%W,y=(i/W)|0;if(running&&explored&&!explored[i])continue;const left=typeof RAMT!=='undefined'?Math.max(.55,Math.min(1,(resA[i]||1)/(RAMT[t]||1))):1;
   if(t===5){const swim=Math.sin(tnow*1.6+i)*.28;r3dDummy.position.set(x+.5+swim,R3D_SEA-.48,y+.5+Math.cos(tnow*1.2+i)*.22);r3dDummy.rotation.set(0,tnow*.4+i,Math.sin(tnow*3+i)*.15);r3dDummy.scale.setScalar(.62)}
   else{r3dDummy.position.set(x+.5,r3dHeightAt(x+.5,y+.5),y+.5);r3dDummy.rotation.set(0,((i*17)%20)/20*6.28,0);r3dDummy.scale.setScalar((t===4?1.05:1.2)*left)}
   r3dDummy.updateMatrix();r3dDummy.matrix.multiply(mesh.userData.local);mesh.setMatrixAt(n++,r3dDummy.matrix)}
  mesh.count=n;mesh.instanceMatrix.needsUpdate=true}}

function r3dFootY(b){let m=1e9;for(let yy=b.y;yy<b.y+(b.h||1);yy++)for(let xx=b.x;xx<b.x+(b.w||1);xx++){if(xx<0||yy<0||xx>=W||yy>=H)continue;m=Math.min(m,r3dHeightAt(xx+.5,yy+.5))}return m<1e8?m:r3dHeightAt(b.x+(b.w||1)/2,b.y+(b.h||1)/2)}
function r3dContact(w,d){const m=new THREE.Mesh(new THREE.CircleGeometry(Math.max(w,d)*.42,16),new THREE.MeshBasicMaterial({color:'#1a140e',transparent:true,opacity:.28,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.y=.02;m.renderOrder=1;return m}
function r3dPlinth(b){if(typeof r3dEnsureMats==='function')r3dEnsureMats();const late=typeof r3dLateAge==='function'&&r3dLateAge(b.o);
 if(late&&typeof r3dEnsureLate==='function')r3dEnsureLate();
 const mat=late&&typeof r3dLate!=='undefined'&&r3dLate.mat.conc?(r3dPhaseOf(b.o)>=10?r3dLate.mat.plate:r3dLate.mat.conc):new THREE.MeshLambertMaterial({color:late?'#8a8680':'#7d7468'});
 const mesh=new THREE.Mesh(new THREE.BoxGeometry(Math.max(.7,(b.w||1)*.98),.28,Math.max(.7,(b.h||1)*.98)),mat);mesh.position.y=-.1;mesh.castShadow=true;mesh.receiveShadow=true;return mesh}
function r3dBuildWalls(){if(r3dWalls){r3dSc.remove(r3dWalls);r3dWalls.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material)o.material.dispose()})}
 if(r3dFound){r3dSc.remove(r3dFound);r3dFound.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material)o.material.dispose()})}
 r3dWalls=new THREE.Group();r3dFound=new THREE.Group();
 const stone=new THREE.MeshLambertMaterial({color:'#8d8170'});
 const wood=new THREE.MeshLambertMaterial({color:'#8a6238'});
 for(const b of blds){if(b.dead)continue;if(B[b.type].wall||B[b.type].gate){
   const y=r3dFootY(b);const g=new THREE.Group();
   const model=typeof r3dBldModelFor==='function'?r3dGlbClone(r3dBldModelFor(b),b.o):null;
   if(model){if(b.w>b.h)model.rotation.y=Math.PI/2;g.add(model)}
   else{const h=B[b.type].gate?1.35:B[b.type].palisade||b.type==='palisade'?.95:1.15;const mat=b.type==='palisade'||b.type==='pgate'?wood:stone;const mesh=new THREE.Mesh(new THREE.BoxGeometry(b.w*.92,h,b.h*.92),mat);mesh.position.y=h/2;mesh.castShadow=true;mesh.receiveShadow=true;g.add(mesh);
    if(!B[b.type].palisade&&b.type!=='palisade'){for(let i=0;i<3;i++){const merlon=new THREE.Mesh(new THREE.BoxGeometry(.16,.18,.16),stone);merlon.position.set((i-1)*b.w*.28,h+.08,0);merlon.castShadow=true;g.add(merlon)}}}
   g.add(r3dPlinth(b));g.add(r3dContact(b.w||1,b.h||1));
   g.position.set(b.x+b.w/2,y,b.y+b.h/2);r3dWalls.add(g);}
  }
 r3dSc.add(r3dWalls);r3dSc.add(r3dFound)}

function r3dBldImage(b){const d=B[b.type];if(d.wall||d.flat||d.road)return null;
 if(typeof artBld==='function'){const a=artBld(b.type,P[b.o]?P[b.o].style:'west',b.o,P[b.o]?P[b.o].civ:'',typeof eraOf==='function'?eraOf(b.o):'');if(a&&a!=='wait')return a}
 if(typeof bSprite==='function')return bSprite(b.type,P[b.o]?P[b.o].style:'west',b.o,typeof bTier==='function'?bTier(b.o):2);return null}
function r3dUnitImage(u){if(typeof artSprite==='function'){const c=artSprite(typeof unitArtName==='function'?unitArtName(u):['u_'+u.type],u.o);if(c)return c}
 if(typeof unitSprite==='function')return unitSprite(u,u.mv?'walk':'idle');return null}
function r3dAnimImage(a){if(typeof artSprite==='function'){const c=artSprite(['a_'+a.type+(a.carc?'_carc':'')],-1);if(c)return c}if(typeof animalSprite==='function')return animalSprite(a);return null}

function r3dEnsureEnt(id,kind,maker){let e=r3dEnt.get(id);if(e&&e.kind===kind)return e;if(e){r3dSc.remove(e.mesh)}
 const mesh=maker();mesh.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});r3dSc.add(mesh);e={mesh,kind};r3dEnt.set(id,e);return e}
function r3dFaceYaw(obj,fallback){if(obj._r3x!=null){const dx=obj.x-obj._r3x,dy=obj.y-obj._r3y;if(dx*dx+dy*dy>1e-6)obj._r3yaw=Math.atan2(dx,dy)}obj._r3x=obj.x;obj._r3y=obj.y;return obj._r3yaw!=null?obj._r3yaw:(fallback||0)}

function r3dSyncEnts(){const live=new Set();const showAll=!running;const t=r3dClock||0;
 if(typeof r3dEnsureMats==='function')r3dEnsureMats();
 for(const b of blds){if(b.dead||B[b.type].flat||B[b.type].wall||B[b.type].gate||B[b.type].road)continue;
  if(!showAll&&b.o!==0&&explored&&!explored[(b.y+(b.h>>1))*W+b.x+(b.w>>1)])continue;
  const late=typeof r3dLateAge==='function'&&r3dLateAge(b.o);const model=!late&&typeof r3dBldModelFor==='function'?r3dBldModelFor(b):null;
  if(!late&&model&&typeof r3dGlb!=='undefined'&&r3dGlb.ready<2&&!r3dGlb.cache.has(model))continue;
  live.add(b.id);const e=r3dEnsureEnt(b.id,'b3'+b.type+b.o+(late?'L':'')+(model||''),()=>{const g=new THREE.Group();const body=(!late&&model&&r3dGlbClone(model,b.o))||r3dMakeBuilding(b);g.add(body);g.add(r3dPlinth(b));g.add(r3dContact(b.w,b.h));if(b.o>=0&&typeof r3dTeamRing==='function')g.add(r3dTeamRing(b.o,Math.max(b.w,b.h)*.52));return g});
  const x=b.x+b.w/2,z=b.y+b.h/2,y=r3dFootY(b);const sc=b.built<1?.45+.55*b.built:1;
  e.mesh.position.set(x,y,z);e.mesh.rotation.set(0,0,0);e.mesh.scale.set(sc,sc,sc);e.mesh.visible=true}
 for(const u of units){if(u.gar||u.dead)continue;if(!showAll&&u.o!==0&&vis&&!vis[(u.y|0)*W+(u.x|0)])continue;if(typeof camoOn==='function'&&camoOn(u)&&isEnemy(0,u.o)&&!(S&&S.spectate))continue;
  const modern=typeof r3dModernUnit==='function'&&r3dModernUnit(u);const model=!modern&&typeof r3dUnitModel==='function'?r3dUnitModel(u):null;
  if(!modern&&model&&typeof r3dGlb!=='undefined'&&r3dGlb.ready<2&&!r3dGlb.cache.has(model))continue;
  live.add(u.id);const e=r3dEnsureEnt(u.id,'u3'+u.type+u.o+(modern?'M':'')+(model||''),()=>{const g=new THREE.Group();const imported=!modern&&model&&r3dGlbClone(model,u.o);const body=imported||r3dMakeUnit(u);if(imported){const bs=typeof r3dBodyScale==='function'?r3dBodyScale('u',u):1;body.scale.setScalar(bs)}g.add(body);if(!(u.nav||U[u.type].tag==='shp')){g.add(r3dContact(.42,.42));if(u.o>=0&&typeof r3dTeamRing==='function')g.add(r3dTeamRing(u.o,.28))}return g});
  const water=u.nav||U[u.type].tag==='shp';const bob=water?(Math.sin(t*2.2+u.id)*.045):(u.mv?Math.sin(t*10+u.id)*.03:0);
  const y=(water?R3D_SEA+.02:r3dHeightAt(u.x,u.y))+(u.air||U[u.type].air?(u.alt==null?3.2:2.2+u.alt*2):0)+bob;
  e.mesh.position.set(u.x,y,u.y);e.mesh.rotation.set(0,r3dFaceYaw(u,u.face<0?Math.PI:0),0);e.mesh.visible=true}
 for(const a of animals){if(a.dead)continue;if(!showAll&&vis&&!vis[(a.y|0)*W+(a.x|0)]&&!(a.carc&&explored&&explored[(a.y|0)*W+(a.x|0)]))continue;
  const model=typeof r3dAnimModel==='function'?r3dAnimModel(a):null;
  if(model&&typeof r3dGlb!=='undefined'&&r3dGlb.ready<2&&!r3dGlb.cache.has(model))continue;
  live.add(a.id);const e=r3dEnsureEnt(a.id,'a3'+a.type+(model||''),()=>{const g=new THREE.Group();const body=(model&&r3dGlbClone(model))||r3dMakeAnimal(a);const bs=typeof r3dBodyScale==='function'?r3dBodyScale('a',a):1;body.scale.setScalar(bs);g.add(body);g.add(r3dContact(.36,.36));return g});
  e.mesh.position.set(a.x,r3dHeightAt(a.x,a.y),a.y);e.mesh.rotation.set(a.carc?Math.PI/2:0,r3dFaceYaw(a,0),0);e.mesh.visible=true}
 for(const [id,e] of r3dEnt){if(!live.has(id)){r3dSc.remove(e.mesh);r3dEnt.delete(id)}}}

function r3dClearGroup(g){if(!g)return;while(g.children.length){const o=g.children.pop();if(o.geometry)o.geometry.dispose();if(o.material){if(o.material.map&&o.material.map.dispose&&o.userData.ownMap)o.material.map.dispose();o.material.dispose()}}}

function r3dSyncOverlay(){r3dClearGroup(r3dRings);r3dClearGroup(r3dHp);r3dClearGroup(r3dProj);r3dClearGroup(r3dRally);r3dClearGroup(r3dPlace);
 const ringMat=c=>new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:.9,side:THREE.DoubleSide,depthWrite:false});
 for(const id of sel){const e=ents.get(id);if(!e)continue;const mine=e.o===0;const col=mine?'#f4f0d8':'#ff7a6a';
  if(e.k==='u'){if(e.gar)continue;const r=Math.max(.42,(e.r||.3)*1.45);const mesh=new THREE.Mesh(new THREE.RingGeometry(r*.78,r,24),ringMat(col));mesh.rotation.x=-Math.PI/2;mesh.position.set(e.x,r3dHeightAt(e.x,e.y)+.05,e.y);r3dRings.add(mesh)}
  else{const mesh=new THREE.Mesh(new THREE.RingGeometry(Math.max(e.w,e.h)*.55,Math.max(e.w,e.h)*.68,28),ringMat(col));mesh.rotation.x=-Math.PI/2;mesh.position.set(e.x+e.w/2,r3dHeightAt(e.x+e.w/2,e.y+e.h/2)+.06,e.y+e.h/2);r3dRings.add(mesh)}
  r3dAddHp(e)}
 for(const u of units)if(!u.gar&&u.hp<uMaxHp(u)&&S.t-(u.dmgT||-9)<4&&(u.o===0||(vis&&vis[(u.y|0)*W+(u.x|0)])))r3dAddHp(u);
 for(const b of blds)if(b.built>=1&&b.hp<bMaxHp(b)&&S.t-(b.dmgT||-9)<5&&(b.o===0||(vis&&vis[b.y*W+b.x])))r3dAddHp(b);
 for(const pr of projs){const f=Math.min(1,pr.t/pr.dur);const x=pr.x0+(pr.tx-pr.x0)*f,z=pr.y0+(pr.ty-pr.y0)*f;const arc=pr.kind==='rock'?2.4:pr.kind==='shot'?.2:.7;const y=r3dHeightAt(x,z)+.55+Math.sin(f*Math.PI)*arc;
  const m=new THREE.Mesh(new THREE.SphereGeometry(pr.kind==='rock'?.12:.06,6,6),new THREE.MeshBasicMaterial({color:pr.kind==='shot'?'#ffe7a0':'#3a332c'}));m.position.set(x,y,z);r3dProj.add(m)}
 const sb=sel.length===1&&ents.get(sel[0]);if(sb&&sb.k==='b'&&sb.o===0&&sb.rally){const pts=[new THREE.Vector3(sb.x+sb.w/2,r3dHeightAt(sb.x+sb.w/2,sb.y+sb.h/2)+.2,sb.y+sb.h/2),new THREE.Vector3(sb.rally.x,r3dHeightAt(sb.rally.x,sb.rally.y)+.2,sb.rally.y)];
  const g=new THREE.BufferGeometry().setFromPoints(pts);r3dRally.add(new THREE.Line(g,new THREE.LineBasicMaterial({color:'#f4e07a'})));
  const fl=new THREE.Mesh(new THREE.ConeGeometry(.18,.45,6),new THREE.MeshLambertMaterial({color:PCOL[0]}));fl.position.set(sb.rally.x,r3dHeightAt(sb.rally.x,sb.rally.y)+.4,sb.rally.y);r3dRally.add(fl)}
 if(placing&&placing.tx!=null){const d=B[placing.type];const ok=typeof canPlace==='function'&&canPlace(placing.type,placing.tx,placing.ty,0,false);
  const mat=new THREE.MeshBasicMaterial({color:ok?'#6ee05a':'#f04632',transparent:true,opacity:.38,depthWrite:false});
  const mesh=new THREE.Mesh(new THREE.BoxGeometry(d.w, .08, d.h),mat);mesh.position.set(placing.tx+d.w/2,r3dHeightAt(placing.tx+d.w/2,placing.ty+d.h/2)+.08,placing.ty+d.h/2);r3dPlace.add(mesh)}}

function r3dAddHp(e){let mx,x,z,y,w;if(e.k==='u'){mx=uMaxHp(e);x=e.x;z=e.y;y=r3dHeightAt(e.x,e.y)+(U[e.type].tag==='cav'?1.7:1.4);w=.7}
 else{mx=bMaxHp(e);x=e.x+e.w/2;z=e.y+e.h/2;y=r3dHeightAt(x,z)+((typeof ZMX!=='undefined'&&ZMX[e.type])||100)/38;w=Math.min(1.8,e.w*.55)}
 const f=clamp(e.hp/mx,0,1);const bg=new THREE.Mesh(new THREE.PlaneGeometry(w,.08),new THREE.MeshBasicMaterial({color:'#111',depthTest:false}));
 const fg=new THREE.Mesh(new THREE.PlaneGeometry(w*f,.055),new THREE.MeshBasicMaterial({color:e.o===0?(f>.5?'#6fd25a':f>.25?'#e8c040':'#e85a3a'):'#e8483a',depthTest:false}));
 bg.position.set(x,y,z);fg.position.set(x-w*(1-f)/2,y,z);bg.rotation.y=R3D.yaw;fg.rotation.y=R3D.yaw;bg.renderOrder=9;fg.renderOrder=10;r3dHp.add(bg);r3dHp.add(fg)}

function r3dUpdateCam(){R3D.pitch=clamp(R3D.pitch,.42,1.28);R3D.dist=clamp(R3D.dist,11,86);
 const r=typeof VR==='function'?VR():[0,0,W];R3D.tx=clamp(R3D.tx,r[0]+.4,r[0]+r[2]-.4);R3D.tz=clamp(R3D.tz,r[1]+.4,r[1]+r[2]-.4);
 R3D.ty=r3dHeightAt(R3D.tx,R3D.tz);const cp=Math.cos(R3D.pitch),sp=Math.sin(R3D.pitch);
 r3dCam.position.set(R3D.tx+Math.sin(R3D.yaw)*cp*R3D.dist,R3D.ty+sp*R3D.dist,R3D.tz+Math.cos(R3D.yaw)*cp*R3D.dist);
 r3dCam.lookAt(R3D.tx,R3D.ty+.4,R3D.tz);r3dCam.updateMatrixWorld();
 const sx=R3D.tx-r3dSun.position.x,sz=R3D.tz-r3dSun.position.z;r3dSun.position.set(R3D.tx+38,52,R3D.tz+18);r3dSun.target.position.set(R3D.tx,R3D.ty,R3D.tz);r3dSun.target.updateMatrixWorld();
 const sc=r3dSun.shadow.camera,span=Math.max(22,Math.min(48,R3D.dist*1.15));sc.left=-span;sc.right=span;sc.top=span;sc.bottom=-span;sc.updateProjectionMatrix();
 if(r3dSky)r3dSky.position.copy(r3dCam.position)}

function r3dReflect(){if(!r3dWater||!r3dRefl)return;r3dWater.visible=false;const c=r3dCam,m=r3dReflCam;m.fov=c.fov;m.aspect=c.aspect;m.near=c.near;m.far=c.far;m.updateProjectionMatrix();
 m.position.copy(c.position);m.position.y=2*R3D_SEA-c.position.y;const look=new THREE.Vector3(R3D.tx,R3D.ty+.4,R3D.tz);look.y=2*R3D_SEA-look.y;m.up.set(0,-1,0);m.lookAt(look);m.updateMatrixWorld();
 r3dRen.setRenderTarget(r3dRefl);r3dRen.clear();r3dRen.render(r3dSc,m);r3dRen.setRenderTarget(null);r3dWater.visible=true;r3dCam.up.set(0,1,0)}

function r3dNeedWorld(){if(!S||!ter)return;const key=W+'x'+H+'|'+S.seed+'|'+(S.space? (typeof spView!=='undefined'?spView:1):0)+'|'+blds.length;if(key!==r3dKey||!r3dTerr)r3dBuildWorld();
 else{if(r3dTexWait)r3dLoadGroundTex();r3dUpdateFogTex();if(r3dTerrMat&&r3dTerrMat.uniforms)r3dTerrMat.uniforms.tFog.value=r3dFogTex;if(r3dTerrMat&&r3dTerrMat.userData&&r3dTerrMat.userData.su){r3dTerrMat.userData.su.tFog.value=r3dFogTex;r3dTerrMat.userData.su.tSplat.value=r3dTerrMat.userData.su.tSplat.value}if(r3dWaterMat)r3dWaterMat.uniforms.tFog.value=r3dDepTex;
  if(typeof r3dGlb!=='undefined'&&r3dGlb.ready===2&&r3dTrees&&!r3dTrees.children.length)r3dBuildTrees();if(typeof r3dGlb!=='undefined'&&r3dGlb.ready===2&&r3dProps&&!r3dProps.children.length)r3dBuildProps()}}

function r3dFrame(){if(!r3dOn()||!S)return;r3dClock=performance.now()/1000;r3dNeedWorld();r3dUpdateCam();
 if(r3dWaterMat){r3dWaterMat.uniforms.uTime.value=r3dClock;r3dWaterMat.uniforms.uCam.value.copy(r3dCam.position)}
 r3dPoseTrees();r3dPoseProps();r3dSyncEnts();r3dSyncOverlay();
 r3dReflect();r3dRen.render(r3dSc,r3dCam);r3dSyncTo2D()}

function r3dOverlay2D(){ctx.setTransform(DPR,0,0,DPR,0,0);ctx.clearRect(0,0,VW,VH);
 if(gest&&gest.type==='box'){const x=Math.min(gest.sx,gest.cx),y=Math.min(gest.sy,gest.cy),w=Math.abs(gest.cx-gest.sx),h=Math.abs(gest.cy-gest.sy);ctx.fillStyle='rgba(244,240,216,.12)';ctx.fillRect(x,y,w,h);ctx.strokeStyle='#f4f0d8';ctx.lineWidth=1.5;ctx.strokeRect(x+.5,y+.5,w,h)}}

function r3dToWorld(sx,sy){if(!r3dOn()||!r3dTerr){const px=sx/cam.z+cam.x,py=sy/cam.z+cam.y;return{x:(px/HW+py/HH)/2,y:(py/HH-px/HW)/2,px,py}}
 r3dPtr.set(sx/VW*2-1,-(sy/VH)*2+1);r3dRay.setFromCamera(r3dPtr,r3dCam);
 const hits=r3dRay.intersectObject(r3dTerr,false);let x,y,hit=hits[0];
 if(!hit&&r3dWater){const wh=r3dRay.intersectObject(r3dWater,false);hit=wh[0]}
 if(hit){x=hit.point.x;y=hit.point.z}else{const dir=r3dRay.ray.direction,ori=r3dRay.ray.origin;const t=dir.y!==0?(R3D_SEA-ori.y)/dir.y:0;x=ori.x+dir.x*t;y=ori.z+dir.z*t}
 x=clamp(x,.01,W-.01);y=clamp(y,.01,H-.01);const p=PJ(x,y,0);return{x,y,px:p[0],py:p[1]}}

function r3dProject(x,y,h){const v=new THREE.Vector3(x,(h==null?r3dHeightAt(x,y):h),y);v.project(r3dCam);return{sx:(v.x*.5+.5)*VW,sy:(-v.y*.5+.5)*VH,z:v.z}}
function r3dUnitAt(sx,sy){let best=null,bd=28;for(const u of units){if(u.gar)continue;if(u.o!==0&&isEnemy(0,u.o)&&typeof camoOn==='function'&&camoOn(u))continue;if(u.o!==0&&vis&&!vis[(u.y|0)*W+(u.x|0)])continue;
  const water=u.nav||U[u.type].tag==='shp';const y=(water?R3D_SEA:r3dHeightAt(u.x,u.y))+(u.air?3:0)+.7;const p=r3dProject(u.x,u.y,y);if(p.z>1)continue;const d=Math.hypot(sx-p.sx,sy-p.sy)-(u.o===0?4:0);if(d<bd){bd=d;best=u}}return best}
function r3dBldAt(sx,sy){let best=null,bk=-1e9;for(const b of blds){if(b.o!==0&&explored&&!explored[b.y*W+b.x])continue;if(B[b.type].mine&&b.o!==0&&isEnemy(0,b.o))continue;
  const x=b.x+b.w/2,z=b.y+b.h/2,h=r3dHeightAt(x,z)+((typeof ZMX!=='undefined'&&ZMX[b.type])||80)/70;const p=r3dProject(x,z,h);const rad=18+Math.max(b.w,b.h)*10;if(Math.hypot(sx-p.sx,sy-p.sy)<rad){const k=b.x+b.y;if(k>bk){bk=k;best=b}}}
 if(best)return best;const w=r3dToWorld(sx,sy);for(const b of blds){if(b.o!==0&&explored&&!explored[b.y*W+b.x])continue;if(w.x>=b.x&&w.x<b.x+b.w&&w.y>=b.y&&w.y<b.y+b.h){const k=b.x+b.y;if(k>bk){bk=k;best=b}}}return best}
function r3dAnimalAt(sx,sy){let best=null,bd=22;for(const a of animals){if(vis&&!vis[(a.y|0)*W+(a.x|0)])continue;const p=r3dProject(a.x,a.y,r3dHeightAt(a.x,a.y)+.5);const d=Math.hypot(sx-p.sx,sy-p.sy);if(d<bd){bd=d;best=a}}return best}

function r3dKeyPan(dt){if(!keys.size)return;const sp=R3D.dist*.85*dt;const fx=Math.sin(R3D.yaw),fz=Math.cos(R3D.yaw);const rx=Math.cos(R3D.yaw),rz=-Math.sin(R3D.yaw);
 if(keys.has('w')||keys.has('arrowup')){R3D.tx-=fx*sp;R3D.tz-=fz*sp}if(keys.has('s')||keys.has('arrowdown')){R3D.tx+=fx*sp;R3D.tz+=fz*sp}
 if(keys.has('a')||keys.has('arrowleft')){R3D.tx-=rx*sp;R3D.tz-=rz*sp}if(keys.has('d')||keys.has('arrowright')){R3D.tx+=rx*sp;R3D.tz+=rz*sp}
 if(keys.has('q'))R3D.yaw-=dt*1.35;if(keys.has('e'))R3D.yaw+=dt*1.35}

function r3dWireInput(){cv.addEventListener('pointerdown',e=>{if(!r3dOn()||!S)return;if(e.button===1||e.altKey){r3dOrbit={id:e.pointerId,x:e.clientX,y:e.clientY,yaw:R3D.yaw,pitch:R3D.pitch};e.preventDefault()}},true);
 cv.addEventListener('pointermove',e=>{if(!r3dOn())return;if(r3dOrbit&&r3dOrbit.id===e.pointerId){R3D.yaw=r3dOrbit.yaw-(e.clientX-r3dOrbit.x)*.007;R3D.pitch=clamp(r3dOrbit.pitch+(e.clientY-r3dOrbit.y)*.005,.42,1.28);e.preventDefault();e.stopImmediatePropagation();return}
  if(gest&&gest.type==='pan'&&gest.id===e.pointerId){const dx=e.clientX-gest.sx,dy=e.clientY-gest.sy;if(!r3dPan3)r3dPan3={tx:R3D.tx,tz:R3D.tz};const k=R3D.dist*.0024;const fx=Math.sin(R3D.yaw),fz=Math.cos(R3D.yaw);const rx=Math.cos(R3D.yaw),rz=-Math.sin(R3D.yaw);
   R3D.tx=r3dPan3.tx+(-dx*rx+dy*fx)*k;R3D.tz=r3dPan3.tz+(-dx*rz+dy*fz)*k}},true);
 const end=e=>{if(r3dOrbit&&r3dOrbit.id===e.pointerId)r3dOrbit=null;r3dPan3=null};cv.addEventListener('pointerup',end,true);cv.addEventListener('pointercancel',end,true);
 cv.addEventListener('wheel',e=>{if(!r3dOn())return;e.preventDefault();e.stopImmediatePropagation();R3D.dist=clamp(R3D.dist*Math.exp(e.deltaY*.0014),11,86)},{passive:false,capture:true})}

function r3dBoot(){if(typeof SETS!=='undefined'&&SETS.view3d==null)SETS.view3d=1;
 const glOk=r3dInit();if(!glOk){if(typeof SETS!=='undefined')SETS.view3d=0;R3D.on=0;document.body.classList.remove('r3d')}
 else r3dSetOn(r3dWant());
 r3dWireInput();
 const btn=document.getElementById('view3dBtn');if(btn)btn.onclick=()=>{if(typeof SETS==='undefined')return;SETS.view3d=r3dOn()?0:1;try{localStorage.setItem('boc-settings',JSON.stringify(SETS))}catch(e){}r3dSetOn(SETS.view3d);if(typeof toast==='function')toast(r3dOn()?'3D view: Q/E or middle-drag rotates the camera.':'2D view')};
 if(typeof showSets==='function'){const s0=showSets;showSets=function(){s0();const on=r3dWant()?1:0;$('#setList').insertAdjacentHTML('afterbegin','<h3 style="margin-top:0">Battlefield view</h3><div class="seg wrap">'+[[1,'3D'],[0,'2D']].map(([v,n])=>`<button data-view3d="${v}" class="${on===v?'on':''}">${n}</button>`).join('')+'</div><p class="sub">3D uses a free camera: drag to pan, Q and E or middle-drag to rotate, wheel to zoom. If WebGL is missing the game stays in 2D.</p>');
  $('#setList').querySelectorAll('[data-view3d]').forEach(b=>b.onclick=()=>{SETS.view3d=+b.dataset.view3d;applySets();r3dSetOn(SETS.view3d);showSets()})}}
}

{const r0=render;render=function(){if(r3dOn()&&S){r3dFrame();r3dOverlay2D();return}r0()}}
{const c0=centerOn;centerOn=function(x,y){if(r3dOn()){R3D.tx=x;R3D.tz=y;R3D.ty=r3dHeightAt(x,y);r3dSyncTo2D();return}c0(x,y)}}
{const k0=clampCam;clampCam=function(){if(r3dOn()){r3dUpdateCam();r3dSyncTo2D();return}k0()}}
{const k0=keyPan;keyPan=function(dt){if(r3dOn()){r3dKeyPan(dt);return}k0(dt)}}
{const r0=resize;resize=function(){r0();if(R3D.ok)r3dResize()}}
{const u0=unitAt;unitAt=function(w){if(r3dOn()&&w&&w._sx!=null)return r3dUnitAt(w._sx,w._sy);return u0(w)}}
{const b0=bldAt;bldAt=function(w){if(!r3dOn())return b0(w);if(w&&w._sx!=null)return r3dBldAt(w._sx,w._sy);let best=null,bk=-1e9;for(const b of blds){if(b.o!==0&&explored&&!explored[b.y*W+b.x])continue;if(w.x>=b.x&&w.x<b.x+b.w&&w.y>=b.y&&w.y<b.y+b.h){const k=b.x+b.y;if(k>bk){bk=k;best=b}}}return best}}
{const a0=animalAt;animalAt=function(w){if(r3dOn()&&w&&w._sx!=null)return r3dAnimalAt(w._sx,w._sy);return a0(w)}}
{const s0=siteAt;siteAt=function(w){if(!r3dOn())return s0(w);if(!S||!S.sites)return null;for(const s of S.sites){if(explored&&!explored[(s.y+2)*W+s.x+2])continue;if(w.x>=s.x-.3&&w.x<s.x+s.w+.3&&w.y>=s.y-.3&&w.y<s.y+s.h+.3)return s}return null}}
{const b0=boxSelect;boxSelect=function(sx,sy,ex,ey,shift){if(!r3dOn())return b0(sx,sy,ex,ey,shift);const x0=Math.min(sx,ex),x1=Math.max(sx,ex),y0=Math.min(sy,ey),y1=Math.max(sy,ey);
  let us=units.filter(u=>{if(u.o!==0||u.gar)return false;const p=r3dProject(u.x,u.y,r3dHeightAt(u.x,u.y)+.6);return p.sx>=x0&&p.sx<=x1&&p.sy>=y0&&p.sy<=y1});
  if(us.some(isMil)&&us.some(u=>!isMil(u))&&!shift)us=us.filter(isMil);
  if(!us.length){if(!shift)sel=[];panelDirty=true;return}sel=(shift?sel.concat(us.map(u=>u.id)):us.map(u=>u.id)).slice(0,80);panelDirty=true}}
{const v0=visibleUnits;visibleUnits=function(){if(!r3dOn())return v0();return units.filter(u=>{if(u.gar)return false;const p=r3dProject(u.x,u.y,r3dHeightAt(u.x,u.y)+.5);return p.sx>=0&&p.sx<=VW&&p.sy>=0&&p.sy<=VH})}}

r3dBoot();
