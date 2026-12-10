# Diseño de modern-dev-guidance

Repositorio previsto [pablomadriaga/modern-dev-guidance](https://github.com/pablomadriaga/modern-dev-guidance)

## Propósito y alcance

Publicar guías para modernizar código existente y escribir código nuevo aprovechando las novedades de cada tecnología. Documentar qué cambió, desde qué versión aplica, en qué entornos y con qué evidencia.

Cada ficha cita fuentes oficiales y registra la fecha del cambio. Cuando el catálogo ejecuta un ejemplo, registra lo que ocurrió en esa versión y entorno.

GitHub Pages y la skill consultan el mismo catálogo por tecnología, área o tarea. Las comparaciones de versiones muestran la correspondencia con los requisitos documentados.

El actualizador, sus capturas, el ciclo de investigación y el panel de auditoría son herramientas de mantenimiento local. Sus archivos se guardan en `actualizador/`, excluido de Git.

## Referencias externas

| Referencia | Qué aporta al catálogo |
| --- | --- |
| Chrome, distribución fijada a `2b4aa13a72dd47cd135b06ce5abfccd92e19b24f` | Guías de plataforma web y búsqueda por tarea. [Repo fijado](https://github.com/GoogleChrome/modern-web-guidance/tree/2b4aa13a72dd47cd135b06ce5abfccd92e19b24f) |
| Chrome, fuente fijada a `f5f5ea4e2fad1374b52fad2a70ef81ee0133b9c0` | Datos de compatibilidad, demos y ejemplos reproducibles con procedencia fijada. [Arquitectura](https://github.com/GoogleChrome/modern-web-guidance-src/blob/f5f5ea4e2fad1374b52fad2a70ef81ee0133b9c0/docs/CONTEXT.md) |
| JetBrains, fuente fijada a `155dc7ca10da5e1f6c841503086957b1b37f5815` | Inventario de capacidades de Go y ejemplos acotados por versión. [Repo fijado](https://github.com/JetBrains/go-modern-guidelines/tree/155dc7ca10da5e1f6c841503086957b1b37f5815) |

Las referencias externas permiten inspeccionar los ejemplos en la revisión citada. El catálogo se lee, edita y genera desde un checkout ordinario. Los repositorios registrados como submódulos se pueden inicializar bajo demanda con `git submodule update --init` y su ruta. El commit del repositorio padre fija el árbol externo. [Manual de Git sobre submódulos](https://git-scm.com/docs/gitsubmodules.html)

## Estructura del repositorio

```text
modern-dev-guidance/
├── README.md                       # Portada en inglés
├── CONTRIBUTING.md
├── docs/es/                        # Portada y contribución en español
├── LICENSE
├── THIRD_PARTY_NOTICES.md
├── catalog/
│   ├── <technology>/<area>/<task>/ # Ficha JSON y notas Markdown
│   ├── technologies.json          # Dimensiones, reglas de versión y fuentes
│   ├── events.json                # Hechos fechados y fuentes
│   ├── support.json               # Calendarios y estados por rama
│   ├── coverage.json              # Inventarios, triaje y huecos
│   └── evidence.json              # Resultados de ensayos identificables
├── schemas/                       # Contratos de autoría y del índice
├── examples/                      # Fixtures propios o adaptados con atribución
├── skill/modern-dev-guidance/
│   └── SKILL.md
├── site/                          # Plantillas de GitHub Pages
├── tools/                         # Validación, generación y adaptadores
├── upstream/
│   ├── manifest.yml               # Referencias fijas y procedencia por artefacto
│   ├── modern-web-guidance/       # Gitlink a la distribución de Chrome
│   └── go-modern-guidelines/       # Gitlink a JetBrains
├── .gitmodules
└── .github/                       # Formularios, propietarios y workflows
```

Los registros en JSON y las notas en Markdown son las fuentes de autoría. El validador comprueba referencias, fechas, condiciones y cobertura. Un generador produce las páginas estáticas, los índices versionados y la consulta local de la skill. La búsqueda usa texto, sinónimos y metadatos. La automatización del catálogo enumera fuentes y reproduce ejemplos registrados.

Cada importación registra repositorio, URL permanente, SHA, ruta, autor o proyecto, licencia del archivo, tipo de uso (`reference`, `adaptation`, `redistribution`), cambios locales y artefactos que lo incorporan. Los tres repos consultados declaran Apache-2.0. Para distribuciones derivadas se preservan la licencia y los avisos aplicables, se acompaña el NOTICE de origen cuando corresponda y se señalan los archivos modificados. Los enlaces a documentación oficial son la opción habitual para referencias puntuales. La propuesta para código y textos propios es Apache-2.0. [Licencias de Chrome distribución](https://github.com/GoogleChrome/modern-web-guidance/blob/2b4aa13a72dd47cd135b06ce5abfccd92e19b24f/LICENSE) · [Chrome fuente](https://github.com/GoogleChrome/modern-web-guidance-src/blob/f5f5ea4e2fad1374b52fad2a70ef81ee0133b9c0/LICENSE) · [JetBrains](https://github.com/JetBrains/go-modern-guidelines/blob/155dc7ca10da5e1f6c841503086957b1b37f5815/LICENSE) · [Apache-2.0](https://www.apache.org/licenses/LICENSE-2.0#redistribution)

## Modelo de datos y compatibilidad

| Registro | Contenido |
| --- | --- |
| Tecnología | Identificador, dimensiones de versión, política de soporte y fuentes. |
| Fuente y publicación | URL, propietario, alcance, fecha original, fecha de consulta, versión o revisión de origen cuando esté disponible. |
| Evento | Identificador, capacidad afectada, fecha del cambio y del hallazgo, versión, entorno y fuentes. Un evento puede afectar varias guías. |
| Guía | Identificador, tarea, términos de búsqueda, eventos y fuentes, comportamiento documentado, requisitos de versión, ejemplos e historial. |
| Soporte | Rama o canal, estado oficial a una fecha, fin de soporte publicado, fuente y discrepancias. |
| Evidencia | Guía y caso, entorno exacto, afirmación observada, fixture o comando, resultado y fecha. Una corrección conserva el registro anterior. |
| Cobertura | Alcance, intervalo, publicaciones esperadas y observadas, estado de enumeración y lectura, huecos y última revisión. |

La ficha de `Blob.textStream()`, por ejemplo, registra disponibilidad desde Node 24.19.0 en la rama 24 y desde 26.5.0 en la rama 26. Cada intervalo documentado se conserva por separado. [Guía de streaming de texto](catalog/node/streams/blob-stream-as-text/guide.md)

Las condiciones pueden combinar todos o algunos de los requisitos de una ficha. Los comparadores corresponden a la dimensión de cada fuente. Go distingue el nivel del lenguaje y la versión de la toolchain. Android distingue el SDK de compilación, el nivel de API del dispositivo y el SDK objetivo. Web registra versiones por navegador. MCP y ACP distinguen revisión de protocolo y capacidades declaradas por los extremos.

Una consulta puede suministrar una versión o un rango y compararlos con las condiciones documentadas. La respuesta identifica los requisitos satisfechos, los que quedan fuera y los datos que faltan para la comparación. La disponibilidad de una API, el soporte oficial de su rama y los entornos cubiertos por una observación se consultan como hechos independientes.

## Ventana móvil, histórico y cobertura

Para un corte `as_of`, la vista **Cambios recientes** incluye el día del corte y empieza ocho meses calendario antes, ajustando al último día válido cuando corresponda. El período de este diseño va del 27 de marzo al 27 de noviembre de 2026, ambos inclusive. Se usa la fecha del evento pertinente. Ejemplos de eventos válidos son la disponibilidad pública, el paso de experimental a estable, la llegada a una rama LTS o a un entorno antes excluido y una corrección que altera el comportamiento documentado. El hallazgo, una actualización de la página o el ingreso de la ficha al catálogo tienen fechas propias. Un evento con fecha imprecisa se incluye si su intervalo cae íntegro en la ventana. Si lo cruza, el panel lo muestra como pendiente de fechar.

La vista **Guías vigentes** usa aplicabilidad y vigencia editorial. Sigue mostrando guías con eventos fuera de la ventana. La vista **Histórico** conserva los eventos y las fichas reemplazadas o retiradas, con motivo, evidencia y enlace de sucesión. La misma guía puede estar asociada con un evento original histórico y con un backport reciente. Cada release del catálogo declara `published_at` y `as_of`. La página actual gira la ventana cada día a partir de su snapshot y exhibe la fecha hasta la que se revisaron fuentes. Un release fijado conserva su corte para repetir consultas y evaluaciones. La paridad entre superficies se comprueba con el mismo snapshot, corte y parámetros de consulta.

La unidad de cobertura es **una fuente dentro de su alcance declarado durante un intervalo**. Enumerar el índice y leer cada publicación son operaciones separadas. El registro de triaje distingue `evento registrado`, `sin cambio pertinente`, `duplicado` con enlace y `pendiente`. Una nota con diez entradas puede estar enumerada y quedar pendiente de triaje. Se marca «revisado» un período solo cuando se concilió la enumeración con el índice o archivo oficial y cada publicación tiene disposición. Una semana vacía revisada, una semana perdida por un error de paginación y una semana con novedad todavía en revisión tienen representaciones distintas. Para páginas mutables sin historial se declara cobertura de snapshots y se registra la pérdida de granularidad. El catálogo expone también «revisadas X de Y» con Y «desconocido» cuando no hay un total verificable. La [validación](VALIDACION.md) muestra un primer inventario y sus huecos.

## Fuentes de arranque

Cada fila propone una pista de revisión. La matriz de lanzamiento debe activar alcances que puedan sostenerse y mostrar explícitamente las pistas pendientes. Soporte ausente o ambiguo se registra como «sin política identificada» o como conflicto con fuente y fecha. El catálogo sólo muestra LTS cuando el proveedor define esa categoría.

| Tecnología | Fuentes iniciales y dimensiones |
| --- | --- |
| Go | [Historial y política](https://go.dev/doc/devel/release), [release notes](https://go.dev/doc/devel/release#go1.27.0), [biblioteca estándar](https://pkg.go.dev/std). Piso de módulo/archivo, toolchain real y SO/arquitectura cuando influyan. |
| Node.js | [Índice de distribución](https://nodejs.org/dist/index.json), [avisos por release](https://nodejs.org/en/blog/release), [calendario](https://github.com/nodejs/Release/blob/main/schedule.json) y API versionada. Rama y patch, SO, arquitectura y flags. |
| SQLite | [Cronología](https://sqlite.org/chronology.html), [cambios](https://sqlite.org/changes.html) y [check-ins](https://sqlite.org/src/timeline?t=release). Medir `sqlite_version()`, `sqlite_source_id()` y `PRAGMA compile_options` en el proceso real. Registrar driver y distinción entre SQLite embebido y CLI del sistema. |
| Git | [Notas de Git](https://github.com/git/git/tree/master/Documentation/RelNotes) y [Git for Windows](https://github.com/git-for-windows/git/releases). Distinguir cliente, distribución y servicio remoto cuando la compatibilidad dependa del servicio. |
| MCP | [Especificación y revisiones](https://modelcontextprotocol.io/specification/) y [cambios de 2026-07-28](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/main/docs/specification/2026-07-28/changelog.mdx). Revisión negociada, SDK de cada extremo, transporte y extensiones por separado. |
| ACP | [Especificación](https://agentclientprotocol.com/), [changelog oficial](https://github.com/agentclientprotocol/agent-client-protocol/blob/main/CHANGELOG.md) y releases de SDK/implementaciones. Protocolo, canal de estabilidad, binario y capacidades anunciadas por cada extremo. |
| PowerShell | [Releases](https://github.com/PowerShell/PowerShell/releases), [ciclo de soporte](https://learn.microsoft.com/powershell/scripting/install/powershell-support-lifecycle?view=powershell-7.6), módulos con releases propios. Edición, versión, SO, .NET y módulo cuando importe. |
| Android, plataforma | [Notas de Android 17](https://developer.android.com/about/versions/17/release-notes), [AOSP build IDs](https://source.android.com/docs/setup/reference/build-numbers) y [boletines](https://source.android.com/docs/security/bulletin/asb-overview). API del dispositivo y extensiones, `minSdk`, `targetSdk`, comportamiento por target y política de parche del proveedor del dispositivo. |
| Android, Jetpack y Compose | [Historial estable](https://developer.android.com/jetpack/androidx/versions/stable-channel), [notas por artefacto](https://developer.android.com/jetpack/androidx/versions), [mapeo del BOM](https://developer.android.com/develop/ui/compose/bom/bom-mapping). Artefactos y canales por separado, versión resuelta con BOM y plugin de compilación en la pista de build. |
| Android, build | [Matriz AGP/SDK](https://developer.android.com/build/releases/about-agp), [Kotlin](https://kotlinlang.org/releases.html), [compatibilidad del plugin Kotlin](https://kotlinlang.org/docs/gradle-configure-project.html), [Gradle](https://gradle.org/releases/) y [su ciclo de mantenimiento](https://docs.gradle.org/current/userguide/feature_lifecycle.html). `compileSdk`, AGP, Kotlin integrado o externo, plugin de Compose, wrapper Gradle y JDK. |
| Web | [Web Features](https://github.com/web-platform-dx/web-features), [Baseline](https://web.dev/baseline), notas de los navegadores y guías de Chrome como fuente de recetas. Versiones por navegador y WebView según objetivo. Baseline resume disponibilidad y la matriz identifica las versiones por navegador. |
| Windows | [Release Health](https://learn.microsoft.com/windows/release-health/), [Windows App SDK](https://learn.microsoft.com/windows/apps/windows-app-sdk/downloads) y [ciclo de vida](https://learn.microsoft.com/lifecycle/). Edición/canal (incluido LTSC cuando corresponda), build, arquitectura, SDK y disponibilidad por dispositivo. |
| CI | [GitHub Changelog](https://github.blog/changelog/), [runner e imágenes de Actions](https://github.com/actions/runner-images/releases) y [GitLab Runner](https://gitlab.com/gitlab-org/gitlab-runner/-/blob/main/CHANGELOG.md). Servicio, versión de runner, imagen efectiva, versiones de acciones y fechas de despliegue. |
| Build y release | [CMake](https://cmake.org/cmake/help/latest/release/index.html), [GoReleaser](https://github.com/goreleaser/goreleaser/releases) como primeras herramientas. Registrar versión de herramienta y plugins, formato de artefacto y prueba de distribución en el destino. |

Agregar una tecnología requiere un PR con su archivo de registro, lista de fuentes con alcance acotado, política de comparación y soporte, reglas para leer el entorno, los límites documentados y un responsable de revisión. Se usa el mismo proceso de cobertura y publicación. Un adaptador específico recién se agrega cuando el formato del proveedor o el comparador lo justifica.

Para la primera publicación propongo cerrar la enumeración y el triaje de ocho meses de cuatro fuentes acotadas: Go Release History para releases estables, el índice de Node para releases estables en ramas con soporte durante la ventana, PowerShell Releases para versiones 7.x estables, y las notas de plataforma de Android 17 para sus hitos publicados. Para web, cerrar el mismo ciclo para las notas Mozilla del canal Firefox Release, usando Web Features y las notas de otros navegadores como contraste de compatibilidad. La tabla completa de fuentes queda visible con estado por pista. Las pistas adicionales amplían su cobertura a medida que tengan responsable e inventario. La ficha Android puede citar las fuentes y el resultado de compilación mientras la ejecución en dispositivo siga pendiente. Cada ficha registra los casos ejecutados y los pendientes. [Archivo de Mozilla](https://wiki.mozilla.org/Support:Releases) · [Notas de Android 17](https://developer.android.com/about/versions/17/release-notes)

## Actualización, revisión y publicación

1. **Enumerar.** Una revisión automática diaria propone publicaciones usando APIs, feeds, changelogs o diffs de snapshots. Guarda cursores, paginación y huellas. Releer los últimos 30 días rescata fichas tardías y ediciones. El barrido mensual concilia toda la ventana, incluyendo ausencias, retiradas y fechas de la fuente. Si una fuente falla, se conserva el último registro observado y se publica el hueco.
2. **Hacer triaje.** El mantenedor registra los cambios pertinentes, deduplica eventos y vincula cada cambio con las capacidades y entornos que afecta. Las fichas en elaboración indican fuente primaria, fecha o incertidumbre documentada, y ramas afectadas.
3. **Registrar evidencia.** Un ejemplo del catálogo puede ilustrar la API, un límite de versión o un comportamiento. Los casos ejecutados consignan la toolchain y el resultado observado. CI valida el esquema, las referencias, las fechas y los ejemplos con un entorno disponible.
4. **Revisar.** Un revisor de tecnología comprueba fechas, versiones, comportamiento y atribución. La ficha indica qué proviene de la documentación oficial, qué se comprobó localmente y en qué entornos quedan observaciones pendientes.
5. **Distribuir.** En `main` se valida y genera la vista de Pages. Un tag de catálogo adjunta a GitHub Releases un índice, la skill, el corte, cambios resumidos por tecnología, pendientes y contribuciones. Los artefactos parten del mismo commit y llevan `schema_version`, `catalog_version` y suma de verificación. Si falla un despliegue, la página mantiene su versión visible y el siguiente intento usa el mismo artefacto. [Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) · [Releases](https://docs.github.com/en/repositories/releasing-projects-on-github/managing-releases-in-a-repository)

Para actualizar una referencia externa, el PR incluye el viejo y nuevo SHA, el diff de las rutas usadas, cambios en licencias u origen, reglas/guías afectadas y resultados de pruebas. Un job puede detectar diferencias y preparar el resumen. Una persona acepta el gitlink y la actualización de la ficha o el archivo importado en el mismo PR. Los tests de PR sin confianza usan permisos mínimos y fixtures sin credenciales. La página se genera desde archivos propios aprobados y se ve igual en un checkout que no inicializó submódulos.

## Recorridos

**Persona.** Entra a Pages, busca «leer Blob por partes», y encuentra la ficha con el comportamiento de `Blob.textStream()`, su disponibilidad por rama y las observaciones sobre decodificación UTF-8. Puede abrir la fuente oficial, consultar el ejemplo, ir al histórico y revisar la cobertura.

**Consulta desde la skill.** Los comandos locales `search` y `show` recuperan documentación del snapshot empaquetado. Cada ficha lleva identificadores, fechas, versiones, comportamiento, fuentes y ejemplos. Para una pregunta fuera del catálogo, la skill consulta documentación oficial y comunica el alcance de la información disponible.

**Contribuidor.** Puede elegir una de tres formas de aportar:

1. **Reportar una novedad.** Formulario de issue con tarea, fuente primaria, fecha esperada y rama o entorno. Se puede enviar el enlace sin escribir una guía. El responsable confirma recepción y une duplicados a la ficha de triaje.
2. **Comprobarla.** Toma una afirmación de una ficha o un caso pendiente del catálogo y adjunta versiones, pasos, resultados esperados y observados, más un artefacto sin datos privados. Un resultado negativo útil también se incorpora al catálogo.
3. **Escribir o revisar una guía.** PR con ficha, ejemplo, verificación y fuentes, o revisión de una guía de su especialidad. Quien mantenga una pista revisa fuentes, versiones y resultados. Tras aportes reproducibles y revisiones acordadas con el mantenedor, puede incorporarse a la lista pública de revisores por tecnología y asumir una rotación de triaje. Cada pista muestra contactos de respaldo y pendientes cuando falte revisor.

La portada, la guía de contribución y sus enlaces salen en inglés y español. El catálogo empieza en inglés con IDs estables y espacio para aliases y traducciones. Se aceptan reportes en español. Las fichas y el resumen de release reconocen, con consentimiento, reportes, verificaciones, autoría y revisión. Discussions aloja preguntas, propuestas y aprendizajes. Los issues registran trabajo con alcance y los PR conservan las decisiones editoriales. [GitHub Discussions](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/enabling-features-for-your-repository/enabling-or-disabling-github-discussions-for-a-repository)

## Validación de la documentación

La [validación inicial](VALIDACION.md) conserva los resultados de cinco casos históricos. Las comprobaciones actuales revisan que los enlaces y las relaciones del catálogo resuelvan, que las fechas y las condiciones de versión se preserven al generar el índice y que Pages y la skill recuperen la misma información de un snapshot. Los ejemplos reproducen comportamientos concretos en los entornos registrados.
