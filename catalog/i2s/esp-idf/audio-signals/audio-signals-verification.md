# Documentary evidence · I²S audio signals on ESP32

## Documentation review · 2026-12-24

ESP32 has two I²S peripherals that can receive and transmit audio samples.

[Introduction](https://docs.espressif.com/projects/esp-idf/en/v6.1.1/esp32/api-reference/peripherals/i2s.html)

In standard mode, BCLK clocks the bits, WS selects the slot and DIN and DOUT carry serial data.

[Standard mode signals](https://docs.espressif.com/projects/esp-idf/en/v6.1.1/esp32/api-reference/peripherals/i2s.html)

The master clock line (MCLK) is optional, depending on the clock requirements of the I²S slave device.

[Master clock](https://docs.espressif.com/projects/esp-idf/en/v6.1.1/esp32/api-reference/peripherals/i2s.html)

[Browse this guide](guide.md)
