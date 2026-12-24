# NVS keys, namespaces and commits on ESP32

## ESP-IDF 6.1.1 · ESP32

The NVS library stores key-value pairs in flash memory.

A handle identifies a partition and a namespace, so different namespaces can use the same key.

After a value is set, nvs_commit() ensures that pending changes reach non-volatile storage.

[ESP-IDF 6.1.1 · Flash storage and namespaces on ESP32](https://docs.espressif.com/projects/esp-idf/en/v6.1.1/esp32/api-reference/storage/nvs_flash.html)

## Official updates

- 2026-11-16 · [NVS in ESP-IDF 6.1.1](https://github.com/espressif/esp-idf/releases/tag/v6.1.1) · Documentation — On ESP32, nvs_commit() makes pending values persistent after a write. [Details](https://docs.espressif.com/projects/esp-idf/en/v6.1.1/esp32/api-reference/storage/nvs_flash.html)

## Explore this guide

[Changes](flash-storage-changes.md) · [Official sources](flash-storage-sources.md) · [Documentary evidence](flash-storage-verification.md) · [History](flash-storage-history.md)

[Browse this area](../README.md)
