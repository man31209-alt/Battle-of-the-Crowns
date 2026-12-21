/* ---------- 3D procedural meshes for the WebGL renderer ----------
   Shared geometries and materials. Buildings, trees, rocks, ships, units and animals are real 3D, not billboards. */
const r3dM={ready:0,stone:null,plaster:null,timber:null,slate:null,terra:null,wood:null,thatch:null,gold:null,iron:null,leaf:null,pine:null,bark:null,team:[]};
const r3dG={};

function r3dTexOrNull(n){const im=typeof artImg==='function'?artImg(n):null;if(!im)return null;return r3dMakeTex(im)}
function r3dLam(color,map,extra){const o=Object.assign({color:map?0xffffff:color,map:map||null},extra||{});return new THREE.MeshLambertMaterial(o)}
function r3dEnsureMats(){if(r3dM.ready&&r3dM.stone&&r3dM.stone.map)return;
 const stone=r3dTexOrNull('t_wallstone')||r3dTexOrNull('t_cobble');
 const wood=r3dTexOrNull('t_palwood')||r3dTexOrNull('t_dirt');
 const plaster=r3dTexOrNull('t_setts');
 r3dM.stone=r3dLam('#9a8d7a',stone);r3dM.plaster=r3dLam('#d8c7a4',plaster);r3dM.timber=r3dLam('#6b4a2a',wood);
 r3dM.slate=r3dLam('#4a5560',null);r3dM.terra=r3dLam('#b55232',null);r3dM.wood=r3dLam('#8a6238',wood);
 r3dM.thatch=r3dLam('#b08948',null);r3dM.gold=r3dLam('#d4a017',null);r3dM.iron=r3dLam('#6a6560',null);
 r3dM.leaf=r3dLam('#3f7a32',null);r3dM.pine=r3dLam('#2c5a30',null);r3dM.bark=r3dLam('#5a3a22',wood);
 r3dM.team=[0,1,2,3].map(o=>r3dLam(typeof PCOL!=='undefined'?PCOL[o]:'#2f6fe0',null));
 r3dM.ready=1}
function r3dGeo(k,make){if(!r3dG[k])r3dG[k]=make();return r3dG[k]}
function r3dMesh(geo,mat,x,y,z,sx,sy,sz){const m=new THREE.Mesh(geo,mat);m.position.set(x||0,y||0,z||0);if(sx!=null)m.scale.set(sx,sy==null?sx:sy,sz==null?sx:sz);m.castShadow=true;m.receiveShadow=true;return m}
function r3dBox(mat,w,h,d,x,y,z){return r3dMesh(r3dGeo('box',()=>new THREE.BoxGeometry(1,1,1)),mat,x,y,z,w,h,d)}
function r3dCyl(mat,rt,rb,h,x,y,z,seg){const r=(rt+rb)*.5;return r3dMesh(r3dGeo('cyl'+(seg||8),()=>new THREE.CylinderGeometry(1,1,1,seg||8)),mat,x,y,z,r,h,r)}
function r3dCone(mat,r,h,x,y,z,seg){return r3dMesh(r3dGeo('cone'+(seg||8),()=>new THREE.ConeGeometry(1,1,seg||8)),mat,x,y,z,r,h,r)}
function r3dSph(mat,r,x,y,z){return r3dMesh(r3dGeo('sph',()=>new THREE.SphereGeometry(1,8,6)),mat,x,y,z,r,r,r)}

function r3dRoof(g,mat,w,d,y,h){const roof=r3dMesh(r3dGeo('roof',()=>new THREE.ConeGeometry(1,1,4)),mat,0,y+h/2,0,w*.72,h,d*.72);roof.rotation.y=Math.PI/4;g.add(roof);return roof}
function r3dBanner(g,o,x,y,z){const pole=r3dCyl(r3dM.timber,.03,.03,.9,x,y+.45,z,6);g.add(pole);const flag=r3dBox(r3dM.team[o]||r3dM.team[0],.42,.26,.03,x+.22,y+.72,z);g.add(flag)}
function r3dBattlements(g,mat,w,d,y){const n=Math.max(3,Math.round(Math.max(w,d)*2.2));for(let i=0;i<n;i++){const t=i/n*Math.PI*2;const x=Math.cos(t)*w*.46,z=Math.sin(t)*d*.46;g.add(r3dBox(mat,.16,.18,.16,x,y+.09,z))}}

