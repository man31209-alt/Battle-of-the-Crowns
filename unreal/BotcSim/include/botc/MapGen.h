#pragma once
#include <array>
#include <string>
#include <vector>
#include "botc/World.h"

namespace botc {

// Setup switches that bend any map (S.opts in the browser game).
struct MapOptions {
  std::string mwater;   // "", "dry", "wet"
  std::string mforest;  // "", "open", "thick"
  std::string mres;     // "", "sparse", "rich"
  int allies = 0;       // S.allies: how many allies player 0 has (m2side splits the towns by it)
};

using Start = std::array<int, 2>;

// Sizes as SIZES in p5_map.js: s, m, l, and the older s0, m0, l0 used by missions.
int mapSize(const std::string& size);

// genMap(seed,type,size,np) from p5_map.js. Fills `w` and returns the start
// corners (each town centre's top-left tile). Throws std::invalid_argument for a
// map type not ported yet (custom maps).
std::vector<Start> genMap(World& w, int32_t seed, const std::string& type, const std::string& size,
                          int np, const MapOptions& mo = {});

// The 21 base maps of p5_map.js.
const std::vector<std::string>& baseMapTypes();
// The sixteen add-on maps of p5b_maps2.js (MAP2).
const std::vector<std::string>& addonMapTypes();

}  // namespace botc
