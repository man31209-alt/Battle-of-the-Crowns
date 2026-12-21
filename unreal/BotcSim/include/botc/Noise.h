#pragma once
#include <cmath>
#include <cstdint>
#include <vector>
#include "botc/Rng.h"

namespace botc {

// makeNoise(seed) from p5_map.js: a 64x64 grid of random values stored as 32-bit
// floats (Float32Array), read back with smoothstep blending.
class Noise {
 public:
  explicit Noise(int32_t seed) : g_(64 * 64) {
    Rng r(seed);
    for (auto& v : g_) v = static_cast<float>(r.next());
  }
  double operator()(double x, double y) const {
    double xf0 = std::floor(x), yf0 = std::floor(y);
    int32_t xi = static_cast<int32_t>(xf0), yi = static_cast<int32_t>(yf0);
    double xf = x - xf0, yf = y - yf0;
    double a = g_[(yi & 63) * 64 + (xi & 63)], b = g_[(yi & 63) * 64 + ((xi + 1) & 63)];
    double c = g_[((yi + 1) & 63) * 64 + (xi & 63)], d = g_[((yi + 1) & 63) * 64 + ((xi + 1) & 63)];
    double u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
  }

 private:
  std::vector<float> g_;
};

}  // namespace botc
