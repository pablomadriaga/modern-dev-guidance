# Foreign-key enforcement across SQLite connections

SQLite has supported foreign-key enforcement since **3.6.19**. The engine's compile options and the driver's defaults affect whether it is available and enabled. `PRAGMA foreign_keys = ON` changes the setting on the connection outside a transaction. Reading the pragma returns `0` for disabled and `1` for enabled. A query returning no row indicates that the build or engine lacks enforcement support. [SQLite foreign key guide](https://sqlite.org/foreignkeys.html#fk_enable)

With enforcement enabled, an orphan insert violates the foreign-key constraint. `PRAGMA foreign_key_check` reports existing violations. The catalog note records examples across the embedded SQLite engines it exercised.

## Official updates

- 2026-12-07 · [SQLite 3.55.0](https://sqlite.org/chronology.html) · Release — The command-line shell adds .if, .elseif, .else and .endif for conditional scripts. [Details](https://sqlite.org/changes.html)

## Explore this guide

[What changed](enforce-foreign-keys-changes.md) · [Official sources](enforce-foreign-keys-sources.md) · [Tests and pending checks](enforce-foreign-keys-verification.md) · [History](enforce-foreign-keys-history.md)

### Related guides

- [ALTER COLUMN SET NOT NULL in SQLite](../../schema/alter-not-null/guide.md)

[Browse this area](../README.md)
