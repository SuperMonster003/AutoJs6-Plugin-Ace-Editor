<!--suppress HtmlDeprecatedAttribute, HttpUrlsUsage -->

<div align="center">
  <p>
    <picture>
      <source srcset="https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/app/src/main/res/mipmap-night/ic_launcher.png?raw=true" media="(prefers-color-scheme: dark)" />
      <img src="https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/app/src/main/res/mipmap/ic_launcher.png?raw=true" alt="autojs6-plugin-ace-editor-ic-launcher" border="0" width="128" />
    </picture>
  </p>

  <p>Editor de código Ace integrado con servicios de lenguaje</p>

  <p>
    <a href="https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/releases"><img alt="GitHub release (latest by date)" src="https://img.shields.io/github/v/release/SuperMonster003/AutoJs6-Plugin-Ace-Editor?label=Release"/></a>
    <a href="https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/issues"><img alt="GitHub closed issues" src="https://img.shields.io/github/issues/SuperMonster003/AutoJs6-Plugin-Ace-Editor?color=A24232&label=Issues"/></a>
    <a href="https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/LICENSE"><img alt="GitHub License" src="https://img.shields.io/github/license/SuperMonster003/AutoJs6-Plugin-Ace-Editor?color=534BAE&label=License"/></a>
  </p>
</div>

******

### Idiomas (Languages)

******

El README.md actual admite los siguientes idiomas:

- [简体中文 [zh-Hans]](https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/.readme/README-zh-Hans.md)
- [繁體中文 (香港) [zh-Hant-HK]](https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/.readme/README-zh-Hant-HK.md)
- [繁體中文 (台灣) [zh-Hant-TW]](https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/.readme/README-zh-Hant-TW.md)
- [English [en]](https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/.readme/README-en.md)
- [Français [fr]](https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/.readme/README-fr.md)
- Español [es] # actual
- [日本語 [ja]](https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/.readme/README-ja.md)
- [한국어 [ko]](https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/.readme/README-ko.md)
- [Русский [ru]](https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/.readme/README-ru.md)
- [العربية [ar]](https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/.readme/README-ar.md)

******

### Introducción

******

El complemento AutoJs6 Ace Editor separa del APK anfitrión el runtime de Ace WebView, el puente JavaScript, la adaptación de los métodos de entrada, los servicios de lenguaje integrados y los recursos del editor. Se instala como un APK Android normal y se ejecuta dentro del proceso de AutoJs6 mediante la Editor API tipada.

******

### Funciones

******

