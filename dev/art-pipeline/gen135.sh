#!/bin/bash
# v135 paintings: the ancient ruins on Mars (two looks)
cd /tmp/claude-0/aiart
t(){ n=$1; d=$2
 [ -f raw/$n.png ] || python3 -I gen.py $n "Isometric game sprite for a realistic science-fiction real-time strategy game set on Mars: $d Realistic painterly look, 2:1 isometric view from the south (camera about 30 degrees down), warm sunlight from the upper left. The whole object is visible and centered, filling about 85% of the image. Solid flat pure green (#00FF00) background filling the whole image, no ground plane, no cast shadow, no text, no border." >/dev/null 2>&1
 python3 -I proc.py raw/$n.png $n u >/dev/null 2>&1; echo "ok $n"; }
t e_mruin_0 "ANCIENT ALIEN RUINS half buried in rust-red Martian sand: a ring of seven tall slender dark basalt monoliths, some leaning and one fallen and broken, carved with fine geometric spiral grooves that glow very faintly pale turquoise, around a low cracked round dais of dark stone with a small worn pyramid-shaped capstone in the middle, drifts of red-orange dust piled against the stones, on a round patch of red Martian sand and pebbles. No people, no vehicles, no plants." &
t e_mruin_1 "ANCIENT ALIEN RUINS half buried in rust-red Martian sand: the broken remains of a small stepped pyramid temple of huge dark weathered stone blocks, its top collapsed, with a tall narrow doorway framed by two cracked obelisks carved with fine geometric line patterns that glow very faintly pale turquoise, tumbled blocks and a toppled obelisk in front, drifts of red-orange dust on every ledge, on a round patch of red Martian sand and pebbles. No people, no vehicles, no plants." &
wait
echo ALLDONE
