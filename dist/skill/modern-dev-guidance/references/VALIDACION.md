# Validación del diseño de modern-dev-guidance

27 de noviembre de 2026 · Ventana del 27 de marzo al 27 de noviembre de 2026 · [Diseño](https://github.com/pablomadriaga/modern-dev-guidance/tree/v0.1.0-alpha.21/DISENO.md)

## Resultados

| Tarea | Evento de la ventana | Resultado de esta etapa |
| --- | --- | --- |
| Go. Recorrer una lista en orden inverso | 19 de agosto. Go 1.27 incorpora `slicesbackward` | Detector y comportamiento probados en Go 1.27.0. El piso de lenguaje anterior a 1.23 rechazó la forma nueva. |
| Node.js. Decodificar un Blob por flujo | 8 de julio. Node 26.5.0 agrega `textStream()`. 3 de agosto. Entra en 24.19.0 LTS. | Comportamiento de las dos variantes probado en Node 24.19.0, incluidas secuencias UTF-8 partidas y bytes inválidos. |
| PowerShell. Ajustar el ancho de tablas implícitas | 13 de octubre. PowerShell 7.6.7 LTS incorpora el ajuste optativo. | Vista de procesos probada en 7.6.9. Windows PowerShell 5.1 confirmó ausencia de `$PSStyle`. |
| Android. Elegir teléfono y correo en una sesión | 16 de junio. Android 17 publica el selector estable. | Compila con API 37.0 y faltan los símbolos con 36.1. Selección, cancelación y fallback quedan pendientes en dispositivo. |
| Web. Hacer crecer un área de texto | 16 de junio. Firefox 152 habilita `field-sizing` y la propiedad alcanza Baseline Newly available. | Comportamiento y control sin CSS probados en Chrome 158. Sigue pendiente la matriz Firefox. |

Los casos son candidatos a guías. El entorno local fue Windows x64. Las observaciones se circunscriben a los binarios y fixtures indicados.

## Go · Recorrer los eventos desde el más reciente

**Cambio y decisión.** `slices.Backward` existe desde Go 1.23 y devuelve el índice original y el valor en orden inverso. Lo reciente es el detector `slicesbackward` que llegó con `go fix` de Go 1.27. El cambio permite expresar la intención directamente, conservar el índice cuando hace falta y evitar la aritmética del bucle. En código nuevo con piso Go 1.23 o posterior, usar el iterador para un recorrido inverso convencional. En mantenimiento, usar el detector como sugerencia y revisar cuerpos que modifican el slice o usan índices para coordinar otra secuencia. Una biblioteca con piso 1.22 conserva el bucle manual. Go mantiene dos ramas. Para un proyecto nuevo al corte elegiría Go 1.27.4 por soporte y correcciones, y para un proyecto fijado en 1.26 priorizaría 1.26.11. [API de slices](https://pkg.go.dev/slices#Backward) · [Release Go 1.27](https://go.dev/blog/go1.27) · [Detector](https://pkg.go.dev/golang.org/x/tools/go/analysis/passes/modernize#hdr-Analyzer_slicesbackward) · [Política y parches](https://go.dev/doc/devel/release)

**Ejecutado.** En un módulo temporal con directiva `go 1.23.0`, se probó este patrón con Go 1.27.0 para Windows amd64:

```go
package probe

func visit(s []int, yield func(int, int) bool) {
	for i := len(s) - 1; i >= 0; i-- {
		if !yield(i, s[i]) {
			break
		}
	}
}
```

Con `GOTOOLCHAIN=local` y `GOWORK=off`, correr `go test -count=1 ./...`, `go fix -slicesbackward ./...` y repetir los tests. El resultado detectado fue `for i, v := range slices.Backward(s)`. Las dos variantes no emitieron pares para nil ni para una entrada vacía. Con `[2, 2, 7]` emitieron `(2, 7), (1, 2), (0, 2)` y, con corte al primer resultado, solo `(2, 7)`. Se comprobó además que no cambiaba el contenido del slice. Mutar la llamada a `slices.All` hizo fallar la prueba de orden. Cambiar la directiva a `go 1.22.0` hizo fallar la compilación por el requisito de iterar sobre una función. La prueba del piso usó el compilador 1.27.0 con el modo de lenguaje del módulo.

**Aplicación a otro proyecto.** Corré primero el detector con `-diff` en los paquetes que quieras revisar. Leé el cuerpo del bucle y confirmá que los índices, el orden y la terminación anticipada son parte del contrato. Si el módulo declara un piso anterior a Go 1.23, conservá el bucle. Si el candidato aplica, usá las pruebas del proyecto para comprobar el contrato en una copia antes y después del cambio. [Recorrido con el módulo Go de ejemplo](docs/review-existing-code.md)

## Node.js · Leer un Blob como texto UTF-8 por partes

**Cambio y decisión.** `Blob.textStream()` llegó el 8 de julio en 26.5.0 Current y el 3 de agosto en 24.19.0 LTS. Simplifica la decodificación UTF-8 por defecto de `blob.stream().pipeThrough(new TextDecoderStream())`. Una aplicación 24.18 o una biblioteca que aún incluye Node 22 mantiene la cadena compatible, o usa detección de capacidad con ese fallback. Con configuración especial del decodificador se conserva la operación explícita. Para proyectos nuevos elegiría 26.13.1, rama Active LTS, si dependencias y destino la admiten. Para sistemas en 24.x elegiría 24.22.3, en Maintenance LTS, y para bibliotecas con piso 22.x probaría también 22.23.5, en Maintenance LTS. Son los parches observados al corte. [Node 26.5.0](https://nodejs.org/en/blog/release/v26.5.0) · [Node 24.19.0](https://nodejs.org/en/blog/release/v24.19.0) · [API versionada](https://nodejs.org/download/release/v24.19.0/docs/api/buffer.html#blobtextstream) · [API 22.x](https://nodejs.org/download/release/latest-v22.x/docs/api/buffer.html) · [Calendario](https://github.com/nodejs/Release/blob/main/schedule.json) · [Parches publicados](https://nodejs.org/en/blog/release)

**Ejecutado.** En Node 24.19.0 Windows x64, el Blob tenía tres partes. La primera terminaba con `0xf0`, la segunda contenía `0x9f, 0x98` y la tercera empezaba con `0x80` y seguía con UTF-8 inválido. Se observó la división efectiva en el flujo de bytes y las dos variantes devolvieron el mismo texto. La cantidad exacta de fragmentos es una observación local. [API versionada](https://nodejs.org/download/release/v24.19.0/docs/api/buffer.html#blobtextstream)

```js
// Guardar como probe.mjs y ejecutar con node probe.mjs.
import assert from 'node:assert/strict';
import { Blob } from 'node:buffer';

const blob = new Blob([
  Buffer.concat([Buffer.alloc(65535, 97), Buffer.from([0xf0])]),
  Buffer.from([0x9f, 0x98]),
  Buffer.from([0x80, 0xe2, 0x28, 0xa1]),
]);
const bytes = [];
for await (const chunk of blob.stream()) bytes.push(chunk);
assert(bytes.length > 1);
assert.equal(bytes[0].at(-1), 0xf0);

async function readText(stream) {
  const parts = [];
  for await (const part of stream) {
    assert.equal(typeof part, 'string');
    parts.push(part);
  }
  return parts;
}
const expected = 'a'.repeat(65535) + '😀�(�';
const native = await readText(blob.textStream());
const compatible = await readText(blob.stream().pipeThrough(new TextDecoderStream()));
assert.equal(native.join(''), expected);
assert.equal(compatible.join(''), expected);
assert(native.length > 1 && compatible.length > 1);
```

Para la matriz de CI, fijar ese fixture a los runtimes que reproducen la división en partes. Usar además un flujo de bytes controlado para obligar al fallback a decodificar secuencias partidas y comprobar cancelación por separado. La prueba de adopción exige la llamada nativa en el perfil compatible y ausencia de una llamada incondicional en el perfil 22. Quedan por ejecutar 22.x, 24.18 y 26.x. Un adaptador de ESLint puede buscar el patrón exacto y confirmar el origen Blob por tipo o contexto. Los hallazgos sobre streams genéricos requieren revisión.

## PowerShell · Ajustar tablas humanas con volumen acotado

**Cambio y decisión.** `$PSStyle.AutoSizeDefaultFormatting` apareció el 23 de septiembre en 7.7-preview.5 y llegó el 13 de octubre a 7.6.7 LTS. Activa el ajuste para vistas implícitas predeterminadas de tabla o wide. Es una opción de sesión para salida humana acotada. Sirve cuando el formato anterior usaba `Format-Table -AutoSize` repetidamente para obtener la vista por defecto. **Todavía conviene conservar el formato explícito** si publica columnas o vistas definidas. En un flujo que debe emitir filas continuamente, conservar salida progresiva, porque el ajuste almacena filas. Si el destino es JSON, CSV o una API, trabajar con objetos hasta el formateador correspondiente al destino. Para un nuevo entorno de scripts elegiría 7.6.10, último patch de 7.6 LTS observado al corte, por su ciclo de mantenimiento. La 7.7 GA es STS. Windows PowerShell 5.1 sigue el ciclo de Windows, y 7.4 LTS y 7.5 salieron de soporte en noviembre. La página de soporte y el anuncio de GA se guardan como observaciones distintas por su diferente fecha de actualización. [7.7-preview.5](https://github.com/PowerShell/PowerShell/releases/tag/v7.7.0-preview.5) · [7.6.7](https://github.com/PowerShell/PowerShell/releases/tag/v7.6.7) · [Implementación](https://github.com/PowerShell/PowerShell/pull/28096) · [Soporte](https://learn.microsoft.com/powershell/scripting/install/powershell-support-lifecycle?view=powershell-7.6) · [7.6.10](https://github.com/PowerShell/PowerShell/releases/tag/v7.6.10) · [7.7 GA](https://devblogs.microsoft.com/powershell/announcing-powershell-7-7/)

**Ejecutado.** Con `pwsh -NoProfile` 7.6.9, el encabezado de la vista implícita de `Get-Process -Id $PID | Out-String -Width 80` cambió al activar la opción y coincidió con el encabezado de `Format-Table -AutoSize`. La tubería sin formatear conservó el objeto de proceso y su ID. En un proceso `powershell.exe -NoProfile` 5.1.26100.9818 se comprobó la ausencia de `$PSStyle`. La reproducción cambia el ajuste en un proceso aislado y compara encabezados en el mismo host. Una aplicación que comparta sesión debe preservar el valor previo o usar formato explícito. [Release 7.6.9](https://github.com/PowerShell/PowerShell/releases/tag/v7.6.9)

Para aceptar una guía general todavía se requieren casos con columnas/vista propias, un flujo largo donde importe la latencia de la primera fila y los pisos 7.6.6 y 7.6.7. PSScriptAnalyzer puede ayudar con perfiles de compatibilidad de comandos. Un hallazgo AST sobre `Format-Table -AutoSize` solo es una señal para revisar intención y tipo de salida. [Reglas de compatibilidad de PSScriptAnalyzer](https://learn.microsoft.com/powershell/utility-modules/psscriptanalyzer/using-scriptanalyzer)

## Android · Seleccionar campos de un contacto con acceso acotado

**Cambio y decisión.** Android 17 estable se publicó el 16 de junio. La app puede lanzar `ContactsPickerSessionContract.ACTION_PICK_CONTACTS` para pedir varios MIME, como teléfono y correo, y consultar una URI de sesión con acceso temporal a los datos seleccionados. Con `compileSdk >= 37` y dispositivo API 37 o posterior se puede usar el contrato nuevo. Si el dispositivo queda en 36 o anterior, conservar `ACTION_PICK` para elegir un dato específico y ofrecer ingreso manual para el otro, o ingreso manual completo si el handler falta. Una selección existente de un solo dato puede seguir con `ACTION_PICK`. Para apps con target 37 en Android 17, el sistema ya traslada el intent antiguo a la nueva interfaz. Una importación completa o en segundo plano tiene otro contrato de datos y permisos. [Android 17](https://developer.android.com/blog/posts/android-17-is-here) · [Selector de contactos](https://developer.android.com/about/versions/17/features/contact-picker) · [Referencia de API](https://developer.android.com/reference/android/provider/ContactsPickerSessionContract) · [Intents existentes](https://developer.android.com/guide/components/intents-common#Contacts)

**Entorno recomendado para repetir.** Como combinación de referencia, `compileSdk 37`, AGP 9.2.0, Gradle 9.4.1 y JDK 17 están documentados juntos para API 37.0. La matriz general indica AGP 9.1.1 como mínimo para esa API y da un piso distinto de la sección preliminar de configuración del SDK, que indica 8.9.0-rc01. Para una app existente se conserva el piso de instalación según producto y se ensaya el cambio de target por separado. Para una biblioteca se declara qué se exige al compilador del consumidor y se conserva el fallback bajo su mínimo de dispositivo. El soporte de plataforma se comprueba según imagen o distribución del fabricante y el nivel de parches. [AGP 9.2](https://developer.android.com/build/releases/agp-9-2-0-release-notes) · [Matriz de AGP por API](https://developer.android.com/build/releases/about-agp#api-level-support) · [Configuración del SDK](https://developer.android.com/about/versions/17/setup-sdk) · [Boletines AOSP](https://source.android.com/docs/security/bulletin/asb-overview)

**Ejecutado.** La clase temporal de abajo compiló con `javac --release 17 -classpath <SDK>/platforms/android-37.0/android.jar -d <salida> PickerProbe.java`. La misma clase contra `android-36.1/android.jar` no resolvió el contrato. La comprobación del SDK y la referencia permitió usar el MIME de directorio en el intent anterior y los MIME de ítem en la lista del nuevo. El emulador carecía de aceleración operativa y el arranque de prueba con software y ADB no completó. La observación es de compilación, sin ejecución del intent.

```java
import android.content.Intent;
import android.os.Build;
import android.provider.ContactsContract.CommonDataKinds.Email;
import android.provider.ContactsContract.CommonDataKinds.Phone;
import android.provider.ContactsPickerSessionContract;

import java.util.ArrayList;
import java.util.List;

class PickerProbe {
    static Intent intent() {
        if (Build.VERSION.SDK_INT < 37) {
            return new Intent(Intent.ACTION_PICK).setType(Phone.CONTENT_TYPE);
        }
        return new Intent(ContactsPickerSessionContract.ACTION_PICK_CONTACTS)
            .putStringArrayListExtra(
                ContactsPickerSessionContract.EXTRA_PICK_CONTACTS_REQUESTED_DATA_FIELDS,
                new ArrayList<>(List.of(Phone.CONTENT_ITEM_TYPE, Email.CONTENT_ITEM_TYPE)));
    }
}
```

**Aceptación en dispositivo.** Sembrar dos contactos sintéticos con teléfono, correo y un dato que la app no pide. En API 37 con target 36 y 37, seleccionar uno y comprobar que solo se muestran/persisten los datos autorizados, que se puede cancelar sin escribir estado y que funciona sin permiso `READ_CONTACTS`. Verificar acción, MIME y guard por separado. En API 36 comprobar la selección de un dato, entrada manual, cancelación y el caso sin un handler. Registrar build de dispositivo y versiones de compilación.

**Control experimental de build.** AGP 9.2 documentó agregación de informes de tests detrás de una opción experimental. La guía posterior cita un piso distinto para sus tareas actuales. Es razonable conservar los controles de CI que consumen resultados de tests y probar el HTML agregado en un job de comparación. La prueba debe conciliar conteos, resultados de fallos intencionales, variantes y módulos. El estado del plugin y el de la función merecen campos distintos. [Nota de AGP 9.2](https://developer.android.com/build/releases/agp-9-2-0-release-notes#unified-coverage-and-test-reports) · [Guía de tests y requisito actual](https://developer.android.com/studio/test/command-line#view-unified-test-reports)

## Web · Autoajustar un área de texto

**Cambio y decisión.** Reutilicé la guía de Chrome `form-fields-automatically-fit-contents` como fuente para la ficha y su grader como referencia para los límites de la prueba. Firefox 152 habilitó `field-sizing` el 16 de junio. Chrome y Edge ya la soportaban desde la versión 123 y Safari desde 26.2. Para targets que cubren la propiedad, usar `field-sizing: content` con un ancho y límites de altura adecuados y retirar el handler de `scrollHeight` si solo ajustaba tamaño. Con Firefox 151, un campo fijo con scroll sirve cuando el autoajuste es una mejora opcional. Cuando el requisito exige autoajuste también ahí, mantener el handler bajo detección de capacidad. La política de actualización de navegador y la matriz de soporte de la propiedad se evalúan por separado, incluyendo ESR y WebViews del producto. [Firefox 152](https://www.firefox.com/en-US/firefox/152.0/releasenotes/) · [Baseline y matriz](https://web.dev/blog/web-platform-06-2026#sizing_form_controls_with_field-sizing_becomes_baseline) · [Guía de Chrome fijada](https://github.com/GoogleChrome/modern-web-guidance/blob/2b4aa13a72dd47cd135b06ce5abfccd92e19b24f/skills/modern-web-guidance/guides/forms/form-fields-automatically-fit-contents.md)

**Detección y pruebas.** Usar la regla ya existente en `legacy-scan` como punto de partida y revisar si el handler realiza otra función. La demo aporta un estado de referencia. El grader revisado tiene diez comprobaciones Playwright que inspeccionan estilos y dimensiones de distintos controles. Para esta tarea se agregan cambios de contenido y verificación del valor entregado por el formulario. [Regla de detección](https://developer.chrome.com/docs/modern-web-guidance/modernization-workflow) · [Demo fijada](https://github.com/GoogleChrome/modern-web-guidance-src/blob/f5f5ea4e2fad1374b52fad2a70ef81ee0133b9c0/guides/forms/form-fields-automatically-fit-contents/demo.html) · [Grader fijado](https://github.com/GoogleChrome/modern-web-guidance-src/blob/f5f5ea4e2fad1374b52fad2a70ef81ee0133b9c0/guides/forms/form-fields-automatically-fit-contents/grader.ts)

```html
<!doctype html>
<meta charset="utf-8">
<form><label>Note <textarea name="note" rows="2"></textarea></label></form>
<pre id="result">pending</pre>
<style>
textarea {
  box-sizing: border-box;
  inline-size: 20rem;
  min-block-size: 48px;
  max-block-size: 112px;
  overflow: auto;
  line-height: 20px;
  padding: 4px;
  field-sizing: content;
}
</style>
<script>
const field = document.querySelector('textarea');
const measure = () => ({
  h: field.offsetHeight, w: field.offsetWidth,
  scroll: field.scrollHeight, client: field.clientHeight,
});
const initial = measure();
field.value = 'a\nb\nc\nd';
const grown = measure();
const long = Array(25).fill('line').join('\n');
field.value = long;
const capped = measure();
let submitted = false;
field.form.addEventListener('submit', event => {
  event.preventDefault();
  submitted = new FormData(event.target).get('note') === long;
});
field.form.requestSubmit();
field.value = '';
const shrunk = measure();
const css = getComputedStyle(field).fieldSizing === 'content';
const behavior = grown.h > initial.h && capped.h === 112 &&
  capped.scroll > capped.client && shrunk.h === initial.h &&
  [grown, capped, shrunk].every(size => size.w === initial.w) && submitted;
document.querySelector('#result').textContent = JSON.stringify({
  css, behavior, initial, grown, capped, shrunk, submitted,
});
</script>
```

**Ejecutado.** Chrome headless 158.0.8127.36 en Windows ejecutó este HTML con un perfil temporal. El ancho fue 320 px y la altura pasó de 48 a 90, llegó al tope de 112 y volvió a 48 al vaciar. En el tope, `scrollHeight` era 508 px y `clientHeight` 110 px. El evento de envío entregó el texto intacto. Al quitar `field-sizing: content`, la altura quedó en 50 px y el formulario siguió entregando el texto. El control sin CSS hizo fallar la comprobación de autoajuste.

El caso de aceptación automatizado repite estas observaciones con escritura, borrado y envío interactivos. La prueba de forma verifica CSS aplicado y ausencia del handler anterior en la rama moderna. La variante de altura fija debe seguir mostrando y enviando el texto. Si corresponde fallback con autoajuste, tiene que pasar las mismas expectativas conductuales de tamaño. Queda pendiente la prueba de navegador en Firefox 151 y 152 y en los demás destinos declarados.

## Cobertura registrada

La enumeración completa de un índice se distingue del examen de todos los cambios que sus publicaciones enlazan. Las fuentes y ámbitos de la entrega se pueden comprobar con esta tabla.

| Fuente y alcance | Publicaciones o intervalo observado | Estado y hueco |
| --- | --- | --- |
| [Go Release History](https://go.dev/doc/devel/release), distros estables | Ventana completa en el índice consultado. 21 releases listados: 1.25.9–1.25.14, 1.26.2–1.26.11 y 1.27.0–1.27.4. Se leyó el resumen del índice y la sección de `go fix` en las [notas 1.27](https://go.dev/doc/go1.27#go-fix). | Enumeración completa para este índice. Falta codificar la disposición de todas las entradas y abrir milestones/changelog para los cambios candidatos. |
| [Cronología de SQLite](https://sqlite.org/chronology.html), índice de lanzamientos | Ventana completa en el índice consultado. 10 entradas: 3.53.0–3.53.4, 3.53.6, 3.54.0–3.54.1, 3.50.8 y 3.44.7. El [changelog consultado](https://sqlite.org/changes.html) y la [vista de releases en Fossil](https://sqlite.org/src/timeline?t=release) empiezan en 3.54.1, de octubre. | Enumeración del snapshot. Falta reconciliar las referencias de las tres entradas de noviembre y hacer el triaje. Esas entradas ilustran el hueco si solo se sigue el changelog. |
| [Node.js Releases](https://nodejs.org/en/blog/release), entradas seleccionadas, y [calendario](https://github.com/nodejs/Release/blob/main/schedule.json) | 26.5.0 (8 jul), 24.19.0 (3 ago), 26.13.0 (28 oct) y snapshot de releases de 22/24/26 del 11 de noviembre. | Revisión dirigida. Falta el inventario completo marzo–noviembre y conciliar fechas de anuncios y artefactos. |
| [PowerShell Releases](https://github.com/PowerShell/PowerShell/releases) y ciclo de soporte | 7.7-preview.5 (23 sep), 7.6.7 (13 oct), 7.6.9 (25 oct), 7.6.10 y 7.7 GA (10 nov). | Revisión dirigida. Faltan las demás notas de la ventana y los módulos. |
| [Android 17](https://developer.android.com/blog/posts/android-17-is-here), selector y AGP | Lanzamiento estable de junio y notas AGP 9.2 de abril, guía del selector y matrices consultadas al corte. | Revisión dirigida. Faltan cambios de API y muestras de plataforma, QPR y parches, inventario Jetpack/Compose y los releases de Kotlin/Gradle/AGP de toda la ventana. |
| [Firefox 152](https://www.firefox.com/en-US/firefox/152.0/releasenotes/), [web.dev junio](https://web.dev/blog/web-platform-06-2026), repos Chrome fijados | Lanzamiento del 16 de junio, artículo de junio para `field-sizing` y snapshot de la guía, demo y grader al corte. | Revisión dirigida. Faltan meses restantes, notas de otros navegadores, WebViews y conciliación de eventos de Web Features. |
| Git, MCP, ACP, Windows, CI, build y release | Fuentes de arranque identificadas en el diseño. | Falta inventariar y revisar la ventana, con excepción del caso Android build indicado arriba. |

Fecha de hallazgo registrada para esta entrega: 27 de noviembre de 2026. Las fechas anteriores corresponden al evento o a la publicación indicada por cada fuente.

## Correcciones incorporadas al diseño

| Qué puso a prueba el caso | Decisión resultante |
| --- | --- |
| Go tiene dos pisos y un evento de detección posterior a la API. | Registrar toolchain y piso de lenguaje por separado, y permitir un evento propio para la incorporación del detector. |
| Node agrega la capacidad en dos ramas con fechas distintas. | Mantener rangos por rama, dos eventos y calendario de soporte independiente. Un rango global `>=24.19` admitiría 26.0 pese a que la capacidad recién llegó en 26.5. |
| PowerShell tiene disponibilidad técnica y un costo semántico para salida progresiva. | Agregar condiciones de uso y motivo para conservar el patrón existente. Separar canal de capacidad, rama de soporte y política de sesión. |
| Android tiene pisos de compilación, de ejecución y reglas de target distintas, con fuentes de build que divergen. | Hacer explícitas las dimensiones y versiones del entorno, conservar discrepancias y diferenciar compilación exitosa de comportamiento observado. |
| Web llega a una nueva audiencia años después de existir en otro navegador. El grader de origen cubre otra parte del contrato. | Fechar disponibilidad por destino, conservar atribución y reutilizar el grader donde coincida, sumando pruebas de interacción y fallback. |
| Los feeds de SQLite muestran conjuntos distintos de releases. | Registrar denominador y triaje por fuente. Un dashboard puede exhibir un hueco aun si la ingestión de una de las fuentes tuvo éxito. |

La comprobación manual del contrato da resultados distintos para Go con piso 1.22, Node 24.18 y 24.19, el PowerShell interactivo frente a un flujo continuo, Android 37 compilado para un dispositivo 36 y web con Firefox 151 como target obligatorio. Un perfil sin versión de navegador o sin nivel Android no permite resolver la adopción directa. El motor, la paridad entre superficies, el ensayo con agentes y el inventario completo de fuentes quedan como criterios de la siguiente etapa.

## Node 24.20.0 y PowerShell 7.7.0 estable

El 27 de noviembre de 2026 se ejecutaron los fixtures existentes en Windows x64. Se usaron los binarios portátiles oficiales con SHA-256 verificado antes de ejecutarlos. [Sumas oficiales de Node](https://nodejs.org/dist/v24.20.0/SHASUMS256.txt) · [Release estable de PowerShell](https://github.com/PowerShell/PowerShell/releases/tag/v7.7.0)

| Versión | Resultado observado | Alcance pendiente |
| --- | --- | --- |
| Node 24.20.0 | Dos pruebas aprobadas con la señal nativa. Un POST con cuerpo completo dejó la señal activa y devolvió HTTP 200 con el JSON esperado. Una desconexión tras enviar el cuerpo hizo que el trabajo pendiente terminara con `AbortError`. | Fallback en Node 22, comportamiento en 24.16.0 y límites de Node 26. |
| Node 24.19.0 | Dos pruebas aprobadas con el fallback como control. La señal nativa se abortó prematuramente al completar el cuerpo. El fallback preservó la respuesta normal y canceló el trabajo tras la desconexión. | El control corresponde a ese parche de Node 24. |
| PowerShell 7.7.0 Core estable | Activar `$PSStyle.AutoSizeDefaultFormatting` cambió el encabezado implícito de una tabla de procesos para que coincidiera con `Format-Table -AutoSize`. Se conservaron las columnas explícitas `Id` y `ProcessName` y el objeto de proceso con su ID. | Límites 7.6.6 y 7.6.7 y latencia de la primera fila en flujos largos. |

Para repetir los casos, ejecutá cada comando con el binario de la versión correspondiente.

```powershell
node --test examples/node/http-request-cancellation/verify.mjs
pwsh -NoProfile -File examples/powershell/verify-implicit-table.ps1
```

Las recomendaciones se mantienen en sus ramas y condiciones. [Guía de cancelación HTTP](catalog/node/http/http-request-cancellation/guide.md) · [Guía de autoajuste](catalog/powershell/formatting/autosize-default-tables/guide.md) · [Registros de evidencia](catalog/evidence.json)

## Piloto Android sobre una app existente

| Caso | Resultado observado | Alcance pendiente |
| --- | --- | --- |
| Layouts y `targetSdk` | Compilaron los APK con targets 36 y 37, incluidos los controles con orientación fija. Pasaron seis comprobaciones de layout con ventanas simuladas de teléfono y pantalla grande en Robolectric. | Confirmar la aplicación de la política de orientación y redimensionamiento en Android 17. [Cambios de Android 17](https://developer.android.com/about/versions/17/changes/ff-restrictions-ignored) |
| FlexBox | Con Foundation Layout 1.13.0 y Robolectric 4.18.1, las tarjetas se apilaron a 200 dp y se reubicaron en una fila a 340 dp manteniendo etiquetas y valores. El control con SDK 37.0 fue rechazado. | Probar accesibilidad, foco y redimensionamiento en un dispositivo. [Guía de FlexBox](catalog/android-jetpack/compose/compose-flexbox/guide.md) |
| WorkManager | El manifest merger aceptó 2.11.2 con `minSdk 23`, rechazó 2.12.0 con ese mínimo y lo aceptó con `minSdk 24`. | Ejecutar trabajos ya programados, restricciones y reintentos en los niveles que admite el proyecto. [Guía de WorkManager](catalog/android-jetpack/background-work/workmanager-min-sdk/guide.md) |
