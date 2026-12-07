/* ===================== v131: space =====================
   Other worlds are sealed squares of the one map, set far enough from Earth that nothing can see or shoot across.
   The map is only made larger when the first player reaches the Modern age (spaceEmbed), so an ordinary match is untouched until then.
   S.space = {E, r:[[x,y,size]...] (index = world: 0 Earth, 1 Moon, 2 Mars), view, fl:[flights], st:{per player}, t0}.
   wAt(x,y) -> world of a tile (9 = the void between worlds). Every unit and building stays in the world it is in; only a rocket moves things between them. */
const WORLDS=[{k:'earth',n:'Earth',fly:0},{k:'moon',n:'the Moon',s:64,fly:60,bio:'moon'},{k:'mars',n:'Mars',s:80,fly:180,bio:'mars'}];
const SP_GAP=24,SP_VOID=9;
BIOME.moon={g:[146,146,152],gv:[30,30,32],dirt:[118,118,124],sand:[168,168,174]};BIOME.mars={g:[184,102,68],gv:[38,24,16],dirt:[150,84,60],sand:[204,140,100]};
const spOn=()=>!!(S&&S.space);
let wldA=null,wldFor=null;
function wld(){if(!S||!S.space)return null;if(wldA&&wldA.length===N&&wldFor===S.space)return wldA;wldA=new Uint8Array(N).fill(SP_VOID);wldFor=S.space;S.space.r.forEach((r,k)=>{for(let y=r[1];y<r[1]+r[2];y++)for(let x=r[0];x<r[0]+r[2];x++)wldA[y*W+x]=k});return wldA}
const wAt=(x,y)=>{const a=wld();if(!a)return 0;x|=0;y|=0;return x<0||y<0||x>=W||y>=H?SP_VOID:a[y*W+x]};
const wOf=e=>e.k==='b'?wAt(e.x,e.y):wAt(e.x,e.y);
const wRect=k=>spOn()?S.space.r[k]:[0,0,W];
const wName=k=>WORLDS[k]?WORLDS[k].n:'space';
VR=()=>spOn()?S.space.r[S.space.view|0]||S.space.r[0]:[0,0,W];
/* ---- making the worlds ---- */
function spGenWorld(k,q,seed){/* returns per-tile arrays for a q x q world */const n=q*q,T=new Uint8Array(n),R=new Uint8Array(n),A=new Float32Array(n),r=mulberry(seed+k*7919);
 const blob=(cx,cy,rad,f)=>{for(let y=Math.max(1,cy-rad);y<=Math.min(q-2,cy+rad);y++)for(let x=Math.max(1,cx-rad);x<=Math.min(q-2,cx+rad);x++)if(Math.hypot(x-cx,y-cy)<=rad+r()*.6-.3)f(y*q+x,x,y)};
 /* a rim of rock, so the edge of the world reads as a ridge */for(let i=0;i<q;i++){T[i]=4;T[(q-1)*q+i]=4;T[i*q]=4;T[i*q+q-1]=4}
 /* boulders and crater rims */const rocks=Math.round(n/150);for(let j=0;j<rocks;j++){const cx=3+Math.floor(r()*(q-6)),cy=3+Math.floor(r()*(q-6));if(r()<.35){/* a crater: a broken ring */const rad=2+Math.floor(r()*3),gap=r()*6.283;for(let a=0;a<6.283;a+=.22){let d=Math.abs(a-gap);if(d>3.1416)d=6.283-d;if(d<.9)continue;const x=Math.round(cx+Math.cos(a)*rad),y=Math.round(cy+Math.sin(a)*rad);if(x>1&&y>1&&x<q-2&&y<q-2)T[y*q+x]=4}}else blob(cx,cy,r()<.5?0:1,i=>{T[i]=4})}
 const lode=(rt,cnt,sz)=>{for(let j=0,g=0;j<cnt&&g<cnt*40;g++){const cx=5+Math.floor(r()*(q-10)),cy=5+Math.floor(r()*(q-10));/* not on the middle, where the first landing goes */if(Math.hypot(cx-q/2,cy-q/2)<7)continue;let ok=true;blob(cx,cy,sz+1,i=>{if(R[i])ok=false});if(!ok)continue;blob(cx,cy,sz,i=>{if(T[i]!==0)T[i]=0;R[i]=rt;A[i]=RAMT[rt]});j++}};
 /* a clear landing ground in the middle */blob(q>>1,q>>1,6,i=>{T[i]=0});
 if(k===1)lode(RT.he3,11,1);else{lode(RT.he3,7,1);lode(RT.stone,5,1);lode(RT.gold,4,1);lode(RT.iron,4,1)}
 return {T,R,A}}
