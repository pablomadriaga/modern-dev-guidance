# Separar requisitos de decisiones heredadas

Identificá el comportamiento que debe conservarse. Buscá la evidencia más cercana a su origen, por ejemplo una decisión explícita, una prueba que protege un contrato o el límite de una versión desplegada.

Distinguí lo confirmado, lo deducido y lo desconocido. Una implementación demuestra qué se hizo. Para saber si sigue siendo obligatorio, verificá qué se rompería al cambiarla y para quién.

## Contrafactual útil

Retirá mentalmente la restricción cuya desaparición abriría más opciones. Reformulá el pedido como un efecto observable sin nombrar la técnica. Compará la solución que elegirías ahora con la original.

- Si la alternativa depende de una capacidad reciente, [verificá su disponibilidad en cada destino](investigar.md). Una novedad de otra plataforma no elimina la restricción local.
- Si solo cambió el vocabulario, [variá la unidad, el momento o el mecanismo](descubrir.md).
- Si cambia quién paga el costo, [recuperá la perspectiva omitida](../contraste/perspectivas-omitidas.md).

Cuando la restricción siga vigente, conservala y explorá dentro de ella. Si solo rige en parte, separá los entornos. Tratá una decisión confirmada por el usuario como límite hasta que autorice cambiarla.
