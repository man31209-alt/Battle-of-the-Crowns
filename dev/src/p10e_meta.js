
/* ---------- save slots ---------- */
const SLOTS=[['boc-save2','Autosave'],['boc-slot1','Slot 1'],['boc-slot2','Slot 2'],['boc-slot3','Slot 3']];
function slotMeta(key){try{const s=localStorage.getItem(key);if(!s)return null;const i=s.indexOf('"meta":');if(i<0)return {};const j=s.indexOf('}',i);return JSON.parse(s.slice(i+7,j+1))}catch(e){return null}}
function slotTxt(m){if(!m)return 'Empty';if(!m.civ)return 'Saved game';const d=new Date(m.when||0);return `${m.civ} · ${m.map} · ${m.phase||''} · ${Math.floor((m.t||0)/60)} min · ${d.toLocaleDateString()} ${d.toLocaleTimeString([], {hour:'numeric',minute:'2-digit'})}`}
function showSlots(mode){const list=mode==='save'?SLOTS.slice(1):SLOTS;$('#slotTitle').textContent=mode==='save'?'Save game':'Load game';
 $('#slotList').innerHTML=list.map(([k,n])=>{const m=slotMeta(k);return `<div class="ach ${m?'got':''}"><b>${n}</b><span>${slotTxt(m)}</span><div class="row">${mode==='save'?`<button class="seg1 on" data-sv="${k}">Save here</button>`:m?`<button class="seg1 on" data-ld="${k}">Load</button>`:''}${m&&k!=='boc-save2'?`<button class="seg1" data-del="${k}">Delete</button>`:''}</div></div>`}).join('');
 $('#slotList').querySelectorAll('[data-sv]').forEach(b=>b.onclick=()=>{if(save(b.dataset.sv)){toast('Game saved to '+SLOTS.find(s=>s[0]===b.dataset.sv)[1],'good');showSlots('save')}});
 $('#slotList').querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{try{localStorage.removeItem(b.dataset.del)}catch(e){}showSlots(mode)});
 $('#slotList').querySelectorAll('[data-ld]').forEach(b=>b.onclick=()=>{$('#slotScr').hidden=true;$('#loading').hidden=false;setTimeout(()=>{const ok=load(b.dataset.ld);$('#loading').hidden=true;if(ok){$('#title').hidden=true;$('#pause').hidden=true;beginPlay();toast('Game loaded.','good')}else toast('That save could not be loaded','bad')},30)});
 $('#slotScr').hidden=false}
$('#saveSlotBtn').onclick=()=>showSlots('save');$('#loadBtn').onclick=()=>showSlots('load');$('#slotClose').onclick=()=>{$('#slotScr').hidden=true};
/* ---------- settings ---------- */
const SETS={ui:'normal',hand:'right',gfx:2,vib:1,voice:1,adv:1,msg:'small'};try{Object.assign(SETS,JSON.parse(localStorage.getItem('boc-settings')||'{}'))}catch(e){}
function applySets(){document.body.classList.toggle('bigui',SETS.ui==='big');document.body.classList.toggle('lefty',SETS.hand==='left');document.body.classList.toggle('msgS',SETS.msg!=='big');try{localStorage.setItem('boc-settings',JSON.stringify(SETS))}catch(e){}if(typeof resize==='function')resize()}
function showSets(){const row=(k,opts)=>`<div class="seg wrap">${opts.map(([v,n])=>`<button data-set="${k}:${v}" class="${String(SETS[k])===String(v)?'on':''}">${n}</button>`).join('')}</div>`;
 $('#setList').innerHTML=`<h3>Button size</h3>${row('ui',[['normal','Normal'],['big','Large']])}<h3>Layout</h3>${row('hand',[['right','Right-handed'],['left','Left-handed']])}<h3>Graphics</h3>${row('gfx',[[2,'High'],[1,'Balanced'],[0,'Battery saver']])}<p class="sub">Battery saver lowers resolution and turns off ground detail, smoke, birds and rain.</p><h3>Messages</h3>${row('msg',[['small','Small, in the corner'],['warn','Warnings only'],['off','Off'],['big','Large, centre']])}<p class="sub">Small keeps news in a quiet list at the lower left, off the battlefield. Warnings only hides everything except trouble (attacks, shortages). Off shows nothing while you play; the Under attack button still appears.</p><h3>Vibration</h3>${row('vib',[[1,'On'],[0,'Off']])}<h3>Advisors</h3>${row('adv',[[1,'On'],[0,'Off']])}<h3>Unit voices</h3>${row('voice',[[1,'On'],[0,'Off']])}<p class="sub">Units answer in their civilization's language, using your phone's built-in voices.</p>`;
 $('#setList').insertAdjacentHTML('beforeend',backupRow());backupWire();$('#setList').querySelectorAll('[data-set]').forEach(b=>b.onclick=()=>{const [k,v]=b.dataset.set.split(':');SETS[k]=k==='gfx'||k==='vib'||k==='voice'||k==='adv'?+v:v;applySets();showSets()});$('#setScr').hidden=false}
