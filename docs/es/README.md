# modern-dev-guidance

Modern Dev Guidance es un catálogo y una skill de código abierto para personas y agentes de programación como Codex y Claude Code.

[Catálogo en línea](https://pablomadriaga.github.io/modern-dev-guidance/) · [Descargar la skill para Codex o Claude Code](https://github.com/pablomadriaga/modern-dev-guidance/releases/download/skill-v1.0.1/modern-dev-guidance.zip) · [Versiones publicadas](https://github.com/pablomadriaga/modern-dev-guidance/releases) · [English](../../README.md)

## Misión

Publicar guías para modernizar código existente y escribir código nuevo aprovechando las novedades de cada tecnología. Documentar qué cambió, desde qué versión aplica, en qué entornos y con qué evidencia. Citar fuentes oficiales e incluir comprobaciones reproducibles cuando estén disponibles.

La skill y el catálogo se desarrollaron juntos. Podés usarlos por separado. Recomendamos firmemente usarlos en conjunto. En cada tarea, apenas se identifica la duda técnica, el agente consulta las guías vigentes en GitHub. Podés aprovechar las nuevas guías sin reinstalar la skill.

## De una guía a una decisión de proyecto

La [skill de esta copia del repositorio](../../skill/modern-dev-guidance/SKILL.md) responde directamente las consultas puntuales. Al diseñar o implementar una solución, le pide al agente que revise sus supuestos, investigue experiencias de uso y dificultades publicadas en los últimos 30 días y explore nuevas combinaciones de técnicas conocidas. El agente compara las alternativas prometedoras con una solución de referencia y mide lo que importa en el proyecto. El catálogo aporta evidencia. La elección depende de las condiciones del proyecto y de los resultados.

Por ejemplo, la [guía de Blob](../../catalog/node/streams/blob-stream-as-text/guide.md) documenta desde cuándo existe una forma más breve de decodificar texto. Para evaluar un cambio, el agente puede comparar ambas implementaciones con los mismos archivos, verificar cómo manejan caracteres divididos entre bloques y bytes inválidos y luego medir el tiempo de procesamiento. Sin conexión, puede realizar pruebas locales e indicar qué evidencia reciente quedó sin consultar.

## Qué incluye la descarga

La skill contiene las instrucciones, nueve documentos de método y la licencia. El agente consulta el [árbol del catálogo en línea](https://github.com/pablomadriaga/modern-dev-guidance/blob/main/catalog/TREE.md), verifica las fuentes pertinentes e investiga también fuera del catálogo. Si solo encuentra un enlace o recibe un error, el agente cambia de vía para leer el archivo. Ante una consulta sobre una prueba, verifica el registro enlazado. Sin red trabaja con la evidencia del proyecto e identifica qué queda pendiente de verificación. Una copia del repositorio también permite leer las [guías](../../catalog/README.md) sin conexión.

## Sobre el autor

Creado y mantenido por **Juan Pablo Madriaga**.

[GitHub](https://github.com/pablomadriaga) · [LinkedIn](https://www.linkedin.com/in/pablomadriaga/) · [Medium](https://medium.com/@pablomadriaga)

## Origen del proyecto

Modern Dev Guidance se inspiró en las guías por tarea de Modern Web Guidance, de Google Chrome, y en la forma en que Context7, de Upstash, pone documentación actualizada al alcance de los agentes mientras programan. [Modern Web Guidance](https://github.com/GoogleChrome/modern-web-guidance) · [Context7](https://github.com/upstash/context7) · [Referencias y atribución](../../THIRD_PARTY_NOTICES.md)

## Instalar y usar en Codex

1. Descargá `modern-dev-guidance.zip` de la [release](https://github.com/pablomadriaga/modern-dev-guidance/releases/tag/skill-v1.0.1).
2. Extraé la carpeta completa en `.agents/skills/` en la raíz de tu proyecto. El archivo de entrada queda en `.agents/skills/modern-dev-guidance/SKILL.md`. Para usarla en todos tus proyectos locales, extraela en `~/.agents/skills/`.
3. Abrí el proyecto en Codex y mencioná `$modern-dev-guidance` en la consulta. En la CLI o la extensión del IDE también podés seleccionarla con `/skills` o desde el selector `$`. Si no aparece, reiniciá Codex. [Documentación oficial de OpenAI](https://learn.chatgpt.com/docs/build-skills#where-codex-loads-local-skills)

```text
$modern-dev-guidance ¿Desde qué versión de Go existe slices.Backward?
Explicá qué pasa con los índices originales y citá las fuentes oficiales.
```

Si actualizás desde una versión que incluía las guías, guardá una copia de la carpeta anterior y reemplazala completa. Extraer encima puede dejar guías y scripts viejos. La skill funciona sin instalar Node.js.

## Instalar y usar en Claude Code

Extraé la carpeta completa `modern-dev-guidance` del mismo ZIP en `.claude/skills/` en tu proyecto, o en `~/.claude/skills/` para uso personal. Abrí Claude Code y usá `/modern-dev-guidance` con tu consulta. [Documentación de skills de Claude Code](https://code.claude.com/docs/en/skills)

```text
/modern-dev-guidance ¿Qué cambió en curl 8.23.0 cuando --no-clobber encuentra un archivo de salida que ya existe?
```

El catálogo y la skill son gratuitos bajo la licencia Apache-2.0. El uso de cada agente se rige por el acceso y los límites de tu cuenta.

## Colaborá con el catálogo

Podés aportar en español o inglés. Una primera contribución puede ser una nota de lanzamiento oficial, el resultado de una prueba en tu entorno o una corrección a una ficha.

- [Reportá una fuente, una observación o una corrección](https://github.com/pablomadriaga/modern-dev-guidance/issues/new?template=catalog.yml).
- [Hacé una pregunta o proponé una tecnología en Discussions](https://github.com/pablomadriaga/modern-dev-guidance/discussions).
- [Consultá qué fuentes faltan revisar](https://pablomadriaga.github.io/modern-dev-guidance/#coverage).
- [Leé la guía de contribución](CONTRIBUTING.md) para conocer el formato y las pruebas.

## Inicio local

Desde la raíz, con Node.js 22 o posterior, generá el catálogo y Pages. El paquete descargable se mantiene por separado. El servidor imprime la dirección local de la vista.

```sh
node tools/build-surfaces.mjs
node tools/serve-pages.mjs
```

Desde la raíz del repositorio podés consultar el catálogo con Node.js 22 o posterior. Las rutas que devuelve el buscador parten de esa raíz.

```sh
node tools/query.mjs search --query "recorrer eventos del más reciente al más antiguo" --technology go
node tools/query.mjs show go.reverse-slice
```

La segunda consulta muestra la ficha de `slices.Backward`, su piso de versión y sus fuentes. [Instrucciones de la skill](../../skill/modern-dev-guidance/SKILL.md)

## Construcción independiente de la skill

Ejecutá `python tools/build-skill.py` con Python 3.10 o posterior. Genera la carpeta `dist/skill/modern-dev-guidance/` y el archivo `dist/skill/modern-dev-guidance.zip` con la entrada, los métodos y la licencia. La skill usa etiquetas `skill-vX.Y.Z`. El catálogo conserva sus propias etiquetas `v…`.

Cada ficha tiene un grafo que vincula fuentes, cambios y comprobaciones registradas. La ficha de FlexBox documenta el requisito de `compileSdk`. La de WorkManager registra los resultados del manifest merger en los niveles de API 23 y 24. [FlexBox](https://pablomadriaga.github.io/modern-dev-guidance/?guide=android.compose-flexbox#guides) · [WorkManager](https://pablomadriaga.github.io/modern-dev-guidance/?guide=android.workmanager-min-sdk#guides)

Abrí el [grafo general](https://pablomadriaga.github.io/modern-dev-guidance/#graph) para buscar guías que comparten fuentes, cambios o archivos de prueba y saltar entre ellas. La vista permite descargar los datos RDF, el vocabulario OWL y la consulta SPARQL. [Modelo y consultas](../catalog-graph.md)

<!-- catalog-navigation:start -->
## Temas del catálogo

[Árbol completo](../../catalog/TREE.md) · 48 temas · 87 áreas · 92 guías

[Agent Client Protocol](../../catalog/acp/README.md) · [Android build](../../catalog/android-build/README.md) · [Android Jetpack and Compose](../../catalog/android-jetpack/README.md) · [Android platform](../../catalog/android-platform/README.md) · [Build and release tooling](../../catalog/build-release/README.md) · [C](../../catalog/c/README.md) · [Continuous integration](../../catalog/ci/README.md) · [C++](../../catalog/cpp/README.md) · [curl and libcurl](../../catalog/curl/README.md) · [ESP-IDF](../../catalog/esp-idf/README.md) · [Expo](../../catalog/expo/README.md) · [Express](../../catalog/express/README.md) · [Fastify](../../catalog/fastify/README.md) · [FreeRTOS](../../catalog/freertos/README.md) · [Git](../../catalog/git/README.md) · [Go](../../catalog/go/README.md) · [Gradle](../../catalog/gradle/README.md) · [I²C](../../catalog/i2c/README.md) · [I²S](../../catalog/i2s/README.md) · [Java](../../catalog/java/README.md) · [JavaScript and ECMAScript](../../catalog/javascript/README.md) · [Java Development Kit (JDK)](../../catalog/jdk/README.md) · [JSON-LD](../../catalog/json-ld/README.md) · [JSON Schema](../../catalog/json-schema/README.md) · [JSONPath](../../catalog/jsonpath/README.md) · [Kotlin](../../catalog/kotlin/README.md) · [Markdown](../../catalog/markdown/README.md) · [Model Context Protocol](../../catalog/mcp/README.md) · [Next.js](../../catalog/nextjs/README.md) · [Node.js](../../catalog/node/README.md) · [NVS](../../catalog/nvs/README.md) · [OpenAI GPT-Live](../../catalog/openai-live/README.md) · [OpenAPI](../../catalog/openapi/README.md) · [OpenTelemetry](../../catalog/opentelemetry/README.md) · [Opus](../../catalog/opus/README.md) · [PostgreSQL](../../catalog/postgresql/README.md) · [PowerShell](../../catalog/powershell/README.md) · [Python (CPython)](../../catalog/python/README.md) · [R](../../catalog/r/README.md) · [React](../../catalog/react/README.md) · [React Native](../../catalog/react-native/README.md) · [REST](../../catalog/rest/README.md) · [SQLite](../../catalog/sqlite/README.md) · [TLS](../../catalog/tls/README.md) · [TypeScript](../../catalog/typescript/README.md) · [Web platform](../../catalog/web/README.md) · [WebRTC](../../catalog/webrtc/README.md) · [Windows](../../catalog/windows/README.md)

<!-- catalog-navigation:end -->

## Estado del catálogo

El índice generado contiene las guías, áreas, tecnologías, cambios fechados y el corte de la ventana de ocho meses. Podés navegar por tecnología, área y tarea en Markdown o usar los filtros de Pages y el buscador del repositorio. [Catálogo](../../catalog/README.md) · [Índice generado](../../dist/catalog.json) · [Cobertura](../../catalog/coverage.json)

Todas las guías enlazan en Markdown los cambios, sus fuentes oficiales, las pruebas, otras guías y el histórico. Podés empezar por [FlexBox](../../catalog/android-jetpack/compose/compose-flexbox/guide.md) o [WorkManager](../../catalog/android-jetpack/background-work/workmanager-min-sdk/guide.md) desde un editor u Obsidian.

[Licencia Apache-2.0](../../LICENSE) · [Atribución](../../THIRD_PARTY_NOTICES.md)
