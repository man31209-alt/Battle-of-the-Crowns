
/* ---------- "What's new": a short card after an update, and from the Help screen ---------- */
// newest first; add an entry (and raise VER) with every release
const VER=99;
const NEWS=[
 [99,'Trains, engineers and the war at sea',['<b>Trains.</b> Build a Railway Station at each end of your track (Economy tab, needs Railways). A Goods Train runs between them by itself and earns gold on every run. Send soldiers inside a station and press Troops to ride them down the line on a troop train with flat wagons of guns and tanks.','<b>Combat Engineers</b> (Barracks, Great War): they find hidden mines, dig them up and cut barbed wire.','<b>Submarines now run submerged.</b> The enemy cannot see one until a destroyer, another submarine or an aircraft is close, or it fires.','<b>Three new missions:</b> The King\'s Road, The Iron Road and Operation Breakwater.','<b>Computer players reach the World War and Modern ages</b> in a normal game: they trade, build factories and run trains when their gold runs out.','<b>Aircraft fly higher</b>, well above the treetops, and are always drawn over trees and roofs.','You can open this list again from Help.']],
 [98,'The computer digs in',['From the Great War on, computer players (Normal and harder) hold manned trenches with barbed wire in front and lay hidden mines on the approach.','They research and build railways.','Siege towers and ladders no longer get over barbed wire.']],
 [97,'Smarter, steadier computer players',['Computer players sell surplus at the market and reach the later ages sooner.','Fixed the last cases of soldiers and villagers freezing in place.','Market prices slowly recover after heavy selling.']]];
function newsShow(since,all){const list=NEWS.filter(n=>all||n[0]>since).slice(0,all?6:3);if(!list.length)return false;
 $('#newsBody').innerHTML=list.map(n=>`<h3>Version ${n[0]}: ${n[1]}</h3><ul>${n[2].map(x=>`<li>${x}</li>`).join('')}</ul>`).join('');$('#newsScr').hidden=false;const c=$('#newsScr .card');if(c)c.scrollTop=0;return true}
$('#newsClose').onclick=()=>{$('#newsScr').hidden=true};$('#newsBtn').onclick=()=>{$('#helpScr').hidden=true;newsShow(0,true)};
// returning players see what changed since the version they last opened; a first-time player is not bothered with it
setTimeout(()=>{try{const seen=+localStorage.getItem('boc-ver')||0;if(seen>=VER)return;const old=seen||localStorage.getItem('boc-ach')||localStorage.getItem('boc-career');localStorage.setItem('boc-ver',VER);
 if(old&&!running&&!$('#title').hidden)newsShow(seen||VER-2)}catch(e){}},700);
