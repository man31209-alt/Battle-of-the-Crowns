#!/bin/bash
# v130 paintings: pilot, recovery vehicle, sapper; tank trap, barrage balloon, camouflage net, counter-battery radar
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
b(){ n=$1; d=$2
 [ -f raw/$n.png ] || python3 -I gen.py $n "$H$d$BP" >/dev/null 2>&1
 python3 -I proc.py raw/$n.png $n b >/dev/null 2>&1; echo "ok $n"; }
u u_pilot "a DOWNED MILITARY PILOT on foot: one airman standing in an olive flight suit with a life vest, a leather flying helmet with goggles pushed up, a parachute harness still on and a pistol holster, looking around warily. The whole figure, head to boots," " Team colour: a bright royal blue scarf round his neck and a royal blue shoulder patch." &
u u_arv "a modern military ARMOURED RECOVERY VEHICLE: an olive-drab tracked tank chassis with no gun turret, a low armoured cab, a big folded crane jib along the roof, a winch drum and a dozer blade at the front, tow cables and spare track links on the sides. The whole vehicle," " Team colour: a bright royal blue flag on the aerial and a royal blue stripe along the side." &
u u_sapper "a medieval SAPPER, a siege miner on foot: one sturdy man in a padded jack and a simple iron kettle helmet, carrying a pickaxe over his shoulder and a shovel in the other hand, with a coil of rope and a small lantern at his belt, dirt on his boots. The whole figure, head to boots," " Team colour: a bright royal blue tunic under the padded jack and a royal blue hood round his shoulders." &
wait
b b_ttrap "a short row of concrete TANK TRAPS known as dragon's teeth: five squat grey concrete pyramids with flattened tops set close together in two staggered rows on a small square concrete base, weathered and stained, with one welded steel hedgehog obstacle made of three crossed girders beside them." &
b b_bballoon "a Second World War BARRAGE BALLOON site: a big fat silver-grey fabric blimp-shaped balloon with three soft tail fins floating a short way above the ground on a taut steel cable, tethered to a winch lorry bed and sandbag ring on a small square base below it. A bright royal blue pennant flies from the cable." &
b b_camonet "a military CAMOUFLAGE NET shelter: a wide low olive and brown scrim camouflage net with leafy strips stretched over a frame of wooden poles and guy ropes, open underneath, casting a dappled look, with a few ammunition crates and jerry cans half hidden under it. A small bright royal blue marker flag at one corner pole." &
b b_cbradar "a modern military COUNTER-BATTERY RADAR station: a flat rectangular phased-array radar panel tilted up on a hydraulic mount on top of an olive-drab trailer, beside it a small generator, a cabin shelter with antennas and cables, and a low sandbag wall around the square site. A bright royal blue flag on a short mast." &
wait
echo ALLDONE
