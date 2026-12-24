# Documentary evidence · Foreign-key enforcement across SQLite connections

These records support the [guide](guide.md) and its [recorded changes](enforce-foreign-keys-changes.md).

## Observed on 2026-11-27 · Behavior · python

Two connections preserve existing valid rows. The connection with enforcement disabled admits an orphan and foreign_key_check detects it. The enabled connection rejects it.

Environment — os Windows · arch x64 · python 3.12.10 · sqlite 3.49.1.

```text
python -B examples/sqlite/verify-foreign-keys.py
```

[Open the fixture](../../../../examples/sqlite/verify-foreign-keys.py) · [sqlite.foreign-keys.python in the evidence registry](../../../evidence.json)

[Back to the guide](guide.md) · [Official sources](enforce-foreign-keys-sources.md)
