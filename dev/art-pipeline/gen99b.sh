#!/bin/bash
cd /tmp/claude-0/aiart
U="Unit sprite for a realistic historical real-time strategy game: "
T=" seen from an isometric three-quarter view from above (camera about 30 degrees down),"
F=" facing toward the lower right."
Bk=" facing away from the camera toward the upper right, so we see the back three-quarter view."
E=" Realistic proportions and realistic painterly detail, warm sunlight from the upper left."
GV=" Centered, filling about 85% of the image width. Solid flat pure green (#00FF00) background filling the whole image, no rails, no track, no ground, no grass, no cast shadow, no smoke, no text, no border."
FA="a railway flat wagon (flatcar) of about 1900 as a museum piece: a low open wooden deck with no sides on four spoked iron wheels with buffers at each end, carrying military equipment chained down on the deck: one field artillery gun on its two-wheeled carriage with its ammunition limber, and a stack of wooden ammunition crates under a tarpaulin. No people, no locomotive. The whole wagon with its load,"
FB="a railway flat wagon (flatcar) of about 1944 as a museum piece: a low open steel deck with no sides on two four-wheel bogies with buffers at each end, carrying one olive-drab Second World War medium tank chained down on the deck, its gun pointing along the wagon, with wooden wheel chocks. No people, no locomotive. The whole wagon with its load,"
CA=" Team colour: the wagon's side beams are painted bright royal blue and the tarpaulin is bright royal blue."
CB=" Team colour: the wagon's side beams are painted bright royal blue and the tank has a wide bright royal blue band around its turret."
g(){ [ -f raw/$1.png ] || python3 -I gen.py "$1" "$2"; }
g u_flatcar "$U$FA$T$F$E$CA$GV" &
g u_flatcar_b "$U$FA$T$Bk$E$CA$GV" &
g u_flatcar_e3 "$U$FB$T$F$E$CB$GV" &
g u_flatcar_e3_b "$U$FB$T$Bk$E$CB$GV" &
wait; echo finished
