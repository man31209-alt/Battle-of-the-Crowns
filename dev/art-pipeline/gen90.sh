#!/bin/bash
# v90: later-age walls and roads (textures), supply lorries, lookout posts, modern factory
cd /tmp/claude-0/aiart
TX="Seamless tileable texture, flat orthographic view straight on with even soft light, no perspective, no shadows cast across it, no objects, no text, no border, filling the whole square image edge to edge: "
U="Unit sprite for a realistic historical real-time strategy game: "
T=" seen from an isometric three-quarter view from above (camera about 30 degrees down),"
F=" facing toward the lower right."
Bk=" facing away from the camera toward the upper right, so we see the back three-quarter view."
E=" Realistic proportions and realistic painterly detail, warm sunlight from the upper left."
G=" Centered, filling about 80% of the image height. Solid flat pure green (#00FF00) background filling the whole image, no ground, no grass, no cast shadow, no text, no border."
BU="Isometric building sprite for a realistic historical real-time strategy game: "
BT=". Detailed realistic painterly 3D-rendered look with rich textures, 2:1 isometric view from the south (camera about 30 degrees down; the square footprint appears as a diamond whose left, right and bottom corners touch the edges of the building), warm sunlight from the upper left. A small bright royal blue flag flies from it. The whole building is visible and centered with a small margin. Solid flat pure green (#00FF00) background filling the whole image, no ground, no grass, no cast shadow, no text, no border."
LA="a military supply lorry of about 1916 as a museum piece: an early open-cab motor truck with solid rubber tyres on spoked wheels, a flat radiator and brass lamps, a wooden cargo bed loaded with crates under a bright royal blue canvas tilt cover. No people. The whole vehicle,"
LB="a modern military cargo truck of about 1990 as a museum piece: a six-wheeled olive-drab army truck with a square cab and big off-road tyres, the cargo bed covered by a bright royal blue canvas tarpaulin, crates visible at the tailgate. No people. The whole vehicle,"
g(){ [ -f raw/$1.png ] || python3 -I gen.py "$1" "$2"; }
g t_wallbrick "${TX}a wall of weathered dark red Victorian bricks in regular running bond with pale grey mortar joints, painterly realistic." &
g t_wallconc "${TX}a wall of poured reinforced concrete, pale grey with faint horizontal board-form lines, a few hairline cracks, small tie holes and light rain streaks, painterly realistic." &
g t_setts "${TX}a road surface of neat rectangular grey granite setts laid in straight even rows with thin dark joints, seen from directly above, painterly realistic." &
g t_asphalt "${TX}a road surface of dark grey asphalt tarmac with fine gravel grain, subtle patches and a few faint cracks, no road markings, seen from directly above, painterly realistic." &
g u_wagon_e2 "$U$LA$T$F$E$G" &
g u_wagon_e2_b "$U$LA$T$Bk$E$G" &
g u_wagon_e3 "$U$LB$T$F$E$G" &
g u_wagon_e3_b "$U$LB$T$Bk$E$G" &
g b_outpost_e2 "${BU}a military observation post of about 1915: a tall timber-framed lookout platform on four braced wooden legs with a ladder, a plank parapet and a small corrugated-iron roof, a ring of sandbags and a coil of barbed wire around the foot, a field telephone wire running down${BT}" &
g b_outpost_e3 "${BU}a modern military guard tower of about 1990: a slim steel lattice watch tower with a small enclosed cabin with windows on top, a searchlight and a radio antenna on the roof, a steel stair, concrete barrier blocks and a short chain-link fence around the foot${BT}" &
g b_factory_e3 "${BU}a modern manufacturing plant of about 1980: a long low steel-clad factory hall with a ribbed metal roof with skylights and vents, a glass-fronted office block at one end, roller loading doors with a parked lorry trailer, two slim steel exhaust stacks, pipework and a storage silo, on a concrete yard${BT}" &
wait
echo finished
