# Handoff — Battle of the Crowns (from the claude.ai session, 2 Dec 2026)

Read `CLAUDE.md` first for layout, build, tests and the painting pipeline. This note is what was done, what is mid-flight, and what Matthew has asked for.

## Owner preferences (standing)
- Send a phone notification when an update goes live.
- He plays on his phone; desktop is secondary (left-drag scrolls the map there).
- Bump `sw.js` cache name every release (last released: `boc-v69`; working copy is at `boc-v70`, unreleased).
- Painting budget: he has funded the Vercel AI Gateway ($120 total so far, about $106 spent — see `dev/art-pipeline/ledger.txt`). Warn him before spend passes what he has funded.
- He uses the Vercel AI Gateway key he created (unlimited budget). It is **not** in the repo; ask him for it and keep it in `~/.secrets/aigw`.

## Done and live
- **Full painted art**: every unit (front + back view), building and animal for all 19 civs; trees, palms, snowy trees, gold, stone, berries, dock; ground textures (grass/dirt/sand/snow) blended into the map; 51 painted building interiors with the civ's own people inside; painted tournament grounds and galloping knights.
- **Motion**: legs stride when walking (`walkDraw`); horses and animals use a four-beat walk (`horseWalk`); horses were re-posed standing square when idle; footstep dust, wood chips, stone chips, gold sparks; arcing arrows that stick in the ground; fire grows with building damage; hit flash.
- **World and UI**: construction scaffolding; golden hour and night torches; water glints, moving shore foam, ship wakes; carved-oak and parchment HUD; painted portraits and painted build/train/encyclopedia/civ-picker icons.
- **Gameplay fixes**: paying for a ceasefire no longer ends the game; left-drag scrolls on desktop (Shift+drag box-selects).

## Done in source but NOT yet released (pushed in `dev/src`, not in the live `game.js`)
To release: `bash dev/build.sh`, check `t80.py` = `ERRS 0`, bump `sw.js`, commit, push, notify.
- Stuck-unit fixes in `p3_units.js` (`stalled()` helper): hunters, farmers, fishing boats, builders and attackers that can't reach their target give up after ~6 s and retarget; AI cancels foundations nobody can reach (refunded).
- Thaw/flood bug: AI units were relocated *into water* when ice melted or floods came (`spotsNear(...,u.o)` passed the owner as the "naval" flag) — fixed in `p9g_impact.js` and `p9h_after.js`.
- Conquest start screen: empty canvas pushed the "Begin" button off-screen — fixed in `p10l_conquest.js`.
- Rival truce gift / ransom could push a rival's gold negative — now checked when accepted (`p10f_diplo.js`, `p10q_upg.js`).
- Owned sheep use the painting; custom (designer) soldiers wear the painting closest to their design (`csArt`); townsfolk are painted in everyday colours (`p9f_life.js`).
- Deer/animals: facing now follows on-screen direction and legs animate whenever they move (`artAnimal`); deer, wolf and boar re-posed standing square.
- **Work and fight animation (latest request)**: replaced the "bend at the hips" with painted pose frames (`poseFrame` in `p9j_art.js`, offsets in `framemeta.json`):
  - Villagers, all 19 civs: `chop1/2`, `mine1/2`, `build1/2`, `farm1/2` (farm frames also used for berries and hunting). **Done.**
  - Soldiers: `atk1` wind-up / `atk2` strike for foot and mounted melee, `draw` for archers/crossbows/guns, `heal1` for monks. **~200 of 242 generated; the rest were still running at handoff** — check which `u_*` front paintings lack `__atk1`/`__draw` frames and generate them with `frame.py` using `jobs_sol.json` prompts.
  - Known flaw: some sword/axe units grew a shield in their attack frames. A re-do list is in `dev/art-pipeline/jobs_fix.json` (86 frames, ~$5.60) with a "don't add items" prompt. Not run yet.

## Open requests from Matthew
1. Finish the soldier pose frames and the shield re-do above, then release everything.
2. Keep play-testing every mode and fixing flaws ("poke holes"). Use `t700.py` (all modes on autopilot with invariant checks), `t702.py` (save/load), `t80.py` (fuzz). Note: `t700.py` reports "stuck" ranged units that are actually firing between samples (sampling aliasing) — check before "fixing".
3. Everything should match the painted style; walls/palisades/gates and farm fields are intentionally still drawn in code (they join neighbours / show crop growth).

## Known minor things not yet looked at
- Chickens near houses are still small drawn sprites.
- Tutorial is not playable on autopilot (expected; needs a human).
- Old tests `t1.py`, `t2.py` use a removed API (`__boc.demo`); `t22.py`, `t110.py` need arguments.