/* Lay the match out again on a larger map with the other worlds on it. Done through the save data, so every cache is rebuilt the way a loaded game rebuilds it. */
function spaceEmbed(){if(!S||S.space||S.editor||!running)return false;const E=W,big=Math.max(...WORLDS.map(w=>w.s||0)),W2=E+SP_GAP+big+4;let d;try{d=JSON.parse(JSON.stringify(saveData()))}catch(e){return false}
 const lay=[[0,0,E],[E+SP_GAP,4,WORLDS[1].s],[4,E+SP_GAP,WORLDS[2].s]],n2=W2*W2;
 const grow=(str,fillc)=>{const a=new Array(n2).fill(fillc);for(let y=0;y<E;y++)for(let x=0;x<E;x++)a[y*W2+x]=str[y*E+x];return a};
 const ter2=grow(d.ter,'4'),el2=grow(d.el||'0'.repeat(E*E),'0'),cl2=grow(d.cl||'0'.repeat(E*E),'0'),rt2=grow(d.rt,'0'),tk2=grow(d.tk,'0'),ex2=grow(d.ex,'0'),ra2=new Array(n2).fill(0);for(let y=0;y<E;y++)for(let x=0;x<E;x++)ra2[y*W2+x]=d.ra[y*E+x];
 for(let k=1;k<lay.length;k++){const [x0,y0,q]=lay[k],g=spGenWorld(k,q,(S.seed|0)+131);for(let y=0;y<q;y++)for(let x=0;x<q;x++){const i=(y0+y)*W2+x0+x,j=y*q+x;ter2[i]=String(g.T[j]);rt2[i]=g.R[j].toString(36);ra2[i]=Math.round(g.A[j])}}
 d.ter=ter2.join('');d.el=el2.join('');d.cl=cl2.join('');d.rt=rt2.join('');d.tk=tk2.join('');d.ex=ex2.join('');d.ra=ra2;d.W=d.H=W2;
 d.S.space={E,r:lay,view:0,fl:[],st:{},t0:S.t,nid:1};const keep={sel:sel.slice(),sp:S.speed,paused:typeof paused!=='undefined'?paused:false};
 if(!loadData(d))return false;sel=keep.sel.filter(id=>ents.has(id));lastSig='';panelDirty=true;wldA=null;spGround();return true}
