#pragma once
#include <cstdint>
#include <string>
#include <vector>

namespace botc {

// Terrain codes (ter): 0 land, 1 water, 2 shallows/ford, 3 sand, 4 rock.
enum Ter : uint8_t { T_LAND = 0, T_WATER = 1, T_SHALLOW = 2, T_SAND = 3, T_ROCK = 4 };
// Resource codes (resT): 1 tree, 2 gold, 3 stone, 4 berries, 5 fish, 6 iron,
// 7 and 8 as in RAMT of p1_data.js.
extern const float RAMT[9];

struct AnimalSpawn {
  std::string type;
  double x, y;
};

// The tile grid, as alloc() makes it in p2_core.js.
struct World {
  int W = 0, H = 0, N = 0;
  std::vector<uint8_t> ter, elevL, cliffM, resT, block, treeK;
  std::vector<float> resA;
  std::string biome;
  std::vector<AnimalSpawn> animals;
  void alloc(int w, int h) {
    W = w; H = h; N = w * h;
    ter.assign(N, 0); elevL.assign(N, 0); cliffM.assign(N, 0); resT.assign(N, 0);
    block.assign(N, 0); treeK.assign(N, 0); resA.assign(N, 0.f); animals.clear();
  }
  // setRes and clearRes from p5_map.js
  bool setRes(int x, int y, int t) {
    if (x < 1 || y < 1 || x >= W - 1 || y >= H - 1) return false;
    int i = y * W + x;
    if (ter[i] == T_ROCK) return false;
    if (t != 5 && ter[i] == T_WATER) return false;
    if (t == 5 && ter[i] != T_WATER) return false;
    resT[i] = static_cast<uint8_t>(t); resA[i] = RAMT[t]; block[i] = 1;
    return true;
  }
  void clearRes(int i) { resT[i] = 0; resA[i] = 0; if (block[i] == 1) block[i] = 0; }
  // passXY(x,y,-1,false) while the map is being made: dry, not rock, nothing on it
  bool passLand(int x, int y) const {
    if (x < 0 || y < 0 || x >= W || y >= H) return false;
    int i = y * W + x;
    return ter[i] != T_WATER && ter[i] != T_ROCK && block[i] == 0;
  }
};

}  // namespace botc
