# Fuentes de los proyectos e histórico del catálogo

## Entregas históricas

Las entradas fechadas registran el alcance y los resultados de cada entrega. La documentación vigente del proyecto y los registros de cobertura están enlazados desde la portada. [Portada del catálogo](../README.md) · [Cobertura](../catalog/coverage.json)

`0.1.0-alpha.8` · 27 de noviembre de 2026. Se incorporaron FlexBox y el mínimo de API de WorkManager a partir de pruebas sobre una copia de una app existente. FlexBox reordenó las tarjetas en el entorno de pruebas JVM y el manifest merger comprobó el límite de WorkManager. [Guía de FlexBox](../catalog/android-jetpack/compose/compose-flexbox/guide.md) · [Guía de WorkManager](../catalog/android-jetpack/background-work/workmanager-min-sdk/guide.md)

`0.1.0-alpha.7` · 27 de noviembre de 2026. Se precisaron los parches de despliegue en las guías de PowerShell, Node.js, SQLite y Go. Las reglas de compatibilidad mantienen los pisos de cada API. [Microsoft Security Update Guide](https://msrc.microsoft.com/update-guide) · [Node.js noviembre](https://nodejs.org/en/blog/vulnerability/november-2026-security-releases/) · [SQLite](https://sqlite.org/cves.html) · [Go](https://go.dev/doc/devel/release)

### UI, seguridad y eficiencia en la entrega 0.1.0-alpha.6

`0.1.0-alpha.6` · 27 de noviembre de 2026. El actualizador local leyó cinco notas oficiales y produjo cinco candidatos por coincidencias explícitas en el mismo bloque de texto. Dos caen en la ventana de ocho meses y tres quedan en el histórico. El lote revisó esas cinco publicaciones. Cada guía mantiene sus fuentes oficiales y sus pruebas independientes.

| Área | Comportamiento y versión registrados | Qué se verificó |
| --- | --- | --- |
| UI | Chrome 134 y Firefox 141 incorporaron `closedby`. Chrome 154 modificó la respuesta del descarte a los clics secundarios y al desplazamiento táctil. | Chrome 158 conservó clic interior y secundario, cerró al pulsar el fondo o Escape y devolvió el foco. Queda pendiente probar dispositivos táctiles y otros navegadores. [Guía](../catalog/web/html/dialog-light-dismiss/guide.md) |
| Seguridad | Go 1.25.0 agregó un middleware estándar para evaluar el origen en rutas `net/http`. | Go 1.26.11 y 1.27.0 verificaron rechazo sin escritura, escritura del mismo origen, lectura y clientes sin metadatos. [Guía](../catalog/go/http/http-origin-protection/guide.md) |
| Eficiencia | Desde Go 1.27.0, el transporte estándar puede drenar el resto de una respuesta HTTP/1 corta al cerrar el cuerpo. | En Go 1.27.0 volvió a usarse la conexión con solo cerrar. En 1.26.11 se necesitó drenar para reutilizarla. La prueba mide reúso y preservación de la respuesta siguiente. [Guía](../catalog/go/http/http1-short-response-reuse/guide.md) |

## Ampliaciones anteriores

`0.1.0-alpha.5` · 27 de noviembre de 2026. Se añadió evidencia de comportamiento para la cancelación HTTP en Node 24.20.0 y el autoajuste de tablas en PowerShell 7.7.0 estable. [Validación adicional](../VALIDACION.md)

`0.1.0-alpha.4` · 27 de noviembre de 2026. Se incorporaron 12 guías. Siete se relacionan con novedades de la ventana y cinco recuperan mejoras históricas que siguen siendo aplicables. Ocho de las guías nuevas tienen una prueba de comportamiento aprobada en al menos un entorno. Las cuatro restantes figuran como candidatas.

| Tecnología | Guías nuevas | Evidencia disponible |
| --- | --- | --- |
| Node.js | [Cancelar trabajo al desconectarse un cliente HTTP](../catalog/node/http/http-request-cancellation/guide.md), [liberar sentencias temporales SQLite](../catalog/node/sqlite/sqlite-statement-lifetime/guide.md), [usar fechas de calendario con Temporal](../catalog/node/dates/temporal-calendar-dates/guide.md). | Cancelación y sentencias probadas en dos parches de Node 24. Temporal nativo en Node 26 queda pendiente. |
| Express y Fastify | [Nombrar comodines en Express 5](../catalog/express/routing/named-route-wildcards/guide.md) y [usar esquemas completos en Fastify 5](../catalog/fastify/validation/full-route-schemas/guide.md). | Migraciones de 2024. Las pruebas de comportamiento requieren los frameworks instalados. |
| Go y Git | [Usar atómicos tipados](../catalog/go/concurrency/typed-atomics/guide.md) y [limitar al tramo más antiguo del historial de primer padre](../catalog/git/history/first-parent-oldest/guide.md). | Comportamiento y detector Go probados con Go 1.27. Git 2.55.0 para Windows comparado con el camino compatible. |
| SQLite | [Cambiar la nulabilidad de una columna existente](../catalog/sqlite/schema/alter-not-null/guide.md) y [activar claves foráneas por conexión](../catalog/sqlite/integrity/enforce-foreign-keys/guide.md). | Pruebas con los motores embebidos de Node y CPython. |
| PowerShell y Python | [Preservar cadenas de fecha en JSON](../catalog/powershell/serialization/preserve-json-timestamps/guide.md) y [compartir un plazo entre varias operaciones asyncio](../catalog/python/concurrency/asyncio-timeout-scope/guide.md). | Pruebas en PowerShell 7.6.9 y CPython 3.12.10. |
| GitHub Actions | [Resolver una acción del propio repo en el commit de ejecución](../catalog/ci/workflows/same-repo-actions/guide.md). | Sintaxis y versión documentadas. Pendiente una ejecución alojada. |

## Participación y procedencia

Para cubrir el trabajo de comunidades grandes, la selección combina documentación de API, notas de distintas ramas y revisiones públicas de cambios cuando están disponibles. En un backport, se comprueban por separado la rama donde nació el cambio, la rama que lo recibió y las correcciones que cambian el comportamiento documentado. El [registro del catálogo](../catalog/sources.json) guarda quién publica cada fuente. Las [fichas de evidencia](../catalog/evidence.json) documentan lo que realmente se ejecutó.

- **Node.js.** La gobernanza identifica al comité técnico y al conjunto más amplio de colaboradores. El listado público consultado para esta ampliación muestra 18 miembros con voto y siete miembros regulares del comité, además de colaboradores y personas que hacen triaje. Los cambios de HTTP y SQLite enlazan sus discusiones, implementaciones y backports, incluidos los revisores identificados en esos hilos. [Gobernanza](https://nodejs.org/en/about/governance) · [Equipo del proyecto](https://github.com/nodejs/node#current-project-team-members) · [Revisión de SQLite](https://github.com/nodejs/node/pull/64232)
- **Express y Fastify.** Express publica los roles y reuniones de su comité técnico. El anuncio de Fastify 5 de septiembre de 2024 registró 22 mantenedores y 400 contribuyentes activos en ese momento. Cada cifra conserva el rol y la fecha de su fuente. [Comunidad Express](https://expressjs.com/en/resources/community/) · [Anuncio de Fastify 5](https://openjsf.org/blog/fastifys-growth-and-success)

La participación pública orienta la cobertura de fuentes. Cada ficha identifica qué documenta la fuente sobre el cambio y qué se observó en los ejemplos registrados. Los proyectos comunitarios y las empresas describen conjuntos distintos. Para atribuir participación a una empresa hace falta que una fuente pública identifique el equipo o aporte relevante.

## Relación con el laboratorio

Las fichas documentan capacidades con ejemplos surgidos en el laboratorio. El caso de cancelación registra la respuesta a una señal en versiones anteriores y posteriores a la corrección del runtime. La liberación de sentencias distingue las inserciones temporales del caso 08 de las consultas reutilizadas por el servidor. Las fichas de integridad SQLite y timestamps PowerShell documentan comportamientos que surgieron al revisar las variantes 15 y 12/19/20. Los fixtures reproducen esos aspectos en entornos acotados. La [cobertura](../catalog/coverage.json) registra publicaciones y matrices que todavía quedan por revisar.
