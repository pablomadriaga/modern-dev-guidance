# ALTER COLUMN SET NOT NULL in SQLite

SQLite **3.53.0** added `ALTER TABLE … ALTER COLUMN … SET NOT NULL` on April 9, 2026. Existing NULL values conflict with the new constraint. Earlier releases can express equivalent schema changes through the documented transactional table rebuild. [Release 3.53.0](https://www.sqlite.org/releaselog/3_53_0.html) · [Table rebuild procedure](https://www.sqlite.org/lang_altertable.html#making_other_kinds_of_table_schema_changes)

`SELECT sqlite_version()` reports the engine version on the connection executing the statement. Node.js, CPython, and the system CLI can embed or load different versions. The **Documentary evidence** section records the native and earlier-engine fixtures.

## Official updates

- 2026-12-07 · [SQLite 3.55.0](https://sqlite.org/chronology.html) · Release — The command-line shell adds .if, .elseif, .else and .endif for conditional scripts. [Details](https://sqlite.org/changes.html)

## Explore this guide

[What changed](alter-not-null-changes.md) · [Official sources](alter-not-null-sources.md) · [Documentary evidence](alter-not-null-verification.md) · [History](alter-not-null-history.md)

### Related guides

- [StatementSync closure and disposal in Node SQLite](../../../node/sqlite/sqlite-statement-lifetime/guide.md)
- [Foreign-key enforcement across SQLite connections](../../integrity/enforce-foreign-keys/guide.md)

[Browse this area](../README.md)
