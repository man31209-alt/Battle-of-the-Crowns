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
u u_theli "a 1960s military TRANSPORT HELICOPTER in flight: a large olive-drab twin-rotor troop helicopter with a long boxy fuselage, round cabin windows, an open side door, fixed wheels and two big rotors blurred with motion, one above each end. The whole helicopter," " Team colour: a wide bright royal blue band around the rear fuselage." &
u u_drone "a modern military RECONNAISSANCE DRONE in flight: a slim pale grey unmanned aircraft with long narrow straight wings, a bulbous windowless nose, a V-shaped tail, a small pusher propeller at the back and a camera ball under the nose. The whole aircraft," " Team colour: bright royal blue wing tips and a bright royal blue band on the tail." &
u u_minesweeper "a Second World War naval MINESWEEPER: a small sturdy grey steel warship with a low hull, a single funnel, a small bridge, one small deck gun on the bow, and at the stern a sweep winch, cable drums, davits and orange torpedo-shaped paravane floats, a little white foam at the bow. No sails. The whole ship," " Team colour: a wide bright royal blue stripe along the hull and a bright royal blue flag at the stern." &
u u_repairship "a Second World War naval REPAIR SHIP: a broad grey steel auxiliary ship with a big heavy-lift crane amidships, workshops with open doors on deck, stacked steel plates, welding gear, a single funnel and a small bridge at the stern, a little white foam at the bow. No guns, no sails. The whole ship," " Team colour: a wide bright royal blue stripe along the hull and a bright royal blue flag at the stern." &
u u_flamer "a Second World War FLAMETHROWER SOLDIER on foot: one infantryman in a steel helmet and khaki uniform carrying twin steel fuel tanks on his back, holding a long flamethrower lance with a hose to the tanks and a small jet of orange flame at the nozzle. The whole soldier," " Team colour: his tunic and trousers are bright royal blue." &
u u_amtank "a Second World War AMPHIBIOUS TANK: a boxy olive-drab tracked swimming tank with a tall boat-shaped hull, a small turret with a short gun, a raised bow and track grousers shaped like paddles. The whole vehicle," " Team colour: a wide bright royal blue band around the turret and a bright royal blue pennant on the aerial." &
wait
u u_motorbike "a Second World War SCOUT MOTORCYCLE: one dispatch-rider soldier in a helmet and goggles riding an olive-drab military motorcycle with saddle bags and a rifle slung across his back. The whole motorcycle and rider," " Team colour: the rider's tunic is bright royal blue." &
u u_dozer "a military ARMOURED BULLDOZER: a heavy olive-drab tracked bulldozer with a big curved steel blade raised at the front, a boxy armoured cab with narrow vision slits, and an exhaust stack. The whole vehicle," " Team colour: a wide bright royal blue band around the cab." &
u u_jammer "a modern military RADIO JAMMING TRUCK: an olive-drab six-wheeled army truck carrying a boxy electronics shelter with a tall telescopic lattice mast, several whip aerials and a flat panel antenna on the roof. The whole vehicle," " Team colour: a wide bright royal blue band around the shelter." &
b b_lighthouse "a tall slender stone LIGHTHOUSE: a tapering round white tower with a red band, a railed gallery and a glass lantern room with a bright lamp at the top, a small stone keeper's hut at its foot, on a small square of rock. Tall and narrow." &
b b_tunnel "a military TUNNEL ENTRANCE: a low timber-framed and sandbagged mine-shaft mouth dug into a small mound of earth, with a dark opening sloping down underground, plank steps, a lantern on a post and a pile of fresh spoil beside it, on a small square of bare earth." &
b b_oilrig "an OFFSHORE OIL RIG platform seen standing alone (no sea drawn): a square steel deck on four thick yellow-painted legs with cross bracing, a tall lattice drilling derrick, a helipad on one corner, cranes, pipework, storage tanks and a flare boom with a small flame." &
wait
b b_cmdpost "a military COMMAND POST of about 1945: a sandbagged concrete bunker half sunk into the ground with a camouflage-net canopy, a tall radio mast with guy wires, a small radar dish, map table under an awning and field telephone cables, on a square of trodden earth." &
b b_cipher "a wartime CODE-BREAKING STATION: a long low green-painted wooden hut with a tar-paper roof and blackout windows, a forest of tall wire radio aerials and listening masts strung with cables above it, and a small brick annex with a ventilator, on a square of grass and gravel." &
b b_dam "a small river DAM seen standing alone (no water drawn): a short stout curved grey concrete dam wall with two steel sluice gates and a little winch house on top with a handrail walkway, fitting a small square footprint." &
b b_seamine "a single naval SEA MINE floating alone (no sea drawn): a black iron sphere studded with protruding contact horns, a short length of rusty chain hanging below it. Simple object, filling about 50% of the image." &
wait; echo finished
