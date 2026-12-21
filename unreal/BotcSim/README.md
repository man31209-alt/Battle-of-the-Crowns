# BotcSim — the game rules in C++

The rules of the browser game, ported to plain C++17 with no Unreal types, so the
same code compiles here (g++/clang, CMake) for testing and inside the Unreal game
module unchanged. The browser source in `dev/src/` is the rulebook: every port
mirrors its JavaScript step by step, including the order of random-number calls,
so one seed gives the same game in both.

## Ported and checked
| Part | Browser source | C++ | Check |
|---|---|---|---|
| Random numbers (`mulberry`) | `p1_data.js` | `include/botc/Rng.h` | via maps |
| Noise (`makeNoise`) | `p5_map.js` | `include/botc/Noise.h` | via maps |
| JS number rules (`Math.round`, `Math.hypot`, `|0`) | — | `include/botc/JsMath.h` | via maps |
| Map generator (`genMap`, `setRes`, `clearRes`, `m2topup`) for the 21 base maps | `p5_map.js`, `p5b_maps2.js` | `src/MapGen.cpp` | `tests/parity_map.js`: 71 maps (every base map, all three sizes, 2–4 players, the water/forest/resource switches) identical tile for tile, animals included |
| The sixteen add-on maps (`MAP2`: delta, greatwall, crater, peninsula, plateau, ringroad, archipelago, lagoon, twinrivers, oasis, ruins, valley, nomans, wetland, continents, maze) with their helpers (`m2set`, `m2side`, `m2ring`, `m2rampClear`…) and hooks (`ter`, `want`, `post`, `elev`, `res`) | `p5b_maps2.js` | `src/MapGen.cpp` (`addonMapTypes()`) | `tests/parity_map.js`: 64 more maps (every add-on map, all three sizes, 2–4 players, and each once with the switches) identical; 135/135 in all |

`m2side` splits the towns by `S.allies`; in C++ that is `MapOptions::allies`
(default 0, which is what the test checks). The Plateau's longer range
(`map2Start`, `uRng`) and No Man's Land's dug lines (`MAP2.nomans.start`) belong to
game start and units, not map making, and are not ported yet.

Not yet: custom maps, and everything after map making (units, paths, gathering,
building, combat, ages, AI…).

## Build and test
```
cmake -S unreal/BotcSim -B /tmp/botcbuild -DCMAKE_BUILD_TYPE=Release && cmake --build /tmp/botcbuild
/tmp/botcbuild/mapdump SEED TYPE SIZE PLAYERS [mwater mforest mres]
python3 -m http.server 8765 &            # from the repo root
node unreal/BotcSim/tests/parity_map.js /tmp/botcbuild/mapdump
```
Floating point must not be reordered: the build turns off fused multiply-add
(`-ffp-contract=off`; `/fp:precise` on MSVC). Keep that in the Unreal module.
