# Catalog tree

[Catalog home](README.md) · [Review coverage](coverage.json)

## [Agent Client Protocol](acp/README.md)

- [Schema and capabilities](acp/schema/README.md)
  - [Boolean config payloads in the ACP schema](acp/schema/boolean-config-types/guide.md)
- [Session lifecycle and interoperability](acp/sessions/README.md)
  - [ACP session resume and history replay](acp/sessions/resume-retained-session/guide.md)

## [Android build](android-build/README.md)

- [Android SDK, Gradle and plugin alignment](android-build/toolchain/README.md)
  - [Android compile SDK and AGP toolchain compatibility](android-build/toolchain/align-agp-sdk-gradle/guide.md)
- [Android Emulator](android-build/emulator/README.md)
  - [Android Emulator cold boot and snapshot controls](android-build/emulator/emulator-cold-boot/guide.md)
  - [Host graphics memory in Android Emulator](android-build/emulator/opengl-es-host-memory/guide.md)

## [Android Jetpack and Compose](android-jetpack/README.md)

- [AppFunctions](android-jetpack/appfunctions/README.md)
  - [Stable AppFunctions artifacts in Jetpack](android-jetpack/appfunctions/stable-artifact-set/guide.md)
- [Compose layouts](android-jetpack/compose/README.md)
  - [Compose FlexBox wrapping and per-line item limits](android-jetpack/compose/compose-flexbox/guide.md)
- [Background work](android-jetpack/background-work/README.md)
  - [WorkManager 2.12.0 and Android API 24](android-jetpack/background-work/workmanager-min-sdk/guide.md)

## [Android platform](android-platform/README.md)

- [Networking and profiles](android-platform/networking/README.md)
  - [Loopback across Android profiles](android-platform/networking/cross-profile-loopback/guide.md)
- [Adaptive layouts and window behavior](android-platform/adaptive-layouts/README.md)
  - [Orientation and resize policy on large Android 17 displays](android-platform/adaptive-layouts/adapt-large-screen-orientation/guide.md)
- [Device APIs and data access](android-platform/device-apis/README.md)
  - [Android contact picker sessions](android-platform/device-apis/contacts-picker/guide.md)

## [Build and release tooling](build-release/README.md)

- [CMake configuration and delivery](build-release/cmake/README.md)
  - [CMake project files for ESP-IDF 6.1.1](build-release/cmake/esp-idf-project/guide.md)
  - [CMake configure, build, and test presets](build-release/cmake/shared-build-test-presets/guide.md)
- [Build archives](build-release/archives/README.md)
  - [GoReleaser zstd archive settings](build-release/archives/goreleaser-zstd-settings/guide.md)

## [C](c/README.md)

- [ESP-IDF on ESP32](c/esp-idf/README.md)
  - [C dialect and standard library on ESP32](c/esp-idf/esp32-c-dialect/guide.md)

## [Continuous integration](ci/README.md)

- [GitHub Actions artifacts](ci/artifacts/README.md)
  - [Expired artifacts in GitHub Actions](ci/artifacts/expired-artifact-visibility/guide.md)
- [Workflow dependencies](ci/workflows/README.md)
  - [Commit-relative action references in GitHub Actions](ci/workflows/same-repo-actions/guide.md)

## [C++](cpp/README.md)

- [ESP-IDF on ESP32](cpp/esp-idf/README.md)
  - [C++ dialect and exceptions on ESP32](cpp/esp-idf/esp32-cpp-dialect/guide.md)

## [curl and libcurl](curl/README.md)

- [File transfers](curl/files/README.md)
  - [Named output globs for curl uploads](curl/files/named-upload-globs/guide.md)
- [Downloads](curl/downloads/README.md)
  - [Preserving existing downloads with curl --no-clobber](curl/downloads/no-clobber-output-names/guide.md)

## [ESP-IDF](esp-idf/README.md)

- [Project configuration](esp-idf/configuration/README.md)
  - [Kconfig option visibility and generated names](esp-idf/configuration/kconfig-options/guide.md)
- [SDK releases](esp-idf/releases/README.md)
  - [What changed in ESP-IDF 6.1.1](esp-idf/releases/release-6-1-1/guide.md)

## [Expo](expo/README.md)

- [SDK dependencies](expo/sdk/README.md)
  - [React Native and React versions in the Expo SDK](expo/sdk/react-native-target/guide.md)

