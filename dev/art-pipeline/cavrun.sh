#!/bin/bash
n=$1;cd /home/claude/aiart
P="Edit this game sprite. Keep everything identical: the same rider, armour, weapons, colours, banner, horse breed, horse coat, tack, camera angle and viewing direction, lighting, size and position. Change only the horse's legs so the horse is standing still at rest: all four legs straight and nearly vertical under the body, all four hooves planted flat on the ground, square stance, no stride, no raised hoof. Keep the flat pure green (#00FF00) background."
[ -f raw2/$n.png ] || python3 edit.py $n "$P" 2>>edit.err >/dev/null || { echo "FAIL $n"; exit 1; }
cp masters/$n.png masters_stride/$n.png 2>/dev/null
python3 proc.py raw2/$n.png $n u >/dev/null && flock ledger.txt sh -c "echo '$n-stand 0.065' >> ledger.txt" && echo "done $n"
