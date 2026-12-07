#!/bin/bash
# v128 paintings: the sea fort in the later ages (Industrial/Great War, World War/Modern, Robotic)
cd /tmp/claude-0/aiart
H="Isometric building sprite for a realistic historical real-time strategy game: "
BP=" Detailed realistic painterly 3D-rendered look with rich textures, 2:1 isometric view from the south (camera about 30 degrees down; the square footprint appears as a diamond), warm sunlight from the upper left. At least one bright royal blue flag or banner. No people, no vehicles. The whole structure is visible and centered with a small margin. Solid flat pure green (#00FF00) background filling the whole image, no ground plane beyond the base, no cast shadow, no text, no border."
b(){ n=$1; d=$2
 [ -f raw/$n.png ] || python3 -I gen.py $n "$H$d$BP" >/dev/null 2>&1
 python3 -I proc.py raw/$n.png $n b >/dev/null 2>&1; echo "ok $n"; }
b b_seafort_e2 "a First World War era SEA FORT standing in open water: a squat round fort of riveted grey armour plate and concrete rising straight out of the sea on its own stone base, with two large armoured naval gun turrets with long steel barrels on the flat roof, a ring of casemate gun ports, a searchlight and a signal mast. Only the fort and a thin ring of stone base, no water." &
b b_seafort_e3 "a modern SEA FORT standing in open water: a squat round reinforced-concrete fortress rising straight out of the sea on its own concrete base, with two modern grey automatic naval gun turrets on the flat roof, a rotating radar dish, antenna masts, and a helicopter landing circle painted on the roof. Only the fort and a thin ring of concrete base, no water." &
b b_seafort_e4 "a near-future SEA FORT standing in open water: a squat round fortress of smooth angular dark grey composite armour rising straight out of the sea on its own concrete base, with three sleek remote-controlled rail-gun turrets with long square barrels on the flat roof, a phased-array radar panel, sensor domes and thin strips of glowing blue light. Only the fort and a thin ring of base, no water." &
wait
echo ALLDONE
