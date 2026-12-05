/* ---------- third campaign: The Long Shadow (Modern age), built around the v120 units and tools ---------- */
function c3put(type,o,cx,cy,r0,r1){const s=aiSpot(o,type,cx,cy,r0,r1);if(!s)return null;const b=mkBld(type,o,s[0],s[1],true);b.hp=bMaxHp(b);return b}
const CAMP3=[
 {id:'n1',n:'Eyes in the Sky',intro:'The great war is over, but nobody trusts the peace. Across the valley a rival state is fuelling a missile aimed at your capital. You cannot storm the place in time. You can find it, and you can call down fire on it.',
  goal:'Destroy the enemy missile silo within 14 minutes. Send your recon drones to find it, then use the Command Post to call an artillery barrage or air strike on what they see.',outro:'The silo goes up in a column of smoke you can see from the capital. The countdown stops at four minutes.',
  o:{map:'mainland',size:'s',rivals:1,diff:1,peace:0,res:'high',vmode:'conquest',startAge:9},
  setup(){const foe=P[1];foe.ai=null;const tc=blds.find(b=>b.o===0&&b.type==='tc'),ft=blds.find(b=>b.o===1&&b.type==='tc');if(!tc||!ft)return;
   const silo=c3put('silo',1,ft.x+2,ft.y+2,5,10);S.mission.silo=silo?silo.id:0;S.mission.end=14*60;c3put('sam',1,ft.x+2,ft.y+2,4,8);for(let k=0;k<3;k++)c3put('bunker',1,(silo||ft).x+1,(silo||ft).y+1,3,6);
   for(const u of giveUnits(1,['infantry','infantry','infantry','infantry','infantry','infantry','mgun','mgun','bazooka','bazooka'].map(t=>eraType(foe,t)),{x:(silo||ft).x+1,y:(silo||ft).y+4},0))u.stance='def';
   c3put('cmdpost',0,tc.x+2,tc.y+2,4,9);giveUnits(0,['drone','drone'],{x:tc.x+2,y:tc.y-2},0);giveUnits(0,['howitzer','howitzer','infantry','infantry','infantry','infantry','infantry','infantry','sniper','engineer'].map(t=>eraType(P[0],t)),{x:tc.x+2,y:tc.y+6},0);P[0].res.gold+=1600;
   toast('Two recon drones and a Command Post are yours. Send a drone over the enemy town to find the silo.','good')},
  tick(m){if(!blds.some(b=>b.o===0&&b.type==='tc'))return 'Your capital fell.';const s=ents.get(m.silo);if(!s||s.dead)return 'win';if(S.t>=m.end)return 'The missile flew. There was nothing left to defend.';const seen=explored[s.y*W+s.x];
   return [`<b>Ch. 1 · Eyes in the Sky</b> · launch in ${fmt(m.end-S.t)}`,seen?`Silo found. It has ${Math.round(s.hp)} of ${bMaxHp(s)} strength left. Barrage 220 gold, air strike 320 gold.`:'Find the silo: select a drone and send it over the enemy town.']}},
 {id:'n2',n:'Air Cavalry',intro:'The rebels have dug in behind the hills, where no road goes and no tank can follow. The general has a new idea: soldiers who arrive from the sky, with fire in their hands.',
  goal:'Destroy the enemy town. Send soldiers to a transport helicopter to board, fly over the hills and use Set down. Flamethrowers burn out bunkers and towers.',outro:'The helicopters lift out of the smoke with every seat full. A new kind of war has begun.',
  o:{map:'highlands',size:'s',rivals:1,diff:1,peace:4,res:'high',vmode:'conquest',startAge:9},
  setup(){const foe=P[1];if(foe.ai)foe.ai.pers='turtle';const tc=blds.find(b=>b.o===0&&b.type==='tc');if(!tc)return;c3put('cmdpost',0,tc.x+2,tc.y+2,4,9);
   giveUnits(0,['theli','theli'],{x:tc.x+2,y:tc.y-3},0);giveUnits(0,['infantry','infantry','infantry','infantry','infantry','infantry','infantry','infantry','flamer','flamer','flamer','flamer','motorbike','engineer'].map(t=>U[t]?t:eraType(P[0],'infantry')),{x:tc.x+2,y:tc.y+6},0);P[0].res.gold+=600;
   toast('Two transport helicopters wait by your town. Each lifts six soldiers.','good')},
  tick(){return ['<b>Ch. 2 · Air Cavalry</b>','Destroy the enemy town. Tap a helicopter with soldiers selected to board; select it, fly, then Set down.']}},
 {id:'n3',n:'Black Gold',intro:'Engines run the world now, and the wells on land are running dry. The surveyors say there is oil under the sea. Whoever pumps it first will not need to ask anybody for anything.',
  goal:'Within 24 minutes: have 3 oil rigs working and 800 oil in store. Rigs go on open water away from the shore and build themselves. Guard them: the enemy has submarines.',outro:'Three flames burn on the horizon every night now. The tankers come and go, and the fleet never wants for fuel.',
  o:{map:'islands',size:'s',rivals:1,diff:1,peace:3,res:'high',vmode:'conquest',startAge:9,deep:1},
  setup(){const p=P[0];p.res.wood+=900;p.res.gold+=700;p.res.oil=Math.min(p.res.oil||0,100);S.mission.end=24*60;const tc=blds.find(b=>b.o===0&&b.type==='tc'),w=tc&&openShore(tc.x+2,tc.y+2,36);if(w)giveUnits(0,['minesweeper','torpboat','torpboat'],w,1)},
  tick(m){const p=P[0];if(!blds.some(b=>b.o===0&&b.type==='tc'))return 'Your town fell.';const r=blds.filter(b=>b.o===0&&b.type==='oilrig'&&b.built>=1).length,oil=Math.floor(p.res.oil||0);if(r>=3&&oil>=800)return 'win';if(S.t>=m.end)return 'The rival fleet took the oil fields first.';const ck=(ok,t)=>(ok?'✅ ':'▫️ ')+t;
   return [`<b>Ch. 3 · Black Gold</b> · ${fmt(m.end-S.t)} left`,`${ck(r>=3,'Oil rigs '+r+'/3')}  ${ck(oil>=800,'Oil '+oil+'/800')}`]}},
 {id:'n4',n:'The Narrows',intro:'The enemy has closed the strait. The water in front of his harbour is sown with mines and his guns cover every beach. The admiral wants minesweepers in front, a repair ship behind, and tanks that do not need a harbour at all.',
  goal:'Defeat the enemy across the strait. Minesweepers find and clear sea mines; warships can Bombard the shore; amphibious tanks swim across on their own.',outro:'The swimming tanks crawl up the beach between the shell holes, and the harbour falls from the land side.',
  o:{map:'islands',size:'s',rivals:1,diff:1,peace:5,res:'high',vmode:'conquest',startAge:9,deep:1},
  setup(){const tc=blds.find(b=>b.o===0&&b.type==='tc'),ft=blds.find(b=>b.o===1&&b.type==='tc');if(!tc||!ft)return;const cp=coastPoint(bIsle(ft),tc.x,tc.y);let n=0;if(cp)for(let k=0;k<60&&n<12;k++){const s=ai120Sea(1,'seamine',cp.x,cp.y,3,11);if(s){const b=mkBld('seamine',1,s[0],s[1],true);b.hp=bMaxHp(b);n++}}
   if(cp){let g=null;for(let r=1;r<8&&!g;r++)for(let dy=-r;dy<=r&&!g;dy++)for(let dx=-r;dx<=r&&!g;dx++){const x=Math.floor(cp.x)+dx,y=Math.floor(cp.y)+dy;if(canPlace('coastgun',x,y,1,0))g=[x,y]}if(g){const b=mkBld('coastgun',1,g[0],g[1],true);b.hp=bMaxHp(b)}}
   const w=openShore(tc.x+2,tc.y+2,36);if(w)giveUnits(0,['minesweeper','minesweeper','repairship','destroyer','destroyer','cog'],w,1);giveUnits(0,['amtank','amtank','amtank','amtank','amtank','infantry','infantry','infantry','infantry','engineer'].map(t=>U[t]?t:'tank'),{x:tc.x+2,y:tc.y+6},0);
   toast('The strait is mined. Send the minesweepers ahead of everything else.','bad')},
  tick(){const n=blds.filter(b=>b.o===1&&b.type==='seamine').length;return ['<b>Ch. 4 · The Narrows</b>',`Defeat the enemy across the strait. Enemy sea mines left: ${n}. Amphibious tanks cross water by themselves.`]}},
 {id:'n5',n:'The Long Shadow',intro:'Two powers have signed a pact against you. They have closed their markets to your traders, they are reading your signals, and somewhere behind their lines a missile is being fuelled. One old ally still answers your calls. This is the last war, if you win it.',
  goal:'Defeat both enemy powers. They embargo your trade and jam your radio near their armies; your ally fights with you.',outro:'The last jammer falls silent and the radio is full of voices again, all of them asking for terms. The long shadow lifts.',
  o:{map:'highlands',size:'m',rivals:2,allies:1,diff:2,peace:5,res:'high',vmode:'conquest',startAge:9},
  setup(){const v=V(),tc=blds.find(b=>b.o===0&&b.type==='tc');for(const q of P){if(!q.i||!isEnemy(0,q.i))continue;v.embBy[q.i]=1;const ft=blds.find(b=>b.o===q.i&&b.type==='tc');if(!ft)continue;c3put('cipher',q.i,ft.x+2,ft.y+2,4,9);giveUnits(q.i,['jammer'],{x:ft.x+2,y:ft.y+6},0)}
   if(tc){c3put('cmdpost',0,tc.x+2,tc.y+2,4,9);c3put('cipher',0,tc.x+2,tc.y+2,4,9)}toast('Both enemy powers have declared an embargo: your traders earn half as much.','bad')},
  tick(){return ['<b>Ch. 5 · The Long Shadow</b>','Defeat both enemy powers. A Code-breaking Station warns you of their attacks.']}}];
CAMP3.forEach(c=>{const ch=c;MISS.push({id:c.id,camp:1,n:c.n,d:c.goal,start(){startChapter(ch)},tick(){const m=S.mission;const r=ch.tick(m);if(r==='win'){missionWin(ch.outro);return true}if(typeof r==='string'){endGame(false,r);return true}objBar(r[0],r[1]);return false}})});
CAMPS.push({n:'The Long Shadow',sub:'Five Modern-age chapters: drones and call-in strikes, helicopter assault, oil rigs, a mined strait, and a last war against two powers.',c:CAMP3});
const campOf=id=>{for(const C of CAMPS)if(C.c.some(c=>c.id===id))return C.c;return CAMP};
