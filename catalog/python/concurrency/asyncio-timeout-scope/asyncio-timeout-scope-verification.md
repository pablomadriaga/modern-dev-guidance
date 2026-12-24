# Documentary evidence · asyncio.timeout() and deadlines across multiple awaits

These records support the [guide](guide.md) and its [recorded changes](asyncio-timeout-scope-changes.md).

## Observed on 2026-11-27 · Behavior · windows

A two-phase operation succeeds. A shared deadline expires in the second phase and runs cleanup. External cancellation propagates and also runs cleanup.

Environment — os Windows · arch x64 · python 3.12.10.

```text
python -B examples/python/verify-asyncio-timeout.py
```

[Open the fixture](../../../../examples/python/verify-asyncio-timeout.py) · [python.asyncio-timeout.windows in the evidence registry](../../../evidence.json)

[Back to the guide](guide.md) · [Official sources](asyncio-timeout-scope-sources.md)
