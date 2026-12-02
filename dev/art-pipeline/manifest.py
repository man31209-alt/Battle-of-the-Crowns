import json
BG=" Solid flat pure green (#00FF00) background filling the whole image, no ground, no grass, no cast shadow, no text, no border."
BLD=("Isometric building sprite for a realistic medieval real-time strategy game: {d}. Detailed realistic painterly 3D-rendered look with rich textures, "
 "2:1 isometric view from the south (camera about 30 degrees down; the square footprint appears as a diamond whose left, right and bottom corners touch the edges of the building), "
 "warm sunlight from the upper left. Any banners, flags or awnings are royal blue. The whole building is visible and centered with a small margin."+BG)
UNIT=("Unit sprite for a realistic medieval real-time strategy game: {d}. Full body in a natural standing pose, seen from an isometric three-quarter view from above (camera about 30 degrees down), "
 "facing toward the lower right. Realistic proportions and realistic painterly detail, warm sunlight from the upper left. {tc}Centered, filling about 80% of the image height."+BG)
TC="Team colour: the main cloth (tabard, surcoat, sash or horse caparison) is royal blue. "
STY={
 'west':"Western European medieval style: tan limestone and timber-framed walls with cream plaster, terracotta tile roofs, wooden doors",
 'east':"East Asian style (Chinese, Japanese and Korean): white plaster walls, red lacquered wooden pillars and beams, dark grey curved tiled pagoda roofs with upturned eaves, stone base",
 'mid':"Middle Eastern and Mediterranean style: sandstone and whitewashed walls, flat roofs, pointed arches, domes with turquoise tiles, wooden lattice windows",
 'norse':"Northern European Norse and Celtic style: dark timber log and plank walls, steep wooden-shingle and thatched roofs, carved dragon-head gable ends, stone foundations"}
COMMON={'well':"a small stone village well with a wooden roof, winch, rope and bucket",'farmstead':"a farmstead / mill: a farm building with a small windmill or watermill wheel, sacks of grain and baskets",
 'storehouse':"a lumber and mining storehouse: an open-sided shed with stacked logs, stone blocks and gold ore carts",'corral':"a small livestock corral: wooden fence pen with a feeding trough and a small shelter",
 'barracks':"military barracks: a long barracks hall with a training yard, weapon racks with spears and shields",'range':"an archery range: a building with an open shooting yard, straw archery targets and bow racks",
 'stable':"a horse stable: a long stable with stalls, hay bales and a fenced paddock",'sentry':"a tall narrow wooden watchtower on stilts with a small roofed lookout platform",
 'outpost':"a small wooden outpost: a short lookout post with a torch brazier and a ladder",'smith':"a blacksmith forge: a workshop with a glowing forge, anvil, chimney smoke, armour and tools",
 'market':"a market: several market stalls with colourful awnings, crates of fruit, barrels and trade goods",'workshop':"a siege workshop: a big timber workshop with a half-built catapult, logs and a crane",
 'tower':"a tall stone defensive tower with arrow slits and crenellated top"}
SIG={'tc':"a town center: the main hall of the town with a central keep or tower, several connected buildings, stairs, barrels and crates",
 'house':"a small family house / cottage",'castle':"a large castle fortress: thick stone walls, corner towers, a gatehouse and a central keep",
 'temple':"a monastery / place of worship",'wonder':"a monumental wonder of the world, grand and richly decorated"}
