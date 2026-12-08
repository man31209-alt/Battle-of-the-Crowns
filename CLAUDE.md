# Battle of the Crowns — notes for Claude Code

Matthew's Age of Empires-style real-time strategy game for his phone. Plain HTML/JS, no framework, no bundler.
Live at https://man31209-alt.github.io/Battle-of-the-Crowns/ (GitHub Pages serves this repo's root).

## Layout
- `index.html` — all screens, HUD and CSS.
- `game.js` — **built file, do not edit by hand.** It is the source parts in `dev/src/` joined in order.
- `sw.js` — service worker. **Bump the cache name (`boc-vNN`) on every release** or phones keep the old version.
- `art/` — every painting as `.webp` (units `u_*`, buildings `b_*`, animals `a_*`, nature `e_*`, ground textures `t_*`, interiors `i_*`).
  Unit pose frames are `u_<unit>__<pose>.webp` (`chop1/2`, `mine1/2`, `build1/2`, `farm1/2`, `atk1/2`, `draw`, `heal1`); back views end in `_b`.
- `dev/src/` — the source parts (`p1_data.js` … `p11_main.js`), plus `artmeta.json` (body-height fraction per unit painting) and `framemeta.json` (pose-frame offsets).
- `dev/tests/` — Playwright test scripts (they assume a local server on port 8765 and Chrome at `/usr/bin/google-chrome`; paths inside say `/home/claude/...`, adjust to the repo).
- `dev/art-pipeline/` — scripts that made the paintings (see below).

## Build and release
```
bash dev/build.sh                      # rebuilds game.js and checks syntax
python3 -m http.server 8765            # from the repo root, then open http://localhost:8765
```
Release: edit `dev/src/*`, build, bump `sw.js` cache name and `VER`/`NEWS` in `dev/src/p10t_news.js`, commit, push. Releases go to `main` through a pull request so CodeRabbit reviews them (see the end of HANDOFF.md); fix its valid findings before merging. Read the review **bodies** too (`gh api …/pulls/N/reviews`), not only the inline comments: minor and outside-diff findings are listed only there. Matthew likes a phone notification when an update is live.

