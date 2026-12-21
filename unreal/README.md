# Battle of the Crowns: Unreal Engine version

Matthew chose (21 Dec 2026) to build the 3D game in **Unreal Engine**, driven by the Unreal MCP plugin from a Claude Code session running **on his laptop**. A cloud session cannot reach the editor (the plugin talks to `http://127.0.0.1:8000/mcp` on the same machine).

The browser game (`main`, live v136) and the branches below are untouched by this work.

## What is here
- `Data/*.json`: every game data table exported from the running browser game (v137 branch): ages `PHASE`, civilisations `CIVS`, units `U` (all of them, including those added by later versions), buildings `B`, techs `TECH`, era rules (`ERA_NAME`, `ERA_TRAIN`, `ERA_CONV`, `ERA_BLD`, `ERA_ARR`, `TECH_OUT`), build tabs, resource rates and map sizes. Functions inside the tables are written as `"[fn]"`. Regenerate with the script in the last section.
- `Data/glb_models.tsv`: the 159 `.glb` models (about 129 MB) on branch `cursor/threejs-3d-engine-e37d` (pull request 18). Most are converted from 0 A.D. (CC-BY-SA 3.0, Wildfire Games; see `ATTRIBUTION.md` on that branch). Unreal imports `.glb` directly (Interchange glTF importer). Anything built from them must keep the CC-BY-SA credit and share-alike terms.

## Same rules and gameplay as the online game (Matthew, 21 Dec 2026)
The Unreal version must play exactly like the browser game: same units, buildings, costs, ages, techs, AI, economy, campaigns, missions, space worlds and save/load. The browser game's source is the rulebook. The data tables are in `Data/`; the rules themselves are code in `dev/src/` and must be ported, not reinvented:
- `p2_core.js` pay, refund, damage, kill, enemies, population, pathfinding (`findPath`).
- `p3_units.js` gathering, hunting, farming, building, attacking; `p3b_navy.js` ships and transports.
- `p4_bld.js` training, research, age-ups, era changes (`eraShift`, `trainList`).
- `p6_ai.js`, `p6d_ai2.js`, `p6e_fort.js`, `p6c_ferry.js` the computer players.
- `p5_map.js`, `p5b_maps2.js` map generation; `p11_main.js` the game loop, timers, save/load and victory checks.
- `p10*.js` every later feature (see `CLAUDE.md` for the file-by-file list).
Check each ported system against the browser game with the same seed (`?seed=N`) before moving on.

## C++ rules core (started 21 Dec 2026)
`unreal/BotcSim/` holds the game rules as plain C++ that builds and is tested here, outside
Unreal, against the browser game with the same seed. See `unreal/BotcSim/README.md` for
what is ported and checked so far. On the laptop, add its `include/` and `src/` to the
game module and keep fused multiply-add off (`/fp:precise`).

## Setting up the laptop (once)
1. Install Unreal Engine (5.x) and create a new project, for example **BattleOfTheCrowns**, from the Top Down template (C++ or Blueprint).
2. Edit > Plugins: enable **Model Context Protocol** and **All Toolsets**, restart the editor.
3. In the editor console: `ModelContextProtocol.StartServer` (or turn on auto-start under Editor Preferences), then `ModelContextProtocol.GenerateClientConfig ClaudeCode`. This writes `.mcp.json` next to the `.uproject`.
4. Start Claude Code in the project folder. It should list the `unreal-mcp` server; the first check is a read-only call such as listing toolsets.
5. Copy this `unreal/Data` folder and the `.glb` files from pull request 18 (`git checkout origin/cursor/threejs-3d-engine-e37d -- art/models ATTRIBUTION.md`) into the project.

## Suggested order of work
1. Terrain, sun, sky, water and an RTS camera (pan, zoom, tilt, rotate) on one test map.
2. Import the early-age 0 A.D. models; place a town centre, houses, barracks, walls, trees, mines, animals; check scale against one soldier.
3. Data tables: import `U.json`, `B.json`, `TECH.json`, `PHASE.json` as Unreal DataTables so units, buildings, costs and ages come from the same numbers as the browser game.
4. Core play: select, move, gather, build, train, fight, age up. Then the computer player.
5. Later ages, each with real textured models (the handoff rules out plain boxes for Industrial to Robotic). The Warzone 2100 conversions from the Cursor run were never pushed and are lost; new sources must be open-licence and credited.
6. Campaigns, missions, space worlds, save and load, menus.

Matthew's rules from the handoff still apply: never touch `main` or old pull request 13; keep every rule of the game the same; no flat cut-out pictures in 3D; no thatched round huts for the western civs; real textured models for every era, with licences listed.

## Regenerating the data
With the browser game served on port 8765 (`python3 -m http.server 8765` from the repo root), run `dev/tests/export_ue.js` with Playwright: `node dev/tests/export_ue.js unreal/Data`.
