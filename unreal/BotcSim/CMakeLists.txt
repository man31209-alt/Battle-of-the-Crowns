# The Battle of the Crowns simulation core, built outside Unreal for testing.
# Inside Unreal the same include/ and src/ files are compiled by the game module.
cmake_minimum_required(VERSION 3.16)
project(BotcSim CXX)
set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)
# The same seed must give the same numbers as the browser game: no fused multiply-add,
# no fast-math reordering.
if(MSVC)
  add_compile_options(/fp:precise)
else()
  add_compile_options(-ffp-contract=off -fno-fast-math -Wall -Wextra)
endif()
add_library(botcsim src/MapGen.cpp)
target_include_directories(botcsim PUBLIC include)
add_executable(mapdump tools/mapdump.cpp)
target_link_libraries(mapdump botcsim)