/* the other worlds get their own ground colours: painted as patches after the Earth pass */
let spGr=0;
function spGround(rc){if(!spOn()||spGr)return;spGr=1;const b0=S.biome;try{for(let k=1;k<S.space.r.length;k++){const r=S.space.r[k];let q=[r[0],r[1],r[0]+r[2],r[1]+r[2]];if(rc){q=[Math.max(q[0],rc[0]),Math.max(q[1],rc[1]),Math.min(q[2],rc[2]),Math.min(q[3],rc[3])];if(q[0]>=q[2]||q[1]>=q[3])continue}S.biome=WORLDS[k].bio;rg0(S.seed,q)}}finally{S.biome=b0;spGr=0}}
const rg0=renderGround;renderGround=function(seed,rc){const r=rg0(seed,rc);if(spOn()&&!spGr)spGround(rc);return r};
spMiniCol=i=>{const a=wld(),k=a?a[i]:0;return k===1?[150,150,158]:k===2?[190,108,74]:k===SP_VOID?[6,7,12]:(S.biome==='desert'?[188,164,108]:S.biome==='snow'?[214,220,228]:[96,132,58])};
/* ---- looking at a world ---- */
function spView(k){if(!spOn())return;k=clamp(k|0,0,S.space.r.length-1);if(S.space.view===k)return;const st=S.space.cams||(S.space.cams={});st[S.space.view]={x:cam.x,y:cam.y};S.space.view=k;const c=st[k];if(c){cam.x=c.x;cam.y=c.y;clampCam()}else{const home=spHome(0,k),r=S.space.r[k];if(home)cz0(home.x,home.y);else cz0(r[0]+r[2]/2,r[1]+r[2]/2)}sel=[];lastSig='';panelDirty=true;spBtn()}
/* where a player's things are on a world: his main building there, else any building, else any unit */
function spHome(o,k){let best=null,bs=-1;for(const b of blds){if(b.o!==o||b.dead||wAt(b.x,b.y)!==k)continue;const d=B[b.type],s=(b.type==='tc'||b.type==='castle'||d.hab?3:d.spad?2:1)+(b.built>=1?.5:0);if(s>bs){bs=s;best={x:b.x+b.w/2,y:b.y+b.h/2,b}}}if(best)return best;for(const u of units)if(u.o===o&&!u.dead&&!u.gar&&wAt(u.x,u.y)===k)return {x:u.x,y:u.y};return null}
const cz0=centerOn;centerOn=function(x,y){if(spOn()){const k=wAt(x,y);if(k!==SP_VOID&&k!==S.space.view){const st=S.space.cams||(S.space.cams={});st[S.space.view]={x:cam.x,y:cam.y};S.space.view=k;sel=[];lastSig='';panelDirty=true;spBtn()}}return cz0(x,y)};
/* worlds the player has anything on (Earth always) */
function spWorlds(o){const has=[1];if(!spOn())return has;for(let k=1;k<S.space.r.length;k++)has[k]=0;for(const b of blds)if(b.o===o&&!b.dead){const k=wAt(b.x,b.y);if(k<SP_VOID)has[k]=1}for(const u of units)if(u.o===o&&!u.dead&&!u.gar){const k=wAt(u.x,u.y);if(k<SP_VOID)has[k]=1}return has}
function spBtn(){const el=document.getElementById('worldBtn');if(!el)return;if(!spOn()||S.editor){el.hidden=true;return}const has=spWorlds(0),n=has.filter(Boolean).length;el.hidden=n<2&&S.space.view===0;const v=S.space.view|0;const al=S.space.alert&&S.space.alert.t>S.t-20&&S.space.alert.k!==v;el.textContent=(v===0?'🌍 ':v===1?'🌙 ':'🔴 ')+WORLDS[v].n.replace(/^the /,'')+(al?' ❗':'');el.classList.toggle('alert',!!al)}
function spCycle(){if(!spOn())return;if(S.space.alert&&S.space.alert.t>S.t-20&&S.space.alert.k!==S.space.view){const a=S.space.alert;S.space.alert=null;centerOn(a.x,a.y);return}const has=spWorlds(0);let k=S.space.view|0;for(let i=0;i<has.length;i++){k=(k+1)%has.length;if(has[k])break}spView(k)}
/* ---- keeping the worlds apart ---- */
function spClamp(){const a=wld();if(!a)return;const R=S.space.r;for(const u of units){if(u.dead||u.gar)continue;const k=a[(u.y|0)*W+(u.x|0)];if(u.w0==null||(k!==SP_VOID&&k!==u.w0&&u.wj)){u.w0=k===SP_VOID?0:k;u.wj=0}
  if(k!==u.w0){/* strayed into the void (an aircraft, or a push): back inside its own world, order dropped */const r=R[u.w0]||R[0];u.x=clamp(u.x,r[0]+1.5,r[0]+r[2]-1.5);u.y=clamp(u.y,r[1]+1.5,r[1]+r[2]-1.5);u.task=null;u.path=null;continue}
  const t=u.task;if(!t)continue;let tx=t.x,ty=t.y;if(t.id){const e=ents.get(t.id);if(e){tx=e.k==='b'?e.x+e.w/2:e.x;ty=e.k==='b'?e.y+e.h/2:e.y}}if(tx!=null&&ty!=null&&wAt(tx,ty)!==u.w0){u.task=null;u.path=null}}}
