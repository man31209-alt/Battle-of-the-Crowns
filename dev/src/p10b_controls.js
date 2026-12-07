
/* ---------- phone controls: groups, quick select, alerts, speed ---------- */
function longPress(el,onTap,onLong){let t=0,fired=false;el.addEventListener('pointerdown',e=>{fired=false;clearTimeout(t);t=setTimeout(()=>{fired=true;onLong();if(SETS.vib&&navigator.vibrate)try{navigator.vibrate(15)}catch(_){}},480)});
 const end=()=>clearTimeout(t);el.addEventListener('pointerup',end);el.addEventListener('pointerleave',end);el.addEventListener('pointercancel',end);
 el.addEventListener('click',e=>{e.preventDefault();if(fired){fired=false;return}onTap()})}
function groupIds(g){if(!S.groups)S.groups=[[],[],[]];const ids=S.groups[g].filter(id=>{const e=ents.get(id);return e&&!e.dead&&e.o===0&&!e.gar});S.groups[g]=ids;return ids}
function saveGroup(g){if(!sel.length){toast('Select some units first, then hold a group button to save them');return}if(!S.groups)S.groups=[[],[],[]];S.groups[g]=sel.filter(id=>{const e=ents.get(id);return e&&e.k==='u'&&e.o===0});toast(`Group ${g+1} saved (${S.groups[g].length})`,'good');updGroups()}
function tapGroup(g){const ids=groupIds(g);if(!ids.length){if(sel.length)saveGroup(g);else toast(`Group ${g+1} is empty. Select units, then hold this button to save them.`);return}
 const same=ids.length===sel.length&&ids.every(id=>sel.includes(id));sel=ids.slice();panelDirty=true;lastSig='';
 if(same){let x=0,y=0;for(const id of ids){const e=ents.get(id);x+=e.x;y+=e.y}centerOn(x/ids.length,y/ids.length)}}
/* v129: nine groups. The three buttons show one page of three (1-3, 4-6, 7-9); the small button beside them turns the page. */let grpPage=0;
function updGroups(){if(!S)return;for(let g=0;g<3;g++){const el=document.querySelector(`#groups [data-g="${g}"]`),b=el&&el.querySelector('.badge');if(b){const G=g+grpPage*3,n=groupIds(G).length;b.textContent=n||'';if(el.firstChild&&el.firstChild.nodeType===3)el.firstChild.nodeValue=String(G+1);el.setAttribute('aria-label','Group '+(G+1))}}const pg=document.querySelector('#grpPg');if(pg)pg.textContent=['4-6','7-9','1-3'][grpPage]}
document.querySelectorAll('#groups [data-g]').forEach(b=>{const g=+b.dataset.g;longPress(b,()=>tapGroup(g+grpPage*3),()=>saveGroup(g+grpPage*3))});
{const pg=document.querySelector('#grpPg');if(pg)pg.onclick=()=>{grpPage=(grpPage+1)%3;updGroups()}}
function selectAllIdle(){const idle=units.filter(u=>u.o===0&&ud(u).tag==='vil'&&!u.task&&!u.gar);if(!idle.length){toast('No idle villagers');return}sel=idle.map(u=>u.id);panelDirty=true;lastSig='';toast(`${idle.length} idle villager${idle.length>1?'s':''} selected`)}
{const b=$('#bIdle');b.onclick=null;longPress(b,nextIdle,selectAllIdle)}
{const b=$('#bArmy');const tapA=b.onclick;b.onclick=null;longPress(b,()=>tapA&&tapA.call(b),()=>{const a=units.filter(u=>u.o===0&&isMil(u)&&!u.gar&&!u.task);if(!a.length){toast('No idle soldiers');return}sel=a.map(u=>u.id);panelDirty=true;lastSig='';toast(`${a.length} idle soldier${a.length>1?'s':''} selected`)})}
/* attack alert button */
let lastAtk=null;
function noteAttack(c){lastAtk={x:c.x,y:c.y,t:S.t}}
$('#alertBtn').onclick=()=>{if(lastAtk)centerOn(lastAtk.x,lastAtk.y)};
function updAlert(){const on=!!(lastAtk&&S&&S.t-lastAtk.t<20);const b=$('#alertBtn');if(b.hidden===on)b.hidden=!on}
/* speed and pause */
const SPEEDS=[1,1.5,2,3];
function setSpeedLbl(){$('#spdBtn').textContent=(S?S.speed:1.5)+'×';$('#pauseBtn').classList.toggle('on',paused&&$('#pause').hidden);$('#pausedBar').hidden=!(paused&&$('#pause').hidden&&running)}
$('#spdBtn').onclick=()=>{const i=SPEEDS.indexOf(S.speed);S.speed=SPEEDS[(i+1)%SPEEDS.length];setSpeedLbl();if(typeof setSpeedUI==='function')setSpeedUI();toast('Speed '+S.speed+'×')};
$('#pauseBtn').onclick=()=>{paused=!paused;setSpeedLbl()};
$('#pausedBar').onclick=()=>{paused=false;setSpeedLbl()};
