/* ---------- detailed later-age meshes: Industrial through Robotic ----------
   Multi-part PBR buildings and units. Early ages keep the imported 0 A.D. models. */
const r3dLate={ready:0,tex:{},mat:{}};

function r3dCanvas(draw,size){const c=document.createElement('canvas');c.width=c.height=size||128;draw(c.getContext('2d'),c.width);return c}
function r3dTexFrom(c,rep){const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;if(rep)t.repeat.set(rep,rep);t.needsUpdate=true;return t}
function r3dNoiseFill(g,w,base,amp){const img=g.createImageData(w,w);for(let i=0;i<img.data.length;i+=4){const n=(Math.random()-.5)*amp;img.data[i]=base[0]+n;img.data[i+1]=base[1]+n;img.data[i+2]=base[2]+n;img.data[i+3]=255}g.putImageData(img,0,0)}

function r3dEnsureLate(){if(r3dLate.ready)return;
 const brick=r3dCanvas((g,w)=>{g.fillStyle='#6e3428';g.fillRect(0,0,w,w);for(let y=0;y<w;y+=8){const off=(y/8)%2?6:0;for(let x=-6;x<w;x+=14){g.fillStyle=`rgb(${140+((x*13+y*7)%28)},${62+((x+y)%18)},${48+((y*3)%12)})`;g.fillRect(x+off+1,y+1,12,6)}}g.fillStyle='rgba(40,22,16,.35)';for(let y=0;y<w;y+=8)g.fillRect(0,y,w,1)});
 const conc=r3dCanvas((g,w)=>{r3dNoiseFill(g,w,[168,166,160],18);g.strokeStyle='rgba(70,72,74,.55)';g.lineWidth=2;for(let i=0;i<=w;i+=32){g.beginPath();g.moveTo(i,0);g.lineTo(i,w);g.stroke();g.beginPath();g.moveTo(0,i);g.lineTo(w,i);g.stroke()}g.fillStyle='rgba(90,88,82,.25)';for(let i=0;i<40;i++)g.fillRect((i*37)%w,(i*53)%w,3,2)});
 const steel=r3dCanvas((g,w)=>{r3dNoiseFill(g,w,[92,98,104],14);g.strokeStyle='rgba(40,44,48,.7)';for(let y=8;y<w;y+=16){g.beginPath();g.moveTo(0,y);g.lineTo(w,y);g.stroke()}g.fillStyle='rgba(210,214,218,.35)';for(let y=4;y<w;y+=16)for(let x=4;x<w;x+=16){g.beginPath();g.arc(x,y,1.3,0,6.3);g.fill()}});
 const plate=r3dCanvas((g,w)=>{r3dNoiseFill(g,w,[176,184,190],10);g.strokeStyle='rgba(70,90,104,.65)';g.lineWidth=2;for(let i=0;i<w;i+=24){g.strokeRect(i+1,1,22,w-2)}g.fillStyle='rgba(80,210,220,.28)';for(let y=10;y<w;y+=24)g.fillRect(6,y,10,3)});
 const glass=r3dCanvas((g,w)=>{g.fillStyle='#1c3344';g.fillRect(0,0,w,w);g.fillStyle='#7eb7c8';for(let y=4;y<w;y+=16)for(let x=4;x<w;x+=16)g.fillRect(x,y,10,10);g.fillStyle='rgba(220,240,255,.35)';g.fillRect(0,0,w,3)});
 const camo=r3dCanvas((g,w)=>{g.fillStyle='#4a5538';g.fillRect(0,0,w,w);const cols=['#3a4630','#6a6240','#2c3324','#5c6844'];for(let i=0;i<28;i++){g.fillStyle=cols[i%4];g.beginPath();g.ellipse((i*47)%w,(i*29)%w,16,10,i,0,6.3);g.fill()}});
 const roof=r3dCanvas((g,w)=>{g.fillStyle='#3e4448';g.fillRect(0,0,w,w);g.fillStyle='#5a3030';for(let y=0;y<w;y+=10)g.fillRect(0,y,w,6);g.fillStyle='rgba(180,210,220,.45)';for(let x=8;x<w;x+=28)g.fillRect(x,4,12,w-8)});
 const hazard=r3dCanvas((g,w)=>{g.fillStyle='#d8c24a';g.fillRect(0,0,w,w);g.fillStyle='#1c1c1c';for(let i=-w;i<w*2;i+=16){g.beginPath();g.moveTo(i,0);g.lineTo(i+8,0);g.lineTo(i+8-w,w);g.lineTo(i-w,w);g.fill()}});
 r3dLate.tex={brick:r3dTexFrom(brick,2),conc:r3dTexFrom(conc,2),steel:r3dTexFrom(steel,2),plate:r3dTexFrom(plate,2),glass:r3dTexFrom(glass,1),camo:r3dTexFrom(camo,1),roof:r3dTexFrom(roof,2),hazard:r3dTexFrom(hazard,1)};
 const std=(color,map,metal,rough,extra)=>new THREE.MeshStandardMaterial(Object.assign({color:map?0xffffff:color,map:map||null,metalness:metal,roughness:rough},extra||{}));
 r3dLate.mat={
  brick:std('#8a4636',r3dLate.tex.brick,.04,.86),
  conc:std('#b7b4ac',r3dLate.tex.conc,.06,.9),
  steel:std('#8d959c',r3dLate.tex.steel,.72,.38),
  iron:std('#3e4448',r3dLate.tex.steel,.8,.42),
  plate:std('#d5dee4',r3dLate.tex.plate,.55,.32),
  glass:std('#9fd4e4',r3dLate.tex.glass,.15,.12,{transparent:true,opacity:.72,emissive:'#1a6a78',emissiveIntensity:.25}),
  glow:std('#7ef0ff',null,.2,.25,{emissive:'#3ad0e0',emissiveIntensity:.85}),
  camo:std('#5a6644',r3dLate.tex.camo,.18,.7),
  roof:std('#4a403c',r3dLate.tex.roof,.25,.55,{side:THREE.DoubleSide}),
  dark:std('#24282c',null,.4,.5),
  rubber:std('#1a1c1e',null,.05,.92),
  sand:std('#c2b48a',null,.02,.9),
  hazard:std('#d8c24a',r3dLate.tex.hazard,.1,.6),
  skin:std('#c4a07a',null,.02,.7),
  cloth:std('#3d4a38',null,.04,.8)
 };
 r3dLate.ready=1}

