# Documentary evidence · TLS and ESP-TLS connection modes on ESP32

## Documentation review · 2026-12-24

ESP-TLS opens blocking connections with esp_tls_conn_new_sync() and non-blocking connections with esp_tls_conn_new_async().

[Overview · connections](https://docs.espressif.com/projects/esp-idf/en/v6.1.1/esp32/api-reference/protocols/esp_tls.html)

The esp_tls_init() function initializes the connection handle and esp_tls_conn_destroy() frees the connection.

[Overview · connection lifecycle](https://docs.espressif.com/projects/esp-idf/en/v6.1.1/esp32/api-reference/protocols/esp_tls.html)

ESP-TLS uses esp_tls_cfg_t for connection settings such as SNI and ALPN negotiation.

[Overview · configuration](https://docs.espressif.com/projects/esp-idf/en/v6.1.1/esp32/api-reference/protocols/esp_tls.html)

RFC 8446 defines version 1.3 of the Transport Layer Security protocol for client and server communication.

[Abstract](https://www.rfc-editor.org/rfc/rfc8446.html)

[Browse this guide](guide.md)
