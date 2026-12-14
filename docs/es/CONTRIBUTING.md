# Cómo contribuir a modern-dev-guidance

[English](../../CONTRIBUTING.md) · [Portada](README.md)

Podés aportar en español o inglés. El catálogo usa inglés como idioma principal.

Para continuar una revisión, indicá el identificador de la guía, el evento o la evidencia. Aportá solo el pasaje, la versión o la excepción nueva y su fuente primaria. Si la pregunta sigue abierta, explicá qué falta y qué evidencia permitiría resolverla. Mencioná las demás guías con el mismo alcance para que una revisión les sirva a todas.

Abrí un [issue](https://github.com/pablomadriaga/modern-dev-guidance/issues/new?template=catalog.yml) para compartir una fuente, un resultado o una corrección. Usá [Discussions](https://github.com/pablomadriaga/modern-dev-guidance/discussions) para preguntas o propuestas de tecnologías, o abrí un pull request si ya tenés un cambio. La [vista de cobertura](https://pablomadriaga.github.io/modern-dev-guidance/#coverage) muestra qué períodos y publicaciones faltan revisar.

| Aporte | Qué incluir |
| --- | --- |
| Reportar una novedad | Una fuente primaria, la fecha del lanzamiento o cambio y la capacidad o el comportamiento afectado. Agregá la primera versión o entorno que conozcas. |
| Relacionar una publicación con una guía | Enlazá el pasaje o el anuncio original, indicá la guía o el tema y explicá qué decisión revisar. Un ejemplo alcanza. [Cómo se reutiliza el aporte](../../profiles/relevance/README.md#español) |
| Verificar un resultado | El ID de la guía o del evento, herramientas y versiones exactas, pasos o un fixture pequeño y el resultado esperado y observado. Una prueba que falla o un límite de compatibilidad también sirven. |
| Escribir o revisar una guía | La capacidad, las versiones, el comportamiento y las fuentes oficiales. Si hay un ejemplo o un resultado reproducible, incluilo. |

## De una novedad a una guía

1. **Registrá la fuente.** Reutilizá o agregá una entrada en `catalog/sources.json`. Cargá el evento en `catalog/events.json` con la fecha en que ocurrió y, por separado, la fecha del hallazgo. Actualizá `catalog/coverage.json` con el período y las publicaciones revisadas y pendientes.
2. **Documentá el cambio.** Usá `catalog/<id-de-tecnología>/<área>/<tarea>/`. El `README.md` del área orienta al lector y enlaza las tareas relacionadas. Usá como nombre de la carpeta de tarea la parte que sigue al primer punto del ID estable. Agregá la guía, su ficha JSON y las cuatro notas enlazadas. Describí la API o el comportamiento, la fecha, las versiones, los entornos y los límites documentados. [Estructura de las fichas](../catalog-graph.md#browse-the-markdown-notes)
3. **Adjuntá evidencia.** Agregá un fixture mínimo en `examples/` si hace falta una prueba nueva. Registrá comandos, versiones, entornos y resultados en `catalog/evidence.json`. Indicá qué afirmación comprueba el ejemplo y qué versiones o casos abarca.
4. **Revisá el alcance.** Quien revisa comprueba que las fuentes y las observaciones respalden las fechas, las versiones y el comportamiento de la ficha. Marcá los entornos pendientes. Cuando un cambio salga de la vista de ocho meses, conservá su registro y evidencia en el histórico. [Modelo de datos](../../DISENO.md#modelo-de-datos-y-compatibilidad)

Desde la raíz, con Node.js 22 o posterior, generá el catálogo y corré las pruebas locales. Si el aporte cambia un ejemplo o cita sus resultados, ejecutalo con las herramientas documentadas.

```sh
node tools/build-surfaces.mjs
node --test
```

## Atribución, crédito y revisión

Usá fuentes primarias y fijá la revisión cuando dependa de un archivo externo concreto. Si adaptás material, indicá ruta y revisión de origen, autor o proyecto, licencia y cambios locales. [Atribución](../../THIRD_PARTY_NOTICES.md)

Buscá la fecha en las notas de versión, el comportamiento en las guías oficiales y los límites o backports en las discusiones públicas de quienes mantienen el proyecto. Si citás el tamaño de una comunidad, registrá qué rol contó la fuente y en qué fecha. La ficha cita la documentación técnica y consigna los resultados observados para cada entorno. [Criterio de fuentes](../catalog-sources.md)

Reconocé, con su consentimiento, a quienes reportan, prueban, escriben o revisan. Si querés revisar una tecnología regularmente, empezá por verificar un caso o revisar una guía e indicá qué versiones y entornos podés cubrir.