$('#setBtn').onclick=showSets;$('#setBtn2').onclick=showSets;$('#setClose').onclick=()=>{$('#setScr').hidden=true};applySets();
/* ---------- map editor ---------- */
let edTool='grass',edBrush=1,edDirty=0,edStroke=null;let edMirror=false,edUndo=[];
function edPush(){edUndo.push({ter:ter.slice(),el:elevL.slice(),rt:resT.slice(),ra:resA.slice(),bl:block.slice(),tk:treeK.slice(),cl:cliffM?cliffM.slice():null,st:S.edStarts.map(s=>s.slice())});if(edUndo.length>12)edUndo.shift()}
function edUndoGo(){const u=edUndo.pop();if(!u){toast('Nothing to undo.');return}ter.set(u.ter);elevL.set(u.el);resT.set(u.rt);resA.set(u.ra);block.set(u.bl);treeK.set(u.tk);if(u.cl&&cliffM)cliffM.set(u.cl);S.edStarts=u.st;edDirty=performance.now()-400;edUI()}

const rle=s=>{let o='',i=0;while(i<s.length){let j=i;while(j<s.length&&s[j]===s[i]&&j-i<1295)j++;o+=s[i]+(j-i).toString(36).padStart(2,'0');i=j}return o};
const unrle=s=>{let o='';for(let i=0;i<s.length;i+=3)o+=s[i].repeat(parseInt(s.slice(i+1,i+3),36));return o};
const encA=a=>{let s='';for(let i=0;i<a.length;i++)s+=a[i].toString(36);return s};
function myMaps(){try{return JSON.parse(localStorage.getItem('boc-maps')||'{}')}catch(e){return {}}}
function regMaps(){for(const k of Object.keys(MAPS))if(k.startsWith('custom:'))delete MAPS[k];const mm=myMaps();for(const n in mm)MAPS['custom:'+n]={n:n+' ★',d:'Your own map, made in the editor.',biome:mm[n].biome||'temp'}}
function edSnapshot(){return {v:1,W,biome:S.biome,seed:S.seed,starts:S.edStarts,ter:rle(encA(ter)),el:rle(encA(elevL)),rt:rle(encA(resT))}}
function startEditor(data){$('#title').hidden=true;$('#edScr').hidden=true;const w=data?data.W:SIZES[$('#edSize').dataset.v||'m'];alloc(w,w);
 S={editor:true,t:0,tick:0,nid:1,seed:data?data.seed:Math.floor(Math.random()*1e9),speed:1,diff:1,peace:0,biome:data?data.biome:($('#edBiome').dataset.v||'temp'),opts:{},edStarts:data?data.starts.slice():[],edName:data?data.name:($('#edName').value.trim()||'My map')};
 P=[];units=[];blds=[];animals=[];ents=new Map();projs=[];rubble=[];fx.length=0;
 if(data){const t=unrle(data.ter),e=unrle(data.el),r=unrle(data.rt);for(let i=0;i<N;i++){ter[i]=parseInt(t[i],36);elevL[i]=+e[i];const rt=parseInt(r[i],36);if(rt)edSetRes(i%W,(i/W)|0,rt)}}
 if(!data){const base=$('#edBase')?$('#edBase').dataset.v:'blank';if(base&&base!=='blank'&&MAPS[base]){const bio=S.biome;let st=null;try{st=genMap(S.seed,base,$('#edSize').dataset.v||'m',2)}catch(err){st=null}S.biome=MAPS[base].biome||bio;animals=[];units=[];blds=[];ents=new Map();S.edStarts=Array.isArray(st)?st.slice(0,4).map(s=>[clamp(Math.round((s.x!=null?s.x:s[0])-2),2,W-7),clamp(Math.round((s.y!=null?s.y:s[1])-2),2,H-7)]):[]}}edUndo=[];
 explored.fill(1);vis.fill(1);renderGround(S.seed);cam.z=.6;centerOn(W/2,H/2);running=false;$('#hud').hidden=true;$('#edBar').hidden=false;edUI()}
