# What changed · StatementSync closure and disposal in Node SQLite

These are the dated changes that inform the [guide](guide.md). The dates mark when the changes occurred.

## 26.8.0 · Introduced

**2026-08-26** — Node 26 gained explicit and scoped finalization of a single prepared SQLite statement. [26.8.0 release notes introducing statement finalization](https://nodejs.org/en/blog/release/v26.8.0/) · [Node 26 SQLite API status, 26.8.0 introduction and finalization contract](https://nodejs.org/download/release/v26.12.0/docs/api/sqlite.html#statementclose) · [StatementSync close and disposal implementation with public review](https://github.com/nodejs/node/pull/64232)

## 24.22.0 · Backported

**2026-10-14** — Node 24 LTS gained the StatementSync finalization methods. [24.22.0 LTS release notes backporting statement finalization](https://nodejs.org/en/blog/release/v24.22.0/) · [Node 24 SQLite API status and StatementSync finalization contract](https://github.com/nodejs/node/blob/v24.22.3/doc/api/sqlite.md#statementclose) · [StatementSync close and disposal implementation with public review](https://github.com/nodejs/node/pull/64232)

See the [source notes](sqlite-statement-lifetime-sources.md), [Documentary evidence](sqlite-statement-lifetime-verification.md) and [history](sqlite-statement-lifetime-history.md). [Change registry](../../../events.json)
