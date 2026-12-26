# Documentary evidence · Trace identity and span context in OpenTelemetry

## Documentation review · 2026-12-26

A `TracerProvider` gives access to tracers, which create spans to trace operations.

[Tracing API · Main components](https://opentelemetry.io/docs/specs/otel/trace/api/)

The immutable `SpanContext` carries the trace and span identifiers, trace flags and trace state across a distributed context.

[SpanContext](https://opentelemetry.io/docs/specs/otel/trace/api/)

A valid trace ID has 16 bytes and a valid span ID has 8 bytes, each with at least one nonzero byte.

[TraceId and SpanId](https://opentelemetry.io/docs/specs/otel/trace/api/)

Specification 1.64.0 clarifies how the OpenTelemetry entry in `TraceState` handles trailing zeros and empty entries.

[v1.64.0 · Traces](https://raw.githubusercontent.com/open-telemetry/opentelemetry-specification/main/CHANGELOG.md)

OpenTelemetry clients implement the shared specification independently.

[Current status](https://opentelemetry.io/docs/specs/status/)

[Browse this guide](guide.md)
