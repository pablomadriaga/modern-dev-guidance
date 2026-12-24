# Documentary evidence · Partial reads and Go HTTP/1 connection reuse

These records support the [guide](guide.md) and its [recorded changes](http1-short-response-reuse-changes.md).

## Observed on 2026-11-27 · Behavior

Both toolchains reused the connection with explicit draining. Close alone reused it on Go 1.27.0 and required a new connection on 1.26.11. The next response returned all 2048 expected bytes in each case.

Environment — os Windows · arch amd64 · go 1.26.11, 1.27.0 · protocol HTTP/1.1 · response bytes 2048.

```text
go -C examples/go/http-modernization test -v -run '^TestShortHTTP1BodyReuse$'
```

[Open the fixture](../../../../examples/go/http-modernization/http_test.go) · [go.http1-short-response-reuse.behavior in the evidence registry](../../../evidence.json)

[Back to the guide](guide.md) · [Official sources](http1-short-response-reuse-sources.md)