/* nothing is hurt from another world */
{const h0=hit;hit=function(t,d,ao,aid){if(S&&S.space&&aid){const a=ents.get(aid);if(a&&t&&wAt(a.x,a.y)!==wAt(t.x,t.y))return;}return h0(t,d,ao,aid)}}
/* ---- drawing: everything outside the world being looked at is space ---- */
let spStars=null;
function V131DRAW(cull,showAll){if(!spOn())return;const r=VR(),a=PJ(r[0],r[1],0),b=PJ(r[0]+r[2],r[1],0),c=PJ(r[0]+r[2],r[1]+r[2],0),d=PJ(r[0],r[1]+r[2],0);const tl=toWorld(0,0),br=toWorld(VW,VH);const x0=tl.px-50,y0=tl.py-50,x1=br.px+50,y1=br.py+50;
 /* quick out: the whole screen is inside the diamond */const ins=(px,py)=>{const tx=(px/HW+py/HH)/2,ty=(py/HH-px/HW)/2;return tx>=r[0]&&ty>=r[1]&&tx<=r[0]+r[2]&&ty<=r[1]+r[2]};if(ins(x0,y0)&&ins(x1,y0)&&ins(x1,y1)&&ins(x0,y1))return;
 ctx.save();ctx.beginPath();ctx.rect(x0,y0,x1-x0,y1-y0);ctx.moveTo(a[0],a[1]);ctx.lineTo(d[0],d[1]);ctx.lineTo(c[0],c[1]);ctx.lineTo(b[0],b[1]);ctx.closePath();ctx.fillStyle=(S.space.view|0)===0&&!S.space.sky?'#0b1622':'#04050a';ctx.fill('evenodd');
 if((S.space.view|0)>0){ctx.clip('evenodd');if(!spStars){const rr=mulberry(77);spStars=[];for(let i=0;i<260;i++)spStars.push([rr(),rr(),rr()])}ctx.fillStyle='#dfe6ff';for(const s of spStars){const px=x0+s[0]*(x1-x0),py=y0+s[1]*(y1-y0);ctx.globalAlpha=.35+s[2]*.6;ctx.fillRect(px,py,1.2+s[2]*1.4,1.2+s[2]*1.4)}}ctx.restore()}
/* no seasons, weather or night away from Earth */
{const offE=()=>spOn()&&(S.space.view|0)>0;const s0=SEASONTINT;SEASONTINT=function(){if(offE())return;return s0()};const w0=WXFX;WXFX=function(){if(offE())return;return w0()};const n0=NIGHT;NIGHT=function(){if(offE())return;return n0.apply(this,arguments)};const x0=NIGHTX;NIGHTX=function(n){if(offE())return;return x0(n)};const i0=ICE;ICE=function(){if(offE())return;return i0()};const f0=WATERFX;WATERFX=function(){if(offE())return;return f0()};const g0=GROUNDDETAIL;GROUNDDETAIL=function(){if(offE())return;return g0()}}
/* ---- once a second ---- */
function v131Tick(){if(!S||S.editor)return;if(!S.space){/* the worlds come within reach when anyone enters the Modern age */if(S.opts&&S.opts.space&&!S.hb&&!S.demo&&P.some(p=>p.alive!==false&&p.phase>=9)&&S.tick>40){if(spaceEmbed()&&!P[0].ai&&P[0].phase>=9)toast('Space is within reach: build a Launch Pad to send a rocket to the Moon.','good')}return}
 spClamp();spBtn();if(typeof spaceTick==='function')spaceTick()}

{const el=document.getElementById('worldBtn');if(el)el.addEventListener('click',e=>{e.stopPropagation();spCycle()})}
