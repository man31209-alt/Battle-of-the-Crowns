/* ===== v125: map editor pieces (buildings and units placed on your own map) ===== */
/* a piece is [kind 'b'|'u', type, owner (start spot 0-3), x, y]; they are saved with the map and set down when a game starts on it */
const ED_NOB={pier:1,gatev:1,pgatev:1,canal:1,dam:1,tunnel:1,wonder:1,seamine:1,rail:1,station:1,field:1,tc:1,drawbridge:1,moat:1};
const ED_NOU={train:1,atrain:1,railgun:1,king:1,sheep:1,wagon:1,merchant:1,trader:1};
const ED_MAXOBJ=400;
let edOwn=0,edBT='house',edUT='spear';
const edBList=()=>Object.keys(B).filter(k=>!ED_NOB[k]&&B[k].n).sort((a,b)=>B[a].n.localeCompare(B[b].n));
const edUList=()=>Object.keys(U).filter(k=>!ED_NOU[k]&&U[k].n&&!U[k].custom&&!U[k].hero&&k.slice(0,2)!=='h_').sort((a,b)=>U[a].n.localeCompare(U[b].n));
const edObjValid=o=>Array.isArray(o)&&o.length>=5&&(o[0]==='b'?!!B[o[1]]&&!ED_NOB[o[1]]:o[0]==='u'&&!!U[o[1]]&&!ED_NOU[o[1]])&&o[2]>=0&&o[2]<4&&Number.isInteger(o[2])&&Number.isInteger(o[3])&&Number.isInteger(o[4])&&o[3]>=1&&o[4]>=1&&o[3]<W-1&&o[4]<H-1;
const edObjList=()=>(S.edObjs||(S.edObjs=[]));
const edObjW=o=>o[0]==='b'?B[o[1]].w:1,edObjH=o=>o[0]==='b'?B[o[1]].h:1;
function edObjAt(x,y){const L=edObjList();for(let k=L.length-1;k>=0;k--){const o=L[k];if(x>=o[3]&&y>=o[4]&&x<o[3]+edObjW(o)&&y<o[4]+edObjH(o))return k}return -1}
/* why a piece cannot go here ('' = it can) */
function edObjWhy(kind,type,x,y){const w=kind==='b'?B[type].w:1,h=kind==='b'?B[type].h:1;if(x<1||y<1||x+w>W-1||y+h>H-1)return 'Too close to the edge of the map.';
 const d=kind==='b'?B[type]:U[type];let land=0;
 for(let yy=y;yy<y+h;yy++)for(let xx=x;xx<x+w;xx++){const i=yy*W+xx;
  if(kind==='b'){if(d.water){if(ter[i]!==1)return B[type].n+' goes on water, next to the shore.'}else if(ter[i]===1)return B[type].n+' goes on land.';if(ter[i]===4)return 'Not on rock.';if(resT[i])return 'There is a tree or a deposit here. Clear it first.'}
  else{if(d.nav){if(ter[i]!==1&&ter[i]!==2)return U[type].n+' goes on water.'}else if(!d.air){if(ter[i]===1)return U[type].n+' goes on land.';if(ter[i]===4)return 'Not on rock.';if(resT[i])return 'There is a tree or a deposit here. Clear it first.'}}
  for(const s of S.edStarts)if(xx>=s[0]-2&&yy>=s[1]-2&&xx<s[0]+7&&yy<s[1]+7)return 'Too close to a start spot: the town centre goes there.';
  const k=edObjAt(xx,yy);if(k>=0&&(kind==='b'||edObjList()[k][0]==='b'||(edObjList()[k][3]===xx&&edObjList()[k][4]===yy)))return 'Something is already placed here. Use Remove piece first.'}
 if(kind==='b'&&d.water){for(let yy=y-1;yy<=y+h;yy++)for(let xx=x-1;xx<=x+w;xx++){if(xx<0||yy<0||xx>=W||yy>=H)continue;if(ter[yy*W+xx]!==1)land++}if(!land&&!d.deepok)return B[type].n+' must touch the shore.'}
 return ''}
