# What changed · asyncio.timeout() and deadlines across multiple awaits

These are the dated changes that inform the [guide](guide.md). The dates mark when the changes occurred.

## 3.11.0 · Introduced

**2022-10-24** — CPython introduced asyncio timeout context managers and changed wait_for to raise the built-in TimeoutError. [First stable Python 3.11 release and date](https://www.python.org/downloads/release/python-3110/) · [Scoped timeout, cancellation and wait_for behavior by version](https://docs.python.org/3.12/library/asyncio-task.html#timeouts)

See the [source notes](asyncio-timeout-scope-sources.md), [Documentary evidence](asyncio-timeout-scope-verification.md) and [history](asyncio-timeout-scope-history.md). [Change registry](../../../events.json)