## Key source files
- `p1_data.js` civs (`CIVS`), units (`U`), buildings (`B`), techs. Ages are `PHASE` (names) and `PHASE_UP` (the tech that advances each one): Village, Town, City, Kingdom, Renaissance, Imperial, Industrial, Great War, World War, Modern, Robotic — the ladder from medieval to modern is complete (see HANDOFF.md).
- Era rules (`ERA_NAME`, `ERA_TRAIN`, `ERA_CONV`, `ERA_BLD`, `TECH_OUT` in `p1_data.js`; `eraShift`/`trainList` in `p4_bld.js`): as a player advances, old units convert to successors, train lists and the build menu change, and buildings/units are renamed. Era paintings are `b_<type>_e1|e2|e3` and `u_<type>_e1|e2|e3`.
- `p10u_rail.js` stations and trains (`railLinks`, `trainRun`, `trainSend`, `drawTrain`, `aiStation`). `p10t_news.js` the what's-new card: **bump `VER` and add a `NEWS` entry on every release**, along with the `sw.js` cache name.
- `p10v_rail2.js` armoured train and railway gun (`freeRun`, `railGo`), bridges (`bridgeOk`, `bridgeSync`, `brM`), `aiCoast`. `p10w_camp2.js` second campaign `CAMP2` and the Old Guard. `p10x_report.js` stars, medals, honour roll (`reportHook`).
- `p10z_v102.js` Last Stand (`standWave`), fixed-army battles (`HB`, `hbTick`), missile silo (`mslFire`, `mslTick`, `MSLDRAW`), battle replay (`REPLAY`, `showReplay`), leaders (`LEADERS`, portraits `l_<civ>[_e2]`), ally requests (`allyAskTick`), tech chart (`treeChart`), firing recoil (`fireFx`).
- `p10y_v101.js` AI bridges and railway gun (`aiBridge`, `aiRailGun`), train raiding (`trainLoot`), night searchlights (`NIGHTX`), rocket lift-off (`launchTick`, `launchDraw`, `padSprite`), campaign set pieces (`fortLine`, `setPiece`).
- `p10zb_v103.js` gatehouses: gates are one 3-tile building (`gate`/`pgate` 3x1, hidden twins `gatev`/`pgatev` 1x3), `gateTurn`, `gateSprite`/`gateDraw` (paintings `b_gate[_e1|_e2|_e3|_sand][_open]`, `b_pgate[_open]`), `gateFix` for old saves.
- `p10zd_chat.js` scripted leader chat (`chatSay`, `chatMood`, `chatOp`, `chatTick`; opinion `ai.op`; button `#chatBtn`, screen `#chatScr`, hotkey C/Enter).
- `p10ze_air.js` airfield landing strip and aircraft take-off/landing/parking (`airfieldTick`, `stripM`, `flight`, `u.fl`, `u.gnd`, `u.alt`, `stripDraw`).
- `p10zf_v120.js` the v120 mechanics (abilities `AB120`/`cast120`, command post `callIn`, sea mines, helicopter lift, drone, bulldozer, canal, dam, tunnel, refugees, embargo, code-breaking, building plans, queued orders, naming, resource banner, backup; state in `S.v120`). `p10zg_ai120.js` how computer players use them (`ai120p`). `p10zh_camp3.js` third campaign `CAMP3`. See the v120 section of HANDOFF.md.
- `p10zi_v121.js` the v121 mechanics (mortar, early-warning plane, elephants, chariots, horse archers, bridge-layer, interceptor, shelter, depots, beacons, sea fort, moat/drawbridge, fire, napalm, cruise missile, supply drop, pirates, caves, capture the flag, nomad start, betrayal/vassals, ally pings, give units, town names, forecast; state in `S.v121`). `p10zj_pad.js` game controller, computer use of v121 (`ai121p`), stealth campaign `CAMP4`. **`v120Tick`/`v121Tick` run only when `S.tick%4===2`**: tick tests inside them must be ≡2 mod 4. See the v121 section of HANDOFF.md.
- `p10zk_train.js` the Training Ground: practice lessons `TRAIN` (`trTick`, `S.mission.did`, button `#trainBtn`). **When you add a player-facing unit, building or order, add or extend a lesson** and its steps in `dev/tests/train122.js`.
- `p10zl_v124.js` the v124 punch list: `eraSweep` (stray old units), moat/drawbridge drawing (`moatDraw`, `dbrDraw`), hints (`hint124`, `V124DRAW`), map editor preview (`edMiniTick`, `#edMini`). Computer styles, tower cap, second towns and age pace are in `p6_ai.js` (`AIPERS`, `AISPREAD`, `aiTowCap`, `aiTownSpot`, `aiPaceHold`). Upgraded building paintings are `b_<type>_up`. See the v124 section of HANDOFF.md.
- `p10zm_v125.js` map editor pieces (buildings and units placed on your own map: `S.edObjs`, `edObjPaint`, `edObjWhy`, `edSpawn`), `moatClear`, Escape-closes-screen. **Timers inside the `S.tick%20===3` block of `p11_main.js` must use a remainder that is 3 mod 20**, or they never fire. See the v125 section of HANDOFF.md.
- `p10zn_v126.js` the v126 additions: Robotic age units and techs, great war machines (`boss:1`, one per player: `bossHas`), free play after victory (`S.free`, `freeStart`, `freeAllyTick`, `breakAlly`, `invade`), `takeTown`, woods as cover (`woodTick`, `u.wd`/`u.wh`), leaflets (`leafletHit`). `v126Tick` runs from the `S.tick%20===3` block. See the v126 section of HANDOFF.md.
- `p10zo_v128.js` the v128 additions: idle aircraft patrol (`townLoops`, `loopFly`, `airIdle`, `u.pl`), sandbox ceasefire switches (`S.sbx`, `peaceO(o)` in `p2_core.js`, `sbxSet`), sea fort era guns (`ERA_ARR`, `bArr` in `p1_data.js`). Ground repaints in patches: call `groundMark(x,y,pad)`, never `renderGround` for a small change. See the v128 section of HANDOFF.md.
- `p10zp_v129.js` the v129 additions: Helipad and Forward Airstrip, where aircraft may land (`isAirB`, `padB`, `airSite`, `padSlot` in `p10n_abil.js`), field landing (`fland`, `fieldLand`), carriers with soldier and vehicle seats (`lift`, `liftV`, `liftX`, `liftRoom` in `p10zf_v120.js`: C-17, heavy-lift, APC, hovercraft, glider), air tanker, medical helicopter, balloon, minelayer, `landAll`/`scrambleAll`, nine control groups (`grpPage`), looping routes (`routeLoop`, `u.rt9`), colour-blind colours (`PCOL_CB`), computer use (`ai129p`). `v129Tick` runs from the `S.tick%20===3` block. See the v129 section of HANDOFF.md.
- `p10zq_v130.js` formations (`FORMS`, `FORM130`, `formPlan`, `form130`, `fmHit`, `ringGuard`, `aiFormTick`; `u.fm`). `p10zr_v130b.js` the rest of v130: pilots (`bail30`, `pilotTick`), decoys, wrecks and the recovery vehicle (`arvTick`), tank riders (`rideOrder`, `dismount30`), Convoy, Shuttle, Ambush (`u.hid`), camouflage nets, sappers (`sapTick`), tank traps (`ttM`), barrage balloons, siren, blackout, counter-battery radar, Retreat, Reinforce and templates (`orderUnits`, `S.v130.pend`), the Army screen, casualty card, your own keys (`KEYS30`), minimap filter (`mmF`), computer use (`ai130p`). Per-unit state is `u.x30`, global `S.v130`; `v130bTick` runs once a second. See the v130 section of HANDOFF.md.
- `p10zs_space.js` v131 space travel (optional, `S.opts.space`): the Moon and Mars are sealed squares (each the size of the Earth map since v132) added to the one map by `spaceEmbed` at the Modern age (`S.space`, `wAt(x,y)`, `VR()` view rectangle, `spView`, `#worldBtn`); rockets (`spLaunch`, `spFlights`, `spLand`), colonies (`spCap`, `spPower`, `spColony`, `spGovern`), Helium-3 (`RT.he3`, colony stock `spSt(o).he3`), Fusion Plant (`spFusion`), station (`spModule`, `spStrike`), computer use (`aiSpace`, `spAiBuild`). `save`/`load` are now thin wrappers over `saveData()`/`loadData(d)`. **Anything that picks a random map tile or acts map-wide must check `wAt` when `S.space` exists.** `v131Tick` runs from the `S.tick%20===3` block. See the v131 section of HANDOFF.md.
- `p10zt_space2.js` v131 part 3: night on the Moon (`spNight`), Battery Bank, Connecting Tube (`spLink`, `b.lnk`, `tubeDraw`), ice (`RT.ice`, `spSt(o).ice`), low gravity, Reusable Rockets (`spCost`, `spCdT`), Rover Garage, Shield Dome (`spShield`), Jamming Mast (`jammed` wrapper, `spJams`), drop pods (`spDrop`), anti-satellite missile (`spAsat`), spy satellite (`spSpy`), landing-zone guns (`spFlakN`, `spFlakHit`), escape capsule (`spEscape`), first flags (`S.space.flag`), sky and lift-off window (`spSkyDraw`, hooked on `GRADE`), computer use (`aiSpace2`), lesson `t14`. The rocket, flame, smoke and lift-off backdrops are paintings (`e_sprocket`, `fx_flame`, `fx_smoke`, `i_lift0|1|2`; `spRocket`, `spLiftArt`), with the drawn rocket `spRocket0` as fallback.
- `p10zu_v132.js` v132: the Moon and Mars are as large as Earth, each world has its own ground picture (`gOrg`, `spPaint`, `spUse` in `p10zs_space.js`; **`groundCv` covers one world when `gOrg` is set**), saves are packed (`savePack`/`saveUnpack` in `p11_main.js`, `v:4`), the colony menu has three tabs of nine or fewer (`spMenu`, `spTabN`), fourteen colony buildings (Regolith Mine, Ice Drill, Colony Storehouse, Research Lab, Reactor, Med Bay, Landing Beacon, Paved Track, Trooper Barracks, Robot Works, Colony Wall, Airlock Gate, Missile Battery, Radar Dish; once a second in `sp132`) and the Astronaut (`spWk`, `hum`, `gm`, `bk`), computer use (`ai132Want`, `ai132`), lesson `t15`. See the v132 section of HANDOFF.md.
- `p3b_navy.js` transports: a ship moors at a shore tile (`s.moor`) and troops queue on the beach and board one at a time (`doBoard`). The Loading Dock (`pier`) was removed in v115 (`pierPurge` clears old saves). `p6c_ferry.js` is the computer's sea crossings and paratrooper drops.
- `p2b_strat.js` strategic resources (iron, horses, oil; refineries, fuel). `p10n_abil.js` unit abilities, aircraft fuel, paratroopers, mines. `p10s_fun.js` quick battle (`quickTown`).
- Roads and railways are `flat:1,road:1` buildings (`roadM` 1 = road, 2 = rail); a building can require a tech with `tq`.
- `p2_core.js` core helpers (`pay`, `refund`, `kill`, `isEnemy`, `calcPop`).
- `p3_units.js` unit behaviour (gather, hunt, farm, build, attack). Has a `stalled()` helper so units that can't reach a target give up after ~6 s.
- `p6_ai.js`, `p6d_ai2.js` computer players; `p6e_fort.js` their trenches, wire, minefields, railways and late-age trade (`aiFort`, `aiRail`, `aiTrade`).
- `p9_render.js` main renderer; `p9j_art.js` painted art: walking (`walkDraw`, four-beat `horseWalk`), pose frames (`poseFrame`), portraits, painted nature, ground textures.
- `p10_ui.js` panel and input; `p10_input_base.js` camera (desktop: left-click selects, right-click commands; left- or middle-drag scrolls, right-drag box-selects).
- `p11_main.js` game loop, save/load, end checks, and `window.__boc` test hooks (`__boc.X(code)` evaluates inside the game closure).