function r3dLMesh(geo,mat,x,y,z,sx,sy,sz){const m=new THREE.Mesh(geo,mat);m.position.set(x||0,y||0,z||0);if(sx!=null)m.scale.set(sx,sy==null?sx:sy,sz==null?sx:sz);m.castShadow=true;m.receiveShadow=true;return m}
function r3dLBox(mat,w,h,d,x,y,z){return r3dLMesh(new THREE.BoxGeometry(1,1,1),mat,x,y,z,w,h,d)}
function r3dLCyl(mat,r,h,x,y,z,seg){return r3dLMesh(new THREE.CylinderGeometry(r,r,h,seg||12),mat,x,y,z)}
function r3dLSph(mat,r,x,y,z){return r3dLMesh(new THREE.SphereGeometry(r,14,10),mat,x,y,z)}

function r3dWindows(g,mat,w,h,d,y,rows,cols){const ww=Math.max(.12,w/(cols*2.1)),hh=Math.max(.14,h/(rows*2.2));
 for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){const x=-w*.38+(c+.5)*(w*.76/cols),yy=y-h*.32+(r+.5)*(h*.64/rows);
  g.add(r3dLBox(mat,ww,hh,.04,x,yy,d*.5+.01));g.add(r3dLBox(mat,ww,hh,.04,x,yy,-d*.5-.01));
  g.add(r3dLBox(mat,.04,hh,ww,w*.5+.01,yy,-d*.38+(c+.5)*(d*.76/cols)));g.add(r3dLBox(mat,.04,hh,ww,-w*.5-.01,yy,-d*.38+(c+.5)*(d*.76/cols)))}}