function edSetRes(x,y,t){const i=y*W+x;if(t===5?ter[i]!==1:(ter[i]===1||ter[i]===4))return;resT[i]=t;resA[i]=RAMT[t];block[i]=1;if(t===1){const h=(i*2654435761)>>>0;treeK[i]=S.biome==='desert'?6+h%3:S.biome==='snow'?9+h%3:h%6}}
function edClearRes(i){resT[i]=0;resA[i]=0;block[i]=0}
function edPaint(w,mir){if(!mir&&(!edStroke||!edStroke.size))edPush();if(edMirror&&!mir&&edTool!=='start')edPaint({x:W-1-Math.floor(w.x)+.5,y:H-1-Math.floor(w.y)+.5},1);const r=edBrush-1,cx=Math.floor(w.x),cy=Math.floor(w.y);
 if(edTool==='start'){const k=S.edStarts.findIndex(s=>Math.abs(s[0]+2-cx)<3&&Math.abs(s[1]+2-cy)<3);if(k>=0)S.edStarts.splice(k,1);else if(S.edStarts.length<4)S.edStarts.push([clamp(cx-2,2,W-7),clamp(cy-2,2,H-7)]);else toast('Up to 4 starting spots. Tap one to remove it.','bad');edUI();return}
 for(let y=cy-r;y<=cy+r;y++)for(let x=cx-r;x<=cx+r;x++){if(x<1||y<1||x>=W-1||y>=H-1||Math.hypot(x-cx,y-cy)>r+.5)continue;const i=y*W+x;if(edStroke){if(edStroke.has(i))continue;edStroke.add(i)}
  if(edTool==='grass'){ter[i]=0;cliffM[i]=0}else if(edTool==='water'){ter[i]=1;edClearRes(i);elevL[i]=0}else if(edTool==='shallow'){ter[i]=2;edClearRes(i)}else if(edTool==='sand'){if(ter[i]!==1)ter[i]=3}else if(edTool==='rock'){ter[i]=4;edClearRes(i)}
  else if(edTool==='forest')edSetRes(x,y,1);else if(edTool==='gold')edSetRes(x,y,2);else if(edTool==='stone')edSetRes(x,y,3);else if(edTool==='berry')edSetRes(x,y,4);else if(edTool==='fish')edSetRes(x,y,5);else if(edTool==='iron')edSetRes(x,y,6);else if(edTool==='erase')edClearRes(i);
  else if(edTool==='up'){if(ter[i]!==1)elevL[i]=Math.min(2,elevL[i]+1)}else if(edTool==='down')elevL[i]=Math.max(0,elevL[i]-1)}
 edDirty=performance.now()}
function edTick(){if(S&&S.editor&&edDirty&&performance.now()-edDirty>350&&!edStroke){edDirty=0;renderGround(S.seed)}}
function ED_OVERLAY(){if(!S||!S.editor)return;ctx.save();if(edStroke&&edStroke.size){ctx.fillStyle='rgba(255,230,120,.25)';for(const i of edStroke){const x=i%W,y=(i/W)|0;footprint(ctx,x,y,1,1);ctx.fill()}}
 S.edStarts.forEach((s,k)=>{footprint(ctx,s[0],s[1],4,4);ctx.fillStyle='rgba(60,140,255,.25)';ctx.fill();ctx.strokeStyle=PCOL[k]||'#fff';ctx.lineWidth=3;ctx.stroke();const c=PJ(s[0]+2,s[1]+2,0);ctx.fillStyle='#fff';ctx.font='900 22px Cinzel,serif';ctx.textAlign='center';ctx.fillText(k+1,c[0],c[1]+8)});ctx.restore()}
