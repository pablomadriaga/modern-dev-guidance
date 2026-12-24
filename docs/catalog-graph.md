# Catalog graph and interoperability

Open the [local graph](http://127.0.0.1:4173/#graph) after running `node tools/build-surfaces.mjs` and `node tools/serve-pages.mjs`. Pick a relationship and a technology. The table groups resources and counts their guides. Selecting a row opens the connected guides and their links. Each guide also lists its peers with the resources that connect them.

## Direct technology relationships

Select **Technology relationships** in the graph and filter by either endpoint, for example [JDK](http://127.0.0.1:4173/?graph-relation=relationship&graph-tech=jdk&graph-visibility=all#graph). The packaged skill exposes the same records with `node scripts/query.mjs relationships --technology jdk`.

Each [record](../catalog/relationships.json) describes one role and scope. A guide points to the record through `referencesRelationship`. Its endpoints are `fromTechnology` and `toTechnology`. The components distinguish a plugin, the build JVM and the compiler even when they belong to the same technology. Each declaration identifies a source, a locator, a value and the date of consultation. A guide link identifies material to review.

The publisher records in this snapshot are declarations. Conflicting values for the same scope remain in conflict and missing evidence leaves the scope unknown. A local example belongs to its documented environment. No relationship is transitive. A series of links cannot establish support for a particular project.

## Browse the Markdown notes

Open a guide in the repository to reach its changes, official sources, tests, history and related guides through relative links. The [FlexBox guide](../catalog/android-jetpack/compose/compose-flexbox/guide.md) shows the path from a release through the the Android lab app checks. Use the full project folder in Obsidian to include notes and fixtures. Related links point to documentation about the connected capabilities.

Calendar rollover changes the Recent and Historical views. Keep the note paths fixed. In history notes, the view column describes the stated cutoff and the last column gives the first cutoff when a change falls outside the window. A change to a guide's documentation or recorded results updates its linked notes from the same event, source, and evidence records. [FlexBox history](../catalog/android-jetpack/compose/compose-flexbox/compose-flexbox-history.md) · [WorkManager history](../catalog/android-jetpack/background-work/workmanager-min-sdk/workmanager-min-sdk-history.md)

Each task folder contains `guide.md`, `guide.json` and four notes named `<task>-changes.md`, `<task>-sources.md`, `<task>-verification.md` and `<task>-history.md`. Place their links and the related guides in `Explore this guide` at the end of `guide.md`. Use `[Documentary evidence](<task>-verification.md)` for the evidence link and `# Documentary evidence` for its note heading. The heading may include the task after a middle dot. Keep the filename stable for existing links.

The build indexes the preceding guide prose so the title of a related guide does not become a search term for the current guide.

## Data exchange and meaning

The graph is generated from the same validated snapshot that Pages and the skill read. The two surfaces use the same JSON to compare provided versions with documented conditions. The project uses RDF in JSON-LD for interchange, SKOS concepts for technology identifiers and labels, and OWL classes and relationships to make each connection explicit. The JSON-LD context is embedded. The RDF data, Turtle vocabulary and SPARQL query are available from the local view. [JSON-LD 1.1](https://www.w3.org/TR/json-ld11/) · [SKOS](https://www.w3.org/TR/skos-reference/) · [OWL 2](https://www.w3.org/TR/owl2-primer/) · [SPARQL 1.1](https://www.w3.org/TR/sparql11-query/)

| What is connected | Relationship | Meaning |
| --- | --- | --- |
| Guide and source | `citesSource` | A source supports a change, a version or support note, or the guide itself. |
| Guide and change | `hasChange` | The guide references a specific catalog event by ID. Each change names its sources through `documentedBy`. |
| Guide and evidence record | `hasEvidence` | The guide owns the recorded result or pending check, along with its reproduction command when available. |
| Evidence record and test file | `evidenceFixture` | The record references a file. The file can be reused by other evidence records. |
| Guide and test file | `usesFixture` | At least one of the guide's evidence records points to the file. Results and commands belong to individual evidence records. |

The ontology declares two property chains. A source that documents a guide's change is cited by that guide. A test file referenced by a guide's evidence is used by that guide. The generator materializes those connections for the browser and includes support citations using the same code as the skill. RDF identifiers use the project's namespace. The local build and queries resolve the exported data from files.

## The same query in two representations

| Operation | Browser on the exported JSON-LD | SPARQL on the RDF graph |
| --- | --- | --- |
| Pick a relationship | Select the property used to join guides to resources. | `VALUES ?relation` restricts the graph pattern. |
| Filter by technology | Keep guides in the chosen technology before counting. | Bind `?technology` to a SKOS concept IRI before grouping. |
| Find what is shared | Group by resource and keep groups with at least two guides. | Group by resource and filter with `HAVING (COUNT(DISTINCT ?guide) > 1)`. |
| Inspect and navigate | Open the selected resource and follow its guide links, with individual evidence for test files. | The query returns guide IRIs. Follow `hasEvidence` and `evidenceFixture` for each evidence record. |

The snapshot has two Go guides that share `examples/go/http-modernization/http_test.go`. One verifies cross-origin request protection and the other checks connection reuse. The graph shows both commands and results under their respective guides.

The browser uses only the exported files. For an RDF repository such as GraphDB, import `dist/pages/catalog-graph.jsonld` and `dist/pages/ontology.ttl`, then open `dist/pages/shared-resources.rq` in its SPARQL editor. For a local check, install RDFLib and run `python tests/verify-rdf.py`. It compares the real SPARQL results with the browser's query logic and checks the exported property chains. [GraphDB import documentation](https://graphdb.ontotext.com/documentation/11.3/loading-data-using-the-workbench.html)

## Sources pending review

The local server can also display a separate RDF impact layer. `Candidate` nodes point to the archived official source and to `ImpactAssessment` nodes. Assessments carry why a candidate `mayAffectGuide` and keep the impact distinct from reviewed catalog changes and evidence of behavior. The current Android reader supplies the candidate's exact subject or artifact. Shared citations and release versions add context once a match is established.

When a source is reviewed and its change recorded, the catalog can retain the candidate key, official source and capture fingerprints. The graph preserves that candidate ID and connects it through `hasReview` to a `CandidateReview`. The review links to the catalog event through `adoptedChange`, to the guide through `reviewedGuide`, and to any recorded observation through `verifiedBy`. Replaying the same discovery leaves it out of the pending layer. A different matched source block has its own key.

The FlexBox example links the official announcement with the one-item cap observed in the Android lab app and its catalog documentation. The review and its provenance travel with the JSON-LD export. [Reviewed Android sources](http://127.0.0.1:4173/?graph-tech=android-jetpack#graph)