function r3dMakeLate(b){r3dEnsureMats();const g=new THREE.Group();const d=B[b.type]||{w:2,h:2};const w=d.w||2,h=d.h||2;const o=b.o||0;const ph=typeof r3dPhaseOf==='function'?r3dPhaseOf(o):6;const space=ph>=10,modern=ph>=8;
 const body=space?r3dLam('#e7eef2'):modern?r3dLam('#8b9096'):r3dLam('#8d4e3a');
 const trim=space?r3dLam('#3ec6d8'):modern?r3dLam('#5c6168'):r3dM.slate;
 const tall=b.type==='tc'||b.type==='castle'||b.type==='wonder';
 if(b.type==='silo'||b.type==='sam'){g.add(r3dCyl(body,.32,.38,1.7,0,.85,0,10));g.add(r3dCone(trim,.34,.4,0,1.9,0,10))}
 else if(b.type==='radar'){g.add(r3dCyl(body,.16,.2,1.1,0,.55,0,8));const dish=r3dSph(trim,.42,0,1.25,0);dish.scale.y=.28;g.add(dish)}
 else if(b.type==='factory'||b.type==='workshop'||b.type==='powerplant'||b.type==='refinery'||b.type==='airfield'){g.add(r3dBox(body,w*.82,1.05,h*.7,0,.52,0));g.add(r3dBox(trim,w*.7,.1,h*.62,0,1.1,0));g.add(r3dCyl(space?trim:r3dM.iron,.12,.16,1.15,-w*.22,1.45,-h*.12,8));g.add(r3dCyl(space?trim:r3dM.iron,.1,.14,.9,w*.18,1.3,h*.1,8))}
 else if(b.type==='house'||b.type==='storehouse'||b.type==='farmstead'){g.add(r3dBox(body,w*.72,.7,h*.72,0,.35,0));g.add(r3dBox(trim,w*.76,.08,h*.76,0,.74,0))}
 else{g.add(r3dBox(body,w*.78,tall?1.35:1.05,h*.78,0,tall?.68:.52,0));if(space){g.add(r3dSph(trim,Math.min(w,h)*(tall?.32:.22),0,tall?1.55:1.2,0));g.add(r3dCyl(trim,.06,.08,tall?1.3:.8,w*.22,.9,-h*.12,8))}else g.add(r3dBox(trim,w*.82,.12,h*.82,0,tall?1.42:1.12,0))}
 r3dBanner(g,o,w*.22,tall?1.7:1.15,0);g.userData.kind='late';return g}
