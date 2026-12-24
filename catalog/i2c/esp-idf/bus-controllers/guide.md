# I²C bus lines and controller roles on ESP32

## ESP-IDF 6.1.1 · ESP32

ESP32 has two I²C controllers, each of which can operate as a master or a slave.

Multiple devices share a synchronous, half-duplex bus.

SDA carries data and SCL carries the clock signal.

Both lines are bidirectional and use open-drain outputs with pull-up resistors.

[ESP-IDF 6.1.1 · ESP32 I2C bus and controllers](https://docs.espressif.com/projects/esp-idf/en/v6.1.1/esp32/api-reference/peripherals/i2c.html)

## Official updates

- 2026-11-16 · [I2C in ESP-IDF 6.1.1](https://github.com/espressif/esp-idf/releases/tag/v6.1.1) · Documentation — Each of the two ESP32 I2C controllers can operate as a master or a slave. [Details](https://docs.espressif.com/projects/esp-idf/en/v6.1.1/esp32/api-reference/peripherals/i2c.html)

## Explore this guide

[Changes](bus-controllers-changes.md) · [Official sources](bus-controllers-sources.md) · [Documentary evidence](bus-controllers-verification.md) · [History](bus-controllers-history.md)

[Browse this area](../README.md)
