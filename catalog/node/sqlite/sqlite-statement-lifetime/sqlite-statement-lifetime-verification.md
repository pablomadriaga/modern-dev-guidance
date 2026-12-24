# Documentary evidence · StatementSync closure and disposal in Node SQLite

These records support the [guide](guide.md) and its [recorded changes](sqlite-statement-lifetime-changes.md).

## Observed on 2026-11-27 · Behavior

Node 24.19.0 exposed no statement finalizers. Node 24.22.3 finalized the seed statement, rejected re-use and double close, and allowed disposal after finalization. Both preserved the seeded rows and serving connection.

Environment — os Windows · arch x64 · node 24.19.0, 24.22.3.

```text
node --test examples/node/sqlite-statement-lifetime/verify.mjs
```

[Open the fixture](../../../../examples/node/sqlite-statement-lifetime/verify.mjs) · [node.sqlite-statement-lifetime.behavior in the evidence registry](../../../evidence.json)

## Pending · Behavior · matrix

Run the exact introduction patches and exercise scope disposal inside the deployed application.

Environment — node 24.22.0, 26.8.0.

[Open the fixture](../../../../examples/node/sqlite-statement-lifetime/verify.mjs) · [node.sqlite-statement-lifetime.matrix in the evidence registry](../../../evidence.json)

[Back to the guide](guide.md) · [Official sources](sqlite-statement-lifetime-sources.md)
