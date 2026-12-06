#!/bin/bash
# v124 paintings: the upgraded look of ten medieval buildings
cd /tmp/claude-0/aiart
H="Isometric building sprite for a realistic medieval real-time strategy game: "
BP=" Detailed realistic painterly 3D-rendered look with rich textures, 2:1 isometric view from the south (camera about 30 degrees down; the square footprint appears as a diamond), warm sunlight from the upper left. At least one bright royal blue flag or banner. No people, no animals, no vehicles. The whole structure is visible and centered with a small margin. Solid flat pure green (#00FF00) background filling the whole image, no ground plane beyond the base, no cast shadow, no text, no border."
b(){ n=$1; d=$2
 [ -f raw/$n.png ] || python3 -I gen.py $n "$H$d$BP" >/dev/null 2>&1
 python3 -I proc.py raw/$n.png $n b >/dev/null 2>&1; echo "ok $n"; }
b b_tc_up "a medieval stone KEEP: a tall square great tower (donjon) of grey stone with crenellated battlements, four corner turrets, arrow slits and a heavy wooden door reached by a stone stair, standing inside a low crenellated stone curtain wall with a small cobbled yard and a timber lean-to against the wall." &
b b_house_up "a medieval MANOR HOUSE: a large two-storey stone and half-timbered manor with a steep clay-tiled roof, two tall chimneys, mullioned windows, a stone porch and a small low-walled front garden." &
b b_sentry_up "a FORTIFIED wooden WATCHTOWER: a tall narrow timber watchtower on a mortared stone base, with a roofed fighting platform, overhanging wooden hoardings, round shields hung on the rails and a ring of sharpened stakes around its foot." &
wait
b b_tower_up "a FORTIFIED stone defensive TOWER: a tall narrow round grey stone tower with a wide overhanging machicolated and crenellated top, wooden hoardings, arrow slits, a conical slate roof and a splayed buttressed base." &
b b_storehouse_up "a medieval GUILD HALL: a grand timber-framed two-storey hall with carved gables and a slate roof, a hoist beam over a loft door, and neat stacks of barrels, crates, sawn timber and cut stone in front." &
b b_farmstead_up "a medieval GRANARY GUILD: a large stone tithe barn with a huge thatched roof and big double doors, a small raised timber granary on staddle stones beside it, piles of grain sacks and sheaves of wheat." &
wait
b b_barracks_up "a medieval barracks with a DRILL YARD: a long stone and timber barracks hall with a tiled roof, and in front a low-walled sanded training yard holding wooden practice dummies, weapon racks with swords and spears, and a row of shields." &
b b_range_up "a medieval ARCHERY RANGE with a drill yard: a timber longhouse with an open roofed shooting gallery, a fenced sanded yard with a row of round straw archery targets on stands, racks of longbows and barrels of arrows." &
b b_stable_up "a large medieval STABLE block with a drill yard: an L-shaped timber and stone stable with a thatched roof, a hay loft and open stall doors, and a fenced sanded riding arena with a jousting quintain, water troughs and hay bales (no horses)." &
wait
b b_market_up "a medieval GRAND BAZAAR: a large covered market hall with stone arcades and a tiled roof topped by a small bell turret, ringed by many stalls with colourful striped awnings (several bright royal blue), tables of cloth, pottery, fruit and spices." &
wait
echo ALLDONE