function r3dMakeBuilding(b){if(typeof r3dLateAge==='function'&&r3dLateAge(b.o))return r3dMakeLate(b);r3dEnsureMats();const g=new THREE.Group();const d=B[b.type]||{w:2,h:2};const w=d.w||2,h=d.h||2;const o=b.o||0;const team=r3dM.team[o]||r3dM.team[0];
 const wall=r3dM.plaster,stone=r3dM.stone,roofM=(b.type==='castle'||b.type==='tower'||b.type==='temple'||b.type==='wonder')?r3dM.slate:r3dM.terra;
 const add=(m)=>{g.add(m);return m};
 if(b.type==='dock'){
  add(r3dBox(r3dM.wood,w*.95,.08,h*.7,0,.08,h*.12));
  for(const [px,pz] of [[-.7,-.55],[.7,-.55],[-.7,.55],[.7,.55]])add(r3dCyl(r3dM.timber,.07,.08,.7,px*w*.4,-.22,pz*h*.35,6));
  add(r3dBox(r3dM.wood,w*.35,.55,.35,0,.4,-h*.28));
  r3dBanner(g,o,w*.28,.55,-h*.2);g.userData.kind='dock';return g}
 if(b.type==='castle'){
  add(r3dBox(stone,w*.78,1.55,h*.78,0,.78,0));
  for(const [cx,cz] of [[-1,-1],[1,-1],[-1,1],[1,1]]){add(r3dCyl(stone,.42,.48,2.15,cx*w*.38,1.08,cz*h*.38,8));add(r3dCone(r3dM.slate,.52,.55,cx*w*.38,2.4,cz*h*.38,8));r3dBattlements(g,stone,.9,.9,2.15)}
  r3dBattlements(g,stone,w*.82,h*.82,1.55);r3dBanner(g,o,0,2.2,0);g.userData.kind='castle';return g}
 if(b.type==='tc'){
  add(r3dBox(wall,w*.72,1.15,h*.72,0,.58,0));add(r3dBox(stone,w*.78,.18,h*.78,0,.12,0));
  r3dRoof(g,roofM,w*.9,h*.9,1.15,.85);add(r3dBox(stone,.55,1.7,.55,w*.22,0.85,-h*.18));add(r3dCone(r3dM.slate,.42,.5,w*.22,1.95,-h*.18,6));
  r3dBanner(g,o,-w*.2,1.7,h*.1);g.userData.kind='tc';return g}
 if(b.type==='house'){
  add(r3dBox(wall,w*.78,.85,h*.78,0,.43,0));r3dRoof(g,r3dM.thatch,w*.95,h*.95,.85,.62);
  add(r3dBox(r3dM.timber,.22,.42,.06,0,.28,h*.4));add(r3dBox(r3dM.stone,.16,.38,.16,w*.22,.95,-h*.1));
  g.userData.kind='house';return g}
 if(b.type==='barracks'){
  add(r3dBox(wall,w*.82,1.05,h*.7,0,.53,0));r3dRoof(g,roofM,w*.95,h*.85,1.05,.7);
  add(r3dBox(r3dM.timber,.7,.7,.08,0,.4,h*.36));r3dBanner(g,o,w*.28,1.35,0);g.userData.kind='barracks';return g}
 if(b.type==='range'){
  add(r3dBox(r3dM.timber,w*.8,.7,h*.55,0,.4,-h*.08));r3dRoof(g,r3dM.thatch,w*.95,h*.7,.7,.5);
  add(r3dCyl(r3dM.wood,.18,.18,.08,w*.22,.55,h*.28,10));add(r3dCyl(team,.12,.12,.09,w*.22,.56,h*.28,10));
  g.userData.kind='range';return g}
 if(b.type==='stable'){
  add(r3dBox(r3dM.timber,w*.85,.95,h*.75,0,.48,0));r3dRoof(g,r3dM.thatch,w,h*.9,.95,.62);
  add(r3dBox(r3dM.wood,.7,.7,.06,0,.4,h*.38));g.userData.kind='stable';return g}
 if(b.type==='smith'){
  add(r3dBox(stone,w*.78,1.0,h*.72,0,.5,0));r3dRoof(g,r3dM.slate,w*.92,h*.86,1.0,.62);
  add(r3dBox(r3dM.stone,.28,.7,.28,w*.22,1.15,-h*.12));
  const forge=r3dBox(new THREE.MeshLambertMaterial({color:'#ff7a22',emissive:'#ff5a10',emissiveIntensity:.85}),.38,.28,.32,-w*.18,.28,h*.22);add(forge);
  g.userData.kind='smith';return g}
 if(b.type==='market'){
  add(r3dBox(wall,w*.55,.85,h*.55,0,.43,0));r3dRoof(g,roofM,w*.7,h*.7,.85,.5);
  const cols=['#c43a32','#d9a521','#2f6fe0','#3a9a46'];
  for(let i=0;i<4;i++){const a=i*Math.PI/2,sx=Math.cos(a)*w*.38,sz=Math.sin(a)*h*.38;add(r3dBox(r3dM.wood,.55,.08,.4,sx,.55,sz));add(r3dBox(r3dLam(cols[i]),.58,.04,.42,sx,.72,sz));add(r3dCyl(r3dM.timber,.03,.03,.55,sx-.2,.28,sz,5))}
  g.userData.kind='market';return g}
 if(b.type==='farmstead'){
  add(r3dBox(wall,w*.7,.8,h*.62,0,.4,.08));r3dRoof(g,r3dM.thatch,w*.85,h*.75,.8,.5);
  add(r3dCyl(stone,.32,.38,1.55,-w*.22,.78,-h*.18,8));add(r3dCone(r3dM.slate,.42,.4,-w*.22,1.75,-h*.18,8));
  const sails=new THREE.Group();sails.position.set(-w*.22,1.35,-h*.02);sails.name='sails';
  for(let i=0;i<4;i++){const arm=r3dBox(r3dM.wood,.08,.95,.04,0,.42,0);arm.rotation.z=i*Math.PI/2;sails.add(arm)}
  g.add(sails);g.userData.kind='farmstead';return g}
 if(b.type==='storehouse'){
  add(r3dBox(r3dM.timber,w*.82,.9,h*.78,0,.45,0));r3dRoof(g,r3dM.thatch,w*.95,h*.9,.9,.55);g.userData.kind='storehouse';return g}
 if(b.type==='tower'||b.type==='sentry'||b.type==='btower'||b.type==='outpost'){
  const hh=b.type==='outpost'?1.3:2.1;add(r3dCyl(b.type==='sentry'||b.type==='outpost'?r3dM.timber:stone,.38,.44,hh,0,hh/2,0,8));
  add(r3dCyl(stone,.48,.48,.16,0,hh+.05,0,8));r3dBattlements(g,stone,1,1,hh+.1);r3dBanner(g,o,0,hh+.2,0);g.userData.kind='tower';return g}
 if(b.type==='temple'){
  add(r3dBox(stone,w*.7,1.2,h*.7,0,.6,0));r3dRoof(g,r3dM.slate,w*.85,h*.85,1.2,.7);add(r3dBox(stone,.28,1.6,.28,0,1.5,0));add(r3dCone(r3dM.slate,.22,.4,0,2.45,0,6));g.userData.kind='temple';return g}
 if(b.type==='wonder'){
  add(r3dBox(stone,w*.7,1.6,h*.7,0,.8,0));add(r3dCyl(stone,.7,.85,2.4,0,1.8,0,10));add(r3dCone(r3dM.terra,.95,.9,0,3.4,0,10));r3dBanner(g,o,0,3.6,0);g.userData.kind='wonder';return g}
 if(b.type==='workshop'||b.type==='factory'||b.type==='station'){
  add(r3dBox(stone,w*.82,1.05,h*.78,0,.53,0));r3dRoof(g,r3dM.slate,w*.95,h*.9,1.05,.55);g.userData.kind=b.type;return g}
 // generic architectural template scaled to footprint
 add(r3dBox(wall,w*.78,Math.max(.8,Math.min(1.4,w*.35)),h*.78,0,Math.max(.4,w*.18),0));
 r3dRoof(g,roofM,w*.92,h*.92,Math.max(.8,Math.min(1.4,w*.35)),.55);
 if(o>=0)r3dBanner(g,o,w*.2,1.2,0);g.userData.kind='generic';return g}

