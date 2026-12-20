# Handoff — Battle of the Crowns (from the claude.ai session, 2 Dec 2026)

Read `CLAUDE.md` first for layout, build, tests and the painting pipeline. This note is what was done, what is mid-flight, and what Matthew has asked for.

## Owner preferences (standing)
- Send a phone notification when an update goes live.
- He plays on his phone; desktop is secondary (left-drag box-selects, right- or middle-drag scrolls).
- Bump `sw.js` cache name every release (last released: `boc-v99`).
- Painting budget: he has funded the Vercel AI Gateway ($170 total so far, about $121.7 spent — see `dev/art-pipeline/ledger.txt`). Warn him before spend passes what he has funded.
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

## boc-v76 (Claude Code, 2 Dec 2026)
- **Horse herds removed** (Matthew: they served no purpose he could see). No horse tiles on new maps (`p5_map.js`); old saves drop theirs on load (`p11_main.js`); the Horses counter is gone from the HUD (`index.html`); `STRAT` is now only `iron`, and cavalry always pay the gold equivalent (5 gold per horse, `stratCost` in `p2b_strat.js`). Help text updated. The `horse` resource type (`RT.horse=7`) still exists in data so old saves load.
- **AI villagers milling around an unreachable mine** (castle mode: 6–9 villagers idle, economy stalled in Feudal): `aiAssign` picked the nearest gold tile from home every time, even one the villager had just found unreachable, so it gave up and got the same tile again every ~2 s. `aiAssign` and the AI iron picker (`stratAITick`) now use `nearestResFor(v,rt,maxR,x,y)` (skips tiles in the villager's 90 s "unreachable" memory), and the `doGather` stall give-up also records the tile. Castle-mode autopilot now reaches Castle age with 75–115 units (was Feudal, 43).
- **Job titles** (Matthew asked): a selected villager is named for their work — Lumberjack, Gold Miner, Stone Miner, Iron Miner, Forager (berries), Farmer, Shepherd (corral), Hunter, Builder; idle or walking they are "Villager" again. `unitTitle(u)` / `JOBN` in `p10_ui.js`, used in the unit panel and in "Your … is under attack" alerts. Citizen soldiers keep their soldier name.
- **AI melee sent at warships**: the v75 "defend home" order could point swordsmen at an enemy ship offshore, which melee units can't hit, so they dropped it and got it again every AI tick (naval map). `aiTick` now only sends units that can hit the threat (`canHitTarget`), and melee skip a threat marked unreachable (`noR`).
- Test harness `dev/tests/t700_browser.js`: extra checks (`__INV2`: units stuck inside buildings, idle AI villagers, runaway projectile/effect lists, entity leaks); waits for campaign/mission games to really start; a yield that hidden tabs don't throttle.
- Also tested this round, all clean: 20 modes at double length (72 samples ≈ 30 game minutes each), random-input fuzz (6 modes × 500 actions + 1500 actions, ~23 kinds of button), save/load round trips in 9 modes (state identical after load). Late-game frame on desktop: ~7 ms draw, ~1.4 ms simulate (254 units).

## boc-v77 (Claude Code cloud session, 2 Dec 2026)
- This session has push access to the repo: releases are committed and pushed directly (no manual upload). It cannot open the live site (proxy), so a deploy is confirmed from the GitHub Actions "pages build and deployment" run.
- **Iron deposits painted** (`e_iron.webp`, $0.053 via the Vercel connector): added to the `envArtTick` swap list in `p9j_art.js` next to gold/stone/berries.
- **Save/load put units inside buildings/trees** (about 1 load in 3): positions were saved with `toFixed(2)`, so y=27.996 became 28.00 — the next tile, which could be a wall, building or tree. `sv2()` in `p11_main.js` now never rounds across a tile edge. 15/15 loads clean after (was 4 bad in 9).
- **Units left inside a blocked tile now step out** (`freeTick` in `p3_units.js`, every second): covers soldiers standing on an enemy wall when the siege tower leaves or burns (campaign ch.5 archers sat on a wall tile for good), and old saves made before the fix above. Moves the unit to the nearest tile it can stand on (max 5 tiles).
- Node test runners for a machine with Node + Playwright but no Python Playwright: `dev/tests/node_sweep.js CH PAR [modes]` (runs `t700_browser.js` in parallel pages), `node_fuzz.js SEED` (port of `t80.py` + invariants), `node_saveload.js modes…` (save/load, lists units inside blocked tiles). Paths inside point at `/home/user/battle-of-the-crowns`.
- Sweeps: 20 modes x 72 samples before, 20 modes x 48 after; fuzz 5 maps x 500 actions `ERRS 0`. One `stuck: spear o2 task atk` in hill (unit was at two different places between flags) left to trace.

## boc-v78 — phone smoothness (Claude Code cloud session, 2 Dec 2026)
Matthew: "with all of the changes the game runs glitchy on the phone"; he wants it smooth **with every feature kept**, on phone and computer alike.
- **Icon freeze removed** (the main stutter): `refreshPaintedIcons` (`p10s_fun.js`) re-made all ~150 build/train icons (recolour + `toDataURL`) every time *any* painting finished loading — a 0.3–1.3 s freeze, many times a game. Icons are now cached per painting + team colour (`PICC`) and made a few at a time (5 ms per pass, `picQ`).
- **Walk cycles pre-drawn** (`walkStrip`/`walkDraw` in `p9j_art.js`): a walking unit was 17 image draws (37 for a horse) from the full-size painting every frame; now each sprite's cycle is drawn once into a 16-frame strip at about on-screen size and a unit is one draw. Zoomed far in it falls back to `walkDrawRaw`.
- **Half-size copies of paintings** (`mipOf` in `p9j_art.js`): idle units, pose frames, townsfolk and buildings are drawn from the smallest pre-shrunk copy that is still big enough, instead of squeezing a 256/640 px painting down every frame.
- **Ground/fog/ice/flood layers** draw only the visible block of tiles (`viewTiles` in `p9_render.js`).
- **Auto detail** (`adaptRes` in `p10_input_base.js`): lowers resolution under ~33 fps (was 24), raises it again when frames are under 20 ms, will not retry a level that just failed for 3 min, and remembers the level in `localStorage['boc-rs']`.
- **Pause menu shows a performance line** (`perfText`, `#perfLine`): frames a second, detail %, stutters a minute — ask Matthew to read it out from his phone.
- Measured (headless, 2x CPU slowdown, first 90 s of a game): freezes over 250 ms 14 -> 1, worst 617-867 -> 300 ms, total stutter time 7.5 s -> 1.2 s.
- **Measuring notes**: this container has no GPU, so frame cost here is dominated by pixel fill and does not show draw-call savings; trust stutter counts and call counts, not ms. Per-call timings taken under CDP CPU throttling are wrong (the throttle's pauses land on whatever small call is running — it made the unit shadow and `drawFolk` look expensive; they are not). Tools: `dev/tests/node_bench.js` (fixed saved scene from `node_mkstate.js`), `node_hitch.js` (live stutter count + busy stretches), `node_rsweep.js` (random setups).
- Still open from the random-setup sweep (not yet traced): `stuck … task atk` flags — scots/islands/regicide (4 of the player's units at 57,50), rus/lakes (an AI villager with an attack task), saracens/nordic (a lightcav).

## boc-v79 (Claude Code cloud session, 2 Dec 2026)
- Matthew's phone on v78: "62 frames a second, detail 100%, 2.3 stutters a minute" — full speed, auto detail never engaged.
- **AI land waves on island maps**: `aiTick` gave wave units the nearest enemy building even across the sea; they gave up after 5 failed paths, the building was marked `noR`, and they were handed the next one (dozens of houses). `aiNearestEnemyBld(p,home,isl)` now skips buildings on another island (`bIsle`, cached in `b._isl`) unless the sea is frozen, so the units stay free for `ferryTick` to board them.
- **Paintings are decoded before use** (`artImg` waits for `im.decode()`), so a painting's first draw does not stall a frame.
- **Units could not board a transport moored just off the beach** (Four Corners map, AI ferries: 7 soldiers stood on the shore 2.1-2.8 tiles from an idle cog, dropped the order after 6 tries and were given it again): `doBoard` (`p3b_navy.js`) lets a unit that has walked as close as it can board from up to 3.3 tiles (was a flat 2). Helps the human player too.
- Test harness: `t700_browser.js` no longer flags a melee unit that is between swings (`cd>0`) as stuck.
- **Do not let Matthew upload files by hand any more**: a web upload of the old v76 files on 2 Dec rolled the live game back from v77. This session pushes directly.
- Not traced: `ai-idle-vils` (5-8 idle AI villagers in the first ~5 game minutes) on islands and fourcorners, seen only with the tracing script `stuck.js`-style start (3 s real-time wait before autopilot), not in `node_sweep.js`/`node_rsweep.js` runs of the same maps.
- `node_hitch.js` sometimes shows one ~4 s gap at second 0: that is the test starting a game without the loading screen, not an in-game freeze (`worstAt` shows when the worst gap happened).

## boc-v80 (Claude Code cloud session, 2 Dec 2026)
- **AI attack waves vs places they cannot walk to** (islands, fourcorners; also forest-sealed pockets): the v79 island check was not enough — it was skipped whenever `S.frozen` (winter does not freeze the whole sea), islands sealed by forest counted as joined, and with no building in reach the fallback sent the unit at any enemy *unit* on the map (a scout 31 tiles away, a fishing boat). Replaced by `landComp()` in `p6_ai.js`: connected walkable regions (ice and flood counted, trees/ore piles block, buildings and walls do not), rebuilt every 5 s of game time. `aiNearestEnemyBld(p,home,lc)` and the wave fallback only pick targets in the unit's own region; otherwise the unit stays free and `ferryTick` boards it.
- Checked with `dev/tests/node_ferry.js`: on fourcorners AI cogs load 10, sail, land, return and reload; on islands (joined by fords) armies walk across and fight.
- `ai-idle-vils` on island maps was **not real**: it came from tracing runs whose setup variable was missing (shell variables do not carry between commands here — put `export CFG_x=…` in the same command as `node_stuck.js`). A real islands game shows 0 idle AI villagers.
- New `dev/tests/node_crawl.js SEED STEPS [ingame]`: taps random visible buttons/links/selects on every menu and screen and reports JS errors with the click trail. 500 steps on menus and 500 in game: no errors.
- Sweeps on this build: 20 modes x 36 samples and 12 random setups x 40 samples, all clean.

## boc-v81 — the Renaissance, first step past the Middle Ages (Claude Code cloud session, 3 Dec 2026)
Matthew asked for the game to keep advancing, age by age, up to modern civilization, **stepping up accurately, not skipping fast**. Agreed ladder, one age per release:
1. **Renaissance** (c. 1450-1600) — done in v81.
2. Age of Empires (1600-1780): muskets with bayonets replace pikes, field cannon, dragoons, ships of the line.
3. Industrial (1780-1900): rifles, steam, factories, railways, ironclads.
4. Great War era (1900-1945): machine guns, early tanks, biplanes, battleships.
5. Modern (1945 on): modern infantry, tanks, jets, power and oil.

What v81 added (all data-driven in `p1_data.js`; `PHASE` now has 5 entries and `PHASE_UP` lists the phase techs in order — add to both for the next age):
- Tech `renaissance` at the Town Center (from Kingdom; 1500 food, 500 stone, 1500 gold; needs 10 Town-phase buildings). Buildings +35% health in this phase (`recomputeMods`).
- Units (`ph:4`): `arquebus` (Archery Range; `gun:1`), `bombard` (Siege Workshop; `gun:2`), `carrack` (Dock; `gun:2`). `gun` picks the projectile: 1 = `shot` (fast tracer), 2 = `ball` (cannonball with impact); both make a muzzle `smoke` effect and use new sounds `gun` / `cannon`.
- Building `btower` (Bombard Tower, Defence tab): one heavy shot every 5 s with bonus against siege and ships (`arr.kind/cd/fix/bon` are new optional fields read in `p4_bld.js`).
- Techs: `printing` (Monastery, upgrades -15%), `corned` (+4 gun attack, mod `gunAtk`), `matchlock` (arquebus reload -20%, mod `gunRate`), `bastion` (Castle, buildings +25% health), `carto` (Dock, ships +20% health, trade +20%).
- AI: advances when it has 48 gatherers, researches the new techs, builds bombard towers, favours `ph>=4` units 2.5x in `aiCounterPick`, builds carracks at docks. In test games the AI reaches the Renaissance at about 20-40 minutes.
- Achievement `renaissance`. Roman numeral V on the phase icon.
- Paintings (8, $0.44): `u_arquebus`, `_b`, `u_arquebus__draw` (firing pose), `u_bombard`, `_b`, `u_carrack`, `_b`, `b_btower`. New-age units use **one painting for all civilizations** (budget). Code-drawn fallbacks exist for when paintings are off.
- Painting key: this cloud environment (`battle-of-the-crowns`) has the AI Gateway key saved as a network secret for `ai-gateway.vercel.sh`; the proxy injects it. Put the placeholder text `proxy-injected` in `~/.secrets/aigw` and the pipeline scripts work (paths inside them still say `/home/claude/...`; sed them to a scratch dir). Balance check: `curl -H "Authorization: Bearer proxy-injected" https://ai-gateway.vercel.sh/v1/credits`. $8.25 left after v81.
- The image model rejects some cannon prompts as unsafe at random; retrying the same prompt worked.
- Tests: `dev/tests/node_ren.js` (advance, units, techs), `node_carshot.js` (sea fight + save/load), `node_aiage.js CHUNKS MAP [DIFF]` (do AIs reach the new age), `node_renui.js DIR` (phone screenshots of the buttons).
- Seen once, not traced: on Four Corners at 38 minutes, AI soldiers flagged `stuck … task board` waiting at the shore for a transport.

## boc-v82 — the Imperial phase, 1600-1780 (Claude Code cloud session, 3 Dec 2026)
Second step of the ages ladder (see v81). `PHASE[5]='Imperial'`, tech `imperial` at the Town Center (from Renaissance; 2200 food, 800 stone, 2200 gold; 12 Town-phase buildings). Buildings +45% health.
- Units (`ph:5`): `musketeer` (reached by the Archery Range upgrade `t_musket`, which turns arquebusiers into musketeers; bayonet = +9 against cavalry), `dragoon` (Stable; mounted carbine, ranged cavalry), `fieldgun` (Siege Workshop; mobile anti-soldier cannon with splash), `shipline` (Dock; `multi:2` broadside).
- Techs: `flintlock` (Blacksmith; guns 15% faster, +1 range, mod `gunRng`), `drill` (Town Center; training +20%, infantry +10% speed), `enclosure` (Farmstead, needs Crop Rotation; fields +25%), `jointstock` (Market, needs Banking; trade +30%).
- AI: phase-up thresholds for the late ages are capped by its villager target (`phT` in `p6_ai.js`), so easier AIs can advance too; favours `ph>=5` units; builds ships of the line.
- Paintings (9 + 1 redo, $0.60): `u_musketeer`, `_b`, `__draw`, `u_dragoon`, `_b`, `u_fieldgun`, `_b`, `u_shipline`, `_b`. The first ship painting came back with cream sails (team colour needs blue cloth), so it was redone.
- Test: `dev/tests/node_imp.js` (advance, upgrade, fight, save/load).

## boc-v83 — the Industrial phase, 1780-1900 (Claude Code cloud session, 3 Dec 2026)
Third step of the ages ladder. `PHASE[6]='Industrial'`, tech `industrial` at the Town Center (from Imperial; 3000 food, 1000 stone, 3000 gold; 14 Town-phase buildings). Buildings +55% health.
- Units (`ph:6`): `rifleman` (Archery Range upgrade `t_rifle`, musketeers become riflemen), `artillery` (Siege Workshop upgrade `t_artillery`, field guns become rifled artillery, range 13), `gatling` (Siege Workshop; `rate:.45`, anti-soldier), `cuirassier` (Stable; heavy melee cavalry), `ironclad` (Dock; 900 hp, armour 6/12).
- Building `factory` (Economy tab): `income` gold per second, divided by the square root of the number of factories (handled at the top of `updBld` in `p4_bld.js`); researches `steam`.
- Techs: `rifling` (+5 gun attack), `steam` (wood/stone/gold +20%, factories +25%, mod `factory`), `railways` (needs Joint-Stock; trade +40%, carts faster), `reaper` (needs Enclosure; fields +30%), `hospitals` (needs Herbal Medicine; healing +50%).
- AI: builds factories, researches the new techs, builds ironclads.
- Paintings (12, $0.65): `u_rifleman`, `_b`, `__draw`, `u_cuirassier`, `_b`, `u_artillery`, `_b`, `u_gatling`, `_b`, `u_ironclad`, `_b`, `b_factory`.
- **Team colour gotcha:** the rifleman and cuirassier came back in dark navy, which the game's `recolor` (needs blue as the strongest channel, chroma >= .12, saturation >= .25) skipped, so enemies stayed blue. `dev/art-pipeline/blueify.py NAME...` lifts navy cloth in `art/NAME.webp` to royal blue; run it on any new painting whose cloth is too dark. Ask for "bright royal blue" in prompts.
- Tests: `dev/tests/node_ind.js` (advance, upgrades, factory income, fight, save/load), `node_show.js out.png PHASE units blds enemies` (posed showcase screenshot on open ground).

## boc-v84 — the Great War phase, 1900-1925 (Claude Code cloud session, 3 Dec 2026)
Fourth step of the ages ladder. `PHASE[7]='Great War'`, tech `greatwar` at the Town Center (from Industrial; 3500 food, 1200 stone, 3500 gold; 16 Town-phase buildings). Buildings +65% health.
- **Flying units (new):** a unit with `air:1` (also `nav:1`, `tag:'shp'` so all the "not a land unit" rules apply) moves with `mvNav()===3`, and `pass(i,o,3)` is always true, so it crosses land, water, walls and forest. `canHitTarget`: only ranged attackers that are not cannon (`gun:2`) and not siege (except `gun:1` machine guns) can hit aircraft; towers can. Drawn lifted 26 px with a ground shadow in `artUnit` (`p9j_art.js`). Dies with `die` fx, not `sink`.
- Units (`ph:7`): `infantry` (Archery Range upgrade `t_infantry` from rifleman), `mgun` (`t_mg` from gatling), `howitzer` (`t_howitzer` from artillery, range 15), `tank` (trained at the **Factory**; tag `sie`, armour 9/30), `biplane` (Airfield; flies), `dreadnought` (Dock).
- Building `airfield` (Military tab) trains biplanes.
- Techs: `smokeless` (+4 gun attack, +1 range), `trenches` (+3 pierce armour), `concrete` (castle; buildings +30%), `assembly` (factories +30%), `fertilizer` (fields +30%).
- AI: builds an airfield, keeps 3-7 biplanes that attack the nearest enemy on their own (they are not part of `army`/waves because of the `shp` tag), builds dreadnoughts, tanks come out of the factory through the normal production loop.
- Paintings (13, $0.70): `u_infantry`, `u_mgun`, `u_howitzer`, `u_tank`, `u_biplane`, `u_dreadnought` (each with `_b`), `b_airfield`. Infantry coats were blueified.
- Tests: `dev/tests/node_gw.js` (advance, upgrades, tank and biplane training, flying over water, who can hit aircraft, fight, save/load).

## boc-v85 — the World War phase, 1935-1950 (Claude Code cloud session, 3 Dec 2026)
Fifth step of the ages ladder. `PHASE[8]='World War'`, tech `worldwar` at the Town Center (from Great War; 4000 food, 1500 stone, 4000 gold; 18 Town-phase buildings). Buildings +75% health.
- Units (`ph:8`): `smg` Assault Trooper (Archery Range upgrade `t_assault` from infantry), `mtank` Medium Tank (Factory upgrade `t_mtank` from tank), `fighter` (Airfield upgrade `t_fighter` from biplane), `bomber` (Airfield; flies, `gun:2` bombs with splash, huge bonus against buildings, cannot hit aircraft), `aagun` (Siege Workshop; bonus against the `shp` tag, which aircraft carry), `submarine` (Dock; +110 against ships).
- Building `radar` (Defence tab): 2x2, line of sight 22.
- Techs: `massprod` (factory; train +25%, factories +20%), `tractors` (fields +30%), `penicillin` (healing +50%).
- AI: builds a radar station, researches the upgrades, sends bombers at the nearest enemy building, builds submarines.
- Paintings (13, $0.69): `u_smg`, `u_mtank`, `u_aagun`, `u_fighter`, `u_bomber`, `u_submarine` (each with `_b`), `b_radar`. Trooper uniforms were blueified.
- Tests: `dev/tests/node_ww.js`.

## boc-v86 — the Modern phase, 1950 to today (Claude Code cloud session, 3 Dec 2026)
Last step of the ages ladder: `PHASE[9]='Modern'`, tech `modern` at the Town Center (from World War; 4500 food, 1800 stone, 4500 gold; 20 Town-phase buildings). Buildings +85% health. **The ladder Matthew asked for (medieval to modern, one accurate step per release) is now complete: Village, Town, City, Kingdom, Renaissance, Imperial, Industrial, Great War, World War, Modern.**
- Units (`ph:9`): `marine` Modern Infantry (`t_modinf` from smg), `mbt` Main Battle Tank (Factory upgrade `t_mbt` from mtank), `rocket` Rocket Artillery (`t_rocket` from howitzer, range 18), `jet` (Airfield upgrade `t_jet` from fighter), `heli` Attack Helicopter (Airfield; flies, anti-tank), `destroyer` Missile Destroyer (Dock; `gun:1`, so it can shoot aircraft).
- Building `sam` Missile Battery (Defence tab): `arr.air:1` makes a tower target aircraft only (filter in the tower target loop in `p4_bld.js`).
- Techs: `guided` (+6 gun attack, +1 range), `composite` Body Armour, `nuclear` (factories +40%), `greenrev` (fields +30%), `computers` (trade +40%, gold +20%).
- AI: builds missile batteries, researches the upgrades, builds destroyers and helicopters.
- Paintings (13, $0.69): `u_marine`, `u_mbt`, `u_rocket`, `u_jet`, `u_heli`, `u_destroyer` (each with `_b`), `b_sam`.
- Not done / ideas: villagers and buildings keep their medieval look in every age (Matthew was told period buildings would need about $20-25 more painting budget); `multi` on ships is data only (never implemented); aircraft never need to land or refuel; no nuclear weapons.
- Tests: `dev/tests/node_mod.js`.

## boc-v87 — period buildings (Claude Code cloud session, 3 Dec 2026)
Matthew added $50 to the painting fund ($170 funded in total) so the towns stop looking medieval in the later ages.
- 48 paintings `b_<type>_e1|e2|e3` for 16 building types (tc, house, barracks, range, stable, smith, temple, workshop, market, farmstead, storehouse, castle, tower, well, corral, dock). `e1` = early modern (Renaissance + Imperial, phases 4-5), `e2` = industrial (Industrial + Great War, 6-7), `e3` = modern (World War + Modern, 8-9). All civs share them.
- Code: `eraOf(o)` in `p7_art.js` maps a player's phase to the era; `bSprite` adds it to the sprite cache key and passes it to `artBld` (`p9j_art.js`), which tries `b_<type>_<era>` before the civ and style paintings. Buildings re-skin by themselves when the player advances. The title screen (which passes a civ) keeps the medieval look.
- Prompts are in `dev/art-pipeline/mk87.py` / `man87.json`; `gen87.sh` paints them 8 at a time.
- Still medieval in every age: villagers, monks, traders, scouts, kings, walls/gates (code-drawn), sentry/outpost, wonders, fishing boats, cogs, merchant ships, and the old military units a player has not upgraded.
- Test: `dev/tests/node_eras.js PREFIX` screenshots a town at phases 3, 4, 6, 8.

## boc-v88 — period villagers and civilians (Claude Code cloud session, 3 Dec 2026)
- 48 paintings: villagers `u_villager_e1|e2|e3` (front, back and the eight work frames each), medics `u_monk_e2|e3` (front, back, `__heal1`), trade vehicles `u_trader_e2|e3` (motor lorry, box truck), `u_fishboat_e2|e3` (steam and modern trawler), `u_merchant_e2|e3` (steam cargo ship, container ship; the transport cog uses the merchant art too).
- Code: `unitArtName` (`p9j_art.js`) puts `u_<type>_<era>` first when `eraOf(owner)` is set, so any unit type can get an era look just by adding a painting with that name. There is no `e1` monk, trader or boat: the Renaissance keeps the medieval ones.
- Frame prompts: `dev/art-pipeline/jobs_e88.json`; base prompts `gen88.sh`.
- Still medieval in every age: scouts, kings, walls/gates, sentry/outpost, wonders, townsfolk, and old military units a player has not upgraded.

## boc-v89 — the world moves on: units, buildings and menus follow the age (Claude Code cloud session, 3 Dec 2026)
Matthew: "as they progress i want the buildings and the units to change and match the progression ... the options for the buildings to change to match current necessary buildings". All rules are data at the bottom of the building list in `p1_data.js`:
- `ERA_NAME` — what a building/unit is called from a phase on (Stable -> Motor Pool at Great War, Monastery -> Church -> Hospital, Castle -> Star Fort -> Fortress -> Military Base, Villager -> Worker, Monk -> Priest -> Field Surgeon -> Medic ...). Implemented as a getter on `.n` installed by `eraNames()`; it follows the **human player's** phase (`viewPhase()`), the original name is in `._n`.
- `ERA_TRAIN` — what a building trains from a phase on (`trainList` in `p4_bld.js` uses the highest entry reached, then the usual `p.upg` chain). E.g. Barracks: spears only at Imperial, the rifle line from Industrial, plus Anti-Tank Teams from World War; Range: muskets at Imperial, Gatling/machine guns from Industrial, snipers from Great War; Stable: armoured cars from Great War; Castle: commandos from World War; Dock drops galleys at Imperial and so on. Heroes cannot be trained from Industrial on.
- `ERA_CONV` — `[phase, [old types], successor]`: on reaching the phase the player's old units **turn into** the successor (resolved through the upgrade chain) and can no longer be trained. `UUF`/`UUC` stand for foot/mounted unique units. Bows and swords go at Imperial, pikes, knights and unique units at Industrial, cavalry becomes armoured cars at the Great War, sail becomes iron, etc. Heroes are left alone.
- `ERA_BLD` — the same for buildings (palisade -> wall, sentry -> tower at Renaissance; bombard tower -> bunker at Great War); sets `B[x].out`, which hides it from the build menu (`p10_ui.js`) and makes `aiBuild` substitute the successor.
- `TECH_OUT` — techs that leave the research menu once their subject is gone; upgrade techs whose `from` unit is obsolete are hidden too (`techOk`).
- `eraShift(p)` (`p4_bld.js`) does the conversion; it runs on age-up and from `eraTick()` (main loop) whenever `p._era!==p.phase`, so loads, scenarios and test hooks are covered. It also grants, free, every line-upgrade tech from the age before last, so nobody is more than one generation behind.
- New units: `armcar` (Motor Pool, Great War; upgrade `t_ifv` -> `ifv` at Modern), `sniper` (Range, Great War), `bazooka` Anti-Tank Team (Barracks, World War), `commando` (Military Base, World War). New buildings: `bunker` (Great War, replaces the bombard tower), `refinery` (Great War, income like a factory), `powerplant` (World War; techs `grid` and `nuclear`, which moved here from the factory).
- Paintings (21, $1.11): the five units, `u_king_e2/e3` (field marshal, supreme commander), `u_spy_e2/e3`, `b_bunker`, `b_refinery`, `b_powerplant`.
- Test: `dev/tests/node_era.js` walks one player from Kingdom to Modern and prints units, building names, train lists, build menu and names at each step.
- Ideas not done: walls/gates/roads keep their medieval drawing (only the name changes); wonders, heroes, outposts, townsfolk are unchanged; no era descriptions (`d` texts are still the medieval ones for renamed buildings).

## boc-v90 — later-age walls and roads, soldier abilities, aircraft carrier (Claude Code cloud session, 3 Dec 2026)
- **v89 hot fix first:** `aiTick` dock pick assigned to a `const` (crashed any AI game with a dock from Imperial on); found by `node_aiage.js`, fixed before v89 went to main.
- Walls/gates follow the age: `WERA` (set in `bSprite` around `makeBSprite`) picks `pbrick` (`t_wallbrick`, Industrial) or `pconc` (`t_wallconc`, World War+, no battlements, `NOCREN`) in `wallModel0`. Roads: `roadSprite(m,era)` uses `t_setts` / `t_asphalt`.
- Era paintings: `u_wagon_e2/_e3` (lorry, army truck), `b_outpost_e2/_e3`, `b_factory_e3`; names added to `ERA_NAME` (wagon, outpost, factory, wonder).
- Firing frames `__draw` for infantry, smg, marine, sniper, bazooka, commando (run `blueify.py` on edited frames: they come back navy).
- **Soldier abilities** (Matthew's idea; `p10n_abil.js`): `abilsOf(u)` (list) next to `abilOf(u)`.
  - Sniper camouflage is passive: `camoOn(u)` (`p10p_war.js`) = standing still, not `seen` (enemy unit within 3 tiles, or enemy tower/outpost within 4, radar 9; refreshed in `abilTick`), not `exposed` (1.2 s after each shot). Hidden snipers are skipped by `nearestEnemy`, tower targeting, `doAttack` (drops the target) and the renderer (enemy ones not drawn; own drawn half transparent).
  - `demo` (commando: 650 damage to an adjacent enemy building), `digin` (anti-tank team: no movement, +3/+6 armour, +40% attack), `cover` (infantry/assault/modern infantry/rifleman: +3/+6 armour, half speed). Machine guns set `e.slow` (speed x0.55 for 2.5 s) on what they hit.
- **Aircraft carrier** (`carrier`, Dock, World War): abilities `sortie` (launches the current fighter line via `planeOf`) and `strike` (bomber), each paying the plane's price, separate cooldowns `abCd` / `abCd2`. AI keeps up to 3 planes per carrier and builds one carrier.
- Paintings: 13 new + 6 frames, about $1.08.
- **Adversarial playtest** (`dev/tests/node_tear.js`: every unit through every age for three civs, every train list at every age, ability misuse, save/load, panel screenshots). Found and fixed:
  - Commando demolition worked during a ceasefire; hidden enemy snipers still cast a shadow and could be tapped.
  - Icons stayed medieval: `paintIcon` (`p10s_fun.js`) now tries the era painting first and the icon set is rebuilt when the human player's era changes.
  - Medieval techs (Loom, Barrow, ...) were still on sale in the Modern age: `eraShift` now grants, free, every ordinary tech at least four ages old ("common knowledge"), refunding any that were queued. Tournament, building upgrades (Manor/Keep) and "Look inside" (medieval interiors) are hidden from the Industrial age.
  - Long era names were cut off on buttons: `nmSpan()` + `.ab .nm.lg` wrap them onto two small lines.
  - Big ships sat outside their selection ring: `BIGSHIP` in `p9j_art.js` lowers the sprite and widens the ring.
  - The AI built nothing but commandos from its base: specialists (commando, sniper, anti-tank, AA gun) are capped at 3 + 2 x difficulty.
  - A unit ordered by hand to attack something it cannot reach now gives up after three tries (this was the recurring "stuck ... task atk" flag in the sweeps).
  - Modern soldiers drop rifles and helmets, not swords and shields; Great War-and-later vehicles get a team-colour disc on the ground.

## boc-v91 — heroes of every era, explosions, self-propelled guns, townsfolk, plane repair (Claude Code cloud session, 3 Dec 2026)
Matthew's calls: keep heroes but change who they are as the ages pass; big explosions that do not get in the way; old howitzers/tanks swapped for modern ones; townsfolk progress too; carrier planes return to repair. He also said not to worry about the painting budget and to keep building until it is perfect.
- **Heroes:** the hero unit (`h_<civ>`) stays one unit but is a different person in each era: names in `ERA_NAME.u.h_<civ>` (Renaissance/Imperial, Industrial/Great War, World War/Modern), paintings `u_h_<civ>_e1|e2|e3` (+`_b`). `heroEra(u)` (`p2_core.js`) scales health (+30% per era) and attack (+35%); from the World War age the hero shoots (range 7) and mounted heroes ride in a staff car (no gallop animation: `legs` in `artUnit`). Castles train heroes in every age again. Era 3 names avoid dictators and anyone living; a few are titles rather than people (Castilians, Malians).
- **Explosions:** `BOOM` (`p2_core.js`) gives a blast size per shooter type; projectiles carry `boom` and push fx `boom` on arrival (`p11_main.js`), drawn additively in `p9_render.js` (fireball, sparks, soft smoke; about half a second). Modern vehicles and aircraft also blow up when destroyed, and the commando charge has a big one.
- **Self-propelled gun** `spg` (World War; tech `t_spg` howitzer -> spg; `t_rocket` is now spg -> rocket; `ERA_CONV` swaps leftover howitzers in the Modern age).
- **Townsfolk** use the era villager/monk paintings (`folkSprite` in `p9f_life.js`).
- **Aircraft** repair within 2.6 tiles of a friendly carrier or airfield (`airTick` in `p10n_abil.js`); below 35% health they fly home by themselves (`u.rtb`), computer players' planes too.
- **Bug fixed from v90:** `abilTick` only runs when `S.tick%10===0`, so the sniper "seen" check (written for `%10===1`) never ran: snipers were never revealed by nearby enemies. Fixed; `node_seen.js` covers it.
- Paintings: 116 (114 heroes, 2 spg), $6.15. `mk91.py` builds the prompts, `run91.py` paints 8 at a time, `post91.py` processes, lifts navy cloth and records `artmeta`.
- **Setup options (Matthew's request):** three separate choices on the New Game screen, all in `SETUP` / `S.opts`: `startAge` (0-9; in `newGame` every player gets that phase, `eraShift`, and +300 food/wood/gold and +150 stone per age), `reveal` (map starts explored; `computeFog` fills `explored`) and `nofog` (no fog of war; `computeFog` fills `vis` and `explored`). Reveal and no-fog are ignored in hot-seat games, which keep per-player fog.
- **"Look inside" removed** at Matthew's request: the button is gone from the building panel and the help page. `p10o_interior.js` and the `i_*` paintings are still in the repo but nothing opens them.
- Mercenary camps hire out the unit of the hirer's age: `eraType(p,t)` in `p4_bld.js` follows `ERA_CONV` (crossbowmen become arquebusiers, then musketeers, then assault troopers).
- Later-age wording for events: bandits become raiders, the caravan a trade convoy, rebel peasants strikers, the royal wedding a treaty of alliance (all on `viewPhase()>=6`); the Tournament needs phase < 6.

## boc-v92 — playtest fixes for later-age starts (Claude Code cloud session, 3 Dec 2026)
- Starting in a later age no longer unlocks the "reach this age" achievements (`achTick` in `p10c_modes.js` compares with `S.opts.startAge`). Spectator games honour `startAge`.
- Modern guns (`ph>=7`, kind `ball`) fire a tracer shell (`pr.shell`, set in `shoot`, drawn in `p9_render.js`) instead of a black cannonball.
- Promotion and "has fallen" toasts are throttled (`promote.t`, `vetDeath.t` in `p10j_vets.js`); vehicles say "crew under NAME"; later-age epithets `VEPI2`.
- Town Center bell button reads "Sound alarm" (Industrial) / "Sound siren" (Great War on).
- AI units drop an unreachable attack target after the first stall instead of the third.
- Tests: `node_startopts.js` (options across save/load, spectate, sandbox, tutorial), `node_rsweep.js` with `SA=1` gives the random games later starting ages.
- Ideas offered to Matthew, not yet chosen: later-age sounds and music, oil/fuel for vehicles, deeper air war, quick battle mode, era nation names (wording uses "the "+civN in many messages, so needs care), era veteran names/ranks, trenches/wire/mines, modern endgame project, railways as track.

## Open requests from Matthew
0. **Keep advancing the ages toward modern civilization, one accurate step per release** (see the v81 section for the ladder; Renaissance, Imperial, Industrial and Great War (1900-1925) and World War (1935-1950) are done; the Modern age finished the ladder in v86. Next ideas are in the v86 section. Matthew said to keep going without stopping and to tell him if painting funds run out). He was told about $20-25 more painting budget would allow period buildings and villagers per age; not yet funded.
1. Keep play-testing every mode and fixing flaws ("poke holes"). Use `t700.py` (all modes on autopilot with invariant checks), `t702.py` (save/load), `t80.py` (fuzz). Note: `t700.py` reports "stuck" ranged units that are actually firing between samples (sampling aliasing) — check before "fixing".
2. Everything should match the painted style. Since v74 walls/palisades/gates, roads, fields and cliffs keep their drawn shapes (they join neighbours) but are covered in painted textures; merlons (wall-top teeth) are still plain shaded blocks.

## Known minor things not yet looked at
- Back views have no pose frames (a unit fighting while seen from behind uses the front frames — `poseFrame` skips back views by design via `st==='atk'` forcing front).
- Ships, siege and carts have no pose frames (intentional).
- One `stuck: archer … atk` flag in campaign ch.5 (v73 sweep, archer not reloading) did not reproduce in 2 traced reruns.
- v74 sweep flags were fixed in v75 (above). The `sandbox` flag (5 enemy soldiers on a `gather` task idle at 25,85) did not reproduce in 4 reruns.
- Tutorial is not playable on autopilot (expected; needs a human).
- Old tests `t1.py`, `t2.py` use a removed API (`__boc.demo`); `t22.py`, `t110.py` need arguments.

## boc-v93 — the twelve recommendations (Claude Code cloud session, 3 Dec 2026)
Matthew approved all twelve recommendations. Done in this release (ten of twelve, plus two extras):
- **Later-age sound and music** (`p9d_audio.js`): engines, propellers, jets, machine guns, shells, rockets, explosions, air-raid siren, whistle; music instruments change by era.
- **Oil** (`p2b_strat.js`): refineries pump oil from the Great War on; motor units cost oil to build and burn it when moving; out of oil = 25% slower. `#r-oil` pill replaces iron at phase 7+.
- **Air war**: aircraft have fuel (`AIRFUEL` in `p10n_abil.js`) and fly home to refuel; new `transport` plane drops five paratroopers (`paradrop` ability).
- **Quick battle** (`p10s_fun.js` `quickTown`, title-screen button): a built town and army at a chosen age.
- **Nation names by age** (`CIV_ERA` in `p4_bld.js`), **veteran ranks by era** (`p10j_vets.js`), **tech names by era** (`ERA_NAME.t`), **foreign volunteers** instead of mercenaries (`p6b_wild.js`).
- **Barbed wire, trenches, minefields** (`wire`, `trench`, `minefield` in the Defence tab; `mineTick`).
- **Space Programme**: the wonder at phase 8+ (`b_wonder_e3`).
- **Railway track** (`rail` building, Economy tab, needs the Railways research via `tq`): `roadM` value 2, units move 1.9x on it; drawn by `railSprite` in `p7_art.js`. Buildings can now name a required tech with `tq`.
- **Desktop mouse**: plain left-drag box-selects (Shift adds), right- or middle-drag scrolls. Touch is unchanged.
- **AI age-up fix** (`p6_ai.js`): the AI used to stall at Kingdom/Imperial; villager thresholds are capped and it builds the buildings the next age needs.
Still to do: campaign missions for the later ages (#11); AI using wire/trench/mines and railways; AI is still slow (gold-limited) to reach the last three ages; `manifest.json` entries for `b_trench`, `u_transport`, `u_transport_b`, `b_wonder_e3`.

## boc-v94 — missions, quieter messages, new-player pass (Claude Code cloud session, 3 Dec 2026)
- **Three later-age missions** in `MISS` (`p10d_story.js`): `line` Hold the Line (Great War, trench defence against waves; `spawnWave(n,cs,pool)` now takes a unit pool), `drop` Operation Skyfall (World War, paradrop on a wired and mined HQ in 20 min), `space` The Space Race (Modern, first to finish the Space Programme). This completes recommendation #11, so all twelve are done.
- **Messages** (Matthew found the centre-screen toasts interrupting): default is now a small list at the lower left just above the panel (`body.msgS`, `--tb` set in `toast()`). Settings → Messages: Small / Warnings only / Off / Large (`SETS.msg`). He wants this choice kept in Settings only, not on the game screen.
- **New-player pass**: Tutorial is the first button after New game; title labels fit on narrow phones; the build menu hides buildings more than one age ahead; tutorial wording adapts to mouse (`FINE`); toasts no longer cover the objective bar (`body.hasObj`).
- Matthew's goal (3 Dec): "as user friendly and an enjoyable experience for any who decide to play". He asked about selling it later (itch.io / Play Store / Steam were explained; not now). Unreal Engine was discussed and ruled out.
Ideas not done: AI using wire/trench/mines/railways; AI slow to reach the last three ages; manifest entries for the four v93 paintings.

## boc-v95 — challenge-test fixes (Claude Code cloud session, 3 Dec 2026)
Found by long random games, late-age save/load and stuck-unit traces (`dev/tests/node_stuck_trace.js`, `node_saveload_late.js`):
- **Units frozen with an attack order**: a bandit, wolf or enemy across a cliff or water kept being re-targeted every few seconds (`wolfTick` in `p6b_wild.js` and `nearestEnemy` in `p3_units.js` ignored the `noR` "can't reach" mark). Both now skip marked targets unless already in weapon range, and a villager pulled off work to fight goes back to its job (`task.resume`).
- **Save/load**: nation names by age (`civEra`) and aircraft fuel are restored on load.
- **Guide**: search box in How to play, text updated for ten ages, railways, trenches, paratroopers, missions, messages. First-time players see the Tutorial button glow (`.hint`, until any achievement or career record exists).
Known, minor: two villagers can idle on one field late in long games (rare `stuck: villager task field` flag).

## boc-v96 — more stuck-unit fixes (Claude Code cloud session, 3 Dec 2026)
- Soldiers told by the AI ferry to board a transport they cannot reach were re-ordered forever (`ferryTick`); a failed boarding now sets `u.noFer` for 60 s and `doBoard` gives up after 12 s without progress.
- A unit hit by an attacker it cannot reach no longer re-targets it on every hit (`hit()` in `p2_core.js` respects `noR` and keeps the current task counters).
- Units of an already-defeated player are removed every few seconds (a stray one could be left frozen).
Matthew said testing stops after 4 pm on 3 Dec; the last full regression before that was clean.

### Open after v96 (found by the last test round; fixed in v97, see below)
In 24 long random games (no errors, no crashes) two rare stuck cases remained, both units holding an `atk` order without moving or firing for minutes: three AI knights on Black Forest (conquest, diff 1) and one AI ram on Nordic (regicide, diff 3). Likely another re-target path that ignores `noR` (wave orders at `p6_ai.js` line ~116 for unit targets, or the ram's `after`/`dmg` wall chain in `doAttack`). Reproduce with `dev/tests/node_stuck_trace.js` (CFG_x env) and read the dump. Also rare: `stuck: villager task field`.
The AI still reaches only the Industrial/Great War ages in an hour on normal difficulty.

## boc-v97 — last stuck-unit loops, AI economy (Claude Code cloud session, 4 Dec 2026)
- **Trapped wave units**: a soldier that cannot path anywhere was handed one enemy building after another forever. After three failed wave targets it gets `u.noWave` for 90 s and is left alone (`doAttack` in `p3_units.js`, wave loop and `aiBreach` in `p6_ai.js`; `aiBreach` also skips walls marked `noR`).
- **Defence orders** (`p6_ai.js` threat block): ranged units and ships were re-ordered every tick against a threat they could not reach; now respects `noR` unless already in range, and does not replace an identical order.
- **Move / attack-move**: a unit holding a path but not moving for 8 s re-plans; the computer's units give up after four tries (players' orders are kept).
- **AI economy**: late-game computers sat on 20-30 thousand food and wood with no gold. When saving for an age they now sell surplus at the market (and buy stone), and villagers walk up to 52 tiles for gold and stone from the Kingdom age on. Market prices drift back toward 100 over a few minutes for everyone (they used to stay at the floor forever). Result in hour-long tests: Imperial by ~25 min, Industrial by ~30, Great War possible within the hour (was stuck at Imperial/Industrial).
- `manifest.json` now has the four v93 paintings. `dev/tests/node_aidiag.js` prints each computer player's resources, gatherers and age-up needs over a long game.
- **Siege units and unreachable buildings**: the building half of `nearestEnemy` ignored the `noR` mark, so idle siege-tagged units (armoured cars, tanks, rams) re-picked the same unreachable dock or castle every few seconds and sat still. It now skips marked buildings unless they are already in range.
- **Walled-off gold and stone**: a villager sent to a patch behind walls or a ring of trees tried every tile in turn. On the second unreachable tile of a patch `noReachPatch` marks the whole connected patch for 150 s (not used for wood, where interior trees are normally unreachable).
- **Soldiers boxed in by trees**: the 90 s wave rest now grows each time it repeats (up to 9 min) and resets when the unit next gets a hit in (`u._wfN`).
- Final regression on this build: 20-mode sweep, 36 random games (24 with late start ages), fuzz, menu crawl, late-age teardown, missions, save/load, and painting-key checks. One flag in 57 games (below).
Still open: the computer does not build wire, trenches, mines or railways; it still rarely reaches World War/Modern in a normal-length game because wars shrink its economy; rare `stuck: villager task field`; once in 57 games two enemy light cavalry stood next to each other on a large islands map both holding `atk` without swinging (not reproduced in three reruns; `dev/tests/node_stuck_trace.js` now also prints the size of the pocket a stuck unit can walk in).

## boc-v98 — the computer digs in and lays track (Claude Code cloud session, 4 Dec 2026)
New source part `dev/src/p6e_fort.js` (added to `dev/build.sh` after `p6d_ai2.js`), called from `aiTick` as `aiFort(p,ai,home,mb,army,R)` every 5 s from the Industrial age.
- **Front direction**: `ai.frA`/`ai.frD` = angle and distance from the town centre to the nearest enemy building, refreshed every 30 s.
- **Trenches** (Great War, Normal+): up to `1+diff`, 9-13 tiles out on the enemy side, one every 45 s. Each is filled with `2+diff` riflemen (`tag:'arc'` with range) by a `gar` task; free soldiers first, otherwise wave soldiers still within 22 tiles (they leave `ai.waves`). Garrisoned soldiers are skipped by the wave launch and the threat-defence block in `p6_ai.js`.
- **Barbed wire** (Great War, Normal+): one 5-tile belt three tiles outward of every trench and bunker (`ai.wired` remembers which), 10+8*diff pieces at most. Short on purpose: wire is a wall for its owner too, so everyone walks round the ends.
- **Minefields** (World War, Normal+): `2+2*diff` hidden mines scattered 14-21 tiles out in a 100-degree fan towards the enemy, one every 40 s, re-laid after they go off.
- **Railways** (all difficulties): `aiRail` first queues the research chain (caravan > banking > jointstock > railways) at an idle market, ignoring the age-up saving and buying wood with gold when wood is the only thing short. Then every 20 s it lays one line: a spur from the town centre towards the front (Normal+), then lines to the farthest work sites (storehouse, farmstead, market, factory, refinery, barracks, airfield...). The pathfinder route is replaced by straight legs with corners (`leg`), because track only joins edge to edge. Cap 24+22*diff pieces. `aiLay` pays for and queues a run of one-tile pieces for one builder (two for long runs).
- `aiSpare(p,cost)` = can spend this without dipping into what is being saved for the next age.
- Help topic "Trenches, wire and mines" tells the player to expect this. `dev/tests/node_ai_fort.js AGE DIFF MAP OUT.png ROUNDS` prints each player's trench garrisons, wire, mines, rails and takes pictures.
- **Wire is not a wall to climb**: siege towers no longer dock on barbed wire and the computer no longer counts wire when deciding to build siege towers (`isWallB` in `p4b_siege.js`, `aiScout` in `p6d_ai2.js`); infantry with the Siege Ladders research can no longer walk through enemy wire (`pass` in `p2_core.js`). A siege tower that cannot reach its wall gives up after 10 s and marks it `noR` for 90 s.
- Regression on the final build: 20-mode sweep, 24 late-age random games, fuzz, late-age teardown, save/load, all clean except one `stuck: villager task gather` on a large mountain pass (not reproduced in four reruns; the same rare case noted under v97).

## boc-v99 — trains, engineers, submarines, three missions, a what's-new card (Claude Code cloud session, 4 Dec 2026)
Matthew asked for all six suggestions made after v98.
- **Trains** (`dev/src/p10u_rail.js`). New building `station` (2x2, Economy tab, needs Railways, holds 16 soldiers) and unit `train` (tag `trd`, never path-finds). `railLinks(st)` walks the rail tiles (`roadM===2`) from the ring round a station and returns every other own station it reaches, longest first. A goods train (built at a station, one for each station: `unitOk`) keeps `u.rt={route,s,dir,a,b,wait}` and shuttles between the two ends in `trainRun` (called from the top of `updUnit`); each arrival pays `.022*d*d*trade` gold and adds to `P.st.rail`. Troop trains: soldiers garrison in a station, the panel (`stationPanel`) shows a Troops button for each linked station, `trainSend` makes a temporary train carrying them (`u.cargo`, `rt.troop`) which unloads at the far station and vanishes (`trainGone`). A cut line stops the train; a troop train then unloads where it stands. `drawTrain` draws the engine and two wagons along the route, sized by length (paintings `u_train`, `u_railcar`, `_e3` diesel from the World War, `_b` back views; `b_station`, `b_station_e3`).
- **Computer players and trains**: `aiStation` (in `p10u_rail.js`, called from `aiTick`) puts a station at each end of the AI's longest line and builds one or two goods trains.
- **Combat Engineer** (`engineer`, Barracks from the Great War, `eng:1`): in `mineTick` engineers never trip a mine, reveal enemy mines within 5.5 tiles (`b.rev[player]`, drawn with a red ring), walk to them when idle and dig one up in about 3 s. Engineers do x8 damage to wire (`hit`).
- **Submarines** run submerged: `camoOn` now covers `submarine` as well as `sniper`. Detection in `abilTick`: enemy unit with `sonar:1` (destroyer, submarine) within 7, aircraft within 4.5, any enemy unit within 2.5, shore towers within 4, radar 9; firing exposes it for 2.2 s. Torpedo damage raised (atk 55, +150 vs ships). The other late ships (dreadnought, carrier with sorties, missile destroyer) already existed.
- **Computer economy in the late ages** (the reason AIs used to stall at the Great War): gold and stone near home run out around minute 40. Now (a) `aiAssign` leans the worker split toward whatever the next age still lacks, and every 12 s moves up to three workers off a resource the age already has plenty of; (b) the worker target grows after the Industrial age (`ai.vilT0` + per-age bonus); (c) `aiTrade` (`p6e_fort.js`): when no gold lies within 36 tiles (or from the Imperial age) the AI builds a second market 18-28 tiles away on the side facing away from the enemy, runs trade carts between the two, and builds extra factories even while saving. Measured: from the Village age on Normal the leader reached Modern at about 60 minutes (before: stuck in the World War at 81); from an Industrial start on Hard all three reached Modern by minute 37 (before: one of three by minute 60).
- **Missions** (`p10d_story.js`): `road` The King's Road (no town, escort the King across a medium map through eight ambushes, riders chase from behind every 80 s), `rails` The Iron Road (Industrial, earn 1,500 gold from goods trains in 20 minutes; teaches stations and trains), `beach` Operation Breakwater (World War, Four Corners map, a fixed island garrison with bunkers, wire, mines and submarines; the player gets transports, warships, tanks and engineers).
- **What's-new card** (`p10t_news.js`): `VER` and the `NEWS` list. On the title screen a returning player (anyone with `boc-ver` below `VER`, or older saves and no `boc-ver`) sees what changed since their last version, once. Help has a What's new button that lists the last six. **Each release: bump `VER` and add a `NEWS` entry** as well as the `sw.js` cache name.
- Paintings this release: 11 (about $0.58): `u_engineer`, `u_train`, `u_train_e3`, `u_railcar` (each with `_b`), `b_station`, `b_station_e3`; the diesel back view was painted twice. Prompts are in `dev/art-pipeline/gen99.sh`.
- Tests added in `dev/tests/`: `node_train.js` (line, stations, goods and troop trains, cut line), `node_ai_station.js`, `node_engineer_sub.js`, `node_missions99.js`, `node_news.js`, `node_ai_ages.js` (long AI game that prints age, workers, markets, carts over time).
- Ideas not done: trains stopping at stations in the middle of a line; AI use of troop trains; AI engineers walking ahead of a wave; a mine-laying or depth-charge animation for the war at sea.
- Added the same day at Matthew's request: **flat wagons** (`u_flatcar` field gun and crates, `u_flatcar_e3` a tank, each with `_b`): a troop train is engine, flat, covered, flat; a goods train carries one flat wagon from the Great War. The first covered wagons were painted too broadside and looked crooked on the track, so they were repainted, and `dev/art-pipeline/railfix.py` now shears every train painting vertically until its wheel line slopes exactly 1 in 2 (`NAME=slope` gives the slope by eye where the automatic measure is fooled, as with the flat wagons). Run it after painting any new rolling stock.
- **Aircraft height**: planes were drawn 26 px up, level with the treetops, and trees in front were drawn over them. `AIRALT`/`airAlt(u)` in `p9j_art.js` now puts them 66 (helicopter) to 98 (jet) px up; the renderer sorts aircraft after everything else, and the health bar and tap test (`unitAt`) use the same height. The shadow stays on the ground.
- Trade carts that cannot reach their market give up after 12 s (`u.noTr`), and the computer stops buying carts while one is blocked.

## boc-v100 — The Iron Century: second campaign, armed trains, bridges, stars, medals (Claude Code cloud session, 4 Dec 2026)
Matthew picked six ideas. Several of them already existed in some form (story campaign, veterans with ranks, heroes, carrier, landing ships, end-screen stats, map editor), so v100 adds the parts that were genuinely missing.
- **Second campaign** `CAMP2` (`p10w_camp2.js`, ids `k1`..`k5`): Iron and Steam (train gold + army, Industrial), The Long Front (hold 13 min against spawned waves, enemy AI off), Breakthrough (tanks + engineers vs a turtle AI), The Far Shore (islands, World War), The Last Offensive (Modern, ally). Chapters use `o.startAge`. `showCampaign(k)` now has two tabs (`CAMPS`); the old `showCampaign` in `p10h_campaign.js` is renamed `showCampaign0` and unused. `endHook` finds the next chapter in either campaign.
- **The Old Guard**: on a `CAMP2` win `guardSave(ci)` stores the eight highest-xp named veterans (`localStorage boc-guard`, `{from,list}`); `guardArrive(ci)` spawns them at the start of any later chapter (type passed through `eraType`). Replaying an early chapter does not overwrite a later guard.
- **Stars** (`p10x_report.js`): `starScore()` gives 1-3 (win; under par, `PAR` minutes or 70% of the mission clock; 12 or fewer losses). Hold-out missions (`k2`, `hold`) use losses for both. Stored in `boc-stars`, shown by `starTxt(id)` in the mission and campaign lists and on the end screen.
- **End report**: `reportHook(win)` (called after `endHook` in `endGame`) inserts `#endRep` above the chart: stars, Old Guard line, `medals(win)`, `honourRoll()`. `histTick` rows now carry the phase as a fifth value and `chartAges` marks each age-up on the chart.
- **Armed rail units** (`p10v_rail2.js`): `atrain` and `railgun` have `rail:1,rfree:1`. `trainRun` hands them to `freeRun`, which turns a move/attack task into a route along the track (`railGo`: BFS over `roadM===2` to the rail tile nearest the target) and fires by itself (`shoot` + `dmgTo`). The railway gun has `still:1` (no firing while moving or for 1.6 s after) and `minR:6`. `drawTrain` picks `u_atrain`/`u_awagon`/`u_railgun`. AI: `aiArmTrain` (one armoured train from the Great War on Normal+, two on Hardest; sent toward the nearest enemy within 34 tiles when idle).
- **Bridges**: `canPlace` lets a `road:1` building go on deep water when `bridgeOk` (touching land or another road piece, a bank within 7 tiles in a straight line). `bridgeSync` (called from `roadSync`) marks such pieces `b.br=1`, sets the tile to shallows (`ter=2`) once built and fills `brM` (1 built, 2 planned); `pass` ignores floods on bridge tiles; `bridgeGone` (from `kill`) puts deep water back and moves or drowns whoever was standing there. `bridgeDraw` paints the deck and piers under the road sprite (wood, stone, steel by era). Ships pass under. The AI does not build bridges on purpose.
- **Navy**: `torpboat` (Great War, +95 vs ships, "Missile Boat" in the Modern age) and `coastgun` building (2x2, range 14, +160 vs ships). AI: torpedo boats in its dock picks, `aiCoast` builds one battery near its dock.
- **Map editor**: "Start from" (`#edBase`: blank or a generated Mainland/Rivers/Islands/Highlands, via `genMap`), Mirror (point symmetry), Undo (12 steps, `edPush`/`edUndoGo`), Iron tool (resource 6).
- Paintings: 9 (`u_atrain`, `u_awagon`, `u_railgun`, `u_torpboat`, each with `_b`, and `b_coastgun`), about $0.48; rail ones straightened with `railfix.py`. Prompts in `dev/art-pipeline/gen100.sh`.
- Tests: `dev/tests/node_rail2.js` (armed trains, bridge), `node_v100.js` (campaign, stars, guard, report, editor), `node_naval100.js`.
- **Neutral villages painted** (Matthew's request): `villageArt` in `p6b_wild.js`. Unheld villages draw `b_village` / `b_village_e1|e2|e3` (a neutral hamlet with no flags or team colour, picked by the human player's era); a held village draws three of the holder's own `house` sprites and a `well` through `bSprite`, so it matches that player's civilization and age. The procedural `siteSprite` remains as the fallback when paintings are off. 4 paintings (`gen100v.sh`), about $0.21; v100 total 13 paintings, about $0.69.

## v101 (Bridges, raids and lift-off)
New file `dev/src/p10y_v101.js` (built before `p11_main.js`):
- `aiBridge(p,ai,home,my)` (called after `aiCoast` in `p6_ai.js`): when the nearest enemy town is on another island and a straight water span of 8 tiles or fewer exists, the computer lays road pieces across it (at most two bridges per player). `bridgeSync`/`bridgeGone` now reset `isleFor` so the island map is recomputed.
- `aiRailGun(p,ai,st)` (from `aiArmTrain`): Hard and Hardest train one railway gun after their armoured train and roll it toward the nearest enemy building.
- `trainLoot(u,by)` (from `kill`): an enemy goods train pays its killer 80 + 20 per completed run, capped at 320 gold.
- `NIGHTX(n)` (inside `NIGHT`): searchlight beams from late-age towers/bunkers/SAM/radar/coastal battery/station and headlights on vehicles and trains. Day/night itself already existed (seasons on).
- Space race: the wonder victory at World War or later already existed. Added `launchTick` (stage toasts, countdown horn), `launchDraw` (countdown number, rising rocket), `lifted`/`padSprite` (the building swaps to `b_wonder_e3pad`, the same painting without the rocket; `e_rocket` is the rocket cut from it). Victory is delayed by `LIFT` seconds so the launch is seen.
- `fortLine`, `giveUnits`, `setPiece(id)` (called from the `CAMP2` setup wrapper): pre-built defences and starting forces for chapters k3, k4, k5.
- Mercenary camp is painted (`b_merccamp`, `b_merccamp_e2`, `mercArt` in `p6b_wild.js`). Transport ships are painted (`u_cog`, `_e2`, `_e3` and back views).
- Enemy garrison counts no longer show through fog.
Tests: `dev/tests/node_v101.js` (set pieces, loot, night, rocket), `node_bridge101.js` (AI bridge), `node_railgun101.js`.
Still code-drawn on purpose (they tile with masks): walls, palisades, gates, wire, roads, rails, fields, minefields.

## v102 (Last Stand, battles and missiles)
New file `dev/src/p10z_v102.js` (built before `p11_main.js`), ticked from `v102Tick()` in the once-a-second block of `p11_main.js`:
- **Last Stand** (`MISS` id `stand`, `standWave`, `standPool`, `standEnd`, bests in localStorage `boc-stand`): waves every 45-72 s; every third wave both sides advance an age through `applyTech(PHASE_UP[...])`.
- **Historical battles** (`HB` array, ids `b1`-`b5`, `hbGo`, `hbClear`, `hbArmy`, `hbPlace`, `hbLand`, `hbSea`, `hbTick`): everything is wiped after `newGame`, armies are spawned, AI is off; enemy units flagged `hbA` attack-move at the player. `S.mission.nosup` turns off hunger (`supplied` in `p10p_war.js`). `showMissions` is replaced to show three groups.
- **Missiles** (`B.silo` in `p1_data.js`, `MSL`, `siloPanel`, `mslAct`, `mslFire`, `mslTick`, `MSLDRAW`, `aiMissile`; flights in `S.msl`; `missAim` is the tap-to-aim mode checked first in `tap`). A `sam` within 10 tiles of the target has a 55% chance to intercept (25 s cooldown each).
- **Replay** (`REPLAY`, `replayTick`, `showReplay`, `replayHook`; markup `#replayScr`, button `#replayBtn`): unit and building positions sampled every 6 s (not saved with the game).
- **Leaders** (`LEADERS`, `leaderName`, `leaderImg`, `leaderCard`, `leaderLine`, `TAUNT_P`, `PERS_D`, `toastH` for HTML toasts): portraits `art/l_<civ>.webp` and `l_<civ>_e2.webp` (from Industrial). Play styles (`AIPERS`) and taunts already existed; this names them and shows them.
- **Ally requests** (`allyAskTick`): help calls when an ally's town is attacked, resource requests through `dipAsk`, repayment through `ai.owe`. Sending resources and attack/defend requests already existed.
- **Tech chart** (`treeChart` replaces the text `showTree` on both buttons).
- **Firing** (`fireStamp` from `shoot`, `fireKick`, `fireFx` in the unit draw loop): recoil and a barrel flash; the smoke puff already existed.
Painting scripts: `dev/art-pipeline/gen102.sh` with `leaders.txt`. Tests: `dev/tests/node_v102.js [hb|stand|msl]`.

## v103 (gatehouses)
Gates are one building three tiles long with one door across all three tiles. `gate`/`pgate` are 3x1; `gatev`/`pgatev` (made in `p1_data.js` right after `B`, `hidden:1`, `rot` = base type) are the same gate turned 1x3. Helpers `stoneGate(t)`, `gateBase(t)`, `wallDrag(d)` (walls that are laid by dragging: every wall except gates).
`dev/src/p10zb_v103.js`: `gateTurn` (picks the orientation from the wall under the cursor; called from `setGhost`), `gateName`/`gateCanvas`/`gateSprite`/`gateDraw` (paintings `b_pgate`, `b_gate`, `b_gate_sand`, `b_gate_e1|e2|e3`, each with `_open`; flipped for the turned gate; closed and open cross-fade on `b.open`), `gateCode` (fallback with paintings off: three old code-drawn pieces), `gateFix` (old saves: one-tile gates grow along their wall or turn back into wall; new saves mark gates with `g3`).
`canPlace` lets a gate cover own finished wall pieces (`swapWall` per tile); `confirmPlace` removes them. `fortressWalls` builds the ring from wall, then swaps one gatehouse into each side. All three tiles are `block` 3.
Painting scripts: `dev/art-pipeline/gen103.sh`, `gopen.py` (puts an edited "open" picture back on the closed picture's canvas so the two line up).

## v104
`gateFriend(g,o)` in `p2_core.js`: gates pass (and open for) the owner and anyone on the owner's team. Placement ghost draws `gateSprite`.
Play-test notes: on Hard, computer players of equal strength do not eliminate each other within an hour (they do beat an idle player in 14 to 22 minutes); fortress rings were checked to be sealed.

## v105 (battle balance)
`hbTick`: the objective takes half damage (`m.hqHp` tracking) and shelling it from more than 4 tiles brings the nearest defenders out (`m.sallyT`, toast once). Player armies enlarged in b1, b3, b5; b2 and b4 enlarged on both sides. `S.mission.n0` = starting army; `starScore` loss star is `floor(n0/3)` for these battles; `PAR` 4 min (b2, b4) or 6 min.
Tuning method: `/tmp` scripts replay each battle with a blind attack-move bot and a guns-first bot; target is blind = win with heavy losses (two stars), careful = three.
Clips for Matthew are recorded with Playwright `recordVideo` and converted with ffmpeg (he cannot watch a live screen from the cloud session).

## v106 (Space Race)
Mission `space` no longer ends when the wonder is built: its `tick` waits for `600+LIFT` seconds after completion (the normal countdown) for either side. `p6_ai.js`: on diff >= 2 in `S.wonderWin` games the AI tops its treasury up to the wonder cost and builds it after `ai.t` > 240 s (space mission), 1500 s (Hard) or 1200 s (Hardest); wonder site search radius 6..30 (5x5 rarely fits within 16 of a full town).
Checked and left alone: The Iron Road is winnable with time to spare (1500 gold in about 5 minutes once the line runs); gate garrison, arrows and ejection on destruction work.

## v107 (King of the Hill)
Hour-long autopilot games in every victory mode showed `hill` never ending: an AI that owned the hill stopped sending units and the timer only runs while someone stands on it. `p10c_modes.js`: the owning AI now flags `3+diff*2` land units `u.hillG`, keeps them on the hill, and `p6_ai.js` waves skip them while it owns the hill. Games now end in 24-43 minutes. `checkEnd` passes a mode-specific defeat message (king dead / last castle fallen).
Left alone: Last Castle and Conquest between equal computer players still rarely resolve inside an hour without the human forcing it; Wonder mode resolves (~37 min).
Mission `drop` (Skyfall): a scripted straight attack lost every unit without scratching the HQ (same quick-start army as the enemy, who spent a 4200-each stockpile on ~20 more units and 10 towers in the first minute). Player now gets +14 infantry, 5 tanks, 3 MGs, 2 howitzers, 3 bazookas; enemy stockpile capped at 900 food/wood/gold and 150 stone. Autopilot economy plus steady push: wins at 7 and 11 minutes, one loss at the bell with the HQ at 1076 hp. `canyon` is winnable by building up (about 40 minutes on autopilot); rushing the three starting rams at once fails, which is fair.

## v108 (campaign pass)
All ten campaign chapters played on autopilot (`dev/tests/node_camp108.js IDS`; chapters need the story screen's Go clicked): c1, c2 win in 6-9 minutes, no errors anywhere. `k3` enemy stockpile capped (900 food/wood/gold, 300 stone): it had 59 soldiers to the player's 41 at five minutes, now about 28 to 40. `checkEnd` shows a campaign chapter's `outro` on a plain conquest win (k2 can be won early by storming the passive enemy town). Autopilot does not finish conquest chapters (c3-c5, k3-k5) inside 42 minutes; that is the autopilot being a poor closer, as in skirmish. k4 (islands, diff 1): enemy reached 142 units to the autopilot's 34 - worth a hand-check if Matthew reports it too hard.

## v109 (Matthew's list, part one)
Matthew's list of eleven (see below for what is still open). Done here:
- Resume building: `p10_ui.js` tap handler no longer ignores an unfinished own road/rail when a builder is selected; new `roadRest(b)` queues every connected unfinished piece of the same run (roads/rails or walls).
- Rail bends: `railSprite` masks 3/6/12/9 draw a quarter-circle (`p7_art.js`).
- `RAMT` gold 1500, stone 1200, iron 960 (3x). Oil is pumped, not mined, so unchanged.
- Keep placing: `placeMore` toggle + `placeAgain(type)` in `p6_ai.js`; panel button `pmore`; Shift (`keys.has('shift')`) does the same on desktop and releasing it drops the ghost.
- Group movement (`groupTask` in `p10_ui.js`): far-side spots are handed out first, ships and big units get every second tile (`spotsNear(w,n,nav,step)`), group pace `gs` = slowest non-siege, tasks carry `grp:1` so a unit within 0.8 of its spot after one retry counts as arrived, and parked units are pushed less by arriving ones (`separate`). Test `dev/tests/node_group109.js`.
Still to do, agreed with Matthew: (B) computer crossing water + loading dock building (boarding only at a dock; landing on any beach stays); (C) raised wall ends/corners, walls and gates in water (deep water allowed at double stone); (D) scripted chat with leaders by mood, hotkey on desktop and a small unobtrusive button on phone; real-AI chat maybe later. Tabled: online multiplayer, cheats.
- Facing: `faceTo(u,x,y)` in `p2_core.js` turns a unit by screen direction (x-y), not world x, and sets `u._wb` when the target is up-screen; `artUnit` then shows the `_b` back painting while working (no back work-pose frames exist yet: the back view only rocks. Painting `__mine1_b` etc. would finish this).

## v110 (sea crossings, Loading Dock)
- New building `pier` ("Loading Dock", 2x2 water building, paintings `b_pier`, `b_pier_e2`, `b_pier_e3`). `p3b_navy.js`: `pierOk`, `pierFor`, `pierMoor`, `pierMoored`, `shipToPier`, `pierGrant` (free pier for anyone with transports/dock but none: old saves, mission starts; called from `beginPlay`), and `doBoard` rewritten: units walk to a spot beside the pier and board one every 0.28 s once the ship is moored. Player command in `p10_ui.js` refuses to board without a pier. Unloading unchanged (any beach), by Matthew's choice.
- AI (`p6c_ferry.js`): builds a pier by its dock, retries elsewhere if the foundation is never reached, moors cogs at it, and picks another beach when a landing fails (`f.tries`). `p6_ai.js`: `ai.dockWater` is now a real placeable dock spot on a big body of water that a builder can walk to (`ai.dockBad` remembers abandoned spots).
- Only `fourcorners` is truly overseas ('islands' has sandbars). Tests `dev/tests/node_sea110*.js`: about 5 of 6 games end with the computer conquering an idle player's island; the odd one still stalls (cogs sit loaded) - not yet found.
- Transport planes are still only used for the paradrop ability near enemy buildings; a proper AI airborne invasion is not done.

## v111 (wall turrets, sea walls)
- `wallModel0` (`p7_art.js`): only N+S or E+W masks draw a plain run; ends, corners, junctions and lone pieces get a turret (stone/sand/brick/concrete block `hw+15` high; palisade a thicker taller centre post). No paintings needed.
- Sea walls (`p2_core.js`): `seaWallT` (wall, gate, gatev), `seaOk` (dry land within 8 tiles), `seaB(b)`, `seaCost` (double on water), `seaStand` (where a builder stands). `canPlace` allows them on water for human players only (the AI does not build them). `doBuild` lets a builder work a water piece from `seaStand`. `pass()` for ships lets a friendly, finished, unlocked gate through (`block===3`).
- Not done: the computer does not deliberately attack sea walls that shut its ships out; palisades cannot go in water.

## v112 (scripted leader chat)
- New part `dev/src/p10zd_chat.js` (built after `p10zb_v103.js`). `#chatBtn` (small button left of the allies button) and `#chatScr` in `index.html`; `C`/`Enter` opens, `Escape` closes; the game pauses while open.
- Each computer player keeps `ai.op` (-100..100, saved with the game). `chatSay(p,kind,typed)` handles tones (`CHAT_MOODS`) and requests (`CHAT_ASKS`: truce, alliance, gift 100 gold, demand tribute, ask plans); typed text is classified by keyword in `chatMood` (`CHAT_WORDS`). Ten lines per sitting, then the leader ends the talk for a while.
- Effects: opinion shifts, insults/threats pull `ai.nextWave` forward, truce via `setTruce`, alliance via `joinTeam` at high opinion, tribute paid when liked or cowed. `chatTick` (once a second from the main loop) drifts opinion toward neutral; spontaneous truce offer at op>=50, grudge at <=-50.
- Matthew wants this swappable for a real AI later: replace the reply picker in `chatSay` (keep the effects). A real AI needs a server-side key, so it cannot run from GitHub Pages alone.
- Test: `dev/tests/chat112.js`.
- Tabled by Matthew: online multiplayer, cheats.

## v113 (AI ferry stall fixed)
- Cause of the "cogs load and never sail" stall on fourcorners: the AI's pier, built next to its dock, sealed the dock's inlet, so cogs sat in a 3-tile pocket; `doLand` gave up after 6 failed paths and unloaded at home, forever.
- `seaSeals(x,y,w,h)` (`p3b_navy.js`): true if a footprint would leave any neighbouring water in a pocket under 90 tiles. Used by `aiSpot` for water buildings wider than 1 tile and by `pierGrant`.
- `doLand`: ferry cogs (`u.fer`) no longer unload when pathing fails; `ferryTick` tries another beach, and after 3 tries while still within 7 tiles of the pier it unloads, kills the pier and rebuilds elsewhere (`ai.pierN`).
- Tests: `dev/tests/sea113.js` (10 fourcorners games; expect every `landedMax` > 0), `sea113d.js` (dumps a map when nothing lands). 18 of 18 landed after the fix (3 of 10 failed before).
- Still open: AI does not attack sea walls; no AI airborne invasions.

## v114 (AI airborne drops, AI ships attack sea walls)
- `airborneTick` and `dropZone` at the end of `p6c_ferry.js` (called from `ferryTick`): from phase 8 each AI transport plane picks the nearest enemy tc/castle, flies to a drop zone 3-6 tiles off it (fewest towers/bunkers/SAMs within 6), calls `useAbil(t,'paradrop')`, puts the five new units in `ai.waves` with an attack order, and flies home. Needs 650 food / 450 gold (450/300 when `ai.overseas`), second plane bought when overseas. `ai.drops` counts drops. The old "drop if a building happens to be near" rule in `abilTick` is gone, and idle transports are no longer sent to attack by `p6_ai.js`.
- `doAttack` (`p3_units.js`): an AI ship whose path is partial attacks the nearest enemy wall/gate standing in water within 9 tiles, then resumes its target (`after`).
- Matthew chose: sea walls stay as tough as land walls (a 5x ship bonus was tried and removed). Instead towers can stand in water: `seaTowerT` (tower, btower, bunker) is part of `seaWallT`, so they get double cost and `seaStand` building; `seaTowerOk(x,y,o)` requires an adjacent friendly wall/gate/tower (checked in `canPlace`, message in `placeWhy`). Human players only, like sea walls.
- Tests: `dev/tests/air114.js [map]`, `dev/tests/swall114.js`, `dev/tests/stower114.js`.

## v115 (mouse swap, Loading Docks removed)
- Matthew asked for both. Mouse (`p10_input_base.js`): left- or middle-drag pans, right-drag box-selects; clicks unchanged (left select, right command); wall/road drags stay on the left button; the editor still paints with left and pans with right.
- Loading Dock removed: `pier` is out of `BUILD_TABS` (its `B` entry and art stay so old saves load), `pierPurge()` in `beginPlay` deletes any pier. Boarding (`doBoard`): the ship has a mooring point `s.moor` (a coastal water tile, set by the board command in `p10_ui.js`, by `ferryTick` for AI cogs, or picked near the first boarder); troops take beach spots from `landSpots(moor)` and board one at a time when the ship is within 2.4 tiles; if the ship cannot reach the mooring in 25 s it re-moors where it lies.
- `ferryTick` no longer builds piers; cogs moor near the dock (`shoreNear`). `seaSeals` still guards AI dock placement.
- Tests: `dev/tests/mouse115.js`, `beach110.js` (expects 10 aboard), `sea113.js`. `pier110.js` is obsolete.

## v116 (airfield runway, landing and take-off)
- New part `dev/src/p10ze_air.js` (built after `p10zd_chat.js`). `airfieldTick` (1/s) gives each airfield a strip `b._st={x,y,dx,dy,n}` (4-7 free tiles along one side, front sides preferred; `{n:0}` if no room) and rebuilds `stripM` (tiles reserved: `canPlace` refuses non-road buildings, decorations are hidden). `stripDraw` paints it in the flat-building pass (earth below phase 8, tarmac after).
- `flight(u,dt)` runs first in `updUnit` for aircraft. `u.fl={st,b,slot,px,py,v,car}`: `appr -> final -> in -> park`, and `out -> roll` to take off (rolls back down the strip from the parking end); helicopters, strip-less fields and carriers use `appr -> down -> park -> up`. `u.alt` (0..1) scales drawn height (`airAlt`), `u.gnd` = on the ground. Idle aircraft start landing after 2.5 s near base, 9 s elsewhere. One aircraft on the runway at a time (`stripBusy`). New aircraft start parked (`u.born`).
- On the ground: `canHitTarget` treats `gnd` aircraft as ground units; `airTick` refuels/repairs only when `gnd`, burns no fuel, and lands aircraft that come home low on fuel. `separate` ignores aircraft in a flight sequence. Parked aircraft still run `idleThink` (they scramble).
- Painting `b_airfield_e3` (World War / Modern), made with `dev/art-pipeline/gen116.sh`.
- Tests: `dev/tests/air116.js [age]` (screenshots air116a-d), `dev/tests/car116.js` (carrier deck).

## v117 (stuck farmer)
- Sweep flagged once (1 in ~60 sandbox runs): `stuck: villager task field`. Not reproduced in 8 more runs; fixed by reading the code. `doField` had no boxed-in handling (unlike `doReturn`): a villager who could not path to the field dropped the task, was re-sent by the AI/autopilot, and looped. Now on a stall with a partial path it calls `unboxTo(u,f)` (max twice), and if that fails the field gets `badT=S.t+60`, which `freeField` skips.
- Note `unboxTo` hops up to 4 tiles to a tile that can reach the target, so a farmer can end up inside a fully walled field (and hops out again to drop off). Accepted.
- Tests: `dev/tests/farm117.js`, `dev/tests/stuck117.js CH copies mode` (dumps any unit the harness calls stuck).

## v118 (air play-test fixes)
- `useAbil` paradrop refused when `u.gnd` or `u.alt<1` (it used to work from a parked plane).
- `aiAirWing(p,my,home)` at the end of `p6_ai.js` replaces "every idle plane attacks the nearest enemy anywhere": parked planes scramble at enemies within 15 of home, support a wave that is fighting, or sortie when 3+ are ready (25 s between sorties).
- AI trains aircraft with `n=1` (the 5-batch was never affordable, so it had 2-3 planes all game); transports are bought only by the separate rule and do not count toward the cap `3+diff*2`.
- `airborneTick`: a parked transport is not sent "home" (slots can be >3 tiles from the field centre, which made a take-off/land loop).
- Tests: `dev/tests/airsoak118.js [map:age,…]` (expect `probs []`), `dev/tests/sky118.js` (Skyfall).

## v119 (sea chapter play-test fixes)
- `seaMap()` (p3b_navy.js) labels water bodies and names the largest; `openShore(x,y,r)` is `shoreNear` restricted to it, `seaSpots(w,n)` is `spotsNear` for ships restricted to it. Mission fleets (`beach` in p10d_story.js, `giveUnits(...,nav)` and k4 in p10y_v101.js) use them: on some fourcorners seeds the Breakwater fleet spawned in a sealed corner pond and could never sail.
- `coastPoint` (AI ferry target) only accepts shore that touches the open sea.
- New game option `deep:1` (p11_main.js, after `genMap`): shallows become deep water. Set on campaign chapters `c4` and `k4`, where the islands-map sandbar let armies walk across.
- Tests: `dev/tests/isle119.js ID TICKS [expr]`, `dev/tests/camp119.js IDS`, `dev/tests/beach119.js` (scripted human-style Breakwater: expect cogs on open sea, 40 aboard, troops ashore on the enemy island).
- Not changed: Breakwater is still very hard (a blind frontal attack by the 37 landed troops is wiped out by bunkers and mines); the autopilot ferries only 10-20 at a time and does not win the sea chapters.

## v120 (the big update: air, sea and signals)
Everything Matthew picked shipped in one release. State that must survive a save is in `S.v120` (plain data) and a few unit fields
(`nm` name, `oq` queued orders, `c120` cooldowns, `orb`, `bomb`, `ref`, `lift`, `tun`). Old code calls into the new file through one-line hooks.
- `p10zf_v120.js` player mechanics: `AB120`/`cast120` (smoke, flare, bombard, depth charges, set down), `CALL`/`callIn`/`strikeTick`
  (command post barrage, air strike, satellite), `jammed`, `seaMineTick`, `fixTick` (repair ship; supply wagon mends vehicles from age 7),
  `liftTick` (transport helicopter, `u.lift`), `droneTick`, `dozeTick`, `canalTick`, `flood120`/`damOpen`, `tunnelTick` (`u.tun`),
  `v120Kill` (refugees, burst dam), `embMul`/`embargoSet`/`embargoTick`, `cipherTick`, `planAdd`/`planTick` (building plans),
  `orderTick` (queued orders), `seaBuildTick` (sea mines and oil rigs build themselves), `resCard`/`resAtTap` (tap a resource: small banner),
  backup (`backupSave`/`backupApply`, Settings).
- `p10zg_ai120.js` computer use: `ai120p` trains the special units (`AI120_ONLY` keeps them out of the ordinary random production), builds
  lighthouse, command post, cipher, oil rig, sea mines, dam, tunnel pair; casts abilities; calls strikes; `ai120Heli` helicopter raids.
  Canals are the one thing the computer does not dig.
- `p6c_ferry.js`: `ferWant` (up to 4 transports), `fleetGo` (fleet sails together with escorts, a carrier and swimming tanks).
- `p3b_navy.js`: `moorFor` picks a mooring on the ship's own sea whose beach is on the soldier's own land (fixed a Breakwater boarding stall).
- `p10zh_camp3.js`: third campaign `CAMP3` (n1..n5); `campOf(id)` finds the campaign a chapter belongs to.
- `p10ze_air.js`: the airfield is a 5x5 air base with two runways (`baseFind`, `airSlots`, `stripPick`, `airGround`, `airGrow` for old saves).
- New nav modes in `pass`: 4 amphibious (amtank), 5 bulldozer (drives through trees). Drones can only be hit by AA guns, missile batteries and aircraft.
- Things that already existed and were not rebuilt: supply wagons (they gained vehicle repair), villager build queues.
- Tests: `f120.js` (43 player-side checks), `ai120.js` (what computer players used; `RICH=1` keeps them funded), `beach120.js`,
  `n1_120.js`, `res120.js`, `base120.js`, `heli120.js`, `show120.js` (pictures).
- Known soft spots: a mainland map with scarce stone can leave a computer player without a factory, so no amtank/dozer/jammer there;
  autopilot loses campaign chapters n1 and n3 on the timer (they need the player's own tools), both are winnable by hand/script.

## v121 (elephants, pirates and plots)
28 features Matthew picked from three suggestion lists, shipped as one release. State that must survive a save is in `S.v121`
(`V1()`: `caves, crates, fire, burn, flags, pir, ctf`), per-unit extras in `u.x21`, per-building extras in `b.x21` (plus `b.nm` town name).
- `p10zi_v121.js` everything for the player. It hangs off the v120 hooks (`abils120`→`abils121`, `cast120`→`cast121`, `v120Hit`→`v121Hit`,
  `v120Tap`→`v121Tap`, `v120Command`→`v121Command`, `v120Act`→`v121Act`, `v120Panel`→`v121Panel`, `v120Tick`→`v121Tick`, `v120Kill`→`v121Kill`).
  - Units: `mortar`, `awacs`, `bridgelayer`, `assassin` (campaign only, `sneak`), and civ-limited `elephant`, `chariot`, `horsearcher`
    (`U[t].civs` lists who may train them; `trainList` filters on it).
  - Buildings: `abm` (interceptor, `abmTick`), `shelter` (`shelterTick`), `fueldepot` (+400 oil storage in `oilCap`), `ammodump` (+15% damage nearby,
    `depotTick`; both depots explode in `v121Kill`), `beacon` (`beaconTick`, chain within 22 tiles), `seafort`, `moat` + `drawbridge`
    (`moatSync`, `moatMul` slows walkers; drawn by `V121GROUND`, and `moat` is skipped in the flat-building sprite loop in `p9_render.js`).
  - Abilities (added to `AB120`): `explore` (`scoutTick`), `laybridge` (`layBridge`), `cruise`, `napalm`, `supply` (`crateTick`), `give` (`giveUnit`;
    never the king or a hero; health is clamped to the new owner's maximum).
  - Fire: techs `firearrow` (range) and `greekfire` (dock); `ignite`, `burnTick`, `fireHit`.
  - Weather forecast `wxForecast` (chip `#x21Chip` via `hudChip`). Betrayal and vassals `realmTick`/`leaveTeam`. Ally pings `allyPing` (sets `ai.req`).
  - Pirates are animals of type `pirate` (`pirateTick`, `pirateUpd`, `pirateHit`, `pirateLoot`); skipped in missions. Caves `caveGen`/`caveEnter`.
  - Capture the flag `VMODES.ctf` (`ctfSetup`, `ctfTick`, `CTF_WIN=3`). Nomad start `SETUP.nomad` (`nomadStart`, `nomadTick`).
- `p10zj_pad.js` game controller (`padLoop`), the random civilisation button, how computer players use v121 (`ai121p`: counters `ai.cruises/naps/sups/abmHits`),
  and the stealth campaign `CAMP4` (`q1`, `q2`; `sneakBase`, `sneakGuards`).
  Stealth rules live in `sneakSeen(m,a)`: the agent cannot die (`S.mission.soft=0` zeroes damage in `v121Hit`, health is refilled each tick); a soldier within
  two tiles (Manhattan) raises an alarm, every further 5 s in sight raises another, 3 = caught, one alarm fades after 30 quiet seconds; the agent can strike or
  plant only after 5 s unseen; hunters move at 55% (`u.slow21` in `uSpd`) and drop the chase beyond 3 tiles. The computer's base defence (`p6_ai.js` threat
  scan) ignores an unexposed `sneak` unit. `dev/tests/sneak121.js` replays both chapters with a straight-walking bot (must be caught) and a careful bot
  (wins chapter 2 about 2 in 3, chapter 1 about 1 in 5: the bot dithers, a person does better).
- **Tick rule:** `v120Tick` (and so `v121Tick`) only runs when `S.tick%4===2`. Any `S.tick%N===k` test inside them must have `k%4===2` and `N%4===0`
  (e.g. `%20===10`, `%40===34`), or it never fires.
- Already existed before v121 (do not rebuild): ally "send 100 of a resource" and "attack where I'm looking / defend my town". v121 only added
  tap-a-spot requests and giving units.
- Not done: the computer does not dig moats, use the bridge-layer, auto-scout or the cave pass. The controller was tested with a simulated pad only.
  `b_beacon_lit.webp` is painted but unused (the flame is drawn).
- Tests: `dev/tests/f121.js` (36 feature checks), `ui121.js` (13 UI checks + pictures), `ai121.js` (computer usage), `smoke121.js`.

## v122 (the Training Ground)
`p10zk_train.js`: eight practice lessons `TRAIN` (`t1`..`t8`), registered like a campaign (`CAMPS.push({..., free:1})`: `free` means no chapter locking and
the rows say "Lesson"). Main-menu button `#trainBtn` opens that tab. A lesson is `{id,n,intro,goal,outro,o,setup(),steps:[[text,done(m)]],keep?(m)}`;
`trTick` tops up resources and aircraft fuel, holds the rival at home, advances `S.mission.step` and wins when the steps run out.
`S.mission.did[ability]` counts what the player does: the file wraps `cast120`, `callIn`, `giveUnit` and `allyPing` to record it (so those four are
reassigned function bindings; keep that in mind if you rename them). `S.mission.train` also lets the Give to ally button show inside a mission.
Helpers: `trBase`, `trUnits`, `trAir` (spawns a plane already flying), `trSpot`, `trBld`, `trHuts` (weak enemy houses as targets), `trHas`, `trTech`.
To add a lesson for a new feature, append to `TRAIN` and add its steps to `dev/tests/train122.js`, which plays every lesson through the player's own
commands and expects a win. `pirateTick` now still clears sunk pirates inside missions (it only skips spawning there).

### v122 bug-report fixes (same release)
- **Tutorial step 9**: Patrol/Attack-move are no longer refused in a ceasefire (`p10_ui.js`); the tutorial also starts with +350 wood.
- **Autosave**: `save()` skips the autosave when `S.spectate||S.demo`, `endGame` leaves `boc-save2` alone for those, and a `pagehide` listener no longer passes its event as the key (junk `[object …]` keys are removed).
- **Objective bar**: `newGame`/`load` call `objBar(null)` so a finished tutorial or mission bar cannot leak into the next game.
- **Controls**: fight orders come first in the soldier panel (`ordFirst`; citizen soldiers such as the Swordsman still get the build tabs by design, with a hint); `actsSet` resets panel scroll when the buttons change; minimap takes the order when `cmdMode` is amove/patrol; `treeUnder` lets a click on a tree's canopy chop it; mouse pick radius 24.
- **`window.__boc`** is removed on the live site; it stays on localhost and with `?dev=1` (tests need it).
- Test: `dev/tests/bugs122.js` (14 checks).
- Not changed: the repeated canvas warning (`getImageData` on sprite canvases; setting `willReadFrequently` would slow drawing), unit outlines behind buildings, house size, the tutorial rival's pace.

### Release flow from v122 on: pull request + CodeRabbit
- CodeRabbit is installed on the repo (`.coderabbit.yaml` skips `game.js`, `art/`, `dev/art-pipeline/`, `dev/tests/`).
- Release: push the release tree to a `release-vNNN` branch cut from `main`, open a pull request to `main` (REST: `gh api repos/<owner>/<repo>/pulls`), read CodeRabbit's findings (issue comments + review comments), fix the valid ones (if a fix changes `dev/src/*`, run `bash dev/build.sh` and commit the rebuilt `game.js`), wait for CodeRabbit's review of the last push, then merge. Pages deploys from `main` as before.
- v122 findings fixed: lesson pirates no longer sail away (`pirateTick`), rivals never attack in lessons (`trHold` in `p2_core.js`, used by `p6_ai.js`, `ai120`, `ai121`), tunnel/set-down lesson steps record the event when it happens, the lesson cave is drawn on its own tile, `treeUnder` rejects off-map tiles, panel scroll resets between identical selections, lessons never write or clear the Continue save.

### v122 second playtest fixes
- Tutorial step 3 (`p10d_story.js`): pings and centres on the nearest berry bush, accepts hunt/farm/fish.
- Minimap right-click orders selected units (`p10_ui.js`). Speed menu has 1×/1.5×/2×/3× rows (`index.html`).
- `showTitle` hides the weather chip `#x21Chip` and clears the objective bar; `objBar(null)` empties its text.
- `render` fills outside the map with a darkened biome ground colour instead of near-black.
- `convert` (capture) refunds the building's queue to the old owner.
- All pixel reads go through `readPx` (`p7_art.js`), a scratch canvas made with `willReadFrequently`; sprite canvases themselves no longer carry that flag, so the console warning is gone and they stay GPU-drawn.
- Tech tree: sticky Close row, Escape closes it anywhere. Editor: `edChanged` + confirm on Exit.
- Test: `dev/tests/play122.js` (11 checks). Suggestions not built: "Play now" button, send-all-idle-villagers button, default ceasefire, larger text on big screens.

## v123 (third playtest + late CodeRabbit findings)
- `autoWork(u,b)` (`p4_bld.js`): a player's new villager with no rally point gathers the nearest resource weighted by lowest stock; setting `SETS.autowork` (Settings, "New villagers"). Off in the tutorial and lessons.
- `bldAt` tests the full painted height (`ZMX*1.05`). `treeUnder(x,y,w)` tests the click pixel against each nearby explored tree's canopy box and returns the front-most.
- Unit panel: build tabs only for real villagers; citizen soldiers (`cit`) get a `cbuild` toggle (`cbKey` = selection key). Fight orders first.
- `#toasts` is moved to `<body>` with z-index 60 so messages show over menu screens and the editor.
- HUD population shows just the count when `popCap` is 0 (missions with no houses). Peace label says "forever" for the sandbox.
- Editor brush interpolates between pointer events (`gest.lw`). `pier` is `hidden` (removed building).
- Main menu `.hmain` is a wrapping flex row so rows always fill.
- Lessons: `recordGame`/`achEnd` skip them; rival galleys held by `trHold`. Save & quit in a lesson keeps nothing by design (lessons never write the Continue save).
- Test: `dev/tests/v123.js` (16 checks).
- Not done: army keeping together around water (pathing; units take their own routes and siege is slower), Campaign chapter 1 difficulty, "Wall in Village" in the tech tree (not reproduced: the tree lists Palisade in Village and Stone Wall in Town), two-tab save race.

## v131 (space travel: the Moon, Mars, Helium-3)
One file, `dev/src/p10zs_space.js`. Optional (`S.opts.space`, setup switch `#space`). Nothing changes in a game until a player reaches the Modern age (phase 9).
- **Worlds are sealed squares of the one map.** `spaceEmbed()` (called from `v131Tick` once somebody is phase 9) takes `saveData()`, re-strides every per-tile string into a bigger square and calls `loadData(d)`: that is why `save`/`load` in `p11_main.js` were split into `saveData()`/`loadData(d)`. Earth keeps its coordinates; the Moon (64x64) sits to the east and Mars (80x80) to the south, with a 24-tile void of terrain 4 between. `S.space={E,r:[[x,y,size]...],view,fl,st,hits,...}`; `wAt(x,y)` gives the world of a tile (0 Earth, 1 Moon, 2 Mars, 9 void); `WORLDS` holds names, sizes and flight times.
- **One world on screen**: `VR()` (declared in `p1_data.js`, overridden here) is the view rectangle used by the minimap (`toMini`/`fromMini`/`drawMini`) and `clampCam`. `spView(k)` switches, `centerOn` is wrapped to switch world, `#worldBtn` cycles (`spCycle`) and carries the attack alert (`alertAttack` wrapper, `S.space.alert`). `V131DRAW` masks everything outside the view and draws rockets, countdowns and strikes. Off Earth the season tint, weather, night, ice, water effects and plant details are skipped; `spGround` re-renders each world's ground with `S.biome` set to `moon`/`mars` (and `GTEX` swapped to `t_moon`/`t_mars`).
- **Sealing**: every unit has `u.w0`; `spClamp()` (each second) pulls strays home and drops orders aimed at another world; the `hit` wrapper blocks damage across worlds. Earth-only events check `S.space&&wAt(...)>0` (lightning in `p9h_after.js`, `invSpot`, supply in `p10p_war.js`, `decoFor`).
- **Data**: units `wbot` (tag `trd` + `cit:1`, so it builds and gathers but is not a villager), `trooper`, `rover`; `U[t].sp` = may go by rocket (also `robot`, `robodog`). Buildings carry `sp`: 1 any world (`spaceport`), 2 colony only (`hab`, `dome`, `solar`, `greenhouse` (`mars:1`), `he3depot`, `laser`), 3 Earth only (`fusion`). `spWhy` is the placement rule (through the `v120Place`/`v120Why` wrappers). `spMenu` (from a `renderPanel` wrapper) swaps `BUILD_TABS` to the colony menu when the selected builder is off Earth. A `trainList` wrapper adds the three units to the Town Centre, Barracks and Factory from phase 9.
- **Helium-3** is resource tile 8 (`RT.he3`), in `STRAT`, shown at `#r-he3`. The `doReturn` wrapper moves what is dropped off Earth into `spSt(o).he3[k]` (colony stock) so it is not spendable until flown home.
- **Colony population**: `spCap(o,k)` (8 + `cpop` of domes above 40% health), `spPop`; the `unitOk` wrapper enforces it and the `calcPop` wrapper takes colony units off Earth's count. **Power**: `spPower` (4 per Solar Array against colony buildings); `spColony` slows queues, silences turrets, flags holed domes (`b.brc`) and runs Mars dust storms.
- **Rockets**: units board a pad as a garrison (`v120Command` wrapper). `spLaunch(pad,k,x,y,pad1,free)` starts a 5 s countdown (`b.spGo`); `spFlights` turns it into a flight record in `S.space.fl` (units become descriptors `{t,hp,xp,rank,nm}` and are removed with `spRemove`), kills the crew if the pad dies in the countdown, loses the flight if the pad dies within 6 s of lift-off, and lands with `spLand`. `spDest(o,k)` is where an unaimed rocket comes down (a pad there, or the town centre on Earth); the first flight to a world is aimed with `aim120={sp:'land'}` through the `v121Tap` wrapper. `spDur` gives flight time (20 s cap in lessons).
- **Governor / standing route**: `spSt(o).gov[k]`, `.route[k]`, run by `spGovern` (also for computer players) with `spBuilders`. **Fusion**: `spFusion` (`p.fus` expiry time, `p.fusOn`), cost cut in the `recomputeMods` wrapper. **Station**: `spSt(o).mod` 0..3, `spModule`, Survey (`computeFog` wrapper), `spStrike`/`spHits`.
- **Computer**: `aiSpace(p)` every 5 s: Earth pad, an expedition paid for and sent as a flight record, colony build order through `spAiBuild` (not `aiBuild`, which would pick an Earth villager), guards, raids, Fusion Plant, station, strikes.
- Panel buttons are `v120:sp*` handled in the `v121Act` wrapper; the panel text comes from the `v121Panel` wrapper.
- Lesson `t13` To the Moon. Tests: `dev/tests/v131.js [a|b|c|d]` (player 35, computer 7, colony 13, review fixes 11) and sweep modes `space`, `space2` in `t700_browser.js`. Paintings: `dev/art-pipeline/gen131.sh`.
- Saved per building: `spGo` (countdown), `spCd`, `npw` (colony short of power: set by `spColony` every 5 s, read in `updBld` to halve queue progress and silence `arr` turrets). Training completion in `updBld` uses `spCap-spHere` for a colony building, not Earth's `popCap`. `computeFog` skips night and fog for units and buildings off Earth. A pad that changes hands in a countdown cancels the launch and returns the Helium-3 to its owner.
- Launch paintings (asked for by Matthew before release): `e_sprocket` (rocket, blue band recoloured per player in `spRk`), `fx_flame` and `fx_smoke` (painted on black; alpha made from brightness, flame drawn with `lighter`), `i_lift0|1|2` (tall backdrops the lift-off window scrolls from ground to space, `spLiftArt`). `spRocket(x,y,z,flame,o,up,land)` draws ground smoke and a trail while `up<6` and dust while `land<1.6`; `spRocket0` is the old drawn rocket, used while paintings load or are off. `dev/art-pipeline/genx.py NAME SIZE PROMPT` paints at any size.
- CodeRabbit on PR #10: all inline findings fixed. Left alone: projectiles in the air are dropped at the moment the worlds are added (one tick, once a game). A save made once the Moon and Mars exist is written as `v:3` (`saveData`), which every older build refuses (`loadData` there accepts only `v:2`), so a page still running v130 cannot load it without its colonies and save over it; v131 reads both. Units save their world (`w0`); a unit trained in a colony gets `w0` in `spawn`. A pad destroyed during its countdown is settled at once in `spPadLost` (a `kill` wrapper), before the building turns its garrison out. `unitOk(p,type,b,qty)` takes the number being ordered (panel orders leave it out and Batch x5 counts five).
- **Part 3 (`p10zt_space2.js`), added before v131 shipped.** Night on the Moon (`spNight`: 360 s cycle from `S.space.t0`, dark for the last 120; `spPower` gives `{s,d,ok,full,bat,f}` and batteries only make up what is missing); Battery Bank (`batt`); Connecting Tube (`tube`, flat, drag-laid; `spLink` flood-fills from each Habitat through tubes and sets `b.lnk`, which halves a building's power need and lets a holed dome house half; drawn by `tubeDraw` from the flat-building pass of `p9_render.js`, neighbours from `tubeM`); ice (`RT.ice`=9, colony stock `spSt(o).ice[k]`, `SP_ICE` 30 makes `spCost(o,k0)` free; `doReturn` diverts it like Helium-3 and deletes `p.res.ice` again); low gravity (`uSpd`/`uRng` wrappers on `u.w0===1`); `TECH.reuse` (`m.reuse`: `spCost` halves, `spCdT` 8 s); Rover Garage; Shield Dome (`spShield`, `b.shc`/`b.shT`, also taken off missiles in the `mslTick` wrapper); Jamming Mast (`B.spjam.jam`; the `jammed()` wrapper counts masts, `spJams(o)` lists sources; Survey skips jammed tiles and now covers the world being viewed, `st.survK`); drop pods (`spDrop`, a flight with `pod:1`, `k0===k1===0`); anti-satellite missile (`spAsat` from a silo, `S.space.asat`, takes `st.mod` down by one); fourth station module Spy satellite (`spSpy`, `f.spy`); guns over a landing ground (`spFlakN`, `spFlakHit` inside `spLand`; off in lessons); escape capsule (`spEscape`, half the crew at 40%); first flags (`S.space.flag[k]`); colony names (`b.nm` on a Habitat); selling/giving Helium-3 at a Market; Earth in the sky, the Moon's night tint and the lift-off window (`spSkyDraw`, hung on `GRADE` so it draws above the fog). `mslFire` and `callIn` refuse a target on another world. Computer use is `aiSpace2` (names, tubes via `spAiTube`, Reusable Rockets, selling, anti-satellite, shield, pods) plus Battery/Garage/Mast in the colony build order of `aiSpace`. Lesson `t14` A colony that lasts. Tests `v131.js e` (player) and `f` (computer). Saved building fields added: `lnk`, `shc`, `shT`.
- Two test-only causes of occasional failures were found and fixed in the tests, not the game: `v131.js a` placed its depot on unexplored ground on some maps, and `train122.js` `t11` marched to a fixed offset that is sometimes blocked.
- Not built: a start-in-space mode, more worlds. Old saves load unchanged; a game saved with space on needs v131.

## v136 (computer level switch, dogs, falcons, bears, town watch, Ice Moon, Tower Defence)
- `aiSetDiff(d)` and `diffCan()` in `p6_ai.js`, tables in `AIDIFF` (the same numbers `aiInit` uses). It sets `S.diff` and every computer player's `ai.diff`, `gap`, `vilT0`, `bonus`, scales `ai.wave`, and rescales the wait left on `nextWave`/`nextRaid` (never below 20 s, so a switch cannot launch an attack on the spot). `S.diffLo` is the lowest level used; `achEnd` uses it for the Hard award.
- Menu: `#diffNow` in the pause card (`setDiffUI` in `p11_main.js`, called from `setSpeedUI`). Hidden in missions, lessons, tutorial, demo, daily, set battles, Last Stand and conquest.
- Matthew also asked for auto-explore; it already exists (the **Explore** button on scouts, soldiers and warships since v121/v124, `scoutTick`), so nothing was built for it.
- Test: `dev/tests/v136d.js`.

### v136 additions (Matthew's picks 202, 203, 204, 205, 209, 210, 211, 212)
All in `dev/src/p10zz_v136.js` unless said; state in `S.v136` (`birds`, `sw`, `gh`, `bark`; see the comment at its top). `v136Tick` wraps `v134Tick` (once a second), `ai136` every five seconds.
- **Kennel** (`kennel`, Military tab) trains `wardog` and `falconer`. The dog uses the Robot Dog rule (`sniff:5` in `p10zn_v126.js`) plus `dog36Tick` (mines: `b.rev[o]`, and a bark toast). **Falconer**: ability `AB120.falcon` through the `cast120`/`abils120` wrappers, `falcon36`, bird in `S.v136.birds`, vision is a `V().eyes` entry (`bird36Tick`).
- **Bears**: an animal type `bear` (`mkAnimal` in `p2_core.js`; aggro, leash and damage in `p3_units.js` beside the wolf and boar code; `wolfTick` in `p6b_wild.js`; `nearestHunt` skips a live one). Laid by `bearGen` from the `placeSites` wrapper on snow biomes, the `BEAR36` maps and thick-forest setups. Paintings `a_bear`, `a_bear_carc`.
- **War Memorial** (`memorial`, `memo:1`): `why36` (15 lost in `P[o].st.lost`, one only), Veterans in the `spawn` wrapper within `MEMO36_R`.
- **Guard House** (`guardhouse`, `ghs:1`, one per town by `why36`): `guard36Tick` keeps two free `constable` units (`wat:1`, `custom:1`, not trainable). `watch33` in `p10zw_v133b.js` is also true near a Guard House. This overlaps the v133 Watchman on purpose: it is the stay-put building version of the same job.
- **Drone swarm**: `CALL.swarm` (Command Post call-in, the `callIn` wrapper), a cloud object in `S.v136.sw`, `swarm36Tick`. Not a unit: nothing can select or target it; anti-aircraft fire thins it by proximity.
- **The Ice Moon**: `WORLDS[3]` and the fourth `lay` entry in `spaceEmbed` (`p10zs_space.js`), which sits in the corner of the map that was already there but empty, so the map does not grow. `spGenWorld` has a `k===3` branch (lodes twice as rich), `BIOME.ice`, ground texture `t_icemoon`, half solar power in `spPower`, double Ice Drill in `sp132`. `spLaunch` refuses world 3 unless the pad is on Mars. **A save with three worlds is upgraded once by `ice36Up`** (through `saveData`/`loadData`, as `spaceEmbed` does). The computer goes on from Mars in `aiIce36`; the colony loops in `aiSpace`, `aiSpace2` and `ai132` now run over `[1,2,3]`. Per-world arrays in `spSt` have four entries.
- **Tower Defence**: mission `td` (`grp:'stand'`). `td36Lay` finds the road with `findPath` and stores every square in `S.mission.road` and way points in `S.mission.wp`; `td36March` (once a second by game time, not by tick number: mission ticks do not run every tick) walks the attackers with plain `move` orders and stance `pas`, counts kills and leaks; `trainList` is wrapped to villagers only; `v120Why`/`v120Place` keep the road clear; `td36Draw` paints it from the `V134GROUND` wrapper. Unit field `u.tdj` (next way point) is not saved: it is worked out again from the nearest way point.
- Lesson `t20`. Tests `dev/tests/v136a.js` (player: bears, kennel, falcon, memorial, guard house, swarm), `v136b.js` (Ice Moon, with the old-save upgrade and the computer), `v136c.js` (Tower Defence), `v136e.js` (computer use). Paintings `gen136.sh`.
- Balance notes: a bot that only scatters Stone Towers reaches about wave 14 of 20 in Tower Defence. Rifle fire takes one drone in about twenty shots-seconds (`.05` a second per rifle), anti-aircraft 1.4 a second.


## v135 (ruins on Mars, artefacts, lava tubes, Observatory, pipeline, shipwrecks, decorations)

All in `dev/src/p10zy_v135.js`; state in `S.v135` (see the comment at its top). `v135Tick` runs once a second straight after `v134Tick` (it wraps it), `ai135` every five seconds.

- **Ruins**: sacred sites of kind `ruin` pushed into `S.v134.sites` by `ruinGen` once `S.space` exists (`S.space.ruin` marks it done, so old saves with space get them too). Held by the ordinary `site34Tick`; the research bonus is the `lore` branch there with .2. `ai134` skips ruins and any site on another world than its town; `ai135` sends two idle soldiers **already on Mars** to the nearest ruin (same `u.x34s` mechanism). The computer does not fly troops to Mars for a ruin.
- **Artefacts** (`art35Tick`): a ruin held without a break for `ART35_T` seconds by one owner gives one artefact (`s.a`). Picked up by any `foot35` unit within 1.4 tiles; dropped when the carrier dies or goes inside anything (a rocket included). Handed in within 1.7 tiles of an own `lab:1` building: `S.v135.al[o]++`, effects by count in the second half of `art35Tick` (`ALIEN35`). A fourth artefact is worth 800 gold.
- **Lava tubes**: `S.v135.tubes` from `tubeGen` (two or three on each of the Moon and Mars). `tubeSh(b)` is true within `TUBE35` tiles of a mouth; hooked in `spPower` (half demand) and `spHits` (155 instead of 620). `why35` keeps the mouth tile free. The computer does not seek tubes out; it gains only when it happens to build beside one.
- **Observatory** (`observ`, `obs:1`, one per player by `why35`): `obs35` pushes a `V().eyes` entry (plain vision, no flare light); button `v120:obsurvey`, aim `aim120={ob:1,id}`, handled in the `v121Tap` wrapper. `mslFire` is wrapped for the warning. Research +5% through `lore35` in `v135Tick`. Building timer `b.x35t` is saved.
- **Pipeline** (`pipe`, `flat:1,drag:1,pipe:1`): a real 1x1 building, so it fills `occ` and roads cannot cross it. `pipe35Tick` floods from each refinery's ring through own finished pipes to a `PIPE_SINK` building and sets `r.x35p` (not saved; rebuilt every second) and adds `PIPE35` oil a second. Drawn by `pipeDraw` (hooked next to `tubeDraw` in `p9_render.js`, icon in `p10_icons.js`). `aiPipe(p,r)` finds a way with a small flood fill and lays finished pieces; the lesson test uses it too. Oil rigs at sea are not piped.
- **Shipwrecks**: `wreck35` from the `v120Kill` wrapper (ships other than fishing boats and hovercraft, killed by somebody, on water), `swGen` lays the old treasure wrecks once (not in missions). `salv35Tick` drives every `salv:1` unit with no task; the claim is `w.by`, the seconds worked `w.n`, both in the wreck so nothing new is saved on units. 
- **Decorations**: `deco:1` buildings in the new `BUILD_TABS.dec`; the fourth tab button is added in `p10_ui.js` only when the colony tabs (`spTabN`) are not showing.
- Lesson `t19`; tests `dev/tests/v135.js a|b|c|d|e` (Earth player, Mars player, computer on Earth, computer on Mars, computer salvage on an islands map).
- Paintings: `gen135.sh` (14 images, about $0.75).


### v135 fixes from the round-5 playtest report
- Self-delete (`del2` in `p10_ui.js`) calls `kill(e,null,true)`, so it no longer adds to `st.kills`.
- End card: game time is `M min S s`; `#end .card` is height-limited and scrolls (`index.html`).
- Lesson `t17`: a pact signed before step 5 is recorded in `S.mission.nap` and set aside in `L.tick` (otherwise the soldiers are not enemies and Forged orders can never work).
- `dipAsk(p,…)` takes `p.who` for a speaker who is not a leader (the wandering hero); clicks within 450 ms of the popup opening are ignored (`dipAt`). The popup still pauses the game: that is deliberate.
- Embargo chat button shows its state (`chatDraw`). Mayor toasts what he did at most once a minute (`MAY35`). `hbTick` reveals and pings `S.mission.obj`. `adviseTick2` has a food warning and skips housing advice with no town (`town35`). `newGame` clears `lastAtk`.
- Age-up refusal toast says how many buildings count and that houses, farmsteads, walls and roads do not.
- Lessons 10–12 say "infantrymen" (the unit's panel name), not "riflemen".
- Not changed, on purpose: aircraft fuel without an airfield (Matthew's rule), Play again picking a new random rival, one-click placement with a mouse, Easy difficulty strength (Matthew's call), the editor's dark border.
- Not reproduced: "Black Gold can roll a map with no rig spot". 14 starts each had about 5,000 valid rig tiles (`dev/tests/rig135.js`). A rig needs explored water, so the sea must be scouted first.

### v135 smoothing pass (no new features)

Matthew asked for these instead of more features ("go with all of your recommendations").

- **Gentler Easy** (`p6_ai.js`, `aiInit`): Easy's first attack comes at 20 minutes, waves are smaller and grow slowly, it gathers at 72%, and its army is capped at `aiEasyCap(p)` = 10 + 6 per age. Normal and above are unchanged.
- **Fair starts**: `m2topup` (wood and stone near every start) now runs for every map, not only the v133 ones. `walkComp()` in `p2_core.js` is a strict walkable-region map (`block===0`, cached 5 s); `findPath` searches much wider when start and goal share a region, so a long walk round a lake no longer stops half way. Do not use `landComp` for this: it counts walls as passable. `fortress` is exempt from the land-reach check in `maps133.js` by design.
- **Computer**: `spAiBuild` tries a spot beside a lava tube first; `ai135` queues troopers on a ruin's world to hold it. It does not pipe oil rigs (rigs are at sea).
- **Speed**: `guildNear` uses a per-tick list. Icon repainting waits 4 s between full passes (`picAt`), 1.2 s right after an age-up (`picSoon`).
- **First load**: only icons of the current age and the next are painted and their paintings fetched (`picLim`, `picAll`, `picEverything` in `p10s_fun.js`); later buildings show a plain tile until an age needs them. The Encyclopedia, tech tree and editor call `picEverything()`. Nation cards fill in themselves (`civCardsWatch`). `sw.js` keeps `/art/` in a separate cache `boc-art-1` that survives updates (stale-while-revalidate): **do not rename it on a release**; a repainted picture reaches a phone on the visit after it is fetched. Title screen went from 322 requests / 21.5 MB to 129 / 10.5 MB.
- **Star tab**: the build menu's ★ tab lists the nine buildings the player builds most (`fav35Note`, `fav35List`, `BUILD_TABS.fav`, localStorage `boc-fav`); it appears after the first few buildings.
- **Steadier tests**: opening the page with `?seed=N` replaces `Math.random` with a seeded generator (tests only). The space, v133b, v134, v135, save/load and v130b tests use it (`SEED=` in the environment picks another).
- **Two faults the hands-on checks found**: `rideTick` (v130 tank riders) emptied a troop train's cargo a second after it left, so soldiers never reached the far station: it now skips anything with `u.rt`. `freeAround` could launch a ship into a puddle beside the dock: `navPuddle` rejects water with fewer than 30 reachable tiles (falls back to any water if there is nothing else). The Sound Mirror's reveal circle is 4 tiles so a fast aircraft stays inside it.
- **Menu and popups**: the Earth build menu has a Works tab (`tab:ind`, set `WORKS36` in `p10_ui.js`, filtered out of `BUILD_TABS.eco` at draw time; the arrays themselves are unchanged). `dipAsk` no longer pauses: `#dipScr` is a banner (`.dipBar`, not a `.screen`), `envoyTick` counts 75 s then answers no. **`dipTick` is the old diplomacy-offer timer; do not reuse that name.** `#loadSlotBtn` in the pause menu. `SETS.fps` shows `#fpsChip` (`fpsTick` in `p11_main.js`). Test `dev/tests/v136.js`.
- **Hands-on checks**: `dev/tests/play135a.js` researches every technology from Village to Robotic by clicking the panel, then saves and loads through the menus; `play135b.js` hires mercenaries, captures a building and builds and rides a railway with the mouse. `icon135.js` checks the age-by-age icons; `rec135.js` the Easy level, star tab and computer use.

- **More hands-on checks (clicking only):** `dev/tests/play136c.js` plays every campaign chapter, every mission, quick battle, daily, conquest and watch; `dev/tests/play136d.js` does the map editor (paint, Start spot taps, Save, Play) and Last Stand. Both pass. Note for tests: the editor's big preview stays open until Preview is pressed again, and a Start spot is placed by a tap, not a drag.
- **Difficulty comparison** (`dev/tests/diffcmp.js`, idle player, two seeds): Easy army 10-11 at 10 min, first attack 22-26 min; Normal army 32-46 at 10 min, first attack 12-14 min, town falls 18-20 min; Hard army 14-16 at 10 min (more villagers), first attack 9-14 min, town falls 18-20 min. Normal is a big step from Easy; left unchanged pending Matthew's decision.

## v134 (sacred sites, pond, brickworks, guildhall, border posts, gardens, scrap, sound mirror, new theme)
All in `dev/src/p10zx_v134.js`; state in `S.v134` (`has`, `sites`, `siteDone`, `vg`, `sh`, `scT`), saved with the match. `v134Tick` runs once a second from the `S.tick%20===3` block; `ai134` every five seconds from inside it (`S.tick%100===83`). `V134GROUND` (hooked on `V120GROUND`, so it is under units and buildings) paints sites and gardens; `V134DRAW` (after `V133DRAW`) writes the site names and holder flags.
- **Sacred sites.** `siteGen` runs once per match (not in missions, lessons, fixed battles or the editor): 2/3/4 sites by map size on clear land on a starting landmass, 18 tiles (falling to 12) from every town and from each other. A site is `{x,y,k,o,c}`: kind `heal|gold|lore` (`SITE34`), holder (-1 none), contested. `site34Tick`: soldiers (`isSold33`) within 3.2 tiles decide the holder; enemies together set `c` and pause the blessing; nobody there clears the holder. Blessings: gold +0.4/s; heal 0.4% of full health a second for every soldier of the holder; lore +0.15 s/s on the first research in each of the holder's buildings. `why34` (on `v120Place`/`v120Why`) stops building within 2.2 tiles. Paintings `e_shrine_0|1`.
- **Fish Pond** (`fishpond`, Town, 2x2): +0.2 food/s each, at most three per Town Centre (`POND34`, enforced in `why34` and again in the income).
- **Brickworks** (`brickworks`, City): the `onBuilt` wrapper hands back 20% of the stone cost when a building is finished by building it (not for spawned ones, `silent`); the `doBuild` wrapper stretches `dt` by 1.5 while repairing. The price shown in the menu does not change.
- **Guildhall** (`guildhall`, City): `trade34(u,k)` is called from the `gRate` and `doBuild` wrappers; it records the villager's trade in `u.g34k` and the time he took it up in `u.g34t`, and gives 1.2 once he has had it `MASTER34` (150) seconds and the owner has a Guildhall. `unitTitle` is wrapped to say "Master ...". Both fields are saved.
- **Border Post** (`borderpost`, Town, 1x1, `any:1`, `bp:1`). `border34Tick`: non-allied soldiers within 5 tiles set `b.x34w` (45 s quiet). The player gets a toast and a ping; if the two are not at war and the trespasser is a computer, up to 25 gold changes hands. A computer's post: in peacetime the player's trespass costs 6 opinion (`chatAdd`); at war up to six idle soldiers within 40 tiles are sent at the intruder.
- **Victory gardens**: from phase 7 each finished house on Earth gives +0.05 food/s (`econ34Tick`); painting `e_garden` is drawn on a free tile beside the house.
- **Scrap Yard** (`scrapyard`, Great War): every 6 s takes the nearest untowed v130 wreck within 13 tiles for 25 iron, plus 0.05 iron/s however many yards there are.
- **Sound Mirror** (`soundmirror`, Great War, `snd:1`): enemy aircraft in the air within 32 tiles are pushed onto the v120 `eyes` list (so the fog opens on them) and the owner is warned every 40 s; a computer owner sends up to four idle aircraft that can hit it.
- **Computer** (`ai134`): ponds while food is under 1500 (two; three on hard), then Brickworks, Guildhall, Scrap Yard, Sound Mirror, looking 3 tiles further out each time no room is found; four border posts 17 tiles out, one on each side of the first town; three idle soldiers (`u.x34s` = site index + 1) to hold the nearest site it or an ally does not hold, once it has six to spare.
- **Music** (`p9d_audio.js`): one theme (`THEME`, natural minor `SCALE`, bass `ROOTS`) for every age, with `warDrum` under it; `musLead(era,…)` picks the band (horns and lyre, trumpets and harpsichord, marching band, strings). It plays every other time round in peace and constantly, faster, in battle. `window.__musTest(secs,era,war)` renders samples for a listening clip. Matthew will supply recorded songs later; the generated theme stays as the fallback.
- Lesson `t18` (Trades, Borders and Sacred Sites). Tests: `dev/tests/v134.js a|b|c|d` (player features and save/load; Great War features; the computer; the computer in the Great War), `train122.js t18`. Paintings by `dev/art-pipeline/gen134.sh`.
- **Speed (freeze and lag fixes, found by profiling a large map with space on)**. (1) A full `renderGround(S.seed)` costs seconds on a phone, so during play nothing calls it any more: `groundAll()` (`p10zs_space.js`) queues the map as 8x8-tile squares and `groundStep()` (once a frame, from the `GRADE` wrapper, about 7 ms a frame, nearest the camera first) repaints them; `spLazy(k,first)` does the same for a world seen for the first time (flat colour first). `groundFlush`, `gtexLoad` and `spGround` use it; the gold-vein event (`p10k_events.js`) now calls `groundMark`. New games, loads and the editor still paint in one go. (2) `spaceEmbed` sets `spKeep`: Earth's picture is kept (`spGcv(0).g3` remembers its scale, read by `spG3`) and the icons are not redrawn; the Moon's arrival went from about 5 s to 0.1 s on a desktop. (3) `renderGround(seed,rc)` builds its water, sand, depth and forest fields only within 8 tiles of the patch (cached arrays `rgA`), not over the whole map: a patch went from 22 ms to 2 ms on a space map. (4) The autosave uses `saveData(1)`, which writes the map layers already packed (`encRle`, `raRle`; identical output to `savePack(saveData())`): 173 ms to 7 ms on a large space map. (5) `landMaskCv` rebuilds at most once in its refresh second. Profilers kept in `dev/tests/`: `perf.js`, `prof3.js` (stage timings of the Moon's arrival), `prof4.js` (patch cost), `eq.js` (packed save equals the old one), `lazy.js` (gradual painting gives the same picture).
- **Audit of v133 (fixes in v134)**: Release-for-truce checks `prHome` first (`p10q_upg.js`); `VTOL.ucav` (`p10zn_v126.js`); building guns may carry `soft` (coastal battery `.25`), a damage scale against the foot tags in `SOFT34` (`p4_bld.js`); the computer's batch queue item stores `cost` (`p6_ai.js`). Aircraft fuel (45 min) is deliberate: leave it. Test `dev/tests/aud134.js`; world-switch timings `frz.js`, `frz2.js`.

## v133 (University, Embassy, the Volcano map, herds that move with the seasons)
All in `dev/src/p10zv_v133.js`; state in `S.v133` (`vol`, `ms`, `mq`, `south`, `away`), saved with the match. `v133Tick` runs from the `S.tick%20===3` block, `v133Fast` every fourth tick (lands the volcano's rocks), `V133DRAW` after `V131DRAW`.
- **University** (`univ`, City age, 3x3, `uni:1`). `univMul(o)` is 1.3 while the owner has a finished one (cached per second). It is applied in the research line of the building tick in `p4_bld.js`; `univSide(b,p,dt)` there advances the first research waiting behind a unit in the same queue. The computer builds one from the City age (`ai133p`; easy from Kingdom).
- **Embassy** (`embassy`, Town age, 2x2, `emb:1`, `any:1` so the computer may place it on an ally's land). `embHostAt(x,y,o,r)` is the owner of the nearest foreign Town Centre or castle; `embWhy` (hooked on `v120Place`/`v120Why`) wants an ally's within 12 tiles and one embassy per ally. `embWith(o)` lists the allies a player has a working embassy with; `embTrade(o)` (1 + 0.1 each, up to three) multiplies the trade payout in `p3_units.js`. `embTick`: an embassy in a town that is now an enemy's is `convert`ed to the host; two minutes before `ai.fbAt` (the free-play betrayal clock in `p10zn_v126.js`) the player with an embassy there gets the ambassador's warning; every 30 s an embassy either way adds to `ai.op` up to 70, which beats `chatTick`'s cooling toward 45. Allied computers build one in each ally's town (`ai133p`, with `aiFreeLand` held true for the call); a foundation nobody reaches in five minutes is refunded and retried fifteen minutes later.
- **Volcano map** (`MAPS.volcano`). `genMap` puts a rock blob of radius `max(4, W*.055)` at the centre and six deposits (gold, stone, iron) four tiles outside it. `volInit` runs once per match and sets `S.v133.vol={x,y,r,next,warn,until,b,n}` (or `null` on any other map). `volTick`: warning 30 s before `next`, then 18 s of two or three rocks a second landing between the foot and `volReach` (r+10); each is `{x,y,t0,t}` in `vol.b` until `volLand` (units within 1.5 tiles 40-70 damage, the building on the tile 150 (walls 90) and `ignite`). Next eruption 300-540 s later. The computer's ground units inside the reach are ordered out every five seconds while it rumbles or erupts. Painting `e_volcano`, with a drawn cone as fallback; smoke, glow, fire and the rocks are drawn.
- **Herds**. Only with seasons on. `migTick` notices the season change: in autumn (`seasonIx()` 2) every wild deer and boar herd (animals sharing a 6-tile home cell) is queued, in spring (0) those listed in `v.away` (animal id to its old home). One herd a second is sent by `migGo`: a spot about 0.3 of the map to the south-east on screen (+x,+y), on open ground outside any territory if possible, reached by `findPath`; each animal gets `a.mg={pts,i,w,end}` and its home moved. `migStep(a)` in `updAnimal` (`p3_units.js`) steers it; a herd with no path, or already near the south edge, stays. `a.mg` is not saved: after a load the animal walks home in a straight line as any animal does.
- Lesson `t16` (University and Embassy). Tests: `dev/tests/v133.js a|b|c|d` (volcano, University, Embassy, herds), `e DIR` takes pictures; `train122.js t16`.

### v133 maps (`dev/src/p5b_maps2.js`, hooks in `genMap`)
- Jungle, Frozen North and Volcano are branches inside `genMap` (`p5_map.js`). The other sixteen (`delta greatwall crater peninsula plateau ringroad archipelago lagoon twinrivers oasis ruins valley nomans wetland continents maze`) are entries in `MAP2[type]`, each a set of optional steps `genMap` calls: `ter(X)` shape the land, `want(k,np,X)` where town k should go, `post(X)` after towns are placed, `elev(X)`, `res(X)` deposits and herds, `fin(X)`, and numbers/flags `rad sep thr amp rich cliff cut cutN ford sea far`. `X` carries `rnd n1 n2 n3 C np blobW blobT river starts nearStart blob herd scatter`.
- `m2topup(X)` runs for every `MAP2` map after `res`: each town is topped up to a fair start (gold 7, stone 6, food 7, wood 48 within 16 tiles).
- `far` (2 or 3) widens the path search in `findPath` (`p2_core.js`) on maps of walls and rings; without it units could not find the long way round.
- Rock with `cliffM[i]===2` is old masonry, drawn by `ruinSprite` (paintings `e_ruin_0..2`): Great Wall, Ruined City, Maze.
- `map2Start(mt,starts)` (from `newGame`) runs a map's `start` step (No Man's Land lays trench and wire, or palisade before the Great War) and sets `S.v133.hi` on the Plateau; the `uRng` wrapper adds 1 range inside it.
- `wetTick` (in `p10zv_v133.js`): on Wetland, with seasons on, every spring after the first sets `S.flood`.
- Setup switches `S.opts.mres|mwater|mforest` (`sparse|normal|rich`, `dry|normal|wet`, `open|normal|thick`) are read in `genMap` (`MO`, `WS`).
- `dev/tests/maps133.js OUTDIR [maps…]` generates every map in three sizes with 2-4 players and checks room, wood, food, gold, stone and that towns can reach each other by land (its `SEA` table lists the maps where they need not); it saves a one-pixel-per-tile picture of each. All new maps are also scenarios in `t700_browser.js`.

### v133 part 2 (`dev/src/p10zw_v133b.js`)
State in `S.v133` beside part 1: `has` (per player: school, bakery, vault, palace; rebuilt each second), `tcs`/`pal` (to notice a town or palace falling), `pt` (peace treaty until), `nap` (pact until), `prot` (protectorates), `tap` (`'a>b'` -> until), `loot` (spy id -> heist), `coupT`. `v133bTick` runs once a second from `v133Tick`; `ai133b(p)` beside `ai133p`; `V133BDRAW` from `V133DRAW`.
- **School / Bakery**: wrappers on `gRate` (`u.sch` ×1.1; `'farm'` ×1.2 with a bakery) and `mkUnit` (sets `u.sch`).
- **Palace** (`pal:1`, one per player through the `v120Place`/`v120Why` wrappers), income `.3+.12*phase` gold a second. **Plunder** (`plunder33`): a Town Centre, Castle or Palace that dies or changes owner gives the taker 15% of the owner's gold (5% with a vault, 25% for a palace).
- **Sally Port** (`sal:1,wall:1`): `block` is set to 3 (the gate code) once built, so `pass` lets its side through; drawn as wall, with a door mark only for its own side.
- **Siege Camp** (`camp:1,any:1`): two soldiers within 5.5 tiles build the foundation; heals within 6.5.
- **Mayor**: `b.x33m` on a Town Centre (button through the `v121Panel`/`v121Act` wrappers), `mayor33Tick` every 5 s, human player only.
- **Watchman** (`wat:1`): `watch33(o,x,y,r)` is the test every plot makes. **Spy Plane** (`photo:1`) pushes to `S.v120.eyes`.
- **Spy tricks**: abilities `forge` and `wiretap` are added through wrappers on `abils120`/`cast120`; the heist is a wrapper on `spyStrike` (target `vault` or a palace). Forged units carry `x33f/x33fx/x33fy`.
- **Diplomacy**: a wrapper on `chatSay` handles the kinds `peace`, `pact`, `protect`, `coup`; `dip33Tick` runs protectorates every second and, every 30 s (`S.tick%600===303`), the computer's pact-breaking, its offers (`dipAsk`) and its coups against the player.
- Computer use (`ai133b`): School, Bakery (with four farms), Vault, Palace; a watchman from the City age or once plotted against; one wall piece turned into a sally port when it has twelve; a siege camp where six of its soldiers stand before an enemy town; a spy plane from the Great War; spies forge orders, tap lines and go for vaults.
- Known limits: the mayor is for the human player only (computers already run their towns); peace, pact and protectorate are between the player and a computer, not between two computers; a treaty is a 20-minute truce, not a permanent peace.
- Lesson `t17` (Crown, Coin and Spies). Tests: `dev/tests/v133b.js a|b|c|d`; `train122.js t17`. Paintings from `dev/art-pipeline/gen133b.sh`.
- Known limits: the computer does not keep its miners away from the mountain between eruptions; the embassy warning only matters in free play after victory, the only time an ally turns on you by himself.

## v132 (full-size Moon and Mars, the colony menu, fourteen colony buildings, the Astronaut)
- **World size.** `spaceEmbed` lays the Moon and Mars out at the size of the Earth map (`lay=[[0,0,E],[E+24,2,E],[2,E+24,E]]`, map side `2E+28`); the bottom-right quarter is void. `spGenWorld` scales the number of lodes with the area and puts a few of each close to the landing ground in the middle. `S.space.r` is saved, so a save made before v132 keeps its 64/80-tile worlds; nothing reads `WORLDS[k].s` any more.
- **One ground picture per world.** A single picture of a 580-tile map would be 5800 px square, past what a phone will draw (iOS stops at about 16.7 million pixels). `groundCv` is now a `let` and `gOrg=[x,y,size,pixel budget]` says which square of the map it covers (`null` = the whole map, as in any match without space). `renderGround`/`render` in `p5_map.js`/`p9_render.js` honour `gOrg`. In `p10zs_space.js`, `spGcv(k)` holds each world's canvas, `spPaint(k,seed,rc)` paints one (Earth at the old 3072 px budget, the others at `SP_GPX` 2400), and `spUse()` switches `groundCv` to the world being looked at, painting it the first time (a pause of a second or two, once per world per session). The `renderGround` wrapper sends a patch (`groundMark`) to the pictures that are already painted and ignores the rest. **Anything that draws on `groundCv` directly must go through `gOrg`.**
- **Packed saves.** `save()` writes `savePack(saveData())`: the six per-tile strings and `ra` are run-length coded and the object is marked `v:4` (`pv` keeps the real version). `load()` runs `saveUnpack` first, so `saveData()`/`loadData(d)` still deal in plain data and unpacked `v:2`/`v:3` saves load as before. Builds before v132 refuse `v:4`. A large three-world match went from 2.8 MB to about 0.2 MB (the whole of `localStorage` is 5 MB or less).
- **Menu.** `spMenu` (mode 2 Moon, 3 Mars) fills the three tabs with at most nine colony buildings each and `spTabN()` names them Colony / Industry / Military; `p10_ui.js` asks `spTabN` for the labels. A unit with `spw` (Worker Robot, Astronaut) counts as a villager for the panel (`nV`), so the tabs show at once with no Build… toggle. `#acts:has(.tabs)` is taller (240 px upright, 150 px sideways). Keep each colony tab to nine buttons or fewer, or it scrolls again on a phone held sideways.
- **`p10zu_v132.js`** holds the rest. Building flags: `nopw` (needs no power: Reactor, beacon, track, wall, gate), `react:12` (power that ignores night and dust; `spPower` returns it as `rx`), `rmine` (Regolith Mine, `SP_RMINE` 4 a world through the `v120Place`/`v120Why` wrappers), `idrill`, `cst` (Colony Storehouse: `spHeCap(o,k)` = 300 + 150 each, three count), `lab`, `med`, `bcn` (Landing Beacon: `spDest` falls back to it and returns `{bcn}`; `spBcnNear` halves `spFlakHit`), `rwk` (Robot Works), `mbat` (Missile Battery: `spMslTarget`, missiles in `S.space.ms`, `spMslHit`, drawn from the `V131DRAW` wrapper; a Shield Dome stops them), `rdr` (Radar Dish: marks a flight `f.rd`, tells the player, and sends a computer owner's guard to the landing). All of it runs once a second in `sp132()`, called from the `spSecond` wrapper.
- Paved Track is an ordinary `flat:1,road:1` building and Colony Wall an ordinary `wall:1`; the Airlock Gate is a real gatehouse (`spgate` 3x1 with the hidden twin `spgatev`, painting `b_spgate[_open]` through the `gateName` wrapper; `swapWall` lets it replace `spwall`). Walls and tracks have no painting: they use the drawn concrete wall and the modern road.
- **Astronaut** (`U.astro`): `spw` (colony worker), `hum` (healed by the Med Bay, not the Rover Garage; troopers are `hum` too), `gm` (gather multiplier, read in `gRate`), `bk` (build speed, read in `doBuild`; other non-villagers build at 0.7). `spWk(u)` replaces the old `u.type==='wbot'` tests in the governor, `spBuilders` and the computer.
- Computer: `ai132Want` continues the colony build order after the v131 list; `ai132` (from the `aiSpace2` wrapper) paves a track from Habitat to pad, trains astronauts and sends hurt people to the Med Bay. Troopers come from a Trooper Barracks and rovers from a Robot Works when the colony has them. The computer does not build Colony Walls or Airlock Gates.
- Lesson `t15` A colony at work (steps in `dev/tests/train122.js`). Tests: `dev/tests/v132.js [a|b|c|d|e]` (worlds, ground pictures and saves; the menu on a phone; what each building does; battery, radar and beacon; a long game with computer colonies). Paintings: `dev/art-pipeline/gen132.sh`.
- Not built from the first description: drop pods still fall only on Earth, so the Landing Beacon does nothing for pods.

## v130 (formations, field craft, army screen)
Two files: `dev/src/p10zq_v130.js` (formations) and `dev/src/p10zr_v130b.js` (everything else). Global state is `S.v130` (`st130()`/`v30()`); per-unit state is `u.x30` (saved) and `u.fm` (saved). `v130Tick` runs from the `S.tick%20===3` block and calls `fmTick`, `aiFormTick` (every 100 ticks) and `v130bTick`.
- **Formations** (`FORMS`, `FORM130` with `lo`/`hi` ages, `formOk`, `FORM_LAND`): `formPlan(form,grp)` gives slots, `fmAssign` sets `u.fm={k,id,fx,fy,hx,hy}` and `task.fm`. `form130(grp,w,k,face)` is tried first by `formationTask` in `p10_ui.js`; `form130nav` handles ships (`S.formN`: `fline`, `screen`) and aircraft (`S.formA`: `vee`). Bonuses are in `fmHit` (wrapped into `v120Hit`) and the `uSpd` wrapper, and count only when `u.fm.ok` (two mates in reach, set by `fmTick`). Circle guard: `ringForm`/`ringGuard(us,core)`/`ringTick` (`S.v130.rings`). Bounding advance: `S.v130.bnd`. Picker: `formOpen`, `formBtns`, `formAct`; cmdModes `face` and `guard`. A group's formation is `S.v130.gform[g]`. Computer: `aiFormTick` (`u.fm.ai`).
- **Pilots**: `bail30` (from the `v120Kill` wrapper) makes a `pilot` unit with `x30.pl={t,xp,rank}`; `pilotTick` walks him to `airBase30`, gives a free aircraft there (`now30` type), or `capPilot` when an enemy soldier is within 1.4 tiles or fires on him. `NOPILOT` lists unmanned types.
- **Decoys** `decoyt`/`decoyp` (`decoy:1|2`): wrapped `unitArtName` and `unitTitle` show the real thing to enemies until `x30.known`.
- **Storms**: `stormHold(u)` is called from the `park` state in `p10ze_air.js`; `stormTick` doubles helicopter fuel use. Weather only exists when seasons are on.
- **Hospital pad**: `padB` in `p10n_abil.js` includes `temple` (called Hospital from phase 8) in phase 9+; the medic bonus is in `v129Tick`.
- **Wrecks**: `wreck30` pushes to `S.v130.wrecks` (5 minutes); `arvTick` does field repair, `x30.go` (driving to a wreck), `x30.tow`, and the half-price rebuild at a factory.
- **Tank riders**: `RIDE` types; the Ride a tank… button (command mode `ride`, for touch; a right-click on the tank does the same); riders are `gar` in the tank with ids in `tank.cargo`; `rideOrder`, `rideTick`, `dismount30`; the `v120Hit`/`v120Kill` wrappers throw them off. Boarding is the wrapped `v121Command`.
- **Convoy** `convoy30` (uses `ringGuard`; other carriers follow with `x30.cv`). **Shuttle** `shuttleSet`/`shuttleTick` (`x30.sh={ax,ay,bx,by,st}`, cmdMode `shuttle` through `cmd130`/`hint130` in `p10_ui.js`), lift carriers only.
- **Ambush** `ambushSet`/`ambushTick` (`x30.amb`, stance set to `pas`, `x30.fs` = first-strike window, `u.hid` hides; `camoOn` in `p10p_war.js` checks `u.hid>S.t`). **Camouflage nets** `netTick` also set `u.hid`; `u.shT` (last shot, set by the `shoot` wrapper) uncovers.
- **Sappers** `sapTick` (`x30.dig`, `sapTarget`, counter-mine by any enemy `sap`/`eng` unit within 6).
- **Buildings**: `ttrap` (flat, drag-laid; `ttM` map rebuilt each second, `uSpd` wrapper; drawn by `ttDraw` from the flat loop in `p9_render.js`), `bballoon` (`balloonTick`), `camonet`, `cbradar` (`cbNote` from the `shoot` wrapper, `cbTick`). `sirenTick` (`S.v130.sir[o]`), blackout (`S.v130.blk[o]`, `blackTick`, half air damage in the `v120Hit` wrapper).
- **Retreat** `retreat30`. **Reinforce**: `saveGroup` wrapper stores `S.v130.gcomp[g]`; `grpNeed`, `reinforce`, `orderUnits`; each ordered unit's queue entry carries `g30` (group+1) and `gg` (the group's generation, `S.v130.ggen`, bumped when the group is saved again); `pend30(g)` lists them and the `spawn` wrapper puts the unit in the group. `groupIds` is overridden here so men aboard a carrier or tank stay members of their group. **Templates** `TPL` in localStorage `boc-tpl`. **Army screen** `armyOpen`/`armyRender` (`#armyScr`). **Casualty card** `cas30`/`casTick`/`casShow` (`#casCard`, log in `S.v130.log`).
- **Keys**: `KEYS30` (action: default key, label), `SETS.keys`; a capture-phase listener re-sends the default key for a remapped one. New keys R, Y, M, F. **Minimap filter** `mmF`/`mmCycle`, `#mmBtn`, handled inside `drawMini`.
- **Computer** `ai130p`: blackout at night, balloons, radar, nets, tank traps, recovery vehicle, decoys, sappers against walls, tank riders on long marches, ambush by trees. Pilots and wreck recovery work the same for it as for the player.
- `now30(p,t)` gives the type a player trains today for an older type (era successor, then upgrades).
- Lessons `t11` Formations and `t12` Field craft. Tests: `dev/tests/v130.js [a|b|c]` (formations, 16/7/2) and `dev/tests/v130b.js [d|e|f|g]` (20/20/16/10). Paintings: `dev/art-pipeline/gen130.sh`.

## v129 (helipads, C-17, carriers, nine groups)
All in `dev/src/p10zp_v129.js` unless noted. State needs nothing new in `S` except `u.rt9` on units (saved).
- **Where aircraft land** (`p10n_abil.js`): `isAirB(b)` = airfield or `fstrip` (`airb:1`); `padB(b)` = `helipad` (`hpad:1`), or a town centre/castle/sea fort when the owner is in phase 9+; `airSite(u,b)` says whether unit u may use b (runway types `rwy`/non-VTOL need `isAirB`); `padSlot(u,b)` gives the spot. `airBase`/`airHome` use `airSite`. A roof or sea fort takes one machine.
- **Field landing** (`p10ze_air.js`, `p10zo_v128.js`): units with `fland:1` (`theli`, `mheli`, `hheli`, `glider`) land where they are when idle (`fieldLand(u)`, `u.fl.fld`, no building). They only return to a pad when already within 2.6 tiles of it.
- **Carriers** (`p10zf_v120.js`): `lift` = soldier seats, `liftV` = vehicle seats, `liftX` = either/or (heavy-lift: one vehicle or ten men). `isVeh`, `liftLoad`, `liftRoom(h,u)`, `liftText`. A `rwy` carrier (C-17, glider) loads only parked on the ground. C-17: `lift:50,liftV:10`. Abilities `airdrop` (all soldiers + 2 vehicles by parachute) and `laymine` (minelayer, builds a `seamine`) are added by wrapping `abils121`/`cast120`.
- **Units**: `c17`, `tanker`, `glider` (airfield); `heli`, `theli`, `mheli`, `hheli` (helipad; the airfield no longer trains helicopters); `apc` (factory); `hover`, `minelayer` (dock); `balloon` (workshop, `tether`: never patrols). Buildings `helipad`, `fstrip`. `v129Tick` (from the `S.tick%20===3` block): glider removed after it lands its men, medic heal within 5 when landed, tanker refuel within 5, balloon sets `u.obs` on guns within 8 (`uRng` wrapper adds 2), `routeTick`, and `ai129p` every 100 ticks.
- **Controls**: `landAll(b)`/`scrambleAll(b)` (panel buttons `v120:landall`/`v120:scramble` on any `isAirB` or helipad). Nine groups: `grpPage` and `#grpPg` in `p10b_controls.js`, keys 1-9 (Shift saves). Loop route: `routeLoop` turns a unit's queued orders (`u.oq`) into `u.rt9={p,i}`; `routeTick` keeps it going; any new order clears it. Colour-blind colours: `PCOL_CB`, `SETS.cb`, wrapped `applyColors` (flushes the sprite caches).
- **Computer** (`ai129p`, and `ai120Heli` in `p10zg_ai120.js` generalised to every carrier): builds a helipad and a forward airstrip, trains the new units, uses C-17 airdrops, gliders, APCs, hovercraft, medical helicopters, balloons and minelayers. `p6_ai.js` counts the helipad like an airfield for its production cap.
- Roof pads are drawn by `V129DRAW` (called from `p9_render.js`). There is no hospital building, so roof pads are on town centre, castle and sea fort.
- Lesson `t10` Airlift. Test: `dev/tests/v129.js [a|b|c|d|e]` (9/9/11/14/4 checks); `dev/tests/shot129.js` takes a picture of all the new pieces. Paintings were made with `dev/art-pipeline/gen129.sh`.

## v128 (freezes, patrols, sandbox setup, sea fort eras)
- **Freeze fix.** A felled tree or a canal piece used to set `groundDirty120`, which repainted the whole ground canvas (`renderGround`, seconds on a phone). `renderGround(seed,rc)` now takes a tile rectangle and repaints only that; `groundMark(x,y,pad)` queues one and `groundFlush` (once a second, `v120Tick`) paints them. `waterChanged(x,y)` marks a patch only when given a tile (canal); a bridge or a flood changes no ground. `groundDirty120=1` still forces a full repaint if ever needed.
- **Road walkers** (`p9f_life.js`): `walk` folk take the road owner (`roadOwner`) so `folkSprite` paints them; they keep to `roadM===1` (no railway); the old drawn figure is never used for them.
- **Line drag**: `lineDrag(d)` = wall, road or `drag:1` (moat, canal). `confirmPlace` reverses a canal line that starts inland and stops at the first gap.
- **Drawbridge**: `b.dbm` 0 automatic, 1 raised (`b.locked`), 2 lowered (`gateFriend` lets anybody over; `dbM` 2). Set with `dbrSet`. Panel buttons `dbm:0|1|2`.
- **Aircraft**: `AIRFUEL` is 4050 s for every aircraft, 8100 for `drone`/`ucav` (seconds of game time, which is 45 and 90 real minutes at Normal speed, 1.5x; `airTick` runs once a second).
- **Patrol** (`p10zo_v128.js`): `flight()` calls `airIdle` for an airborne aircraft with no task. `townLoops(o)` clusters the owner's buildings (gap of 9 tiles or less; roads, walls, flat things excluded; a knot needs a town centre/castle or 4 buildings) and gives each a circle; cached 10 s in `LOOPS`. `loopPick` sends a plane to the loop with the fewest planes; `loopFly` steers it with no task set, so `idleThink` still finds enemies and the computer's `aiAirWing` still sees it as free. `u.lk` remembers that the last order was a plain move: ending one within 7 tiles of the airfield or carrier lands the plane (the only way to land by hand). Low fuel or damage sets `u.plb` so the plane climbs back to its loop after refuelling. The transport helicopter and drones on an orbit are left out. `V128DRAW` shows the loop of a selected patrolling plane. `u.pl`/`u.lk`/`u.plb` are not saved (rebuilt).
- **Kids sandbox**: the button opens the New game screen in sandbox mode (`sbSetupMode`, `sbSetup`): Difficulty/Ceasefire/Victory rows hidden, two switches `SETUP.sbMe`/`SETUP.sbAi`. `startSandbox` uses the whole of `SETUP` (map, size, rivals, allies...) and sets `S.sbx={me,ai}`. `peaceO(o)` = ceasefire binds player o; every attack gate that has an actor uses it (`nearestEnemy`, attack task, building fire, computer waves/raids/air/ferry/missiles, abilities, call-ins). World events still use plain `peace()`. In-game switches are added to Settings by wrapping `showSets`; `sbxSet` drops fights of a side told to hold fire.
- **Sea fort**: `ERA_ARR.seafort` (phases 6, 8, 10) replaces the gun; `bArr(b)` is what `bldTick` fires. Names via `ERA_NAME.b.seafort`. Paintings `b_seafort_e2`, `_e3`, and `_e4` (Robotic: `bSprite` asks for `_e4` when the owner is in phase 10 and the painting exists; works for any building given an `_e4` painting).
- Lesson t1 has a Raise bridge step. Test: `dev/tests/v128.js [a|b|c|d|e]` (5/6/11/11/4 checks). Profiling helper `dev/tests/prof128.js doze|bridge`.
- Units in the sandbox still lose a little health to supply attrition far from home; that is not enemy fire.

## v137 (play-test fixes and the Natural look) — NOT released yet

- Round-6 play-test fixes: Last Stand stars saved at waves 10/20/30 (`standStar`), Black Gold charts deep water, Blackout button hidden without day and night, alert button cleared on a new game. Test `dev/tests/v137.js`.
- Natural look, modelled on 0 A.D. for lighting and colour only (none of its art is used). Settings > Look: Classic (default) or Natural. Natural = cast shadows (`shWrap`, `SHON`), quieter ground with dry patches (`nat` in `renderGround`, all worlds), colour pass (`lookApply`), painted rocks and cliffs, and the repainted set in `artn/` (1,545 of 1,549 map paintings; `b_spjam`, `b_statue`, `b_fountain`, `u_merchant_e3` keep the classic picture because their repaint came out wrong). Interiors (`i_*`) and leader portraits (`l_*`) were not repainted.
- The repaint was made with `dev/art-pipeline/restyle.py` (edits each painting in place, same size and position). Cost about $96 for the run plus about $2 of pilots and rocks.
- Matthew's direction: the game is now built for computer play; phone speed is no longer the constraint.
- **Where this stopped (20 Dec 2026).** Matthew looked at six Classic/Natural comparison pictures and said he saw little difference; he wants the game to resemble 0 A.D. gameplay screenshots ("a more realistic standard", "don't rush"), then said stop. The repaint changed little because the paintings were already in that style. The gap is terrain and light: photographic ground blended per terrain type, harder and darker shadows, worn earth and props round buildings, see-through shallows with reeds. Eighteen ground textures for that are painted and committed (`art/t_n_*.webp`: grass, grass2, dry, dirt, gravel, sand, rock, forest, snow, dsand, dscrub, steppe, mars, moon, ice, seabed, pave, mud; made by `dev/art-pipeline/tex137.sh`) but **no code uses them yet**.
- Plan that was about to start (not begun): a sharp terrain layer for the Natural look. The base ground canvas is only 10 to 20 px per tile, so textures cannot simply go into it. Build chunks of about 12 tiles at about 48 px per tile on demand, each composed on canvas from the `t_n_*` textures through small per-class masks (grass variation, dry, forest floor under trees, dirt round buildings, sand, rock, seabed under the drawn water), hooked at the end of `renderGround` (so it runs per world with the right `groundCv`, `gOrg` and `S.biome`) and drawn right after `groundCv` in `p9_render.js`; drop a chunk when `groundMark` repaints its area. Then darker shadows, a dirt apron under every building, and softer fog edges.
- Limit to tell Matthew plainly: 0 A.D. is a 3D engine with a free camera; this game draws flat paintings from one fixed angle, so it can get closer but not identical without a 3D rebuild.
- Not verified on the last build: the fuzz test was stopped part-way (no result) and the full regression was not re-run after the Natural look went in.
- The painting key is not in the repo and never goes in it. In cloud sessions the network proxy adds it; on another machine Matthew has to supply it himself.
- Still open: water and shoreline have only a small change; whether Natural becomes the default is Matthew's call; full regression not yet re-run on the final build.

## v127 (CodeRabbit's in-body findings on v126)
CodeRabbit puts only its Critical/Major findings inline when a review is large; the rest (Minor, "outside diff", architecture notes) sit **inside the review body**. v126 was merged having read only the inline ones. **Always read `gh api repos/…/pulls/N/reviews --jq '.[].body'` as well as `…/pulls/N/comments`.** v127 fixes what was missed:
- `uArm` adds `m.marm` (set by Reactive Armour) for machines (`sie`/`shp` tags), which `m.arm` skips.
- Woods cover (×0.7) is applied where a projectile lands (`p11_main.js` proj loop), so tower shots and splash victims get it; it is no longer in `doAttack`.
- `takeTown` passes every finished building, `nocap` ones included (walls, gates, roads, rail); only capturable ones are counted in the message.
- `endGame`: a victory that offers Keep playing (`S.canFree`) saves a checkpoint (`S.won=1`) and keeps it; Main menu / Play again from that screen removes it (listeners in `p10zn_v126.js`). `recordGame` is skipped for a win when `S.won` is already set.
- One invader a game (`freeStart` checks `S.invN`); `invade` gives the newcomer a castle in Last Castle and a king in Regicide.
- One great machine: `standWave` swaps a second boss for an ordinary unit; the `give` order refuses when the ally has one; the build panel prices a boss as one under Batch ×5.
- `runTick` completes a run ordered within 2.4 tiles of the target; napalm sets `u.wx` (reveals a stealth bomber). Computer leaflet/supply/napalm casts skip a plane with an active run; the leaflet target count uses the real radius.
- `ERA_TRAIN.castle` keeps the Juggernaut in phase 6. `leafT` is saved. `doAttack` restores `t.resume` when the target hides. A builder or king killed aboard a transport credits the killer (`noteKey` in `kill`'s cargo loop). Lesson t9's practice riflemen are passive.
- Not done: a v125-code rollback cannot read v126+ saves (no rollback path exists). Second review pass: a run is cancelled by a new order or Stop (only an instant arrival, `run.t0`, completes without the run task); woods cover at impact reads the tile now (`inWood`), not the cached `u.wd`; the victory checkpoint is tagged `S.wonId` and only that one is discarded on leaving. Tests: `dev/tests/v127.js` (17).

## v126 (Robotic age, great machines, free play after victory)
All of it is in `dev/src/p10zn_v126.js` unless a file is named. Test: `dev/tests/v126.js [a|b|c]`.
- **No fleeing**: `routTick` (`p10p_war.js`) and `moraleTick` (`p9e_world.js`) return at once. Battle Cry (`u.rout`) and elephant panic still work.
- **Flying time**: `AIRFUEL` (`p10n_abil.js`) is doubled; `ucav` 500.
- **Keep playing**: `checkEnd` sets `S.canFree=freeOk()` before an elimination win; `endGame` calls `freeHook(win)`, which shows `#freeBtn`; `freeStart` sets `S.free`. While `S.free`, `checkEnd` does not award victory. `endGame(true)` is ignored while `S.free` (an old Wonder or the hill cannot end the quiet years); `freeEnd()` clears `S.free` and restarts those clocks the moment an ally turns, the player breaks an alliance or the invader lands. `v126Tick` (from the `S.tick%20===3` block, so its timers are 3 mod 20) clears `S.free` as soon as an enemy is alive again: then it is an ordinary game that can be won again (the hill timer and every Wonder countdown restart at that moment).
- **Allies turning** (`freeAllyTick`): per ally `ai.fbAt` (next think) and `ai.fbW` (warning deadline, 90 s). Loyal if opinion is at least 60 (35 for a vassal) and your army is at least 0.8 of theirs. `breakAlly(i)` is the player's side (button `[data-brk]` added by the `showAllies` wrapper, two taps). A gift on the Allies screen now gives +5 opinion.
- **Invader** (`invade`): once, 6 to 10 minutes into free play, reusing a dead non-ally slot (`newPlayer`, `aiInit`, a town from `quickTown`, an army sized from yours). Its `team` is unique.
- **Town takeover**: `hit` (`p2_core.js`) records the last enemy to damage each player in `S.lh` (`noteFoe`), and `kill`/`convert` record the decisive blow (town centre, castle, wonder, builder or king) in `S.lk` (`noteKey`), which `takeTown` prefers; `defeat` calls `takeTown(p)` first, which `convert`s every `capturable` building to that player.
- **Robotic age**: phase 10 (`PHASE`, `PHASE_UP`, tech `robotic` at the Town Center). Units `robot`, `robodog` (`sniff:6`), `ugv`, `ucav`; bombers of a phase-10 owner are Stealth Bombers (`ERA_NAME`, art `u_stealth`, hidden by `camoOn` while airborne until they shoot: `u.wx`). Techs `aitarget`, `reactive` (smith), `automation` (factory). Arrays indexed by phase were extended (`p4_bld.js` hp, `p6_ai.js` `phT`, `p10_icons.js`).
- **Great machines** (`boss:1`): `juggernaut` (castle, phase 3), `landship` (factory, 7), `titan` (factory, 10); `ERA_CONV` upgrades one into the next. `unitOk` refuses a second while `bossHas(p)` (alive or queued). `aiCounterPick` (`p6d_ai2.js`) gives them weight only on Normal and up when rich. `bossTick` announces them; `V126DRAW` draws name and health bar. `artH` on a unit scales its painting.
- **Woods**: `woodTick` (every 10 ticks, `p11_main.js`) sets `u.wd` (cover: ranged damage x0.7 in `doAttack`, `p3_units.js`) and `u.wh` (hidden: standing still, no enemy unit within 4 or building within 5; `camoOn` returns true). First shot from hiding x1.5 and reveals for 4 s (`u.wx`). Robot dogs clear `wh` and expose snipers/spies within `sniff`.
- **Leaflets**: `AB120.leaflet` in `p10zi_v121.js` (transport, phase 7+, 150 gold, 90 s); `leafOk`/`leafletHit` here. Up to three foot soldiers change sides via `giveUnit`; `steady(e)`, heroes, kings, bosses and `NOREAD` types are immune; a turned soldier is immune for 120 s (`leafT`). The computer casts it from `ai121p` (`p10zj_pad.js`, `ai.leafs`). `airborneTick` (`p6c_ferry.js`) now leaves planes on an ability run (`x21.run`) alone.
- **Keys**: comma = whole army, I = idle soldiers.
- **Lesson** `t9` (The Robotic age) in `p10zk_train.js`; steps in `dev/tests/train122.js`.
- Paintings: `dev/art-pipeline/gen126.sh` (16). `meta.py` needs `masters/`, so their `artmeta.json` entries were computed from `art/*.webp`.
- Already in the game before this (asked for again, not rebuilt): high ground bonus, soldiers on walls, surrender (the vassal offer), the army and idle-soldier buttons, daily challenge.
- Offered but not chosen, so not built: cyber attack, laser air defence, drone swarm, solar/wind power, hypersonic missile. Matthew turned down: slow motion, late-game crisis, victory celebration, score/time-limit victory.

## v125 (audit defects, playtest issues, map editor pieces)
- **Tick gates**: everything called from the `S.tick%20===3` block in `p11_main.js` must test a remainder that is 3 mod 20. Six timers were dead and are fixed: bazaar gold (`%1200===3`), AI building upgrades (`===603`), AI miracles (`%400===123`), `prisonAITick` (`===203`), `aiSpyTick` (`===303`), `adviseTick` (`%100===23`).
- **Campaign**: `checkEnd` does not award the elimination win when the chapter's `tick` takes the mission state (`ch.tick.length>0` = a chapter with its own task). Conquest chapters use `tick()` with no argument.
- **Aircraft are not ships**: `dmgTo` uses the bonus key `air` for a unit whose type has `air:1` (the tag stays `shp`). Anti-air bonuses are `bon.air` (aagun 30, fighters 8/12/18, destroyer 15, carrier 4).
- **Fuel**: `AIRFUEL` now covers jet, heli, theli, drone. `VTOL` types take no damage with no base; a helicopter with cargo is never "low".
- **Ransom**: `prHome(pr)`; no gold moves and the record stays unless there is a town centre or castle to return to.
- **Save**: units keep `gnd/alt/fl/rtb`; a drawbridge's hinge and lift are on the building (`b.dbs`, the `DBR` WeakMap is gone); unknown building/unit types are skipped; `load` is wrapped so an exception returns false.
- **Map editor pieces** (`p10zm_v125.js`): `S.edObjs` = `[kind 'b'|'u', type, owner 0-3, x, y]`, saved as `objs` in the map; tools `bld`/`unit`/`rub`; `edObjWhy` (why a piece cannot go there), `edObjDraw`, `edSpawn(name,np)` called from `newGame` for `custom:` maps (owner = start spot index; pieces for players not in the game are left out). `ED_NOB`/`ED_NOU` list the types the editor does not offer.
- **Upgraded looks**: `artBld` tries `b_<type>_up_<civ>`, then `b_<type>_up_<style>`, then `b_<type>_up`. Keep and Manor have one per civilisation (English uses the plain `_up`); the other eight have `_up_east|mid|norse`. Made by `dev/art-pipeline/gen125.py`.
- **Computer moat**: in `ai121p` (`p10zj_pad.js`), Defender (`turtle`) and Builder (`boomer`) styles, phases 1-5, not in missions: a line of about 11 pieces 9 tiles from the town centre, across the direction of the nearest enemy, drawbridge in the middle (`ai.v121.moat`). Never a ring.
- `moatClear(b)` (called from `onBuilt`): moves ground units off a just-finished moat piece and drops routes planned through it.
- `placeWhy` names what is in the way and explains refused docks. Escape closes the top `.screen` that has a Close/Back button. How to play moves the Desktop entry first on a mouse device.
- Not changed: a lone melee unit exactly on the corner of a wall or moat piece can still dither (a step-in fix made fuzz runs flag lingering units; left out). Save and quit slowness and orders into fog were not reproduced.
- Test: `dev/tests/v125.js`.

## v124 (the twelve-item playtest punch list)
- **Screen shake removed**: `impact` (`p9g_impact.js`) no longer raises `SHAKE`.
- **Map sizes**: `SIZES={s:160,m:216,l:276}` (`p5_map.js`); the ground canvas budget is 3072 px (`renderGround`). Old saves and custom maps keep their own `W`.
- **Tower rings were a bug**: `aiBuild` turns a `sentry` order into a `tower` from the Kingdom age, so `has('sentry').length` stayed 0 and the computer never stopped. `aiTick` now counts every tower type together (`nTow`) against `aiTowCap(ai)`. The age-up filler no longer falls back to towers first (list `fc`).
- **Play styles**: fifth style `expander` (Expansionist) in `AIPERS`/`PERS_D`/`TAUNT_P`; `aiInit` gives each computer player a different style while any are unused; `AISPREAD` widens `aiBuild` radii per style; `aiTownSpot` + the second-town block found extra Town Centers; `bh` rotates building placement round every Town Center; `aiCounterPick` leans the army by style.
- **Pace**: `aiPaceHold(p)` (`p6_ai.js`) holds a computer player's age-up while it would be more than 0/1/2 ages (Easy/Normal/Hard) ahead of the human, for at most 8/6/4 minutes per age. Off for Hardest, missions, spectating, sandbox.
- **Old units**: `eraSweep(p)` (`p10zl_v124.js`, called from `eraTick` every 4 s) applies `p.upg` and, from the Renaissance, `eraType` to any unit that still has an old type. `aiSiegeTick` builds siege towers and ladders only before the Renaissance.
- **Upgraded looks**: `bSprite(...,up)` picks `b_<type>_up` paintings for `b.lvl` buildings while the owner has no era art (`eraOf` empty). Ten paintings (`dev/art-pipeline/gen124.sh`).
- **Moat**: `stampB` gives a finished moat `block` 2 and a drawbridge 3 (gate rules); `moatSync` sets it when the piece is finished; blocked attackers target `moatNear`. `moatDraw`/`dbrDraw` (`p10zl_v124.js`) draw water and the lifting bridge (state in the `DBR` WeakMap).
- **Explore** (`abils121`): every military unit that is not a train or aircraft; `scoutTick` handles ships and lets an explorer fight and carry on.
- **Hints**: `hint124` (cave found, first and second tunnel entrance, chat; flags in `S.h124`), `V124DRAW` (cave labels, tunnel exit line). `#chatBtn` says Talk; `#chatBtn2` in the pause menu.
- **Editor**: no camera drift when `S.editor`; `edMiniTick` draws `#edMini` (tap to jump; `#edPrev` toggles the big preview).
- Test: `dev/tests/v124.js` (30 checks). Helpers: `styles.js` (watch computer styles over a long game), `perf.js` (map size timings).
- Not done: per-civilisation upgraded paintings (one look per building for everybody), computer players building moats.
- Missions, battles and lessons keep their pre-v124 map sizes: `launch` (`p10d_story.js`) maps `s/m/l` to `SIZES.s0/m0/l0` (96/128/160). Tests that depend on map geometry (`f120.js`, `f121.js`) use those keys too.
- `eraSweep` also re-equips units a test or script spawns with an old type in a late age; spawn the current type (`eraType(p,t)`) or lower the phase first.
- CodeRabbit findings on the v124 pull request, all fixed: a finished moat blocks at once (`onBuilt` stamps it); a blocked attacker whose nearest building is its own target still looks for a moat; amphibious tanks explore across water; the battle replay stores positions as 16-bit (maps are wider than 255 tiles); second towns are placed with `aiFreeLand` set, which lets `canPlace` accept unclaimed land (the normal rule keeps computer buildings inside their own borders, so the Expansionist could rarely found one).
