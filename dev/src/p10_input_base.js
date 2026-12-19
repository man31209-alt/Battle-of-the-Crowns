/* ---------- camera & input ---------- */
// Automatic detail: the game times its own frames and lowers the drawing resolution when the device cannot keep up
// (under ~33 frames a second), raising it again when there is room. A level that proved too much is not retried for
// 3 minutes (no flip-flopping), and the settled level is remembered for this device.
let rScale=1,emaF=16,slowT=0,fastT=0,rsClock=0,rsUpAt=-99,rsHold=0,hitchN=0;
try{const v=+localStorage.getItem('boc-rs');if(v>=.4&&v<=1)rScale=v}catch(e){}
function rsSave(){try{localStorage.setItem('boc-rs',rScale.toFixed(2))}catch(e){}}
function fullDPR(){return Math.min(typeof SETS!=='undefined'?[1,1.5,2][SETS.gfx]:2,window.devicePixelRatio||1)}
function adaptRes(dt){if(!running||paused||document.hidden)return;rsClock+=dt;if(dt>.1)hitchN++;emaF=emaF*.94+dt*1000*.06;const full=fullDPR();
 if(emaF>30){slowT+=dt;fastT=0;if(slowT>1.2&&full*rScale>1.01){if(rsClock-rsUpAt<15)rsHold=rsClock+180;rScale=Math.max(1/full,rScale-.15);slowT=0;emaF=22;rsSave();resize()}}
 else if(emaF<20){fastT+=dt;slowT=0;if(fastT>8&&rScale<1&&rsClock>rsHold){rScale=Math.min(1,rScale+.1);fastT=0;rsUpAt=rsClock;rsSave();resize()}}else{slowT=0;fastT=0}}
function perfText(){const full=fullDPR();return 'Performance: about '+Math.round(1000/Math.max(4,emaF))+' frames a second, detail '+Math.round(Math.max(1,full*rScale)/Math.max(1,full)*100)+'%'+(rsClock>20?', '+(hitchN/(rsClock/60)).toFixed(1)+' stutters a minute':'')+'.'}
function resize(){DPR=Math.max(1,Math.min(typeof SETS!=='undefined'?[1,1.5,2][SETS.gfx]:2,window.devicePixelRatio||1)*rScale);VW=innerWidth;VH=innerHeight;cv.width=Math.round(VW*DPR);cv.height=Math.round(VH*DPR);clampCam()}
function clampCam(){cam.z=clamp(cam.z,.4,3.2);const vw=VW/cam.z,vh=VH/cam.z;const r=VR(),x0=r[0],y0=r[1],q=r[2];
 /* the view centre stays on the map, so the player cannot scroll into an empty corner of the bounding box.
    Edge tiles then sit near the middle of the screen, clear of the command panel and the editor toolbar. */
 const cx=cam.x+vw/2,cy=cam.y+vh/2;let tx=(cx/HW+cy/HH)/2,ty=(cy/HH-cx/HW)/2;
 tx=clamp(tx,x0+.15,x0+q-.15);ty=clamp(ty,y0+.15,y0+q-.15);
 cam.x=(tx-ty)*HW-vw/2;cam.y=(tx+ty)*HH-vh/2}
function centerOn(x,y){const p=PJ(x,y,0);cam.x=p[0]-VW/cam.z/2;cam.y=p[1]-VH/cam.z/2;clampCam()}
const toWorld=(sx,sy)=>{if(typeof r3dOn==='function'&&r3dOn()){const w=r3dToWorld(sx,sy);w._sx=sx;w._sy=sy;return w}const px=sx/cam.z+cam.x,py=sy/cam.z+cam.y;return{x:(px/HW+py/HH)/2,y:(py/HH-px/HW)/2,px,py}};
const ptrs=new Map();let gest=null,lpTimer=0;
cv.addEventListener('contextmenu',e=>e.preventDefault());
cv.addEventListener('pointerdown',e=>{if(!S)return;cv.setPointerCapture(e.pointerId);ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});clearTimeout(lpTimer);
 if(ptrs.size===1){const mouse=e.pointerType==='mouse';gest={type:'pend',id:e.pointerId,sx:e.clientX,sy:e.clientY,cx:e.clientX,cy:e.clientY,mouse,btn:e.button,shift:e.shiftKey,cam0:{x:cam.x,y:cam.y}};
  if(mouse&&e.button===1)gest.type='pan';
  else if(S.editor&&!(mouse&&e.button===2)){gest.type=edTool==='start'?'pend':'paint';if(gest.type==='paint'){edStroke=new Set();const w0=toWorld(e.clientX,e.clientY);gest.lw=w0;edPaint(w0)}}
  else if(placing&&running&&lineDrag(B[placing.type])&&!(mouse&&e.button===2)){gest.type='wall';setGhost(toWorld(e.clientX,e.clientY));placing.ax=placing.tx;placing.ay=placing.ty;lastSig='';panelDirty=true}
  if(!mouse&&running&&!placing)lpTimer=setTimeout(()=>{if(gest&&gest.type==='pend'){gest.type='box';if(SETS.vib&&navigator.vibrate)try{navigator.vibrate(12)}catch(_){}}},380)}
 else if(ptrs.size===2){if(gest&&gest.type==='paint')edStroke=null;const [a,b]=[...ptrs.values()];gest={type:'pinch',d0:Math.hypot(a.x-b.x,a.y-b.y),z0:cam.z,mx:(a.x+b.x)/2,my:(a.y+b.y)/2,cam0:{x:cam.x,y:cam.y}}}});
