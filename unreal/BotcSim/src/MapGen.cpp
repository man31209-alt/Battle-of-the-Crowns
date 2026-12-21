// genMap from p5_map.js (browser game v137), ported line by line. Every call to the
// random generator happens in the same order as in JavaScript, so one seed gives
// one map in both games. Comments name the JavaScript step each block mirrors.
#include "botc/MapGen.h"
#include <cmath>
#include <functional>
#include <map>
#include <stdexcept>
#include "botc/JsMath.h"
#include "botc/Noise.h"
#include "botc/Rng.h"

namespace botc {

const float RAMT[9] = {0, 200, 1500, 1200, 200, 400, 960, 140, 2400};
static const int DX[8] = {1, -1, 0, 0, 1, 1, -1, -1}, DY[8] = {0, 0, 1, -1, 1, -1, 1, -1};
static const double FC[4][2] = {{.2, .2}, {.8, .8}, {.8, .2}, {.2, .8}};

int mapSize(const std::string& s) {
  static const std::map<std::string, int> S = {{"s", 160}, {"m", 216}, {"l", 276}, {"s0", 96}, {"m0", 128}, {"l0", 160}};
  auto it = S.find(s);
  return it == S.end() ? 128 : it->second;
}

const std::vector<std::string>& baseMapTypes() {
  static const std::vector<std::string> T = {"mainland", "rivers", "lakes", "coast", "highlands", "desert", "nordic",
      "mediterranean", "blackforest", "steppe", "jungle", "frozen", "volcano", "goldrush", "fortress",
      "mountainpass", "canyon", "marsh", "alpine", "islands", "fourcorners"};
  return T;
}

static std::string biomeOf(const std::string& t) {
  if (t == "desert" || t == "canyon") return "desert";
  if (t == "nordic" || t == "frozen" || t == "alpine") return "snow";
  if (t == "steppe") return "steppe";
  return "temp";
}

template <class M>
static double lookup(const M& m, const std::string& k, double dflt) {
  auto it = m.find(k);
  return it == m.end() ? dflt : it->second;
}

std::vector<Start> genMap(World& w, int32_t seed, const std::string& type, const std::string& size, int np,
                          const MapOptions& MO) {
  bool known = false;
  for (auto& t : baseMapTypes()) known |= (t == type);
  if (!known) throw std::invalid_argument("map type not ported yet: " + type);

  const int sz = mapSize(size);
  w.alloc(sz, sz);
  w.biome = biomeOf(type);
  const int W = w.W, H = w.H, N = w.N;
  auto& ter = w.ter; auto& resT = w.resT; auto& elevL = w.elevL; auto& cliffM = w.cliffM;
  Rng rnd(seed);
  auto ri = [&](int n) { return rnd.ri(n); };
  Noise n1(seed + 7), n2(seed + 11), n3(seed + 23);
  const double C = W / 2.0;
  const double WS = MO.mwater == "dry" ? .6 : MO.mwater == "wet" ? 1.3 : 1;

  int TT = 1;
  auto water = [&](int x, int y) { if (x >= 0 && y >= 0 && x < W && y < H) ter[y * W + x] = TT; };
  auto blobW = [&](double cx, double cy, double r, double rough) {
    if (TT == 1) r *= WS;
    for (int y = (int)std::floor(cy - r - 3); y <= cy + r + 3; y++)
      for (int x = (int)std::floor(cx - r - 3); x <= cx + r + 3; x++) {
        double d = jsHypot(x - cx, y - cy) + (n3(x / 4.0, y / 4.0) - .5) * rough;
        if (d < r) water(x, y);
      }
  };
  auto blobT = [&](double cx, double cy, double r, double rough, int t) { TT = t; blobW(cx, cy, r, rough); TT = 1; };
  auto river = [&](double ax, double ay, double bx, double by, double wd) {
    if (TT == 1) wd = std::max(1.3, wd * WS);
    std::vector<std::array<double, 2>> pts;
    double L = jsHypot(bx - ax, by - ay);
    double nx = -(by - ay) / L, ny = (bx - ax) / L;
    double ph = rnd() * 9;
    for (double k = 0; k <= L; k += .5) {
      double t = k / L;
      double wob = std::sin(t * 6.2 + ph) * W * .05 + (n2(t * 5, ph) - .5) * W * .06;
      pts.push_back({ax + (bx - ax) * t + nx * wob, ay + (by - ay) * t + ny * wob});
    }
    for (auto& p : pts) {
      double px = p[0], py = p[1];
      double ww = wd + (n3(px / 6, py / 6) - .5) * 1.2;
      for (int y = (int)std::floor(py - ww); y <= py + ww; y++)
        for (int x = (int)std::floor(px - ww); x <= px + ww; x++)
          if (jsHypot(x + .5 - px, y + .5 - py) < ww) water(x, y);
    }
    int fords = TT == 4 ? 2 : std::max(3, (int)jsRound(L / 20));
    for (int f = 0; f < fords; f++) {
      double t = (f + .5) / fords + (rnd() - .5) * .05;
      auto& p = pts[(size_t)std::floor(t * (pts.size() - 1))];
      for (int y = (int)std::floor(p[1] - wd - 3); y <= p[1] + wd + 3; y++)
        for (int x = (int)std::floor(p[0] - wd - 3); x <= p[0] + wd + 3; x++) {
          if (x < 0 || y < 0 || x >= W || y >= H) continue;
          int i = y * W + x;
          if (ter[i] == TT && jsHypot(x + .5 - p[0], y + .5 - p[1]) < wd + 2.6) ter[i] = TT == 1 ? 2 : 0;
        }
    }
  };
  auto ridge = [&](double ax, double ay, double bx, double by, double wd) { TT = 4; river(ax, ay, bx, by, wd); TT = 1; };

  // --- the land itself, map by map ---
  if (type == "rivers") {
    if (np <= 2 || rnd() < .5) {
      bool a = rnd() < .5;
      if (a) { double y0 = W * (.3 + rnd() * .4); double y1 = W * (.3 + rnd() * .4); river(-2, y0, W + 2, y1, 2.2); }
      else { double x0 = W * (.3 + rnd() * .4); double x1 = W * (.3 + rnd() * .4); river(x0, -2, x1, W + 2, 2.2); }
    } else { river(-2, W * .5, W + 2, W * .5, 2); river(W * .5, -2, W * .5, W + 2, 2); }
  } else if (type == "lakes") {
    blobW(C, C, W * .15, 6);
    for (int k = 0; k < 3; k++) { double a = rnd() * 6.28, r = W * .3; double rr = 3 + rnd() * 2; blobW(C + std::cos(a) * r, C + std::sin(a) * r, rr, 3); }
  } else if (type == "coast" || type == "nordic") {
    int side = ri(4);
    double depth = W * (type == "nordic" ? .14 : .2);
    for (int y = 0; y < H; y++)
      for (int x = 0; x < W; x++) {
        int vv[4] = {x, y, W - 1 - x, H - 1 - y};
        double v = vv[side];
        double lim = depth + (n1(x / 8.0, y / 8.0) - .5) * W * .12 +
                     (type == "nordic" ? std::sin((side % 2 ? x : y) / (double)W * 18) * W * .05 : 0);
        if (v < lim) ter[y * W + x] = 1;
      }
    if (type == "nordic")
      for (int k = 0; k < 3; k++) { double x = W * (.25 + rnd() * .5); double y = H * (.25 + rnd() * .5); double r = 2.5 + rnd() * 2; blobW(x, y, r, 3); }
  } else if (type == "mediterranean") {
    blobW(C, C, W * .2, 12);
    for (int k = 0; k < 2; k++) { double x = C + (rnd() - .5) * W * .12; double y = C + (rnd() - .5) * W * .12; double r = 2 + rnd() * 2; blobT(x, y, r, 2, 0); }
  } else if (type == "islands" || type == "fourcorners") {
    for (int i = 0; i < N; i++) ter[i] = 1;
    if (type == "fourcorners") for (auto& f : FC) blobT(W * f[0], H * f[1], W * .24, 7, 0);
  } else if (type == "marsh") {
    for (int k = 0; k < (int)jsRound(W * W / 700.0); k++) { double x = W * (.06 + rnd() * .88); double y = H * (.06 + rnd() * .88); double r = 1.5 + rnd() * 3.5; blobT(x, y, r, 3, 2); }
    for (int k = 0; k < (int)jsRound(W * W / 2200.0); k++) { double x = W * (.1 + rnd() * .8); double y = H * (.1 + rnd() * .8); double r = 2 + rnd() * 2.5; blobW(x, y, r, 3); }
  } else if (type == "canyon") {
    for (int k = 0; k < (int)jsRound(W * W / 500.0); k++) { double x = W * (.04 + rnd() * .92); double y = H * (.04 + rnd() * .92); double r = 2.5 + rnd() * 4.5; blobT(x, y, r, 6, 4); }
    for (int k = 0; k < 2; k++) { double x = W * (.25 + rnd() * .5); double y = H * (.25 + rnd() * .5); double r = 2 + rnd() * 1.5; blobW(x, y, r, 2); }
  } else if (type == "alpine") {
    for (int y = 0; y < H; y++)
      for (int x = 0; x < W; x++) {
        double d = jsHypot(x - C, y - C) / (W * .5) + (n1(x / 7.0, y / 7.0) - .5) * .35;
        if (d > .93) ter[y * W + x] = 4;
      }
    for (int k = 0; k < (int)jsRound(W * W / 2500.0); k++) { double x = W * (.12 + rnd() * .76); double y = H * (.12 + rnd() * .76); double r = 1.5 + rnd() * 2; blobT(x, y, r, 4, 4); }
    { double r = 3 + rnd() * 2; blobW(C, C, r, 3); }
  } else if (type == "jungle") {
    { double y0 = W * (.25 + rnd() * .5); double y1 = W * (.25 + rnd() * .5); river(-2, y0, W + 2, y1, 1.8); }
    if (rnd() < .6) { double x0 = W * (.25 + rnd() * .5); double x1 = W * (.25 + rnd() * .5); river(x0, -2, x1, W + 2, 1.6); }
    for (int k = 0; k < (int)jsRound(W * W / 5000.0); k++) { double x = W * (.12 + rnd() * .76); double y = H * (.12 + rnd() * .76); double r = 2 + rnd() * 2; blobW(x, y, r, 3); }
  } else if (type == "frozen") {
    for (int k = 0; k < (int)jsRound(W * W / 1500.0); k++) { double x = W * (.08 + rnd() * .84); double y = H * (.08 + rnd() * .84); double r = 2.5 + rnd() * 4.5; blobW(x, y, r, 4); }
  } else if (type == "volcano") {
    blobT(C, C, std::max(4.0, W * .055), 2, 4);
    for (int k = 0; k < 2; k++) { double a = rnd() * 6.28; double r = 2.5 + rnd() * 2; blobW(C + std::cos(a) * W * .3, C + std::sin(a) * W * .3, r, 3); }
  } else if (type == "steppe") {
    for (int k = 0; k < 2; k++) { double x = W * (.2 + rnd() * .6); double y = H * (.2 + rnd() * .6); double r = 2.5 + rnd() * 2; blobW(x, y, r, 3); }
  } else if (type == "desert") {
    for (int k = 0; k < (int)jsRound(W * W / 2600.0); k++) { double x = W * (.12 + rnd() * .76); double y = H * (.12 + rnd() * .76); double r = 2.2 + rnd() * 2.8; blobW(x, y, r, 3); }
  } else {
    int n = type == "highlands" ? 2 : (int)jsRound(W * W / 3000.0);
    for (int k = 0; k < n; k++) { double x = W * (.12 + rnd() * .76); double y = H * (.12 + rnd() * .76); double r = 2.5 + rnd() * 2.5; blobW(x, y, r, 3); }
  }
  if (WS > 1 && type != "islands" && type != "fourcorners")
    for (int k = 0; k < (int)jsRound(W * W / 3500.0); k++) {
      double px = W * (.1 + rnd() * .8), py = H * (.1 + rnd() * .8);
      if (type == "volcano" && jsHypot(px - C, py - C) < W * .055 + 7) continue;
      double r = 1.6 + rnd() * 1.8;
      blobW(px, py, r, 3);
    }

  // --- start positions spread around the map, nudged onto dry land ---
  std::vector<Start> starts;
  double off = rnd() * 6.28;
  double rad = W * (type == "alpine" ? .28 : type == "mediterranean" ? .36 : np <= 2 ? .34 : .33);
  if (type == "fourcorners") {
    std::vector<int> ord = np == 2 ? std::vector<int>{0, 1} : std::vector<int>{0, 2, 1, 3};
    for (int k = 0; k < np; k++) { auto& c = FC[ord[k]]; starts.push_back({(int)jsRound(W * c[0] - 2), (int)jsRound(H * c[1] - 2)}); }
  } else
    for (int k = 0; k < np; k++) {
      double a = off + (double)k / np * M_PI * 2;
      double bx = C + std::cos(a) * rad - 2, by = C + std::sin(a) * rad - 2;
      bool have = false; Start best{0, 0}; double bs = 1e9;
      for (int r = 0; r < W * .3 && !have; r += 1)
        for (int j = 0; j < 24; j++) {
          double aa = j / 24.0 * 6.28;
          int x = (int)jsRound(bx + std::cos(aa) * r), y = (int)jsRound(by + std::sin(aa) * r);
          if (x < 10 || y < 10 || x > W - 14 || y > H - 14) continue;
          bool ok = true;
          for (int yy = y - 7; yy < y + 11 && ok; yy++)
            for (int xx = x - 7; xx < x + 11; xx++)
              if (xx < 0 || yy < 0 || xx >= W || yy >= H || ter[yy * W + xx] == 1 || ter[yy * W + xx] == 4) { ok = false; break; }
          if (ok) {
            bool farEnough = true;
            for (auto& s : starts) if (!(jsHypot(s[0] - x, s[1] - y) > W * .3)) { farEnough = false; break; }
            if (farEnough) { double sc = r; if (sc < bs) { bs = sc; best = {x, y}; have = true; } }
          }
        }
      if (!have) {
        best = {(int)jsRound(std::clamp(bx, 10.0, W - 14.0)), (int)jsRound(std::clamp(by, 10.0, H - 14.0))};
        for (int yy = best[1] - 6; yy < best[1] + 10; yy++)
          for (int xx = best[0] - 6; xx < best[0] + 10; xx++)
            if (xx >= 0 && yy >= 0 && xx < W && yy < H) ter[yy * W + xx] = 0;
      }
      starts.push_back(best);
    }
  if (type == "islands") {
    double r0 = W * (np <= 2 ? .2 : np == 3 ? .17 : .15);
    for (auto& s : starts) blobT(s[0] + 2, s[1] + 2, r0, 8, 0);
    for (size_t k = 0; k < starts.size() && starts.size() > 1; k++) {
      auto& a = starts[k]; auto& b = starts[(k + 1) % starts.size()];
      if (starts.size() == 2 && k == 1) break;
      double L = jsHypot(b[0] - a[0], b[1] - a[1]);
      for (double t = 0; t <= L; t += .5) {
        double px = a[0] + 2 + (b[0] - a[0]) * t / L, py = a[1] + 2 + (b[1] - a[1]) * t / L + std::sin(t / L * M_PI) * W * .04;
        for (int y = (int)std::floor(py - 2); y <= py + 2; y++)
          for (int x = (int)std::floor(px - 2); x <= px + 2; x++)
            if (x >= 0 && y >= 0 && x < W && y < H && ter[y * W + x] == 1 && jsHypot(x + .5 - px, y + .5 - py) < 2.2) ter[y * W + x] = 2;
      }
    }
    for (int k = 0; k < std::max(2, np); k++) { double a = rnd() * 6.28; double r = 3 + rnd() * 2; blobT(C + std::cos(a) * W * .08, C + std::sin(a) * W * .08, r, 3, 0); }
  }
  auto nearStart = [&](double x, double y, double r) {
    for (auto& s : starts) if (jsHypot(x - (s[0] + 2), y - (s[1] + 2)) < r) return true;
    return false;
  };

  // --- height levels and cliffs ---
  {
    static const std::map<std::string, double> AMP = {{"highlands", 1.15}, {"alpine", 1.1}, {"mountainpass", 1}, {"canyon", .95},
        {"mainland", .7}, {"desert", .65}, {"steppe", .6}, {"fortress", .6}, {"goldrush", .6}, {"volcano", .6}, {"jungle", .5},
        {"frozen", .5}, {"rivers", .55}, {"lakes", .55}, {"blackforest", .6}, {"nordic", .6}, {"coast", .45},
        {"mediterranean", .45}, {"islands", .35}, {"marsh", 0}};
    double A = lookup(AMP, type, .5);
    Noise h1(seed + 101), h2(seed + 113);
    for (int y = 0; y < H; y++)
      for (int x = 0; x < W; x++) {
        int i = y * W + x;
        if (ter[i] == 1 || ter[i] == 2 || ter[i] == 3) { elevL[i] = 0; continue; }
        double v = h1(x / 26.0 + 40, y / 26.0 + 40) * .75 + h2(x / 10.0, y / 10.0) * .25;
        elevL[i] = (uint8_t)std::max(0.0, std::min(2.0, std::floor((v - .42) * A * 6.5)));
      }
    for (auto& s : starts) {
      uint8_t L = elevL[(s[1] + 2) * W + s[0] + 2];
      for (int y = std::max(0, s[1] - 9); y < std::min(H, s[1] + 13); y++)
        for (int x = std::max(0, s[0] - 9); x < std::min(W, s[0] + 13); x++) {
          int i = y * W + x;
          if (ter[i] != 1 && ter[i] != 2 && ter[i] != 3 && jsHypot(x - s[0] - 2, y - s[1] - 2) < 11) elevL[i] = L;
        }
    }
    if (type == "highlands" || type == "alpine" || type == "canyon" || type == "mountainpass" || type == "mainland" || type == "desert") {
      Noise cn(seed + 127);
      double lim = type == "mainland" || type == "desert" ? .66 : .56;
      for (int y = 2; y < H - 2; y++)
        for (int x = 2; x < W - 2; x++) {
          int i = y * W + x;
          if (ter[i] != 0 || !elevL[i]) continue;
          bool edge = false;
          for (int k = 0; k < 4; k++) { int j = (y + DY[k]) * W + x + DX[k]; if (elevL[j] < elevL[i] && ter[j] != 1) edge = true; }
          if (!edge || cn(x / 6.0, y / 6.0) < lim) continue;
          bool ns = false;
          for (auto& s : starts) if (jsHypot(x - s[0] - 2, y - s[1] - 2) < 14) { ns = true; break; }
          if (ns) continue;
          ter[i] = 4; cliffM[i] = 1; resT[i] = 0; w.resA[i] = 0; w.block[i] = 0;
        }
    }
  }
  if (type == "mountainpass") {
    std::vector<double> ang;
    for (auto& s : starts) ang.push_back(std::atan2(s[1] + 2 - C, s[0] + 2 - C));
    std::sort(ang.begin(), ang.end());
    std::vector<double> mids;
    for (size_t k = 0; k < ang.size(); k++) { double a = ang[k], b = k + 1 < ang.size() ? ang[k + 1] : ang[0] + 6.283; mids.push_back((a + b) / 2); }
    if (np == 2) { size_t n0 = mids.size(); for (size_t k = 0; k < n0; k++) mids.push_back(mids[k] + .6); }
    for (double a : mids) ridge(C + std::cos(a) * W * .1, C + std::sin(a) * W * .1, C + std::cos(a) * W * .64, C + std::sin(a) * W * .64, 2.6);
    for (int k = 0, g = 0; k < (int)jsRound(W * W / 3000.0) && g < 400; g++) {
      double x = W * (.08 + rnd() * .84), y = H * (.08 + rnd() * .84);
      if (nearStart(x, y, 15)) continue;
      double r = 1.5 + rnd() * 2.5; blobT(x, y, r, 4, 4); k++;
    }
    for (auto& s : starts)
      for (int y = s[1] - 9; y < s[1] + 13; y++)
        for (int x = s[0] - 9; x < s[0] + 13; x++)
          if (x >= 0 && y >= 0 && x < W && y < H && ter[y * W + x] == 4) ter[y * W + x] = 0;
  }

  // --- forests ---
  static const std::map<std::string, double> THR = {{"highlands", .52}, {"desert", .86}, {"nordic", .57}, {"blackforest", .42},
      {"jungle", .36}, {"frozen", .6}, {"steppe", .8}, {"canyon", .9}, {"alpine", .56}, {"marsh", .6}, {"islands", .58}};
  double thr = lookup(THR, type, .62) + (MO.mforest == "open" ? .09 : MO.mforest == "thick" ? -.09 : 0);
  for (int y = 0; y < H; y++)
    for (int x = 0; x < W; x++) {
      int i = y * W + x;
      if (ter[i] == 1 || ter[i] == 4) continue;
      int edge = std::min({x, y, W - 1 - x, H - 1 - y});
      double v = n1(x / 9.0, y / 9.0) * .65 + n2(x / 3.5, y / 3.5) * .35;
      if (edge < 2 || (edge < 4 && v > .45) || (v > thr && !nearStart(x, y, 11))) w.setRes(x, y, 1);
    }
  if (type == "desert")
    for (int y = 0; y < H; y++)
      for (int x = 0; x < W; x++) {
        int i = y * W + x;
        if (ter[i] == 1 || resT[i]) continue;
        bool nw = false;
        for (int k = 0; k < 8 && !nw; k++) { int xx = x + DX[k] * 2, yy = y + DY[k] * 2; if (xx >= 0 && yy >= 0 && xx < W && yy < H && ter[yy * W + xx] == 1) nw = true; }
        if (nw && rnd() < .35 && !nearStart(x, y, 9)) w.setRes(x, y, 1);
      }

  // --- resources and game ---
  // blob: grow a patch of resource t from (cx,cy); coordinates may be fractional
  // (as in JavaScript, a fractional tile index writes nothing but still counts).
  auto blob = [&](int t, double cx, double cy, int count, double avoid = 4.5) {
    std::vector<std::array<double, 2>> q{{cx, cy}};
    int c = 0, g = 0;
    while (!q.empty() && c < count && g++ < 500) {
      int k = ri((int)q.size());
      auto p = q[k]; q.erase(q.begin() + k);
      double x = p[0], y = p[1];
      if (x < 2 || y < 2 || x >= W - 2 || y >= H - 2) continue;
      bool whole = x == std::floor(x) && y == std::floor(y);
      if (whole) {
        int i = (int)y * W + (int)x;
        if (ter[i] == 1 || (resT[i] && resT[i] != 1)) continue;
        if (nearStart(x, y, avoid)) continue;
        if (resT[i] == 1) w.clearRes(i);
        if (w.setRes((int)x, (int)y, t)) c++;
      } else {
        if (nearStart(x, y, avoid)) continue;
        if (!(x < 1 || y < 1 || x >= W - 1 || y >= H - 1)) c++;
      }
      q.push_back({x + 1, y}); q.push_back({x - 1, y}); q.push_back({x, y + 1}); q.push_back({x, y - 1});
    }
    return c;
  };
  auto around = [&](const Start& s, double d) -> std::array<double, 2> {
    for (int tries = 0; tries < 30; tries++) {
      double a = rnd() * M_PI * 2;
      int x = (int)jsRound(s[0] + 2 + std::cos(a) * d), y = (int)jsRound(s[1] + 2 + std::sin(a) * d);
      if (x > 3 && y > 3 && x < W - 4 && y < H - 4 && ter[y * W + x] != 1 && ter[y * W + x] != 4) return {(double)x, (double)y};
    }
    return {(double)s[0] + 2, s[1] + 2 + d};
  };
  auto herd = [&](const std::string& at, double x, double y, int n) {
    for (int k = 0; k < n; k++) {
      double ax = x + (rnd() - .5) * 3; double ay = y + (rnd() - .5) * 3;
      if (w.passLand((int)std::floor(ax), (int)std::floor(ay))) w.animals.push_back({at, ax, ay});
    }
  };
  static const std::map<std::string, double> RICH = {{"desert", 1.4}, {"highlands", 1.2}, {"steppe", 1.5}, {"alpine", 1.3}, {"canyon", 1.3}};
  double rich = lookup(RICH, type, 1) * (MO.mres == "sparse" ? .6 : MO.mres == "rich" ? 1.5 : 1);
  for (auto& s : starts) { auto q = around(s, 14); blob(6, q[0], q[1], 5); }
  if (W >= 96) blob(6, W >> 1, (H >> 1) - 4, 6, 6);
  for (auto& s : starts) {
    auto p = around(s, 7); blob(4, p[0], p[1], 7);
    p = around(s, 10); blob(2, p[0], p[1], 7);
    p = around(s, 17); blob(2, p[0], p[1], 6, 8);
    p = around(s, 11); blob(3, p[0], p[1], 6);
    p = around(s, 18); blob(3, p[0], p[1], 5, 8);
    p = around(s, 12);
    for (int k = 0; k < 40; k++) {
      int dx = ri(9); int dy = ri(9);
      double x = p[0] + dx - 4, y = p[1] + dy - 4;
      if (x > 1 && y > 1 && x < W - 2 && y < H - 2 && !resT[(int)y * W + (int)x] && !nearStart(x, y, 8)) w.setRes((int)x, (int)y, 1);
    }
    p = around(s, 5.5); herd("sheep", p[0], p[1], 4);
    p = around(s, 14); herd("deer", p[0], p[1], 5);
    p = around(s, 16); herd("boar", p[0], p[1], 1);
  }
  const int area = W * H;
  auto farOff = [&](double x, double y) { return !nearStart(x, y, 16); };
  auto scatter = [&](int n, const std::function<void(int, int)>& f) {
    int k = 0, g = 0;
    while (k < n && g++ < n * 40) {
      int x = 4 + ri(W - 8); int y = 4 + ri(H - 8);
      if (ter[y * W + x] == 1 || ter[y * W + x] == 4 || !farOff(x, y)) continue;
      f(x, y); k++;
    }
  };
  scatter((int)jsRound(area / 1700.0 * rich), [&](int x, int y) { blob(2, x, y, 4 + ri(4)); });
  scatter((int)jsRound(area / 2100.0 * rich), [&](int x, int y) { blob(3, x, y, 4 + ri(3)); });
  scatter((int)jsRound(area / (type == "frozen" ? 9000.0 : 3200.0)), [&](int x, int y) { blob(4, x, y, 5 + ri(3)); });
  scatter((int)jsRound(area / 1500.0), [&](int x, int y) {
    std::string t = type == "nordic" || type == "frozen" ? "deer" : rnd() < .25 ? "sheep" : "deer";
    herd(t, x, y, 3 + ri(4));
  });
  scatter((int)jsRound(area / 3800.0), [&](int x, int y) { herd("boar", x, y, 1 + ri(2)); });
  if (type == "steppe")
    scatter((int)jsRound(area / 1200.0), [&](int x, int y) { std::string t = rnd() < .5 ? "sheep" : "deer"; herd(t, x, y, 4 + ri(4)); });

  // m2topup (p5b_maps2.js): every town gets enough gold, stone, berries and wood nearby
  for (auto& s : starts) {
    int cx = s[0] + 2, cy = s[1] + 2;
    int n[7] = {0, 0, 0, 0, 0, 0, 0};
    for (int y = cy - 16; y <= cy + 16; y++)
      for (int x = cx - 16; x <= cx + 16; x++) {
        if (x < 2 || y < 2 || x >= W - 2 || y >= H - 2 || jsHypot(x - cx, y - cy) > 16) continue;
        int t = resT[y * W + x];
        if (t > 0 && t < 7) n[t]++;
      }
    static const int NEED[4][3] = {{2, 7, 9}, {3, 6, 8}, {4, 7, 8}, {1, 48, 40}};
    for (auto& nd : NEED) {
      int t = nd[0], mn = nd[1], c = nd[2];
      if (n[t] >= mn) continue;
      bool done = false;
      for (int tr = 0; tr < 60 && !done; tr++) {
        double a = rnd() * 6.283; double r = 8 + rnd() * 6;
        int x = (int)jsRound(cx + std::cos(a) * r), y = (int)jsRound(cy + std::sin(a) * r);
        if (x < 3 || y < 3 || x >= W - 3 || y >= H - 3) continue;
        bool ok = true;
        for (int dy = -1; dy <= 1 && ok; dy++)
          for (int dx = -1; dx <= 1; dx++) { int i = (y + dy) * W + x + dx; if (ter[i] != 0 || (resT[i] && resT[i] != 1)) { ok = false; break; } }
        if (ok) {
          int got = blob(t, x, y, c, 5);
          int m = 0;
          for (int yy = cy - 16; yy <= cy + 16; yy++)
            for (int xx = cx - 16; xx <= cx + 16; xx++)
              if (xx >= 2 && yy >= 2 && xx < W - 2 && yy < H - 2 && jsHypot(xx - cx, yy - cy) <= 16 && resT[yy * W + xx] == t) m++;
          n[t] = m;
          if (got >= 3 && n[t] >= mn) done = true;
        }
      }
    }
  }

  if (type == "frozen") {
    scatter((int)jsRound(area / 1300.0), [&](int x, int y) { herd("deer", x, y, 4 + ri(4)); });
    scatter((int)jsRound(area / 3000.0), [&](int x, int y) { herd("boar", x, y, 1 + ri(2)); });
  }
  if (type == "jungle")
    scatter((int)jsRound(area / 1500.0), [&](int x, int y) {
      double r = 3 + rnd() * 1.2;
      for (int yy = (int)std::floor(y - r); yy <= y + r; yy++)
        for (int xx = (int)std::floor(x - r); xx <= x + r; xx++) {
          if (xx < 2 || yy < 2 || xx >= W - 2 || yy >= H - 2 || jsHypot(xx - x, yy - y) > r) continue;
          int i = yy * W + xx;
          if (resT[i] == 1) w.clearRes(i);
        }
      int t = rnd() < .6 ? 2 : 3;
      blob(t, x, y, 7 + ri(5));
      if (rnd() < .5) herd("boar", x + 2, y + 1, 1 + ri(2));
    });
  if (type == "volcano") {
    double r0 = std::max(4.0, W * .055) + 4;
    double o0 = rnd() * 6.28;
    for (int k = 0; k < 6; k++) {
      double a = o0 + k / 6.0 * 6.28;
      blob(k % 3 == 0 ? 2 : k % 3 == 1 ? 3 : 6, jsRound(C + std::cos(a) * r0), jsRound(C + std::sin(a) * r0), k % 3 == 2 ? 7 : 18, 3);
    }
  }
  if (type == "goldrush") {
    blob(2, C, C, 70, 4);
    for (int k = 0; k < 4; k++) { double a = rnd() * 6.28; blob(2, jsRound(C + std::cos(a) * 7), jsRound(C + std::sin(a) * 7), 18, 4); }
    blob(3, jsRound(C + 5), jsRound(C - 6), 14);
  }
  if (type == "alpine" || type == "canyon" || type == "mountainpass")
    scatter((int)jsRound(area / 2600.0), [&](int x, int y) { blob(3, x, y, 5 + ri(4)); });

  // trails cut through forest and rock from each town to the middle
  if (type == "blackforest" || type == "jungle" || type == "mountainpass" || type == "canyon" || type == "alpine" ||
      type == "highlands" || type == "mainland" || type == "desert") {
    auto cut = [&](double ax, double ay, double bx, double by, double wd) {
      double L = jsHypot(bx - ax, by - ay), ph = rnd() * 9;
      for (double k = 0; k <= L; k += .5) {
        double t = k / L;
        double wob = std::sin(t * 5 + ph) * 3;
        double px = ax + (bx - ax) * t - (by - ay) / L * wob, py = ay + (by - ay) * t + (bx - ax) / L * wob;
        for (int y = (int)std::floor(py - wd); y <= py + wd; y++)
          for (int x = (int)std::floor(px - wd); x <= px + wd; x++) {
            if (x < 1 || y < 1 || x >= W - 1 || y >= H - 1) continue;
            int i = y * W + x;
            if (ter[i] == 4) ter[i] = 0;
            if (type == "jungle" && ter[i] == 1) ter[i] = 2;
            if (resT[i] == 1) w.clearRes(i);
          }
      }
    };
    for (auto& s : starts) cut(s[0] + 2, s[1] + 2, C, C, type == "blackforest" ? 1.6 : 1.3);
    for (size_t k = 0; k < starts.size(); k++) {
      auto& a = starts[k]; auto& b = starts[(k + 1) % starts.size()];
      if (starts.size() > 1 && (type == "blackforest" || type == "alpine" || type == "jungle")) cut(a[0] + 2, a[1] + 2, b[0] + 2, b[1] + 2, 1.2);
    }
  }
  // fish in open water
  for (int y = 1; y < H - 1; y++)
    for (int x = 1; x < W - 1; x++) {
      int i = y * W + x;
      if (ter[i] != 1 || rnd() > .03) continue;
      bool ok = true; int wn = 0;
      for (int k = 0; k < 8; k++) { int j = (y + DY[k]) * W + x + DX[k]; if (resT[j] == 5) ok = false; if (ter[j] == 1) wn++; }
      if (ok && wn >= 6) w.setRes(x, y, 5);
    }
  // clear the town centre's own ground
  for (auto& s : starts)
    for (int y = s[1] - 1; y < s[1] + 5; y++)
      for (int x = s[0] - 1; x < s[0] + 5; x++)
        if (x >= 0 && y >= 0 && x < W && y < H) { int i = y * W + x; w.clearRes(i); ter[i] = 0; }
  // tree looks, and sand along every shore
  for (int i = 0; i < N; i++) {
    if (resT[i] == 1) {
      uint32_t h = (uint32_t)((uint64_t)i * 2654435761ull);
      int32_t hs = (int32_t)h;
      int v = type == "jungle" ? (h % 4 ? 12 + (hs >> 3) % 3 : 6 + (int)(h % 3)) : w.biome == "desert" ? 6 + (int)(h % 3) : w.biome == "snow" ? 9 + (int)(h % 3) : (int)(h % 6);
      w.treeK[i] = (uint8_t)v;
    }
    if (ter[i] == 0) {
      int x = i % W, y = i / W;
      for (int k = 0; k < 4; k++) { int xx = x + DX[k], yy = y + DY[k]; if (xx >= 0 && yy >= 0 && xx < W && yy < H && ter[yy * W + xx] == 1) { ter[i] = 3; break; } }
    }
  }
  if (type == "fourcorners") {
    for (int i = 0; i < N; i++) if (ter[i] == 2) ter[i] = 1;
    std::vector<std::array<int, 2>> used;
    for (auto& s : starts) used.push_back({s[0] + 2, s[1] + 2});
    for (auto& f : FC) {
      double fx = f[0], fy = f[1], cx = W * fx, cy = H * fy;
      double tx = jsRound(cx + (fx < .5 ? -1 : 1) * W * .07), ty = jsRound(cy + (fy < .5 ? -1 : 1) * H * .07);
      blob(2, tx, ty, 8, 0);
      blob(3, tx + (fx < .5 ? 3 : -3), ty - (fy < .5 ? -3 : 3), 7, 0);
      bool taken = false;
      for (auto& u : used) if (jsHypot(u[0] - cx, u[1] - cy) < 10) taken = true;
      if (!taken) {
        blob(4, jsRound(cx + 3), jsRound(cy - 3), 7, 0); blob(2, jsRound(cx - 4), jsRound(cy + 3), 7, 0); blob(3, jsRound(cx + 4), jsRound(cy + 4), 6, 0);
        herd("sheep", cx - 3, cy - 3, 4); herd("deer", cx + 5, cy - 5, 4);
      }
    }
  }
  // animals that ended up in water, on rock or on a blocked tile are dropped
  std::vector<AnimalSpawn> keep;
  for (auto& a : w.animals) {
    int i = toInt32(a.y) * W + toInt32(a.x);
    if (ter[i] == 1 || ter[i] == 4 || w.block[i]) continue;
    keep.push_back(a);
  }
  w.animals.swap(keep);
  return starts;
}

}  // namespace botc
