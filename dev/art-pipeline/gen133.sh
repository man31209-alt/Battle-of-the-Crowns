#!/bin/bash
# v133 paintings: University, Embassy, the volcano
cd /tmp/claude-0/aiart
H="Isometric building sprite for a realistic real-time strategy game: "
BP=" Detailed realistic painterly 3D-rendered look with rich textures, 2:1 isometric view from the south (camera about 30 degrees down; the square footprint appears as a diamond), warm sunlight from the upper left. No people, no vehicles. The whole structure is visible and centered with a small margin. Solid flat pure green (#00FF00) background filling the whole image, no ground plane beyond the base, no cast shadow, no text, no border."
b(){ n=$1; d=$2
 [ -f raw/$n.png ] || python3 -I gen.py $n "$H$d$BP" >/dev/null 2>&1
 python3 -I proc.py raw/$n.png $n b >/dev/null 2>&1; echo "ok $n"; }
b b_univ "a late-medieval UNIVERSITY: a handsome pale stone college built round a small cloistered courtyard, with a tall library hall with big arched leaded windows, a square bell tower with a small dome and an astronomical clock, slate roofs, a carved doorway with open books carved over it, and a brass telescope on a roof terrace, on a square paved stone base. Bright royal blue banners hanging by the door and a royal blue flag on the tower." &
b b_embassy "a small medieval EMBASSY house: an elegant two-storey town house of pale stone and dark timber with a steep red tile roof, a balcony over a fine arched door with a painted coat of arms, two flagpoles flying long bright royal blue flags, a lantern by the door, a small walled forecourt with a wrought-iron gate and a messenger's hitching post, on a square paved stone base." &
n=e_volcano
[ -f raw/$n.png ] || python3 -I gen.py $n "Isometric terrain sprite for a realistic real-time strategy game: a single steep VOLCANO mountain standing alone, a broad dark grey and brown basalt cone with rugged ridges and gullies, streaks of cooled black lava and a few thin glowing orange lava cracks running down from the rim, and a wide open crater at the summit glowing bright orange-red with molten lava inside. Its base is a rough round skirt of dark rock and scree. Seen from above in a 2:1 isometric three-quarter view (camera about 30 degrees down), warm sunlight from the upper left. No smoke, no clouds, no people, no buildings, no trees. The whole mountain is visible and centered, filling about 85% of the image width. Solid flat pure green (#00FF00) background filling the whole image, no ground plane beyond the rock, no cast shadow, no text, no border." >/dev/null 2>&1 &
wait
python3 -I proc.py raw/$n.png $n b >/dev/null 2>&1; echo "ok $n"
echo ALLDONE
# jungle trees for the Jungle map
P1="Isometric game sprite for a realistic medieval real-time strategy game: "
P2=" Realistic painterly look, 2:1 isometric view from the south (camera about 30 degrees down), warm sunlight from the upper left. The whole object is visible and centered, filling about 85% of the image. Solid flat pure green (#00FF00) background filling the whole image, no ground plane, no cast shadow, no text, no border."
t(){ n=$1; d=$2
 [ -f raw/$n.png ] || python3 -I gen.py $n "$P1$d$P2" >/dev/null 2>&1
 python3 -I proc.py raw/$n.png $n u >/dev/null 2>&1; echo "ok $n"; }
t e_jungle_0 "a single tall tropical rainforest tree with a pale buttressed trunk, a wide flat-topped umbrella crown of very dark emerald and teal-green leaves, and brown hanging lianas and vines trailing from its branches." &
t e_jungle_1 "a single tropical jungle tree with a thick mossy brown trunk wrapped in climbing vines, a dense layered crown of deep dark blue-green glossy leaves with a few red and orange flowers, and aerial roots hanging down." &
t e_jungle_2 "a single clump of tropical jungle plants: a wild banana tree with huge broad dark olive-green leaves, tall giant ferns and a short twisted tree with brown trunk behind, with a few bright red flowers." &
wait
echo ALLDONE2
