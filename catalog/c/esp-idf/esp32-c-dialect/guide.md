# C dialect and standard library on ESP32

## ESP-IDF 6.1.1 · ESP32

On ESP32, ESP-IDF 6.1.1 defaults to the GNU dialect of C23 (--std=gnu23).

The default C library is Picolibc, with Newlib available through CONFIG_LIBC_NEWLIB.

WG14 records the adoption of C23 as ISO/IEC 9899 in 2024.

[ESP-IDF 6.1.1 C dialect and C library options for ESP32](https://docs.espressif.com/projects/esp-idf/en/v6.1.1/esp32/api-guides/c.html)

## Official updates

- 2026-11-16 · [C in ESP-IDF 6.1.1](https://github.com/espressif/esp-idf/releases/tag/v6.1.1) · Documentation — For ESP32, the documented default is GNU C23 (--std=gnu23). [Details](https://docs.espressif.com/projects/esp-idf/en/v6.1.1/esp32/api-guides/c.html)

## Explore this guide

[Changes](esp32-c-dialect-changes.md) · [Official sources](esp32-c-dialect-sources.md) · [Documentary evidence](esp32-c-dialect-verification.md) · [History](esp32-c-dialect-history.md)

[Browse this area](../README.md)
