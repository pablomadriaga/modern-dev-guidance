# Documentary evidence · Node HTTP request signals and client disconnects

These records support the [guide](guide.md) and its [recorded changes](http-request-cancellation-changes.md).

## Observed on 2026-11-27 · Behavior

Two loopback HTTP tests passed per runtime. Node 24.19.0's raw signal aborted on normal completion while the fallback kept the lookup alive. Node 24.22.3's native signal preserved the lookup. Both selected paths cancelled downstream asynchronous work after the client disconnected.

Environment — os Windows · arch x64 · node 24.19.0, 24.22.3.

```text
node --test examples/node/http-request-cancellation/verify.mjs
```

[Open the fixture](../../../../examples/node/http-request-cancellation/verify.mjs) · [node.http-signal.behavior in the evidence registry](../../../evidence.json)

## Observed on 2026-11-27 · Behavior · boundary 24 20

Both tests passed on each exact version. On 24.20.0 the native signal remained active after normal request-body completion and the handler returned HTTP 200 with the original JSON. A disconnect after the complete body caused downstream work to reject with AbortError. On 24.19.0 the raw signal aborted early and the response-based fallback preserved normal completion and disconnect cancellation.

Environment — os Windows · arch x64 · node 24.19.0, 24.20.0.

```text
node --test examples/node/http-request-cancellation/verify.mjs
```

[Open the fixture](../../../../examples/node/http-request-cancellation/verify.mjs) · [node.http-signal.boundary-24-20 in the evidence registry](../../../evidence.json)

## Pending · Behavior · matrix

The catalog has not recorded runs for the Node 22 fallback, the original 24.16.0 implementation, or the introduction and correction on Node 26.

Environment — node 22.x, 24.16.0, 26.1.0, 26.7.0.

[Open the fixture](../../../../examples/node/http-request-cancellation/verify.mjs) · [node.http-signal.matrix in the evidence registry](../../../evidence.json)

[Back to the guide](guide.md) · [Official sources](http-request-cancellation-sources.md)
