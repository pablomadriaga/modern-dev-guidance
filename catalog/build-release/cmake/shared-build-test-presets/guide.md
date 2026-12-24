# CMake configure, build, and test presets

CMake reads shared presets from `CMakePresets.json` and user-specific presets from `CMakeUserPresets.json`. Build and test presets can refer to a named configure preset, sharing its generator and configured build directory. For example, a preset named `ci` can supply the names used by `cmake --preset ci`, `cmake --build --preset ci` and `ctest --preset ci`.

Configure presets arrived with schema 1 in **CMake 3.19**. Schema 2, introduced in **3.20**, added build and test presets. Schema 3 in **3.21** added conditions and `toolchainFile`, and schema 4 in **3.23** added `include`. Package and workflow presets arrived with schema 6 in **3.25**. A preset can name a generator and toolchain that must be installed in the execution environment.

In the Windows fixture with CMake 4.3.2 and Ninja, explicit commands and the schema 2 presets produced identical file bytes and both passed CTest. The 3.20 boundary comes from the release notes.

## Official updates

- 2026-12-18 · [CMake 4.5.2](https://github.com/Kitware/CMake/releases/tag/v4.5.2) · Stable — Maintenance changes address regressions or ecosystem updates. Documented interfaces and features are unchanged. [Details](https://cmake.org/cmake/help/v4.5/release/4.5.html)

## Explore this guide

[What changed](shared-build-test-presets-changes.md) · [Official sources](shared-build-test-presets-sources.md) · [Tests and pending checks](shared-build-test-presets-verification.md) · [History](shared-build-test-presets-history.md)

[Browse related tasks in this area](../README.md)
