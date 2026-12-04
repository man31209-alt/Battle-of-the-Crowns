#!/bin/bash
# paints the v99 pictures: combat engineer, trains, wagons, stations
cd /tmp/claude-0/aiart
U="Unit sprite for a realistic historical real-time strategy game: "
T=" seen from an isometric three-quarter view from above (camera about 30 degrees down),"
F=" facing toward the lower right."
Bk=" facing away from the camera toward the upper right, so we see the back three-quarter view."
E=" Realistic proportions and realistic painterly detail, warm sunlight from the upper left."
G=" Centered, filling about 80% of the image height. Solid flat pure green (#00FF00) background filling the whole image, no ground, no grass, no cast shadow, no text, no border."
GV=" Centered, filling about 85% of the image width. Solid flat pure green (#00FF00) background filling the whole image, no rails, no track, no ground, no grass, no cast shadow, no smoke, no text, no border."
EN="a Second World War combat engineer (sapper) of about 1943: a soldier in a bright royal blue field jacket and trousers, a steel helmet, headphones, canvas webbing and a satchel, sweeping the ground ahead with a mine detector (a long pole with a flat round search coil at the end) held in both hands, a pair of wire cutters and a short spade on the belt, a rifle slung across the back. Full body in a natural standing pose,"
LO="a steam railway locomotive of about 1870 as a museum piece: a black boiler with brass bands and a brass dome, a tall funnel chimney, large red spoked driving wheels with connecting rods, a wooden cab, and its small coal tender coupled behind. No people. The whole locomotive and tender,"
LC=" Team colour: the cab sides and the tender sides are painted bright royal blue."
LD="a diesel railway locomotive of about 1955 as a museum piece: a long boxy steel body with a rounded nose cab, windscreens, headlamp, roof fans and grilles along the sides, on two four-wheel bogies. No people. The whole locomotive,"
LDC=" Team colour: the body is painted bright royal blue with a cream stripe along the side and a dark grey roof."
WG="a nineteenth-century wooden covered railway goods wagon (boxcar) as a museum piece: plank sides, a sliding door in the middle of the side, iron strapping, a curved dark roof, on four spoked iron wheels with buffers at each end. No people, no locomotive. The whole wagon,"
WC=" Team colour: the plank sides are painted bright royal blue."
B1="Isometric building sprite for a realistic historical real-time strategy game: a small Victorian country railway station of about 1870: a red-brick station house with a slate roof and tall chimneys, a wooden platform canopy with decorative valance on cast-iron columns along the front, a station clock, a short stone platform with luggage trolleys, milk churns and crates, a signal post with a red semaphore arm, and a water tower at one end."
B2="Isometric building sprite for a realistic historical real-time strategy game: a modern railway station of about 1955: a flat-roofed concrete and brick station building with large glass windows, a clock tower, a long concrete platform with a cantilever canopy, benches, electric lamps, a signal gantry with coloured lights and a stack of freight containers and pallets at one end."
BT=" No trains, no rails, no people. Detailed realistic painterly 3D-rendered look with rich textures, 2:1 isometric view from the south (camera about 30 degrees down; the square footprint appears as a diamond whose left, right and bottom corners touch the edges of the building), warm sunlight from the upper left. There is at least one bright royal blue flag or banner. The whole building is visible and centered with a small margin. Solid flat pure green (#00FF00) background filling the whole image, no ground, no grass, no cast shadow, no text, no border."
g(){ [ -f raw/$1.png ] || python3 -I gen.py "$1" "$2"; }
g u_engineer "$U$EN$T$F$E$G" &
g u_engineer_b "$U$EN$T$Bk$E$G" &
g u_train "$U$LO$T$F$E$LC$GV" &
g u_train_b "$U$LO$T$Bk$E$LC$GV" &
g u_train_e3 "$U$LD$T$F$E$LDC$GV" &
wait
g u_train_e3_b "$U$LD$T$Bk$E$LDC$GV" &
g u_railcar "$U$WG$T$F$E$WC$GV" &
g u_railcar_b "$U$WG$T$Bk$E$WC$GV" &
g b_station "$B1$BT" &
g b_station_e3 "$B2$BT" &
wait
echo finished