CIV={'english':"English (Plantagenet England): Norman stone and Tudor timber framing, slate and red tile roofs",
 'french':"French: pale limestone, blue-grey slate roofs, pointed conical turrets, Gothic arches",
 'germans':"Holy Roman Empire (German): half-timbered walls, steep dark red tile roofs, Romanesque towers",
 'castilians':"Castilian Spanish: warm ochre stone, red clay tile roofs, Moorish-influenced arches",
 'poles':"Polish: brick Gothic architecture, red brick walls, steep roofs with green copper accents",
 'byzantines':"Byzantine: brick and marble, round arches, big domes with gold mosaics",
 'saracens':"Saracen (Arab): sandstone, slender minarets, onion and ribbed domes, horseshoe arches",
 'ottomans':"Ottoman Turkish: white stone, grey lead domes, pencil minarets, arcaded courtyards",
 'persians':"Persian: glazed blue and turquoise tilework, iwans with tall pointed arches, bulbous domes",
 'malians':"Malian (Sahel): mud-brick adobe walls with protruding wooden beams (toron), rounded earthen towers",
 'ethiopians':"Ethiopian: dressed stone and wood with round thatched roofs and carved rock-hewn details",
 'vikings':"Viking: dark tarred timber longhouses, carved dragon gable ends, turf and shingle roofs",
 'celts':"Celtic: round stone and timber buildings with conical thatch roofs, knotwork carvings",
 'scots':"Scottish: rough grey granite, crow-stepped gables, slate roofs, tower-house style",
 'rus':"Rus (Kievan): carved wooden architecture, onion domes, steep tented roofs",
 'japanese':"Japanese: white plaster, dark timber, layered curved grey tile roofs, stone bases",
 'chinese':"Chinese: red lacquered pillars, yellow and green glazed tile roofs with upturned eaves",
 'koreans':"Korean: wooden halls with colourful dancheong painted eaves, grey tile roofs, stone platforms",
 'mongols':"Mongol: felt yurts (gers) on wooden platforms with painted doors, wooden palisade"}
CIVSTY={'english':'west','french':'west','germans':'west','castilians':'west','poles':'west','byzantines':'mid','saracens':'mid','ottomans':'mid','persians':'mid','malians':'mid','ethiopians':'mid','vikings':'norse','celts':'norse','scots':'norse','rus':'norse','japanese':'east','chinese':'east','koreans':'east','mongols':'east'}
REG={'west':"Western European",'norse':"Northern European (Norse, Celtic, Scottish and Rus)",'east':"East Asian (Chinese, Japanese, Korean)",'steppe':"Mongol steppe",'mid':"Middle Eastern (Byzantine, Arab, Turkish, Persian)",'africa':"West and East African (Malian, Ethiopian)"}
MIL={'spear':"{r} spearman: light infantry with a long spear, simple helmet and padded jacket",
 'pikeman':"{r} pikeman: infantry with a very long pike, helmet and padded armour",
 'halberd':"{r} halberdier: heavy infantry with a halberd, steel helmet and mail armour",
 'militia':"{r} swordsman militia: light infantry with a sword and round shield, simple helmet",
 'manatarms':"{r} man-at-arms: infantry with a sword and shield, mail hauberk and helmet",
 'longsword':"{r} long swordsman: veteran infantry with a long sword and shield, mail and plate pieces",
 'champ':"{r} champion: elite heavy infantry with a two-handed great sword, full plate armour",
 'archer':"{r} archer: light archer with a bow drawn, quiver of arrows, hood",
 'elitearcher':"{r} elite archer: veteran archer with a bow, quiver, light mail shirt",
 'xbow':"{r} crossbowman: soldier holding a crossbow, quiver of bolts, helmet",
 'scout':"{r} scout rider: light cavalryman on a fast horse with a sword, light leather armour",
 'lightcav':"{r} light cavalry: horseman with a sabre and light mail on a swift horse",
 'knight':"{r} knight: armoured cavalryman on a warhorse with a lance and shield",
 'cavalier':"{r} cavalier: heavily armoured cavalryman in plate on a barded warhorse with a lance",
 'paladin':"{r} paladin: elite knight in ornate full plate on a fully barded warhorse with a plumed helmet and lance",
 'monk':"{r} monk / priest: robed holy man holding a staff, gentle pose",
 'king':"{r} king: a crowned monarch in rich robes over armour, holding a sword"}
