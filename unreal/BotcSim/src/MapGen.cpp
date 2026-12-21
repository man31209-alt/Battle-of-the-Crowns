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

// MAP2 in p5b_maps2.js: the numbers and flags each add-on map sets (0 = not set).
// Every add-on map sets amp, so it is always used.
struct M2Def {
  const char* name; const char* biome;
  double rad, sep, thr, amp, rich;
  bool sea, cliff, cut, cutN, ford, keepRock;
};
static const M2Def M2DEFS[] = {
    {"delta", "temp", 0, 0, .64, .25, 0, false, false, false, false, false, false},
    {"greatwall", "temp", 0, .26, .63, .35, 0, false, false, false, false, false, false},
    {"crater", "temp", .41, 0, .66, 0, 0, false, false, false, false, false, false},
    {"peninsula", "temp", .37, .28, .6, .3, 0, false, false, false, false, false, false},
    {"plateau", "steppe", .37, 0, .74, .3, 0, false, false, false, false, false, false},
    {"ringroad", "temp", .37, 0, .62, .4, 0, false, false, false, false, false, false},
    {"archipelago", "temp", .34, .3, .6, .2, 0, true, false, false, false, false, false},
    {"lagoon", "temp", .345, .3, .6, .25, 0, false, false, false, false, false, false},
    {"twinrivers", "temp", 0, .26, .62, .3, 0, true, false, false, false, false, false},
    {"oasis", "desert", .33, 0, .975, .5, 1.2, false, true, false, false, false, false},
    {"ruins", "temp", .38, 0, .62, .3, 0, false, false, false, false, false, false},
    {"valley", "temp", 0, .2, .64, .35, 0, false, false, true, true, false, false},
    {"nomans", "temp", 0, .24, .66, .2, 0, false, false, false, false, false, false},
    {"wetland", "temp", 0, 0, .66, 0, 0, false, false, false, false, false, false},
    {"continents", "temp", 0, .22, .6, .4, 0, true, false, false, false, false, false},
    {"maze", "temp", .36, 0, .72, 0, 0, false, false, false, false, false, false},
};
static const M2Def* m2Def(const std::string& t) {
  for (auto& d : M2DEFS) if (t == d.name) return &d;
  return nullptr;
}

const std::vector<std::string>& addonMapTypes() {
  static const std::vector<std::string> T = [] {
    std::vector<std::string> v;
    for (auto& d : M2DEFS) v.push_back(d.name);
    return v;
  }();
  return T;
}

