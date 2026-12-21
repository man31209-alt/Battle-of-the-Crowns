// mapdump SEED TYPE SIZE NP [mwater mforest mres]
// Prints the generated map as one JSON line: starts, animals and each tile layer
// as a string of digits/letters, for comparison with the browser game.
#include <cstdio>
#include <cstdlib>
#include <string>
#include "botc/MapGen.h"

static std::string layer(const std::vector<uint8_t>& v) {
  static const char* D = "0123456789abcdefghijklmnopqrstuvwxyz";
  std::string s; s.reserve(v.size());
  for (auto c : v) s += c < 36 ? D[c] : '?';
  return s;
}

int main(int argc, char** argv) {
  if (argc < 5) { std::fprintf(stderr, "usage: mapdump SEED TYPE SIZE NP [mwater mforest mres]\n"); return 2; }
  botc::MapOptions mo;
  auto opt = [&](int k) { return argc > k && std::string(argv[k]) != "-" ? std::string(argv[k]) : std::string(); };
  mo.mwater = opt(5); mo.mforest = opt(6); mo.mres = opt(7);
  botc::World w;
  auto st = botc::genMap(w, (int32_t)std::atol(argv[1]), argv[2], argv[3], std::atoi(argv[4]), mo);
  std::printf("{\"W\":%d,\"starts\":[", w.W);
  for (size_t i = 0; i < st.size(); i++) std::printf("%s[%d,%d]", i ? "," : "", st[i][0], st[i][1]);
  std::printf("],\"animals\":[");
  for (size_t i = 0; i < w.animals.size(); i++)
    std::printf("%s[\"%s\",%.17g,%.17g]", i ? "," : "", w.animals[i].type.c_str(), w.animals[i].x, w.animals[i].y);
  std::printf("],\"ter\":\"%s\",\"resT\":\"%s\",\"elevL\":\"%s\",\"cliffM\":\"%s\",\"treeK\":\"%s\"}\n",
              layer(w.ter).c_str(), layer(w.resT).c_str(), layer(w.elevL).c_str(), layer(w.cliffM).c_str(), layer(w.treeK).c_str());
  return 0;
}
