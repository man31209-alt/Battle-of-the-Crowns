# Handoff — Battle of the Crowns (from the claude.ai session, 2 Dec 2026)

Read `CLAUDE.md` first for layout, build, tests and the painting pipeline. This note is what was done, what is mid-flight, and what Matthew has asked for.

## Owner preferences (standing)
- Send a phone notification when an update goes live.
- He plays on his phone; desktop is secondary (left-drag scrolls the map there).
- Bump `sw.js` cache name every release (last released: `boc-v75`).
- Painting budget: he has funded the Vercel AI Gateway ($120 total so far, about $111.3 spent — see `dev/art-pipeline/ledger.txt`). Warn him before spend passes what he has funded.
- He uses the Vercel AI Gateway key he created (unlimited budget). It is **not** in the repo and must never be (the repo is public, so anyone could spend the credit). Ask him for it and keep it in `~/.secrets/aigw`. Alternatively, if the Vercel MCP connector is linked to his account (team `personal-team-63df`), paint with its `generate_ai_gateway_image` tool and check spend with `get_ai_gateway_usage` — no key needed.

## Done and live
- **Full painted art**: every unit (front + back view), building and animal for all 19 civs; trees, palms, snowy trees, gold, stone, berries, dock; ground textures (grass/dirt/sand/snow) blended into the map; 51 painted building interiors with the civ's own people inside; painted tournament grounds and galloping knights.
- **Motion**: legs stride when walking (`walkDraw`); horses and animals use a four-beat walk (`horseWalk`); horses were re-posed standing square when idle; footstep dust, wood chips, stone chips, gold sparks; arcing arrows that stick in the ground; fire grows with building damage; hit flash.
- **World and UI**: construction scaffolding; golden hour and night torches; water glints, moving shore foam, ship wakes; carved-oak and parchment HUD; painted portraits and painted build/train/encyclopedia/civ-picker icons.
- **Gameplay fixes**: paying for a ceasefire no longer ends the game; left-drag scrolls on desktop (Shift+drag box-selects).

## Released in boc-v71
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

## boc-v74 (Claude Code, 2 Dec 2026)
- **Last drawn pieces now painted** (Matthew: "there are still some aspects that are still in the code print"):
  - Walls, gates, palisades and palisade gates keep their joining geometry, but every face is now laid with a painted texture (`t_wallstone`, `t_wallsand` for Middle-Eastern style, `t_palwood`). Done in `face()` via `PTX` / `ptexFace` / `ptexFill` in `p7_art.js`.
  - Roads: painted cobbles (`t_cobble`, tinted for desert/snow) in `roadSprite`.
  - Farm fields: painted crops in `farmSprite` — ploughed soil (`t_field0`) while being laid out, then green shoots (`t_field1`) and ripe wheat (`t_field2`) alternating every 90 s per field.
  - Cliffs: painted rock faces (`t_cliff`) with a painted grass/sand/snow top in `cliffSprite`.
  - Chickens by houses: painted hen (`a_chicken`) in `p9f_life.js`.
  - Hunted carcasses: painted lying-down deer/boar/sheep (`a_<type>_carc`) in `artAnimal`; shrinks a little as it is butchered.
  - When a texture finishes loading, `ptexReset()` (`p9j_art.js`) clears the wall/road/field/cliff caches so they redraw painted. Every one falls back to the old drawing if its painting is missing.
  - 12 paintings, ~$0.64. Made through the Vercel MCP connector's `generate_ai_gateway_image` (billed to the same AI Gateway credit, so no key is needed on this PC). Raw images are in `dev/art-pipeline/raw/` (not uploaded); processing (mirror-tiling textures to 512 px, green-keying sprites, WebP encoding) was done in the browser because this PC has no Python.
- Sweep after the art change: all 20 modes, no JS errors.

## boc-v75 (Claude Code, 2 Dec 2026)
- **AI defenders stood still** (mission `hold`, also seen in sandbox/hill): when an enemy came within 19 tiles of an AI's home, `aiTick` (`p6_ai.js`) ordered the whole army to attack it as an "auto" target, but `doAttack` drops auto targets more than sight+6 tiles away. Units far from the threat dropped the order at once and got it again next AI tick, so they never moved. These orders are now tagged `def:1` and are not dropped for distance (they still give up after 6 s if they can't get closer). Same tag on AI warship targets (`galley`), which also now skip targets marked unreachable (`noR`) — fixes the galley cycling inland targets.
- **AI attack waves re-sent at an unreachable building** (campaign ch.4: spearmen vs a dock across water): after 5 failed paths the unit dropped the order, and the wave code gave it the same building a second later. The give-up now marks the building unreachable for that player for 45 s (`noR`), and `aiNearestEnemyBld` skips such buildings.
- Hold mission: defenders now fight (held 690 s on autopilot vs 485 s before).

## Open requests from Matthew
1. Keep play-testing every mode and fixing flaws ("poke holes"). Use `t700.py` (all modes on autopilot with invariant checks), `t702.py` (save/load), `t80.py` (fuzz). Note: `t700.py` reports "stuck" ranged units that are actually firing between samples (sampling aliasing) — check before "fixing".
2. Everything should match the painted style. Since v74 walls/palisades/gates, roads, fields and cliffs keep their drawn shapes (they join neighbours) but are covered in painted textures; merlons (wall-top teeth) are still plain shaded blocks.

## Known minor things not yet looked at
- Back views have no pose frames (a unit fighting while seen from behind uses the front frames — `poseFrame` skips back views by design via `st==='atk'` forcing front).
- Ships, siege and carts have no pose frames (intentional).
- One `stuck: archer … atk` flag in campaign ch.5 (v73 sweep, archer not reloading) did not reproduce in 2 traced reruns.
- v74 sweep flags were fixed in v75 (above). The `sandbox` flag (5 enemy soldiers on a `gather` task idle at 25,85) did not reproduce in 4 reruns.
- Tutorial is not playable on autopilot (expected; needs a human).
- Old tests `t1.py`, `t2.py` use a removed API (`__boc.demo`); `t22.py`, `t110.py` need arguments.
