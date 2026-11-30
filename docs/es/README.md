# modern-dev-guidance

Este catálogo de código abierto reúne documentación para modernizar código existente o nuevo. Cubre cambios en plataformas, herramientas y APIs de desarrollo. Cada guía enlaza fuentes oficiales y registra qué cambió, cuándo, en qué versiones y entornos aplica, y qué se observó en los ejemplos del catálogo.

[Catálogo en línea](https://pablomadriaga.github.io/modern-dev-guidance/) · [Descargar la skill](https://pablomadriaga.github.io/modern-dev-guidance/modern-dev-guidance.zip) · [English](../../README.md) · [Cómo contribuir](CONTRIBUTING.md)

- **Consultá por tecnología o por tarea.** La vista local de Pages y la skill consultan la misma documentación, con requisitos de versión, fuentes oficiales, ejemplos e histórico.
- **Ayudá a mantenerlo actualizado.** Reportá una novedad, reproducí un ejemplo del catálogo o escribí y revisá una guía. [Cómo contribuir](CONTRIBUTING.md)

## Inicio local

Desde la raíz, con Node.js 22 o posterior, generá Pages y la skill. El servidor imprime la dirección local de la vista.

```sh
node tools/build-surfaces.mjs
node tools/serve-pages.mjs
```

Buscá una tarea desde la vista o consultá la skill empaquetada con estos comandos.

```sh
node dist/skill/modern-dev-guidance/scripts/query.mjs search --query "recorrer eventos del más reciente al más antiguo" --technology go
node dist/skill/modern-dev-guidance/scripts/query.mjs show go.reverse-slice
```

La segunda consulta muestra la ficha de `slices.Backward`, su piso de versión y sus fuentes. [Instrucciones de la skill](../../dist/skill/modern-dev-guidance/SKILL.md)

Cada ficha tiene un grafo que vincula fuentes, cambios y comprobaciones registradas. La ficha de FlexBox documenta el requisito de `compileSdk`. La de WorkManager registra los resultados del manifest merger en los niveles de API 23 y 24. [FlexBox](https://pablomadriaga.github.io/modern-dev-guidance/?guide=android.compose-flexbox#guides) · [WorkManager](https://pablomadriaga.github.io/modern-dev-guidance/?guide=android.workmanager-min-sdk#guides)

Abrí el [grafo general](https://pablomadriaga.github.io/modern-dev-guidance/#graph) para buscar guías que comparten fuentes, cambios o archivos de prueba y saltar entre ellas. La vista permite descargar los datos RDF, el vocabulario OWL y la consulta SPARQL. [Modelo y consultas](../catalog-graph.md)

## Estado del catálogo

El índice generado contiene las guías, áreas, tecnologías, cambios fechados y el corte de la ventana de ocho meses. Podés navegar por tecnología, área y tarea en Markdown o usar los filtros de Pages y la skill. [Catálogo](../../catalog/README.md) · [Índice generado](../../dist/catalog.json) · [Cobertura](../../catalog/coverage.json)

Todas las guías enlazan en Markdown los cambios, sus fuentes oficiales, las pruebas, otras guías y el histórico. Podés empezar por [FlexBox](../../catalog/android-jetpack/compose/compose-flexbox/guide.md) o [WorkManager](../../catalog/android-jetpack/background-work/workmanager-min-sdk/guide.md) desde un editor u Obsidian.

[Licencia Apache-2.0](../../LICENSE) · [Atribución](../../THIRD_PARTY_NOTICES.md)
