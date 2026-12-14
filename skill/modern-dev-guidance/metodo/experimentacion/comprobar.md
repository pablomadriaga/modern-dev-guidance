# Comprobar la diferencia decisiva

Formulá la hipótesis como una diferencia observable respecto de la implementación actual o de una alternativa convencional en trabajo nuevo. Fijá antes qué comportamiento es indispensable y qué resultado refutaría el beneficio.

## Ensayo mínimo

Elegí un caso habitual y otro que pueda hacer perder a la opción preferida. Si ambas predicen lo mismo, [revisá el contraste](../contraste/adversarial.md) antes de construir el ensayo.

Compará con las mismas entradas, versiones relevantes, estado inicial, recursos y criterio de éxito. Si la hipótesis depende de una versión, variá solo esa condición. Separá los destinos si tienen requisitos distintos.

Primero verificá salidas, errores y efectos observables. Rechazá el supuesto ahorro obtenido al omitir trabajo obligatorio o transferirlo fuera de la medición.

Después medí la magnitud que motivó el cambio, el costo y los efectos secundarios. Repetí si hay ruido, variá el orden si influye el calentamiento y mantené visibles las regresiones por escenario. Un contador simulado no demuestra latencia de producción.

## Alcance

Usá pruebas existentes o un prototipo aislado dentro de los permisos. Si no podés ejecutar, devolvé una prueba reproducible, su predicción y el dato pendiente. No atribuyas resultados a una prueba propuesta.

Al [reevaluar](reevaluar.md), conservá el caso, el entorno, el resultado y un modo de repetir la medición fuera de la skill.