function r3dStack(g,mat,x,z,h){g.add(r3dLCyl(mat,.11,.1+h,x,h*.5,z,10));g.add(r3dLCyl(r3dLate.mat.iron,.13,.08,x,h+.02,z,10));g.add(r3dLCyl(r3dLate.mat.dark,.07,.16,x,h+.12,z,8))}
function r3dTruss(g,mat,w,y,z){g.add(r3dLBox(mat,w,.05,.05,0,y,z));g.add(r3dLBox(mat,w,.05,.05,0,y+.22,z));for(let i=-2;i<=2;i++){const bar=r3dLBox(mat,.04,.28,.04,i*w*.2,y+.11,z);bar.rotation.z=i%2?.5:-.5;g.add(bar)}}
function r3dPad(g,w,h,space){const mat=space?r3dLate.mat.plate:r3dLate.mat.conc;g.add(r3dLBox(mat,w*.98,.1,h*.98,0,.05,0));
 if(space){g.add(r3dLBox(r3dLate.mat.glow,w*.7,.02,.04,0,.11,h*.28));g.add(r3dLBox(r3dLate.mat.hazard,w*.2,.02,.08,0,.11,-h*.32))}
 else{g.add(r3dLBox(r3dLate.mat.steel,w*.98,.03,.04,0,.11,h*.46));g.add(r3dLBox(r3dLate.mat.steel,w*.98,.03,.04,0,.11,-h*.46))}}

function r3dPitchRoof(g,mat,w,d,y,rise){
 const slab=(sx)=>{const m=r3dLBox(mat,w*1.02,.07,d*.62,0,y+rise*.48,sx*d*.24);m.rotation.x=sx*(rise/Math.max(.4,d*.55));g.add(m)};
 slab(1);slab(-1);
 g.add(r3dLBox(r3dLate.mat.iron,w*1.04,.06,.08,0,y+rise+.02,0));
 g.add(r3dLBox(r3dLate.mat.glass,w*.34,.05,d*.22,0,y+rise*.55,0));
}

function r3dGeoDome(g,r,y){const glass=new THREE.Mesh(new THREE.SphereGeometry(r,18,12,0,Math.PI*2,0,Math.PI*.52),r3dLate.mat.glass);glass.position.y=y;glass.castShadow=true;glass.receiveShadow=true;g.add(glass);
 for(let i=0;i<8;i++){const rib=new THREE.Mesh(new THREE.TorusGeometry(r*1.01,.028,5,18,Math.PI),r3dLate.mat.plate);rib.rotation.y=i*Math.PI/4;rib.position.y=y;rib.castShadow=true;g.add(rib)}
 const ring=new THREE.Mesh(new THREE.TorusGeometry(r*.72,.03,5,20),r3dLate.mat.steel);ring.rotation.x=Math.PI/2;ring.position.y=y+r*.42;g.add(ring);
 g.add(r3dLCyl(r3dLate.mat.glow,.08,.18,0,y+r*.92,0,8))}

function r3dDish(g,x,y,z){g.add(r3dLCyl(r3dLate.mat.steel,.08,y,x,y*.5,z,8));
 const dish=new THREE.Mesh(new THREE.SphereGeometry(.46,16,10,0,Math.PI*2,0,Math.PI*.55),r3dLate.mat.plate);dish.rotation.x=Math.PI;dish.position.set(x,y+.15,z);dish.castShadow=true;g.add(dish);
 g.add(r3dLCyl(r3dLate.mat.iron,.03,.28,x,y+.28,z,6));
 for(let i=0;i<6;i++){const a=i/6*Math.PI*2;g.add(r3dLBox(r3dLate.mat.steel,.02,.02,.4,x+Math.cos(a)*.16,y+.12,z+Math.sin(a)*.16))}}