- Proporciona el ID de complemento `ace-editor`, el motor `editor` y la variante `ace`, con descubrimiento mediante `org.autojs.plugin.INFO` y `org.autojs.plugin.EDITOR`.
- Usa el contrato 7 de Editor API y requiere AutoJs6 build 5352 o posterior y Android API 24 o posterior.
- Admite edición de texto, deshacer y rehacer, búsqueda y reemplazo, búsqueda por expresiones regulares y palabras completas, navegación del cursor y la selección, operaciones con líneas, puntos de interrupción, activación y desactivación de comentarios y formato de código (JavaScript, TypeScript, JSON, HTML, XML, SVG y CSS).
- El menú Editar > Plegado > Desplegar todo / Plegar todo actúa sobre todos los bloques de código, incluidos los pliegues anidados y los documentos de solo lectura, conservando el texto, la selección y el historial de deshacer.
- Una pulsación larga sobre un número de línea (clic derecho con un ratón) abre el menú de puntos de interrupción de AutoJs6 para añadir un punto de interrupción, un punto de interrupción condicional o un punto de registro, o para editar, activar/desactivar o eliminar uno existente; requiere AutoJs6 6.8.1, en versiones anteriores una pulsación larga sobre un número de línea no hace nada.
- Basado en Ace 1.44.0; los gestos táctiles, como tocar, seleccionar palabras con doble toque o pulsación larga, arrastrar el cursor y los tiradores de selección, el desplazamiento por inercia, el zoom con pellizco y la lupa al arrastrar, los proporciona la capa móvil propia del complemento.
- Los ajustes del editor de código del anfitrión permiten activar o desactivar los iconos vectoriales del margen, el resaltado de la guía de sangría activa, las barras de desplazamiento del editor y su ocultación automática, los espacios en blanco dentro de la selección, la lupa al arrastrar, el resaltado de apariciones del símbolo y la vista previa en línea del autocompletado; la lupa y la vista previa en línea están desactivadas por defecto, y los anfitriones sin estos ajustes usan los valores predeterminados.
- Incluye servicios de lenguaje JavaScript/TypeScript y declaraciones de tipos de AutoJs6 con autocompletado, información al pasar el cursor, diagnósticos y ayuda de firmas, mientras que el servicio JSON solo proporciona diagnósticos de sintaxis.
- Añade análisis semántico de Python 3.12 mediante un WebWorker Pyright 1.1.413 cargado bajo demanda: autocompletado con tipos, información al pasar el cursor, ayuda de firmas, diagnósticos y definiciones; los WebView antiguos incompatibles conservan P2 silenciosamente.
- Añade semántica de Lua totalmente sin conexión mediante un proceso complementario LuaLS 3.18.2 en el dispositivo: autocompletado, hover, ayuda de firmas, diagnósticos y definiciones se activan por defecto en arm64-v8a, armeabi-v7a y x86_64; los ABI no compatibles y los fallos del runtime conservan P2 silenciosamente.
- Admite la conservación de CRLF, la sincronización incremental de texto, la carga por bloques de textos grandes, un modo ligero para líneas muy largas, la adaptación de IME, la supervisión del estado del runtime y las notificaciones para volver al editor nativo del anfitrión.
- Proporciona temas y ajustes de visualización, además de gestión de fuentes con verificación de catálogos firmados, validación SHA-256/WOFF2, descarga, almacenamiento en caché, instalación y eliminación.
- Los metadatos del complemento, el README y el CHANGELOG están localizados en español, francés, ruso, árabe, japonés, coreano, inglés, chino simplificado, chino tradicional de Hong Kong y chino tradicional de Taiwán.
- Elige el APK para la ABI del dispositivo o el APK universal. El análisis semántico de Lua está disponible en arm64-v8a, armeabi-v7a y x86_64; x86 conserva el editor y el autocompletado estático.

******

### Compatibilidad con lenguajes de programación

******

La tabla siguiente describe las capacidades de lenguaje incluidas actualmente. La compatibilidad semántica incluye completado con tipos, diagnósticos de tipos, hover y ayuda de firmas:

| Lenguaje | Resaltado de sintaxis | Completado de palabras clave | Fragmentos | Autocompletado local | Compatibilidad semántica |
|---|---:|---:|---:|---:|---:|
| JavaScript | Sí | Sí | Sí | Sí | Sí |
| JSX | Sí | No | No | Sí | Sí |
| TypeScript | Sí | Sí | Sí | Sí | Sí |
| TSX | Sí | Sí | Sí | Sí | Sí |
| JSON | Sí | No | No | No | Solo diagnósticos de sintaxis |
| Python | Sí | Sí | Sí | Sí | Sí |
| Lua | Sí | Sí | Sí | Sí | Sí |
| Java | Sí | Sí | Sí | Sí | Diagnósticos de un solo archivo |
| Kotlin | Sí | Sí | Sí | P2+ | No |
| HTML | Sí | Sí | Sí | No | No |
| XML / SVG | Sí | No | No | No | No |
| CSS | Sí | Sí | Sí | No | No |

Python usa por defecto un Worker Pyright 1.1.413 totalmente sin conexión con stubs de la biblioteca estándar de Python 3.12 y vuelve silenciosamente a P2 si un WebView antiguo es incompatible o falla el runtime. Lua usa por defecto un proceso complementario LuaLS 3.18.2 sin conexión en arm64-v8a, armeabi-v7a y x86_64, y vuelve silenciosamente a P2 si el runtime nativo no está disponible o falla. Java combina el autocompletado P2 aislado de la biblioteca estándar y el documento actual con diagnósticos ECJ de un solo archivo. Kotlin proporciona autocompletado P2+ sin proveedor semántico. La sintaxis `class` de los scripts Rhino, incluida la herencia de clases Java, requiere AutoJs6 6.8.0 o posterior. Las funciones async, los generadores async y `for await` tienen el mismo requisito. HTML, XML (incluido SVG) y CSS tienen resaltado de sintaxis y los completados propios de los modos de Ace (nombres de etiquetas y atributos en HTML, nombres de propiedades en CSS) y los fragmentos de Ace para HTML y CSS; los scripts dentro de HTML se colorean como JavaScript, pero sin autocompletado ni diagnósticos de JavaScript.

