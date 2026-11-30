# Initial catalog implementation plan

**Goal** · Reproduce the five design cases and produce the first local, versioned catalog index from files in this folder.

**Spec** · [Design](../../../DISENO.md) and [validation](../../../VALIDACION.md).

**Architecture** · Standalone fixtures run with the relevant installed tools. The Node.js generator validates local records and embeds the guide Markdown in one deterministic JSON artifact. The source snapshot records the scope of the observations and the gap in each source track.

## Constraints

- Work in the existing folder. The snapshot, fixtures and generated index use local paths and require neither Git metadata nor an upstream checkout.
- Use JSON as the YAML 1.2 compatible subset for the first set of structured source files. Use Markdown for guide prose. Use Node.js built-ins for generation and its tests.
- The index carries schema and catalog versions, a dated eight-calendar-month view, a historical view, evidence kinds, source coverage and stable identifiers. Page and skill integration belong to the second milestone.
- Evidence is scoped to the environments actually verified. Android compilation and behavior are recorded independently.

## Tasks

1. Add a real CLI test that copies just the required project files to a temporary directory, builds twice, checks all five guides, checks the digest, and exercises an unresolved reference and a moving date cutoff. Run it before writing the generator.
2. Add the source records under `catalog/`, the output contract under `schemas/`, and `tools/build-catalog.mjs`. Ensure invalid records fail before output is written. Run the CLI tests.
3. Reproduce the Go, Node.js, PowerShell, Android and web cases using checked-in files under `examples/`. Record exact commands, observed environments, test scope, and pending cells in the source catalog.
4. Generate `dist/catalog.json` and its SHA-256 sidecar. Re-run generation from an isolated copy without upstream, compare the bytes, and verify the documented commands with the final files.
