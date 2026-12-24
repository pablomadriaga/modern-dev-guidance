# Documentary evidence · I²C bus lines and controller roles on ESP32

## Documentation review · 2026-12-24

ESP32 has two I²C controllers, each of which can operate as a master or a slave.

[Introduction · controllers](https://docs.espressif.com/projects/esp-idf/en/v6.1.1/esp32/api-reference/peripherals/i2c.html)

Multiple devices share a synchronous, half-duplex bus.

[Introduction · protocol](https://docs.espressif.com/projects/esp-idf/en/v6.1.1/esp32/api-reference/peripherals/i2c.html)

SDA carries data and SCL carries the clock signal.

[Introduction · signals](https://docs.espressif.com/projects/esp-idf/en/v6.1.1/esp32/api-reference/peripherals/i2c.html)

Both lines are bidirectional and use open-drain outputs with pull-up resistors.

[Introduction · open-drain lines](https://docs.espressif.com/projects/esp-idf/en/v6.1.1/esp32/api-reference/peripherals/i2c.html)

[Browse this guide](guide.md)
