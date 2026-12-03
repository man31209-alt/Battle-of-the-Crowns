#!/bin/bash
# paints the Great War-age pictures (v84)
cd /tmp/claude-0/aiart
U="Unit sprite for a realistic historical real-time strategy game: "
T=" seen from an isometric three-quarter view from above (camera about 30 degrees down),"
F=" facing toward the lower right."
Bk=" facing away from the camera toward the upper right, so we see the back three-quarter view."
E=" Realistic proportions and realistic painterly detail, warm sunlight from the upper left."
G=" Centered, filling about 80% of the image height. Solid flat pure green (#00FF00) background filling the whole image, no ground, no grass, no cast shadow, no text, no border."
IN="a First World War infantryman of about 1916: a foot soldier in a bright royal blue wool greatcoat with the skirts buttoned back, bright royal blue trousers with puttees, a steel Adrian helmet, leather belts with ammunition pouches and a haversack, holding a bolt-action rifle with both hands across the body. Full body in a natural standing pose,"
MG="a historical water-cooled Maxim machine gun of about 1915 as a museum piece: a thick jacketed barrel with a small steel gun shield, mounted on a low two-wheeled Sokolov mount, with an ammunition box and a cloth belt beside it. No people. The whole object,"
HW="a heavy howitzer of about 1916 as a museum piece: a short thick steel barrel raised at a high angle on a massive steel carriage with two large steel-rimmed spoked wheels, a recoil cylinder above the barrel and a small gun shield, with a few large shells standing beside it. No people. The whole object,"
TK="a First World War heavy tank of about 1917 as a museum piece: a rhomboid riveted steel hull with caterpillar tracks running all the way around the outline of the hull, a side sponson with a short gun, exhaust on the roof, painted drab khaki-brown. No people. The whole vehicle,"
BP="a First World War biplane fighter of about 1917 in level flight: two stacked wings joined by struts and wires, a wooden two-blade propeller spinning as a blur, an open cockpit with a pilot in a leather cap and goggles, a fixed wheeled undercarriage, canvas-covered fuselage. The whole aircraft,"
DN="a dreadnought battleship of about 1914: a long grey steel hull with a straight bow, large twin-gun turrets fore and aft, a tall tripod mast, two funnels with a little smoke, rows of portholes, lifeboats on deck. No sails. The whole ship,"
CC=" Team colour: a small bright royal blue pennant on it."
CT=" Team colour: a wide bright royal blue band painted around the middle of the hull and a small bright royal blue flag."
CB=" Team colour: the upper wing surfaces and the tail fin are painted bright royal blue."
CD=" Team colour: large bright royal blue flags at the mast and stern, and a wide bright royal blue band painted around each funnel."
AF="Isometric building sprite for a realistic historical real-time strategy game: a small First World War airfield of about 1917: a large wooden and canvas aircraft hangar with an arched roof and open front showing the nose of a biplane inside, a tall pole with a windsock, a small wooden hut, stacked fuel drums and crates, on a square of mown grass with a packed-earth strip. Detailed realistic painterly 3D-rendered look with rich textures, 2:1 isometric view from the south (camera about 30 degrees down; the square footprint appears as a diamond whose left, right and bottom corners touch the edges of the object), warm sunlight from the upper left. The windsock and a banner over the hangar are bright royal blue. The whole airfield is visible and centered with a small margin. Solid flat pure green (#00FF00) background filling the whole image outside the grass square, no cast shadow, no text, no border."
g(){ [ -f raw/$1.png ] || python3 gen.py "$1" "$2"; }
g u_infantry "$U$IN$T$F$E$G" &
g u_infantry_b "$U$IN$T$Bk$E$G" &
g u_mgun "$U$MG$T$F$E$CC$G" &
g u_mgun_b "$U$MG$T$Bk$E$CC$G" &
g u_howitzer "$U$HW$T$F$E$CC$G" &
g u_howitzer_b "$U$HW$T$Bk$E$CC$G" &
g u_tank "$U$TK$T$F$E$CT$G" &
g u_tank_b "$U$TK$T$Bk$E$CT$G" &
g u_biplane "$U$BP$T$F$E$CB$G" &
g u_biplane_b "$U$BP$T$Bk$E$CB$G" &
g u_dreadnought "$U$DN$T$F$E$CD$G" &
g u_dreadnought_b "$U$DN$T$Bk$E$CD$G" &
g b_airfield "$AF" &
wait
echo finished
