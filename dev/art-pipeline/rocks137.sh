#!/bin/bash
cd /tmp/claude-0/aiart
P="Isometric game sprite for a realistic historical real-time strategy game in the style of a detailed 3D-rendered strategy game: "
T=" Realistic natural look, muted earthy colours, strong warm sunlight from the upper left with clear shaded sides, 2:1 isometric view from the south with the camera about 35 degrees down. The object stands alone, centred, filling most of the frame, with NO ground, NO grass patch, NO base and NO cast shadow under it. Plain flat pure green #00FF00 background."
g(){ n=$1; shift; [ -f raw/$n.png ] || python3 -I gen.py $n "$P$*$T" >/dev/null 2>&1; python3 -I proc.py raw/$n.png $n u >/dev/null 2>&1; echo "ok $n"; }
g e_rock_0 "a cluster of three large weathered grey granite boulders with a few cracks and patches of moss and lichen." &
g e_rock_1 "a tall jagged grey granite rock outcrop, like a small crag, with ledges and a little moss." &
g e_rock_2 "a low wide heap of grey granite boulders and broken slabs with tufts of dry grass in the gaps." &
g e_rock_3 "one massive rounded grey granite boulder leaning on two smaller ones." &
g e_rock_d0 "a tall weathered red-ochre sandstone rock outcrop with layered strata, as in a desert." &
g e_rock_d1 "a cluster of rounded tan and ochre sandstone boulders, as in a desert." &
wait
g e_rock_s0 "a jagged dark grey rock outcrop with thick snow lying on its top and ledges." &
g e_rock_s1 "a cluster of dark grey boulders half covered in snow." &
g e_cliff_0 "a short straight segment of a natural rocky cliff face, about as wide as it is tall, vertical grey-brown layered rock with a grassy rim on top." &
g e_cliff_1 "a short segment of a natural rocky cliff face with a fallen scree of boulders at its foot and a grassy rim on top." &
g e_cliff_2 "a short segment of a craggy grey-brown cliff face with a cleft in the middle and a grassy rim on top." &
wait; echo DONE