SHARED={'u_spy':"a spy: a cloaked hooded figure with a dagger, dark clothes",'u_wagon':"a supply wagon: a covered wooden wagon pulled by an ox",'u_trader':"a trade cart: a two-wheeled cart loaded with goods pulled by a horse",
 'u_ram':"a battering ram: a roofed wooden siege ram on wheels with an iron ram head",'u_mangonel':"a mangonel catapult: a wooden torsion catapult on wheels",'u_stower':"a siege tower: a tall wooden siege tower on wheels covered in hides",
 'u_treb':"a trebuchet: a large wooden counterweight trebuchet",'u_fishboat':"a small wooden fishing boat with a sail and nets",'u_merchant':"a merchant cog ship with a single square sail and cargo",
 'u_cog':"a transport cog: a wide wooden sailing ship with a square sail",'u_fireship':"a fire ship: a small galley loaded with burning barrels and smoke",'u_demoship':"a demolition ship: a small boat packed with powder barrels",
 'u_galley':"a war galley: a long wooden warship with oars, a square sail and a ram"}
ANI={'a_sheep':"a fluffy white sheep",'a_deer':"a red deer stag with antlers",'a_boar':"a wild boar with tusks",'a_wolf':"a grey wolf, snarling",'a_bandit':"a ragged medieval bandit with a club and a hood, brown and grey clothes"}
UU={'longbow':"English longbowman: tall archer with a huge yew longbow, padded jack",'gendarme':"French gendarme: heavy knight in full plate on a barded warhorse with a lance",
 'landsknecht':"German landsknecht: mercenary with a huge two-handed Zweihander sword, slashed puffed sleeves and a feathered hat",'jinete':"Castilian jinete: light horseman throwing javelins, round leather shield",
 'cataphract':"Byzantine cataphract: rider and horse both in scale armour, with a lance",'mameluke':"Saracen camel rider with a curved scimitar",
 'berserker':"Viking berserker: bare-armed warrior in a wolf pelt with a big axe and round shield",'woad':"Celtic woad raider: warrior with blue painted skin, long sword, no armour",
 'samurai':"Japanese samurai: lacquered armour, kabuto helmet, katana",'chukonu':"Chinese chu ko nu soldier with a repeating crossbow",
 'mangudai':"Mongol horse archer on a small steppe horse with a composite bow",'highlander':"Scottish highlander with a claymore and a kilt",
 'hussar':"Polish winged hussar on a horse with feathered wings on his back and a long lance",'druzhina':"Rus druzhina warrior with a conical helmet, mail and an axe",
 'janissary':"Ottoman janissary with a matchlock musket and a tall white hat",'savaran':"Persian savaran heavy cavalryman in lamellar armour with a lance",
 'hwarang':"Korean hwarang archer with a bow and colourful robes",'gbeto':"West African gbeto woman warrior with a machete-like blade",'shotel':"Ethiopian shotel warrior with a sickle-shaped sword and a round shield"}
HERO={'h_scots':"Robert the Bruce, Scottish warrior king with a crown on his helmet and a battle axe",'h_poles':"Jadwiga, crowned Polish queen on horseback with a sword",
 'h_rus':"Alexander Nevsky, Rus prince on horseback in mail with a conical helmet",'h_ottomans':"Mehmed the Conqueror, Ottoman sultan on horseback with a turban",
 'h_persians':"Shah Ismail, Persian shah on horseback with a red-staffed turban and sabre",'h_koreans':"Yi Sun-sin, Korean admiral in armour with a sword",
 'h_malians':"Sundiata Keita, Malian emperor on horseback with a spear",'h_ethiopians':"Lalibela, Ethiopian emperor-king in robes with a cross staff",
 'h_english':"Richard the Lionheart, crusader king on a warhorse, crowned great helm",'h_french':"Joan of Arc, young woman in shining plate armour on a white horse holding a banner",
 'h_germans':"Frederick Barbarossa, red-bearded emperor on horseback with a crown",'h_castilians':"El Cid, Castilian knight hero on a white horse with a sword",
 'h_byzantines':"Belisarius, Byzantine general on horseback in gilded armour",'h_saracens':"Saladin, Sultan on horseback in mail with a turban and scimitar",
 'h_vikings':"Harald Hardrada, huge Viking king with an axe and round shield",'h_celts':"William Wallace, Scottish rebel with a huge claymore and a kilt",
 'h_japanese':"Minamoto Yoshitsune, Japanese warrior in ornate samurai armour with a katana",'h_chinese':"Yue Fei, Chinese general in ornate armour with a spear",
 'h_mongols':"Subutai, Mongol general on horseback with a composite bow"}
