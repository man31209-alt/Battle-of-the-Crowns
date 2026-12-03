#!/bin/bash
# paints the Modern-age pictures (v86)
cd /tmp/claude-0/aiart
U="Unit sprite for a realistic historical real-time strategy game: "
T=" seen from an isometric three-quarter view from above (camera about 30 degrees down),"
F=" facing toward the lower right."
Bk=" facing away from the camera toward the upper right, so we see the back three-quarter view."
E=" Realistic proportions and realistic painterly detail, warm sunlight from the upper left."
G=" Centered, filling about 80% of the image height. Solid flat pure green (#00FF00) background filling the whole image, no ground, no grass, no cast shadow, no text, no border."
IN="a modern infantry soldier of about 2010: a foot soldier in a bright royal blue combat uniform (jacket and trousers), a tan plate-carrier vest with pouches, a modern combat helmet with goggles pushed up, knee pads and tan boots, holding a modern assault rifle with both hands at the ready. Full body in a natural standing pose,"
TK="a modern main battle tank of about 2005 as a museum piece: a low wide angular hull, a large flat angular turret with a very long smooth main gun, side skirts covering the tops of the caterpillar tracks, smoke launchers and a machine gun on the turret, painted desert tan. No people. The whole vehicle,"
RK="a modern multiple rocket launcher truck of about 2000 as a museum piece: a six-wheeled military truck with an armoured cab and a large box launcher of rocket tubes on the back raised at an angle, painted olive green. No people. The whole vehicle,"
JT="a modern jet fighter aircraft of about 2000 in level flight: a sleek grey fuselage with a pointed nose, a bubble canopy with a pilot inside, swept wings, twin tail fins, air intakes under the fuselage, landing gear retracted, a faint glow at the engine nozzles. No propeller. The whole aircraft,"
HL="a modern attack helicopter of about 2000 in flight: a narrow olive green fuselage with a tandem two-seat cockpit, short stub wings carrying rocket pods, a chin gun, a tail boom with a tail rotor, the main rotor blades spinning as a translucent blur disc above it, landing gear retracted or skids. The whole helicopter,"
DS="a modern guided-missile destroyer warship of about 2005: a long grey steel hull with a sharp raked bow, a single gun turret on the foredeck, a tall angular superstructure with radar panels and a mast with antennas, missile launch cells on deck, a helicopter deck at the stern, a little white foam at the bow. No sails. The whole ship,"
CT=" Team colour: a wide bright royal blue band painted around the turret and a small bright royal blue pennant on the antenna."
CC=" Team colour: the doors of the cab are painted bright royal blue and a small bright royal blue pennant flies from the cab."
CB=" Team colour: the outer halves of the wings and both tail fins are painted bright royal blue."
CH=" Team colour: the stub wings and the whole tail fin are painted bright royal blue."
CD=" Team colour: a large bright royal blue flag at the mast and a wide bright royal blue stripe painted along the side of the superstructure."
RD="Isometric building sprite for a realistic historical real-time strategy game: a modern surface-to-air missile battery of about 1990: a rotating launcher on a concrete pad holding four white missiles angled up at the sky, beside a radar dish on a short mast, a low camouflaged control bunker, sandbag walls and a few crates, on a square of concrete and packed earth. Detailed realistic painterly 3D-rendered look with rich textures, 2:1 isometric view from the south (camera about 30 degrees down; the square footprint appears as a diamond whose left, right and bottom corners touch the edges of the object), warm sunlight from the upper left. A bright royal blue flag flies beside the bunker and the missiles have bright royal blue bands. The whole battery is visible and centered with a small margin. Solid flat pure green (#00FF00) background filling the whole image outside the ground square, no cast shadow, no text, no border."
g(){ [ -f raw/$1.png ] || python3 gen.py "$1" "$2"; }
g u_marine "$U$IN$T$F$E$G" &
g u_marine_b "$U$IN$T$Bk$E$G" &
g u_mbt "$U$TK$T$F$E$CT$G" &
g u_mbt_b "$U$TK$T$Bk$E$CT$G" &
g u_rocket "$U$RK$T$F$E$CC$G" &
g u_rocket_b "$U$RK$T$Bk$E$CC$G" &
g u_jet "$U$JT$T$F$E$CB$G" &
g u_jet_b "$U$JT$T$Bk$E$CB$G" &
g u_heli "$U$HL$T$F$E$CH$G" &
g u_heli_b "$U$HL$T$Bk$E$CH$G" &
g u_destroyer "$U$DS$T$F$E$CD$G" &
g u_destroyer_b "$U$DS$T$Bk$E$CD$G" &
g b_sam "$RD" &
wait
echo finished
