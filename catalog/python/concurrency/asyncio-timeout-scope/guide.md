# asyncio.timeout() and deadlines across multiple awaits

Python **3.11** introduced `asyncio.timeout()`. An `async with asyncio.timeout(total)` scope can apply one deadline to multiple awaits. When the scope's own timer expires, its context manager translates cancellation into `TimeoutError` at exit. External cancellation has separate semantics. [CPython asyncio documentation](https://docs.python.org/3.12/library/asyncio-task.html#timeouts)

`asyncio.wait_for()` applies a timeout to one awaitable, which can be a coroutine containing several operations. From Python 3.11 it raises the built-in `TimeoutError`, also available as `asyncio.TimeoutError`. Earlier versions use the older asyncio exception.

## Official updates

- 2026-10-09 · [Python 3.15](https://devguide.python.org/versions/) · Release — The Python development guide lists this branch in bugfix support.

## Explore this guide

[What changed](asyncio-timeout-scope-changes.md) · [Official sources](asyncio-timeout-scope-sources.md) · [Tests and pending checks](asyncio-timeout-scope-verification.md) · [History](asyncio-timeout-scope-history.md)

### Related guides

- [Node HTTP request signals and client disconnects](../../../node/http/http-request-cancellation/guide.md)

[Browse this area](../README.md)