CIVREG={'english':'west','french':'west','germans':'west','castilians':'west','poles':'west','vikings':'norse','celts':'norse','scots':'norse','rus':'norse','japanese':'east','chinese':'east','koreans':'east','mongols':'steppe','byzantines':'mid','saracens':'mid','ottomans':'mid','persians':'mid','malians':'africa','ethiopians':'africa'}
A=[]
def add(name,kind,prompt):A.append({'name':name,'kind':kind,'prompt':prompt})
for k,v in ANI.items():add(k,'u',UNIT.format(d=v,tc=''))
for k,v in SHARED.items():add(k,'u',UNIT.format(d=v,tc="Team colour: the sail, canopy or cloth covers are royal blue. "))
order=['west','norse','mid','east','steppe','africa']
for reg in order:
  civs=[c for c,r in CIVREG.items() if r==reg]
  for c in civs:add('u_villager_'+c,'u',UNIT.format(d=f"{CIV[c].split(':')[0]} medieval peasant villager worker carrying a tool, simple working clothes",tc="Team colour: a royal blue tunic or shirt. "))
  for t,d in MIL.items():
    if reg=='steppe' and t in('pikeman','halberd','champ','longsword','manatarms','xbow'):continue
    add(f'u_{t}_{reg}','u',UNIT.format(d=d.format(r=REG[reg]),tc=TC))
  sty={'west':'west','norse':'norse','mid':'mid','east':'east','steppe':None,'africa':None}[reg]
  if sty:
    for t,d in COMMON.items():add(f'b_{t}_{sty}','b',BLD.format(d=d+", "+STY[sty]))
  for c in civs:
    for t,d in SIG.items():add(f'b_{t}_{c}','b',BLD.format(d=d+" in "+CIV[c]))
for k,v in UU.items():add('u_'+k,'u',UNIT.format(d=v,tc=TC))
for k,v in HERO.items():add('u_'+k,'u',UNIT.format(d=v+", heroic and distinctive",tc=TC))
B2=[]
for a in A:
  B2.append(a)
  if a['kind']=='u' and not a['name'].startswith('a_'):
    p=a['prompt'].replace('facing toward the lower right','facing away from the camera toward the upper right, so we see the back three-quarter view of them')
    B2.append({'name':a['name']+'_b','kind':'u','prompt':p})
