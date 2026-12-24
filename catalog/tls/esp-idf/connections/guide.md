# TLS and ESP-TLS connection modes on ESP32

## ESP-IDF 6.1.1 · ESP32

ESP-TLS opens blocking connections with esp_tls_conn_new_sync() and non-blocking connections with esp_tls_conn_new_async().

The esp_tls_init() function initializes the connection handle and esp_tls_conn_destroy() frees the connection.

ESP-TLS uses esp_tls_cfg_t for connection settings such as SNI and ALPN negotiation.

RFC 8446 defines version 1.3 of the Transport Layer Security protocol for client and server communication.

[ESP-IDF 6.1.1 · ESP-TLS connection functions on ESP32](https://docs.espressif.com/projects/esp-idf/en/v6.1.1/esp32/api-reference/protocols/esp_tls.html)

[RFC 8446 · TLS 1.3](https://www.rfc-editor.org/rfc/rfc8446.html)

## Official updates

- 2026-11-16 · [ESP-TLS in ESP-IDF 6.1.1](https://github.com/espressif/esp-idf/releases/tag/v6.1.1) · Documentation — ESP-TLS exposes separate calls for opening blocking and non-blocking connections on ESP32. [Details](https://docs.espressif.com/projects/esp-idf/en/v6.1.1/esp32/api-reference/protocols/esp_tls.html)

## Explore this guide

[Changes](connections-changes.md) · [Official sources](connections-sources.md) · [Documentary evidence](connections-verification.md) · [History](connections-history.md)

[Browse this area](../README.md)
