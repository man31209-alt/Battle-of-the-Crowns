/* ---------- GLB model cache for the 3D renderer ---------- */
const r3dGlb={cache:new Map(),wait:new Map(),ready:0,fail:0};
const R3D_STYLES=['west','norse','east','mid','africa','steppe'];
const R3D_BLDS=['house','tc','castle','barracks','range','stable','smith','market','farmstead','storehouse','tower','dock','wall','gate','temple','wonder','workshop'];
const R3D_MODELS=['oak','pine','gold','stone','iron','berry','fish','galley','fishboat','merchant','fireship','galley_east','galley_mid','villager','infantry','archer','knight','spear','pike','xbow','ram','mangonel','treb','sheep','deer','bear','boar','wolf','chicken','elephant'].concat(
 R3D_STYLES.flatMap(s=>R3D_BLDS.map(b=>b+'_'+s).concat(['infantry_'+s,'villager_'+s]))
);

function r3dGlbUrl(name){return 'art/models/'+name+'.glb'}
function r3dPrepClone(src,owner){
 const root=src.clone(true);
 const col=new THREE.Color(owner!=null&&typeof PCOL!=='undefined'?(PCOL[owner]||'#2f6fe0'):'#2f6fe0');
 root.traverse(o=>{
  if(!o.isMesh)return;
  o.castShadow=true;o.receiveShadow=true;o.frustumCulled=false;
  const mats=Array.isArray(o.material)?o.material:[o.material];
  const next=mats.map(m=>{const c=new THREE.MeshLambertMaterial({color:m.color?m.color.clone():0xffffff,map:m.map||null,transparent:!!m.transparent,alphaTest:m.alphaTest||0,side:m.side||THREE.FrontSide,emissive:m.emissive?m.emissive.clone():0x000000});c.name=m.name;if((m.name||o.name)==='team'){c.color.copy(col)}
   if(c.alphaTest>0||c.transparent||(m.name||'')==='team'){c.side=THREE.DoubleSide;c.depthWrite=true}
   return c});
  o.material=next.length===1?next[0]:next;
  if(o.material.alphaTest>0){
   o.customDepthMaterial=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:o.material.map,alphaTest:o.material.alphaTest,side:THREE.DoubleSide});
  }
 });
 return root}

function r3dLoadOne(name){
 if(r3dGlb.cache.has(name))return Promise.resolve(r3dGlb.cache.get(name));
 if(r3dGlb.wait.has(name))return r3dGlb.wait.get(name);
 const p=new Promise((resolve)=>{
  if(typeof GLTFLoader==='undefined'){resolve(null);return}
  const loader=new GLTFLoader();
  loader.load(r3dGlbUrl(name),g=>{const sc=g.scene||g.scenes[0];r3dGlb.cache.set(name,sc);resolve(sc)},undefined,()=>{r3dGlb.fail++;resolve(null)});
 });
 r3dGlb.wait.set(name,p);return p}

function r3dPreloadGlb(){if(r3dGlb.ready||typeof GLTFLoader==='undefined')return;r3dGlb.ready=1;Promise.all(R3D_MODELS.map(r3dLoadOne)).then(()=>{r3dGlb.ready=2;if(typeof r3dTrees!=='undefined'&&r3dOn()){r3dBuildTrees();r3dBuildProps();r3dBuildWalls();for(const e of r3dEnt.values())r3dSc.remove(e.mesh);r3dEnt.clear()}})}
function r3dGlbReady(name){return r3dGlb.cache.has(name)}
function r3dGlbClone(name,owner){if(!name)return null;const src=r3dGlb.cache.get(name);return src?r3dPrepClone(src,owner):null}

function r3dStyleOf(o,b){const st=(b&&b.x3s)||(P[o]&&P[o].style);return R3D_STYLES.indexOf(st)>=0?st:'west'}
function r3dPhaseOf(o){return P[o]&&P[o].phase||0}
function r3dPick(name){return name&&r3dGlb.cache.has(name)?name:null}
function r3dBldModel(type,o){if(type==='sentry'||type==='btower'||type==='outpost'||type==='coastgun')type='tower';if(type==='gatev'||type==='pgate'||type==='pgatev')type='gate';if(type==='palisade')type='wall';const styled=type+'_'+r3dStyleOf(o);if(r3dPick(styled))return styled;if(r3dPick(type))return type;return r3dPick('generic_'+r3dStyleOf(o))||r3dPick('house_'+r3dStyleOf(o))||'house'}
function r3dBldModelFor(b){const type=b.type;if(type==='sentry'||type==='btower'||type==='outpost'||type==='coastgun')return r3dBldModel('tower',b.o);const styled=(type==='gatev'||type==='pgate'||type==='pgatev'?'gate':type==='palisade'?'wall':type)+'_'+r3dStyleOf(b.o,b);if(r3dPick(styled))return styled;return r3dBldModel(type,b.o)}
function r3dUnitModel(u){const tag=U[u.type]&&U[u.type].tag;const st=r3dStyleOf(u.o);
 if(u.nav||tag==='shp'){if(u.type==='fishboat')return 'fishboat';if(u.type==='merchant'||u.type==='cog')return r3dPick('merchant')||'galley';if(u.type==='fireship'||u.type==='demoship')return r3dPick('fireship')||'galley';if(st==='east'&&r3dPick('galley_east'))return 'galley_east';if((st==='mid'||st==='africa')&&r3dPick('galley_mid'))return 'galley_mid';return 'galley'}
 if(tag==='sie'){if(u.type==='ram'||u.type==='stower')return r3dPick('ram')||'infantry';if(u.type==='treb')return r3dPick('treb')||'mangonel';return r3dPick('mangonel')||'infantry'}
 if(u.type==='elephant'||(U[u.type]&&U[u.type].ele))return r3dPick('elephant')||'knight';
 if(tag==='cav')return 'knight';
 if(u.type==='spear'||u.type==='pikeman'||u.type==='halberd')return r3dPick(u.type==='spear'?'spear':'pike')||'infantry';
 if(u.type==='xbow')return r3dPick('xbow')||'archer';
 if(tag==='arc')return 'archer';
 if(tag==='vil'||tag==='mon'||tag==='trd')return r3dPick('villager_'+st)||'villager';
 return r3dPick('infantry_'+st)||'infantry'}
function r3dAnimModel(a){const t=a.type;if(t==='deer'||t==='bear'||t==='boar'||t==='wolf'||t==='chicken'||t==='sheep')return r3dPick(t)||'sheep';return 'sheep'}
function r3dResModel(t){return t===2?'gold':t===4?'berry':t===5?'fish':t===6?'iron':'stone'}
function r3dLateAge(o){return r3dPhaseOf(o)>=6}
function r3dModernUnit(u){const t=u.type;return r3dLateAge(u.o)||/tank|mbt|jet|heli|biplane|fighter|bomber|ifv|armcar|artillery|howitzer|gatling|rocket|carrier|destroyer|submarine|ironclad|dreadnought|shipline|transport|torpboat|rifleman|musketeer|marine|commando|engineer|sniper|bazooka|spg|aagun|mtank|amtank|motorbike|dozer|drone/.test(t)}