static std::string biomeOf(const std::string& t) {
  if (auto* d = m2Def(t)) return d->biome;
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
  const M2Def* M2 = m2Def(type);
  bool known = M2 != nullptr;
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

  // --- v133 add-on map helpers (p5b_maps2.js) and the state their steps keep on X ---
  auto m2fill = [&](int t) { for (int i = 0; i < N; i++) ter[i] = (uint8_t)t; };
  auto m2set = [&](double xd, double yd, int t, int c = 0) {
    double xf = std::floor(xd), yf = std::floor(yd);
    if (xf < 0 || yf < 0 || xf >= W || yf >= H) return;
    int i = (int)yf * W + (int)xf;
    ter[i] = (uint8_t)t; cliffM[i] = (uint8_t)(t == 4 ? c : 0);
    if (t == 1 || t == 4) { resT[i] = 0; w.resA[i] = 0; w.block[i] = 0; }
  };
  struct Side { int side, j, n; };
  auto m2side = [&](int k, int np_) {
    int nAl = MO.allies;
    auto side = [&](int i) { return nAl ? (i <= nAl ? 0 : 1) : i % 2; };
    Side q{side(k), 0, 0};
    for (int i = 0; i < np_; i++) if (side(i) == q.side) { if (i < k) q.j++; q.n++; }
    return q;
  };
  auto m2spread = [](const Side& q, double a, double b) { return q.n == 1 ? .5 : a + (b - a) * q.j / (q.n - 1); };
  auto m2clearTrees = [&](auto f) {
    for (int y = 1; y < H - 1; y++)
      for (int x = 1; x < W - 1; x++) { int i = y * W + x; if (resT[i] == 1 && f(x, y)) w.clearRes(i); }
  };
  double xPa = 0, xR0 = 0; int xAx = 0;           // X.pa, X.R0, X.ax
  std::vector<double> xRamps;                       // X.ramps
  std::vector<std::array<double, 2>> xGaps, xOa;    // X.gaps, X.oa
  int xCity[3] = {0, 0, 0};                         // X.city
  std::vector<std::array<int, 2>> xBlocks;          // X.blocks
  int mzCell = 0, mzN = 0, mzO = 0;                 // X.mz
  std::vector<uint8_t> mzR, mzD;
  // m2ring: a ring of cliff round the middle with ramps through it
  auto m2ring = [&](double R0, const std::vector<double>& ramps, double wid) {
    for (int y = 0; y < H; y++)
      for (int x = 0; x < W; x++) {
        double dx = x + .5 - C, dy = y + .5 - C, r = jsHypot(dx, dy) + (n1(x / 5.0, y / 5.0) - .5) * 1.6;
        if (r < R0 || r > R0 + 2.4) continue;
        double a = std::atan2(dy, dx);
        bool open = false;
        for (double ra : ramps) {
          double d = std::fmod(std::fabs(a - ra), 6.2832);
          if (d > 3.1416) d = 6.2832 - d;
          if (d * R0 < wid) { open = true; break; }
        }
        if (open) { if (ter[y * W + x] == 4) m2set(x, y, 0); }
        else m2set(x, y, 4, 1);
      }
    xRamps = ramps; xR0 = R0;
  };
  // m2rampClear: open ground round the ramps of a cliff ring
  auto m2rampClear = [&]() {
    m2clearTrees([&](int x, int y) {
      double dx = x + .5 - C, dy = y + .5 - C, r = jsHypot(dx, dy);
      if (std::fabs(r - xR0 - 1) > 7) return false;
      double a = std::atan2(dy, dx);
      for (double ra : xRamps) {
        double d = std::fmod(std::fabs(a - ra), 6.2832);
        if (d > 3.1416) d = 6.2832 - d;
        if (d * xR0 < 3.4) return true;
      }
      return false;
    });
  };

  // --- the land itself, map by map ---
  // MAP2[type].ter(X). Crater and Plateau have no ter step, so like a base map they
  // fall through to the chain below and get the default ponds.
  if (M2 && type != "crater" && type != "plateau") {
    if (type == "delta") {
      for (int y = 0; y < H; y++)
        for (int x = 0; x < W; x++)
          if (y > H * (.86 + (n1(x / 9.0, y / 9.0) - .5) * .07)) ter[y * W + x] = 1;
      double ax = W * (.42 + rnd() * .16), ay = H * .3;
      double sx = ax + (rnd() - .5) * W * .1;
      river(sx, -2, ax, ay, 2.3);
      int n = W > 200 ? 5 : 4;
      for (int k = 0; k < n; k++) river(ax, ay, W * (.08 + .84 * (k + .5) / n), H * .9, 1.7);
    } else if (type == "greatwall") {
      double y0 = H * (.47 + rnd() * .06); double sl = (rnd() - .5) * .1; double ph = rnd() * 9;
      auto wy = [&](double x) { return y0 + (x - C) * sl + std::sin(x / 11 + ph) * 2.5; };
      for (int x = 0; x < W; x++) { double y = wy(x); m2set(x, y, 4, 2); m2set(x, y + 1, 4, 2); }
      int n = 3 + (W > 200 ? 1 : 0) + (W > 260 ? 1 : 0);
      for (int k = 0; k < n; k++) {
        double gx = jsRound(W * (k + .5) / n + (rnd() - .5) * W * .06);
        xGaps.push_back({gx, wy(gx)});
        for (double x = gx - 2; x <= gx + 2; x++) {
          double y = wy(x);
          for (int d = -2; d <= 3; d++) {
            double idx = std::floor(y + d) * W + x;  // a typed array read out of range is undefined
            if (idx >= 0 && idx < N && ter[(size_t)idx] == 4) m2set(x, y + d, 0);
          }
        }
      }
    } else if (type == "peninsula") {
      m2fill(1);
      blobT(C, C, W * .17, 5, 0);
      xPa = rnd() * 6.283;
      for (int k = 0; k < np; k++) {
        double a = xPa + (double)k / np * 6.2832;
        for (double t = .1; t <= .37; t += .008) {
          double hw = t < .2 ? W * .06 : t < .27 ? std::max(5.5, W * .03) : t < .31 ? W * .05 : W * .1;
          blobT(C + std::cos(a) * t * W, C + std::sin(a) * t * W, hw, 2, 0);
        }
      }
    } else if (type == "ringroad") {
      blobT(C, C, W * .2, 6, 4);
    } else if (type == "archipelago") {
      m2fill(1);
      xPa = rnd() * 6.283;
      for (int k = 0; k < np; k++) {
        double a = xPa + (double)k / np * 6.2832;
        blobT(C + std::cos(a) * W * .34, C + std::sin(a) * W * .34, 18.5, 3, 0);
      }
      int n = (int)jsRound(W * W / 640.0);
      for (int k = 0; k < n; k++) { double x = W * (.06 + rnd() * .88); double y = H * (.06 + rnd() * .88); double r = 4 + rnd() * 4.5; blobT(x, y, r, 3, 0); }
    } else if (type == "lagoon") {
      for (int y = 0; y < H; y++)
        for (int x = 0; x < W; x++) {
          double r = jsHypot(x + .5 - C, y + .5 - C) / W + (n1(x / 8.0, y / 8.0) - .5) * .05;
          if (r < .25 || r > .44) ter[y * W + x] = 1;
        }
      blobT(C, C, W * .065, 3, 0);
      xPa = rnd() * 6.283;
      for (int j : {0, std::max(1, np >> 1)}) {
        double a = xPa + (double)j / np * 6.2832;
        for (double t = .2; t <= .5; t += .004)
          for (int d = -1; d <= 1; d++) {
            double xf = std::floor(C + std::cos(a) * t * W - std::sin(a) * d), yf = std::floor(C + std::sin(a) * t * W + std::cos(a) * d);
            if (xf >= 0 && yf >= 0 && xf < W && yf < H) { int i = (int)yf * W + (int)xf; if (ter[i] != 1) ter[i] = 2; }
          }
      }
    } else if (type == "twinrivers") {
      for (double f : {.37, .63}) {
        double y0 = H * f, ph = rnd() * 9;
        for (double x = -3; x < W + 3; x += .5) blobW(x, y0 + std::sin(x / 17 + ph) * W * .025, 2.7, 1);
      }
    } else if (type == "oasis") {
      xPa = rnd() * 6.283;
      auto add = [&](double x, double y) { blobW(x, y, 2.7, 2); xOa.push_back({x, y}); };
      for (int k = 0; k < np; k++) {
        double a = xPa + (double)k / np * 6.2832;
        add(C + std::cos(a) * (W * .33 + 13), C + std::sin(a) * (W * .33 + 13));
        double b = a + 3.1416 / np;
        add(C + std::cos(b) * W * .36, C + std::sin(b) * W * .36);
        add(C + std::cos(b) * W * .17, C + std::sin(b) * W * .17);
      }
      add(C, C);
    } else if (type == "ruins") {
      int cs = (int)jsRound(W * .16), st = 9, x0 = (int)jsRound(C - cs), nb = (int)std::floor(2.0 * cs / st);
      xCity[0] = x0; xCity[1] = x0; xCity[2] = nb * st;
      for (int by = 0; by < nb; by++)
        for (int bx = 0; bx < nb; bx++) {
          double mid = (nb - 1) / 2.0;
          if (std::fabs(bx - mid) < 1.1 && std::fabs(by - mid) < 1.1) continue;
          int px = x0 + bx * st + 1, py = x0 + by * st + 1;
          xBlocks.push_back({px, py});
          for (int k = 0; k < 6; k++) {
            const int pr[4][2] = {{px + k, py}, {px + k, py + 5}, {px, py + k}, {px + 5, py + k}};
            for (auto& p : pr) if (rnd() < .7) m2set(p[0], p[1], 4, 2);
          }
          int side = (int)(rnd() * 4); int d = 1 + (int)(rnd() * 4);
          int dq0 = side == 0 ? px + d : side == 1 ? px + d : side == 2 ? px : px + 5;
          int dq1 = side == 0 ? py : side == 1 ? py + 5 : side == 2 ? py + d : py + d;
          m2set(dq0, dq1, 0);
        }
    } else if (type == "valley") {
      for (int y = 0; y < H; y++)
        for (int x = 0; x < W; x++) {
          double d = std::fabs(y + .5 - C) + (n1(x / 10.0, 3.7) - .5) * W * .07;
          if (d > W * .2) m2set(x, y, 4, 0);
        }
    } else if (type == "nomans") {
      int n = (int)jsRound(W * W / 300.0);
      for (int k = 0; k < n; k++) { double x = W * (.4 + rnd() * .2); double y = H * (.04 + rnd() * .92); double r = .9 + rnd() * 1.1; blobT(x, y, r, 1, 2); }
    } else if (type == "wetland") {
      for (int k = 0; k < (int)jsRound(W * W / 430.0); k++) { double x = W * (.05 + rnd() * .9); double y = H * (.05 + rnd() * .9); double r = 2 + rnd() * 4.5; blobT(x, y, r, 3, 2); }
      for (int k = 0; k < (int)jsRound(W * W / 2600.0); k++) { double x = W * (.1 + rnd() * .8); double y = H * (.1 + rnd() * .8); double r = 2 + rnd() * 2.5; blobW(x, y, r, 3); }
    } else if (type == "continents") {
      m2fill(1);
      xAx = rnd() < .5 ? 0 : 1;
      for (double u : {.24, .76})
        for (double v : {.2, .5, .8}) {
          double a = W * (u + (rnd() - .5) * .03), b = H * v;
          if (xAx) blobT(b, a, W * .2, 8, 0); else blobT(a, b, W * .2, 8, 0);
        }
      for (int y = 0; y < H; y++)
        for (int x = 0; x < W; x++) { int m = xAx ? y : x; if (std::fabs(m + .5 - W / 2.0) < W * .045) ter[y * W + x] = 1; }
    } else if (type == "maze") {
      const int cell = 14, n = (W - 8) / cell, o = (W - n * cell) / 2;  // W-8 and W-n*cell are positive: floor == integer division
      mzCell = cell; mzN = n; mzO = o;
      std::vector<uint8_t> seen(n * n, 0), R(n * n, 0), D(n * n, 0);
      int s0 = (int)(rnd() * n); int s1 = (int)(rnd() * n);
      std::vector<int> stack{s0 + s1 * n};
      seen[stack[0]] = 1;
      while (!stack.empty()) {
        int c = stack.back(), cx = c % n, cy = c / n;
        std::vector<int> opt;
        if (cx > 0 && !seen[c - 1]) opt.push_back(0);
        if (cx < n - 1 && !seen[c + 1]) opt.push_back(1);
        if (cy > 0 && !seen[c - n]) opt.push_back(2);
        if (cy < n - 1 && !seen[c + n]) opt.push_back(3);
        if (opt.empty()) { stack.pop_back(); continue; }
        int d = opt[(size_t)(rnd() * opt.size())];
        if (d == 0) { R[c - 1] = 1; seen[c - 1] = 1; stack.push_back(c - 1); }
        else if (d == 1) { R[c] = 1; seen[c + 1] = 1; stack.push_back(c + 1); }
        else if (d == 2) { D[c - n] = 1; seen[c - n] = 1; stack.push_back(c - n); }
        else { D[c] = 1; seen[c + n] = 1; stack.push_back(c + n); }
      }
      for (int c = 0; c < n * n; c++) { if (rnd() < .22) R[c] = 1; if (rnd() < .22) D[c] = 1; }
      for (int cy = 0; cy < n; cy++)
        for (int cx = 0; cx < n; cx++) {
          int c = cy * n + cx, x0 = o + cx * cell, y0 = o + cy * cell;
          if (cx < n - 1)
            for (int k = 0; k < cell; k++) { if (R[c] && k >= 4 && k < 10) continue; m2set(x0 + cell - 1, y0 + k, 4, 2); m2set(x0 + cell, y0 + k, 4, 2); }
          if (cy < n - 1)
            for (int k = 0; k < cell; k++) { if (D[c] && k >= 4 && k < 10) continue; m2set(x0 + k, y0 + cell - 1, 4, 2); m2set(x0 + k, y0 + cell, 4, 2); }
        }
      mzR = R; mzD = D;
      for (int y = 0; y < H; y++)
        for (int x = 0; x < W; x++)
          if (jsHypot(x + .5 - C, y + .5 - C) < W * .1 && ter[y * W + x] == 4) m2set(x, y, 0);
    }
  } else if (type == "rivers") {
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
  if (WS > 1 && !(M2 && M2->sea) && type != "islands" && type != "fourcorners")
    for (int k = 0; k < (int)jsRound(W * W / 3500.0); k++) {
      double px = W * (.1 + rnd() * .8), py = H * (.1 + rnd() * .8);
      if (type == "volcano" && jsHypot(px - C, py - C) < W * .055 + 7) continue;
      double r = 1.6 + rnd() * 1.8;
      blobW(px, py, r, 3);
    }

  // --- start positions spread around the map, nudged onto dry land ---
  std::vector<Start> starts;
  double off = rnd() * 6.28;
  double rad = W * (M2 && M2->rad ? M2->rad : (type == "alpine" ? .28 : type == "mediterranean" ? .36 : np <= 2 ? .34 : .33));
  const double sep = M2 && M2->sep ? M2->sep : .3;
  // MAP2[type].want(k,np,X): where town k would like to be
  auto want = [&](int k, bool& has) -> std::array<double, 2> {
    has = true;
    if (type == "greatwall") { Side q = m2side(k, np); return {W * m2spread(q, .24, .76), H * (q.side ? .8 : .2)}; }
    if (type == "peninsula") { double a = xPa + (double)k / np * 6.2832; return {C + std::cos(a) * W * .37, C + std::sin(a) * W * .37}; }
    if (type == "archipelago") { double a = xPa + (double)k / np * 6.2832; return {C + std::cos(a) * W * .34, C + std::sin(a) * W * .34}; }
    if (type == "lagoon") { double a = xPa + (k + .5) / np * 6.2832; return {C + std::cos(a) * W * .345, C + std::sin(a) * W * .345}; }
    if (type == "twinrivers") { Side q = m2side(k, np); return {W * m2spread(q, .24, .76), H * (q.side ? .85 : .15)}; }
    if (type == "oasis") { double a = xPa + (double)k / np * 6.2832; return {C + std::cos(a) * W * .33, C + std::sin(a) * W * .33}; }
    if (type == "valley") return {W * (np == 1 ? .5 : .13 + .74 * k / (np - 1)), C};
    if (type == "nomans") { Side q = m2side(k, np); return {W * (q.side ? .84 : .16), H * m2spread(q, .22, .78)}; }
    if (type == "continents") {
      Side q = m2side(k, np); double u = q.side ? .76 : .24, v = m2spread(q, .24, .76);
      return xAx ? std::array<double, 2>{W * v, H * u} : std::array<double, 2>{W * u, H * v};
    }
    has = false;
    return {0, 0};
  };
  if (type == "fourcorners") {
    std::vector<int> ord = np == 2 ? std::vector<int>{0, 1} : std::vector<int>{0, 2, 1, 3};
    for (int k = 0; k < np; k++) { auto& c = FC[ord[k]]; starts.push_back({(int)jsRound(W * c[0] - 2), (int)jsRound(H * c[1] - 2)}); }
  } else
    for (int k = 0; k < np; k++) {
      double a = off + (double)k / np * M_PI * 2;
      double bx = C + std::cos(a) * rad - 2, by = C + std::sin(a) * rad - 2;
      if (M2) { bool has; auto q = want(k, has); if (has) { bx = q[0] - 2; by = q[1] - 2; } }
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
            for (auto& s : starts) if (!(jsHypot(s[0] - x, s[1] - y) > W * sep)) { farEnough = false; break; }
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
  // MAP2[type].post(X): once the towns are known
  if (type == "crater") {
    double R0 = W * .27;
    std::vector<double> ang;
    for (auto& s : starts) ang.push_back(std::atan2(s[1] + 2 - C, s[0] + 2 - C));
    size_t n = ang.size();
    std::vector<double> srt = ang;
    std::sort(srt.begin(), srt.end());
    for (size_t k = 0; k < n; k++) { double a = srt[k], b = k + 1 < n ? srt[k + 1] : srt[0] + 6.2832; ang.push_back((a + b) / 2); }
    if (n == 2) { ang.push_back(srt[0] + .9); ang.push_back(srt[1] + .9); }
    m2ring(R0, ang, 3.2);
  } else if (type == "plateau") {
    int n = std::max(3, np);
    std::vector<double> ang;
    for (int k = 0; k < n; k++) ang.push_back(off + (k + .5) / n * 6.2832);
    m2ring(W * .19, ang, 3.2);
  } else if (type == "wetland") {
    for (auto& s : starts)
      for (int y = s[1] - 8; y <= s[1] + 12; y++)
        for (int x = s[0] - 8; x <= s[0] + 12; x++) {
          if (x < 1 || y < 1 || x >= W - 1 || y >= H - 1) continue;
          int i = y * W + x;
          if (ter[i] != 0 && jsHypot(x - s[0] - 2, y - s[1] - 2) < 10.5) ter[i] = 0;
        }
  } else if (type == "maze") {
    for (auto& s : starts)
      for (int y = s[1] - 11; y <= s[1] + 15; y++)
        for (int x = s[0] - 11; x <= s[0] + 15; x++) {
          if (x < 0 || y < 0 || x >= W || y >= H) continue;
          int i = y * W + x;
          if (ter[i] == 4 && cliffM[i] == 2 && jsHypot(x - s[0] - 2, y - s[1] - 2) < 13.5) m2set(x, y, 0);
        }
  }

  // --- height levels and cliffs ---
  {
    static const std::map<std::string, double> AMP = {{"highlands", 1.15}, {"alpine", 1.1}, {"mountainpass", 1}, {"canyon", .95},
        {"mainland", .7}, {"desert", .65}, {"steppe", .6}, {"fortress", .6}, {"goldrush", .6}, {"volcano", .6}, {"jungle", .5},
        {"frozen", .5}, {"rivers", .55}, {"lakes", .55}, {"blackforest", .6}, {"nordic", .6}, {"coast", .45},
        {"mediterranean", .45}, {"islands", .35}, {"marsh", 0}};
    double A = M2 ? M2->amp : lookup(AMP, type, .5);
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
    if (type == "highlands" || type == "alpine" || type == "canyon" || type == "mountainpass" || type == "mainland" || type == "desert" || (M2 && M2->cliff)) {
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
  // MAP2[type].elev(X)
  if (type == "crater" || type == "plateau")
    for (int y = 0; y < H; y++)
      for (int x = 0; x < W; x++) {
        int i = y * W + x;
        if (ter[i] == 1 || ter[i] == 2 || ter[i] == 3) continue;
        bool in = jsHypot(x + .5 - C, y + .5 - C) < xR0 + 1;
        elevL[i] = type == "crater" ? (in ? 0 : 1) : (in ? 2 : std::min<uint8_t>(1, elevL[i]));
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
  double thr = lookup(THR, type, M2 && M2->thr ? M2->thr : .62) + (MO.mforest == "open" ? .09 : MO.mforest == "thick" ? -.09 : 0);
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
  double rich = lookup(RICH, type, M2 && M2->rich ? M2->rich : 1) * (MO.mres == "sparse" ? .6 : MO.mres == "rich" ? 1.5 : 1);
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

  // MAP2[type].res(X): deposits and herds of the add-on maps
  if (type == "delta") {
    scatter((int)jsRound(W * H / 2600.0), [&](int x, int y) { int c = 5 + (int)(rnd() * 3); blob(4, x, y, c); });
  } else if (type == "greatwall") {
    m2clearTrees([&](int x, int y) {
      for (auto& g : xGaps) if (std::fabs(x - g[0]) < 4 && std::fabs(y - g[1]) < 9) return true;
      return false;
    });
  } else if (type == "crater" || type == "plateau") {
    const double R = xR0;
    if (type == "crater") m2clearTrees([&](int x, int y) { return jsHypot(x - C, y - C) < R + 5; });
    m2rampClear();
    blob(2, toInt32(C), toInt32(C), type == "crater" ? 34 : 20, 0);
    const double r0 = type == "crater" ? .3 : .35, r1 = type == "crater" ? .55 : .5;
    auto put = [&](int t, int n, int c) {
      for (int k = 0; k < n; k++) {
        double a = rnd() * 6.283, r = R * (r0 + rnd() * r1);
        blob(t, jsRound(C + std::cos(a) * r), jsRound(C + std::sin(a) * r), c, 0);
      }
    };
    if (type == "crater") {
      put(2, 5, 12); put(3, 5, 11); put(6, 3, 6); put(4, 4, 7);
      for (int k = 0; k < 4; k++) {
        double a = rnd() * 6.283, r = R * (.3 + rnd() * .5);
        herd("deer", C + std::cos(a) * r, C + std::sin(a) * r, 5);
      }
    } else {
      put(2, 4, 12); put(3, 3, 11); put(6, 2, 6);
    }
  } else if (type == "peninsula") {
    // a clear track down the spine of every finger
    m2clearTrees([&](int x, int y) {
      double dx = x + .5 - C, dy = y + .5 - C;
      for (int k = 0; k < np; k++) {
        double a = xPa + (double)k / np * 6.2832, t = dx * std::cos(a) + dy * std::sin(a), p = std::fabs(-dx * std::sin(a) + dy * std::cos(a));
        if (t > 0 && t < W * .37 && p < 1.6) return true;
      }
      return false;
    });
    // and nothing at all may plug a neck
    for (int y = 2; y < H - 2; y++)
      for (int x = 2; x < W - 2; x++) {
        int i = y * W + x;
        if (!resT[i]) continue;
        double dx = x + .5 - C, dy = y + .5 - C;
        for (int k = 0; k < np; k++) {
          double a = xPa + (double)k / np * 6.2832, t = dx * std::cos(a) + dy * std::sin(a), p = std::fabs(-dx * std::sin(a) + dy * std::cos(a));
          if (t >= 0 && t < W * .3 && p < (t > W * .17 ? 2.6 : 1.6)) { w.clearRes(i); break; }
        }
      }
    double a = xPa + 3.1416 / np;
    blob(2, jsRound(C + std::cos(a) * 9), jsRound(C + std::sin(a) * 9), 26, 0);
    blob(3, jsRound(C - std::cos(a) * 9), jsRound(C - std::sin(a) * 9), 14, 0);
  } else if (type == "ringroad") {
    m2clearTrees([&](int x, int y) { return std::fabs(jsHypot(x + .5 - C, y + .5 - C) - W * .2 - 9) < 1.6; });
    double o = rnd() * 6.283;
    for (int k = 0; k < 6; k++) {
      double a = o + k / 6.0 * 6.2832, r = W * .2 + 5;
      blob(k % 2 ? 3 : 2, jsRound(C + std::cos(a) * r), jsRound(C + std::sin(a) * r), 12, 3);
    }
  } else if (type == "archipelago") {
    scatter((int)jsRound(W * H / 1000.0), [&](int x, int y) {
      double r = rnd();
      int t = r < .4 ? 2 : r < .7 ? 3 : r < .85 ? 4 : 6;
      int c = 5 + (int)(rnd() * 4);
      blob(t, x, y, c);
    });
  } else if (type == "lagoon") {
    m2clearTrees([&](int x, int y) { return std::fabs(jsHypot(x + .5 - C, y + .5 - C) - W * .345) < 1.6; });
    blob(2, toInt32(C), toInt32(C), 40, 0);
  } else if (type == "twinrivers") {
    int n = 5 + (int)jsRound(W / 50.0);
    for (int k = 0; k < n; k++) {
      double x = jsRound(W * (.08 + .84 * (k + rnd()) / n)); double y = jsRound(H * (.45 + rnd() * .1));
      blob(k % 3 == 0 ? 3 : k % 3 == 1 ? 2 : 4, x, y, k % 3 == 2 ? 7 : 14, 0);
    }
    for (int k = 0; k < 3; k++) blob(6, jsRound(W * (.2 + .3 * k)), jsRound(H * .5), 6, 0);
  } else if (type == "oasis") {
    for (auto& oo : xOa) {
      double ox = oo[0], oy = oo[1];
      for (int y = (int)std::floor(oy - 8); y <= oy + 8; y++)
        for (int x = (int)std::floor(ox - 8); x <= ox + 8; x++) {
          if (x < 2 || y < 2 || x >= W - 2 || y >= H - 2) continue;
          double d = jsHypot(x + .5 - ox, y + .5 - oy); int i = y * W + x;
          if (d < 3.4 || d > 7.6 || (ter[i] != 0 && ter[i] != 3) || resT[i] || nearStart(x, y, 7) || rnd() > .5) continue;
          w.setRes(x, y, 1);
        }
      blob(4, jsRound(ox + 5), jsRound(oy + 1), 6, 5);
      herd("deer", ox - 5, oy + 4, 4);
    }
  } else if (type == "ruins") {
    const int* c = xCity;
    m2clearTrees([&](int x, int y) { return x >= c[0] - 2 && y >= c[1] - 2 && x < c[0] + c[2] + 2 && y < c[1] + c[2] + 2; });
    blob(2, toInt32(C), toInt32(C), 30, 0);
    for (auto& b : xBlocks)
      if (rnd() < .5) {
        int t = rnd() < .6 ? 2 : 3; int x = b[0] + 2 + (int)(rnd() * 2); int y = b[1] + 2 + (int)(rnd() * 2);
        blob(t, x, y, 5, 0);
      }
  } else if (type == "nomans") {
    m2clearTrees([&](int x, int) { return x > W * .36 && x < W * .64; });
  } else if (type == "maze") {
    const int cell = mzCell, n = mzN, o = mzO;
    m2clearTrees([&](int x, int y) {
      int a = (x - o + cell * 9) % cell, b = (y - o + cell * 9) % cell;
      return a >= cell - 4 || a <= 2 || b >= cell - 4 || b <= 2;
    });
    blob(2, toInt32(C), toInt32(C), 30, 0);
    for (int cy = 0; cy < n; cy++)
      for (int cx = 0; cx < n; cx++) {
        int c = cy * n + cx;
        int open = (cx < n - 1 && mzR[c] ? 1 : 0) + (cx > 0 && mzR[c - 1] ? 1 : 0) + (cy < n - 1 && mzD[c] ? 1 : 0) + (cy > 0 && mzD[c - n] ? 1 : 0);
        if (open != 1) continue;
        int x = o + cx * cell + (cell >> 1), y = o + cy * cell + (cell >> 1);
        if (nearStart(x, y, 16) || jsHypot(x - C, y - C) < W * .12) continue;
        blob(rnd() < .6 ? 2 : 3, x, y, 9, 0);
      }
  }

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
  if ((M2 && M2->cut) || type == "blackforest" || type == "jungle" || type == "mountainpass" || type == "canyon" || type == "alpine" ||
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
            if (ter[i] == 4 && !(M2 && M2->keepRock)) ter[i] = 0;
            if ((type == "jungle" || (M2 && M2->ford)) && ter[i] == 1) ter[i] = 2;
            if (resT[i] == 1) w.clearRes(i);
          }
      }
    };
    for (auto& s : starts) cut(s[0] + 2, s[1] + 2, C, C, type == "blackforest" ? 1.6 : 1.3);
    for (size_t k = 0; k < starts.size(); k++) {
      auto& a = starts[k]; auto& b = starts[(k + 1) % starts.size()];
      if (starts.size() > 1 && (type == "blackforest" || type == "alpine" || type == "jungle" || (M2 && M2->cutN))) cut(a[0] + 2, a[1] + 2, b[0] + 2, b[1] + 2, 1.2);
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