function edObjPaint(cx,cy){const L=edObjList();
 if(edTool==='rub'){const k=edObjAt(cx,cy);if(k>=0)L.splice(k,1);edUI();return}
 const kind=edTool==='bld'?'b':'u',type=kind==='b'?edBT:edUT;if(kind==='b'?!B[type]:!U[type])return;
 const x=kind==='b'?cx-((B[type].w-1)>>1):cx,y=kind==='b'?cy-((B[type].h-1)>>1):cy;
 const why=L.length>=ED_MAXOBJ?'A map holds up to '+ED_MAXOBJ+' placed pieces.':edObjWhy(kind,type,x,y);
 if(why){if(!(edStroke&&edStroke.warned)){toast(why,'bad');if(edStroke)edStroke.warned=1}return}
 L.push([kind,type,edOwn,x,y]);edUI()}
function edObjDraw(){if(!S||!S.editor||!S.edObjs||!S.edObjs.length)return;const L=S.edObjs.filter(edObjValid).sort((a,b)=>(a[3]+a[4]+(a[0]==='b'?edObjW(a)+edObjH(a)-2:0))-(b[3]+b[4]+(b[0]==='b'?edObjW(b)+edObjH(b)-2:0)));
 ctx.save();for(const o of L){const col=PCOL[o[2]]||'#fff';
  if(o[0]==='b'){footprint(ctx,o[3],o[4],edObjW(o),edObjH(o));ctx.fillStyle='rgba(0,0,0,.18)';ctx.fill();ctx.strokeStyle=col;ctx.lineWidth=2;ctx.stroke();let ok=false;
   try{const c=bSprite(o[1],'west',o[2],2,undefined,'english'),p=PJ(o[3],o[4],0);if(c&&c.width){ctx.drawImage(c,p[0]-c.ox,p[1]-c.oy,c.width/(c.sc||1),c.height/(c.sc||1));ok=true}}catch(e){}
   if(!ok){const c=PJ(o[3]+edObjW(o)/2,o[4]+edObjH(o)/2,0);ctx.fillStyle='#fff';ctx.font='700 11px sans-serif';ctx.textAlign='center';ctx.fillText(B[o[1]].n,c[0],c[1])}}
  else{const p=PJ(o[3]+.5,o[4]+.5,0);ctx.beginPath();ctx.ellipse(p[0],p[1],11,5.5,0,0,Math.PI*2);ctx.fillStyle='rgba(0,0,0,.25)';ctx.fill();ctx.strokeStyle=col;ctx.lineWidth=2;ctx.stroke();let ok=false;
   try{const sp=unitSprite({type:o[1],o:o[2],face:1,an:0,id:7,swing:0,carry:0,cd:0,x:o[3]+.5,y:o[4]+.5},'idle');if(sp&&sp.w){ctx.drawImage(sp,p[0]-sp.ox,p[1]-sp.oy,sp.w,sp.h);ok=true}}catch(e){}
   if(!ok){ctx.fillStyle=col;ctx.beginPath();ctx.arc(p[0],p[1]-8,5,0,Math.PI*2);ctx.fill()}}}
 ctx.restore()}
{const _ov=ED_OVERLAY;ED_OVERLAY=function(){_ov();edObjDraw()}}
ED_TOOLS.push(['bld','Building'],['unit','Unit'],['rub','Remove piece']);
{const _ui=edUI;edUI=function(){_ui();const T=$('#edTools');if(!T)return;
 if(edTool==='bld'||edTool==='unit'){const list=edTool==='bld'?edBList():edUList(),cur=edTool==='bld'?edBT:edUT,D=edTool==='bld'?B:U;
  T.insertAdjacentHTML('beforeend',`<div class="edPick"><span>${edTool==='bld'?'Building':'Unit'}:</span><select id="edType">${list.map(k=>`<option value="${k}"${k===cur?' selected':''}>${D[k].n}</option>`).join('')}</select><span>for</span>${[0,1,2,3].map(k=>`<button data-own="${k}" class="${edOwn===k?'on':''}" style="border-color:${PCOL[k]||'#fff'}">Player ${k+1}</button>`).join('')}</div>`);
  $('#edType').onchange=e=>{if(edTool==='bld')edBT=e.target.value;else edUT=e.target.value};T.querySelectorAll('[data-own]').forEach(b=>b.onclick=()=>{edOwn=+b.dataset.own;edUI()})}
 const n=(S.edObjs||[]).length;if(n)$('#edInfo').textContent+=` · ${n} placed piece${n===1?'':'s'}`}}
