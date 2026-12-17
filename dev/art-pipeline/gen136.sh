#!/bin/bash
# v136 paintings: kennel, war dog, falconer, bear, drone swarm, war memorial, guard house, constable, ice moon ground
cd /tmp/claude-0/aiart
U="Unit sprite for a realistic historical real-time strategy game: "
T=" seen from an isometric three-quarter view from above (camera about 30 degrees down),"
F=" facing toward the lower right."
Bk=" facing away from the camera toward the upper right, so we see the back three-quarter view."
E=" Realistic proportions and realistic painterly detail, warm sunlight from the upper left."
G=" Centered, filling about 80% of the image height. Solid flat pure green (#00FF00) background filling the whole image, no ground, no grass, no water, no cast shadow, no text, no border."
H="Isometric building sprite for a realistic historical real-time strategy game: "
BP=" Detailed realistic painterly 3D-rendered look with rich textures, 2:1 isometric view from the south (camera about 30 degrees down; the square footprint appears as a diamond), warm sunlight from the upper left. No people, no vehicles, no aircraft. The whole structure is visible and centered with a small margin. Solid flat pure green (#00FF00) background filling the whole image, no ground plane beyond the base, no cast shadow, no text, no border."
u(){ n=$1; d=$2; k=$3
 [ -f raw/$n.png ] || python3 -I gen.py $n "$U$d$T$F$E$k$G" >/dev/null 2>&1
 [ -f raw/${n}_b.png ] || python3 -I gen.py ${n}_b "$U$d$T$Bk$E$k$G" >/dev/null 2>&1
 python3 -I proc.py raw/$n.png $n u >/dev/null 2>&1; python3 -I proc.py raw/${n}_b.png ${n}_b u >/dev/null 2>&1; echo "ok $n"; }
u1(){ n=$1; d=$2
 [ -f raw/$n.png ] || python3 -I gen.py $n "$U$d$T$F$E$G" >/dev/null 2>&1
 python3 -I proc.py raw/$n.png $n u >/dev/null 2>&1; echo "ok $n"; }
b(){ n=$1; d=$2
 [ -f raw/$n.png ] || python3 -I gen.py $n "$H$d$BP" >/dev/null 2>&1
 python3 -I proc.py raw/$n.png $n b >/dev/null 2>&1; echo "ok $n"; }
t(){ n=$1; d=$2
 [ -f raw/$n.png ] || python3 -I gen.py $n "$d" >/dev/null 2>&1
 python3 -I proc.py raw/$n.png $n t >/dev/null 2>&1; echo "ok $n"; }
u u_wardog "a big powerful medieval WAR DOG, a brindle mastiff, standing alert on all four legs, wearing a wide spiked leather collar and a padded bright royal blue cloth coat strapped over its back. Just the one dog, no handler. Full body" &
u u_falconer "a medieval FALCONER on foot: a lean man in a bright royal blue tunic, brown hood and long leather boots, a satchel at his hip, holding up his left arm in a thick leather gauntlet with a hooded peregrine falcon perched on it. Full body in a natural standing pose" &
u u_constable "a TOWN WATCH CONSTABLE on foot: a sturdy man in a long bright royal blue coat with brass buttons, a dark wide-brimmed hat and boots, carrying a wooden truncheon in one hand and a lit iron lantern in the other. Full body in a natural standing pose" &
u u_swarm "a DRONE SWARM: a tight flying cluster of seven small matt dark-grey military quadcopter drones with tiny red lights and bright royal blue stripes on their bodies, hovering close together at slightly different heights. Only the small drones, seen in the air" &
wait
u1 a_bear "a large BROWN BEAR walking on all four legs, heavy shaggy brown fur, mouth slightly open. Full body in a natural walking pose" &
u1 a_bear_carc "a dead BROWN BEAR lying on its side, a hunted animal carcass with shaggy brown fur, limp and still. The whole body lying flat" &
b b_kennel "a medieval army KENNEL: a low timber-framed shed with a thatched roof and three arched dog doors along the front, a small yard fenced with stout wooden palings and a gate, a water trough, straw on the ground and feeding bowls, on a square patch of trodden earth. A bright royal blue pennant on a pole at the gate. No dogs." &
b b_memorial "a WAR MEMORIAL: a tall pale stone obelisk on a three-step square stone plinth, a bronze sword and laurel wreath fixed on its front, stone tablets carved with rows of tiny names, wreaths of red flowers laid on the steps, four low stone posts joined by chains at the corners, on a square of stone paving. A bright royal blue flag hanging from a pole beside it." &
b b_guardhouse "a small town GUARD HOUSE of the watch: a stout two-storey stone building with a slate roof, a heavy studded oak door painted bright royal blue, one barred cell window, an iron lantern on a bracket by the door, a small wooden notice board and a rack of halberds against the wall, on a square cobbled base. A bright royal blue flag on a short pole over the door." &
t t_icemoon "Seamless tileable top-down ground texture for a strategy game: the frozen surface of an ice moon, pale blue-white ice with fine pale cracks and thin darker blue-grey fracture lines, a light dusting of frost, even flat lighting, no large ridges, no horizon, no shadows, no objects, no text. Uniform all over so it tiles without visible seams." &
wait