## [Express](express/README.md)

- [Routing and migration](express/routing/README.md)
  - [Named route wildcards in Express 5](express/routing/named-route-wildcards/guide.md)
- [Requests and query parsing](express/requests/README.md)
  - [Repeated query keys in Express 4](express/requests/repeated-query-keys/guide.md)

## [Fastify](fastify/README.md)

- [Routing and lifecycle](fastify/routing/README.md)
  - [HTTP method normalization in Fastify findRoute](fastify/routing/find-route-method-normalization/guide.md)
- [Request and response validation](fastify/validation/README.md)
  - [Full route JSON Schemas in Fastify 5](fastify/validation/full-route-schemas/guide.md)

## [FreeRTOS](freertos/README.md)

- [ESP-IDF on ESP32](freertos/esp-idf/README.md)
  - [FreeRTOS kernel variants in ESP-IDF 6.1.1](freertos/esp-idf/kernel-variants/guide.md)

## [Git](git/README.md)

- [History and provenance](git/history/README.md)
  - [Oldest entries in first-parent Git history](git/history/first-parent-oldest/guide.md)
- [Git distributions](git/distribution/README.md)
  - [Windows compatibility in Git for Windows](git/distribution/windows-81-compatibility/guide.md)

## [Go](go/README.md)

- [Toolchain and modules](go/toolchain/README.md)
  - [Go module downloads and builds in GO-2026-4338](go/toolchain/cmd-go-module-build-advisory/guide.md)
- [HTTP servers and clients](go/http/README.md)
  - [CrossOriginProtection in Go HTTP servers](go/http/http-origin-protection/guide.md)
  - [Partial reads and Go HTTP/1 connection reuse](go/http/http1-short-response-reuse/guide.md)
- [Files and directories](go/filesystem/README.md)
  - [Directory metadata under os.Root in GO-2026-4602](go/filesystem/os-root-directory-advisory/guide.md)
- [Collections and iteration](go/collections/README.md)
  - [Reverse slice traversal with slices.Backward](go/collections/reverse-slice/guide.md)
