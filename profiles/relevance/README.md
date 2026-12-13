# Which guides should we review?

One [public issue](https://github.com/pablomadriaga/modern-dev-guidance/issues/new?template=catalog.yml) in English or Spanish is enough. Include a publication, the passage or upstream link, and which decision deserves review. Name a topic when no guide fits. You can also flag a false match by naming the file and linking the counterexample.

For example, [this announcement](https://github.com/actions/runner-images/issues/15253) concerns the toolchain available to jobs. A reviewer connected it to CI and Go. The [review](actions-go.json) can be reused across releases that repeat that announcement. Jobs with an explicitly installed compiler need separate investigation.

## Español

Podés ayudar con un [issue](https://github.com/pablomadriaga/modern-dev-guidance/issues/new?template=catalog.yml). Compartí el enlace público, el pasaje o aviso y la decisión que revisarías. Si falta una guía, indicá el tema. Para corregir una asociación, citá el archivo y un contraejemplo. El equipo se encarga de la parte técnica.

Por ejemplo, el [aviso sobre Go en las imágenes de CI](https://github.com/actions/runner-images/issues/15253) puede afectar a trabajos que usan el compilador preinstalado. Una sola [revisión](actions-go.json) permite reconocer ese mismo aviso en publicaciones de varias imágenes.

## Review files

Each accepted association has one JSON file. A maintainer checks the source and supplies the fingerprint. To review a patch, check the example publication, reference, review date, rationale, active guide or topic IDs, and the exact scope. Keep a separate file for a different signal. Run `node --test tests/relevance.test.mjs` from the repository root to check the format and detect duplicates.

| Scope | What the fingerprint identifies within a source and reader |
| --- | --- |
| `statement` | A linked line under the same heading. The reference alone cannot match a revised statement. |
| `field` | The same field and standard identifier at the same publication URL. Each observation keeps its own results. |
| `record` | One record ID and its exact content fingerprint. |

An accepted association requests review. It leaves the recommendation, support status, and tests unchanged. Check each release's status and context separately. Keep public URLs free of credentials and private parameters.