const ED_TOOLS=[['grass','Grass'],['water','Water'],['shallow','Shallows'],['sand','Sand'],['rock','Rock'],['forest','Forest'],['gold','Gold'],['stone','Stone'],['berry','Berries'],['fish','Fish'],['iron','Iron'],['erase','Clear'],['up','Hill +'],['down','Hill −'],['start','Start spot']];
function edUI(){$('#edTools').innerHTML=ED_TOOLS.map(([k,n])=>`<button data-t="${k}" class="${edTool===k?'on':''}">${n}</button>`).join('')+`<span class="sep"></span>`+[1,2,3].map(b=>`<button data-b="${b}" class="${edBrush===b?'on':''}">${['Small','Medium','Big'][b-1]}</button>`).join('')+`<span class="sep"></span><button data-mir class="${edMirror?'on':''}">Mirror</button><button data-undo>Undo</button>`;
 $('#edInfo').textContent=`${S.edName} · ${S.edStarts.length}/4 start spots`;$('#edTools').querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{edTool=b.dataset.t;edUI()});$('#edTools').querySelectorAll('[data-b]').forEach(b=>b.onclick=()=>{edBrush=+b.dataset.b;edUI()});$('#edTools').querySelector('[data-mir]').onclick=()=>{edMirror=!edMirror;if(edMirror)toast('Mirror on: everything you paint is copied to the opposite corner, for a fair two-player map.');edUI()};$('#edTools').querySelector('[data-undo]').onclick=edUndoGo}
function edSave(q){if(S.edStarts.length<2){toast('Place at least 2 start spots first.','bad');return false}const mm=myMaps();mm[S.edName]=Object.assign(edSnapshot(),{name:S.edName});try{localStorage.setItem('boc-maps',JSON.stringify(mm))}catch(e){toast('Not enough space to save the map.','bad');return false}regMaps();if(!q)toast('Map saved: '+S.edName,'good');return true}
$('#edSave').onclick=()=>edSave();
$('#edPlay').onclick=()=>{if(!edSave(1))return;SETUP.map='custom:'+S.edName;SETUP.rivals=Math.min(SETUP.rivals,S.edStarts.length-1-(SETUP.allies||0))||1;saveSetup();$('#edBar').hidden=true;startGame()};
$('#edShare').onclick=()=>{if(S.edStarts.length<2){toast('Place at least 2 start spots first.','bad');return}const code='BOC1:'+btoa(unescape(encodeURIComponent(JSON.stringify(Object.assign(edSnapshot(),{name:S.edName})))));
 const done=()=>toast('Map code copied. Paste it to a friend; they import it from Map editor.','good');if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(code).then(done,()=>{prompt('Copy this map code:',code)});else prompt('Copy this map code:',code)};
$('#edExit').onclick=()=>{$('#edBar').hidden=true;showTitle()};
function showEdSetup(){const mm=myMaps();$('#edMaps').innerHTML=Object.keys(mm).length?Object.keys(mm).map(n=>`<div class="ach got"><b>${n}</b><span>${mm[n].W}×${mm[n].W} · ${(mm[n].starts||[]).length} start spots</span><div class="row"><button class="seg1 on" data-ed="${n}">Edit</button><button class="seg1" data-mdel="${n}">Delete</button></div></div>`).join(''):'<p class="sub">No maps yet.</p>';
 $('#edMaps').querySelectorAll('[data-ed]').forEach(b=>b.onclick=()=>startEditor(myMaps()[b.dataset.ed]));$('#edMaps').querySelectorAll('[data-mdel]').forEach(b=>b.onclick=()=>{const m=myMaps();delete m[b.dataset.mdel];try{localStorage.setItem('boc-maps',JSON.stringify(m))}catch(e){}regMaps();showEdSetup()});$('#edScr').hidden=false}
