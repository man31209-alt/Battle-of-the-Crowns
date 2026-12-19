/* ---------- v137: the natural look (Settings > Look) ----------
   A look modelled on how modern 3D strategy games light a scene: cast shadows (shWrap in p9i_polish.js),
   a quieter ground with dry patches (nat in renderGround) and a warmer colour pass (lookApply). SETS.look: 0 classic, 1 natural. */
{const s0=showSets;showSets=function(){s0();const on=SETS.look===1?1:0;$('#setList').insertAdjacentHTML('beforeend','<h3>Look</h3><div class="seg wrap">'+[[0,'Classic'],[1,'Natural']].map(([v,t])=>`<button data-look="${v}" class="${on===v?'on':''}">${t}</button>`).join('')+'</div><p class="sub">Natural gives buildings, trees and soldiers long shadows from a low sun, quieter ground colours with dry patches, and warmer light. Classic is the look the game has always had.</p>');
  $('#setList').querySelectorAll('[data-look]').forEach(b=>b.onclick=()=>{lookSet(+b.dataset.look);showSets()})};
 const a0=applySets;applySets=function(){a0();lookApply()}}
function lookSet(v){SETS.look=v?1:0;applySets();/* the two looks use different paintings: forget every loaded painting and every sprite made from one */try{for(const k in ARTI)delete ARTI[k];for(const k in GTEX)delete GTEX[k];sprC.clear();uC.clear();aC.clear();artC.clear();if(typeof farmC!=='undefined')farmC.clear();if(typeof PORT!=='undefined')PORT.clear();if(typeof ptexReset==='function')ptexReset();lastSig='';panelDirty=true}catch(e){}/* the other worlds repaint when they are next looked at */try{if(S&&S.space&&typeof spGcv==='function')for(let k=0;k<S.space.r.length;k++)if(k!==(S.space.view|0))spGcv(k).ok=0}catch(e){}try{if(typeof running!=='undefined'&&running&&typeof groundAll==='function')groundAll()}catch(e){}}
try{lookApply()}catch(e){}
/* v137: in the natural look, rocks and cliffs are paintings (e_rock_*, e_cliff_*); the drawn ones stay for the classic look and for the Moon, Mars and Ice Moon */
{const r0=rockSprite,c0=cliffSprite,NR={};
 const natSp=(n,w)=>{const im=artImg(n);if(!im)return null;let o=NR[n];if(!o){const h=Math.round(w*im.height/im.width),pad=7;o=NR[n]=document.createElement('canvas');o.width=w*2;o.height=(h+pad)*2;o.getContext('2d').drawImage(im,0,0,w*2,h*2);o.w=w;o.h=h+pad}return o};
 const onEarth=()=>!(S&&S.space&&(S.space.view|0)>0);
 rockSprite=function(v){if(lookNat()&&onEarth()){const b=S.biome,n=b==='desert'?'e_rock_d'+(v%2):b==='snow'?'e_rock_s'+(v%2):b==='temp'||b==='steppe'?'e_rock_'+(v%4):null,o=n&&natSp(n,n==='e_rock_2'||n==='e_rock_d1'?72:62);if(o)return o}return r0(v)};
 cliffSprite=function(v){if(lookNat()&&onEarth()&&(S.biome==='temp'||S.biome==='steppe')){const o=natSp('e_cliff_'+(v%3),74);if(o)return o}return c0(v)};
}
