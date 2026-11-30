# StatementSync closure and disposal in Node SQLite

Node **24.22.0** and **26.8.0** add `StatementSync.close()` and `StatementSync[Symbol.dispose]()`. Closing a statement finalizes it and leaves the database connection open. A second call to `close()` raises, and disposal tolerates an already finalized statement. Both reject finalization from a callback while that statement is executing. The module remains a release candidate in the cited API documentation. [Node 24 SQLite API](https://github.com/nodejs/node/blob/v24.22.3/doc/api/sqlite.md#statementclose) · [Node 26 SQLite API](https://nodejs.org/download/release/v26.12.0/docs/api/sqlite.html#statementclose) · [Upstream implementation](https://github.com/nodejs/node/pull/64232)

The in-memory fixture ran on Node **24.19.0** and **24.22.3**. With the close API available, it observed that the finalized statement rejects further use, other queries on the connection still succeed, and disposal after close succeeds. On 24.19.0, cleanup used the connection lifetime. Exact introduction patches and Node 26 are pending locally.

## Explore this guide

[What changed](sqlite-statement-lifetime-changes.md) · [Official sources](sqlite-statement-lifetime-sources.md) · [Tests and pending checks](sqlite-statement-lifetime-verification.md) · [History](sqlite-statement-lifetime-history.md)

### Related guides

- [ALTER COLUMN SET NOT NULL in SQLite](../../../sqlite/schema/alter-not-null/guide.md)

[Browse this area](../README.md)
