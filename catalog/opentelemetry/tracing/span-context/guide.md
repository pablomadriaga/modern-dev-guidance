# Trace identity and span context in OpenTelemetry

## Distributed tracing · OpenTelemetry specification 1.64.0

A `TracerProvider` gives access to tracers, which create spans to trace operations.

The immutable `SpanContext` carries the trace and span identifiers, trace flags and trace state across a distributed context.

A valid trace ID has 16 bytes and a valid span ID has 8 bytes, each with at least one nonzero byte.

Specification 1.64.0 clarifies how the OpenTelemetry entry in `TraceState` handles trailing zeros and empty entries.

OpenTelemetry clients implement the shared specification independently.

[Tracing API · Tracers and span context](https://opentelemetry.io/docs/specs/otel/trace/api/)

[OpenTelemetry specification changelog](https://raw.githubusercontent.com/open-telemetry/opentelemetry-specification/main/CHANGELOG.md)

[Specification status by signal and component](https://opentelemetry.io/docs/specs/status/)

## Official updates

- 2026-12-17 · [OpenTelemetry specification 1.64.0](https://raw.githubusercontent.com/open-telemetry/opentelemetry-specification/main/CHANGELOG.md) · Specification — The trace specification clarifies handling of the OpenTelemetry entry in TraceState.

## Explore this guide

[Changes](span-context-changes.md) · [Official sources](span-context-sources.md) · [Documentary evidence](span-context-verification.md) · [History](span-context-history.md)

[Browse this area](../README.md)
