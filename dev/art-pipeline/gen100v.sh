#!/bin/bash
# v100: neutral villages (the capturable hamlets) for each era
cd /tmp/claude-0/aiart
H="Isometric building sprite for a realistic historical real-time strategy game: "
T=" on a square of trodden earth and grass. Detailed realistic painterly 3D-rendered look with rich textures, 2:1 isometric view from the south (camera about 30 degrees down; the square footprint appears as a diamond whose left, right and bottom corners touch the edges of the object), warm sunlight from the upper left. Neutral colours only: natural wood, stone, plaster, thatch and undyed cloth; absolutely no flags, no banners, no blue and no heraldry. No people. The whole hamlet is visible and centered with a small margin. Solid flat pure green (#00FF00) background filling the whole image outside the ground square, no cast shadow, no text, no border."
g(){ [ -f raw/$1.png ] || python3 -I gen.py "$1" "$2"; }
g b_village "${H}a tiny neutral medieval farming hamlet of about 1200: three small plain cottages with timber frames, wattle-and-daub walls and thatched roofs set around a small yard with a round stone well, a hay rick, a wattle fence, a handcart and a few chickens,$T" &
g b_village_e1 "${H}a tiny neutral country hamlet of about 1650: three small plain cottages with whitewashed stone walls, small leaded windows and steep clay-tile roofs with brick chimneys, set around a small yard with a stone well with a wooden winding frame, a woodpile, a low stone wall and a wheelbarrow,$T" &
g b_village_e2 "${H}a tiny neutral country hamlet of about 1890: three small plain red-brick cottages with slate roofs, sash windows and brick chimneys, set around a small cobbled yard with a cast-iron hand water pump, a picket fence, a gas lamp post, milk churns and a bicycle,$T" &
g b_village_e3 "${H}a tiny neutral country hamlet of about 1960: three small plain rendered bungalows with tiled roofs, a television aerial, a small parked plain grey car, a red-and-white-free plain water standpipe, garden hedges, a wooden telegraph pole and a paved yard,$T" &
wait; echo finished
