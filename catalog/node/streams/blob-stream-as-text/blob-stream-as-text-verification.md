# Documentary evidence · Blob.textStream() and streaming UTF-8 decoding

These records support the [guide](guide.md) and its [recorded changes](blob-stream-as-text-changes.md).

## Observed on 2026-11-27 · Behavior

Three tests passed on each binary. Native and compatible paths preserved split UTF-8, replacement characters and streamed text.

Environment — os Windows · arch x64 · node 24.19.0, 24.22.3.

```text
node --test examples/node/blob-text-stream.test.mjs
```

[Open the fixture](../../../../examples/node/blob-text-stream.test.mjs) · [node.blob.behavior in the evidence registry](../../../evidence.json)

## Pending · Behavior · matrix

Run the branch boundaries and the 26.x implementation. Measurements cover the two tested Node 24 builds.

Environment — node 22.x, 24.18.x, 26.x.

[Open the fixture](../../../../examples/node/blob-text-stream.test.mjs) · [node.blob.matrix in the evidence registry](../../../evidence.json)

[Back to the guide](guide.md) · [Official sources](blob-stream-as-text-sources.md)
