# StatementSync closure and disposal in Node SQLite

Node **24.22.0** and **26.8.0** add `StatementSync.close()` and `StatementSync[Symbol.dispose]()`. Closing a statement finalizes it and leaves the database connection open. A second call to `close()` raises, and disposal tolerates an already finalized statement. Both reject finalization from a callback while that statement is executing. The module remains a release candidate in the cited API documentation. [Node 24 SQLite API](https://github.com/nodejs/node/blob/v24.22.3/doc/api/sqlite.md#statementclose) · [Node 26 SQLite API](https://nodejs.org/download/release/v26.12.0/docs/api/sqlite.html#statementclose) · [Upstream implementation](https://github.com/nodejs/node/pull/64232)

The in-memory fixture ran on Node **24.19.0** and **24.22.3**. With the close API available, it observed that the finalized statement rejects further use, other queries on the connection still succeed, and disposal after close succeeds. On 24.19.0, cleanup used the connection lifetime. Exact introduction patches and Node 26 are pending locally.

## Official updates

- 2026-12-23 · [Node.js 27.0.0-alpha.0.5.0](https://nodejs.org/dist/index.json) · Alpha — Adds UTIME_NOW and UTIME_OMIT constants to the file system module. [Details](https://nodejs.org/en/blog/release/v27.0.0-alpha.0.5.0)
- 2026-12-17 · [Node.js 26.15.1](https://nodejs.org/dist/index.json) · Release — Buffer.indexOf no longer limits byteOffset to a signed 32-bit integer. [Details](https://nodejs.org/en/blog/release/v26.15.1)
- Distribution dated 2026-12-07 · [Node.js 22.24.0](https://nodejs.org/dist/index.json) · Release — Fixes an HTTP/2 issue by keeping the file handle alive until pending reads finish. Release notes dated 2026-12-09. [Details](https://nodejs.org/en/blog/release/v22.24.0)
- Distribution dated 2026-12-07 · [Node.js 24.24.0](https://nodejs.org/dist/index.json) · Release — Fixes an HTTP/2 issue by keeping the file handle alive until pending reads finish. Release notes dated 2026-12-09. [Details](https://nodejs.org/en/blog/release/v24.24.0)

## Explore this guide

[What changed](sqlite-statement-lifetime-changes.md) · [Official sources](sqlite-statement-lifetime-sources.md) · [Tests and pending checks](sqlite-statement-lifetime-verification.md) · [History](sqlite-statement-lifetime-history.md)

### Related guides

- [ALTER COLUMN SET NOT NULL in SQLite](../../../sqlite/schema/alter-not-null/guide.md)

[Browse this area](../README.md)