cv.addEventListener('pointermove',e=>{if(!S)return;const p=ptrs.get(e.pointerId);
 if(e.pointerType==='mouse'&&placing&&!p){const w=toWorld(e.clientX,e.clientY);setGhost(w)}
 if(!p)return;p.x=e.clientX;p.y=e.clientY;if(!gest)return;
 if(gest.type==='pinch'&&ptrs.size>=2){const [a,b]=[...ptrs.values()];const d=Math.hypot(a.x-b.x,a.y-b.y);const mx=(a.x+b.x)/2,my=(a.y+b.y)/2;const wx=gest.mx/gest.z0+gest.cam0.x,wy=gest.my/gest.z0+gest.cam0.y;cam.z=clamp(gest.z0*d/Math.max(20,gest.d0),.45,3.2);cam.x=wx-mx/cam.z;cam.y=wy-my/cam.z;clampCam();return}
 if(gest.id!==e.pointerId)return;gest.cx=e.clientX;gest.cy=e.clientY;const moved=Math.hypot(gest.cx-gest.sx,gest.cy-gest.sy);
 if(gest.type==='wall'){if(placing)setGhost(toWorld(e.clientX,e.clientY));return}
 if(gest.type==='paint'){const w1=toWorld(e.clientX,e.clientY),jump=gest.lw?Math.hypot(w1.x-gest.lw.x,w1.y-gest.lw.y):0,w0=gest.lw&&jump<14?gest.lw:w1,n=Math.max(1,Math.ceil(Math.hypot(w1.x-w0.x,w1.y-w0.y)*2));for(let k=1;k<=n;k++)edPaint({x:w0.x+(w1.x-w0.x)*k/n,y:w0.y+(w1.y-w0.y)*k/n});gest.lw=w1;return}
 if(gest.type==='pend'&&moved>9){clearTimeout(lpTimer);gest.type=(gest.mouse&&gest.btn===2&&!placing&&running&&!S.editor)||(boxMode&&!placing)?'box':'pan'}
 if(gest.type==='pan'){cam.x=gest.cam0.x-(gest.cx-gest.sx)/cam.z;cam.y=gest.cam0.y-(gest.cy-gest.sy)/cam.z;clampCam()}});
function endPtr(e){if(!ptrs.has(e.pointerId))return;ptrs.delete(e.pointerId);clearTimeout(lpTimer);if(!gest)return;
 if(gest.type==='pinch'){if(ptrs.size===0)gest=null;else gest={type:'none',id:-1};return}
 if(gest.id!==e.pointerId){if(ptrs.size===0)gest=null;return}
 if(gest.type==='paint'){edStroke=null;edDirty=performance.now();gest=null;return}
 if(S&&S.editor&&gest.type==='pend'&&e.type==='pointerup'){edPaint(toWorld(gest.cx,gest.cy));gest=null;return}
 if(gest.type==='wall'){if(placing&&e.type==='pointerup'&&Math.hypot(gest.cx-gest.sx,gest.cy-gest.sy)>9)confirmPlace();gest=null;return}
 if(gest.type==='pend'&&running&&e.type==='pointerup')tap(gest.sx,gest.sy,gest.mouse?(gest.btn===2?'cmd':'sel'):'smart',e.shiftKey);
 else if(gest.type==='box'&&running)boxSelect(gest.sx,gest.sy,gest.cx,gest.cy,e.shiftKey);
 gest=null}
cv.addEventListener('pointerup',endPtr);cv.addEventListener('pointercancel',endPtr);
cv.addEventListener('wheel',e=>{e.preventDefault();const w0={x:e.clientX/cam.z+cam.x,y:e.clientY/cam.z+cam.y};cam.z=clamp(cam.z*Math.exp(-e.deltaY*.0015),.45,3.2);cam.x=w0.x-e.clientX/cam.z;cam.y=w0.y-e.clientY/cam.z;clampCam()},{passive:false});
const keys=new Set();addEventListener('keydown',e=>{if(!running||paused)return;keys.add(e.key.toLowerCase());const k=e.key.toLowerCase();
 if(k==='escape'){if(placing){placing=null;panelDirty=true}else{sel=[];panelDirty=true}}if(k==='delete')act('del2');if(k==='.')nextIdle();if(k==='h')goHome()});
addEventListener('keyup',e=>{const k=e.key.toLowerCase();keys.delete(k);if(k==='shift'&&placing&&placing.again&&!placeMore){placing=null;lastSig='';panelDirty=true}});
function keyPan(dt){if(!keys.size)return;const s=700*dt/cam.z;if(keys.has('a')||keys.has('arrowleft'))cam.x-=s;if(keys.has('d')||keys.has('arrowright'))cam.x+=s;if(keys.has('w')||keys.has('arrowup'))cam.y-=s;if(keys.has('s')||keys.has('arrowdown'))cam.y+=s;clampCam()}
function setGhost(w){if(!placing)return;if(B[placing.type].gate)placing.type=gateTurn(placing.type,Math.floor(w.x),Math.floor(w.y),0);const d=B[placing.type];placing.tx=Math.floor(w.x-(d.w-1)/2);placing.ty=Math.floor(w.y-(d.h-1)/2);if(d.w===1&&d.h===1){placing.tx=Math.floor(w.x);placing.ty=Math.floor(w.y)}}