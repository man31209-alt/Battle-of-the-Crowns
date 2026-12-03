#!/bin/bash
# v90: aircraft carrier
cd /tmp/claude-0/aiart
U="Unit sprite for a realistic historical real-time strategy game: "
T=" seen from an isometric three-quarter view from above (camera about 30 degrees down),"
F=" facing toward the lower right."
Bk=" facing away from the camera toward the upper right, so we see the back three-quarter view."
E=" Realistic proportions and realistic painterly detail, warm sunlight from the upper left."
G=" Centered, filling about 80% of the image width. Solid flat pure green (#00FF00) background filling the whole image, no water, no waves, no cast shadow, no text, no border."
CV="a Second World War aircraft carrier of about 1942: a long grey steel hull with a full-length flat wooden flight deck with painted centre line, a small island superstructure with funnel and mast on the starboard side, several small propeller fighter planes with folded wings parked on the deck, anti-aircraft gun tubs along the deck edge. The whole ship,"
CD=" Team colour: large bright royal blue flags at the mast and stern, a wide bright royal blue band painted across the flight deck at bow and stern, and the parked planes have bright royal blue wings."
g(){ [ -f raw/$1.png ] || python3 -I gen.py "$1" "$2"; }
g u_carrier "$U$CV$T$F$E$CD$G" &
g u_carrier_b "$U$CV$T$Bk$E$CD$G" &
wait
echo finished
