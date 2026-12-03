#!/bin/bash
# paints the era-progression pictures (v89): new units, commanders, agents, bunker, refinery, power plant
cd /tmp/claude-0/aiart
U="Unit sprite for a realistic historical real-time strategy game: "
T=" seen from an isometric three-quarter view from above (camera about 30 degrees down),"
F=" facing toward the lower right."
Bk=" facing away from the camera toward the upper right, so we see the back three-quarter view."
E=" Realistic proportions and realistic painterly detail, warm sunlight from the upper left."
G=" Centered, filling about 80% of the image height. Solid flat pure green (#00FF00) background filling the whole image, no ground, no grass, no cast shadow, no text, no border."
P=" Full body in a natural standing pose,"
AC="a First World War armoured car of about 1916 as a museum piece: a riveted steel body on four spoked wheels with a small round machine-gun turret on top, a narrow driver's slit and running boards, painted khaki green. No people. The whole vehicle,"
IF="a modern infantry fighting vehicle of about 2000 as a museum piece: a low angular armoured hull on caterpillar tracks with a small turret carrying an autocannon, smoke launchers, rear troop door and antennas, painted olive green. No people. The whole vehicle,"
SN="a military sniper of about 1917: a soldier in a bright royal blue uniform tunic and trousers with puttees, a soft field cap, a camouflage net cape over the shoulders, holding a long bolt-action rifle with a telescopic sight."
BZ="a Second World War anti-tank soldier of about 1944: a soldier in a bright royal blue field jacket and trousers, a steel helmet and webbing, carrying a long tube rocket launcher (bazooka) on the right shoulder with both hands."
CM="a modern special forces commando of about 2005: a soldier in a bright royal blue combat uniform with a black tactical vest, a black helmet with night-vision goggles flipped up, a balaclava, holding a short suppressed carbine."
KB="a field marshal of about 1900: an elderly commander in a bright royal blue dress uniform with gold braid, epaulettes, medals and a red sash, a peaked cap or plumed cocked hat, white gloves, holding a sheathed sabre at his side."
KC="a modern head of state and supreme commander of about 2000: a dignified leader in a bright royal blue military dress uniform with rows of medal ribbons, gold shoulder boards and a peaked cap with gold braid."
SB="a secret agent of about 1910: a man in a long dark overcoat with a bright royal blue scarf, a bowler hat pulled low and a moustache, carrying a leather briefcase."
SC="a modern secret agent of about 1990: a person in a dark suit and a bright royal blue tie under a tan trench coat, sunglasses, carrying a slim metal briefcase."
CT=" Team colour: a wide bright royal blue band painted around the turret and a small bright royal blue pennant."
BK="a First World War concrete machine-gun bunker (pillbox) of about 1917: a low thick hexagonal reinforced-concrete pillbox with narrow firing slits and a machine-gun barrel poking out, a steel door at the back, sandbags and coils of barbed wire around it"
RF="an oil refinery of about 1930: tall steel distillation columns, round storage tanks, a web of pipes, a flare stack with a small flame, a pump house and oil drums, on a square concrete pad"
PP="a power station of about 1950: a large brick and concrete turbine hall with tall windows, two tall chimneys with a little smoke, a cooling tower, electrical transformers and pylons with wires, on a square concrete pad"
BT=". Detailed realistic painterly 3D-rendered look with rich textures, 2:1 isometric view from the south (camera about 30 degrees down; the square footprint appears as a diamond whose left, right and bottom corners touch the edges of the building), warm sunlight from the upper left. There is at least one bright royal blue flag or banner. The whole building is visible and centered with a small margin. Solid flat pure green (#00FF00) background filling the whole image, no ground, no grass, no cast shadow, no text, no border, no people."
BU="Isometric building sprite for a realistic historical real-time strategy game: "
g(){ [ -f raw/$1.png ] || python3 gen.py "$1" "$2"; }
g u_armcar "$U$AC$T$F$E$CT$G" &
g u_armcar_b "$U$AC$T$Bk$E$CT$G" &
g u_ifv "$U$IF$T$F$E$CT$G" &
g u_ifv_b "$U$IF$T$Bk$E$CT$G" &
g u_sniper "$U$SN$P$T$F$E$G" &
g u_sniper_b "$U$SN$P$T$Bk$E$G" &
g u_bazooka "$U$BZ$P$T$F$E$G" &
g u_bazooka_b "$U$BZ$P$T$Bk$E$G" &
g u_commando "$U$CM$P$T$F$E$G" &
g u_commando_b "$U$CM$P$T$Bk$E$G" &
g b_bunker "$BU$BK$BT" &
wait
g u_king_e2 "$U$KB$P$T$F$E$G" &
g u_king_e2_b "$U$KB$P$T$Bk$E$G" &
g u_king_e3 "$U$KC$P$T$F$E$G" &
g u_king_e3_b "$U$KC$P$T$Bk$E$G" &
g u_spy_e2 "$U$SB$P$T$F$E$G" &
g u_spy_e2_b "$U$SB$P$T$Bk$E$G" &
g u_spy_e3 "$U$SC$P$T$F$E$G" &
g u_spy_e3_b "$U$SC$P$T$Bk$E$G" &
g b_refinery "$BU$RF$BT" &
g b_powerplant "$BU$PP$BT" &
wait
echo finished