Los ajustes del editor de código de AutoJs6 muestran esta misma matriz de nueve modos. El interruptor LSP global controla todos los servicios semánticos, con interruptores por lenguaje para TypeScript/JavaScript, Python, Lua y Java; Kotlin permanece visible pero no disponible. La lista de tipos de archivo se evalúa primero: quitar un sufijo reconocido desactiva su semántica, mientras que añadir un sufijo personalizado solo admite el archivo en la ruta LSP sin reclasificarlo ni crear un proveedor semántico.

******

### Compilación

******

Utilice el Gradle Wrapper incluido con JDK 17 o posterior y Android SDK 37:

```powershell
.\gradlew.bat :app:testDebugUnitTest :app:assembleDebug
```

Compilación Release:

```powershell
.\gradlew.bat :app:assembleRelease
```

Después de modificar los recursos de Ace, la capa móvil o los scripts del puente, ejecute estas comprobaciones:

```powershell
.\gradlew.bat :app:verifyAutoJs6AceAssets :app:verifyAutoJs6AceMobileOverlay :app:verifyAutoJs6AceBridge :app:typecheckAutoJs6AceBridge
```

Comparan los archivos de Ace 1.44.0 empaquetados con el manifiesto de bloqueo (los archivos oficiales no deben modificarse), reproducen escenarios táctiles grabados sobre la capa móvil, ejecutan las pruebas de la página del editor y del puente en un jsdom de versión fija y comprueban los tipos de los scripts del puente con las declaraciones de Ace. Todas forman parte de `check` y requieren Node.js.

Los parámetros de compilación y la versión provienen de `version.properties`; el SDK mínimo actual es 24 y el SDK de destino es 37.

Después de actualizar o añadir `autojs6/types/**/*.d.ts`, puede ejecutar directamente esta tarea:

```powershell
.\gradlew.bat :app:generateAutoJs6LspDeclarations
```

La tarea valida las referencias de las declaraciones y la sintaxis de TypeScript 6, y después genera los recursos LSP `core`, `android`, `libraries`, `resources` y `main-app` junto con su manifest. `assemble` y `mergeAssets` ya dependen de ella, por lo que las compilaciones normales no requieren pasos adicionales; los scripts externos también pueden invocarla directamente. Los archivos generados solo se escriben en `app/build/generated/aceLspAssets` y nunca sobrescriben ni eliminan las declaraciones fuente completas de `src/main/assets`. Si Node no está en `PATH`, indique `-Pautojs6.nodeExecutable=<ruta-de-node>`.

Después de cambiar las fuentes de los índices estáticos de Python, Lua, Java o Kotlin en `tools/ace-lsp/generate-language-indices.mjs`, regenere los recursos versionados con esta tarea:

```powershell
.\gradlew.bat :app:generateAutoJs6LanguageIndices
```

El generador fija la versión base de cada lenguaje y produce recursos deterministas separados en `autojs6/indices`; el editor solo carga el lenguaje activo en su primer uso. `verifyAutoJs6LanguageIndices` detecta archivos obsoletos y forma parte de la cadena de verificación normal.

Tras cambiar el código fuente fijado del Worker de Pyright, regenere explícitamente los recursos semánticos de Python confirmados mediante esta tarea:

```powershell
.\gradlew.bat :app:generateAutoJs6PythonWorker
```

Verifique la versión del Worker, los hashes de typeshed y licencias, el presupuesto de tamaño, la semántica, la degradación y el ciclo de vida con:

```powershell
.\gradlew.bat :app:verifyAutoJs6PythonWorker
```

El ensamblado normal del APK empaqueta el Worker confirmado y verificado, sin descargarlo ni regenerarlo. Los recursos semánticos ocupan 4.822 MiB, por debajo del umbral opcional de 8 MiB; los WebView antiguos que no analizan su sintaxis ES2022 continúan con P2 sin mostrar errores.

