# modern-dev-guidance

This open-source catalog provides documentation for modernizing existing code and writing new code with current APIs. It covers changes in development platforms, tools, and APIs. Each guide links to official sources and records what changed, when it changed, which versions and environments it affects, and what the catalog observed in its examples.

[Browse the catalog](https://pablomadriaga.github.io/modern-dev-guidance/) · [Download the skill](https://pablomadriaga.github.io/modern-dev-guidance/modern-dev-guidance.zip) · [Español](docs/es/README.md) · [Contribute](CONTRIBUTING.md)

- **Look up a technology or task.** The Pages view and the skill retrieve the same documentation, including version requirements, official sources, examples, and historical changes.
- **Help keep the catalog current.** [Report a change, reproduce a result, or write and review a guide](CONTRIBUTING.md).

The generated index records the current guides, areas, technology tracks, dated events and eight-month window. [Browse the catalog](catalog/README.md) · [Generated index](dist/catalog.json) · [Source selection and release history](docs/catalog-sources.md)

| Where | What you will find |
| --- | --- |
| [`catalog/`](catalog/) | Guide folders by technology, plus official sources, dated changes, support, review coverage, and observed results. |
| [`examples/`](examples/) | Small fixtures that reproduce specific claims in the guides. |
| [`site/`](site/) and [`skill/`](skill/) | The Pages view and agent instructions. |
| [`tools/`](tools/) and [`tests/`](tests/) | Local catalog builds and checks. |
| [`upstream/modern-web-guidance/`](upstream/modern-web-guidance/) | Optional Git submodule with the pinned Chrome reference. |

## Build the catalog

Run from this folder with Node.js 22 or later:

```sh
node tools/build-catalog.mjs
node --test tests/catalog.test.mjs
```

Open [dist/catalog.json](dist/catalog.json) for the generated index and [dist/catalog.sha256](dist/catalog.sha256) for its checksum. Generation reads local records and guide Markdown, using Node.js built-ins. The test builds from a copy containing only the generator, catalog and example files.

To inspect the pinned Chrome reference in a fresh Git checkout, run `git submodule update --init -- upstream/modern-web-guidance`.

The default cutoff comes from `catalog/snapshot.json`. Use `--as-of YYYY-MM-DD` for a later window and `--out DIR` to keep that result separate. Dates move events between the recent and historical views. They do not create new evidence or extend the reviewed source periods.

```sh
node tools/build-catalog.mjs --as-of 2027-04-13 --out dist-april
```

Open a technology and choose its area. The [Node.js HTTP area](catalog/node/http/README.md), for example, links to `catalog/node/http/http-request-cancellation/`. The guide keeps the stable ID `node.http-request-cancellation`. Each task folder contains `guide.md`, `guide.json` and four linked notes. Pages and the skill also expose area references. [Catalog home](catalog/README.md) · [Index schema](schemas/catalog-index.schema.json) · [Evidence](catalog/evidence.json) · [Coverage](catalog/coverage.json)

Every guide links to its recorded changes, official sources, tests, related guides and history in Markdown. Try the [FlexBox guide](catalog/android-jetpack/compose/compose-flexbox/guide.md) or the [WorkManager guide](catalog/android-jetpack/background-work/workmanager-min-sdk/guide.md) from an editor or Obsidian.

## Open the local Pages view and use the skill

```sh
node tools/build-surfaces.mjs
node tools/serve-pages.mjs
```

Open [the local Pages view](http://127.0.0.1:4173/) while the server is running. The build places the static page in `dist/pages/` and the standalone skill in `dist/skill/modern-dev-guidance/`. Both packages use the same catalog snapshot. The view includes task search, technology filters, compatibility facts, sources, and recent and historical changes.

The [skill entrypoint](dist/skill/modern-dev-guidance/SKILL.md) describes how to retrieve a guide, check version requirements, and consult the cited sources. The [download](https://pablomadriaga.github.io/modern-dev-guidance/modern-dev-guidance.zip) contains the complete skill folder. Extract it and run the commands in its `SKILL.md` with Node.js 22 or later.

```sh
node dist/skill/modern-dev-guidance/scripts/query.mjs search --query "leer Blob por partes" --technology node
node dist/skill/modern-dev-guidance/scripts/query.mjs search --technology node --area streams
node dist/skill/modern-dev-guidance/scripts/query.mjs show node.blob-stream-as-text
```

Each guide has an evidence graph for its official sources, dated changes, and recorded checks. The FlexBox page documents the compile SDK requirement, and the WorkManager page shows the manifest merger results at API levels 23 and 24. [FlexBox](https://pablomadriaga.github.io/modern-dev-guidance/?guide=android.compose-flexbox#guides) · [WorkManager](https://pablomadriaga.github.io/modern-dev-guidance/?guide=android.workmanager-min-sdk#guides)

Use the [catalog graph](https://pablomadriaga.github.io/modern-dev-guidance/#graph) to find and open guides that share sources, changes or test files. The same relationships are available as [RDF, OWL and a SPARQL query](docs/catalog-graph.md).

### Verify Pages and skill parity

```sh
node --test
node tests/verify-pages.mjs
```

The second command uses a local Chromium browser. Pass `--browser <path>` if needed. It compares the website's catalog data and lookup results with the standalone CLI on a local project subpath.

## Reproduce the original cases

Run each fixture with its installed toolchain. A successful check applies to the reported environment.

| Case | Command | Check |
| --- | --- | --- |
| Go | `pwsh -NoProfile -File examples/go/reverse-events/verify.ps1` | With Go 1.27, tests baseline and modern traversal, applies the selected analyzer in a temporary module, then checks the forward-order and Go 1.22 language controls. |
| Node.js | `node --test examples/node/blob-text-stream.test.mjs` | Checks split UTF-8, invalid bytes and incremental output on the native and compatible paths. The fixture checks the partition it needs without requiring an exact chunk count. |
| PowerShell | `pwsh -NoProfile -File examples/powershell/verify-implicit-table.ps1` | Checks the implicit process table, explicit columns, and the raw object pipeline. |
| Android | `node examples/android/verify.mjs --sdk-root <SDK> --javac <JAVAC>` | Compiles the guarded intent with SDK 37.0 and the legacy intent with 36.1, then verifies the modern class is unavailable on 36.1. |
| Web | `node examples/web/verify.mjs --browser <CHROMIUM>` | Checks computed CSS, growth, scroll, shrink and form data in a headless Chromium browser. A control removes the CSS declaration. |

Replace the Android and browser placeholders with quoted local paths. Android also accepts `ANDROID_HOME` or `ANDROID_SDK_ROOT` and `JAVA_HOME`. The web fixture also accepts `CHROME_PATH`. On Windows PowerShell 5.1, use `powershell.exe -NoProfile -ExecutionPolicy RemoteSigned -File examples/powershell/verify-implicit-table.ps1` to test its explicit fallback in an isolated process.

The Android selector still needs device tests on API 36 and 37. Firefox 151 and 152, further runtime cells, and source triage also remain open. The catalog marks those gaps alongside the observed results.

The [release history](docs/catalog-sources.md) links to the guides introduced in each update and their recorded verification commands. Use the guide's evidence to choose a fixture that matches the toolchain you have.

## License and attribution

Apache-2.0. See the [license](LICENSE) and the [upstream references and attribution](THIRD_PARTY_NOTICES.md).
