#!/bin/bash
cd /home/claude/aiart
python3 -c "
import json,subprocess,sys
j=json.load(open('$1'))[int('$2')]
r=subprocess.run(['python3','frame.py',j[0],j[1],j[2]],capture_output=True,text=True)
print(r.stdout.strip() or ('FAIL '+j[1]+' '+r.stderr[-200:]))
if 'ok' in r.stdout:
  import fcntl
  with open('ledger.txt','a') as L:fcntl.flock(L,fcntl.LOCK_EX);L.write(j[1]+' 0.065\n')
"
