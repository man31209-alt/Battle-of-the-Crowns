#!/bin/bash
# paints the World War-age pictures (v85)
cd /tmp/claude-0/aiart
U="Unit sprite for a realistic historical real-time strategy game: "
T=" seen from an isometric three-quarter view from above (camera about 30 degrees down),"
F=" facing toward the lower right."
Bk=" facing away from the camera toward the upper right, so we see the back three-quarter view."
E=" Realistic proportions and realistic painterly detail, warm sunlight from the upper left."
G=" Centered, filling about 80% of the image height. Solid flat pure green (#00FF00) background filling the whole image, no ground, no grass, no cast shadow, no text, no border."
IN="a Second World War infantryman of about 1943: a foot soldier in a bright royal blue field jacket and bright royal blue trousers with canvas gaiters, a rounded steel helmet with a chinstrap, webbing belts with pouches and a small pack, holding a submachine gun with both hands at the ready. Full body in a natural standing pose,"
TK="a Second World War medium tank of about 1943 as a museum piece: a cast steel hull with sloped front armour, a rounded rotating turret with a long main gun, five road wheels and caterpillar tracks on each side, a hatch and antenna on the turret, painted olive drab. No people. The whole vehicle,"
AA="a Second World War anti-aircraft gun of about 1940 as a museum piece: a long slender barrel pointing up at a steep angle on a cross-shaped steel platform mount with a gun shield and hand wheels, with a few shells and an ammunition crate beside it, painted grey-green. No people. The whole object,"
FT="a Second World War single-engine monoplane fighter aircraft of about 1942 in level flight: one low wing, a three-blade propeller spinning as a blur, a closed bubble canopy with a pilot inside, retracted landing gear, olive green upper fuselage and pale grey underside. The whole aircraft,"
BM="a Second World War four-engine heavy bomber aircraft of about 1943 in level flight: a long fuselage with a glazed nose, a wide straight wing with four propeller engines spinning as blurs, a tall single tail fin, gun turrets on top, olive green upper surfaces and pale grey underside. The whole aircraft,"
SB="a Second World War submarine of about 1942 running on the surface of the sea: a long narrow dark grey steel hull low in the water with a little white foam along its sides, a conning tower in the middle with a periscope and railings, a deck gun in front of the tower. No sails. The whole submarine,"
CT=" Team colour: a wide bright royal blue band painted around the turret and a small bright royal blue pennant on the antenna."
CC=" Team colour: a small bright royal blue pennant on it."
CB=" Team colour: the outer halves of the wings and the whole tail fin are painted bright royal blue."
CD=" Team colour: a large bright royal blue flag flying from the conning tower and a wide bright royal blue band painted around the conning tower."
RD="Isometric building sprite for a realistic historical real-time strategy game: a Second World War radar station of about 1942: a tall steel lattice mast carrying a large rectangular wire-mesh radar antenna, beside a low camouflaged concrete bunker with a steel door, a small generator hut, sandbags and cable drums, on a square of packed earth and grass. Detailed realistic painterly 3D-rendered look with rich textures, 2:1 isometric view from the south (camera about 30 degrees down; the square footprint appears as a diamond whose left, right and bottom corners touch the edges of the object), warm sunlight from the upper left. A bright royal blue flag flies from the top of the mast and a bright royal blue banner hangs on the bunker. The whole station is visible and centered with a small margin. Solid flat pure green (#00FF00) background filling the whole image outside the ground square, no cast shadow, no text, no border."
g(){ [ -f raw/$1.png ] || python3 gen.py "$1" "$2"; }
g u_smg "$U$IN$T$F$E$G" &
g u_smg_b "$U$IN$T$Bk$E$G" &
g u_mtank "$U$TK$T$F$E$CT$G" &
g u_mtank_b "$U$TK$T$Bk$E$CT$G" &
g u_aagun "$U$AA$T$F$E$CC$G" &
g u_aagun_b "$U$AA$T$Bk$E$CC$G" &
g u_fighter "$U$FT$T$F$E$CB$G" &
g u_fighter_b "$U$FT$T$Bk$E$CB$G" &
g u_bomber "$U$BM$T$F$E$CB$G" &
g u_bomber_b "$U$BM$T$Bk$E$CB$G" &
g u_submarine "$U$SB$T$F$E$CD$G" &
g u_submarine_b "$U$SB$T$Bk$E$CD$G" &
g b_radar "$RD" &
wait
echo finished
