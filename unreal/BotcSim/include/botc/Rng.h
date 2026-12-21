#pragma once
#include <cstdint>
#include <cmath>

namespace botc {

// The browser game's random numbers: mulberry32, exactly as in p1_data.js
//   function mulberry(a){return function(){a|=0;a=a+0x6D2B79F5|0;
//     let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;
//     return((t^t>>>14)>>>0)/4294967296}}
class Rng {
 public:
  explicit Rng(int32_t seed = 0) : a_(static_cast<uint32_t>(seed)) {}
  double next() {
    a_ = a_ + 0x6D2B79F5u;
    uint32_t t = (a_ ^ (a_ >> 15)) * (1u | a_);
    t = (t + (t ^ (t >> 7)) * (61u | t)) ^ t;
    return static_cast<double>(t ^ (t >> 14)) / 4294967296.0;
  }
  double operator()() { return next(); }
  // ri(n): Math.floor(rnd()*n)
  int ri(int n) { return static_cast<int>(std::floor(next() * n)); }

 private:
  uint32_t a_;
};

}  // namespace botc
