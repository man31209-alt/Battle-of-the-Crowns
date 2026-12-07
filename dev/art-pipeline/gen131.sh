#!/bin/bash
# v131 paintings: space travel (launch pad, colony buildings, fusion plant, worker robot, space trooper, armed rover, Helium-3, Moon and Mars ground)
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
t(){ n=$1; d=$2
 [ -f raw/$n.jpg ] || python3 -I gen.py $n "$d" >/dev/null 2>&1
 python3 -I proc.py raw/$n.jpg $n t >/dev/null 2>&1; echo "ok $n"; }
u u_wbot "a near-future WORKER ROBOT for building and mining on the Moon: one sturdy human-sized machine with a boxy white and grey torso, a small sensor head with two camera eyes, two strong jointed arms, one ending in a gripper and the other holding a rock drill, standing on two thick legs, scuffed and dusty, with hazard stripes on the shoulders. The whole machine, head to feet," " Team colour: bright royal blue chest plate and royal blue upper arm panels." &
u u_trooper "a near-future SPACE TROOPER: one soldier in a bulky white armoured pressure suit with a round helmet and gold mirrored visor, a life-support backpack, grey armour plates on chest and knees, holding a compact rifle across the body. The whole figure, helmet to boots," " Team colour: bright royal blue shoulder pads and a royal blue stripe down each arm and on the backpack." &
u u_rover "a near-future ARMED ROVER for the Moon and Mars: a low six-wheeled buggy with big wire-mesh wheels on rocker suspension, a white and grey open frame body, a small pressurised cab with a dark window, a dish antenna and a turret with a long gun on top. The whole vehicle," " Team colour: bright royal blue body side panels and a small royal blue flag on the aerial." &
wait
b b_spaceport "a ROCKET LAUNCH PAD with no rocket on it: a big square grey concrete pad with scorch marks and a round flame pit in the middle, a tall red steel lattice service tower standing on one back corner with swing arms, two white spherical fuel tanks, floodlight masts and a small low control bunker with a dish antenna. The centre of the pad is empty. A bright royal blue flag flies on the bunker." &
b b_hab "a HABITAT DOME for a colony on the Moon: a large round white segmented dome with a few small round windows glowing warm, a cylindrical airlock tunnel door at the front, a radio mast and dish on top, pipes and tanks around the base, on a round grey metal foundation ring. A wide bright royal blue band runs around the dome and a royal blue flag flies from the mast." &
b b_dome "a small LIVING DOME for a Moon colony: a low clear glass geodesic dome with a white frame, with small green plants and bunk modules visible inside, a short airlock tube at the front, on a round grey metal base. A bright royal blue band runs round the base ring." &
b b_solar "a SOLAR ARRAY for a Moon colony: two rows of large tilted dark blue-black solar panels with a silver grid on white metal frames, a small battery box and cables, on a square grey metal base. A small bright royal blue marker flag on one corner post." &
wait
b b_greenhouse "a GREENHOUSE for a colony on Mars: a long half-cylinder tunnel of clear panels on a white rib frame, rows of bright green crops clearly visible inside, a white airlock module at one end, water tanks and pipes beside it, on a rectangular grey metal base. A bright royal blue band is painted round the airlock module." &
b b_he3depot "a HELIUM-3 STORAGE DEPOT for a Moon colony: three upright white cylindrical pressure tanks with pale cyan glowing gauge strips, joined by pipes and valves, a loading ramp and a few glowing pale-cyan crystal ore crates, on a square grey metal base. A bright royal blue band is painted round each tank." &
b b_laser "a near-future LASER DEFENCE TURRET: a squat white and grey armoured pedestal with a rotating head carrying a long barrel with a glowing red lens at the tip, cooling fins and a small sensor dome, on a small round grey metal base. A bright royal blue band runs round the pedestal." &
b b_fusion "a near-future FUSION POWER PLANT: a big white ring-shaped torus reactor hall with a glowing pale-cyan core visible through a band of windows, two short cooling towers with a wisp of steam, heavy pipes, transformers and a low control building, on a square concrete base. A wide bright royal blue band is painted round the reactor hall and a royal blue flag flies on the control building." &
wait
[ -f raw/e_he3.png ] || python3 -I gen.py e_he3 "Object sprite for a realistic real-time strategy game: a small outcrop of HELIUM-3 ORE: a cluster of pale cyan glowing translucent crystals growing out of a low mound of grey moon rock and dust.$T$E Centered, filling about 70% of the image. Solid flat pure green (#00FF00) background filling the whole image, no ground plane, no cast shadow, no text, no border." >/dev/null 2>&1
python3 -I proc.py raw/e_he3.png e_he3 u >/dev/null 2>&1; echo "ok e_he3"
t t_moon "Seamless tileable top-down ground texture for a strategy game: grey lunar regolith, fine pale grey moon dust with tiny pebbles and a few very small shallow pits, even flat lighting, no large craters, no horizon, no shadows, no objects, no text. Uniform all over so it tiles without visible seams." &
t t_mars "Seamless tileable top-down ground texture for a strategy game: Mars soil, fine rusty orange-red dust with small scattered dark stones and faint wind ripples, even flat lighting, no large rocks, no horizon, no shadows, no objects, no text. Uniform all over so it tiles without visible seams." &
wait
echo ALLDONE
# v131 part 3: colony life
b b_battery "a BATTERY BANK for a Moon colony: two rows of chunky white and grey battery cabinets with glowing green charge indicator strips and cooling fins, thick power cables running into a junction box, on a square grey metal base. A bright royal blue stripe is painted along the top of each cabinet." &
b b_garage "a ROVER GARAGE for a Moon colony: a low wide half-cylinder hangar of white ribbed metal with one large open roller door at the front showing a lit workshop inside with a robotic repair arm and tool racks, spare wire-mesh wheels stacked outside, on a square grey metal base. A wide bright royal blue band runs over the roof." &
b b_spjam "a JAMMING MAST for a Moon colony: one tall slim grey steel lattice mast held by guy wires, topped with a cluster of angular antenna panels and a small spinning dish, a single equipment box with blinking lights at its foot, on a small square grey metal base. A small bright royal blue flag near the top." &
b b_shield "an ENERGY SHIELD GENERATOR building: a squat round white and grey armoured base with heavy cooling fins and cables, and on top a large glowing pale cyan crystal emitter ring held by three curved metal prongs, humming with light. A wide bright royal blue band runs round the base." &
wait
[ -f raw/e_ice.png ] || python3 -I gen.py e_ice "Object sprite for a realistic real-time strategy game: a small outcrop of WATER ICE on the Moon: a cluster of jagged white and very pale blue frosty ice blocks, opaque like packed snow, sitting on a low mound of grey moon rock and dust.$T$E Centered, filling about 70% of the image. Solid flat pure green (#00FF00) background filling the whole image, no ground plane, no cast shadow, no text, no border." >/dev/null 2>&1
python3 -I proc.py raw/e_ice.png e_ice u >/dev/null 2>&1; echo "ok e_ice"
# v131 launch paintings: made with genx.py NAME SIZE PROMPT (any size; writes raw/NAME.png).
# e_sprocket (1024x1536, green background, then proc.py ... u), fx_flame and fx_smoke (painted on pure black; alpha is taken
# from brightness, see HANDOFF v131), i_lift0/1/2 (1024x1536 backdrops, ground at the bottom and space at the top, shrunk to 360x540).
