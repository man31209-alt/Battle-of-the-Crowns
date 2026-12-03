#!/bin/bash
# paints the period villagers, medics, trade vehicles and civilian ships (v88)
cd /tmp/claude-0/aiart
U="Unit sprite for a realistic historical real-time strategy game: "
T=" seen from an isometric three-quarter view from above (camera about 30 degrees down),"
F=" facing toward the lower right."
Bk=" facing away from the camera toward the upper right, so we see the back three-quarter view."
E=" Realistic proportions and realistic painterly detail, warm sunlight from the upper left."
G=" Centered, filling about 80% of the image height. Solid flat pure green (#00FF00) background filling the whole image, no ground, no grass, no cast shadow, no text, no border."
P=" Full body in a natural standing pose,"
VA="a farm labourer of about 1750: a working man in a bright royal blue waistcoat over a loose cream linen shirt with rolled sleeves, brown knee breeches, grey stockings, buckled shoes and a brown felt tricorn hat, holding a wooden-handled tool."
VB="a factory and farm worker of about 1890: a working man in a bright royal blue collarless work shirt with rolled sleeves, a dark waistcoat, brown corduroy trousers with braces, heavy boots and a flat cloth cap, holding a wooden-handled tool."
VC="a modern construction worker of about 1990: a working man in bright royal blue overalls over a grey t-shirt, a yellow hard hat, work gloves and tan work boots, holding a wooden-handled tool."
MB="an army field surgeon of about 1900: a man in a long white doctor's coat over a bright royal blue uniform, a white armband with a red cross, round spectacles and a peaked cap, carrying a brown leather medical bag."
MC="a modern combat medic of about 2000: a person in a bright royal blue uniform with a white armband with a red cross, a helmet with a red cross, a large medical backpack and a first-aid pouch in hand, no weapon."
TB="an early motor lorry of about 1915 as a museum piece: an open-cab truck with solid tyres, wooden spoked wheels, a brass radiator and a canvas-covered cargo bed loaded with crates and barrels. No people. The whole vehicle,"
TC="a modern cargo truck of about 1990 as a museum piece: a white cab-over truck with a box cargo body, the rear half-open showing crates. No people. The whole vehicle,"
FB="a small steam fishing trawler of about 1900: a black wooden hull, a tall thin funnel with a little smoke, a small wheelhouse, a short mast with a brown steadying sail, nets and fish baskets on deck. The whole boat,"
FC="a small modern fishing trawler of about 1990: a white steel hull with a wheelhouse forward, radar and antennas, a net drum and gantry at the stern, orange floats and fish crates on deck. The whole boat,"
SB="a steam cargo ship of about 1900: a black steel hull with a red waterline, a central white superstructure, one tall funnel with smoke, two masts with cargo derricks, crates on deck. No sails. The whole ship,"
SC="a modern container ship of about 1990: a long dark hull, stacks of coloured shipping containers on deck, a white bridge superstructure at the stern with a funnel. No sails. The whole ship,"
CL=" Team colour: the cab doors and the canvas or body sides are bright royal blue."
CS=" Team colour: a large bright royal blue flag at the stern and a wide bright royal blue band around the funnel or wheelhouse."
g(){ [ -f raw/$1.png ] || python3 gen.py "$1" "$2"; }
g u_villager_e1 "$U$VA$P$T$F$E$G" &
g u_villager_e1_b "$U$VA$P$T$Bk$E$G" &
g u_villager_e2 "$U$VB$P$T$F$E$G" &
g u_villager_e2_b "$U$VB$P$T$Bk$E$G" &
g u_villager_e3 "$U$VC$P$T$F$E$G" &
g u_villager_e3_b "$U$VC$P$T$Bk$E$G" &
g u_monk_e2 "$U$MB$P$T$F$E$G" &
g u_monk_e2_b "$U$MB$P$T$Bk$E$G" &
g u_monk_e3 "$U$MC$P$T$F$E$G" &
g u_monk_e3_b "$U$MC$P$T$Bk$E$G" &
g u_trader_e2 "$U$TB$T$F$E$CL$G" &
wait
g u_trader_e2_b "$U$TB$T$Bk$E$CL$G" &
g u_trader_e3 "$U$TC$T$F$E$CL$G" &
g u_trader_e3_b "$U$TC$T$Bk$E$CL$G" &
g u_fishboat_e2 "$U$FB$T$F$E$CS$G" &
g u_fishboat_e2_b "$U$FB$T$Bk$E$CS$G" &
g u_fishboat_e3 "$U$FC$T$F$E$CS$G" &
g u_fishboat_e3_b "$U$FC$T$Bk$E$CS$G" &
g u_merchant_e2 "$U$SB$T$F$E$CS$G" &
g u_merchant_e2_b "$U$SB$T$Bk$E$CS$G" &
g u_merchant_e3 "$U$SC$T$F$E$CS$G" &
g u_merchant_e3_b "$U$SC$T$Bk$E$CS$G" &
wait
echo finished