function r3dMakeModernUnit(u){r3dEnsureMats();const g=new THREE.Group();const team=r3dM.team[u.o]||r3dM.team[0];const ph=typeof r3dPhaseOf==='function'?r3dPhaseOf(u.o):6;const hull=ph>=10?r3dLam('#d5dee6'):r3dLam('#4d5640');const dark=r3dLam('#2a2e28');
 if(u.nav||(U[u.type]&&U[u.type].tag==='shp')){g.add(r3dBox(hull,1.8,.28,.5,0,.16,0));g.add(r3dBox(team,.4,.22,.28,-.2,.4,0));g.userData.kind='shp';return g}
 if(U[u.type]&&(U[u.type].air||U[u.type].tag==='air'||/jet|heli|biplane|fighter|bomber|drone/.test(u.type))){g.add(r3dBox(hull,.9,.12,.22,0,.2,0));g.add(r3dBox(hull,.18,.04,1.1,0,.22,0));g.add(r3dBox(team,.16,.1,.16,-.2,.28,0));g.userData.kind='air';return g}
 if(/tank|mbt|ifv|armcar|artillery|howitzer|spg|mtank|amtank|dozer/.test(u.type)){g.add(r3dBox(hull,.85,.28,.5,0,.28,0));g.add(r3dBox(dark,.9,.12,.16,0,.12,.22));g.add(r3dBox(dark,.9,.12,.16,0,.12,-.22));g.add(r3dCyl(hull,.16,.18,.16,0,.5,0,8));g.add(r3dBox(dark,.42,.05,.05,.28,.52,0));g.userData.kind='veh';return g}
 g.add(r3dBox(team,.28,.4,.18,0,.55,0));g.add(r3dSph(r3dLam('#d7b08a'),.11,0,.86,0));g.add(r3dCyl(dark,.045,.045,.34,-.07,.18,0,5));g.add(r3dCyl(dark,.045,.045,.34,.07,.18,0,5));g.add(r3dBox(dark,.04,.36,.04,.2,.58,.08));g.userData.kind='inf';return g}
