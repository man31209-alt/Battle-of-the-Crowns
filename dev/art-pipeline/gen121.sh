#!/bin/bash
# v120 paintings: nine new units (front and back) and six new buildings
cd /tmp/claude-0/aiart
U="Unit sprite for a realistic historical real-time strategy game: "
T=" seen from an isometric three-quarter view from above (camera about 30 degrees down),"
F=" facing toward the lower right."
Bk=" facing away from the camera toward the upper right, so we see the back three-quarter view."
E=" Realistic proportions and realistic painterly detail, warm sunlight from the upper left."
G=" Centered, filling about 80% of the image height. Solid flat pure green (#00FF00) background filling the whole image, no ground, no grass, no water, no cast shadow, no text, no border."
H="Isometric building sprite for a realistic historical real-time strategy game: "
BP=" Detailed realistic painterly 3D-rendered look with rich textures, 2:1 isometric view from the south (camera about 30 degrees down; the square footprint appears as a diamond), warm sunlight from the upper left. At least one bright royal blue flag or banner. No people, no vehicles. The whole structure is visible and centered with a small margin. Solid flat pure green (#00FF00) background filling the whole image, no ground plane beyond the base, no cast shadow, no text, no border."
u(){ n=$1; d=$2; k=$3
 [ -f raw/$n.png ] || python3 -I gen.py $n "$U$d$T$F$E$k$G" >/dev/null 2>&1
 [ -f raw/${n}_b.png ] || python3 -I gen.py ${n}_b "$U$d$T$Bk$E$k$G" >/dev/null 2>&1
 python3 -I proc.py raw/$n.png $n u >/dev/null 2>&1; python3 -I proc.py raw/${n}_b.png ${n}_b u >/dev/null 2>&1; echo "ok $n"; }
b(){ n=$1; d=$2
 [ -f raw/$n.png ] || python3 -I gen.py $n "$H$d$BP" >/dev/null 2>&1
 python3 -I proc.py raw/$n.png $n b >/dev/null 2>&1; echo "ok $n"; }
u u_mortar "a First World War MORTAR TEAM: one infantry soldier in a khaki uniform and steel helmet kneeling beside a short stubby trench mortar tube on a baseplate with a bipod, holding a finned mortar bomb above the muzzle. The soldier and mortar together," " Team colour: a bright royal blue armband and bright royal blue collar patches." &
u u_awacs "a modern AIRBORNE EARLY WARNING aircraft in flight: a grey four-engine propeller-less jet transport aircraft with swept wings and a very large flat round rotating radar disc mounted on two struts above the rear fuselage. The whole aircraft," " Team colour: a bright royal blue stripe along the fuselage and a bright royal blue tail fin." &
u u_elephant "an ancient WAR ELEPHANT standing square on all four legs: a huge grey Asian elephant with long tusks, wearing a quilted armour blanket and a wooden howdah tower on its back holding a mahout driver and one spearman. The whole elephant," " Team colour: the armour blanket and the howdah drapes are bright royal blue with gold trim." &
wait
u u_bridgelayer "a Second World War armoured BRIDGE-LAYING vehicle: a turretless olive-drab tank hull on tracks carrying a long folded steel scissors bridge lying flat on top of the hull, overhanging front and rear. The whole vehicle," " Team colour: a wide bright royal blue band painted across the hull side." &
u u_chariot "an ancient two-wheeled WAR CHARIOT pulled by two horses standing square on all four legs: a light wooden chariot with spoked wheels, a driver holding the reins and an archer beside him with a bow. Horses, chariot and crew together," " Team colour: the horses wear bright royal blue blankets and the chariot sides are painted bright royal blue." &
u u_horsearcher "a medieval steppe HORSE ARCHER: a rider in a fur-trimmed coat and pointed helmet on a small sturdy horse standing square on all four legs, drawing a short recurved bow, a quiver at the hip. Horse and rider together," " Team colour: the rider's coat and the saddle blanket are bright royal blue." &
wait
u u_assassin "a medieval ASSASSIN on foot: a slim figure in a dark hooded cloak and soft boots, face in shadow, holding a short dagger low in one hand. The whole figure," " Team colour: a bright royal blue sash around the waist and bright royal blue lining visible inside the cloak." &
[ -f raw/a_pirate.png ] || python3 -I gen.py a_pirate "${U}an 18th century PIRATE SHIP under sail: a weathered dark wooden two-masted brigantine with patched dirty grey-brown sails, a row of cannon ports, and a plain black flag at the masthead. The whole ship,$T$F$E No blue anywhere.$G" >/dev/null 2>&1
python3 -I proc.py raw/a_pirate.png a_pirate u >/dev/null 2>&1; echo ok pirate
b b_abm "a modern ANTI-MISSILE BATTERY: a sandbagged concrete pad with a boxy olive-drab launcher holding four angled missile tubes pointing up, and beside it a flat-faced phased-array radar panel on a trailer and a small control cabin." &
b b_shelter "a Second World War AIR-RAID SHELTER: a low half-buried reinforced concrete bunker with a rounded earth-covered roof with grass on top, a heavy steel door at the bottom of a short sandbagged stair, a ventilation pipe and a hand-cranked siren on a pole." &
wait
b b_fueldepot "a military FUEL DEPOT: three large cylindrical steel fuel storage tanks painted pale grey with ladders and pipes, a row of stacked oil drums and a small pump house inside a low earth bank." &
b b_ammodump "a military AMMUNITION DUMP: neat stacks of wooden ammunition crates and artillery shells under olive-drab camouflage netting on poles, surrounded by a low wall of sandbags, with a small guard hut." &
b b_beacon "a medieval BEACON TOWER: a slim round rough-stone watchtower with a wooden stair, topped by an open iron fire basket piled with firewood, unlit." &
wait
b b_beacon_lit "a medieval BEACON TOWER at alarm: a slim round rough-stone watchtower with a wooden stair, topped by an open iron fire basket with a big bright orange signal fire blazing and smoke rising." &
b b_seafort "a 19th century SEA FORT standing in open water: a squat round granite gun fort rising straight out of the sea on its own stone base, with a ring of cannon embrasures, a flat roof with two heavy guns and a small lighthouse lantern. Only the fort and a thin ring of stone base, no water." &
b e_cave "a natural CAVE MOUTH in a grey rock outcrop: a dark arched cave opening about the height of a man set in a mound of weathered grey boulders with a little moss and a few small bushes. No flag, no banner, nothing blue." &
wait
echo ALLDONE