Después de cambiar el código fuente fijado de LuaLS o el bloqueo de compilación, reconstruya explícitamente el runtime Android versionado con:

```powershell
.\tools\ace-lsp\build-luals-android.ps1 `
  -NdkRoot <android-sdk>\ndk\29.0.14206865 `
  -OutputRoot build\luals-android\dist
```

Verifique la versión de LuaLS, los hashes del runtime y ELF, el inventario de licencias, la semántica, la degradación por ABI y el ciclo de vida con:

```powershell
.\gradlew.bat :app:verifyAutoJs6LuaLanguageServer
```

El ensamblado normal del APK empaqueta la distribución LuaLS versionada y verificada, sin descargarla ni reconstruirla. Su carga de 7.900 MiB está por debajo del umbral de 8 MiB por lenguaje y admite arm64-v8a, armeabi-v7a y x86_64; los ABI no compatibles continúan con P2 sin mostrar errores.

******

### Instalación

******

Instale el APK generado después de la compilación:

```powershell
adb install -r .\app\build\outputs\apk\debug\autojs6-plugin-ace-editor-v2.51.0-universal.apk
```

A continuación, active `ace-editor` en el centro de complementos de AutoJs6, cierre AutoJs6 por completo y reinícielo. Reinicie el anfitrión después de instalar, actualizar o revertir el complemento.

Las instalaciones de producción deben utilizar una firma en la que confíe AutoJs6. El código del complemento que se ejecuta en el mismo proceso hereda los permisos del proceso anfitrión, así que no instale APK de fuentes desconocidas o no auditadas.

******

### Historial de versiones

******

# v2.51.0

###### 2026/11/17

