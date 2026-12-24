# Kconfig option visibility and generated names

## ESP-IDF 6.1.1 · ESP32

In ESP-IDF 6.1.1 for ESP32, dependencies between Kconfig options can hide entries in menuconfig.

Kconfig adds the CONFIG_ prefix to option names in sdkconfig and sdkconfig.h.

For example, selecting ENABLE_FOO produces CONFIG_ENABLE_FOO in both files.

[ESP-IDF 6.1.1 Kconfig options and generated names for ESP32](https://docs.espressif.com/projects/esp-idf/en/v6.1.1/esp32/api-reference/kconfig-reference.html)

## Official updates

- 2026-11-30 · [esp-idf-kconfig 3.15.0](https://github.com/espressif/esp-idf-kconfig/releases/tag/v3.15.0) · Stable — The Espressif Kconfig tools can read the parser version from the root Kconfig file.
- 2026-11-16 · [Kconfig in ESP-IDF 6.1.1](https://github.com/espressif/esp-idf/releases/tag/v6.1.1) · Documentation — Generated option names in sdkconfig and sdkconfig.h use the CONFIG_ prefix. [Details](https://docs.espressif.com/projects/esp-idf/en/v6.1.1/esp32/api-reference/kconfig-reference.html)

## Explore this guide

[Changes](kconfig-options-changes.md) · [Official sources](kconfig-options-sources.md) · [Documentary evidence](kconfig-options-verification.md) · [History](kconfig-options-history.md)

[Browse this area](../README.md)
