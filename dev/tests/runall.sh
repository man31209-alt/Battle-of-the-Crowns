#!/bin/bash
cd /home/claude
for t in "$@"; do
  out=$(timeout 420 python3 $t 2>&1 | grep -v "agent-proxy\|accounts.google\|Allowed domains\|Read tool")
  rc=$?
  echo "$out" > logs/$t.log
  bad=$(echo "$out" | grep -E "Traceback|Error:|ERR \[['\"]|ERRS [1-9]|errors? \[['\"]" | head -3)
  if [ -n "$bad" ]; then echo "FAIL $t :: $bad"; else echo "ok   $t"; fi
done
