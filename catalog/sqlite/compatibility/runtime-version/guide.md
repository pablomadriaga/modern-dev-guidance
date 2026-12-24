# Check the SQLite engine version in Python and Node.js

SQLite is embedded in the process that opens the database. The SQLite release, the version of Python or Node.js, and the version printed by the standalone `sqlite3` program are separate identifiers. Run `SELECT sqlite_version()` on the connection that the application actually uses. `sqlite_source_id()` adds the source check-in identifier when two builds report the same version. [SQLite runtime functions](https://sqlite.org/lang_corefunc.html#sqlite_version)

## CPython and the standard-library `sqlite3` module

Run this with the same `python` executable or virtual environment used by the application. The in-memory connection does not create a database file.

```python
import platform
import sqlite3
from contextlib import closing
with closing(sqlite3.connect(':memory:')) as db:
    engine, source = db.execute('SELECT sqlite_version(), sqlite_source_id()').fetchone()
    assert engine == sqlite3.sqlite_version
    print(platform.python_version(), engine, source)
```

On Windows, the official CPython build includes its own SQLite library. A Python build that includes a newer SQLite updates the standard-library module's engine. Check the SQLite version in the intended distribution before switching, then rerun the command with the new interpreter. A separate driver can package another SQLite engine for a specific application. The application then uses that driver's connection. Installing a standalone `sqlite3.exe` only changes the CLI you run. [Python standard-library reference](https://docs.python.org/3.14/library/sqlite3.html#sqlite3.sqlite_version) · [CPython 3.14.10 Windows build](https://github.com/python/cpython/blob/v3.14.10/PCbuild/readme.txt)

## Node.js and the built-in `node:sqlite` module

Save the example as `check-sqlite.mjs` and run it with the application's `node` executable.

```js
import { DatabaseSync } from 'node:sqlite';
const db = new DatabaseSync(':memory:');
try {
  const row = db.prepare('SELECT sqlite_version() AS engine, sqlite_source_id() AS source').get();
  console.log(process.version, row.engine, row.source);
} finally {
  db.close();
}
```

The official Node.js binary supplies the engine for `node:sqlite`. A different Node.js build can bundle a different SQLite patch. For example, the Node.js 22.23.5 release notes record an update to SQLite 3.54.1. When an application uses a separate npm SQLite driver, inspect its package and build options, then run the same SQL on its connection. Updating that driver and updating the built-in module are distinct operations. [Versioned Node.js API](https://nodejs.org/download/release/v24.23.0/docs/api/sqlite.html) · [Node.js 22.23.5 release notes](https://nodejs.org/en/blog/release/v22.23.5)

Compare the reported engine with the minimum for the feature and rerun the relevant behavior checks after an update. For example, dedicated `ALTER COLUMN … SET NOT NULL` syntax requires SQLite 3.53.0 or later. [Column nullability guide](../../schema/alter-not-null/guide.md) · [Foreign-key guide](../../integrity/enforce-foreign-keys/guide.md)

[Official source](https://sqlite.org/releaselog/3_54_1.html)

## Official updates

- 2026-12-07 · [SQLite 3.55.0](https://sqlite.org/chronology.html) · Release — The command-line shell adds .if, .elseif, .else and .endif for conditional scripts. [Details](https://sqlite.org/changes.html)

## Explore this guide

[Changes](runtime-version-changes.md) · [Official sources](runtime-version-sources.md) · [Documentary evidence](runtime-version-verification.md) · [History](runtime-version-history.md)

[Browse this area](../README.md)
