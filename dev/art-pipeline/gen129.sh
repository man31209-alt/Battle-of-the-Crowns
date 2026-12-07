#!/bin/bash
# v129 paintings: nine new units (front and back) and two buildings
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
u u_c17 "a modern military C-17 style heavy JET TRANSPORT AIRCRAFT in flight: a very large grey four-engine cargo jet with a fat round fuselage, high swept wings with four big turbofan engines slung under them, a tall T-shaped tail and a bulging landing-gear fairing along the belly. The whole aircraft," " Team colour: a wide bright royal blue band around the rear fuselage and a royal blue tail tip." &
u u_tanker "a modern military AIR TANKER aircraft in flight: a large grey four-engine jet airliner-shaped refuelling plane with swept low wings, a long refuelling boom trailing from under the tail and a hose pod under each wing tip. The whole aircraft," " Team colour: a wide bright royal blue stripe along the fuselage and a royal blue tail fin." &
u u_mheli "a modern military MEDICAL EVACUATION HELICOPTER in flight: a medium single-rotor helicopter painted white and olive with a large red cross in a white square on the side door and on the nose, skids or small wheels, the main rotor blurred with motion. The whole helicopter," " Team colour: a wide bright royal blue band around the tail boom." &
wait
u u_hheli "a modern military HEAVY-LIFT HELICOPTER in flight: a huge olive-drab single-rotor cargo helicopter with a long thick fuselage, a seven-blade main rotor blurred with motion, stub wings with fuel tanks, a rear loading ramp and a cargo hook with a short cable hanging underneath. The whole helicopter," " Team colour: a wide bright royal blue band around the tail boom." &
u u_glider "a Second World War military ASSAULT GLIDER in flight: a large plywood troop glider with no engines and no propellers, a boxy olive-drab fuselage with a rounded glazed nose, very long straight high wings, a tall simple tail, and broad black and white stripes around the wings. The whole glider," " Team colour: a wide bright royal blue band around the rear fuselage." &
u u_balloon "a First World War OBSERVATION BALLOON in the air: a fat sausage-shaped grey-olive fabric kite balloon with three stabilising air fins at the back, rigging ropes hanging down to a small wicker basket with one observer in it, and a single cable trailing down below. The whole balloon and basket," " Team colour: one large bright royal blue panel on the side of the balloon." &
wait
u u_apc "a modern military ARMOURED PERSONNEL CARRIER: a boxy olive-drab tracked troop carrier with sloped front armour, a flat roof with hatches, a small machine-gun cupola on top and a rear ramp door. The whole vehicle," " Team colour: a bright royal blue flag on the aerial and a royal blue stripe along the side." &
u u_hover "a modern military HOVERCRAFT landing craft: a wide flat grey assault hovercraft riding on a fat black rubber skirt, an open cargo deck between two side cabins, a bow ramp, and two big shrouded propeller fans with rudders at the stern. The whole craft," " Team colour: bright royal blue stripes along both side cabins and royal blue fan shrouds." &
u u_minelayer "a Second World War naval MINELAYER ship: a small grey steel warship with a low stern deck carrying two rails loaded with round black horned sea mines ready to roll off the back, a single funnel, a small bridge and one light deck gun at the bow. The whole ship above its waterline," " Team colour: a bright royal blue flag at the stern and a royal blue band on the funnel." &
wait
b b_helipad "a modern military HELIPAD base: a square raised concrete landing pad with a large white circle and a big white letter H painted in the middle, yellow edge markings and small edge lights, and beside it at the back corner a small low control hut with antennas, a windsock on a pole, a fuel bowser tank and stacked crates. A bright royal blue flag on the hut." &
b b_fstrip "a military FORWARD AIRSTRIP camp: a small field base with an olive canvas command tent, a wooden watch platform with a windsock on a pole, stacked fuel drums, ammunition crates, a small radio mast and a short roll of pierced steel planking matting laid on the ground. A bright royal blue flag on a pole." &
wait
echo ALLDONE
