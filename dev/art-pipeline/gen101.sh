#!/bin/bash
# v101 paintings: mercenary camp (two eras), transport ships (three eras), launch rocket
cd /tmp/claude-0/aiart
U="Unit sprite for a realistic historical real-time strategy game: "
T=" seen from an isometric three-quarter view from above (camera about 30 degrees down),"
F=" facing toward the lower right."
Bk=" facing away from the camera toward the upper right, so we see the back three-quarter view."
E=" Realistic proportions and realistic painterly detail, warm sunlight from the upper left."
G=" Centered, filling about 80% of the image height. Solid flat pure green (#00FF00) background filling the whole image, no ground, no grass, no cast shadow, no text, no border."
H="Isometric building sprite for a realistic historical real-time strategy game: "
BT=" on a square of trodden earth and grass. Detailed realistic painterly 3D-rendered look with rich textures, 2:1 isometric view from the south (camera about 30 degrees down; the square footprint appears as a diamond whose left, right and bottom corners touch the edges of the object), warm sunlight from the upper left. No blue anywhere, no heraldry. No people. The whole camp is visible and centered with a small margin. Solid flat pure green (#00FF00) background filling the whole image outside the ground square, no cast shadow, no text, no border."
C1="a medieval transport cog of about 1300: a broad round-bellied single-masted wooden sailing ship with high sides, a small stern castle, one square sail, an open deck crowded with barrels, shields and stacked spears ready to carry soldiers, a little white foam at the bow. The whole ship,"
C2="a steam troop ship of about 1900: a black-hulled steel steamer with one tall funnel, two masts with derricks, white upperworks, lifeboats along the deck and rows of portholes, a little white foam at the bow. No sails. The whole ship,"
C3="a Second World War tank landing ship of about 1944: a long grey flat-bottomed steel ship with a blunt bow made of two large bow doors and a ramp, a long open tank deck carrying two olive trucks, a small bridge and funnel at the stern, anti-aircraft gun tubs, a little white foam at the bow. No sails. The whole ship,"
K1=" Team colour: the sail is bright royal blue and a bright royal blue pennant flies from the mast."
K2=" Team colour: a wide bright royal blue band around the funnel and a bright royal blue flag at the stern."
K3=" Team colour: a wide bright royal blue stripe along the hull and a bright royal blue flag at the stern."
g(){ [ -f raw/$1.png ] || python3 -I gen.py "$1" "$2"; }
g u_cog "$U$C1$T$F$E$K1$G" &
g u_cog_b "$U$C1$T$Bk$E$K1$G" &
g u_cog_e2 "$U$C2$T$F$E$K2$G" &
g u_cog_e2_b "$U$C2$T$Bk$E$K2$G" &
g u_cog_e3 "$U$C3$T$F$E$K3$G" &
g u_cog_e3_b "$U$C3$T$Bk$E$K3$G" &
g b_merccamp "${H}a medieval mercenary camp of about 1350: three round and ridge tents of striped red-and-cream and plain canvas around a cooking fire with an iron pot, a weapon rack of spears and halberds, round shields leaning on a barrel, a hitching rail, a red war banner on a tall pole,$BT" &
g b_merccamp_e2 "${H}a military volunteers' camp of about 1915: three khaki canvas bell tents and one long ridge tent around a camp fire with a kettle, stacked rifles in a tripod, wooden ammunition crates, a field kitchen wagon, sandbags and a red pennant on a tall pole,$BT" &
g e_rocket "Sprite for a realistic historical real-time strategy game: one tall slender white space rocket of about 1960 standing perfectly upright, with a pointed nose cone, a black-and-white checker band, four small fins at the base and engine nozzles, seen from the side and very slightly above. No launch tower, no flame, no smoke, no ground. Realistic painterly detail, warm sunlight from the upper left. Centered, filling about 90% of the image height. Solid flat pure green (#00FF00) background filling the whole image, no cast shadow, no text, no border." &
wait; echo finished
