# FreeRTOS kernel variants in ESP-IDF 6.1.1

## ESP-IDF 6.1.1 · ESP32

The default ESP-IDF FreeRTOS implementation in ESP-IDF 6.1.1 for ESP32 is based on Vanilla FreeRTOS 10.5.1 with changes for symmetric multiprocessing (SMP).

This implementation supports at most two cores.

On ESP32, CONFIG_FREERTOS_SMP selects the alternative Amazon SMP FreeRTOS implementation.

[FreeRTOS implementations in ESP-IDF 6.1.1 for ESP32](https://docs.espressif.com/projects/esp-idf/en/v6.1.1/esp32/api-reference/system/freertos.html)

## Official updates

- 2026-11-16 · [FreeRTOS in ESP-IDF 6.1.1](https://github.com/espressif/esp-idf/releases/tag/v6.1.1) · Documentation — Espressif bases its implementation on Vanilla FreeRTOS 10.5.1 and modifies it for SMP. [Details](https://docs.espressif.com/projects/esp-idf/en/v6.1.1/esp32/api-reference/system/freertos.html)
- 2026-10-30 · [FreeRTOS Kernel 11.3.3](https://github.com/FreeRTOS/FreeRTOS-Kernel/releases/tag/V11.3.3) · Stable — The FreeRTOS maintainers republished this kernel release to make it immutable.

## Explore this guide

[Changes](kernel-variants-changes.md) · [Official sources](kernel-variants-sources.md) · [Documentary evidence](kernel-variants-verification.md) · [History](kernel-variants-history.md)

[Browse this area](../README.md)