* `Función` Una pulsación larga sobre un número de línea del margen de números de línea abre el menú de puntos de interrupción de AutoJs6, para añadir un punto de interrupción, un punto de interrupción condicional o un punto de registro, o para editar, activar/desactivar o eliminar uno existente; con un ratón, clic derecho sobre el número de línea (requiere AutoJs6 6.8.1; en versiones anteriores una pulsación larga sobre un número de línea no hace nada)
* `Función` Los archivos HTML, XML, SVG y CSS se resaltan según su lenguaje (antes se mostraban como texto sin formato), con plegado de código, activación y desactivación de comentarios y sangría automática al pulsar Intro; los scripts y estilos dentro de HTML se colorean como JavaScript y CSS; al escribir, HTML sugiere nombres de etiquetas y atributos y CSS nombres de propiedades, y ambos ofrecen fragmentos de código (por ejemplo table en HTML y bg en CSS); estos archivos no tienen autocompletado ni comprobación de errores de JavaScript
* `Función` Declaraciones y autocompletado de los métodos de 3-Paper PDF 1.1.0 de pdf (AutoJs6 6.8.1): al escribir pdf. se sugieren los métodos de lectura y relleno de formularios, marcas de agua, números de página, encabezados, pies de página y sellos, capas de texto, compresión, información del documento y esquema, y PDF con búsqueda (forms, fillForm, watermark, stamp, addTextLayer, compress, setInfo, setOutline, makeSearchable) con sus formas Async, y los campos de opciones y los tipos de resultado como PdfFormField; PdfDocument también tiene estos métodos; con el plugin 1.0.x estos métodos fallan con UNSUPPORTED; el resultado de outline tiene la propiedad de solo lectura truncated, que vale true cuando el esquema no cabe en una respuesta del plugin y solo llegan sus primeras entradas; los resultados que escriben archivos tienen, junto a warnings (avisos en inglés), warningCodes, un código fijo (Pdf.WarningCode) por aviso que permite mostrar un texto propio según el código (null con el plugin 1.0.x); se sincronizan las declaraciones pdf de Node.js / Bun
* `Función` Declaraciones y autocompletado de las funciones de 3-Tally Sheet 1.1.0 de xlsx (AutoJs6 6.8.1): al escribir xlsx. se sugieren el relleno de plantillas (fill) y la conversión de hojas en imágenes (renderImage) con sus formas Async, una hoja (Sheet) sugiere renderImage y los métodos de gráficos (addChart, charts, updateChart, removeChart), Writer sugiere addChart, y también los campos de opciones y los tipos como FillOptions, ChartSpec y ChartInfo; el formato de archivo Format incorpora ods; con el plugin 1.0.x estas llamadas fallan con UNSUPPORTED; dateSystem de SheetFileInfo pasa a ser el número 1900 o 1904; se sincronizan las declaraciones xlsx de Node.js / Bun
* `Función` Declaraciones y autocompletado de xlsx: la propiedad maxScale de XlsxError (la mayor escala (scale) que cabe cuando la conversión de una hoja en imagen falla con LIMIT_EXCEEDED por superar los límites de una sola imagen) y la opción format de fill (el formato de salida, con prioridad sobre la extensión de la ruta de salida); se sincronizan las declaraciones xlsx de Node.js / Bun, cuyo XlsxError también incluye cause, sheet y ref (AutoJs6 6.8.1, 3-Tally Sheet 1.1.0)
* `Función` Declaraciones y autocompletado de speech: la opción timestamps del reconocimiento y de listen con las palabras con tiempos (words) de los segmentos y de los eventos final, la opción autoYield de wake (ceder el micrófono mientras otra aplicación graba), pause y resume de las sesiones de activación, al escribir speech.resident. se sugieren pause, resume y paused, el autoYield de speech.resident.set, los motivos script y app de los eventos paused / resumed y el código de error MICROPHONE_BUSY; se sincronizan las declaraciones speech de Node.js / Bun, sin pausar ni reanudar (solo en Rhino) (AutoJs6 6.8.1, 3-Macaw Speech 1.7.0)
* `Corrección` Problema por el que el fondo de la línea en la que se detuvo el depurador era demasiado claro en los temas oscuros y dificultaba la lectura del texto
* `Corrección` Problema por el que, tras eliminar líneas al final del documento, se podía añadir o quitar por error un punto de interrupción en la última línea
* `Corrección` Problema por el que el ejemplo de la declaración de app.intentToShell no abría la página de configuración de AutoJs6 (nombres de paquete y de clase obsoletos) y el tipo de app.fileProviderAuthority usaba el nombre de paquete antiguo
* `Corrección` Problema por el que Embellecer el código separaba operadores como ??= y |= (en ?? = y | =), lo que impedía ejecutar el código, y cambiaba la sangría de las líneas dentro de las plantillas literales (cadenas entre acentos graves); cuando el resultado cambiaría el código o tendría un error de sintaxis, ahora se conserva el código tal como está y se muestra el motivo (mostrarlo requiere AutoJs6 6.8.1)
* `Corrección` Problema por el que Embellecer el código eliminaba la sangría de los archivos Python, Lua y otros: Embellecer el código ahora solo procesa archivos JavaScript, TypeScript, JSON, HTML, XML, SVG y CSS y deja los demás archivos sin cambios, indicando que no se pueden formatear (mostrarlo requiere AutoJs6 6.8.1)
* `Corrección` Problema por el que Embellecer el código sangraba cada vez más las líneas siguientes de un HTML que omite etiquetas de cierre (por ejemplo, elementos de lista escritos como `<li>` sin `</li>`, algo que HTML permite): ahora la sangría sigue el punto donde las reglas de HTML terminan esos elementos, sin añadir etiquetas de cierre; cuando las reglas no permiten determinarlo (por ejemplo, una etiqueta de cierre que no corresponde a ningún elemento abierto), la sangría queda como antes
* `Corrección` Problema por el que los archivos de texto sin formato como .txt (y los tipos de archivo que el editor no conoce) a veces se resaltaban como JavaScript con autocompletado de JavaScript (o, al cambiar rápido de archivo, en el lenguaje del archivo abierto justo antes) y un archivo con una línea muy larga podía no pasar a texto sin formato

# v2.50.0

###### 2026/11/17