- [Concurrency and state](go/concurrency/README.md)
  - [Typed atomic counters in Go](go/concurrency/typed-atomics/guide.md)
  - [Go's WaitGroup.Go and task accounting](go/concurrency/waitgroup-go/guide.md)

## [Gradle](gradle/README.md)

- [JVM builds and reproducible toolchains](gradle/jvm-builds/README.md)
  - [Java toolchains in Gradle JVM builds](gradle/jvm-builds/select-jdk-toolchains/guide.md)
- [Plugins and DSL](gradle/plugins/README.md)
  - [Type-safe accessors for Gradle settings plugins](gradle/plugins/settings-plugin-type-safe-accessors/guide.md)

## [I²C](i2c/README.md)

- [ESP-IDF on ESP32](i2c/esp-idf/README.md)
  - [I²C bus lines and controller roles on ESP32](i2c/esp-idf/bus-controllers/guide.md)

## [I²S](i2s/README.md)

- [ESP-IDF on ESP32](i2s/esp-idf/README.md)
  - [I²S audio signals on ESP32](i2s/esp-idf/audio-signals/guide.md)

## [Java](java/README.md)

- [Resource lifetime and ownership](java/resource-management/README.md)
  - [Java try-with-resources and close exceptions](java/resource-management/close-owned-resources/guide.md)
- [Networking](java/networking/README.md)
  - [HTTP/3 in the Java HTTP Client](java/networking/http3-http-client/guide.md)

## [JavaScript and ECMAScript](javascript/README.md)

- [Modules](javascript/modules/README.md)
  - [Deferred module evaluation with JavaScript import defer](javascript/modules/deferred-module-evaluation/guide.md)
- [Browser and runtime compatibility](javascript/compatibility/README.md)
  - [Compatibility evidence for Intl.Locale.firstDayOfWeek](javascript/compatibility/intl-locales-first-day-data/guide.md)

## [Java Development Kit (JDK)](jdk/README.md)

- [Java compilation](jdk/compilation/README.md)
  - [Compile against an earlier Java SE release with javac --release](jdk/compilation/target-java-release/guide.md)

## [JSON-LD](json-ld/README.md)

- [Document loading](json-ld/document-loading/README.md)
  - [Loading local JSON-LD contexts with PyLD](json-ld/document-loading/local-context-loading/guide.md)
- [JSON-LD processing](json-ld/processing/README.md)
  - [Base IRI expansion in PyLD](json-ld/processing/pyld-base-expansion/guide.md)

## [JSON Schema](json-schema/README.md)

- [Validator compatibility](json-schema/compatibility/README.md)
  - [Ajv results for JSON Schema Draft 2020-12](json-schema/compatibility/ajv-draft-2020-12-compatibility/guide.md)
- [Validation](json-schema/validation/README.md)
  - [Validating JSON array tuples by JSON Schema dialect](json-schema/validation/validate-tuple-by-dialect/guide.md)

## [JSONPath](jsonpath/README.md)

- [Python JSONPath](jsonpath/python/README.md)
  - [Python JSONPath traversal of container subclasses](jsonpath/python/container-subclass-traversal/guide.md)
- [Queries](jsonpath/queries/README.md)
  - [Running RFC 9535 JSONPath queries on Python runtimes](jsonpath/queries/rfc9535-python-runtimes/guide.md)

## [Kotlin](kotlin/README.md)

- [Release lifecycle](kotlin/lifecycle/README.md)
  - [Support window for Kotlin JVM standard library](kotlin/lifecycle/jvm-stdlib-security-window/guide.md)
- [Library API design and compatibility](kotlin/library-api/README.md)
  - [Kotlin explicit API mode](kotlin/library-api/make-public-api-explicit/guide.md)

## [Markdown](markdown/README.md)

- [Parsing](markdown/parsing/README.md)
  - [Inspecting link reference definitions with markdown-it](markdown/parsing/reference-definition-tokens/guide.md)
- [Links and references](markdown/links/README.md)
  - [Reference label length in markdown-it](markdown/links/reference-label-length/guide.md)

## [Model Context Protocol](mcp/README.md)

- [Lifecycle, transport and compatibility](mcp/lifecycle/README.md)
  - [Request-scoped and handshake-based MCP lifecycles](mcp/lifecycle/negotiate-protocol-era/guide.md)
- [Protocol extensions](mcp/extensions/README.md)
  - [Tasks as an MCP extension](mcp/extensions/tasks-as-extension/guide.md)

## [Next.js](nextjs/README.md)

- [App Router](nextjs/app-router/README.md)
  - [React Server and Client Components in the Next.js App Router](nextjs/app-router/server-client-boundary/guide.md)

## [Node.js](node/README.md)

- [Streams and data encoding](node/streams/README.md)
  - [Blob.textStream() and streaming UTF-8 decoding](node/streams/blob-stream-as-text/guide.md)
- [Buffers and encodings](node/buffers/README.md)
  - [Buffer.stringLength in Node.js](node/buffers/buffer-string-length/guide.md)
- [HTTP transport and request lifecycle](node/http/README.md)
  - [Node HTTP request signals and client disconnects](node/http/http-request-cancellation/guide.md)
- [Embedded SQLite](node/sqlite/README.md)
  - [StatementSync closure and disposal in Node SQLite](node/sqlite/sqlite-statement-lifetime/guide.md)
- [Calendar dates and time](node/dates/README.md)
  - [Temporal.PlainDate in Node.js](node/dates/temporal-calendar-dates/guide.md)

## [NVS](nvs/README.md)

- [ESP-IDF on ESP32](nvs/esp-idf/README.md)
  - [NVS keys, namespaces and commits on ESP32](nvs/esp-idf/flash-storage/guide.md)

## [OpenAI GPT-Live](openai-live/README.md)

- [Live API sessions](openai-live/sessions/README.md)
  - [GPT-Live voice conversations and video over WebRTC](openai-live/sessions/voice-and-video/guide.md)

## [OpenAPI](openapi/README.md)

- [HTTP interface descriptions](openapi/http/README.md)
  - [HTTP methods and operation identifiers in OpenAPI](openapi/http/path-operations/guide.md)

## [OpenTelemetry](opentelemetry/README.md)

- [Distributed tracing](opentelemetry/tracing/README.md)
  - [Trace identity and span context in OpenTelemetry](opentelemetry/tracing/span-context/guide.md)

## [Opus](opus/README.md)

- [Interactive audio](opus/audio/README.md)
  - [Opus audio and the libopus implementation](opus/audio/codec-and-library/guide.md)

## [PostgreSQL](postgresql/README.md)

- [Versioning and upgrades](postgresql/maintenance/README.md)
  - [Major migrations and minor updates in PostgreSQL](postgresql/maintenance/major-minor-upgrades/guide.md)

## [PowerShell](powershell/README.md)

- [Formatting and the object pipeline](powershell/formatting/README.md)
  - [Implicit table autosizing in PowerShell](powershell/formatting/autosize-default-tables/guide.md)
- [Serialization and data contracts](powershell/serialization/README.md)
  - [ConvertFrom-Json date parsing in PowerShell](powershell/serialization/preserve-json-timestamps/guide.md)
- [File catalog integrity](powershell/file-integrity/README.md)
  - [SHA-1 file catalog warning in PowerShell](powershell/file-integrity/sha1-file-catalog-warning/guide.md)

## [Python (CPython)](python/README.md)

- [Async work and deadlines](python/concurrency/README.md)
  - [asyncio.timeout() and deadlines across multiple awaits](python/concurrency/asyncio-timeout-scope/guide.md)
- [Collections and data types](python/collections/README.md)
  - [Built-in frozendict in CPython](python/collections/builtin-frozendict/guide.md)

## [R](r/README.md)

- [Help and documentation](r/help/README.md)
  - [Rd2txt paragraphs following Rd comments](r/help/rd2txt-paragraphs/guide.md)
- [Statistics](r/statistics/README.md)
  - [Sampling large populations with R rhyper](r/statistics/rhyper-large-populations/guide.md)

## [React](react/README.md)

- [React Server Components](react/server-components/README.md)
  - [How React marks client modules with use client](react/server-components/client-module-tree/guide.md)

## [React Native](react-native/README.md)

- [iOS dependencies](react-native/ios/README.md)
  - [Swift Package Manager in new React Native projects](react-native/ios/swift-package-manager/guide.md)

## [REST](rest/README.md)

- [Architectural constraints and HTTP](rest/http/README.md)
  - [Stateless requests and HTTP method properties in REST](rest/http/stateless-requests/guide.md)

## [SQLite](sqlite/README.md)

- [Schema and migrations](sqlite/schema/README.md)
  - [ALTER COLUMN SET NOT NULL in SQLite](sqlite/schema/alter-not-null/guide.md)
- [Command-line interface](sqlite/cli/README.md)
  - [Disk-usage reporting in the SQLite CLI](sqlite/cli/diskused-dot-command/guide.md)
- [Connection integrity](sqlite/integrity/README.md)
  - [Foreign-key enforcement across SQLite connections](sqlite/integrity/enforce-foreign-keys/guide.md)
- [Runtime compatibility](sqlite/compatibility/README.md)
  - [Check the SQLite engine version in Python and Node.js](sqlite/compatibility/runtime-version/guide.md)

## [TLS](tls/README.md)

- [ESP-IDF on ESP32](tls/esp-idf/README.md)
  - [TLS and ESP-TLS connection modes on ESP32](tls/esp-idf/connections/guide.md)

## [TypeScript](typescript/README.md)

- [Module resolution](typescript/modules/README.md)
  - [Import attributes in TypeScript ambient module declarations](typescript/modules/ambient-import-attributes/guide.md)

## [Web platform](web/README.md)

- [CSS layout and styling](web/css/README.md)
  - [Textarea sizing with CSS field-sizing](web/css/autosize-textarea/guide.md)
  - [Baseline evidence for CSS Typed OM](web/css/typed-om-baseline-evidence/guide.md)
- [HTML interaction and dialogs](web/html/README.md)
  - [Native modal dialog light dismissal](web/html/dialog-light-dismiss/guide.md)

## [WebRTC](webrtc/README.md)

- [Browser communication](webrtc/browser/README.md)
  - [WebRTC media, application data and audio codecs](webrtc/browser/media-and-data/guide.md)

## [Windows](windows/README.md)

- [Win32 desktop UI](windows/desktop-ui/README.md)
  - [Win32 Per-Monitor V2 DPI awareness](windows/desktop-ui/per-monitor-dpi/guide.md)
- [Windows App SDK distribution](windows/distribution/README.md)
  - [Runtime artifacts for Windows App SDK](windows/distribution/windows-app-sdk-runtime-270/guide.md)
