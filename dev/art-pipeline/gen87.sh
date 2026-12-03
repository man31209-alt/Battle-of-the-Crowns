#!/bin/bash
# paints the period buildings (v87) from man87.json, 8 at a time
cd /tmp/claude-0/aiart
python3 -I - <<'P' > list87.txt
import json
for m in json.load(open('man87.json')):print(m['name'])
P
cat list87.txt | xargs -P 8 -I{} bash -c '[ -f raw/{}.png ] || python3 -I -c "
import json,subprocess,sys
m=[x for x in json.load(open(\"man87.json\")) if x[\"name\"]==\"{}\"][0]
subprocess.run([\"python3\",\"gen.py\",m[\"name\"],m[\"prompt\"]])"'
echo finished