* `Función` Declaraciones de categorías de plugins de settings.categories y settings.export (AutoJs6 6.8.1): la lista de categorías incluye los plugins oficiales detectados, con kind `'plugin'`, label, available y reason, export acepta ids de categoría formados por `plugin:` y un nombre de paquete, y skipped añade el motivo `'unavailable'`, con los tipos Settings.PluginCategoryId, Settings.PluginUnavailableReason
* `Función` Propiedad opcional reason del AgentLinkStatus devuelto por ai.agent.status (AutoJs6 6.8.1), que indica por qué no se pudo establecer la conexión cuando errorCode es `'PLUGIN_UNAVAILABLE'`; incluye el tipo AgentUnavailableReason
* `Función` Declaraciones del módulo global camera / $camera (AutoJs6 6.8.1, requiere el plugin 3-Prism Camera): métodos del módulo, la CameraSession, opciones, metadatos de fotogramas y CameraError; la imagen de una devolución de llamada de fotograma solo es válida mientras esta se ejecuta, llame a clone para conservarla; isAvailable, capabilities, list y requestPermission declaran la forma con devolución de llamada y la forma Promise del hilo de UI; se sincronizan las declaraciones camera de Node.js / Bun
* `Función` las declaraciones de speech añaden la nueva API de 3-Macaw Speech 1.6.0 (AutoJs6 6.8.1): la precarga del motor con prepare, prepareAsync y release, la opción keepLoaded de listen / wake, la opción background de wake (la sesión se pausa ante otras sesiones del micrófono) con los eventos paused / resumed, la palabra de activación residente speech.resident (get, set, enable, disable, enabled, on, off) y los códigos de error FEATURE_UNAVAILABLE, RESIDENT_UNAVAILABLE y LEASE_NOT_FOUND
* `Función` Declaraciones del módulo global alarms / $alarms (AutoJs6 6.8.1, requiere el plugin 3-Chime Alarm, solo Rhino): crear, consultar, modificar y eliminar alarmas, instantáneas de alarma con métodos, opciones y reglas de repetición, eventos tipados según su nombre (argumento de las escuchas de on / once y currentEvent), scripts vinculados, alarms.ringtones, alarms.system, que no necesita plugin, y AlarmError con su hint
* `Función` Las declaraciones de alarms añaden los temporizadores (alarms.timers) y el cronómetro (alarms.stopwatch) de 3-Chime Alarm 1.1.0 (AutoJs6 6.8.1): al escribir alarms.timers. o alarms.stopwatch. se sugieren los métodos para iniciar, pausar, reanudar, añadir o quitar tiempo, restablecer, cancelar y marcar vueltas, junto con las instantáneas de temporizador con métodos, TimerOptions, el tipo Duration (milisegundos o una cadena como `'25m'`), StopwatchState y Lap, y los eventos de kind `'timer'`
* `Función` Las declaraciones de alarms añaden los festivos (alarms.holidays) y la decisión antes de sonar (beforeRing) de 3-Chime Alarm 1.2.0 (AutoJs6 6.8.1): al escribir alarms.holidays. se sugieren los métodos para la lista de regiones, saber si un día es festivo o laborable, los festivos y días laborables de recuperación de un año, y la información y actualización de los datos (refresh, y refreshAsync que devuelve una Promise), junto con HolidayRegion, HolidayEntry y HolidayInfo; los objetos de evento beforeRing sugieren los métodos skip(reason?) y ring(overrides?) con el tipo RingOverrides, y las opciones de vinculación sugieren leadSeconds
* `Función` Declaraciones y autocompletado de los módulos globales video / $video y audio / $audio (AutoJs6 6.8.1, solo Rhino): al escribir video. o audio. se sugieren la grabación de pantalla y de sonido propia de AutoJs6, los métodos de procesamiento que requieren el plugin 3-Slate Studio con sus formas Async, y los campos de opciones, los identificadores de grabación, la línea de tiempo multipista, los subtítulos y MediaStudioError; se sincronizan las declaraciones video / audio de Node.js / Bun
* `Función` Declaraciones y autocompletado del módulo global pdf / $pdf (AutoJs6 6.8.1, requiere el plugin 3-Paper PDF): al escribir pdf. se sugieren los métodos de información del documento, extracción de texto, esquema, búsqueda, renderizado, imágenes, combinación, división, extracción, eliminación, reordenación, rotación, creación, cifrado y descifrado con sus formas Async, y los campos de opciones, el objeto PdfDocument, la sesión del visor PdfViewSession y PdfError; se sincronizan las declaraciones pdf de Node.js / Bun
* `Función` Declaraciones y autocompletado del módulo global xlsx / $xlsx (AutoJs6 6.8.1, requiere el plugin 3-Tally Sheet): al escribir xlsx. se sugieren los métodos de información, lectura, escritura, anexado, conversión, combinación, división, eliminación de duplicados, recálculo, cifrado, descifrado, detección del formato, apertura, creación, escritura en flujo y visualización con sus formas Async, y los campos de opciones (entre ellos los estilos, anchos de columna, altos de fila, celdas combinadas, paneles inmovilizados y autofiltro de la escritura y el anexado), los objetos Workbook, Sheet y Writer, la sesión del visor SheetViewSession y XlsxError
* `Función` Declaraciones xlsx de Node.js / Bun (AutoJs6 6.8.1, requiere el plugin 3-Tally Sheet): lectura, escritura, conversión, combinación, división, eliminación de duplicados, cifrado y visualización de hojas de cálculo, los objetos Workbook y Writer; sincronizadas desde los plugins de entorno de ejecución Node.js / Bun
* `Función` Declaraciones y autocompletado del módulo global debugging / $debugging (AutoJs6 6.8.1, solo Rhino): al escribir debugging. se sugieren isAttached, waitForAttach, breakpoint y on / once / off, los nombres de evento de on (attach, detach, pause, resume) y los argumentos de sus listeners (frontend en attach, reason y threadName en pause); sincronizado desde AutoJs6-TypeScript-Declarations
* `Función` ScreenCapturer.Options devuelto por images.getScreenCaptureOptions añade isShared (también legible como la propiedad shared) y participants (AutoJs6 6.8.1), que indican si varios participantes comparten la sesión de captura de pantalla y cuántos participantes tiene; stopScreenCapture aclara que una sesión compartida solo se libera cuando sale su último participante; se sincronizan las declaraciones getScreenCaptureOptions de Node.js / Bun (el valor devuelto añade shared y participants)
* `Función` RequestBuilderOptions del módulo http añade la opción proxy y ClientBuilderOptions la propiedad proxy (AutoJs6 6.8.1): el proxy de nivel superior solo se aplica a la solicitud actual, client.proxy se guarda en el cliente compartido del script actual, y null vuelve al proxy del sistema; incluye los tipos Http.ProxyOption (`'host:port'`, `'http://...'`, `'socks5://...'`, `'direct'`, ProxyObject y java.net.Proxy) y Http.ProxyObject ({ host, port, type })
* `Mejora` Declaraciones incluidas actualizadas a @sm003/autojs6-dts 4.88.0
* `Mejora` Las descargas interrumpidas de fuentes del editor se reintentan automáticamente, y tanto los reintentos como las descargas reiniciadas tras cancelarlas continúan desde donde se detuvo la descarga (descarga reanudable); si una URL de descarga falla, se usa la siguiente sin volver a descargar la parte ya recibida

