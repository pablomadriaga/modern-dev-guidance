# Documentary evidence · CrossOriginProtection in Go HTTP servers

These records support the [guide](guide.md) and its [recorded changes](http-origin-protection-changes.md).

## Observed on 2026-11-27 · Behavior

In both toolchains the same-origin POST reached the write handler and cross-origin POST returned 403 with no write. GET remained read-only and the client without origin metadata followed the published default.

Environment — os Windows · arch amd64 · go 1.26.11, 1.27.0 · module language 1.25.0.

```text
go -C examples/go/http-modernization test -v -run '^TestOriginPolicy$'
```

[Open the fixture](../../../../examples/go/http-modernization/http_test.go) · [go.http-origin-protection.behavior in the evidence registry](../../../evidence.json)

## Pending · Behavior · matrix

Exercise the real deployment origin, authentication and stricter missing-header policies before removing existing checks.

Environment — targets Go 1.25.0 exact floor and application-specific browser and proxy policies.

[go.http-origin-protection.matrix in the evidence registry](../../../evidence.json)

[Back to the guide](guide.md) · [Official sources](http-origin-protection-sources.md)
