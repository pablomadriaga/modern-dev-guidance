# I²S audio signals on ESP32

## ESP-IDF 6.1.1 · ESP32

ESP32 has two I²S peripherals that can receive and transmit audio samples.

In standard mode, BCLK clocks the bits, WS selects the slot and DIN and DOUT carry serial data.

The master clock line (MCLK) is optional, depending on the clock requirements of the I²S slave device.

[ESP-IDF 6.1.1 · ESP32 I2S signals and peripherals](https://docs.espressif.com/projects/esp-idf/en/v6.1.1/esp32/api-reference/peripherals/i2s.html)

## Official updates

- 2026-11-16 · [I2S in ESP-IDF 6.1.1](https://github.com/espressif/esp-idf/releases/tag/v6.1.1) · Documentation — The ESP32 driver can receive and transmit samples through two I2S peripherals. [Details](https://docs.espressif.com/projects/esp-idf/en/v6.1.1/esp32/api-reference/peripherals/i2s.html)

## Explore this guide

[Changes](audio-signals-changes.md) · [Official sources](audio-signals-sources.md) · [Documentary evidence](audio-signals-verification.md) · [History](audio-signals-history.md)

[Browse this area](../README.md)