for(const id of ['edSize','edBiome','edBase'])document.querySelectorAll('#'+id+' button').forEach(b=>b.onclick=()=>{document.querySelectorAll('#'+id+' button').forEach(x=>x.classList.remove('on'));b.classList.add('on');$('#'+id).dataset.v=b.dataset.v});
$('#edBtn').onclick=showEdSetup;$('#edNew').onclick=()=>startEditor(null);$('#edClose').onclick=()=>{$('#edScr').hidden=true};
$('#edImport').onclick=()=>{const code=($('#edCode').value||'').trim();try{if(!code.startsWith('BOC1:'))throw 0;const d=JSON.parse(decodeURIComponent(escape(atob(code.slice(5)))));if(!d.ter||!d.W)throw 0;const mm=myMaps();let n=d.name||'Imported map';while(mm[n])n+=' 2';d.name=n;mm[n]=d;localStorage.setItem('boc-maps',JSON.stringify(mm));regMaps();toast('Imported '+n,'good');$('#edCode').value='';showEdSetup()}catch(e){toast('That map code did not work.','bad')}};
/* custom maps in a real game */
function customGen(name,np,seed){const d=myMaps()[name];if(!d)return genMap(seed,'mainland','m',np);alloc(d.W,d.W);S.biome=d.biome||'temp';rnd=mulberry(seed);
 const t=unrle(d.ter),e=unrle(d.el),r=unrle(d.rt);for(let i=0;i<N;i++){ter[i]=parseInt(t[i],36);elevL[i]=+e[i];const rt=parseInt(r[i],36);if(rt)edSetRes(i%W,(i/W)|0,rt)}
 const starts=d.starts.slice(0,np).map(s=>s.slice());while(starts.length<np){let best=null,bd=-1;for(let g=0;g<400;g++){const x=4+Math.floor(rnd()*(W-12)),y=4+Math.floor(rnd()*(H-12));if(ter[y*W+x]===1||ter[y*W+x]===4)continue;const m=Math.min(...starts.map(s=>Math.hypot(s[0]-x,s[1]-y)));if(m>bd){bd=m;best=[x,y]}}starts.push(best||[W/2,H/2])}
 for(const s of starts){for(let y=s[1]-2;y<s[1]+7;y++)for(let x=s[0]-2;x<s[0]+7;x++){if(x<1||y<1||x>=W-1||y>=H-1)continue;const i=y*W+x;if(ter[i]===1||ter[i]===4)ter[i]=0;edClearRes(i)}
  const near=k=>{for(let y=s[1]-10;y<s[1]+14;y++)for(let x=s[0]-10;x<s[0]+14;x++)if(x>0&&y>0&&x<W&&y<H&&resT[y*W+x]===k)return true;return false};
  const clump=(k,n,dist)=>{const a=rnd()*6.283;const cx=Math.round(s[0]+2+Math.cos(a)*dist),cy=Math.round(s[1]+2+Math.sin(a)*dist);for(let j=0;j<n*3&&n>0;j++){const x=cx+Math.floor(rnd()*4)-1,y=cy+Math.floor(rnd()*4)-1;if(x<1||y<1||x>=W-1||y>=H-1||resT[y*W+x])continue;edSetRes(x,y,k);n--}};
  if(!near(4))clump(4,6,8);if(!near(2))clump(2,6,11);if(!near(3))clump(3,5,11);if(!near(1))clump(1,24,13);
  for(let k=0;k<2;k++){const a=rnd()*6.283;mkAnimal('sheep',s[0]+2+Math.cos(a)*6,s[1]+2+Math.sin(a)*6)}}
 for(let k=0;k<Math.round(N/1600);k++){const x=2+Math.floor(rnd()*(W-4)),y=2+Math.floor(rnd()*(H-4));if(ter[y*W+x]!==0||resT[y*W+x])continue;for(let j=0;j<3;j++)mkAnimal('deer',x+rnd()*2,y+rnd()*2)}
 return starts}
regMaps();
/* home menu -> setup screen */
$('#setupBtn').onclick=()=>{$('#setupScr').hidden=false;const c=$('#setupScr .card');if(c)c.scrollTop=0};$('#setupBack').onclick=()=>{$('#setupScr').hidden=true};
$('#newBtn').addEventListener('click',()=>{$('#setupScr').hidden=true});
