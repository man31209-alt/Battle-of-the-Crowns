# Handoff — Battle of the Crowns (from the claude.ai session, 2 Dec 2026)

Read `CLAUDE.md` first for layout, build, tests and the painting pipeline. This note is what was done, what is mid-flight, and what Matthew has asked for.

## Owner preferences (standing)
- Send a phone notification when an update goes live.
- He plays on his phone; desktop is secondary (left-drag scrolls the map there).
- Bump `sw.js` cache name every release (last released: `boc-v73`).
- Painting budget: he has funded the Vercel AI Gateway ($120 total so far, about $112 spent — see `dev/art-pipeline/ledger.txt`). Warn him before spend passes what he has funded.
- He uses the Vercel AI Gateway key he created (unlimited budget). It is **not** in the repo; ask him for it and keep it in `~/.secrets/aigw`.

## Done and live
- **Full painted art**: every unit (front + back view), building and animal for all 19 civs; trees, palms, snowy trees, gold, stone, berries, dock; ground textures (grass/dirt/sand/snow) blended into the map; 51 painted building interiors with the civ's own people inside; painted tournament grounds and galloping knights.
- **Motion**: legs stride when walking (`walkDraw`); horses and animals use a four-beat walk (`horseWalk`); horses were re-posed standing square when idle; footstep dust, wood chips, stone chips, gold sparks; arcing arrows that stick in the ground; fire grows with building damage; hit flash.
- **World and UI**: construction scaffolding; golden hour and night torches; water glints, moving shore foam, ship wakes; carved-oak and parchment HUD; painted portraits and painted build/train/encyclopedia/civ-picker icons.
- **Gameplay fixes**: paying for a ceasefire no longer ends the game; left-drag scrolls on desktop (Shift+drag box-selects).

## Released in boc-v71 (latest)
- Stuck-unit fixes in `p3_units.js` (`stalled()` helper): hunters, farmers, fishing boats, builders and attackers that can't reach their target give up after ~6 s and retarget; AI cancels foundations nobody can reach (refunded).
- Thaw/flood bug: AI units were relocated *into water* when ice melted or floods came — fixed in `p9g_impact.js` and `p9h_after.js`.
- Conquest start screen "Begin" button pushed off-screen — fixed. Rival truce gift / ransom could push gold negative — fixed.
- Owned sheep painted; designer soldiers wear the closest painting (`csArt`); townsfolk painted.
- Animals: facing follows on-screen direction, legs animate whenever they move; deer/wolf/boar re-posed standing square.
- **Work and fight animation**: painted pose frames (`poseFrame` in `p9j_art.js`, offsets in `framemeta.json`), 393 frames total:
  - Villagers, all 19 civs: `chop1/2`, `mine1/2`, `build1/2`, `farm1/2` (farm also used for berries/hunting/fish).
  - Every foot and mounted melee unit: `atk1` wind-up, `atk2` strike (spears/pikes/halberds thrust). Archers/crossbows/guns: `draw`. Monks: `heal1`.
  - Units with a shield keep it; two-handed units swing without one.
- Fuzz test `ERRS 0`; `t700.py` sweep of conquest, naval, allies, campaign ch.4, canyon mission clean.

## boc-v72 (Claude Code on Matthew's Windows PC, 2 Dec 2026)
- **Fishing boat loop fixed** (naval map): the AI kept re-sending a boat to a fish it could not reach. Units now remember unreachable resource tiles for 90 s (`noReach` / `nearestResFor` in `p3_units.js`; AI boat assignment in `p6_ai.js` uses it).
- **Boxed-in returners fixed**: a villager walled in by trees + a newly placed building could never get back to drop off, and retried forever. `doReturn` now counts failures and `unboxTo()` hops the unit (max 4 tiles) to the nearest spot that can reach the drop, or drops the task.
- New `dev/tests/t700_browser.js`: the t700 sweep run inside the browser (no Python/Playwright). Load it from the console on a local server, then `await __runAll()`.
- Sweep after the fix (25 runs, all 19 modes + repeats of castle/hill/conquest/naval): no JS errors; no boat or returner stalls. Left flags were investigated and resolved in v73 (below).
- This PC has no bash/python/node: `build.sh` was replaced by a PowerShell port that produces byte-identical output.

## boc-v73 (Claude Code, 2 Dec 2026)
- **Hunter dead zone fixed**: a villager that stopped 0.75–0.8 tiles from a live animal (animal on a tile it can't step onto) was too far to strike but too close for the 6 s give-up check, so it could wait forever. `doHunt` now measures "reached" as striking range for live animals, so it gives up and picks another animal. Verified: pinned test villager now retargets in ~6 s (old code sat 15–20 s).
- **Ranged "stuck" flags were false alarms**: traced every flagged longbow/crossbow in the canyon mission; each fired 170–315 arrows while flagged. `t700.py` and `t700_browser.js` no longer flag a ranged attacker that is reloading (`cd>0`).

## Open requests from Matthew
1. Keep play-testing every mode and fixing flaws ("poke holes"). Use `t700.py` (all modes on autopilot with invariant checks), `t702.py` (save/load), `t80.py` (fuzz). Note: `t700.py` reports "stuck" ranged units that are actually firing between samples (sampling aliasing) — check before "fixing".
2. Everything should match the painted style; walls/palisades/gates and farm fields are intentionally still drawn in code (they join neighbours / show crop growth).

## Known minor things not yet looked at
- Back views have no pose frames (a unit fighting while seen from behind uses the front frames — `poseFrame` skips back views by design via `st==='atk'` forcing front).
- Ships, siege and carts have no pose frames (intentional).
- Chickens near houses are still small drawn sprites.
- AI warships (seen: galley in campaign ch.5) on auto-attack can sit offshore cycling through land units far inland they can never reach (each one gives up after 6 s, then the next unreachable one is picked). Harmless but wasteful; fix would be to only auto-target units within range of water for `nav` units.
- One `stuck: archer … atk` flag in campaign ch.5 (v73 sweep, archer not reloading) did not reproduce in 2 traced reruns.
- Tutorial is not playable on autopilot (expected; needs a human).
- Old tests `t1.py`, `t2.py` use a removed API (`__boc.demo`); `t22.py`, `t110.py` need arguments.
