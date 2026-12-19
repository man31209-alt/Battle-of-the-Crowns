/* ---------- v137: the natural look (Settings > Look) ----------
   A look modelled on how modern 3D strategy games light a scene: cast shadows (shWrap in p9i_polish.js),
   a quieter ground with dry patches (nat in renderGround) and a warmer colour pass (lookApply). SETS.look: 0 classic, 1 natural. */
{const s0=showSets;showSets=function(){s0();const on=SETS.look===1?1:0;$('#setList').insertAdjacentHTML('beforeend','<h3>Look</h3><div class="seg wrap">'+[[0,'Classic'],[1,'Natural']].map(([v,t])=>`<button data-look="${v}" class="${on===v?'on':''}">${t}</button>`).join('')+'</div><p class="sub">Natural gives buildings, trees and soldiers long shadows from a low sun, quieter ground colours with dry patches, and warmer light. Classic is the look the game has always had.</p>');
  $('#setList').querySelectorAll('[data-look]').forEach(b=>b.onclick=()=>{lookSet(+b.dataset.look);showSets()})};
 const a0=applySets;applySets=function(){a0();lookApply()}}
function lookSet(v){SETS.look=v?1:0;applySets();/* the two looks use different paintings: forget every loaded painting and every sprite made from one */try{for(const k in ARTI)delete ARTI[k];for(const k in GTEX)delete GTEX[k];sprC.clear();uC.clear();aC.clear();artC.clear();if(typeof farmC!=='undefined')farmC.clear();if(typeof PORT!=='undefined')PORT.clear();if(typeof ptexReset==='function')ptexReset();lastSig='';panelDirty=true}catch(e){}try{if(typeof running!=='undefined'&&running&&typeof groundAll==='function')groundAll()}catch(e){}}
try{lookApply()}catch(e){}
