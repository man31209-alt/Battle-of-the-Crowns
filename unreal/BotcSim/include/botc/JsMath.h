// Battle of the Crowns simulation core. Plain C++17, no Unreal types, so it can be
// built and tested on any machine and dropped into the Unreal module unchanged.
//
// JsMath: the few JavaScript number rules the browser game relies on, reproduced
// exactly, so the same seed gives the same map and the same battle in both games.
#pragma once
#include <cmath>
#include <cstdint>
#include <algorithm>

namespace botc {

// Math.round: halves round up (towards +infinity), unlike std::round.
inline double jsRound(double x) {
  if (!std::isfinite(x)) return x;
  double f = std::floor(x);
  return (x - f >= 0.5) ? f + 1.0 : f;
}

// Math.hypot(a,b) exactly as V8 computes it (scaled, Kahan-summed), which can
// differ from the C library's hypot in the last bit.
inline double jsHypot(double a, double b) {
  a = std::fabs(a); b = std::fabs(b);
  if (std::isinf(a) || std::isinf(b)) return INFINITY;
  if (std::isnan(a) || std::isnan(b)) return NAN;
  double mx = std::max(a, b);
  if (mx == 0) return 0;
  double sum = 0, comp = 0;
  for (double v : {a, b}) {
    double n = v / mx;
    double summand = n * n - comp;
    double pre = sum + summand;
    comp = (pre - sum) - summand;
    sum = pre;
  }
  return std::sqrt(sum) * mx;
}

// x|0 and x>>>0 on a double.
inline int32_t toInt32(double x) {
  if (!std::isfinite(x)) return 0;
  double t = std::trunc(x);
  double m = std::fmod(t, 4294967296.0);
  if (m < 0) m += 4294967296.0;
  uint32_t u = static_cast<uint32_t>(m);
  return static_cast<int32_t>(u);
}
inline uint32_t toUint32(double x) { return static_cast<uint32_t>(toInt32(x)); }

}  // namespace botc
