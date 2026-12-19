#!/bin/bash
cd /tmp/claude-0/aiart
P="Seamless tileable photorealistic ground texture for the terrain of a realistic 3D historical strategy game, seen from directly overhead (orthographic top-down view), covering a patch about four metres across at uniform scale: "
T=" Even soft daylight with only tiny contact shadows, natural muted colours, rich fine detail. The whole image is filled edge to edge with this ground only: no objects, no horizon, no border, no vignette, no text."
g(){ n=$1; shift; [ -f raw/$n.jpg ] || python3 -I gen.py $n "$P$*$T" >/dev/null 2>&1; python3 -I proc.py raw/$n.jpg $n t >/dev/null 2>&1; echo "ok $n"; }
g t_n_grass "short green meadow grass, dense blades with slight variation in tone and a few tiny clover leaves." &
g t_n_grass2 "longer wild grass, mixed green and olive blades with a few seed heads and small weeds." &
g t_n_dry "dry sun-yellowed grass and thin scrub with patches of bare pale earth showing through." &
g t_n_dirt "bare trodden brown earth, compacted, with small stones, a few footprints and bits of straw." &
g t_n_gravel "pale beige gravel and small pebbles pressed into dusty earth, like a worn village yard." &
g t_n_sand "fine pale beach sand with faint wind ripples and a few tiny shells and pebbles." &
wait
g t_n_rock "weathered grey bedrock with cracks, lichen spots and small loose stones." &
g t_n_forest "forest floor: brown leaf litter, twigs, pine needles, patches of moss and dark soil." &
g t_n_snow "fresh white snow with gentle drifts, faint blue shadows and a few specks of frozen grass poking through." &
g t_n_dsand "warm ochre desert sand with fine wind ripples." &
g t_n_dscrub "arid cracked tan earth with scattered small stones and a few sparse dry tufts." &
g t_n_steppe "dry steppe grassland, short pale straw-coloured and olive grass with dusty earth between the tufts." &
wait
g t_n_mars "rust-red Martian regolith, fine dust with scattered small dark basalt stones." &
g t_n_moon "grey lunar regolith, fine powder with tiny craters and small sharp stones." &
g t_n_ice "blue-white glacier ice with fine cracks and a dusting of snow." &
g t_n_seabed "shallow sandy sea bed seen through clear water: pale sand, pebbles and a little green weed." &
g t_n_pave "old irregular flagstone paving of warm grey stone with sandy joints and a little dirt." &
g t_n_mud "dark wet mud and reeds stubble at a riverbank, with small puddles." &
wait; echo DONE
