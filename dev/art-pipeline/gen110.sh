#!/bin/bash
# loading dock (pier): where troops board transports
cd /tmp/claude-0/aiart
POST="Detailed realistic painterly 3D-rendered look with rich textures, 2:1 isometric view from the south (camera about 30 degrees down; the square footprint appears as a diamond), warm sunlight from the upper left. At least one bright royal blue flag or banner. No ships, no people. The whole structure is visible and centered with a small margin. Solid flat pure green (#00FF00) background filling the whole image, no water drawn, no ground plane, no cast shadow, no text, no border."
one(){ n=$1; d=$2
 [ -f raw/$n.png ] || python3 -I gen.py $n "Isometric building sprite for a realistic historical real-time strategy game: $d $POST" >/dev/null 2>&1
 python3 -I proc.py raw/$n.png $n b >/dev/null 2>&1; echo "ok $n"; }
one b_pier "a medieval troop LOADING DOCK: a broad low square timber wharf on stout wooden pilings with a wide open plank deck, a sloping wooden boarding ramp down one seaward side, mooring posts with rope, a few stacked shields, spear racks and supply barrels along one edge, and a small open-sided timber shelter with a thatched roof in one corner. Mostly open deck so soldiers can form up on it." &
one b_pier_e2 "a troop embarkation quay of about 1890: a broad low square stone-and-iron wharf with a cobbled open deck, an iron gangway ramp down one seaward side, cast-iron bollards with rope, gas lamps, stacked ammunition crates and kit bags along one edge, and a small brick harbour-master hut with a slate roof in one corner. Mostly open deck so soldiers can form up on it." &
one b_pier_e3 "a 1940s military embarkation hard: a broad low square concrete wharf with painted loading lanes on an open deck, a steel landing-craft ramp down one seaward side, steel bollards, floodlight mast, stacked olive-drab crates and fuel drums along one edge, and a small corrugated-iron hut in one corner. Mostly open deck so soldiers and vehicles can form up on it." &
wait; echo finished
