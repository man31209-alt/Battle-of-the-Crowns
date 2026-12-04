#!/bin/bash
# v100 paintings: armoured train, gun wagon, railway gun, torpedo boat, coastal battery
cd /tmp/claude-0/aiart
U="Unit sprite for a realistic historical real-time strategy game: "
T=" seen from an isometric three-quarter view from above (camera about 30 degrees down),"
F=" facing toward the lower right."
Bk=" facing away from the camera toward the upper right, so we see the back three-quarter view."
E=" Realistic proportions and realistic painterly detail, warm sunlight from the upper left."
GV=" Centered, filling about 85% of the image width. Solid flat pure green (#00FF00) background filling the whole image, no rails, no track, no ground, no grass, no cast shadow, no smoke, no text, no border."
G=" Centered, filling about 80% of the image height. Solid flat pure green (#00FF00) background filling the whole image, no ground, no grass, no cast shadow, no text, no border."
AT="an armoured train locomotive of about 1917 as a museum piece: a steam locomotive completely enclosed in riveted grey-green steel armour plate, a boxy slab-sided armoured casing with small vision slits, a short armoured funnel on top and armoured skirts over the wheels, buffers at each end. No people, no wagons. The whole locomotive,"
AW="an armoured train gun wagon of about 1917 as a museum piece: a railway wagon completely enclosed in riveted grey-green steel armour plate with machine-gun slits along the sides, and one rotating armoured gun turret with a short field gun on top at one end, on four iron wheels half hidden by armour skirts, buffers at each end. No people, no locomotive. The whole wagon,"
RG="a huge railway gun of about 1918 as a museum piece: one enormous long-barrelled heavy artillery gun raised at about 35 degrees, mounted on a long low steel girder railway carriage riding on two multi-axle bogies with many small wheels, with a loading platform and hand rails at the breech end, painted grey-green. No people, no locomotive. The whole gun and its carriage,"
TB="a small fast naval torpedo boat of about 1915: a low narrow grey steel hull with a sharp bow and a turtle-back foredeck, two torpedo tubes on deck, one small deck gun, a short funnel and a little open bridge, white foam at the bow. No sails. The whole boat,"
CA=" Team colour: a wide bright royal blue band is painted along the lower edge of the armour and a small bright royal blue flag flies from the top."
CG=" Team colour: the carriage side girders are painted bright royal blue."
CT=" Team colour: a bright royal blue flag at the stern and a wide bright royal blue stripe along the hull."
CB="Isometric building sprite for a realistic historical real-time strategy game: a coastal artillery battery of about 1915: one very large naval gun with a long barrel behind a curved steel gun shield, mounted on a round concrete emplacement with a thick concrete parapet, shell racks and sandbags, a small concrete ammunition bunker with a steel door beside it, on a square of concrete and packed earth. Detailed realistic painterly 3D-rendered look with rich textures, 2:1 isometric view from the south (camera about 30 degrees down; the square footprint appears as a diamond whose left, right and bottom corners touch the edges of the object), warm sunlight from the upper left. A bright royal blue flag flies from a short pole and a bright royal blue band is painted around the gun shield. The whole battery is visible and centered with a small margin. Solid flat pure green (#00FF00) background filling the whole image outside the ground square, no cast shadow, no text, no border."
g(){ [ -f raw/$1.png ] || python3 -I gen.py "$1" "$2"; }
g u_atrain "$U$AT$T$F$E$CA$GV" &
g u_atrain_b "$U$AT$T$Bk$E$CA$GV" &
g u_awagon "$U$AW$T$F$E$CA$GV" &
g u_awagon_b "$U$AW$T$Bk$E$CA$GV" &
g u_railgun "$U$RG$T$F$E$CG$GV" &
g u_railgun_b "$U$RG$T$Bk$E$CG$GV" &
g u_torpboat "$U$TB$T$F$E$CT$G" &
g u_torpboat_b "$U$TB$T$Bk$E$CT$G" &
g b_coastgun "$CB" &
wait; echo finished