function r3dMakeUnit(u){if(typeof r3dModernUnit==='function'&&r3dModernUnit(u))return r3dMakeModernUnit(u);r3dEnsureMats();const g=new THREE.Group();const d=U[u.type]||{};const tag=d.tag;const team=r3dM.team[u.o]||r3dM.team[0];
 const skin=r3dLam('#d7b08a');const dark=r3dLam('#2a241c');
 if(tag==='shp'||u.nav){return r3dMakeShip(u)}
 if(tag==='cav'){
  const horse=r3dLam('#6b4428');g.add(r3dBox(horse,.7,.38,.28,0,.42,0));g.add(r3dBox(horse,.22,.22,.18,.38,.58,0));
  g.add(r3dCyl(dark,.04,.04,.38,-.22,.2,.1,5));g.add(r3dCyl(dark,.04,.04,.38,.22,.2,.1,5));g.add(r3dCyl(dark,.04,.04,.38,-.22,.2,-.1,5));g.add(r3dCyl(dark,.04,.04,.38,.22,.2,-.1,5));
  g.add(r3dBox(team,.28,.32,.22,0,.78,0));g.add(r3dSph(skin,.12,0,1.02,0));g.userData.kind='cav';return g}
 if(tag==='sie'){
  g.add(r3dBox(r3dM.wood,.9,.28,.55,0,.28,0));g.add(r3dCyl(r3dM.timber,.16,.16,.12,-.32,.16,.28,8));g.add(r3dCyl(r3dM.timber,.16,.16,.12,.32,.16,.28,8));
  g.add(r3dCyl(r3dM.timber,.16,.16,.12,-.32,.16,-.28,8));g.add(r3dCyl(r3dM.timber,.16,.16,.12,.32,.16,-.28,8));g.userData.kind='sie';return g}
 // infantry / villager / archer / monk
 const tunic=tag==='vil'?r3dLam('#8a6a3a'):tag==='mon'?r3dLam('#d8d0c0'):team;
 g.add(r3dBox(tunic,.28,.38,.18,0,.52,0));g.add(r3dSph(skin,.11,0,.82,0));
 g.add(r3dCyl(dark,.045,.045,.32,-.07,.18,0,5));g.add(r3dCyl(dark,.045,.045,.32,.07,.18,0,5));
 g.add(r3dCyl(tunic,.04,.04,.28,-.18,.52,0,5));g.add(r3dCyl(tunic,.04,.04,.28,.18,.52,0,5));
 if(tag==='arc'){const bow=r3dMesh(r3dGeo('tor',()=>new THREE.TorusGeometry(.16,.015,5,10)),r3dM.wood,.22,.55,.08);bow.rotation.y=Math.PI/2;g.add(bow)}
 if(tag==='inf'){g.add(r3dBox(r3dLam('#c0c4c8'),.04,.42,.04,.22,.55,.08));g.add(r3dBox(team,.16,.2,.04,-.2,.55,.02))}
 if(tag==='vil'){g.add(r3dBox(r3dM.wood,.05,.28,.05,.2,.5,.1))}
 g.userData.kind=tag||'inf';return g}

