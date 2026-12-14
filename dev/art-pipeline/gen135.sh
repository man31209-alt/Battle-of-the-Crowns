#!/bin/bash
# v135 paintings: Mars ruins, lava tubes, artefact, shipwreck, observatory, decorations, salvage ship
cd /tmp/claude-0/aiart
t(){ n=$1; d=$2
 [ -f raw/$n.png ] || python3 -I gen.py $n "Isometric game sprite for a realistic science-fiction real-time strategy game set on Mars: $d Realistic painterly look, 2:1 isometric view from the south (camera about 30 degrees down), warm sunlight from the upper left. The whole object is visible and centered, filling about 85% of the image. Solid flat pure green (#00FF00) background filling the whole image, no ground plane, no cast shadow, no text, no border." >/dev/null 2>&1
 python3 -I proc.py raw/$n.png $n u >/dev/null 2>&1; echo "ok $n"; }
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
t e_mruin_0 "ANCIENT ALIEN RUINS half buried in rust-red Martian sand: a ring of seven tall slender dark basalt monoliths, some leaning and one fallen and broken, carved with fine geometric spiral grooves that glow very faintly pale turquoise, around a low cracked round dais of dark stone with a small worn pyramid-shaped capstone in the middle, drifts of red-orange dust piled against the stones, on a round patch of red Martian sand and pebbles. No people, no vehicles, no plants." &
t e_mruin_1 "ANCIENT ALIEN RUINS half buried in rust-red Martian sand: the broken remains of a small stepped pyramid temple of huge dark weathered stone blocks, its top collapsed, with a tall narrow doorway framed by two cracked obelisks carved with fine geometric line patterns that glow very faintly pale turquoise, tumbled blocks and a toppled obelisk in front, drifts of red-orange dust on every ledge, on a round patch of red Martian sand and pebbles. No people, no vehicles, no plants." &
t e_tube_1 "the MOUTH OF A LAVA TUBE CAVE on the Moon: a wide dark collapsed skylight pit in pale grey lunar rock, a rough oval opening with broken ledges and a rubble ramp of grey boulders leading down into deep black shadow, fine grey dust all round, on a round patch of pale grey lunar regolith. No people, no vehicles, no plants." &
t e_tube_2 "the MOUTH OF A LAVA TUBE CAVE on Mars: a wide dark collapsed skylight pit in rust-red basalt, a rough oval opening with broken layered ledges and a rubble ramp of red-brown boulders leading down into deep black shadow, drifts of orange dust all round, on a round patch of red Martian sand. No people, no vehicles, no plants." &
t e_artefact "a small ANCIENT ALIEN ARTEFACT: a smooth dark metal many-sided crystal-shaped object the size of a football, covered in fine geometric engraved lines that glow pale turquoise, resting in an open padded aluminium carrying case. Just the one small object." &
wait
t e_seawreck "a SUNKEN SHIPWRECK seen in shallow sea: the broken dark wooden and rusted iron hull of a sunken ship lying tilted, mostly under the surface, with only a snapped mast, part of the bow and a few ribs sticking up out of a small ring of pale foamy water, seaweed and barnacles on the timbers. Only the wreck and the small ring of foam around it." &
b b_observ "a nineteenth-century astronomical OBSERVATORY: a round white-painted stone tower building with a large green-copper hemispherical dome on top, the dome slit open with the brass barrel of a big telescope pointing out at the sky, a small brick annex with tall windows and a railed viewing balcony, stone steps to a panelled door, on a square paved stone base. A bright royal blue flag on a pole beside the dome and royal blue painted door." &
b b_statue "a town square STATUE: a weathered bronze statue of a king on a rearing horse holding a sword aloft, on a tall carved pale stone pedestal with a plaque, set on a small square of stone paving with four low stone corner posts joined by chains. A bright royal blue cloth sash draped across the pedestal." &
b b_fountain "a town square FOUNTAIN: a round pale stone basin full of clear blue water with a carved three-tier stone centrepiece and water spilling down from bowl to bowl, small spouting jets around the rim, set on a small square of stone paving. Small bright royal blue pennants on four short posts at the corners." &
wait
b b_flowerbed "a small ornamental town FLOWER GARDEN: a neat square garden bed edged with low clipped box hedge and a low white stone kerb, packed with rows of red, yellow, white and pink flowers, a small round topiary bush at each corner and a little stone sundial in the middle, on a square of raked gravel. A cluster of bright royal blue flowers forming the centre ring." &
b b_flagpole "a single tall town FLAGPOLE: one very tall slender white-painted wooden flagpole with a gilded ball on top, flying a large plain bright royal blue flag rippling in the wind, set in a small stepped square stone plinth with a brass plaque. Just the one tall slender pole and its flag." &
b b_clocktower "a town CLOCK TOWER: a tall slender square tower of pale dressed stone and red brick with a big round white clock face with black hands on each side near the top, an open arched belfry with a bronze bell above the clocks, a steep slate spire with a gilded weathervane, an arched doorway at the foot, on a small square paved stone base. Long bright royal blue banners hanging down two sides below the clock faces." &
u u_salvage "a nineteenth-century steam SALVAGE SHIP: a broad sturdy tug-like working vessel with a black iron hull and timber deck, a tall thin funnel with a wisp of smoke, a big timber and iron lifting derrick crane at the stern with chains and a hanging hook, a diving bell and coils of rope on deck, a small wheelhouse. A bright royal blue band round the funnel and a royal blue flag at the stern." "" &
wait
echo ALLDONE