## Tests that matter
- `t80.py` fuzz test (expect `ERRS 0`).
- `t700.py [modes…]` plays every mode on autopilot and checks invariants (NaN, negative resources, units in water, stuck units). `CH=48` sets length.
- `t702.py` save/load round trip. `t512.py` villager build menu. `t501.py` touch play.

## Painting pipeline (`dev/art-pipeline/`)
Uses the Vercel AI Gateway (`openai/gpt-image-2`, quality medium, ~$0.05 per image, ~$0.065 per edit). Key goes in `~/.secrets/aigw` (never commit it).
- `gen.py NAME [PROMPT]` new painting → `raw/`; `run.sh NAME` paints + processes from `manifest.json`.
- `proc.py SRC NAME KIND` removes the green background, writes `masters/NAME.png` and `art/NAME.webp` (KIND `u` unit, `b` building, `i` interior, `t` texture).
- `edit.py NAME PROMPT` edits an existing painting (used to stand horses square). `frame.py BASE OUT PROMPT` makes a pose frame at the base painting's scale and records its offset in `framemeta.json`.
- `meta.py` recomputes `artmeta.json`. `flip.py` mirrors a painting. `ledger.txt` logs spend.
- The full-size `masters/` (~1 GB) are not in the repo; to edit an existing painting, rebuild a master from `art/NAME.webp` (upscale it) first.
- Conventions: green `#00FF00` background, royal-blue cloth (recoloured to team colour in game), front views face lower-right, back views head upper-right.
