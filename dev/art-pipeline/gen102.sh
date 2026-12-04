#!/bin/bash
# leader portraits: medieval, then the same person in the twentieth century
cd /tmp/claude-0/aiart; mkdir -p raw2
one(){ IFS='|' read -r civ name desc <<< "$1"
 [ -f raw/l_$civ.png ] || python3 -I gen.py l_$civ "Oil-painted head-and-shoulders portrait of a fictional medieval ruler: $desc. Three-quarter view, looking slightly towards the viewer, soft warm light from the left, dark brown painted backdrop filling the whole square image edge to edge, rich but muted clothing colours with gold trim. Painterly realistic style of a strategy game leader portrait. No text, no frame, no border." >/dev/null 2>&1
 cp raw/l_$civ.png masters/l_$civ.png
 [ -f raw2/l_${civ}_e2.png ] || python3 -I edit.py l_$civ "The same person with exactly the same face, age, hair colour, pose, lighting and dark brown backdrop, but now dressed as a national leader of the 1930s: a dark formal dress uniform or tailored formal coat with a few medals and a sash, no crown, period-appropriate neat hairstyle or modest headwear. Oil-painted portrait, no text, no frame, no border." l_${civ}_e2 >/dev/null 2>&1
 echo "ok $civ"; }
export -f one
cat leaders.txt | xargs -d '\n' -P 4 -I{} bash -c 'one "$@"' _ {}
echo finished