/* a game starts on the map: set the pieces down for the players that are in it */
function edSpawn(name,np){const d=myMaps()[name];if(!d||!Array.isArray(d.objs))return 0;let n=0;
 for(const o of d.objs.slice(0,ED_MAXOBJ)){if(!edObjValid(o)||o[2]>=np||!P[o[2]])continue;const x=o[3],y=o[4];
  if(o[0]==='b'){const D=B[o[1]];let ok=x+D.w<=W-1&&y+D.h<=H-1;for(let yy=y;yy<y+D.h&&ok;yy++)for(let xx=x;xx<x+D.w;xx++){const i=yy*W+xx;if(block[i]||occ[i]||ter[i]===4||(D.water?ter[i]!==1:ter[i]===1)){ok=false;break}}
   if(!ok)continue;const b=mkBld(o[1],o[2],x,y,true);if(b){b.hp=bMaxHp(b);n++}}
  else{const D=U[o[1]],i=y*W+x;if(D.nav?(ter[i]!==1&&ter[i]!==2):(!D.air&&(ter[i]===1||ter[i]===4||block[i])))continue;const nu=mkUnit(o[1],o[2],x+.5,y+.5);if(nu)nu.edP=1;/* a placed piece: Nomad start leaves it alone */n++}}
 for(const p of P)calcPop(p);return n}

/* --- Escape closes the screen on top (How to play, settings, lists...) --- */
addEventListener('keydown',e=>{if(e.key!=='Escape')return;const open=[...document.querySelectorAll('.screen')].filter(x=>!x.hidden&&x.id!=='title'&&x.id!=='loading');if(!open.length)return;const zi=x=>+getComputedStyle(x).zIndex||0;open.sort((a,c)=>zi(a)-zi(c));let btn=null;for(let k=open.length-1;k>=0&&!btn;k--)btn=open[k].querySelector('button[id$="Close"],button[id$="Back"]');if(btn){btn.click();e.stopPropagation();e.preventDefault()}},true);
/* --- How to play on a computer: the mouse and keyboard section comes first --- */
{const _ho=$('#helpBtn').onclick,fix=()=>{try{if(!matchMedia('(pointer:fine)').matches)return;const dl=document.querySelector('#helpScr dl.help');if(!dl||dl.dataset.desk)return;const dt=[...dl.querySelectorAll('dt')].find(d=>d.textContent==='Desktop');if(!dt)return;const dd=dt.nextElementSibling;dt.textContent='Mouse and keyboard';dl.insertBefore(dd,dl.firstChild);dl.insertBefore(dt,dd);dl.dataset.desk=1;const sub=document.querySelector('#helpScr .sub');if(sub)sub.insertAdjacentHTML('beforeend',' Where this guide says <b>tap</b>, click; <b>tap the ground</b> to command means right-click; Esc closes this guide.')}catch(e){}};fix()}

/* --- a moat piece is finished: nobody is left standing in it, and nobody keeps a route planned through it --- */
function moatClear(b){if(B[b.type].dbr)return;const x=b.x,y=b.y;for(const u of units){if(u.dead||u.gar||u.air||u.nav)continue;
  if((u.x|0)===x&&(u.y|0)===y){let best=null,bd=99;for(let dy=-3;dy<=3;dy++)for(let dx=-3;dx<=3;dx++){if(!dx&&!dy)continue;const xx=x+dx,yy=y+dy;if(xx<1||yy<1||xx>=W-1||yy>=H-1)continue;const i=yy*W+xx;if(block[i]||ter[i]===1||ter[i]===4)continue;const q=Math.hypot(xx+.5-u.x,yy+.5-u.y)+(isEnemy(b.o,u.o)===(Math.hypot(xx+.5-bcx0(b),yy+.5-bcy0(b))<Math.hypot(u.x-bcx0(b),u.y-bcy0(b)))?.6:0);if(q<bd){bd=q;best=[xx+.5,yy+.5]}}if(best){u.x=best[0];u.y=best[1]}u.path=null;u.rp=0}
  else if(u.path&&u.path.some(p=>(p.x|0)===x&&(p.y|0)===y)){u.path=null;u.rp=0}}}
/* which side is 'home' for a moat: its owner's nearest town centre or castle */
function bcx0(b){const t=moatHome(b);return t?t.x+t.w/2:b.x+.5}function bcy0(b){const t=moatHome(b);return t?t.y+t.h/2:b.y+.5}
function moatHome(b){let best=null,bd=1e9;for(const q of blds){if(q.o!==b.o||(q.type!=='tc'&&q.type!=='castle'))continue;const d=Math.hypot(q.x-b.x,q.y-b.y);if(d<bd){bd=d;best=q}}return best}
