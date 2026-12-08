#!/bin/bash
# v132 paintings: astronaut; regolith mine, ice drill, colony storehouse, research lab, reactor, med bay, landing beacon, trooper barracks, robot works, missile battery, radar dish, airlock gate (closed and open)
cd /tmp/claude-0/aiart
U="Unit sprite for a realistic real-time strategy game: "
T=" seen from an isometric three-quarter view from above (camera about 30 degrees down),"
F=" facing toward the lower right."
Bk=" facing away from the camera toward the upper right, so we see the back three-quarter view."
E=" Realistic proportions and realistic painterly detail, warm sunlight from the upper left."
G=" Centered, filling about 80% of the image height. Solid flat pure green (#00FF00) background filling the whole image, no ground, no grass, no water, no cast shadow, no text, no border."
H="Isometric building sprite for a realistic real-time strategy game: "
BP=" Detailed realistic painterly 3D-rendered look with rich textures, 2:1 isometric view from the south (camera about 30 degrees down; the square footprint appears as a diamond), warm sunlight from the upper left. No people, no vehicles. The whole structure is visible and centered with a small margin. Solid flat pure green (#00FF00) background filling the whole image, no ground plane beyond the base, no cast shadow, no text, no border."
u(){ n=$1; d=$2; k=$3
 [ -f raw/$n.png ] || python3 -I gen.py $n "$U$d$T$F$E$k$G" >/dev/null 2>&1
 [ -f raw/${n}_b.png ] || python3 -I gen.py ${n}_b "$U$d$T$Bk$E$k$G" >/dev/null 2>&1
 python3 -I proc.py raw/$n.png $n u >/dev/null 2>&1; python3 -I proc.py raw/${n}_b.png ${n}_b u >/dev/null 2>&1; echo "ok $n"; }
b(){ n=$1; d=$2
 [ -f raw/$n.png ] || python3 -I gen.py $n "$H$d$BP" >/dev/null 2>&1
 python3 -I proc.py raw/$n.png $n b >/dev/null 2>&1; echo "ok $n"; }
u u_astro "a near-future ASTRONAUT colony worker: one person in a slim white spacesuit with a clear bubble helmet showing a human face, a small life-support backpack, a tool belt, carrying a hand drill in one hand and a sample case in the other, unarmed. The whole figure, helmet to boots," " Team colour: bright royal blue stripes on the arms and legs and a royal blue backpack cover." &
b b_regmine "an automatic REGOLITH MINE for a Moon colony: a squat white and grey steel mining rig with a big rotating bucket-wheel digger on a boom, a hopper, a short conveyor belt pouring grey rock dust onto a heap, and a small control cabin, on a square grey metal base. A bright royal blue band on the cabin and a small royal blue flag." &
b b_icedrill "an ICE DRILL for a colony on the Moon or Mars: a slim white steel drilling derrick with a drill string going down into a frosty hole, two round insulated white tanks with frost on them, steaming pipes and a pump, on a square grey metal base with patches of white ice. A bright royal blue band round each tank." &
b b_cstore "a COLONY STOREHOUSE for a Moon colony: a low wide white half-cylinder storage hangar with a big roller door half open showing stacked metal crates and glowing pale-blue canisters inside, more crates and a small crane arm outside, on a square grey metal base. A wide bright royal blue stripe along the roof." &
wait
b b_splab "a RESEARCH LAB for a Moon colony: a cluster of two joined white modules, one a round observatory dome with a slit and a telescope, the other a boxy laboratory with big lit windows, antennas, a small satellite dish and sample tanks, on a square grey metal base. A bright royal blue band round the dome and a royal blue flag." &
b b_reactor "a small nuclear REACTOR power plant for a Moon colony: a thick squat white containment dome with heavy ribs, beside it two tall radiator fin panels glowing faint orange, coolant pipes, a control block with a warning trefoil sign, on a square grey metal base. A wide bright royal blue band round the containment dome." &
b b_medbay "a MED BAY for a Moon colony: a small white rounded module with a large red cross on a white roof panel, a glowing airlock door with a ramp, an oxygen tank rack and a small antenna, on a square grey metal base. A bright royal blue band round the module." &
b b_spbeacon "a LANDING BEACON for rockets on the Moon: one slim white lattice mast on a small tripod base with a bright flashing orange lamp on top, a small dish and two strobe lights, and a ring of four small ground lights around it, on a small round grey metal plate. A bright royal blue pennant on the mast." &
wait
b b_spbarracks "a TROOPER BARRACKS for a Moon colony: a long low armoured white and grey bunker module with a rounded roof, small slit windows, a wide airlock door with a ramp, a rack of rifles and helmets outside, an antenna mast and sandbag-like grey regolith bags along one side, on a square grey metal base. A wide bright royal blue stripe along the roof and a royal blue flag on the mast." &
b b_robotworks "a ROBOT WORKS factory for a Moon colony: a boxy white and grey industrial module with a big open bay door showing a robot arm assembling a half-built walking robot under bright lights, a short chimney vent, gantry crane rail and stacked parts crates, on a square grey metal base. A wide bright royal blue stripe above the door and a royal blue flag." &
b b_spmissile "a MISSILE BATTERY for a Moon colony: an armoured grey turret base carrying a tilted box launcher with six missile tubes, three white missiles with red tips showing, a small targeting radar beside it and ammunition canisters, on a square grey metal base with hazard stripes. A bright royal blue panel on the launcher side." &
b b_spradar "a RADAR DISH station for a Moon colony: one large white parabolic dish antenna tilted toward the sky on a sturdy steel pedestal, beside it a small white equipment cabin with a blinking mast, cables on the ground, on a square grey metal base. A bright royal blue band round the pedestal and a royal blue flag." &
wait
PRE="Isometric strategy-game building sprite in the classic 2:1 dimetric view from above, painterly realistic style, soft daylight from the upper left, crisp detail. A single free-standing wide GATE seen alone, with NO wall attached on either side. Its footprint is a rectangle three times as long as it is deep, with its long side running diagonally from the upper-left of the image down to the lower-right, and its long front face turned toward the lower-left. Nearly the whole length of that front face is ONE single very wide, tall gateway with only a narrow pier at each end. The building fills the image."
POST="Only a thin strip of grey metal plate under it, no courtyard, no other buildings, no people. Plain solid bright green #00FF00 background, no text, no shadow on the background."
n=b_spgate
[ -f raw/$n.png ] || python3 -I gen.py $n "$PRE A near-future AIRLOCK GATE for a Moon colony: a thick white and grey armoured metal pier at each end with warning lights and a small control panel, joined across the top by a heavy white beam with a row of lamps, and a very wide heavy grey steel blast door with yellow-and-black hazard stripes along its lower edge closed across the whole opening. A royal-blue stripe along the top beam. $POST" >/dev/null 2>&1
python3 -I proc.py raw/$n.png $n b >/dev/null 2>&1
[ -f raw2/${n}_open.png ] || python3 -I edit.py $n "Exactly the same image with the same building, size, position, angle and green background, but the gate is now OPEN: the heavy steel blast door is raised fully up into the top beam, leaving a clear wide open passage right through between the two piers. Change nothing else." ${n}_open >/dev/null 2>&1
python3 -I gopen.py $n
echo ALLDONE
