#!/bin/bash
# v134 paintings: Scrap Yard, Fish Pond, Brickworks, Guildhall, Border Post, Sound Mirror, sacred sites, victory garden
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
t(){ n=$1; d=$2
 [ -f raw/$n.png ] || python3 -I gen.py $n "Isometric game sprite for a realistic medieval real-time strategy game: $d Realistic painterly look, 2:1 isometric view from the south (camera about 30 degrees down), warm sunlight from the upper left. The whole object is visible and centered, filling about 85% of the image. Solid flat pure green (#00FF00) background filling the whole image, no ground plane, no cast shadow, no text, no border." >/dev/null 2>&1
 python3 -I proc.py raw/$n.png $n u >/dev/null 2>&1; echo "ok $n"; }
b b_scrapyard "a nineteenth-century SCRAP YARD: a fenced yard of corrugated iron sheets and timber posts, heaped with rusty scrap metal, old boiler plates, cart wheels, bent rails and broken gun barrels, a brick furnace shed with a tall iron chimney, a hand crane with a chain and hook, a weighing scale and a stack of clean iron ingots by the gate, on a square patch of oily bare earth. A bright royal blue painted sign board over the gate and a royal blue flag on the shed." &
b b_fishpond "a medieval FISH POND: a neat square stew pond of still dark green-blue water edged with rough stones and reeds, silver carp just visible under the surface and one fish jumping, a small wooden jetty with a landing net and wicker fish baskets, a tiny thatched hut for the pond keeper, a wooden sluice gate at one corner, set in a square of trimmed grass bank. A bright royal blue pennant on a pole by the hut." &
b b_brickworks "a medieval BRICKWORKS: a large round beehive brick kiln with a smoking top and an arched fire mouth glowing orange, an open timber drying shed with a tiled roof full of rows of pale unfired bricks, neat tall stacks of finished red bricks, a clay pit with a wheelbarrow and wooden brick moulds on a bench, on a square patch of red-brown trampled earth. A bright royal blue banner hanging on the drying shed." &
b b_guildhall "a medieval GUILDHALL: a handsome two-storey town hall with a ground floor of open stone arches and an upper floor of dark timber framing with white plaster, a steep tiled roof with a small clock turret and weathervane, carved painted guild signs hanging along the front (a hammer, a wheat sheaf, an axe, a pick), wide stone steps and a notice board, on a square paved stone base. Long bright royal blue banners hanging from the upper windows and a royal blue flag on the turret." &
b b_borderpost "a single BORDER POST marker: one tall stout wooden post painted in bright royal blue and white diagonal stripes, set in a small cairn of piled grey stones, with a carved wooden shield board near the top, a small iron lantern on a bracket and a little royal blue pennant at the very top. Just the one post, tall and slender, on a tiny round patch of bare earth." &
b b_soundmirror "a First World War era ACOUSTIC SOUND MIRROR listening station: a huge thick upright slab of pale weathered concrete with a deep smooth bowl-shaped dish hollowed into its front face, about four times the height of a man, with a steel pole and a trumpet-shaped listening horn standing at the focus in front of the dish, a small sandbagged listening trench with a wooden hut and field telephone wires beside it, on a square concrete base. A bright royal blue painted band along the top of the slab and a small royal blue flag on the hut." &
t e_shrine_0 "an ancient STONE CIRCLE sacred site: a ring of nine tall rough weathered grey standing stones, two of them capped with a lintel stone, around a low flat altar stone in the middle with a small fire bowl on it, moss and lichen on the stones, on a round patch of short worn grass." &
t e_shrine_1 "an ancient hilltop SHRINE sacred site: a small round open temple of six weathered pale stone columns holding a broken ring of stone lintels, with a carved stone altar in the middle, wide worn circular steps all round, offerings of flowers and clay jars on the steps and ivy climbing one column, on a round patch of short grass." &
t e_garden "a small wartime VEGETABLE GARDEN plot: a tidy little rectangular kitchen garden with neat rows of cabbages, carrots, leeks and runner beans climbing a cane frame, a low wooden picket fence round it, a watering can, a spade stuck in the earth and a wheelbarrow of vegetables, on dark tilled soil." &
wait
echo ALLDONE
