# Documentary evidence · NVS keys, namespaces and commits on ESP32

## Documentation review · 2026-12-24

The NVS library stores key-value pairs in flash memory.

[Introduction](https://docs.espressif.com/projects/esp-idf/en/v6.1.1/esp32/api-reference/storage/nvs_flash.html)

A handle identifies a partition and a namespace, so different namespaces can use the same key.

[Namespaces](https://docs.espressif.com/projects/esp-idf/en/v6.1.1/esp32/api-reference/storage/nvs_flash.html)

After a value is set, nvs_commit() ensures that pending changes reach non-volatile storage.

[API reference · nvs_commit](https://docs.espressif.com/projects/esp-idf/en/v6.1.1/esp32/api-reference/storage/nvs_flash.html)

[Browse this guide](guide.md)