function r3dMakeLate(b){r3dEnsureLate();const g=new THREE.Group();const d=B[b.type]||{w:2,h:2};const w=d.w||2,h=d.h||2;const ph=typeof r3dPhaseOf==='function'?r3dPhaseOf(b.o||0):6;
 const space=ph>=10,modern=ph>=8;const wall=space?r3dLate.mat.plate:modern?r3dLate.mat.conc:r3dLate.mat.brick;const trim=space?r3dLate.mat.steel:r3dLate.mat.iron;
 r3dPad(g,w,h,space);
 const t=b.type;
 if(t==='house'||t==='farmstead'||t==='storehouse'||t==='corral'||t==='station'){
  const bh=space?1.05:1.15;g.add(r3dLBox(wall,w*.78,bh,h*.78,0,.1+bh/2,0));r3dWindows(g,space?r3dLate.mat.glow:r3dLate.mat.glass,w*.78,bh,h*.78,.1+bh/2,space?2:3,3);
  if(space){g.add(r3dLBox(trim,w*.82,.08,h*.82,0,.1+bh+.04,0));g.add(r3dLCyl(r3dLate.mat.glow,.06,.5,w*.22,bh+.4,-h*.16,8))}
  else{r3dPitchRoof(g,modern?r3dLate.mat.steel:r3dLate.mat.roof,w*.95,h*.95,.1+bh,.55);r3dStack(g,r3dLate.mat.brick,w*.22,-h*.16,.7)}
  if(t==='storehouse'||t==='station'){g.add(r3dLBox(r3dLate.mat.dark,w*.28,.55,.06,0,.42,h*.4));g.add(r3dLBox(trim,w*.7,.08,.18,0,.78,h*.42))}
 }else if(t==='tc'||t==='castle'||t==='wonder'||t==='palace'){
  const tall=t==='wonder'?2.1:1.55;g.add(r3dLBox(wall,w*.7,tall,h*.7,0,.1+tall/2,0));r3dWindows(g,space?r3dLate.mat.glow:r3dLate.mat.glass,w*.7,tall,h*.7,.1+tall/2,space?3:4,4);
  g.add(r3dLBox(trim,w*.76,.1,h*.76,0,.1+tall+.05,0));
  if(space){r3dGeoDome(g,Math.min(w,h)*.28,.1+tall);g.add(r3dLCyl(r3dLate.mat.steel,.05,1.1,w*.24,tall+.4,-h*.18,8));g.add(r3dLSph(r3dLate.mat.glow,.08,w*.24,tall+1.0,-h*.18))}
  else{r3dPitchRoof(g,r3dLate.mat.roof,w*.86,h*.86,.1+tall,.62);g.add(r3dLBox(wall,.42,tall+.35,.42,w*.22,.1+(tall+.35)/2,-h*.16));g.add(r3dLCyl(r3dLate.mat.steel,.16,.08,w*.22,tall+.55,-h*.16,10));
   for(const sx of [-1,1])g.add(r3dLBox(trim,.1,tall*.7,.1,sx*w*.28,.1+tall*.4,h*.32))}
  if(t==='castle'){for(const [cx,cz] of [[-1,-1],[1,-1],[-1,1],[1,1]]){g.add(r3dLCyl(modern||space?r3dLate.mat.conc:r3dLate.mat.brick,.32,1.7,cx*w*.36,.95,cz*h*.36,10));g.add(r3dLCyl(trim,.36,.12,cx*w*.36,1.84,cz*h*.36,10));if(!space)g.add(r3dLBox(r3dLate.mat.dark,.16,.1,.22,cx*w*.36,1.7,cz*h*.36+.2))}}
 }else if(t==='factory'||t==='workshop'||t==='smith'||t==='refinery'||t==='powerplant'){
  g.add(r3dLBox(wall,w*.84,1.15,h*.72,0,.68,0));r3dWindows(g,r3dLate.mat.glass,w*.84,1.15,h*.72,.68,2,4);
  // sawtooth skylight roof
  for(let i=-1;i<=1;i++){const tooth=r3dLBox(space?r3dLate.mat.plate:r3dLate.mat.roof,w*.26,.08,h*.7,i*w*.27,1.38,0);tooth.rotation.z=-.45;g.add(tooth);g.add(r3dLBox(r3dLate.mat.glass,w*.08,.22,h*.62,i*w*.27+.1,1.32,0))}
  r3dTruss(g,trim,w*.8,1.22,h*.38);r3dStack(g,space?r3dLate.mat.steel:r3dLate.mat.brick,-w*.28,-h*.18,1.35);r3dStack(g,r3dLate.mat.iron,w*.22,h*.12,1.05);
  g.add(r3dLCyl(r3dLate.mat.steel,.08,.9,w*.32,.7,-h*.28,8));g.add(r3dLBox(r3dLate.mat.dark,w*.22,.5,.08,0,.4,h*.37));
  if(t==='refinery'||t==='powerplant'){g.add(r3dLCyl(r3dLate.mat.steel,.38,1.3,-w*.22,.75,h*.16,14));g.add(r3dLCyl(r3dLate.mat.conc,.42,.12,-w*.22,1.42,h*.16,14));
   for(let i=0;i<6;i++){const a=i/6*6.28;g.add(r3dLBox(r3dLate.mat.steel,.04,.7,.08,Math.cos(a)*.34,.9,h*.16+Math.sin(a)*.34))}
   g.add(r3dLCyl(r3dLate.mat.iron,.06,.8,w*.1,.9,.2,8))}
  if(space){g.add(r3dLSph(r3dLate.mat.glow,.16,0,1.55,0));for(let i=0;i<4;i++)g.add(r3dLBox(r3dLate.mat.plate,.08,.7,.5,(i-1.5)*.28,1.2,0))}
 }else if(t==='radar'){
  g.add(r3dLBox(wall,w*.7,.7,h*.7,0,.45,0));r3dWindows(g,r3dLate.mat.glass,w*.7,.7,h*.7,.45,1,2);
  for(const [x,z] of [[-.28,-.28],[.28,-.28],[-.28,.28],[.28,.28]])g.add(r3dLCyl(trim,.035,1.3,x,.95,z,6));
  r3dDish(g,0,1.55,0);
 }else if(t==='silo'||t==='sam'){
  g.add(r3dLCyl(r3dLate.mat.conc,.55,1.5,0,.85,0,16));g.add(r3dLCyl(trim,.6,.1,0,1.62,0,16));
  g.add(r3dLCyl(r3dLate.mat.dark,.28,.08,0,1.7,0,12));g.add(r3dLBox(r3dLate.mat.hazard,.7,.06,.12,0,.2,.5));
  if(t==='sam'){const tube=r3dLCyl(r3dLate.mat.steel,.08,.9,.28,1.15,0,8);tube.rotation.z=-.7;g.add(tube);const tube2=r3dLCyl(r3dLate.mat.steel,.08,.9,-.28,1.15,0,8);tube2.rotation.z=.7;g.add(tube2)}
  else{g.add(r3dLCyl(r3dLate.mat.plate,.12,.7,0,2.05,0,10));g.add(r3dLMesh(new THREE.ConeGeometry(.12,.28,10),r3dLate.mat.steel,0,2.5,0))}
  g.add(r3dLBox(r3dLate.mat.steel,.08,1.2,.08,.7,.7,.4));
 }else if(t==='airfield'||t==='helipad'||t==='airstrip'){
  g.add(r3dLBox(r3dLate.mat.conc,w*.92,.06,h*.92,0,.08,0));
  g.add(r3dLBox(r3dLate.mat.dark,w*.7,.02,.18,0,.12,0));
  for(let i=-3;i<=3;i++)g.add(r3dLBox(r3dLate.mat.hazard,.16,.025,.06,i*.28,.13,0));
  g.add(r3dLBox(wall,w*.42,.7,h*.32,-w*.18,.48,-h*.22));r3dWindows(g,r3dLate.mat.glass,w*.42,.7,h*.32,.48,1,3);
  r3dPitchRoof(g,r3dLate.mat.steel,w*.5,h*.4,.84,.28);
  g.add(r3dLCyl(wall,.16,1.3,w*.28,.75,h*.18,10));g.add(r3dLBox(r3dLate.mat.glass,.28,.16,.28,w*.28,1.4,h*.18));
  g.add(r3dLCyl(r3dLate.mat.steel,.03,.4,w*.28,1.65,h*.18,6));
 }else if(t==='tower'||t==='sentry'||t==='btower'||t==='outpost'||t==='bunker'||t==='coastgun'){
  if(t==='bunker'||t==='coastgun'){g.add(r3dLBox(r3dLate.mat.conc,w*.8,.55,h*.8,0,.38,0));g.add(r3dLBox(r3dLate.mat.dark,w*.28,.12,.2,0,.5,h*.38));
   for(let i=-1;i<=1;i++)g.add(r3dLBox(r3dLate.mat.sand,.28,.16,.16,i*.3,.22,h*.42));
   const gun=r3dLCyl(r3dLate.mat.iron,.05,t==='coastgun'?1.1:.55,0,.62,h*.2,8);gun.rotation.x=Math.PI/2;g.add(gun)}
  else{g.add(r3dLCyl(wall,.38,1.7,0,.95,0,12));g.add(r3dLCyl(trim,.46,.12,0,1.84,0,12));r3dWindows(g,r3dLate.mat.glass,.5,.8,.5,1.15,2,1);
   g.add(r3dLCyl(r3dLate.mat.iron,.06,.5,0,2.1,.16,8));}
 }else if(t==='dock'){
  g.add(r3dLBox(modern||space?r3dLate.mat.conc:r3dLate.mat.steel,w*.95,.1,h*.7,0,.12,h*.1));
  for(const [px,pz] of [[-.7,-.5],[.7,-.5],[-.7,.5],[.7,.5]])g.add(r3dLCyl(trim,.06,.7,px*w*.38,-.15,pz*h*.32,8));
  g.add(r3dLBox(wall,w*.4,.55,.4,0,.45,-h*.22));g.add(r3dLCyl(r3dLate.mat.steel,.04,.9,w*.28,.7,-h*.1,6));g.add(r3dLBox(trim,.5,.05,.05,w*.28,1.1,-h*.1));
 }else if(t==='market'||t==='temple'||t==='school'||t==='univ'||t==='embassy'){
  g.add(r3dLBox(wall,w*.76,1.05,h*.76,0,.62,0));r3dWindows(g,space?r3dLate.mat.glow:r3dLate.mat.glass,w*.76,1.05,h*.76,.62,2,3);
  if(space)r3dGeoDome(g,Math.min(w,h)*.26,1.15);else r3dPitchRoof(g,r3dLate.mat.roof,w*.9,h*.9,1.15,.48);
  if(t==='temple'){g.add(r3dLBox(r3dLate.mat.plate,.08,.4,.08,0,1.7,0));g.add(r3dLBox(r3dLate.mat.plate,.28,.08,.08,0,1.78,0))}
 }else if(t==='barracks'||t==='range'||t==='stable'){
  g.add(r3dLBox(wall,w*.82,1.0,h*.7,0,.6,0));r3dWindows(g,r3dLate.mat.glass,w*.82,1,.7,.6,2,4);
  if(space)g.add(r3dLBox(trim,w*.86,.08,h*.74,0,1.14,0));else r3dPitchRoof(g,r3dLate.mat.roof,w*.96,h*.84,1.1,.42);
  g.add(r3dLBox(r3dLate.mat.dark,w*.22,.55,.06,0,.4,h*.36));
  if(t==='range'){g.add(r3dLBox(r3dLate.mat.sand,w*.7,.2,.3,0,.2,h*.42));g.add(r3dLCyl(r3dLate.mat.steel,.16,.04,w*.2,.5,h*.3,12))}
 }else if(t==='well'){
  g.add(r3dLCyl(wall,.28,space?1.4:1.1,0,space?.8:.65,0,12));g.add(r3dLCyl(trim,.34,.08,0,space?1.5:1.2,0,12));if(!space)r3dPitchRoof(g,r3dLate.mat.roof,.7,.7,1.15,.28);
 }else{
  const bh=Math.max(.9,Math.min(1.5,w*.36));g.add(r3dLBox(wall,w*.78,bh,h*.78,0,.1+bh/2,0));r3dWindows(g,space?r3dLate.mat.glow:r3dLate.mat.glass,w*.78,bh,h*.78,.1+bh/2,2,3);
  if(space){g.add(r3dLBox(trim,w*.82,.08,h*.82,0,.14+bh,0));r3dGeoDome(g,Math.min(w,h)*.2,.14+bh)}
  else{r3dPitchRoof(g,modern?r3dLate.mat.steel:r3dLate.mat.roof,w*.92,h*.92,.1+bh,.46);r3dStack(g,r3dLate.mat.brick,w*.2,-h*.14,.65)}
 }
 g.userData.kind='late';return g}