# v2.49.0

###### 2026/11/02

* `Función` Los scripts Rhino completan imgui y $imgui: con AutoJs6 Plugin ImGui 1.18.x, las funciones, sesiones de ventana y miembros de los objetos devueltos incluyen completado y descripciones
* `Mejora` Declaraciones incluidas actualizadas a @sm003/autojs6-dts 4.87.0

##### Para ver más historial de versiones

* [CHANGELOG.md](https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/app/src/main/assets/doc/CHANGELOG-es.md)

******

### Estructura de recursos

******

```text
.readme/lang_*.json
.changelog/lang_*.json
.python/generate_markdown.py
app/src/main/res/values-*/strings.xml
app/src/main/assets/doc/CHANGELOG*.md
```

`strings.xml` contiene los metadatos localizados del complemento y los textos de la interfaz del editor. Los archivos README y CHANGELOG se generan desde fuentes JSON mediante `.python/generate_markdown.py`, y el changelog localizado más reciente también se escribe en el directorio `assets/doc` del APK.

******

### Enlaces

******

- Proyecto AutoJs6: https://github.com/SuperMonster003/AutoJs6
- Sitio web de Ace: https://ace.c9.io
- Avisos de terceros: https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/THIRD_PARTY_NOTICES.md
- Licencia del proyecto: https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/LICENSE


[16 KB page alignment and build verification](https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/docs/16kb.md)
