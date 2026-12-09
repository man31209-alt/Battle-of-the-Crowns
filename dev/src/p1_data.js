/* Battle of the Crowns v2: a medieval real-time strategy game for phones.
   All original code and art (drawn in code). Game systems inspired by the open-source game 0 A.D.:
   three phases, citizen soldiers, territory, capturing, fields, trade, heroes, ranks and navies. */
'use strict';
(function(){
let W=128,H=128,N=W*H;/* v131: the square of the map being looked at, [x,y,size] (space.js replaces this) */let VR=()=>[0,0,W];let spMiniCol=null;const DT=0.05;
const $=s=>document.querySelector(s);
const cv=$('#game'),ctx=cv.getContext('2d');
let DPR=1,VW=1,VH=1;
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
const R4=['food','wood','stone','gold'];
const PHASE=['Village','Town','City','Kingdom','Renaissance','Imperial','Industrial','Great War','World War','Modern','Robotic'];const PHASE_UP=['town','city','kingdom','renaissance','imperial','industrial','greatwar','worldwar','modern','robotic'];
const PCOL=['#2f6fe0','#d6392b','#3a9a46','#d9a521'];
const PNAME=['You','Red','Green','Gold'];
function mulberry(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
let rnd=Math.random;
const ri=n=>Math.floor(rnd()*n);
const DX=[1,-1,0,0,1,1,-1,-1],DY=[0,0,1,-1,1,-1,1,-1];

/* ---------- civilizations ---------- */
// mods: applied to a player's modifier set at game start. uu = unique unit (trained at the castle), hero = trained at the castle in the City phase.
const CIVS={
 english:{n:'English',style:'west',bonus:'Archers +1 range. Longbowmen outrange everyone.',mods:m=>{m.arcRng+=1},uu:'longbow',hero:'h_english'},
 french:{n:'French',style:'west',bonus:'Cavalry +20% health. Gendarmes crush lines.',mods:m=>{m.hp.cav+=.2},uu:'gendarme',hero:'h_french'},
 germans:{n:'Holy Roman Empire',style:'west',bonus:'Buildings +15% health, towers fire +1 arrow.',mods:m=>{m.bhp+=.15;m.towerArr+=1},uu:'landsknecht',hero:'h_germans'},
 castilians:{n:'Castilians',style:'west',bonus:'Builders work 25% faster.',mods:m=>{m.build+=.25},uu:'jinete',hero:'h_castilians'},
 byzantines:{n:'Byzantines',style:'mid',bonus:'Spearmen and archers cost 20% less.',mods:m=>{m.cost.spear=.8;m.cost.archer=.8},uu:'cataphract',hero:'h_byzantines'},
 saracens:{n:'Saracens',style:'mid',bonus:'Trade carts earn 30% more; better barter prices.',mods:m=>{m.trade+=.3;m.barter=.5},uu:'mameluke',hero:'h_saracens'},
 vikings:{n:'Vikings',style:'norse',bonus:'Soldiers gather 25% faster; ships cost 20% less.',mods:m=>{m.citGather+=.25;m.shipCost=.8},uu:'berserker',hero:'h_vikings'},
 celts:{n:'Celts',style:'norse',bonus:'Woodcutting +15%, infantry move 10% faster.',mods:m=>{m.rate.wood+=.15;m.spd.inf+=.1},uu:'woad',hero:'h_celts'},
 japanese:{n:'Japanese',style:'east',bonus:'Infantry attack 20% faster; fishing +25%.',mods:m=>{m.infRate=.8;m.rate.fish+=.25},uu:'samurai',hero:'h_japanese'},
 chinese:{n:'Chinese',style:'east',bonus:'Start with 3 more villagers; upgrades cost 15% less.',mods:m=>{m.techCost=.85;m.extraVil=3},uu:'chukonu',hero:'h_chinese'},
 mongols:{n:'Mongols',style:'east',bonus:'Cavalry 15% faster; hunting +40%.',mods:m=>{m.spd.cav+=.15;m.rate.hunt+=.4},uu:'mangudai',hero:'h_mongols'},
 scots:{n:'Scots',style:'norse',bonus:'Infantry +15% health; builders work 15% faster.',mods:m=>{m.hp.inf=(m.hp.inf||0)+.15;m.build+=.15},uu:'highlander',hero:'h_scots'},
 poles:{n:'Poles',style:'west',bonus:'Knights cost 15% less; gold mining +15%.',mods:m=>{m.cost.knight=.85;m.rate.gold+=.15},uu:'hussar',hero:'h_poles'},
 rus:{n:'Rus',style:'norse',bonus:'Hunting +30%; woodcutting +10%; buildings +10% health.',mods:m=>{m.rate.hunt+=.3;m.rate.wood+=.1;m.bhp+=.1},uu:'druzhina',hero:'h_rus'},
 ottomans:{n:'Ottomans',style:'mid',bonus:'Siege +25% health; units train 10% faster.',mods:m=>{m.hp.sie=(m.hp.sie||0)+.25;m.train+=.1},uu:'janissary',hero:'h_ottomans'},
 persians:{n:'Persians',style:'mid',bonus:'Fields +15%; cavalry +10% health.',mods:m=>{m.rate.farm+=.15;m.hp.cav+=.1},uu:'savaran',hero:'h_persians'},
 koreans:{n:'Koreans',style:'east',bonus:'Towers reach 2 tiles farther; stone mining +20%.',mods:m=>{m.towerRng=(m.towerRng||0)+2;m.rate.stone+=.2},uu:'hwarang',hero:'h_koreans'},
 malians:{n:'Malians',style:'mid',bonus:'Gold mining +25%; trade carts earn 15% more.',mods:m=>{m.rate.gold+=.25;m.trade+=.15},uu:'gbeto',hero:'h_malians'},
 ethiopians:{n:'Ethiopians',style:'mid',bonus:'Ranged units +1 attack; fields +10%.',mods:m=>{m.atk.p+=1;m.rate.farm+=.1},uu:'shotel',hero:'h_ethiopians'}
};
const CKEYS=Object.keys(CIVS);

/* ---------- units ---------- */
// tag: vil villager, inf infantry, arc ranged foot, cav cavalry, sie siege, shp ship, mon monk, trd trader, her hero
// cit: citizen soldier (can gather and build), look: drawing template
const U={
 villager:{n:'Villager',hp:30,atk:3,at:'m',rng:0,arm:[0,0],spd:1.35,los:5,cost:{food:50},tm:12,ph:0,tag:'vil',rate:1.6,look:'villager',d:'Gathers, builds and repairs.'},
 spear:{n:'Spearman',hp:50,atk:4,at:'m',rng:0,arm:[1,1],spd:1.3,los:5,cost:{food:50,wood:40},tm:12,ph:0,tag:'inf',rate:1.8,bon:{cav:12},cit:1,look:'spear',d:'Citizen soldier. Strong against cavalry. Can gather and build.'},
 archer:{n:'Archer',hp:35,atk:4,at:'p',rng:5,arm:[0,0],spd:1.3,los:7,cost:{food:50,wood:50},tm:12,ph:0,tag:'arc',rate:1.8,bon:{inf:2},cit:1,look:'archer',d:'Citizen soldier. Good against infantry. Can gather and build.'},
 scout:{n:'Scout Rider',hp:70,atk:4,at:'m',rng:0,arm:[1,2],spd:2.2,los:9,cost:{food:100},tm:14,ph:0,tag:'cav',rate:1.6,bon:{arc:4,sie:6},hunter:1,look:'scout',d:'Fast rider. Good against archers and siege. Hunts quickly.'},
 militia:{n:'Swordsman',hp:65,atk:7,at:'m',rng:0,arm:[2,1],spd:1.3,los:5,cost:{food:60,gold:30},tm:14,ph:1,tag:'inf',rate:1.6,bon:{inf:2},cit:1,look:'militia',d:'Citizen soldier. Good against infantry and buildings.'},
 xbow:{n:'Crossbowman',hp:40,atk:6,at:'p',rng:6,arm:[1,1],spd:1.25,los:8,cost:{wood:50,gold:40},tm:14,ph:1,tag:'arc',rate:2.2,bon:{cav:2,inf:2},cit:1,look:'xbow',d:'Citizen soldier. Hits hard, pierces armor.'},
 knight:{n:'Knight',hp:130,atk:11,at:'m',rng:0,arm:[3,3],spd:1.9,los:6,cost:{food:100,gold:80},tm:20,ph:2,tag:'cav',rate:1.8,look:'knight',d:'Heavy cavalry. Strong against archers and infantry.'},
 pikeman:{n:'Pikeman',hp:65,atk:5,at:'m',rng:0,arm:[1,2],spd:1.3,los:5,cost:{food:50,wood:40},tm:12,ph:1,tag:'inf',rate:1.8,bon:{cav:15},cit:1,look:'pikeman',d:'Upgraded spearman. Stops cavalry cold.'},
 halberd:{n:'Halberdier',hp:80,atk:6,at:'m',rng:0,arm:[1,3],spd:1.3,los:5,cost:{food:50,wood:40},tm:12,ph:3,tag:'inf',rate:1.8,bon:{cav:20},cit:1,look:'halberd',d:'Best spearman.'},
 manatarms:{n:'Man-at-Arms',hp:80,atk:9,at:'m',rng:0,arm:[2,2],spd:1.3,los:5,cost:{food:60,gold:30},tm:14,ph:1,tag:'inf',rate:1.6,bon:{inf:3},cit:1,look:'manatarms',d:'Upgraded swordsman.'},
 longsword:{n:'Long Swordsman',hp:100,atk:11,at:'m',rng:0,arm:[3,2],spd:1.3,los:5,cost:{food:60,gold:30},tm:14,ph:2,tag:'inf',rate:1.6,bon:{inf:4},cit:1,look:'longsword',d:'Veteran swordsman.'},
 elitearcher:{n:'Elite Archer',hp:45,atk:5,at:'p',rng:6,arm:[0,1],spd:1.3,los:8,cost:{food:50,wood:50},tm:12,ph:2,tag:'arc',rate:1.7,bon:{inf:3},cit:1,look:'elitearcher',d:'Upgraded archer with more range.'},
 lightcav:{n:'Light Cavalry',hp:95,atk:7,at:'m',rng:0,arm:[1,3],spd:2.3,los:10,cost:{food:100},tm:14,ph:1,tag:'cav',rate:1.5,bon:{arc:5,sie:8},hunter:1,look:'lightcav',d:'Upgraded scout rider.'},
 cavalier:{n:'Cavalier',hp:155,atk:13,at:'m',rng:0,arm:[3,4],spd:1.95,los:6,cost:{food:100,gold:80},tm:20,ph:2,tag:'cav',rate:1.8,look:'cavalier',d:'Upgraded knight.'},
 paladin:{n:'Paladin',hp:185,atk:15,at:'m',rng:0,arm:[4,5],spd:2,los:7,cost:{food:100,gold:80},tm:20,ph:3,tag:'cav',rate:1.8,look:'paladin',d:'The finest knight.'},
 champ:{n:'Champion',hp:100,atk:13,at:'m',rng:0,arm:[3,2],spd:1.3,los:6,cost:{food:80,gold:60},tm:18,ph:2,tag:'inf',rate:1.7,bon:{inf:3},look:'champ',d:'Elite infantry. Cannot gather.'},
 king:{n:'King',hp:300,atk:7,at:'m',rng:0,arm:[3,3],spd:1.15,los:8,cost:{food:1},tm:1,ph:9,tag:'kng',rate:1.5,look:'king',d:'Your King. If he dies, you lose (Regicide).'},
 monk:{n:'Monk',hp:40,atk:0,at:'m',rng:0,arm:[0,0],spd:1.2,los:8,cost:{gold:100},tm:16,ph:1,tag:'mon',rate:1,heal:3,look:'monk',d:'Heals nearby wounded units. Tap a relic to carry it to a monastery for steady gold.'},
 spy:{n:'Spy',hp:45,atk:3,at:'m',rng:0,arm:[0,1],spd:1.5,los:11,cost:{gold:120,food:30},tm:22,ph:1,tag:'spy',rate:1,look:'spy',d:'Hidden from enemy soldiers unless they get very close. Tap an enemy town center, market or castle to steal gold, or any other building to set it on fire (once a minute; the spy is exposed for a while afterwards).'},
 wagon:{n:'Supply Wagon',hp:140,atk:0,at:'m',rng:0,arm:[0,4],spd:1.1,los:6,cost:{food:120,wood:80},tm:20,ph:1,tag:'trd',rate:1,d:'Keeps soldiers within 12 tiles supplied far from home.'},
 train:{n:'Goods Train',hp:750,atk:0,at:'m',rng:0,arm:[5,9],spd:4,los:7,cost:{wood:160,gold:160},tm:26,ph:6,tag:'trd',rate:1,look:'trader',rail:1,d:'Runs by itself between your two farthest stations on a line and earns gold on every run: the longer the line, the more it pays. It cannot leave the track.'},
 trader:{n:'Trade Cart',hp:80,atk:0,at:'m',rng:0,arm:[0,2],spd:1.4,los:6,cost:{food:100,gold:80},tm:16,ph:1,tag:'trd',rate:1,look:'trader',d:'Carries goods between two of your markets for gold.'},
 ram:{n:'Battering Ram',hp:260,atk:2,at:'m',rng:0,arm:[-3,150],spd:.8,los:4,cost:{wood:250,gold:100},tm:26,ph:1,tag:'sie',rate:3,bon:{bld:130},look:'ram',d:'Smashes buildings. Weak to melee.'},
 mangonel:{n:'Mangonel',hp:120,atk:14,at:'p',rng:8,arm:[0,10],spd:.75,los:9,cost:{wood:250,gold:150},tm:28,ph:2,tag:'sie',rate:5,bon:{bld:30},splash:1.2,look:'mangonel',d:'Hurls stones that hit groups of units.'},
 stower:{n:'Siege Tower',hp:320,atk:0,at:'m',rng:0,arm:[1,10],spd:.7,los:6,cost:{wood:260,gold:60},tm:32,ph:2,tag:'sie',rate:1,d:'Tap an enemy wall: the tower rolls up and docks, and your soldiers can climb over that stretch of wall.'},
 treb:{n:'Trebuchet',hp:180,atk:2,at:'p',rng:12,arm:[1,150],spd:.65,los:12,cost:{wood:300,gold:250},tm:34,ph:2,tag:'sie',rate:8,bon:{bld:260},look:'treb',d:'Huge range. Destroys walls and castles.'},
 sheep:{n:'Sheep',hp:10,atk:0,at:'m',rng:0,arm:[0,0],spd:.8,los:3,cost:{food:50},tm:8,ph:0,tag:'ani',rate:1,look:'sheep',d:'Fattened at the corral. Hunt it for 100 food.'},
 fishboat:{n:'Fishing Boat',hp:80,atk:0,at:'m',rng:0,arm:[0,2],spd:1.6,los:7,cost:{wood:80},tm:14,ph:0,tag:'shp',rate:1,nav:1,look:'fishboat',d:'Catches fish and brings it to the dock.'},
 merchant:{n:'Merchant Ship',hp:180,atk:0,at:'m',rng:0,arm:[1,3],spd:1.7,los:6,cost:{wood:110,gold:60},tm:20,ph:1,tag:'shp',rate:1,nav:1,look:'cog',d:'Sails on its own between your dock and the farthest other dock, yours or an ally’s, for gold. Allied docks pay 40% more.'},
 cog:{n:'Transport Cog',hp:220,atk:0,at:'m',rng:0,arm:[1,4],spd:1.6,los:7,cost:{wood:125},tm:18,ph:0,tag:'shp',rate:1,nav:1,cap:10,look:'cog',d:'Carries up to 10 land units. Select land units and tap the cog to board; select the cog and tap the shore to land them.'},
 fireship:{n:'Fire Ship',hp:170,atk:3,at:'p',rng:2.5,arm:[0,3],spd:1.8,los:7,cost:{wood:90,gold:40},tm:18,ph:1,tag:'shp',rate:.45,bon:{shp:7},nav:1,look:'fireship',d:'Sprays fire at close range. Burns other ships fast.'},
 demoship:{n:'Demolition Ship',hp:70,atk:140,at:'m',rng:0,arm:[0,2],spd:2,los:6,cost:{wood:70,gold:50},tm:14,ph:1,tag:'shp',rate:1,demo:1,nav:1,look:'demoship',d:'Rams a ship or shore building and blows up, hurting everything close by.'},
 galley:{n:'War Galley',hp:220,atk:7,at:'p',rng:7,arm:[1,3],spd:1.7,los:9,cost:{wood:160,gold:60},tm:20,ph:1,tag:'shp',rate:2,bon:{shp:4,bld:6},nav:1,look:'galley',d:'Warship with archers. Rules the water.'},
 // Renaissance (about 1450-1600): the first guns, beside pikes and plate
 arquebus:{n:'Arquebusier',hp:55,atk:17,at:'p',rng:6,arm:[1,2],spd:1.2,los:8,cost:{food:60,gold:55},tm:18,ph:4,tag:'arc',rate:3.6,bon:{inf:3,cav:3},gun:1,look:'arquebus',d:'Fires a matchlock gun. Slow to reload, but each shot hits far harder than an arrow.'},
 bombard:{n:'Bombard',hp:160,atk:30,at:'p',rng:11,arm:[1,150],spd:.6,los:12,cost:{wood:250,gold:300},tm:38,ph:4,tag:'sie',rate:7,bon:{bld:230},splash:.9,gun:2,look:'bombard',d:'An early cannon. Batters walls and buildings from far away. Helpless up close.'},
 carrack:{n:'Carrack',hp:380,atk:14,at:'p',rng:8,arm:[2,5],spd:1.6,los:10,cost:{wood:260,gold:140},tm:30,ph:4,tag:'shp',rate:3,bon:{shp:10,bld:20},nav:1,gun:2,look:'carrack',d:'A tall sailing warship with guns on deck. Outfights galleys.'},
 // Imperial (about 1600-1780): flintlock muskets with bayonets replace the pike; field guns, dragoons, ships of the line
 musketeer:{n:'Musketeer',hp:70,atk:20,at:'p',rng:7,arm:[2,2],spd:1.25,los:9,cost:{food:65,gold:60},tm:18,ph:5,tag:'arc',rate:2.8,bon:{inf:3,cav:9},gun:1,look:'musketeer',d:'Flintlock musket with a bayonet: shoots like a gunner and holds off cavalry like a pikeman.'},
 dragoon:{n:'Dragoon',hp:135,atk:15,at:'p',rng:4,arm:[2,3],spd:2,los:9,cost:{food:110,gold:90},tm:22,ph:5,tag:'cav',rate:2.6,bon:{arc:4,sie:8},gun:1,look:'dragoon',d:'Mounted soldier with a carbine. Rides fast, shoots from the saddle, hunts down gunners and cannon.'},
 fieldgun:{n:'Field Gun',hp:150,atk:38,at:'p',rng:10,arm:[1,120],spd:.85,los:11,cost:{wood:200,gold:260},tm:32,ph:5,tag:'sie',rate:5,bon:{bld:90,inf:8,arc:8},splash:1.2,gun:2,look:'bombard',d:'A light bronze cannon that keeps up with the army. Tears holes in massed soldiers.'},
 shipline:{n:'Ship of the Line',hp:620,atk:20,at:'p',rng:9,arm:[3,6],spd:1.5,los:11,cost:{wood:420,gold:260},tm:40,ph:5,tag:'shp',rate:3,multi:2,bon:{shp:12,bld:25},nav:1,gun:2,look:'carrack',d:'Two decks of guns firing broadsides. Rules the sea.'},
 // Industrial (about 1780-1900): rifles, steam and iron
 rifleman:{n:'Rifleman',hp:85,atk:26,at:'p',rng:9,arm:[2,3],spd:1.3,los:10,cost:{food:70,gold:65},tm:18,ph:6,tag:'arc',rate:2.2,bon:{inf:3,cav:9},gun:1,look:'musketeer',d:'A rifled barrel shoots farther and straighter than any musket, and reloads faster.'},
 cuirassier:{n:'Cuirassier',hp:230,atk:19,at:'m',rng:0,arm:[5,6],spd:2,los:7,cost:{food:120,gold:110},tm:22,ph:6,tag:'cav',rate:1.7,look:'paladin',d:'Heavy cavalry in a steel breastplate. The last great horsemen: they ride down guns and gunners.'},
 artillery:{n:'Rifled Artillery',hp:170,atk:55,at:'p',rng:13,arm:[1,120],spd:.8,los:13,cost:{wood:220,gold:320},tm:36,ph:6,tag:'sie',rate:5.5,bon:{bld:200,inf:8,arc:8},splash:1.4,gun:2,look:'bombard',d:'Breech-loading steel guns that outrange everything and flatten walls and soldiers alike.'},
 gatling:{n:'Gatling Gun',hp:140,atk:8,at:'p',rng:7,arm:[1,20],spd:.85,los:9,cost:{wood:150,gold:280},tm:30,ph:6,tag:'sie',rate:.45,bon:{inf:2,arc:2,cav:2},gun:1,look:'bombard',d:'A hand-cranked gun that pours out bullets. Mows down soldiers in the open; useless against walls.'},
 ironclad:{n:'Ironclad',hp:900,atk:32,at:'p',rng:10,arm:[6,12],spd:1.55,los:11,cost:{wood:300,gold:420},tm:44,ph:6,tag:'shp',rate:3.5,bon:{shp:18,bld:35},nav:1,gun:2,look:'carrack',d:'A steam warship plated in iron. Wooden ships can barely scratch it.'},
 // Great War (about 1900-1925): machine guns, tanks, aircraft and dreadnoughts
 infantry:{n:'Infantryman',hp:105,atk:32,at:'p',rng:10,arm:[2,4],spd:1.3,los:11,cost:{food:75,gold:70},tm:18,ph:7,tag:'arc',rate:1.9,bon:{inf:3,cav:10},gun:1,look:'musketeer',d:'A soldier with a bolt-action rifle and a steel helmet. Fast, accurate fire at long range.'},
 mgun:{n:'Machine Gun',hp:170,atk:10,at:'p',rng:8,arm:[2,25],spd:.85,los:10,cost:{wood:150,gold:320},tm:30,ph:7,tag:'sie',rate:.3,bon:{inf:3,arc:3,cav:3},gun:1,look:'bombard',d:'Pins down what it hits: enemies under fire move slowly.'},
 spg:{n:'Self-Propelled Gun',hp:420,atk:85,at:'p',rng:16,arm:[4,140],spd:1.25,los:16,cost:{wood:300,gold:440},tm:40,ph:8,tag:'sie',rate:6,bon:{bld:250,inf:11,arc:11},gun:2,d:'Artillery on tracks: keeps up with the tanks.'},
 howitzer:{n:'Howitzer',hp:200,atk:75,at:'p',rng:15,arm:[1,120],spd:.75,los:15,cost:{wood:260,gold:380},tm:38,ph:7,tag:'sie',rate:6,bon:{bld:240,inf:10,arc:10},splash:1.8,gun:2,look:'bombard',d:'A heavy gun that lobs huge shells over a great distance. Flattens buildings and anything standing close together.'},
 tank:{n:'Tank',hp:520,atk:30,at:'p',rng:5,arm:[9,30],spd:1.25,los:8,cost:{wood:200,gold:450},tm:40,ph:7,tag:'sie',rate:2.4,bon:{bld:40,inf:4,arc:4},splash:.6,gun:2,look:'bombard',d:'An armoured machine on tracks. Bullets and arrows bounce off it; it rolls up to walls and guns and smashes them. Built at the Factory.'},
 biplane:{n:'Biplane',hp:130,atk:14,at:'p',rng:3,arm:[0,4],spd:3.2,los:13,cost:{wood:150,gold:300},tm:30,ph:7,tag:'shp',rate:1,bon:{inf:3,arc:3,sie:8,shp:8,air:8},nav:1,air:1,gun:1,look:'galley',d:'Flies over land, sea, walls and forest. Scouts far and strafes soldiers, guns and ships. Only guns, archers, towers and other aircraft can hit it; cannons and swords cannot.'},
 dreadnought:{n:'Dreadnought',hp:1500,atk:48,at:'p',rng:12,arm:[9,16],spd:1.5,los:13,cost:{wood:400,gold:650},tm:55,ph:7,tag:'shp',rate:3.5,multi:2,bon:{shp:22,bld:45},nav:1,gun:2,look:'carrack',d:'An all-big-gun steel battleship. Rules the sea and shells the shore from far away, but it cannot hit aircraft.'},
 // World War (about 1935-1950): fast tanks, fighters, bombers, submarines and radar
 smg:{n:'Assault Trooper',hp:130,atk:17,at:'p',rng:8,arm:[3,5],spd:1.4,los:11,cost:{food:80,gold:75},tm:18,ph:8,tag:'arc',rate:.8,bon:{inf:3,cav:8},gun:1,look:'musketeer',d:'A soldier with a submachine gun: a storm of bullets at medium range.'},
 mtank:{n:'Medium Tank',hp:820,atk:52,at:'p',rng:7,arm:[13,40],spd:1.75,los:9,cost:{wood:220,gold:520},tm:42,ph:8,tag:'sie',rate:2.2,bon:{bld:60,sie:25,inf:4,arc:4},splash:.7,gun:2,look:'bombard',d:'Fast, well armoured and armed with a long gun in a turning turret. The backbone of a modern army.'},
 aagun:{n:'Anti-Aircraft Gun',hp:190,atk:6,at:'p',rng:11,arm:[2,25],spd:.8,los:13,cost:{wood:160,gold:260},tm:28,ph:8,tag:'sie',rate:.7,bon:{shp:30,air:30},gun:1,look:'bombard',d:'Fills the sky with shells. Deadly to aircraft (and to ships that come too close); weak against everything else.'},
 fighter:{n:'Fighter',hp:230,atk:22,at:'p',rng:3.5,arm:[1,6],spd:4.2,los:14,cost:{wood:160,gold:360},tm:30,ph:8,tag:'shp',rate:.8,bon:{inf:3,arc:3,sie:8,shp:12,air:12},nav:1,air:1,gun:1,look:'galley',d:'A fast monoplane. Sweeps enemy aircraft from the sky and strafes soldiers and guns.'},
 transport:{n:'Transport Plane',hp:440,atk:6,at:'p',rng:3,arm:[1,8],spd:2.9,los:12,cost:{wood:220,gold:380},tm:36,ph:8,tag:'shp',rate:1.2,nav:1,air:1,gun:1,look:'galley',d:'Carries paratroopers. Fly it over the enemy and use Paradrop to land five soldiers behind their lines.'},
 bomber:{n:'Bomber',hp:380,atk:85,at:'p',rng:1.5,arm:[1,8],spd:2.7,los:12,cost:{wood:250,gold:520},tm:44,ph:8,tag:'shp',rate:5,bon:{bld:260,sie:30},splash:1.6,nav:1,air:1,gun:2,look:'galley',d:'Flies over the walls and drops heavy bombs on buildings and armies. It cannot fight other aircraft: escort it with fighters.'},
 torpboat:{n:'Torpedo Boat',hp:300,atk:26,at:'p',rng:5,arm:[2,8],spd:2.7,los:9,cost:{wood:150,gold:130},tm:22,ph:7,tag:'shp',rate:2.6,bon:{shp:95},nav:1,gun:2,look:'galley',d:'Small, cheap and very fast. Its torpedoes tear open battleships and carriers many times its size, but it is thin-skinned and nearly useless against the shore.'},
 submarine:{n:'Submarine',hp:420,atk:55,at:'p',rng:6,arm:[3,12],spd:1.7,los:9,cost:{wood:260,gold:380},tm:36,ph:8,tag:'shp',rate:4,bon:{shp:150},nav:1,gun:2,look:'galley',sonar:1,d:'Runs submerged: the enemy cannot see it until a destroyer, another submarine, an aircraft or a shore tower is close, or it fires. Its torpedoes sink even a dreadnought; almost harmless against the shore.'},
 // Modern (about 1950 to today): jets, helicopters, missiles and main battle tanks
 marine:{n:'Modern Infantry',hp:165,atk:22,at:'p',rng:9,arm:[4,8],spd:1.45,los:12,cost:{food:90,gold:85},tm:18,ph:9,tag:'arc',rate:.7,bon:{inf:3,cav:8},gun:1,look:'musketeer',d:'A professional soldier with an assault rifle and body armour.'},
 mbt:{n:'Main Battle Tank',hp:1250,atk:82,at:'p',rng:8,arm:[17,55],spd:1.95,los:10,cost:{wood:250,gold:650},tm:44,ph:9,tag:'sie',rate:2.1,bon:{bld:80,sie:40,inf:4,arc:4},splash:.8,gun:2,look:'bombard',d:'Composite armour, a huge gun and a powerful engine: the master of the modern battlefield.'},
 rocket:{n:'Rocket Artillery',hp:240,atk:95,at:'p',rng:18,arm:[2,90],spd:1.3,los:18,cost:{wood:300,gold:480},tm:40,ph:9,tag:'sie',rate:6.5,bon:{bld:260,inf:12,arc:12},splash:2.2,gun:2,look:'bombard',d:'A truck that fires a salvo of rockets across the map. Devastating to buildings and massed troops; helpless up close.'},
 jet:{n:'Jet Fighter',hp:330,atk:40,at:'p',rng:5,arm:[2,8],spd:5.6,los:16,cost:{wood:180,gold:480},tm:32,ph:9,tag:'shp',rate:.9,bon:{inf:3,arc:3,sie:10,shp:18,air:18},nav:1,air:1,gun:1,look:'galley',d:'Faster than anything else in the game. Rules the sky and strikes targets on the ground.'},
 heli:{n:'Attack Helicopter',hp:430,atk:15,at:'p',rng:5,arm:[2,10],spd:3,los:13,cost:{wood:200,gold:460},tm:36,ph:9,tag:'shp',rate:.45,bon:{sie:16,inf:3,arc:3},nav:1,air:1,gun:1,look:'galley',d:'Hovers over the battlefield hunting tanks and guns with rockets and a chin cannon.'},
 carrier:{n:'Aircraft Carrier',hp:1700,atk:9,at:'p',rng:7,arm:[6,12],spd:1.5,los:16,cost:{wood:500,gold:800},tm:70,ph:8,tag:'shp',rate:1.2,bon:{shp:4,air:4},nav:1,gun:1,d:'A floating airfield. Launches its own fighters and bombers at sea (buttons on the ship); weak in a gun fight, so escort it.'},
 destroyer:{n:'Missile Destroyer',hp:1300,atk:44,at:'p',rng:13,arm:[7,14],spd:1.9,los:15,cost:{wood:380,gold:620},tm:48,ph:9,tag:'shp',rate:2.2,bon:{shp:30,bld:30,air:15},nav:1,gun:1,look:'carrack',sonar:1,d:'A fast warship armed with guided missiles: it sinks ships, shells the shore and shoots down aircraft. Its sonar finds submarines 7 tiles away.'},
 // units that only exist because the world moved on (see ERA_* below)
 armcar:{n:'Armoured Car',hp:270,atk:9,at:'p',rng:6,arm:[5,18],spd:2.8,los:11,cost:{wood:120,gold:220},tm:26,ph:7,tag:'sie',rate:.4,bon:{inf:2,arc:2},gun:1,look:'bombard',d:'A fast armoured car with a machine gun. It took over from the cavalry: scouting, raiding and running down infantry.'},
 ifv:{n:'Infantry Fighting Vehicle',hp:540,atk:17,at:'p',rng:7,arm:[9,30],spd:2.6,los:12,cost:{wood:160,gold:340},tm:30,ph:9,tag:'sie',rate:.35,bon:{inf:3,arc:3,sie:4},gun:1,look:'bombard',d:'A tracked armoured vehicle with an autocannon: fast, tough, and it can shoot at aircraft.'},
 sniper:{n:'Sniper',hp:70,atk:60,at:'p',rng:13,arm:[0,2],spd:1.2,los:15,cost:{food:90,gold:110},tm:24,ph:7,tag:'arc',rate:4.5,bon:{inf:25,arc:25},gun:1,look:'musketeer',d:'Camouflaged: enemies cannot see a sniper that stands still unless they come within 3 tiles. Firing gives the position away for a moment.'},
 bazooka:{n:'Anti-Tank Team',hp:115,atk:36,at:'p',rng:7,arm:[2,4],spd:1.25,los:10,cost:{food:80,gold:120},tm:22,ph:8,tag:'arc',rate:3.2,bon:{sie:95,bld:30},gun:2,look:'musketeer',d:'Tank hunters. Dig in to hold a spot: tougher and deadlier, but cannot move.'},
 atrain:{n:'Armoured Train',hp:1100,atk:34,at:'p',rng:8,arm:[9,16],spd:2.6,los:11,cost:{wood:320,gold:380},tm:46,ph:7,tag:'sie',rate:1.5,bon:{bld:20,sie:15},splash:.8,gun:2,look:'bombard',rail:1,rfree:1,d:'A steel-plated engine with gun wagons. Tap anywhere and it steams to the nearest point on your track, shelling every enemy within reach on the way. It cannot leave the rails.'},
 railgun:{n:'Railway Gun',hp:600,atk:150,at:'p',rng:22,arm:[3,60],spd:1.7,los:12,cost:{wood:450,gold:650},tm:70,ph:7,tag:'sie',rate:9,bon:{bld:420},splash:2.2,gun:2,look:'bombard',rail:1,rfree:1,minR:6,still:1,d:'The biggest gun of all, so heavy it only moves on rails. It must stand still to fire, cannot hit anything closer than 6 tiles, and flattens buildings from 22 tiles away.'},
 engineer:{n:'Combat Engineer',hp:95,atk:15,at:'p',rng:6,arm:[2,3],spd:1.3,los:10,cost:{food:70,gold:75},tm:20,ph:7,tag:'arc',rate:2.6,bon:{inf:2},gun:1,look:'musketeer',eng:1,d:'Finds buried mines within 5 tiles and digs them up: mines never go off under an engineer. Cuts barbed wire in moments. Send him ahead of the troops.'},
 commando:{n:'Commando',hp:230,atk:20,at:'p',rng:9,arm:[4,8],spd:1.7,los:13,cost:{food:150,gold:200},tm:30,ph:8,tag:'arc',rate:.55,bon:{inf:4,arc:4,bld:15},gun:1,look:'musketeer',d:'Elite raider. Demolition charge blows a hole in a building next to him.'},
 // unique units
 longbow:{n:'Longbowman',hp:40,atk:6,at:'p',rng:7,arm:[0,1],spd:1.3,los:9,cost:{wood:60,gold:40},tm:14,ph:1,tag:'arc',rate:2,bon:{inf:3},look:'longbow',uu:1,d:'English unique archer with great range.'},
 gendarme:{n:'Gendarme',hp:150,atk:13,at:'m',rng:0,arm:[4,4],spd:1.8,los:6,cost:{food:110,gold:90},tm:20,ph:1,tag:'cav',rate:1.9,look:'gendarme',uu:1,d:'French unique armored cavalry.'},
 landsknecht:{n:'Landsknecht',hp:95,atk:14,at:'m',rng:0,arm:[1,1],spd:1.35,los:6,cost:{food:80,gold:50},tm:16,ph:1,tag:'inf',rate:2,bon:{inf:4,cav:4},look:'landsknecht',uu:1,d:'Two-handed sword mercenary.'},
 jinete:{n:'Jinete',hp:80,atk:5,at:'p',rng:4,arm:[1,2],spd:2.2,los:8,cost:{food:90,wood:40},tm:16,ph:1,tag:'cav',rate:1.8,bon:{cav:3},look:'jinete',uu:1,d:'Castilian javelin rider.'},
 cataphract:{n:'Cataphract',hp:140,atk:11,at:'m',rng:0,arm:[4,3],spd:1.7,los:6,cost:{food:110,gold:90},tm:20,ph:1,tag:'cav',rate:1.8,bon:{inf:5},look:'cataphract',uu:1,d:'Byzantine armored cavalry that tramples infantry.'},
 mameluke:{n:'Camel Rider',hp:110,atk:9,at:'m',rng:0,arm:[1,2],spd:2,los:6,cost:{food:90,gold:60},tm:18,ph:1,tag:'cav',rate:1.8,bon:{cav:9},look:'mameluke',uu:1,d:'Saracen camel rider. Horses fear it.'},
 berserker:{n:'Berserker',hp:85,atk:11,at:'m',rng:0,arm:[1,1],spd:1.45,los:6,cost:{food:70,gold:40},tm:15,ph:1,tag:'inf',rate:1.6,regen:1,look:'berserker',uu:1,d:'Viking warrior that heals over time.'},
 woad:{n:'Woad Raider',hp:80,atk:10,at:'m',rng:0,arm:[0,1],spd:1.75,los:6,cost:{food:65,gold:35},tm:14,ph:1,tag:'inf',rate:1.5,look:'woad',uu:1,d:'Fast Celtic raider.'},
 samurai:{n:'Samurai',hp:90,atk:12,at:'m',rng:0,arm:[2,1],spd:1.4,los:6,cost:{food:70,gold:50},tm:15,ph:1,tag:'inf',rate:1.4,bon:{inf:4},look:'samurai',uu:1,d:'Japanese swordsman with lightning strikes.'},
 chukonu:{n:'Chu Ko Nu',hp:45,atk:4,at:'p',rng:5,arm:[0,1],spd:1.3,los:7,cost:{wood:50,gold:40},tm:14,ph:1,tag:'arc',rate:2,multi:3,look:'chukonu',uu:1,d:'Chinese repeating crossbow, fires three bolts.'},
 mangudai:{n:'Horse Archer',hp:75,atk:5,at:'p',rng:5,arm:[0,1],spd:2.2,los:8,cost:{food:80,wood:50},tm:16,ph:1,tag:'cav',rate:1.9,bon:{sie:4},look:'mangudai',uu:1,d:'Mongol mounted archer.'},
 // heroes
 highlander:{n:'Highlander',hp:90,atk:13,at:'m',rng:0,arm:[1,1],spd:1.45,los:6,cost:{food:70,gold:40},tm:15,ph:1,tag:'inf',rate:1.8,bon:{inf:2},look:'highlander',uu:1,d:'Scottish claymore warrior.'},
 hussar:{n:'Winged Hussar',hp:120,atk:11,at:'m',rng:0,arm:[2,2],spd:2.1,los:7,cost:{food:90,gold:60},tm:18,ph:1,tag:'cav',rate:1.7,bon:{arc:4,sie:4},look:'hussar',uu:1,d:'Polish lancer with feathered wings.'},
 druzhina:{n:'Druzhina',hp:100,atk:12,at:'m',rng:0,arm:[2,2],spd:1.3,los:6,cost:{food:70,gold:45},tm:15,ph:1,tag:'inf',rate:1.6,bon:{cav:3},look:'druzhina',uu:1,d:'Rus axe-and-shield retainer.'},
 janissary:{n:'Janissary',hp:50,atk:10,at:'p',rng:6,arm:[1,0],spd:1.25,los:8,cost:{food:50,gold:60},tm:16,ph:1,tag:'arc',rate:3,bon:{inf:3,cav:3},look:'janissary',uu:1,d:'Ottoman handgunner. Slow to reload, hits very hard.'},
 savaran:{n:'Savaran',hp:140,atk:12,at:'m',rng:0,arm:[3,2],spd:1.85,los:7,cost:{food:100,gold:70},tm:20,ph:1,tag:'cav',rate:1.8,look:'savaran',uu:1,d:'Persian armored cavalry.'},
 hwarang:{n:'Hwarang',hp:50,atk:6,at:'p',rng:7,arm:[1,1],spd:1.35,los:9,cost:{wood:50,gold:45},tm:14,ph:1,tag:'arc',rate:1.8,bon:{inf:2},look:'hwarang',uu:1,d:'Korean elite archer.'},
 gbeto:{n:'Gbeto',hp:55,atk:11,at:'m',rng:0,arm:[0,0],spd:1.7,los:6,cost:{food:50,gold:40},tm:12,ph:1,tag:'inf',rate:1.3,look:'gbeto',uu:1,d:'Fast West African warrior.'},
 shotel:{n:'Shotel Warrior',hp:70,atk:15,at:'m',rng:0,arm:[0,0],spd:1.6,los:6,cost:{food:50,gold:45},tm:10,ph:1,tag:'inf',rate:1.4,look:'shotel',uu:1,d:'Ethiopian swordsman with a curved blade. Trains fast.'},
 h_scots:{n:'Robert the Bruce',hp:400,atk:17,at:'m',rng:0,arm:[4,4],spd:1.5,los:8,cost:{food:200,gold:300},tm:30,ph:2,tag:'inf',rate:1.5,look:'heroinf',hero:'arm',d:'Hero. Nearby soldiers gain +2 armor.'},
 h_poles:{n:'Jadwiga',hp:340,atk:12,at:'m',rng:0,arm:[5,5],spd:1.9,los:8,cost:{food:200,gold:300},tm:30,ph:2,tag:'cav',rate:1.6,look:'herocav',hero:'heal',d:'Hero. Nearby soldiers slowly heal.'},
 h_rus:{n:'Alexander Nevsky',hp:400,atk:16,at:'m',rng:0,arm:[5,4],spd:1.8,los:8,cost:{food:200,gold:300},tm:30,ph:2,tag:'cav',rate:1.6,look:'herocav',hero:'atk',d:'Hero. Nearby soldiers deal 20% more damage.'},
 h_ottomans:{n:'Mehmed the Conqueror',hp:380,atk:15,at:'m',rng:0,arm:[5,4],spd:1.8,los:8,cost:{food:200,gold:300},tm:30,ph:2,tag:'cav',rate:1.6,look:'herocav',hero:'spd',d:'Hero. Nearby soldiers move 15% faster.'},
 h_persians:{n:'Shah Ismail',hp:360,atk:14,at:'m',rng:0,arm:[5,5],spd:1.9,los:8,cost:{food:200,gold:300},tm:30,ph:2,tag:'cav',rate:1.6,look:'herocav',hero:'atk',d:'Hero. Nearby soldiers deal 20% more damage.'},
 h_koreans:{n:'Yi Sun-sin',hp:380,atk:15,at:'m',rng:0,arm:[5,5],spd:1.45,los:8,cost:{food:200,gold:300},tm:30,ph:2,tag:'inf',rate:1.5,look:'heroinf',hero:'arm',d:'Hero. Nearby soldiers gain +2 armor.'},
 h_malians:{n:'Sundiata Keita',hp:380,atk:15,at:'m',rng:0,arm:[4,4],spd:1.9,los:8,cost:{food:200,gold:300},tm:30,ph:2,tag:'cav',rate:1.6,look:'herocav',hero:'spd',d:'Hero. Nearby soldiers move 15% faster.'},
 h_ethiopians:{n:'Lalibela',hp:360,atk:14,at:'m',rng:0,arm:[4,4],spd:1.5,los:8,cost:{food:200,gold:300},tm:30,ph:2,tag:'inf',rate:1.5,look:'heroinf',hero:'heal',d:'Hero. Nearby soldiers slowly heal.'},
 h_english:{n:'Richard the Lionheart',hp:400,atk:16,at:'m',rng:0,arm:[5,5],spd:1.8,los:8,cost:{food:200,gold:300},tm:30,ph:2,tag:'cav',rate:1.6,look:'herocav',hero:'atk',d:'Hero. Nearby soldiers deal 20% more damage.'},
 h_french:{n:'Joan of Arc',hp:350,atk:12,at:'m',rng:0,arm:[5,5],spd:1.8,los:8,cost:{food:200,gold:300},tm:30,ph:2,tag:'cav',rate:1.6,look:'herocav',hero:'arm',d:'Hero. Nearby soldiers gain +2 armor.'},
 h_germans:{n:'Frederick Barbarossa',hp:380,atk:15,at:'m',rng:0,arm:[5,4],spd:1.8,los:8,cost:{food:200,gold:300},tm:30,ph:2,tag:'cav',rate:1.6,look:'herocav',hero:'spd',d:'Hero. Nearby soldiers move 15% faster.'},
 h_castilians:{n:'El Cid',hp:380,atk:15,at:'m',rng:0,arm:[5,4],spd:1.9,los:8,cost:{food:200,gold:300},tm:30,ph:2,tag:'cav',rate:1.6,look:'herocav',hero:'atk',d:'Hero. Nearby soldiers deal 20% more damage.'},
 h_byzantines:{n:'Belisarius',hp:360,atk:14,at:'m',rng:0,arm:[6,5],spd:1.8,los:8,cost:{food:200,gold:300},tm:30,ph:2,tag:'cav',rate:1.6,look:'herocav',hero:'arm',d:'Hero. Nearby soldiers gain +2 armor.'},
 h_saracens:{n:'Saladin',hp:360,atk:14,at:'m',rng:0,arm:[5,5],spd:1.9,los:8,cost:{food:200,gold:300},tm:30,ph:2,tag:'cav',rate:1.6,look:'herocav',hero:'heal',d:'Hero. Nearby soldiers slowly heal.'},
 h_vikings:{n:'Harald Hardrada',hp:420,atk:17,at:'m',rng:0,arm:[4,4],spd:1.4,los:8,cost:{food:200,gold:300},tm:30,ph:2,tag:'inf',rate:1.5,look:'heroinf',hero:'atk',d:'Hero. Nearby soldiers deal 20% more damage.'},
 h_celts:{n:'William Wallace',hp:400,atk:17,at:'m',rng:0,arm:[4,3],spd:1.45,los:8,cost:{food:200,gold:300},tm:30,ph:2,tag:'inf',rate:1.5,look:'heroinf',hero:'spd',d:'Hero. Nearby soldiers move 15% faster.'},
 h_japanese:{n:'Minamoto Yoshitsune',hp:380,atk:18,at:'m',rng:0,arm:[4,3],spd:1.5,los:8,cost:{food:200,gold:300},tm:30,ph:2,tag:'inf',rate:1.3,look:'heroinf',hero:'atk',d:'Hero. Nearby soldiers deal 20% more damage.'},
 h_chinese:{n:'Yue Fei',hp:400,atk:16,at:'m',rng:0,arm:[5,4],spd:1.45,los:8,cost:{food:200,gold:300},tm:30,ph:2,tag:'inf',rate:1.5,look:'heroinf',hero:'arm',d:'Hero. Nearby soldiers gain +2 armor.'},
 h_mongols:{n:'Subutai',hp:360,atk:12,at:'p',rng:6,arm:[4,4],spd:2.2,los:9,cost:{food:200,gold:300},tm:30,ph:2,tag:'cav',rate:1.6,look:'heroarc',hero:'spd',d:'Hero. Nearby soldiers move 15% faster.'}
};
for(const k in U){const u=U[k];if(k.startsWith('h_'))u.tag2='her'}
const RAD={vil:.26,inf:.28,arc:.27,cav:.42,sie:.5,mon:.27,trd:.45,shp:.7,ani:.3};
const isHero=t=>t.startsWith('h_');

/* ---------- buildings ---------- */
// terr: territory radius when this building is a territory root. any: may be built outside your territory. gar: garrison slots.
const B={
 tc:{n:'Town Center',w:4,h:4,hp:3000,cost:{wood:300,stone:300,gold:200},tm:120,ph:1,pop:20,drop:['food','wood','stone','gold','iron','horse'],los:10,arr:{n:3,r:7,a:6},train:['villager','spear','archer','wagon'],tech:['loom','treadmill','wheel','masonry','conscript','architecture','town','city','kingdom','renaissance','imperial','industrial','greatwar','worldwar','modern','robotic','royal','drill','hoardings','spikes'],gar:20,terr:16,d:'Center of your town. Trains villagers. Claims territory.'},
 well:{n:'Well',w:1,h:1,hp:400,cost:{wood:30,stone:30},tm:10,ph:0,los:3,d:'Buildings within 7 tiles never catch fire, and fields nearby work 10% faster.'},
 house:{n:'House',w:2,h:2,hp:600,cost:{wood:60},tm:16,ph:0,pop:10,los:4,d:'+10 population.'},
 farmstead:{n:'Farmstead',w:2,h:2,hp:700,cost:{wood:100},tm:20,ph:0,drop:['food','horse'],los:6,tech:['gather','collar','plow','crop','enclosure','reaper','fertilizer','tractors','greenrev'],d:'Drop off food. Farming upgrades.'},
 storehouse:{n:'Storehouse',w:2,h:2,hp:700,cost:{wood:100},tm:20,ph:0,drop:['wood','stone','gold','iron'],los:6,tech:['axe','saw','stonem','goldm','goldm2','twoman','deepmine'],d:'Drop off wood, stone and gold. Gathering upgrades.'},
 field:{n:'Field',w:3,h:3,hp:300,cost:{wood:100},tm:14,ph:0,los:2,flat:1,slots:5,d:'Never runs out. Up to 5 farmers.'},
 corral:{n:'Corral',w:2,h:2,hp:500,cost:{wood:100},tm:16,ph:0,los:4,train:['sheep'],d:'Raises sheep. Send up to 3 villagers here to herd and butcher for steady food, or train sheep to hunt.'},
 dock:{n:'Dock',w:2,h:2,hp:1000,cost:{wood:150},tm:24,ph:0,drop:['food','wood'],los:7,train:['fishboat','merchant','cog','galley','torpboat','carrack','shipline','ironclad','dreadnought','submarine','destroyer','fireship','demoship','carrier'],tech:['nets','shipwright','carto'],water:1,any:1,d:'Build on the shore. Fishing boats and warships.'},
 barracks:{n:'Barracks',w:3,h:3,hp:1500,cost:{wood:200},tm:30,ph:0,los:6,train:['spear','militia','champ'],tech:['t_pike','t_halberd','t_maa','t_long','ladders'],gar:10,d:'Trains infantry.'},
 range:{n:'Archery Range',w:3,h:3,hp:1500,cost:{wood:200},tm:30,ph:0,los:6,train:['archer','xbow','arquebus'],tech:['t_earcher','t_musket','t_rifle','t_infantry','t_assault','t_modinf'],d:'Trains archers.'},
 stable:{n:'Stable',w:3,h:3,hp:1500,cost:{wood:200},tm:30,ph:0,los:6,train:['scout','knight','dragoon','cuirassier'],tech:['t_lightcav','t_cavalier','t_paladin'],d:'Trains cavalry.'},
 sentry:{n:'Sentry Tower',w:1,h:1,hp:500,cost:{wood:100},tm:20,ph:0,los:10,arr:{n:1,r:6,a:4},gar:3,d:'Cheap lookout tower.'},
 outpost:{n:'Outpost',w:1,h:1,hp:300,cost:{wood:40},tm:10,ph:0,los:14,any:1,d:'Sees far. Can be built outside your territory.'},
 road:{n:'Stone Road',w:1,h:1,hp:250,cost:{stone:3},tm:3,ph:0,los:0,flat:1,road:1,any:1,nocap:1,d:'Drag it across a river and it becomes a bridge. Units move 35% faster on roads, and pick roads when finding their way. Drag to lay a road.'},
 pgate:{n:'Palisade Gate',w:3,h:1,hp:1100,cost:{wood:60},tm:14,ph:0,los:4,wall:1,gate:1,wood:1,any:1,nocap:1,d:'A wide timber gatehouse, three wall pieces long, with one big door. Your units pass, enemies cannot. Place it across a palisade to swap three pieces out; it turns to match the wall.'},
 station:{n:'Railway Station',w:2,h:2,hp:1500,cost:{wood:260,stone:140},tm:36,ph:6,los:6,tq:'railways',gar:16,train:['train','atrain','railgun'],station:1,d:'Needs the Railways research. Build one beside your track, and a second farther down the line. Goods trains then run between them for gold, and soldiers sent inside can ride to any station on the line.'},
 rail:{n:'Railway',w:1,h:1,hp:400,cost:{wood:4,stone:2},tm:4,ph:6,los:0,flat:1,road:1,any:1,nocap:1,tq:'railways',d:'Drag it across a river and it becomes a bridge. Needs the Railways research. Everything on the ground moves almost twice as fast along the track, and takes it when finding its way. Drag to lay a line.'},
 palisade:{n:'Palisade',w:1,h:1,hp:350,cost:{wood:3},tm:4,ph:0,los:2,wall:1,any:1,nocap:1,d:'Wooden wall.'},
 smith:{n:'Blacksmith',w:3,h:3,hp:1500,cost:{wood:200},tm:30,ph:1,los:6,tech:['forge','iron','fletch','bodkin','scale','chain','barding','plate','blast','bracer','corned','matchlock','flintlock','rifling','smokeless','trenches','guided','composite'],d:'Attack and armor upgrades.'},
 market:{n:'Market',w:3,h:3,hp:1500,cost:{wood:300},tm:40,ph:1,los:6,train:['trader','spy'],tech:['caravan','guilds','banking','jointstock','railways','computers'],market:1,d:'Barter goods. Trade carts run between markets.'},
 temple:{n:'Monastery',w:3,h:3,hp:2000,cost:{stone:300},tm:40,ph:1,los:7,train:['monk'],tech:['herbal','printing','hospitals','penicillin'],gar:10,heal:3,d:'Trains monks. Heals units inside.'},
 workshop:{n:'Siege Workshop',w:3,h:3,hp:1500,cost:{wood:300},tm:40,ph:1,los:6,train:['ram','stower','mangonel','treb','bombard','fieldgun','gatling','aagun'],tech:['t_artillery','t_mg','t_howitzer','t_spg','t_rocket'],d:'Builds siege weapons.'},
 tower:{n:'Stone Tower',w:1,h:1,hp:1600,cost:{wood:100,stone:150},tm:40,ph:1,los:11,arr:{n:2,r:8,a:7},gar:5,d:'Strong tower. Garrison adds arrows.'},
 wall:{n:'Stone Wall',gar:2,arr:{n:0,r:6,a:6},w:1,h:1,hp:2200,cost:{stone:6},tm:6,ph:1,los:2,wall:1,any:1,nocap:1,d:'Thick stone wall.'},
 gate:{n:'Gate',gar:4,arr:{n:0,r:6,a:6},w:3,h:1,hp:4200,cost:{stone:80},tm:22,ph:1,los:4,wall:1,gate:1,any:1,nocap:1,d:'A gatehouse three wall pieces long with one big door. Your units pass, enemies cannot. Place it across a wall to swap three pieces out; it turns to match the wall.'},
 castle:{n:'Castle',w:4,h:4,hp:5000,cost:{stone:700},tm:150,ph:1,pop:20,los:12,arr:{n:4,r:9,a:9},train:['UU','HERO','treb','spy'],tech:['boil','murder','t_eliteuu','bastion','concrete'],gar:20,terr:12,d:'Fortress. Unique units and heroes. Claims territory.'},
 pier:{hidden:1,n:'Loading Dock',w:2,h:2,hp:900,cost:{wood:120},tm:18,ph:0,los:6,water:1,any:1,d:'Build on the shore. Land units board transport ships here, in good order, and nowhere else. Lose it and your army cannot sail until you build another. Ships can still unload on any beach.'},
 coastgun:{n:'Coastal Battery',w:2,h:2,hp:1700,cost:{stone:380,gold:300},tm:60,ph:7,los:15,arr:{n:1,r:14,a:85,kind:'ball',cd:5.5,fix:1,soft:.25,bon:{shp:160,sie:40}},d:'A great naval gun in a concrete emplacement. It outranges most warships and sinks landing ships before they reach the beach. Slow to fire, and weak against soldiers up close.'},
 btower:{n:'Bombard Tower',w:1,h:1,hp:2400,cost:{stone:220,gold:150},tm:50,ph:4,los:11,arr:{n:1,r:9,a:45,kind:'ball',cd:5,fix:1,bon:{sie:70,shp:35}},d:'A squat gun tower. Its cannon wrecks siege engines and ships. One slow, heavy shot.'},
 factory:{n:'Factory',w:3,h:3,hp:2600,cost:{wood:400,stone:300,gold:200},tm:60,ph:6,los:6,income:.8,train:['tank'],tech:['steam','assembly','t_mtank','massprod','t_mbt','t_ifv'],d:'Mills and machines turn out goods day and night: a steady stream of gold. Each extra factory adds a little less. In the Great War it builds tanks.'},
 airfield:{n:'Airfield',airb:1,w:5,h:5,hp:2600,cost:{wood:350,gold:200},tm:50,ph:7,los:8,train:['biplane','bomber','transport','heli'],tech:['t_fighter','t_jet'],d:'A whole air base in one building: hangars, control tower, apron, helipads and two runways laid out in front (the outlined ground must be clear). Builds aircraft, which land here on their own, two at a time.'},
 sam:{n:'Missile Battery',w:2,h:2,hp:1800,cost:{stone:250,gold:350},tm:50,ph:9,los:14,arr:{n:1,r:13,a:75,kind:'shot',cd:2.5,fix:1,air:1},d:'Surface-to-air missiles. Shoots down aircraft from far away; it cannot fire at anything on the ground.'},
 wire:{n:'Barbed Wire',w:1,h:1,hp:260,cost:{wood:4},tm:2.5,ph:7,los:1,wall:1,any:1,nocap:1,d:'Cheap, quick to lay and stops soldiers dead, while your guns fire over it. Tanks crush it. Drag to lay a line.'},
 trench:{n:'Trench',w:1,h:1,hp:900,cost:{wood:60},tm:10,ph:7,los:7,arr:{n:0,r:7,a:14,kind:'shot',cd:1.1},gar:6,any:1,d:'A dug-in firing line. Empty it does nothing; every soldier you put inside fires from cover.'},
 minefield:{n:'Minefield',w:1,h:1,hp:60,cost:{wood:10,gold:25},tm:5,ph:8,los:0,flat:1,mine:1,any:1,nocap:1,d:'Buried mines the enemy cannot see. The first enemy soldier or vehicle to cross sets them off.'},
 bunker:{n:'Bunker',w:1,h:1,hp:2800,cost:{stone:250,gold:150},tm:45,ph:7,los:10,arr:{n:3,r:8,a:15,kind:'shot',cd:.7,fix:1},d:'A concrete machine-gun pillbox. Shreds soldiers who come near; tanks and artillery are needed to crack it.'},
 refinery:{n:'Oil Refinery',w:3,h:3,hp:2200,cost:{wood:300,stone:300,gold:300},tm:60,ph:7,los:6,income:.5,d:'Pumps oil for your tanks, aircraft and warships, and earns a little gold. Without oil, engines cost extra gold to build and your vehicles slow down.'},
 powerplant:{n:'Power Station',w:3,h:3,hp:2400,cost:{stone:500,gold:500},tm:70,ph:8,los:6,tech:['grid','nuclear'],d:'Electricity for the whole realm. Research the Electric Grid and Nuclear Power here.'},
 silo:{n:'Missile Silo',w:3,h:3,hp:2400,cost:{stone:450,gold:650},tm:80,ph:9,los:6,d:'Launches a long-range missile at any spot you have seen. Slow to reload and costly to fire; a Missile Battery near the target may shoot the missile down.'},
 radar:{n:'Radar Station',w:2,h:2,hp:1200,cost:{wood:200,stone:150,gold:250},tm:45,ph:8,los:22,d:'Sees a very long way in every direction, so nothing reaches you unannounced.'},
 wonder:{n:'Wonder',w:5,h:5,hp:6000,cost:{wood:1000,stone:1000,gold:1000},tm:300,ph:2,los:10,d:'A marvel of your age. Can win the game.'}
};
/* ---- the world moves on: as a player advances, old things go out of use ----
 ERA_NAME  what a building or unit is called from a phase on (shown in the human player's own era)
 ERA_TRAIN what a building trains from a phase on (highest phase reached wins; entries still go through the upgrade chain)
 ERA_CONV  [phase, [old unit types], successor]: on reaching the phase the old units turn into the successor and can no longer be trained
 ERA_BLD   [phase, old building, successor]: the same for buildings; the old one leaves the build menu
 Upgrade techs of the age before last are granted free on age-up, so nobody is more than one generation behind. */
const ERA_NAME={b:{tc:[[4,'Town Hall'],[6,'City Hall'],[8,'Government House']],house:[[4,'Town House'],[6,'Terraced House'],[8,'Family Home']],farmstead:[[4,'Farm']],storehouse:[[4,'Warehouse'],[6,'Goods Depot'],[8,'Supply Depot']],corral:[[6,'Stockyard']],well:[[4,'Water Pump'],[8,'Water Tower']],dock:[[6,'Harbour']],market:[[4,'Exchange'],[6,'Covered Market'],[8,'Shopping Centre']],range:[[5,'Musketry Range'],[6,'Firing Range']],stable:[[7,'Motor Pool']],smith:[[4,'Armoury'],[6,'Ironworks'],[8,'Arms Works']],temple:[[4,'Church'],[8,'Hospital']],workshop:[[4,'Gun Foundry'],[6,'Artillery Works'],[8,'Ordnance Depot']],castle:[[4,'Star Fort'],[6,'Fortress'],[8,'Military Base']],tower:[[4,'Watchtower'],[6,'Gun Tower'],[8,'Guard Tower']],outpost:[[6,'Observation Post'],[8,'Guard Post']],factory:[[8,'Manufacturing Plant']],wonder:[[6,'National Monument'],[8,'Space Programme']],wall:[[6,'Brick Wall'],[8,'Concrete Wall']],gate:[[6,'Iron Gate'],[8,'Checkpoint']],road:[[6,'Paved Road'],[8,'Asphalt Road']]},
 u:{villager:[[6,'Worker']],monk:[[4,'Priest'],[6,'Field Surgeon'],[8,'Medic']],trader:[[6,'Motor Lorry'],[8,'Cargo Truck']],fishboat:[[6,'Steam Trawler'],[8,'Trawler']],merchant:[[6,'Steam Freighter'],[8,'Container Ship']],cog:[[6,'Troop Ship'],[8,'Landing Ship']],torpboat:[[9,'Missile Boat']],wagon:[[6,'Supply Lorry'],[8,'Supply Truck']],h_english:[[4,"Duke of Marlborough"],[6,"Duke of Wellington"],[8,"Field Marshal Montgomery"]],h_french:[[4,"Marshal Turenne"],[6,"Napoleon Bonaparte"],[8,"Charles de Gaulle"]],h_germans:[[4,"Wallenstein"],[6,"Marshal Blucher"],[8,"Colonel Stauffenberg"]],h_castilians:[[4,"The Great Captain"],[6,"General Castanos"],[8,"Captain General"]],h_byzantines:[[4,"Lambros Katsonis"],[6,"Kolokotronis"],[8,"Marshal Papagos"]],h_saracens:[[4,"Ali Bey"],[6,"Emir Abdelkader"],[8,"Omar Mukhtar"]],h_vikings:[[4,"Gustavus Adolphus"],[6,"Marshal Bernadotte"],[8,"Max Manus"]],h_celts:[[4,"Owen Roe O'Neill"],[6,"Wolfe Tone"],[8,"Michael Collins"]],h_scots:[[4,"Marquess of Montrose"],[6,"Sir Colin Campbell"],[8,"Lord Lovat"]],h_japanese:[[4,"Tokugawa Ieyasu"],[6,"Saigo Takamori"],[8,"Admiral Togo"]],h_chinese:[[4,"Qi Jiguang"],[6,"Zuo Zongtang"],[8,"Sun Li-jen"]],h_mongols:[[4,"Altan Khan"],[6,"Sengge Rinchen"],[8,"Sukhbaatar"]],h_poles:[[4,"Jan Sobieski"],[6,"Tadeusz Kosciuszko"],[8,"General Anders"]],h_rus:[[4,"Alexander Suvorov"],[6,"Mikhail Kutuzov"],[8,"Marshal Zhukov"]],h_ottomans:[[4,"Suleiman the Magnificent"],[6,"Osman Pasha"],[8,"Marshal Cakmak"]],h_persians:[[4,"Nader Shah"],[6,"Abbas Mirza"],[8,"Sattar Khan"]],h_koreans:[[4,"Gwon Yul"],[6,"Eo Jae-yeon"],[8,"Kim Chwa-chin"]],h_malians:[[4,"Askia the Great"],[6,"Samori Ture"],[8,"Marshal of Mali"]],h_ethiopians:[[4,"Emperor Fasilides"],[6,"Menelik II"],[8,"Ras Abebe Aregai"]],king:[[6,'Field Marshal'],[8,'Supreme Commander']],spy:[[6,'Secret Agent']]}};
const ERA_TRAIN={tc:[[5,['villager','arquebus','wagon']]],barracks:[[5,['spear']],[6,['arquebus']],[7,['arquebus','engineer']],[8,['arquebus','bazooka','engineer']]],range:[[5,['arquebus']],[6,['gatling']],[7,['gatling','sniper']]],stable:[[6,['dragoon','cuirassier']],[7,['armcar']]],workshop:[[5,['bombard','fieldgun']],[6,['fieldgun']],[8,['fieldgun','aagun']]],castle:[[6,['HERO','spy','juggernaut']],[7,['HERO','spy']],[8,['HERO','spy','commando']]],
 dock:[[5,['fishboat','merchant','cog','carrack','shipline']],[6,['fishboat','merchant','cog','shipline','ironclad']],[7,['fishboat','merchant','cog','torpboat','ironclad','dreadnought']],[8,['fishboat','merchant','cog','torpboat','dreadnought','submarine','carrier','destroyer']]]};
const ERA_CONV=[[5,['archer','elitearcher','xbow'],'arquebus'],[5,['militia','manatarms','longsword','champ'],'spear'],[5,['ram','stower','mangonel','treb'],'bombard'],[5,['galley','fireship','demoship'],'carrack'],
 [6,['spear','pikeman','halberd','UUF'],'arquebus'],[6,['scout','lightcav','knight','cavalier','paladin','UUC'],'cuirassier'],[6,['bombard'],'fieldgun'],
 [7,['dragoon','cuirassier'],'armcar'],[7,['carrack','shipline'],'ironclad'],[8,['ironclad'],'dreadnought'],[9,['howitzer'],'spg']];
/* techs that leave the research menu (if not yet researched) once their subject is gone */
const TECH_OUT={forge:6,iron:6,blast:6,ladders:6,boil:6,spikes:6,t_eliteuu:6,barding:7};
/* gates are one building three tiles long; the 'v' twins are the same gate turned to run down the map */
for(const k of ['gate','pgate'])B[k+'v']=Object.assign({},B[k],{w:1,h:3,hidden:1,rot:k});
const stoneGate=t=>t==='gate'||t==='gatev',gateBase=t=>B[t].rot||t,wallDrag=d=>!!d.wall&&!d.gate,/* v128: anything laid in a line by click and drag: walls, roads, moats, canals */lineDrag=d=>wallDrag(d)||!!d.road||!!d.drag;
ERA_NAME.b.gatev=ERA_NAME.b.gate;
/* v128: guns on a building that grow with the ages: [phase from, replacement arr] */
const ERA_ARR={};const bArr=b=>{const d=B[b.type],L=ERA_ARR[b.type];if(!L||!d.arr)return d.arr;const ph=typeof P!=='undefined'&&P[b.o]?P[b.o].phase||0:0;let a=d.arr;for(const [f,x] of L)if(ph>=f)a=x;return a};
const ERA_BLD=[[4,'palisade','wall'],[4,'pgate','gate'],[4,'pgatev','gatev'],[4,'sentry','tower'],[7,'btower','bunker']];
const eraPick=(list,ph)=>{let r=null;if(list)for(const [p,v] of list)if(ph>=p)r=v;return r};
const BUILD_TABS={eco:['house','farmstead','storehouse','field','road','rail','station','corral','well','dock','market','factory','refinery','powerplant','tc','wonder'],mil:['barracks','range','stable','smith','temple','workshop','airfield','castle'],def:['radar','sam','silo','palisade','pgate','sentry','outpost','wall','gate','wire','trench','minefield','tower','btower','bunker','coastgun']};

/* ---------- technologies ---------- */
const TECH={
 town:{n:'Town Phase',ph:0,cost:{food:500,wood:400},tm:60,up:1,need:5,d:'Needs 5 buildings. Unlocks smiths, markets, monasteries, castles, siege and stone walls.'},
 city:{n:'City Phase',ph:1,cost:{stone:600,gold:600},tm:80,up:2,need:4,d:'Needs 4 Town-phase buildings. Unlocks knights, champions, heroes and wonders. Stone buildings, +10% building health.'},
 kingdom:{n:'Kingdom Phase',ph:2,cost:{food:1200,stone:800,gold:1000},tm:100,up:3,need:8,d:'Needs 8 Town-phase buildings. Grand architecture, +15% more building health and the best upgrades.'},
 renaissance:{n:'Renaissance',ph:3,cost:{food:1500,stone:500,gold:1500},tm:120,up:4,need:10,d:'Needs 10 Town-phase buildings. The age of gunpowder and learning: arquebusiers, bombards, carracks, bombard towers and the printing press.'},
 printing:{n:'Printing Press',ph:4,cost:{wood:300,gold:400},tm:60,ic:'brick',d:'Knowledge spreads: upgrades cost 15% less.',fx:m=>{m.techCost*=.85}},
 corned:{n:'Corned Powder',ph:4,cost:{food:400,gold:400},tm:60,ic:'arrow',d:'Gunpowder units +4 attack.',fx:m=>{m.gunAtk+=4}},
 matchlock:{n:'Matchlock',ph:4,cost:{food:350,gold:300},tm:50,ic:'arrow',d:'Arquebusiers reload 20% faster.',fx:m=>{m.gunRate*=.8}},
 bastion:{n:'Bastions',ph:4,cost:{wood:400,stone:600},tm:70,ic:'brick',d:'Low, angled walls built to shrug off cannon: buildings +25% health.',fx:m=>{m.bhp+=.25}},
 carto:{n:'Cartography',ph:4,cost:{food:300,gold:300},tm:50,ic:'wheel',d:'Ships +20% health; trade earns 20% more.',fx:m=>{m.hp.shp+=.2;m.trade+=.2}},
 imperial:{n:'Imperial Phase',ph:4,cost:{food:2200,stone:800,gold:2200},tm:140,up:5,need:12,d:'Needs 12 Town-phase buildings. The age of muskets and empires: musketeers, dragoons, field guns and ships of the line.'},
 t_musket:{n:'Musketeer',ph:5,cost:{food:500,gold:400},tm:60,ic:'arrow',upg:{from:'arquebus',to:'musketeer'},d:'Arquebusiers become Musketeers: flintlocks fire faster, and bayonets stop cavalry.'},
 flintlock:{n:'Flintlock',ph:5,cost:{food:450,gold:400},tm:60,ic:'arrow',d:'Guns fire 15% faster and reach 1 tile farther.',fx:m=>{m.gunRate*=.85;m.gunRng=(m.gunRng||0)+1}},
 drill:{n:'Military Drill',ph:5,cost:{food:600,gold:400},tm:60,ic:'sword',d:'Soldiers train 20% faster; infantry march 10% faster.',fx:m=>{m.train+=.2;m.spd.inf+=.1}},
 enclosure:{n:'Enclosure',ph:5,cost:{food:500,wood:400},tm:60,ic:'wheat',req:'crop',d:'Fields +25%.',fx:m=>{m.rate.farm+=.25}},
 jointstock:{n:'Joint-Stock Company',ph:5,cost:{food:500,gold:500},tm:60,ic:'wheel',req:'banking',d:'Trade earns 30% more.',fx:m=>{m.trade+=.3}},
 industrial:{n:'Industrial Phase',ph:5,cost:{food:3000,stone:1000,gold:3000},tm:160,up:6,need:14,d:'Needs 14 Town-phase buildings. The age of steam and iron: riflemen, rifled artillery, Gatling guns, ironclads and factories.'},
 t_rifle:{n:'Rifleman',ph:6,cost:{food:650,gold:550},tm:70,ic:'arrow',req:'t_musket',upg:{from:'musketeer',to:'rifleman'},d:'Musketeers become Riflemen: longer range, faster fire.'},
 t_artillery:{n:'Rifled Artillery',ph:6,cost:{wood:500,gold:650},tm:70,ic:'arrow',upg:{from:'fieldgun',to:'artillery'},d:'Field Guns become Rifled Artillery: far longer range and a much heavier shell.'},
 rifling:{n:'Rifling',ph:6,cost:{food:550,gold:500},tm:60,ic:'arrow',d:'Gunpowder units +5 attack.',fx:m=>{m.gunAtk+=5}},
 steam:{n:'Steam Engine',ph:6,cost:{wood:500,gold:500},tm:70,ic:'wheel',d:'Steam pumps and saws: wood, stone and gold +20%, and factories earn 25% more.',fx:m=>{m.rate.wood+=.2;m.rate.stone+=.2;m.rate.gold+=.2;m.factory=(m.factory||1)*1.25}},
 railways:{n:'Railways',ph:6,cost:{wood:500,gold:600},tm:70,ic:'wheel',req:'jointstock',d:'Trade earns 40% more, trade carts move much faster, and you can lay Railway track (Economy tab) that speeds everything on the ground.',fx:m=>{m.trade+=.4;m.spd.trd+=.4}},
 reaper:{n:'Mechanical Reaper',ph:6,cost:{food:600,wood:500},tm:60,ic:'wheat',req:'enclosure',d:'Fields +30%.',fx:m=>{m.rate.farm+=.3}},
 hospitals:{n:'Field Hospitals',ph:6,cost:{food:500,gold:400},tm:60,ic:'wheat',req:'herbal',d:'Monks and buildings heal 50% faster.',fx:m=>{m.heal+=.5}},
 greatwar:{n:'Great War Phase',ph:6,cost:{food:3500,stone:1200,gold:3500},tm:170,up:7,need:16,d:'Needs 16 Town-phase buildings. The twentieth century begins: infantry with bolt-action rifles, machine guns, howitzers, tanks, aircraft and dreadnoughts.'},
 t_infantry:{n:'Infantryman',ph:7,cost:{food:750,gold:650},tm:70,ic:'arrow',req:'t_rifle',upg:{from:'rifleman',to:'infantry'},d:'Riflemen become Infantrymen: bolt-action rifles fire faster and farther.'},
 t_mg:{n:'Machine Gun',ph:7,cost:{wood:500,gold:700},tm:70,ic:'arrow',upg:{from:'gatling',to:'mgun'},d:'Gatling Guns become Machine Guns: faster fire, longer range.'},
 t_howitzer:{n:'Howitzer',ph:7,cost:{wood:600,gold:750},tm:70,ic:'arrow',req:'t_artillery',upg:{from:'artillery',to:'howitzer'},d:'Rifled Artillery becomes Howitzers: longer range and a far heavier shell.'},
 smokeless:{n:'Smokeless Powder',ph:7,cost:{food:600,gold:600},tm:60,ic:'arrow',req:'rifling',d:'Gunpowder units +4 attack and +1 range.',fx:m=>{m.gunAtk+=4;m.gunRng=(m.gunRng||0)+1}},
 trenches:{n:'Trenches',ph:7,cost:{food:500,wood:500},tm:60,ic:'brick',d:'Soldiers dig in: +3 armour against arrows and bullets.',fx:m=>{m.arm[1]+=3}},
 concrete:{n:'Reinforced Concrete',ph:7,cost:{wood:500,stone:700},tm:70,ic:'brick',req:'bastion',d:'Buildings +30% health.',fx:m=>{m.bhp+=.3}},
 assembly:{n:'Assembly Line',ph:7,cost:{wood:600,gold:600},tm:70,ic:'wheel',req:'steam',d:'Factories earn 30% more gold.',fx:m=>{m.factory=(m.factory||1)*1.3}},
 fertilizer:{n:'Fertiliser',ph:7,cost:{food:600,gold:500},tm:60,ic:'wheat',req:'reaper',d:'Fields +30%.',fx:m=>{m.rate.farm+=.3}},
 worldwar:{n:'World War Phase',ph:7,cost:{food:4000,stone:1500,gold:4000},tm:180,up:8,need:18,d:'Needs 18 Town-phase buildings. Total war: assault troopers, medium tanks, fighters, bombers, submarines, anti-aircraft guns and radar.'},
 t_assault:{n:'Assault Trooper',ph:8,cost:{food:850,gold:750},tm:70,ic:'arrow',req:'t_infantry',upg:{from:'infantry',to:'smg'},d:'Infantrymen become Assault Troopers with submachine guns: far faster fire.'},
 t_mtank:{n:'Medium Tank',ph:8,cost:{wood:700,gold:900},tm:80,ic:'arrow',upg:{from:'tank',to:'mtank'},d:'Tanks become Medium Tanks: faster, tougher, with a longer gun.'},
 t_fighter:{n:'Fighter',ph:8,cost:{wood:600,gold:850},tm:80,ic:'arrow',upg:{from:'biplane',to:'fighter'},d:'Biplanes become Fighters: much faster and deadlier.'},
 massprod:{n:'Mass Production',ph:8,cost:{wood:700,gold:700},tm:70,ic:'wheel',req:'assembly',d:'Units are built 25% faster and factories earn 20% more.',fx:m=>{m.train+=.25;m.factory=(m.factory||1)*1.2}},
 tractors:{n:'Tractors',ph:8,cost:{food:700,gold:600},tm:60,ic:'wheat',req:'fertilizer',d:'Fields +30%.',fx:m=>{m.rate.farm+=.3}},
 penicillin:{n:'Penicillin',ph:8,cost:{food:600,gold:600},tm:60,ic:'wheat',req:'hospitals',d:'Monks and buildings heal 50% faster.',fx:m=>{m.heal+=.5}},
 modern:{n:'Modern Phase',ph:8,cost:{food:4500,stone:1800,gold:4500},tm:190,up:9,need:20,d:'Needs 20 Town-phase buildings. The present day: modern infantry, main battle tanks, rocket artillery, jets, attack helicopters, missile destroyers and missile batteries.'},
 robotic:{n:'Robotic Phase',ph:9,cost:{food:5000,stone:2000,gold:5000},tm:200,up:10,need:22,d:'Needs 22 Town-phase buildings. The near future: combat robots, robot dogs, robot tanks, armed drones, stealth bombers and the Titan walker.'},
 t_modinf:{n:'Modern Infantry',ph:9,cost:{food:950,gold:850},tm:70,ic:'arrow',req:'t_assault',upg:{from:'smg',to:'marine'},d:'Assault Troopers become Modern Infantry: assault rifles and body armour.'},
 t_mbt:{n:'Main Battle Tank',ph:9,cost:{wood:800,gold:1100},tm:80,ic:'arrow',req:'t_mtank',upg:{from:'mtank',to:'mbt'},d:'Medium Tanks become Main Battle Tanks.'},
 t_jet:{n:'Jet Fighter',ph:9,cost:{wood:700,gold:1100},tm:80,ic:'arrow',req:'t_fighter',upg:{from:'fighter',to:'jet'},d:'Fighters become Jet Fighters: faster and far deadlier.'},
 t_spg:{n:'Self-Propelled Guns',ph:8,cost:{wood:650,gold:850},tm:75,ic:'arrow',req:'t_howitzer',upg:{from:'howitzer',to:'spg'},d:'Howitzers become self-propelled guns.'},
 t_rocket:{n:'Rocket Artillery',ph:9,cost:{wood:700,gold:950},tm:80,ic:'arrow',req:'t_spg',upg:{from:'spg',to:'rocket'},d:'Self-propelled guns become Rocket Artillery: longer range, a wider blast and wheels of their own.'},
 guided:{n:'Guided Munitions',ph:9,cost:{food:700,gold:800},tm:70,ic:'arrow',req:'smokeless',d:'Gunpowder units +6 attack and +1 range.',fx:m=>{m.gunAtk+=6;m.gunRng=(m.gunRng||0)+1}},
 composite:{n:'Body Armour',ph:9,cost:{food:700,gold:700},tm:70,ic:'brick',req:'trenches',d:'Soldiers +2 armour, and +3 against arrows and bullets.',fx:m=>{m.arm[0]+=2;m.arm[1]+=3}},
 t_ifv:{n:'Infantry Fighting Vehicle',ph:9,cost:{wood:600,gold:900},tm:70,ic:'arrow',upg:{from:'armcar',to:'ifv'},d:'Armoured Cars become Infantry Fighting Vehicles.'},
 grid:{n:'Electric Grid',ph:8,cost:{stone:500,gold:700},tm:70,ic:'wheel',d:'Power lines to every workshop: units are built 20% faster and factories earn 20% more.',fx:m=>{m.train+=.2;m.factory=(m.factory||1)*1.2}},
 nuclear:{n:'Nuclear Power',ph:9,cost:{stone:800,gold:1000},tm:90,ic:'wheel',req:'grid',d:'Cheap power for every machine: factories earn 40% more.',fx:m=>{m.factory=(m.factory||1)*1.4}},
 greenrev:{n:'Green Revolution',ph:9,cost:{food:800,gold:700},tm:60,ic:'wheat',req:'tractors',d:'Fields +30%.',fx:m=>{m.rate.farm+=.3}},
 computers:{n:'Computers',ph:9,cost:{wood:600,gold:900},tm:70,ic:'wheel',req:'railways',d:'Trade earns 40% more and gold income rises 20%.',fx:m=>{m.trade+=.4;m.rate.gold+=.2}},
 loom:{n:'Loom',ph:0,cost:{gold:50},tm:20,ic:'shield',d:'Villagers +20 health and +1/+2 armor.',fx:m=>{m.vhp+=20;m.varm[0]+=1;m.varm[1]+=2}},
 treadmill:{n:'Treadmill Crane',ph:0,cost:{wood:200},tm:30,ic:'brick',d:'Everyone builds 20% faster.',fx:m=>{m.build+=.2}},
 wheel:{n:'Wheelbarrow',ph:1,cost:{food:200,wood:100},tm:40,ic:'wheel',d:'Villagers 10% faster, carry +5.',fx:m=>{m.vspd+=.1;m.carry+=5}},
 masonry:{n:'Masonry',ph:1,cost:{wood:200,stone:200},tm:40,ic:'brick',d:'Buildings +20% health.',fx:m=>{m.bhp+=.2}},
 conscript:{n:'Conscription',ph:2,cost:{food:500,gold:300},tm:60,ic:'sword',d:'Units train 25% faster.',fx:m=>{m.train+=.25}},
 architecture:{n:'Architecture',ph:2,cost:{wood:400,stone:300},tm:60,ic:'brick',req:'masonry',d:'Buildings +20% more health.',fx:m=>{m.bhp+=.2}},
 gather:{n:'Wicker Baskets',ph:0,cost:{food:100,wood:100},tm:20,ic:'wheat',d:'Berries and hunting +25%.',fx:m=>{m.rate.berry+=.25;m.rate.hunt+=.25}},
 collar:{n:'Horse Collar',ph:0,cost:{food:200,wood:100},tm:30,ic:'wheat',d:'Fields +20%.',fx:m=>{m.rate.farm+=.2}},
 plow:{n:'Heavy Plow',ph:1,cost:{food:300,wood:200},tm:40,ic:'wheat',req:'collar',d:'Fields +25%.',fx:m=>{m.rate.farm+=.25}},
 axe:{n:'Double-Bit Axe',ph:0,cost:{food:150,wood:100},tm:25,ic:'axe',d:'Wood +25%.',fx:m=>{m.rate.wood+=.25}},
 saw:{n:'Bow Saw',ph:1,cost:{food:300,wood:200},tm:40,ic:'axe',req:'axe',d:'Wood +25%.',fx:m=>{m.rate.wood+=.25}},
 stonem:{n:'Stone Mining',ph:0,cost:{food:150,wood:100},tm:25,ic:'picks',d:'Stone +25%.',fx:m=>{m.rate.stone+=.25}},
 goldm:{n:'Gold Mining',ph:0,cost:{food:150,wood:100},tm:25,ic:'pickg',d:'Gold +25%.',fx:m=>{m.rate.gold+=.25}},
 goldm2:{n:'Shaft Mining',ph:1,cost:{food:300,wood:200},tm:40,ic:'pickg',req:'goldm',d:'Gold and stone +25%.',fx:m=>{m.rate.gold+=.25;m.rate.stone+=.25}},
 nets:{n:'Fishing Nets',ph:0,cost:{food:100,wood:150},tm:25,ic:'wheat',d:'Fishing +30%.',fx:m=>{m.rate.fish+=.3}},
 shipwright:{n:'Shipwright',ph:1,cost:{wood:300,gold:100},tm:40,ic:'wheel',d:'Ships +25% health and +1 armor.',fx:m=>{m.hp.shp+=.25;m.armT.shp+=1}},
 forge:{n:'Forging',ph:1,cost:{food:200,gold:100},tm:30,ic:'sword',d:'Melee units +1 attack.',fx:m=>{m.atk.m+=1}},
 iron:{n:'Iron Casting',ph:2,cost:{food:300,gold:200},tm:45,ic:'sword',req:'forge',d:'Melee units +2 attack.',fx:m=>{m.atk.m+=2}},
 fletch:{n:'Fletching',ph:1,cost:{food:200,gold:100},tm:30,ic:'arrow',d:'Archers, towers and ships +1 attack, +1 range.',fx:m=>{m.atk.p+=1;m.rng+=1}},
 bodkin:{n:'Bodkin Arrow',ph:2,cost:{food:300,gold:200},tm:45,ic:'arrow',req:'fletch',d:'Ranged +2 attack.',fx:m=>{m.atk.p+=2}},
 scale:{n:'Scale Armor',ph:1,cost:{food:200,gold:100},tm:30,ic:'shield',d:'Soldiers +1/+1 armor.',fx:m=>{m.arm[0]++;m.arm[1]++}},
 chain:{n:'Chain Mail',ph:2,cost:{food:300,gold:200},tm:45,ic:'shield',req:'scale',d:'Soldiers +2/+2 armor.',fx:m=>{m.arm[0]+=2;m.arm[1]+=2}},
 barding:{n:'Horse Barding',ph:2,cost:{food:300,gold:250},tm:45,ic:'shield',d:'Cavalry +25% health.',fx:m=>{m.hp.cav+=.25}},
 caravan:{n:'Caravan',ph:1,cost:{food:200,gold:150},tm:30,ic:'wheel',d:'Trade carts +25% gold and faster.',fx:m=>{m.trade+=.25;m.spd.trd+=.25}},
 guilds:{n:'Guilds',ph:2,cost:{food:300,gold:200},tm:40,ic:'brick',d:'Better barter prices.',fx:m=>{m.barter*=.5}},
 royal:{n:'Royal Treasury',ph:3,cost:{food:600,gold:600},tm:60,ic:'pickg',d:'Units cost 10% less and train 15% faster.',fx:m=>{m.train+=.15;m.cost.all=(m.cost.all||1)*.9}},
 hoardings:{n:'Hoardings',ph:3,cost:{wood:500,stone:400},tm:60,ic:'brick',req:'architecture',d:'Buildings +25% health. Towers and castles shoot 1 more arrow.',fx:m=>{m.bhp+=.25;m.towerArr+=1}},
 ladders:{n:'Siege Ladders',ph:2,cost:{food:200,wood:150},tm:40,ic:'brick',d:'Your foot soldiers can climb enemy walls with ladders (slowly).',fx:m=>{m.ladders=1}},
 plate:{n:'Plate Armor',ph:3,cost:{food:400,gold:350},tm:60,ic:'shield',req:'chain',d:'Soldiers +2/+3 armor.',fx:m=>{m.arm[0]+=2;m.arm[1]+=3}},
 blast:{n:'Blast Furnace',ph:3,cost:{food:400,gold:300},tm:60,ic:'sword',req:'iron',d:'Melee units +2 attack.',fx:m=>{m.atk.m+=2}},
 bracer:{n:'Bracer',ph:3,cost:{food:400,gold:300},tm:60,ic:'arrow',req:'bodkin',d:'Ranged +1 attack and +1 range.',fx:m=>{m.atk.p+=1;m.rng+=1}},
 crop:{n:'Crop Rotation',ph:3,cost:{food:400,wood:300},tm:50,ic:'wheat',req:'plow',d:'Fields +25%.',fx:m=>{m.rate.farm+=.25}},
 twoman:{n:'Two-Man Saw',ph:3,cost:{food:400,wood:300},tm:50,ic:'axe',req:'saw',d:'Wood +25%.',fx:m=>{m.rate.wood+=.25}},
 deepmine:{n:'Deep Mining',ph:3,cost:{food:400,wood:300},tm:50,ic:'picks',req:'goldm2',d:'Gold and stone +25%.',fx:m=>{m.rate.gold+=.25;m.rate.stone+=.25}},
 banking:{n:'Banking',ph:3,cost:{food:400,gold:300},tm:50,ic:'wheel',req:'caravan',d:'Trade carts +30% gold.',fx:m=>{m.trade+=.3}},
 spikes:{n:'Spiked Palisades',ph:1,cost:{wood:250,gold:50},tm:30,ic:'shield',d:'Enemies right next to your walls, palisades and gates take damage over time.',fx:m=>{m.spikes=1}},
 boil:{n:'Boiling Oil',ph:1,cost:{wood:200,gold:200},tm:40,ic:'shield',d:'Towers, castles and gates scald enemies right next to them.',fx:m=>{m.boil=1}},
 murder:{n:'Murder Holes',ph:2,cost:{stone:200,gold:200},tm:45,ic:'arrow',d:'Towers and castles shoot 1 more arrow and reach 2 tiles farther.',fx:m=>{m.towerArr+=1;m.towerRng=(m.towerRng||0)+2}},
 t_pike:{n:'Pikeman',ph:1,cost:{food:160,wood:90},tm:35,ic:'shield',upg:{from:'spear',to:'pikeman'},d:'Spearmen become Pikemen: more health, armor and bonus against cavalry.'},
 t_halberd:{n:'Halberdier',ph:3,cost:{food:300,wood:200},tm:45,ic:'shield',req:'t_pike',upg:{from:'pikeman',to:'halberd'},d:'Pikemen become Halberdiers.'},
 t_maa:{n:'Man-at-Arms',ph:1,cost:{food:100,gold:40},tm:30,ic:'sword',upg:{from:'militia',to:'manatarms'},d:'Swordsmen become Men-at-Arms.'},
 t_long:{n:'Long Swordsman',ph:2,cost:{food:200,gold:65},tm:40,ic:'sword',req:'t_maa',upg:{from:'manatarms',to:'longsword'},d:'Men-at-Arms become Long Swordsmen.'},
 t_earcher:{n:'Elite Archer',ph:2,cost:{food:180,gold:100},tm:40,ic:'arrow',upg:{from:'archer',to:'elitearcher'},d:'Archers become Elite Archers: more range and attack.'},
 t_lightcav:{n:'Light Cavalry',ph:1,cost:{food:150,gold:50},tm:30,ic:'sword',upg:{from:'scout',to:'lightcav'},d:'Scout Riders become Light Cavalry.'},
 t_cavalier:{n:'Cavalier',ph:2,cost:{food:300,gold:300},tm:45,ic:'shield',upg:{from:'knight',to:'cavalier'},d:'Knights become Cavaliers.'},
 t_paladin:{n:'Paladin',ph:3,cost:{food:600,gold:500},tm:55,ic:'shield',req:'t_cavalier',upg:{from:'cavalier',to:'paladin'},d:'Cavaliers become Paladins.'},
 t_eliteuu:{n:'Elite Unique Unit',ph:2,cost:{food:600,gold:450},tm:50,ic:'shield',d:'Your unique unit gets 25% more health and attack.',fx:m=>{m.eliteUU=1}},
 herbal:{n:'Herbal Medicine',ph:1,cost:{gold:200},tm:30,ic:'wheat',d:'Monks and buildings heal 50% faster.',fx:m=>{m.heal+=.5}}
};
const RATE={berry:.55,farm:.45,wood:.6,gold:.45,stone:.45,hunt:1.2,fish:.6,iron:.36,horse:.3};
const RT={wood:1,gold:2,stone:3,food:4,fish:5,iron:6,horse:7,he3:8},RTN=['','wood','gold','stone','food','food','iron','horse','he3'];
const RAMT=[0,200,1500,1200,200,400,960,140,2400];
const viewPhase=()=>{try{return P&&P[0]?P[0].phase||0:0}catch(_){return 0}};
/* researches that keep their effect but take a period name in later ages */
ERA_NAME.t={hoardings:[[6,'Reinforced Masonry'],[8,'Reinforced Concrete']],plate:[[6,'Steel Breastplates']],bracer:[[6,'Marksmanship']],royal:[[6,'State Treasury'],[8,'National Bank']],twoman:[[6,'Steam Sawmill']],crop:[[6,'Scientific Farming']],banking:[[6,'Central Bank']],drill:[[8,'Basic Training']],bastion:[[7,'Fortified Lines']],carto:[[7,'Aerial Survey']]};
function eraNames(){for(const [tab,map] of [[B,ERA_NAME.b],[U,ERA_NAME.u],[TECH,ERA_NAME.t]])for(const k in map){const d=tab[k];if(!d||d._n)continue;d._n=d.n;delete d.n;Object.defineProperty(d,'n',{enumerable:true,configurable:true,get(){return eraPick(map[k],viewPhase())||this._n},set(v){this._n=v}})}
 for(const [ph,from] of ERA_BLD)if(B[from])B[from].out=ph}
eraNames();
const newMods=()=>({vhp:0,varm:[0,0],vspd:0,carry:10,bhp:1,build:1,train:1,rate:{berry:0,farm:0,wood:0,gold:0,stone:0,hunt:0,fish:0},atk:{m:0,p:0},rng:0,arcRng:0,arm:[0,0],armT:{shp:0},
 hp:{cav:0,shp:0},spd:{inf:0,cav:0,trd:0},citGather:0,cost:{},shipCost:1,techCost:1,trade:1,barter:1,heal:1,towerArr:0,infRate:1,extraVil:0,gunAtk:0,gunRate:1});
/* ---------- v120: new units and buildings (behaviour in p10zf_v120.js) ---------- */
Object.assign(U,{
 theli:{n:'Transport Helicopter',hp:380,atk:0,at:'p',rng:0,arm:[2,8],spd:3,los:11,cost:{wood:200,gold:380},tm:34,ph:9,tag:'shp',rate:1,nav:1,air:1,lift:6,look:'galley',d:'Carries six soldiers. Send soldiers to it to board, fly it anywhere over land, and use Set down to land them.'},
 drone:{n:'Recon Drone',hp:90,atk:0,at:'p',rng:0,arm:[0,2],spd:4,los:15,cost:{gold:160},tm:18,ph:9,tag:'shp',rate:1,nav:1,air:1,look:'galley',d:'Unarmed eye in the sky. Send it somewhere and it circles there, showing you everything below. Too small and high for ordinary guns: it takes anti-aircraft fire or a fighter to bring one down.'},
 minesweeper:{n:'Minesweeper',hp:420,atk:8,at:'p',rng:5,arm:[3,8],spd:2,los:10,cost:{wood:180,gold:140},tm:26,ph:7,tag:'shp',rate:1.4,bon:{shp:6},nav:1,gun:1,sweep:1,sonar:1,look:'galley',d:'Finds and clears enemy sea mines nearby, and its sonar hears submarines.'},
 repairship:{n:'Repair Ship',hp:520,atk:0,at:'p',rng:0,arm:[3,8],spd:1.7,los:8,cost:{wood:260,gold:200},tm:30,ph:7,tag:'shp',rate:1,nav:1,fixer:1,look:'cog',d:'A floating workshop. Ships near it are repaired at sea, so a fleet can stay out.'},
 flamer:{n:'Flamethrower',hp:120,atk:20,at:'m',rng:2,arm:[2,3],spd:1.15,los:7,cost:{food:80,gold:95},tm:22,ph:7,tag:'inf',rate:1.1,bon:{bld:14},gun:1,flame:1,look:'musketeer',d:'Short range, but burns out bunkers, trenches, towers and anything with soldiers inside. Weak in the open.'},
 amtank:{n:'Amphibious Tank',hp:400,atk:22,at:'p',rng:5,arm:[6,20],spd:1.3,los:8,cost:{wood:220,gold:400},tm:38,ph:8,tag:'sie',rate:2.2,bon:{bld:25,inf:3,arc:3},gun:1,amph:1,look:'bombard',d:'A light tank that swims. It crosses water on its own, slowly, and comes ashore with the landing ships.'},
 motorbike:{n:'Scout Motorcycle',hp:120,atk:6,at:'p',rng:4,arm:[1,4],spd:3.4,los:13,cost:{food:60,gold:90},tm:16,ph:7,tag:'cav',rate:.9,gun:1,look:'scout',d:'The fastest thing on the ground. Sees far, fights badly.'},
 dozer:{n:'Armoured Bulldozer',hp:600,atk:0,at:'m',rng:0,arm:[10,30],spd:1.1,los:6,cost:{wood:250,gold:250},tm:34,ph:7,tag:'sie',rate:1,doze:1,look:'ram',d:'Ploughs a way through forest, flattens barbed wire and fills in enemy trenches as it drives.'},
 jammer:{n:'Radio Jammer',hp:220,atk:0,at:'m',rng:0,arm:[3,10],spd:1.4,los:8,cost:{wood:200,gold:420},tm:34,ph:9,tag:'sie',rate:1,jam:10,look:'bombard',d:'Nothing can be called in within 10 tiles of it: no barrages, air strikes, satellite passes or missiles. Enemy radar nearby goes blind.'}});
Object.assign(B,{
 seamine:{n:'Sea Mine',w:1,h:1,hp:60,cost:{wood:15,gold:30},tm:5,ph:7,los:0,flat:1,mine:1,smine:1,water:1,deepok:1,any:1,nocap:1,d:'Floats just under the surface where the enemy cannot see it. The first enemy ship to cross it is holed. Minesweepers clear them.'},
 lighthouse:{n:'Lighthouse',w:1,h:1,hp:900,cost:{stone:150,wood:50},tm:35,ph:1,los:20,d:'Sees a very long way. Put one on the coast and no fleet reaches you unannounced.'},
 tunnel:{n:'Tunnel Entrance',w:1,h:1,hp:500,cost:{wood:120,stone:80},tm:30,ph:7,los:3,any:1,tun:1,nocap:1,d:'Build two and they join up underground. Send foot soldiers to one entrance and they come out of the other.'},
 oilrig:{n:'Oil Rig',w:2,h:2,hp:1500,cost:{wood:350,gold:300},tm:55,ph:7,los:8,water:1,deepok:1,deeponly:1,any:1,rig:1,income:.4,d:'Pumps oil from under the sea. Build it on open water away from the shore. Works like a refinery, so guard it.'},
 cmdpost:{n:'Command Post',w:2,h:2,hp:1400,cost:{wood:250,stone:150,gold:300},tm:45,ph:8,los:9,d:'Radio link to the guns and the air force. Calls in an artillery barrage or an air strike on any spot you can see, and later a satellite pass.'},
 cipher:{n:'Code-breaking Station',w:2,h:2,hp:1100,cost:{wood:200,gold:400},tm:50,ph:8,los:6,d:'Reads enemy signals. Warns you when a rival is gathering an attack, loading an invasion fleet, sending paratroopers or aiming a missile.'},
 canal:{n:'Canal',w:1,h:1,hp:200,cost:{wood:20,stone:30},tm:14,ph:6,los:1,flat:1,any:1,nocap:1,canal:1,drag:1,d:'Dig through a neck of land: click and drag a line from the water\'s edge. When a piece is finished the sea flows in and ships can pass.'},
 dam:{n:'Dam',w:1,h:1,hp:1600,cost:{stone:300,wood:100},tm:50,ph:6,los:4,any:1,dam:1,d:'Build it on a ford. Open the sluices, or let the enemy break it, and every ford on the map floods for a minute: nothing crosses on foot.'}});
BUILD_TABS.eco.splice(BUILD_TABS.eco.indexOf('powerplant')+1,0,'oilrig','canal','dam');BUILD_TABS.mil.splice(BUILD_TABS.mil.indexOf('castle'),0,'cmdpost','cipher');BUILD_TABS.def.push('lighthouse','tunnel','seamine');
B.airfield.train.push('theli','drone');B.dock.train.push('minesweeper','repairship');B.factory.train.push('amtank','dozer','jammer');
for(const [ph,l] of ERA_TRAIN.barracks)if(ph>=7)l.push('flamer');for(const [ph,l] of ERA_TRAIN.stable)if(ph>=7)l.push('motorbike');for(const [ph,l] of ERA_TRAIN.dock)if(ph>=7)l.push('minesweeper','repairship');
