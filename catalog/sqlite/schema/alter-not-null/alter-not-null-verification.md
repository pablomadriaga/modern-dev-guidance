# Documentary evidence · ALTER COLUMN SET NOT NULL in SQLite

These records support the [guide](guide.md) and its [recorded changes](alter-not-null-changes.md).

## Observed on 2026-11-27 · Behavior · node

An existing NULL causes the ALTER to fail without changing data or nullability. After backfill, valid writes and the existing index survive, new NULLs are rejected, and integrity_check succeeds.

Environment — os Windows · arch x64 · node 24.19.0 · sqlite 3.53.3.

```text
node --test examples/sqlite/alter-not-null.test.mjs
```

[Open the fixture](../../../../examples/sqlite/alter-not-null.test.mjs) · [sqlite.nullability.node in the evidence registry](../../../evidence.json)

## Pending · Behavior · rebuild

Run the application's transactional rebuild and prove indexes, triggers and dependencies are recreated on its oldest embedded target.

Environment — sqlite <3.53.0.

[sqlite.nullability.rebuild in the evidence registry](../../../evidence.json)

[Back to the guide](guide.md) · [Official sources](alter-not-null-sources.md)