function r3dMakeModernUnit(u){r3dEnsureLate();const g=new THREE.Group();const ph=typeof r3dPhaseOf==='function'?r3dPhaseOf(u.o||0):6;const space=ph>=10;
 const hull=space?r3dLate.mat.plate:r3dLate.mat.camo;const dark=r3dLate.mat.dark;const metal=r3dLate.mat.steel;const tag=U[u.type]&&U[u.type].tag;const t=u.type;
 if(u.nav||tag==='shp'){
  if(U[t]&&U[t].air||/jet|heli|biplane|fighter|bomber|drone|transport/.test(t)){
   if(/heli|theli/.test(t)){g.add(r3dLBox(hull,.7,.22,.28,0,.28,0));g.add(r3dLSph(r3dLate.mat.glass,.12,.22,.34,0));g.add(r3dLBox(hull,.08,.08,.7,-.42,.3,0));g.add(r3dLCyl(dark,.02,.16,0,.46,0,6));
    const rotor=r3dLBox(metal,1.15,.02,.06,0,.55,0);rotor.name='rotor';g.add(rotor);g.add(r3dLBox(dark,.04,.16,.04,.28,.12,.12));g.add(r3dLBox(dark,.04,.16,.04,.28,.12,-.12));g.userData.kind='air';return g}
   if(t==='drone'){g.add(r3dLBox(hull,.28,.08,.28,0,.2,0));g.add(r3dLSph(r3dLate.mat.glow,.06,0,.26,0));for(const [x,z] of [[-.22,-.22],[.22,-.22],[-.22,.22],[.22,.22]]){g.add(r3dLCyl(dark,.015,.08,x,.24,z,6));g.add(r3dLBox(metal,.22,.015,.04,x,.3,z))}g.userData.kind='air';return g}
   g.add(r3dLMesh(new THREE.CylinderGeometry(.08,.12,.9,10),hull,0,.22,0));g.children[g.children.length-1].rotation.z=Math.PI/2;
   g.add(r3dLBox(hull,.22,.04,1.15,0,.22,0));g.add(r3dLBox(hull,.28,.16,.04,-.38,.3,0));g.add(r3dLSph(r3dLate.mat.glass,.09,.18,.28,0));
   g.add(r3dLCyl(dark,.05,.16,-.42,.2,.12,8));g.add(r3dLCyl(dark,.05,.16,-.42,.2,-.12,8));g.userData.kind='air';return g}
  const L=t==='fishboat'||t==='trawler'?.95:1.7;g.add(r3dLBox(space?r3dLate.mat.plate:r3dLate.mat.steel,L,.22,.46,0,.14,0));
  g.add(r3dLBox(hull,L*.7,.16,.36,0,.32,0));g.add(r3dLBox(r3dLate.mat.glass,L*.28,.12,.28,-L*.08,.46,0));
  g.add(r3dLCyl(metal,.03,.4,-L*.15,.62,0,6));g.add(r3dLBox(dark,.22,.06,.06,L*.28,.3,0));
  const bow=r3dLMesh(new THREE.ConeGeometry(.2,.32,8),r3dLate.mat.steel,L*.52,.16,0);bow.rotation.z=-Math.PI/2;g.add(bow);g.userData.kind='shp';return g}
 if(/tank|mbt|ifv|armcar|amtank|mtank|spg|dozer|rover|juggernaut/.test(t)||tag==='sie'){
  g.add(r3dLBox(dark,.95,.14,.18,0,.12,.24));g.add(r3dLBox(dark,.95,.14,.18,0,.12,-.24));
  for(let i=-2;i<=2;i++){g.add(r3dLCyl(r3dLate.mat.rubber,.07,.08,i*.16,.12,.28,8));g.children[g.children.length-1].rotation.x=Math.PI/2;g.add(r3dLCyl(r3dLate.mat.rubber,.07,.08,i*.16,.12,-.28,8));g.children[g.children.length-1].rotation.x=Math.PI/2}
  const body=r3dLBox(hull,.82,.26,.46,0,.32,0);g.add(body);
  const glacis=r3dLBox(hull,.28,.16,.44,.34,.34,0);glacis.rotation.z=-.45;g.add(glacis);
  g.add(r3dLCyl(hull,.18,.14,0,.5,0,12));g.add(r3dLBox(hull,.28,.12,.26,0,.56,0));
  const barrel=r3dLCyl(metal,.035,.55,.38,.56,0,8);barrel.rotation.z=Math.PI/2;g.add(barrel);
  g.add(r3dLBox(dark,.12,.06,.16,-.28,.48,0));g.userData.kind='veh';return g}
 if(t==='robot'||t==='wbot'||space&&(tag==='inf'||tag==='vil')){
  g.add(r3dLBox(r3dLate.mat.plate,.26,.34,.18,0,.58,0));g.add(r3dLBox(r3dLate.mat.steel,.22,.16,.16,0,.86,0));
  g.add(r3dLBox(r3dLate.mat.glow,.14,.05,.04,0,.88,.09));
  g.add(r3dLCyl(r3dLate.mat.steel,.045,.32,-.08,.2,0,8));g.add(r3dLCyl(r3dLate.mat.steel,.045,.32,.08,.2,0,8));
  g.add(r3dLBox(r3dLate.mat.plate,.08,.28,.08,-.2,.55,0));g.add(r3dLBox(r3dLate.mat.plate,.08,.28,.08,.2,.55,0));
  g.add(r3dLCyl(dark,.025,.4,.26,.58,.08,6));g.userData.kind='inf';return g}
 // soldier: helmet, vest, arms, legs, rifle
 const cloth=space?r3dLate.mat.plate:r3dLate.mat.cloth;
 g.add(r3dLBox(cloth,.26,.36,.16,0,.58,0));g.add(r3dLBox(r3dLate.mat.camo,.28,.16,.18,0,.62,0));
 g.add(r3dLSph(r3dLate.mat.skin,.09,0,.86,0));g.add(r3dLSph(r3dLate.mat.steel,.1,0,.9,0));
 g.add(r3dLCyl(dark,.04,.3,-.07,.18,0,6));g.add(r3dLCyl(dark,.04,.3,.07,.18,0,6));
 g.add(r3dLBox(cloth,.07,.26,.07,-.18,.56,0));g.add(r3dLBox(cloth,.07,.26,.07,.18,.56,0));
 const rifle=r3dLBox(dark,.04,.04,.42,.2,.58,.1);g.add(rifle);g.add(r3dLBox(r3dLate.mat.steel,.03,.08,.08,.2,.54,-.02));
 g.userData.kind=tag||'inf';return g}

function r3dTeamRing(o,r){const col=typeof PCOL!=='undefined'?(PCOL[o]||'#2f6fe0'):'#2f6fe0';
 const m=new THREE.Mesh(new THREE.RingGeometry(r*.78,r,22),new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.42,side:THREE.DoubleSide,depthWrite:false}));
 m.rotation.x=-Math.PI/2;m.position.y=.045;m.renderOrder=2;return m}
function r3dBodyScale(kind,obj){if(kind==='b')return 1;
 if(kind==='a'){if(obj.type==='sheep'||obj.type==='chicken')return .46;if(obj.type==='elephant')return .7;return .6}
 const tag=U[obj.type]&&U[obj.type].tag;
 if(obj.nav||tag==='shp')return obj.type==='fishboat'?.78:.84;
 if(tag==='cav')return .56;if(tag==='sie')return .72;return .6}