function r3dMakeShip(u){r3dEnsureMats();const g=new THREE.Group();const team=r3dM.team[u.o]||r3dM.team[0];
 const fish=u.type==='fishboat';const L=fish?.9:u.type==='galley'?1.7:1.35;
 g.add(r3dBox(r3dM.wood,L,.22,.42,0,.12,0));g.add(r3dBox(r3dM.timber,L*.85,.08,.34,0,.26,0));
 {const bow=r3dCone(r3dM.wood,.22,.28,L*.48,.16,0,6);bow.rotation.z=-Math.PI/2;g.add(bow)}
 if(!fish){g.add(r3dCyl(r3dM.timber,.035,.04,.95,0,.7,0,6));const sail=r3dBox(team,.04,.7,.55,.02,.78,0);sail.name='sail';g.add(sail)}
 if(u.type==='galley'){for(let i=-2;i<=2;i++){g.add(r3dBox(r3dM.wood,.55,.03,.04,i*.22,.1,.28));g.add(r3dBox(r3dM.wood,.55,.03,.04,i*.22,.1,-.28))}}
 g.userData.kind='shp';return g}

function r3dMakeAnimal(a){r3dEnsureMats();const g=new THREE.Group();
 if(a.type==='deer'){const c=r3dLam('#8a5a32');g.add(r3dBox(c,.55,.28,.22,0,.38,0));g.add(r3dBox(c,.16,.16,.12,.3,.52,0));g.add(r3dCyl(c,.03,.03,.32,-.16,.16,.07,5));g.add(r3dCyl(c,.03,.03,.32,.16,.16,.07,5));g.add(r3dCyl(c,.03,.03,.32,-.16,.16,-.07,5));g.add(r3dCyl(c,.03,.03,.32,.16,.16,-.07,5));g.userData.kind='deer';return g}
 if(a.type==='sheep'||a.type==='boar'||!a.type){const c=r3dLam(a.type==='boar'?'#5a4030':'#e8e0d0');g.add(r3dSph(c,.22,0,.28,0));g.add(r3dSph(c,.12,.22,.32,0));g.userData.kind='sheep';return g}
 const c=r3dLam('#6a5a48');g.add(r3dBox(c,.5,.26,.22,0,.3,0));g.add(r3dSph(c,.12,.26,.4,0));g.userData.kind='ani';return g}

function r3dOakGeo(){return r3dGeo('oak',()=>{const g=new THREE.SphereGeometry(.55,7,5);g.translate(0,1.15,0);return g})}
function r3dPineGeo(){return r3dGeo('pine',()=>{const g=new THREE.ConeGeometry(.55,1.5,7);g.translate(0,1.15,0);return g})}
function r3dTrunkGeo(){return r3dGeo('trunk',()=>{const g=new THREE.CylinderGeometry(.08,.12,1.1,6);g.translate(0,.55,0);return g})}
function r3dRockGeo(){return r3dGeo('rock',()=>new THREE.DodecahedronGeometry(.42,0))}
function r3dBushGeo(){return r3dGeo('bush',()=>{const g=new THREE.SphereGeometry(.32,6,5);g.translate(0,.28,0);return g})}
