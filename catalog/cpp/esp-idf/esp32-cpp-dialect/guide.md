# C++ dialect and exceptions on ESP32

## ESP-IDF 6.1.1 · ESP32

For chip targets such as ESP32, ESP-IDF 6.1.1 uses C++26 with GNU extensions (-std=gnu++26) by default.

For Linux targets, ESP-IDF selects the highest language standard supported by the host compiler.

C++ exceptions default to off and can be enabled with CONFIG_COMPILER_CXX_EXCEPTIONS.

[ESP-IDF 6.1.1 C++ dialects and exception settings for ESP32](https://docs.espressif.com/projects/esp-idf/en/v6.1.1/esp32/api-guides/cplusplus.html)

## Official updates

- 2026-11-16 · [C++ in ESP-IDF 6.1.1](https://github.com/espressif/esp-idf/releases/tag/v6.1.1) · Documentation — Chip targets use GNU C++26 (-std=gnu++26) by default. [Details](https://docs.espressif.com/projects/esp-idf/en/v6.1.1/esp32/api-guides/cplusplus.html)

## Explore this guide

[Changes](esp32-cpp-dialect-changes.md) · [Official sources](esp32-cpp-dialect-sources.md) · [Documentary evidence](esp32-cpp-dialect-verification.md) · [History](esp32-cpp-dialect-history.md)

[Browse this area](../README.md)
