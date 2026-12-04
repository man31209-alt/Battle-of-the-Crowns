#!/bin/bash
# gatehouses: one building three wall-tiles long whose whole front is a single big gateway; per era, closed and open
cd /tmp/claude-0/aiart
PRE="Isometric strategy-game building sprite in the classic 2:1 dimetric view from above, painterly realistic style, soft daylight from the upper left, crisp detail. A single free-standing wide GATEHOUSE seen alone, with NO wall attached on either side. Its footprint is a rectangle three times as long as it is deep, with its long side running diagonally from the upper-left of the image down to the lower-right, and its long front face turned toward the lower-left. Nearly the whole length of that front face is ONE single very wide, tall gateway — wide enough for a column of cavalry four abreast — with only a narrow pier at each end. The building fills the image."
POST="Only a thin strip of trodden earth under it, no courtyard, no other buildings, no people. Plain solid bright green #00FF00 background, no text, no shadow on the background."
one(){ n=$1; d=$2; o=$3
 [ -f raw/$n.png ] || python3 -I gen.py $n "$PRE $d $POST" >/dev/null 2>&1
 python3 -I proc.py raw/$n.png $n b >/dev/null 2>&1
 [ -f raw2/${n}_open.png ] || python3 -I edit.py $n "Exactly the same image with the same building, size, position, angle and green background, but the gate is now OPEN: $o Change nothing else." ${n}_open >/dev/null 2>&1
 python3 -I proc.py raw2/${n}_open.png ${n}_open b >/dev/null 2>&1
 echo "ok $n"; }
one b_pgate "Built of rough timber: a stout upright log post-tower at each end joined across the top by a heavy log lintel carrying a plank walkway with a thatched roof. The wide gateway is closed by two very large plank doors with iron bands. One small royal-blue pennant." "the two big plank doors are swung wide open inward, showing a clear wide dark passage right through." &
one b_gate "Built of grey medieval stone: a slim square crenellated tower at each end, joined by a crenellated stone gallery over a very wide pointed arch. The arch is closed by huge oak double doors behind a lowered iron portcullis. Two royal-blue banners hang on the towers." "the portcullis is raised and the huge oak doors are swung open, showing a clear wide dark arched passage right through." &
one b_gate_sand "Built of warm sandstone and mud-brick: a slim square tower with rounded crenellations at each end, joined by a gallery over a very wide horseshoe arch. The arch is closed by huge studded wooden double doors. Two royal-blue banners hang on the towers." "the huge studded doors are swung open, showing a clear wide dark arched passage right through." &
one b_gate_e1 "A Renaissance city gate of pale dressed stone: a wide triumphal-arch style gateway with pilasters at each end, a cornice, a low triangular pediment and a royal-blue coat-of-arms panel above a very wide round arch. The arch is closed by huge iron-studded double doors." "the huge studded double doors are swung open, showing a clear wide dark vaulted passage right through." &
wait
one b_gate_e2 "A nineteenth-century iron gate: a tall square red-brick pillar with a stone cap and a gas lamp at each end, joined overhead by an ornate black wrought-iron arch, with very wide tall black wrought-iron double gates closed between the pillars. A royal-blue flag on one pillar." "the wrought-iron double gates are swung wide open, showing a clear wide paved passage between the pillars." &
one b_gate_e3 "A modern military checkpoint: a grey concrete pier at each end topped with barbed wire, one pier carrying a small glazed guard booth and a floodlight, with a flat steel canopy across the top, and a very wide heavy steel sliding gate painted with yellow-and-black hazard stripes closed across the whole opening. A royal-blue flag on a short pole." "the steel sliding gate is slid fully aside behind one pier, leaving a clear wide open road right through." &
wait
echo finished
