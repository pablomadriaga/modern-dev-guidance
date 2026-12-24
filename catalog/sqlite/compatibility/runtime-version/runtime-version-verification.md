# Documentary evidence

The archived response and the matched block identify this [official source](https://sqlite.org/releaselog/3_54_1.html). See the [change record](runtime-version-changes.md) and [capture metadata](runtime-version-sources.md).

## Reproduction notes

On 2026-12-02, Windows x64 returned these engine versions from in-memory connections:
| Executable | SQLite |
| --- | --- |
| CPython 3.12.10 | 3.49.1 |
| CPython 3.14.10, portable | 3.50.4 |
| Node.js 24.23.0, portable | 3.54.1 |

CPython's `sqlite3.sqlite_version` matched the result from SQL. Both snippets reported a source identifier. For a deployed app, run the version query through its actual driver before and after changing the runtime or package and rerun the feature test. The measurements above cover the listed Windows builds.

[Browse this guide](guide.md)
