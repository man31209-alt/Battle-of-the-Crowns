#!/bin/bash
# modern airfield (World War / Modern eras)
cd /tmp/claude-0/aiart
POST="Detailed realistic painterly 3D-rendered look with rich textures, 2:1 isometric view from the south (camera about 30 degrees down; the square footprint appears as a diamond), warm sunlight from the upper left. At least one bright royal blue flag or banner. No people. The whole structure is visible and centered with a small margin. Solid flat pure green (#00FF00) background filling the whole image, no ground plane beyond the square base, no cast shadow, no text, no border."
one(){ n=$1; d=$2
 [ -f raw/$n.png ] || python3 -I gen.py $n "Isometric building sprite for a realistic historical real-time strategy game: $d $POST" >/dev/null 2>&1
 python3 -I proc.py raw/$n.png $n b >/dev/null 2>&1; echo "ok $n"; }
one b_airfield_e3 "a 1940s-to-modern MILITARY AIRBASE on a square concrete apron: a large arched corrugated-steel aircraft hangar with tall sliding doors standing open and the nose and propeller of a parked fighter plane just visible inside, a small square control tower with a glazed observation cab, a rotating radar dish and radio mast on its roof, an orange windsock on a pole, a fuel bowser truck, stacked olive-drab crates and fuel drums, painted yellow taxi lines on the grey concrete apron in front of the hangar doors. The front half of the square base is open flat concrete."
echo finished
