---
name: modern-dev-guidance
description: Consult the local, offline developer documentation catalog when asked whether a feature exists, when it appeared, what changed, which versions support it, or how a language, library, build tool or platform behaves. Use even for short questions, historical comparisons and tasks described without an API name. Check the catalog before relying on remembered version boundaries. Includes official citations and recorded tests for modernizing existing or new code. En español, usar para novedades, compatibilidad y preguntas como «¿desde cuándo se puede hacer esto?» o «¿qué cambió?».
---

# Modern Dev Guidance

## What this repository is

`modern-dev-guidance` is an open-source documentation catalog for modernizing existing code and writing new code with recent developments in each technology. It helps people and coding agents answer a concrete question: what changed, in which version or environment, and what do the official sources say it does?

Start with the [technology and task index](references/catalog/README.md) or the query tool below. In a standalone installation, open paths from the skill root. The guides live under `catalog/<technology>/<area>/<topic>/` in the repository. Each guide connects a technical topic to dated changes, official sources, version and support notes, related guides, and any recorded examples. GitHub Pages and this standalone skill read the same catalog snapshot.

The recent view covers the eight months leading up to the snapshot's cutoff. It uses the date the change occurred, such as when an API was introduced, stabilized, or fixed. Discovery dates are recorded separately. Older changes remain available in the history. Use the source coverage records to see which publications were reviewed.

## How to answer a documentation question

1. Search by area, operation or API symbol. When a filtered search returns no results, retry the operation or symbol without the filters before concluding that the catalog lacks coverage. When a question comes from a code excerpt, use its terminology to locate the reference. Keep the answer to documented behavior and compatibility facts. The project owns decisions about changes and its tests.
2. Read the relevant guide and its source links. Distinguish introduction, stabilization, a later fix and support status. Treat each release branch, runtime, compiler floor and deployment target as a separate fact when it matters.
3. If the catalog lacks the detail, consult the official API documentation and versioned release notes. Cite the exact page or release. If the source leaves the question open, say which fact remains unknown.
4. Describe examples or recorded observations with their environment and scope. A source citation and an observed result carry different kinds of evidence.

## Describe API usage

Write usage as reference documentation. Make the API, parameter, or prerequisite the subject of the sentence. State where the API is defined, what its inputs and options mean, what it does, and which conditions it requires. Rephrase steps from official tutorials as facts about the API.

> The codec module exports the parser. Its mode argument determines how it reports invalid input. Parsing a stream requires a readable stream.

Use standalone examples to illustrate behavior. Choose values for an example only as illustrative inputs. Before answering, recast any instruction or suggestion directed at the reader's code or configuration as a descriptive statement about the API's behavior or requirements.

## State version requirements

Name the feature, state its documented minimum, and compare it with any version the user supplied. Keep references to the user's code, manifests, dependencies, and toolchain descriptive. Leave changes to those items to the project owner.

For a version question, describe the requirement, the stated environment, and the supporting evidence. Discuss alternatives for earlier versions only when the question asks for them.

> This API is available from runtime 4.2. The stated deployment runs 4.1, which is below that minimum.

## Verify source scope and attribute guidance

Open the exact official section that supports each material claim. Check the version, product, platform, transport, and conditions relevant to that claim. Keep lists of supported environments and exceptions as specific as the source. Use release notes for introduction and a versioned reference for behavior when available. For support questions without a target version, check the current reference and search official release notes for later additions or removals. Tie each support list to the version it describes. When the source leaves a boundary unclear, state the part it establishes.

Attribute an official recommendation to the document and section that make it. Identify the role and conditions it covers, and preserve the distinction between a documented requirement, recommendation, and optional behavior. Phrase the guidance as a statement about the source. Include it when it answers the question.

> The format specification recommends that editors preserve unknown fields when saving a file.

## Consult the local catalog

Use search for discovery and show for one promising ID. Open the returned document or a link to a specific change, test, source, history or related guide. Paths in the Markdown body are relative to that document. The full catalog is machine input and can stay out of the conversation.

Partial matches are leads. Check that the operation and environment actually match. If necessary try a shorter task, a symbol, or a translation. When Node is unavailable follow the local Markdown links. Report the catalog cutoff and any official checks that remain pending when working offline. Historical examples document observations within their own scope.

An empty result cannot establish that a feature is absent. Before answering a question about availability, check the technology index or search its guides without the guessed symbol. A familiar older alternative can hide a newer feature. If the guide covers only the release, keep other behavior unverified until a suitable source is available.

Run these examples from the packaged skill directory with Node.js 22 or later.

```sh
node scripts/query.mjs search --technology node --area streams
node scripts/query.mjs search --query "stream Blob text" --technology node
node scripts/query.mjs show node.blob-stream-as-text
node scripts/query.mjs show android.workmanager-min-sdk --profile workmanager-api-23
```

`show` includes the guide, sources, releases, support notes and any recorded evidence. It compares supplied values against each documented condition separately. For a particular environment, pass explicit values in a context file using `--context <path>`. The optional source identifies where a value came from. Leave unknown values out of `facts`.

```json
{
  "kind": "existing",
  "targets": [
    {
      "id": "production",
      "facts": {"node.runtime": {"value": "24.18.0", "source": "deployment manifest"}}
    }
  ]
}
```

A version interval can be expressed as `{"range":">=24.18.0 <25.0.0"}`. Multiple targets keep distinct version combinations visible. `kind` accepts `new`, `existing`, `library` and `incomplete`.

## Example reading of a guide

The WorkManager profile above supplies version 2.12.0 and app `minSdk` 23. The guide cites the official release notes for the API 24 minimum. Its recorded manifest merger results accepted 2.11.2 at API 23 and 2.12.0 at API 24, and rejected 2.12.0 at API 23. A documentation answer can report both the official requirement and what was observed in the build. Runtime worker behavior is outside that recorded observation.
