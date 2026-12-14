# Contributing to modern-dev-guidance

[Español](docs/es/CONTRIBUTING.md) · [Project overview](README.md)

Contributions in English and Spanish are welcome. The catalog uses English as its main language. You can help at any of these levels.

Build on a previous review by naming its guide, event or evidence ID. Share only the new passage, version or exception and its primary source. If the question remains open, explain what is missing and what evidence would settle it. List any other guides that share the same scope so one review can help them all.

An [issue](https://github.com/pablomadriaga/modern-dev-guidance/issues/new?template=catalog.yml) is enough to share a source, a test result, or a correction. Use [Discussions](https://github.com/pablomadriaga/modern-dev-guidance/discussions) for questions or technology proposals, and open a pull request if you already have a change. The [coverage view](https://pablomadriaga.github.io/modern-dev-guidance/#coverage) lists publications and periods that still need review.

| Contribution | What to share |
| --- | --- |
| Report a change | A primary source, the release or event date, and the behavior or capability affected. Add the first known version or environment if you have it. |
| Connect a publication to a guide | Link the passage or upstream announcement, name the guide or topic, and explain which decision to revisit. One example is enough. [How this review is reused](profiles/relevance/README.md) |
| Verify a result | A guide or event ID, the exact toolchain and target, steps or a small fixture, and expected and observed results. A failed check or a compatibility limit is evidence too. |
| Write or review a guide | The capability, applicable versions, behavior, and official sources. Add an example or a reproducible observation when available. |

## From a report to a guide

1. **Record the source.** Reuse or add a source in `catalog/sources.json`. Record the event in `catalog/events.json` with the date it happened and the separate date it was found. Update `catalog/coverage.json` for the source and interval you reviewed. Keep unreviewed publications and gaps visible.
2. **Document the change.** Use `catalog/<technology-id>/<area>/<task>/`. Give the area a `README.md` that orients the reader and links the related tasks. Use the part of the stable guide ID after its first dot as the task directory. Add the guide, its structured record and the four linked notes. Describe the API or behavior, its date and version, the applicable environments, and any documented limits. [Task layout](docs/catalog-graph.md#browse-the-markdown-notes)
3. **Attach evidence.** Add the smallest useful fixture under `examples/` when a new check is needed. Record commands, versions, target and observed results in `catalog/evidence.json`. Name the claim exercised by the fixture and record any version boundaries or cases it covers.
4. **Review the scope.** A technology reviewer checks whether the sources and observations support the stated date, versions, and behavior. Mark pending environments explicitly. As a change leaves the eight-month view, keep its original record and evidence in the historical catalog. [Data design](DISENO.md#modelo-de-datos-y-compatibilidad)

From the repository root with Node.js 22 or later, build the catalog and run the local checks. If the contribution changes a fixture or relies on its results, run that fixture with the documented toolchain.

```sh
node tools/build-surfaces.mjs
node --test
```

## Review and credit

Use the primary source and pin an upstream revision when a specific external file matters. For adapted material, identify the original path, author or project, license and local changes in the contribution. [Attribution](THIRD_PARTY_NOTICES.md)

Check release notes for the date, reference or migration docs for semantics, and any available maintainer discussion for limits and backports. When citing community size, record the role counted and the date in the upstream source. Version applicability still comes from the technical records and the observed check. [Source selection](docs/catalog-sources.md)

Credit reporters, testers, authors and reviewers in the contribution or release summary with their consent. If you want to review a technology regularly, start by verifying a case or reviewing a guide and state the versions and environments you can cover.