A=B2
A=[a for a in A if a['name'] not in ('u_mangonel_b','u_cog','u_cog_b')]
json.dump(A,open('/home/claude/aiart/manifest.json','w'),indent=0)
print(len(A),sum(1 for a in A if a['kind']=='b'),sum(1 for a in A if a['kind']=='u'))
ENVP="Isometric game sprite for a realistic medieval real-time strategy game: {d}. Realistic painterly look, 2:1 isometric view from the south (camera about 30 degrees down), warm sunlight from the upper left. The whole object is visible and centered, filling about 85% of the image. Solid flat pure green (#00FF00) background filling the whole image, no ground plane, no cast shadow, no text, no border."
ENV={
'e_tree_0':"a single tall broadleaf oak tree with a full rounded leafy dark green crown and thick trunk",
'e_tree_1':"a single broadleaf beech tree with a lighter green leafy crown and smooth grey trunk",
'e_tree_2':"a single tall dark green European pine tree, conical",
'e_tree_3':"a single birch tree with a white trunk and light green leaves",
'e_tree_4':"a single tall spruce fir tree, dense dark green",
'e_tree_5':"a single chestnut tree with a broad bushy green crown",
'e_palm_0':"a single desert date palm tree with a tall curved trunk and green fronds",
'e_palm_1':"a single short desert palm tree with fronds and a cluster of dates",
'e_snowtree_0':"a single snow-covered pine tree, snow on its branches",
'e_snowtree_1':"a single snow-covered bare winter tree with frosted branches",
'e_gold':"a gold mine: a pile of rocks glittering with veins and nuggets of gold ore",
'e_stone':"a stone quarry: a pile of large grey granite boulders and cut stone blocks",
'e_berry':"a wild berry bush covered in red and purple berries",
'e_field':"a flat ripe wheat farm field, square plot of golden wheat with furrows, seen from above at an isometric angle, the plot is a flat diamond shape",
'e_dock':"a wooden harbour dock: plank pier on wooden pilings with a small boathouse, crates, rope coils and a crane, royal blue banner",
}
for k,v in ENV.items():A.append({'name':k,'kind':'e','prompt':ENVP.format(d=v)})
json.dump(A,open('/home/claude/aiart/manifest.json','w'),indent=0)
print('env added',len(A))
INTP="Interior scene background painting for a medieval strategy game: inside {d}, seen from the front at eye level like a stage set, {s}. Warm natural light, one royal blue banner or cloth somewhere on the wall. The lower third of the image is an open empty floor where characters will stand. No people, no animals. Realistic painterly style with rich textures, like a detailed Age of Empires illustration. No text."
IREG={'west':'Western European medieval style: stone and timber, plaster, oak beams','norse':'Norse and Celtic style: carved dark timber, wattle, furs, round shields, a central hearth','mid':'Middle Eastern style: sandstone, pointed arches, turquoise and cobalt tilework, carpets, brass lamps','east':'East Asian style: red lacquered pillars, paper screens, tatami or polished wood, dark tiled eaves, paper lanterns','steppe':'Mongol steppe style: the inside of a large felt ger tent, lattice walls, painted roof poles, felt rugs, a central stove','africa':'West and East African medieval style: mud-brick and plaster walls, carved wooden posts, woven mats and baskets, patterned textiles'}
ITYP={'house':'a family home with a hearth, a table with bread and pots, a bed and shelves','tc':'the great hall of a town centre: a long feasting table, a raised dais with a chair of state, banners and a large hearth','castle':'a castle throne room: a throne on a dais, tall pillars, tapestries, weapons and torches','temple':'a place of worship: candles, an altar, columns and coloured light from high windows','market':'a covered market hall: stalls of cloth, spices, pottery and produce, scales and crates','smith':'a blacksmith forge: a glowing forge with bellows, an anvil, racks of weapons and armour, a quenching barrel','barracks':'a barracks training hall: weapon racks, training dummies, armour stands and bunks'}
IONE={'range':'an archery hall: straw targets along the back wall, racks of bows and arrows','stable':'a horse stable: wooden stalls with hay, saddles and harness on pegs, water troughs','farmstead':'a granary mill: millstones, sacks of grain, baskets and hanging herbs','storehouse':'a storehouse: stacked timber, stone blocks, crates of ore and barrels','dock':'a boathouse: a half-built boat on trestles, nets, oars, ropes and barrels','workshop':'a siege workshop: a half-built catapult, timber, ropes, pulleys and tools','tower':'a tower guardroom: a narrow stone room with arrow slits, spears, a brazier and a ladder','sentry':'a small wooden watch post room: a lookout window, a bench, a horn and spears','wonder':'a grand ceremonial hall of breathtaking splendour: soaring columns, gold, mosaics and huge banners'}
for t,d in ITYP.items():
  for r,sd in IREG.items():A.append({'name':f'i_{t}_{r}','kind':'i','prompt':INTP.format(d=d,s=sd)})
for t,d in IONE.items():A.append({'name':f'i_{t}','kind':'i','prompt':INTP.format(d=d,s='medieval style')})
json.dump(A,open('/home/claude/aiart/manifest.json','w'),indent=0)
print('interiors added',len(A))
TEXP="Seamless tileable ground texture seen from directly above, for a realistic painterly medieval strategy game: {d}. Flat even daylight, no strong shadows, no objects, no horizon, no perspective, the texture fills the entire image edge to edge. Painterly realistic detail. No text."
for k,v in {'t_grass':"lush meadow grass with small clover and tiny flowers, varied greens",'t_dirt':"packed brown earth with footprints, small pebbles and sparse dry grass",'t_sand':"warm golden sand with gentle ripples and a few small stones",'t_snow':"fresh snow with soft wind ripples and faint blue shadows"}.items():A.append({'name':k,'kind':'t','prompt':TEXP.format(d=v)})
json.dump(A,open('/home/claude/aiart/manifest.json','w'),indent=0)
print('textures added',len(A))
