/* ---------- GLB model cache for the 3D renderer ---------- */
const r3dGlb={cache:new Map(),wait:new Map(),ready:0,fail:0};
const R3D_MODELS=['house','tc','castle','barracks','range','stable','smith','market','farmstead','storehouse','tower','dock','wall','gate','generic','oak','pine','galley','fishboat','villager','infantry','archer','knight','sheep','deer','gold','stone','iron','berry','fish'];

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
function r3dGlbClone(name,owner){const src=r3dGlb.cache.get(name);return src?r3dPrepClone(src,owner):null}

function r3dBldModel(type){if(type==='sentry'||type==='btower'||type==='outpost')return 'tower';if(type==='gatev'||type==='pgate'||type==='pgatev')return 'gate';if(type==='palisade')return 'wall';if(R3D_MODELS.indexOf(type)>=0)return type;return 'generic'}
function r3dUnitModel(u){const tag=U[u.type]&&U[u.type].tag;if(u.nav||tag==='shp')return u.type==='fishboat'?'fishboat':'galley';if(tag==='cav')return 'knight';if(tag==='arc')return 'archer';if(tag==='vil'||tag==='mon'||tag==='trd')return 'villager';return 'infantry'}
function r3dAnimModel(a){return a.type==='deer'?'deer':'sheep'}
function r3dResModel(t){return t===2?'gold':t===4?'berry':t===5?'fish':t===6?'iron':'stone'}
