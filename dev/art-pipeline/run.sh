#!/bin/bash
# paints and processes one item end to end
n=$1; cd /home/claude/aiart
[ -f raw/$n.png ] || [ -f raw/$n.jpg ] || python3 gen.py $n 2>>gen.err || { echo "FAIL $n"; exit 1; }
f=$(ls raw/$n.* | head -1); k=u; [[ $n == b_* || $n == e_field || $n == e_dock ]] && k=b; [[ $n == i_* ]] && k=i; [[ $n == t_* ]] && k=t
python3 proc.py "$f" $n $k >/dev/null && { flock ledger.txt sh -c "echo '$n $([ $k = i ] && echo 0.042 || echo 0.053)' >> ledger.txt"; echo "$n $f" >> sources.txt; echo "done $n"; }
