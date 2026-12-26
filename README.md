# modern-dev-guidance

Modern Dev Guidance is an open-source catalog and skill for people and AI coding agents, including Codex and Claude Code.

[Browse the catalog](https://pablomadriaga.github.io/modern-dev-guidance/) · [Download the skill for Codex or Claude Code](https://github.com/pablomadriaga/modern-dev-guidance/releases/download/skill-v1.0.1/modern-dev-guidance.zip) · [Releases](https://github.com/pablomadriaga/modern-dev-guidance/releases) · [First release announcement (EN / ES)](https://github.com/pablomadriaga/modern-dev-guidance/discussions/1) · [Español](docs/es/README.md) · [Contribute](CONTRIBUTING.md)

## Mission

Publish guides to modernize existing code and write new code using recent developments in each technology. Document what changed, the earliest applicable version, the environments it applies to, and the supporting evidence. Cite official sources and include reproducible checks when available.

The skill and the catalog were developed together. You can use either independently. We strongly recommend using both. Each task starts from the current guides on GitHub as soon as a technical question is clear. New guides are available without reinstalling the skill.

## From a guide to a project decision

The [skill in this checkout](skill/modern-dev-guidance/SKILL.md) answers factual questions directly. For design and implementation work, it asks the agent to revisit assumptions, look for real uses and setbacks reported in the last 30 days, and explore new combinations of familiar techniques. The agent compares promising alternatives with a baseline and measures what matters to the project. The catalog supplies evidence. The choice depends on the project's constraints and results.

For example, the [Blob guide](catalog/node/streams/blob-stream-as-text/guide.md) documents when a shorter decoding API became available. To evaluate a change, the agent can compare both implementations on the same files, check split characters and invalid bytes, then measure processing time. Offline, the agent can still run local checks and identify which recent evidence it could not review.

<!-- catalog-navigation:start -->
## Catalog topics

[Full tree](catalog/TREE.md) · 48 topics · 87 areas · 92 guides

[Agent Client Protocol](catalog/acp/README.md) · [Android build](catalog/android-build/README.md) · [Android Jetpack and Compose](catalog/android-jetpack/README.md) · [Android platform](catalog/android-platform/README.md) · [Build and release tooling](catalog/build-release/README.md) · [C](catalog/c/README.md) · [Continuous integration](catalog/ci/README.md) · [C++](catalog/cpp/README.md) · [curl and libcurl](catalog/curl/README.md) · [ESP-IDF](catalog/esp-idf/README.md) · [Expo](catalog/expo/README.md) · [Express](catalog/express/README.md) · [Fastify](catalog/fastify/README.md) · [FreeRTOS](catalog/freertos/README.md) · [Git](catalog/git/README.md) · [Go](catalog/go/README.md) · [Gradle](catalog/gradle/README.md) · [I²C](catalog/i2c/README.md) · [I²S](catalog/i2s/README.md) · [Java](catalog/java/README.md) · [JavaScript and ECMAScript](catalog/javascript/README.md) · [Java Development Kit (JDK)](catalog/jdk/README.md) · [JSON-LD](catalog/json-ld/README.md) · [JSON Schema](catalog/json-schema/README.md) · [JSONPath](catalog/jsonpath/README.md) · [Kotlin](catalog/kotlin/README.md) · [Markdown](catalog/markdown/README.md) · [Model Context Protocol](catalog/mcp/README.md) · [Next.js](catalog/nextjs/README.md) · [Node.js](catalog/node/README.md) · [NVS](catalog/nvs/README.md) · [OpenAI GPT-Live](catalog/openai-live/README.md) · [OpenAPI](catalog/openapi/README.md) · [OpenTelemetry](catalog/opentelemetry/README.md) · [Opus](catalog/opus/README.md) · [PostgreSQL](catalog/postgresql/README.md) · [PowerShell](catalog/powershell/README.md) · [Python (CPython)](catalog/python/README.md) · [R](catalog/r/README.md) · [React](catalog/react/README.md) · [React Native](catalog/react-native/README.md) · [REST](catalog/rest/README.md) · [SQLite](catalog/sqlite/README.md) · [TLS](catalog/tls/README.md) · [TypeScript](catalog/typescript/README.md) · [Web platform](catalog/web/README.md) · [WebRTC](catalog/webrtc/README.md) · [Windows](catalog/windows/README.md)

<!-- catalog-navigation:end -->

## What the download contains

The skill includes its instructions, nine method documents and the license. It checks the [live catalog tree](https://github.com/pablomadriaga/modern-dev-guidance/blob/main/catalog/TREE.md), follows relevant sources and looks beyond the catalog. If the agent can only see a link or an error, it tries another way to read the file. When asked about a test, it reads the guide's **Documentary evidence** section. Without network access it works with project evidence and identifies what remains unverified. The [catalog](catalog/README.md) is also available in a repository checkout.

## About the author

Created and maintained by **Juan Pablo Madriaga**.

[GitHub](https://github.com/pablomadriaga) · [LinkedIn](https://www.linkedin.com/in/pablomadriaga/) · [Medium](https://medium.com/@pablomadriaga)

## Project origins

Modern Dev Guidance draws inspiration from Google Chrome's Modern Web Guidance for its task-based guides and from Upstash's Context7 for bringing current documentation into a coding agent's workflow. [Modern Web Guidance](https://github.com/GoogleChrome/modern-web-guidance) · [Context7](https://github.com/upstash/context7) · [Third-party references and attribution](THIRD_PARTY_NOTICES.md)

## Install and use in Codex

1. Download `modern-dev-guidance.zip` from the [release](https://github.com/pablomadriaga/modern-dev-guidance/releases/tag/skill-v1.0.1).
2. Extract the entire `modern-dev-guidance` folder into `.agents/skills/` in the root of the project you open in Codex. The entrypoint should be at `.agents/skills/modern-dev-guidance/SKILL.md`. To make it available in all your local projects, use `~/.agents/skills/` instead.
3. Open the project in Codex and mention `$modern-dev-guidance` in a prompt. In Codex CLI or the IDE extension you can select it from `/skills` or the `$` picker. Restart Codex if the skill does not appear. [OpenAI documentation on local skills](https://learn.chatgpt.com/docs/build-skills#where-codex-loads-local-skills)

```text
$modern-dev-guidance What version of Go introduced slices.Backward?
Explain how it handles the original indices and cite the official sources.
```

When upgrading from a bundled release, back up your old skill directory and replace it as a unit. Unpacking over it can leave outdated guides and scripts in place. The skill itself requires no Node.js installation.

## Install and use in Claude Code

Extract the entire `modern-dev-guidance` folder from the same ZIP into `.claude/skills/` in your project, or into `~/.claude/skills/` for personal use. Open Claude Code and invoke `/modern-dev-guidance` with your question. [Claude Code skill documentation](https://code.claude.com/docs/en/skills)

```text
/modern-dev-guidance What changed in curl 8.23.0 when --no-clobber encounters an existing output file?
```

The catalog and skill are free to download and use under Apache-2.0. Each agent's access and usage limits still apply.

## Contribute

English and Spanish contributions are welcome. A first contribution can be one official release note with a version, a compatibility result from your environment, or a correction to a guide.

- [Report a source, observation, or correction](https://github.com/pablomadriaga/modern-dev-guidance/issues/new?template=catalog.yml)
- [Ask a question or propose a technology in Discussions](https://github.com/pablomadriaga/modern-dev-guidance/discussions)
- [Find open source coverage gaps](https://pablomadriaga.github.io/modern-dev-guidance/#coverage)
- [Read the contribution guide](CONTRIBUTING.md) for the catalog format, checks, and pull requests.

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

## Preview the catalog locally

```sh
node tools/build-surfaces.mjs
node tools/serve-pages.mjs
```

Open [the local Pages view](http://127.0.0.1:4173/) while the server is running. The build updates the catalog and `dist/pages/` and leaves the standalone package untouched. The view includes task search, technology filters, compatibility facts, sources, and recent and historical changes.

Search the catalog from this checkout with Node.js 22 or later. Paths in the output are relative to the repository root.

```sh
node tools/query.mjs search --query "leer Blob por partes" --technology node
node tools/query.mjs search --technology node --area streams
node tools/query.mjs show node.blob-stream-as-text
```

Each guide has an evidence graph for its official sources, dated changes, and recorded checks. The FlexBox page documents the compile SDK requirement, and the WorkManager page shows the manifest merger results at API levels 23 and 24. [FlexBox](https://pablomadriaga.github.io/modern-dev-guidance/?guide=android.compose-flexbox#guides) · [WorkManager](https://pablomadriaga.github.io/modern-dev-guidance/?guide=android.workmanager-min-sdk#guides)

Use the [catalog graph](https://pablomadriaga.github.io/modern-dev-guidance/#graph) to find and open guides that share sources, changes or test files. The same relationships are available as [RDF, OWL and a SPARQL query](docs/catalog-graph.md).

### Verify Pages and the catalog CLI

```sh
node --test "tests/*.test.mjs"
node tests/verify-pages.mjs
```

The second command uses a local Chromium browser. Pass `--browser <path>` if needed. It compares the website with the repository CLI across all guides.

### Build the skill independently

Run `python tools/build-skill.py` with Python 3.10 or later. It packages [the skill](skill/modern-dev-guidance/SKILL.md), its method files and the license in `dist/skill/modern-dev-guidance/` and `dist/skill/modern-dev-guidance.zip`. Skill releases use `skill-vX.Y.Z` tags. Catalog releases use their own `v…` tags. The catalog build leaves the skill untouched.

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

The [release history](docs/catalog-sources.md) links to the guides introduced in each update and their recorded commands. Use the guide's evidence to choose a fixture that matches the toolchain you have.

## License and attribution

Apache-2.0. See the [license](LICENSE) and the [upstream references and attribution](THIRD_PARTY_NOTICES.md).
