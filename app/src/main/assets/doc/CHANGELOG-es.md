******

### Historial de versiones

******

# v2.51.0

###### 2026/12/05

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

# v2.48.0

###### 2026/11/01

* `Función` El completado de Node.js y Bun sigue Node.js Runtime 2.1.0 y Bun Runtime 0.22.0: los miembros y objetos devueltos de app, shell, información del sistema, device, sensors, media, colors, files, zip, ui, floaty, web, terminal, compose, automator, auto, ocr, threads, timers, events y otros módulos coinciden con los scripts AutoJs6
* `Función` Completado de las API de los entornos de lenguaje AutoJs6 en scripts Python, Lua, Java y Kotlin; la información al pasar el cursor en Python muestra los valores literales de 54 constantes
* `Función` Completado de miembros de parámetros, campos y variables locales Java según el tipo declarado o el tipo de la expresión new o conversión usada como inicializador
* `Función` Completado de await() y sync(timeout) de objetos Flow en Node.js y Bun
* `Función` plugins.tools.call / callAsync completan los nombres de 15 herramientas de plugins oficiales; los demás nombres siguen siendo válidos
* `Corrección` Faltaba el completado de miembros en los resultados de ocr.detect y barcode / qrcode detect
* `Corrección` Algunos tipos de parámetros y retorno diferían de los módulos de scripts AutoJs6 (engines.stopAllAndToast, util.deprecate, condiciones de selectores Flow, parámetros que admiten null y opciones de tareas)
* `Mejora` Declaraciones incluidas actualizadas a @sm003/autojs6-dts 4.86.0
* `Mejora` Las declaraciones OCR describen extras, useCls, variant / profile de PP-OCRv3 y mergeLine; el índice estático incluye 55 fábricas de componentes compose y util.versionCodes
* `Mejora` Completado de updateAvailable y latestVersionCode en resultados de speech.models.list de Node.js y Bun (requiere 3-Macaw Speech 1.4.0 o posterior)

# v2.47.0

###### 2026/10/29

* `Función` las declaraciones de speech añaden diarize, detectLanguage y tag con sus formas Async: diarización de hablantes (quién habla y cuándo, con nombre opcional según las huellas de voz registradas), identificación del idioma y etiquetado de audio (las 527 etiquetas de AudioSet); las opciones aceptan un callback onProgress, con tipos de resultado como Speech.Diarization, Speech.LanguageDetection y Speech.Tagging (AutoJs6 6.8.0 o posterior, requiere 3-Macaw Speech 1.3.0)
* `Función` las declaraciones de speech añaden speech.speaker para el reconocimiento de hablantes: enroll, verify e identify con sus formas Async, list y remove, y los códigos de error SPEAKER_NOT_FOUND y AUDIO_TOO_SHORT (AutoJs6 6.8.0 o posterior, requiere 3-Macaw Speech 1.3.0)
* `Mejora` Speech.Feature añade 'speaker', 'diarization', 'languageId' y 'audioTagging'; Speech.Kind añade los tipos de modelo 'speaker', 'segment', 'langid' y 'tagger', que aceptan models.list, setDefault y getDefault

# v2.46.0

###### 2026/10/29

* `Función` Declaraciones de los selectores normalize y prefer: funciones globales, métodos encadenados y claves del selector de objeto, con los tipos Selector.NormalizeOptions y Selector.PreferKey (AutoJs6 6.8.0 o posterior)
* `Función` Declaraciones de auto: el método clearFlags, el prefijo ! de setFlags y los indicadores noFastPath / noRefreshOnHit; explain acepta una brújula y un tipo de resultado, y su resultado declara target / trail / result y otros campos; stats declara fastPath y queries.refinds (AutoJs6 6.8.0 o posterior)
* `Mejora` Los tipos de resultado de pickup / detect (Detect.ResultTypeFuncWithoutParams / ResultTypeFuncWithParams) se generan a partir del registro de métodos de nodo de AutoJs6: los 206 nombres de métodos invocables y sus sobrecargas con parámetros, además de los tipos de resultado ## / $$ / .. y las formas de array

# v2.45.0

###### 2026/10/24

* `Función` Declaraciones de sqlite con la devolución de llamada onDowngrade: se llama cuando la version solicitada es inferior a la de la base de datos existente (AutoJs6 6.8.0 o posterior); sin ella, la degradación no hace nada y conserva las tablas y los datos

# v2.44.0

###### 2026/10/23

* `Función` Declaraciones de memory para las sesiones de puente: Snapshot.bridgeSessions da las sesiones de puente terminadas pero aún no recuperadas de cada motor de plugins (Node.js, Bun, QuickJS, Lua y Python), y RetainedRuntime.engine distingue rhino de node, con los tipos Memory.BridgeSessions y Memory.RetainedEngine
* `Mejora` las declaraciones de speech completan la opción punctuation: se conserva la puntuación propia del modelo (SenseVoice), los resultados de los modelos en streaming reciben puntuación de un modelo de puntuación instalado (3-Macaw Speech 1.2.0 o posterior, chino e inglés) y false elimina toda la puntuación

# v2.43.0

###### 2026/10/22

* `Función` Declaraciones de settings.export y settings.categories: exportar la configuración de AutoJs6 por categorías a un archivo de configuración (sin credenciales) y listar las categorías con su número de entradas, con los tipos Settings.CategoryId, Settings.ExportResult y Settings.Category

# v2.42.0

###### 2026/10/22

* `Función` Declaraciones tipadas y autocompletado de ai.agent para Node.js, Bun y Workers, con control de tareas, eventos, canales de scripts registrados y resultados asíncronos

# v2.41.1

###### 2026/10/22

* `Mejora` las declaraciones de speech describen archivos de audio además de WAV: con un complemento que declara la función audioDecode (3-Macaw Speech 1.2.0 o posterior), recognize, recognizeAsync y detectVoice aceptan MP3, AAC, Ogg, FLAC y otros formatos que el dispositivo decodifica, y la pista de audio de archivos de vídeo; Speech.Feature añade 'audioDecode'

# v2.41.0

###### 2026/10/22

* `Función` Generación de texto con IA, transmisión, catálogo de modelos y sesiones persistentes para Node.js, Bun y Workers, con cancelación y consentimiento por aplicación en 3-Stone AI

# v2.40.0

###### 2026/10/21

* `Función` Flow within/scope para Node.js, Bun y Workers, con raíces de búsqueda heredadas, navegación por brújula, proyecciones tipadas y sobrecargas press/swipe/gesture/gestures

# v2.39.0

###### 2026/10/21

* `Función` Declaraciones del módulo memory para leer el diagnóstico de memoria del proceso AutoJs6: instantáneas de memoria, recolección de basura forzada, entornos de ejecución de scripts finalizados pero no liberados, volcados del heap hprof y vigilancia con LeakCanary (TypeScript / Ace)

# v2.38.0

###### 2026/10/21

* `Función` Clics avanzados, desplazamiento, entrada, recopilación de listas y espera de eventos reales de Flow para Node.js, Bun y Workers, con suscripciones listas, validación de instantáneas y cancelación (TypeScript / Ace)

# v2.37.0

###### 2026/10/21

* `Función` Cadenas asíncronas flow y esperas de condición/estabilidad para Node.js, Bun y Workers, con cancelación de ramas, reintentos por paso e instantáneas de la interfaz del anfitrión

# v2.36.0

###### 2026/10/21

* `Corrección` Valores tts.control, speech.control y epub.control ausentes del tipo de capacidades de Bun
* `Mejora` Autocompletado: Conexiones de correo, mensajes, adjuntos y vigilancia de buzones, con cancelación y limpieza de Workers

# v2.35.0

###### 2026/10/21

* `Corrección` El autocompletado semántico podía volver a sugerencias básicas al cambiar la directiva de Node.js/Bun/Rhino
* `Mejora` Autocompletado - Node.js/Bun/Worker: Lectura de EPUB, exportación de recursos, búsqueda y sesiones del lector con eventos

# v2.34.0

###### 2026/10/20

* `Función` API speech de reconocimiento y gestión de modelos para Node.js, Bun y Workers con WAV/PCM, dictado y activación por voz, instalación/importación, síntesis y cancelación

# v2.33.0

###### 2026/10/20

* `Función` API de síntesis de voz para Node.js, Bun y Workers con consultas de motores y voces, lectura, silencio, archivos de audio y eventos de tareas

# v2.32.0

###### 2026/10/20

* `Función` Callbacks Java, subclases generadas y carga de JAR/DEX para Node.js, Bun y Workers, con resultados Promise, llamadas a la superclase y limpieza al terminar

# v2.31.1

###### 2026/10/20

* `Corrección` Resultados de reconocimiento de speech sin la propiedad language, motivos de fin de sesión sin overflow y resultados de detectVoice que listaban por error modelId y warnings
* `Mejora` Las declaraciones de speech y speech.models documentan cada método, opción, evento y resultado con valores predeterminados y rangos; los códigos de error y nombres de funciones se autocompletan como literales

# v2.31.0

###### 2026/10/20

* `Función` Interoperabilidad Java/Android para Node.js, Bun y Workers, con constructores y miembros públicos, matrices, valores long exactos, sobrecargas explícitas y referencias Context

# v2.30.1

###### 2026/10/19

* `Corrección` Comentarios de tipos de las funciones globales de compatibilidad como Tap, Swipe y KeyCode que no indicaban su ejecución mediante Shizuku tras setDefaultOptions({ adb: true })

# v2.30.0

###### 2026/10/19

* `Función` Objetos Android para Node.js, Bun y Workers, con Paint, ColorStateList, colores del tema y URI FileProvider
* `Función` API persistentes de calendario e IntentTask para Node.js y Bun, con tareas diarias, semanales, mensuales, anuales, únicas, de cuenta atrás y de difusión

# v2.29.0

###### 2026/10/19

* `Función` Control del dispositivo y diálogos para Bun y Workers de Node.js, con brillo, volumen y limpieza independiente de ventanas

# v2.28.0

###### 2026/10/19

* `Función` Eventos y notificaciones del anfitrión para Bun y Workers de Node.js, con limpieza independiente de suscripciones y notificaciones

# v2.27.0

###### 2026/10/19

* `Función` Shell del anfitrión con flujos, autorización Shizuku y limpieza de procesos para Bun, Node.js y Workers

# v2.26.1

###### 2026/10/19

* `Corrección` Declaraciones y autocompletado ausentes de procesos shell/shizuku, incluidos eventos y constructores Shell con tuberías

# v2.26.0

###### 2026/10/19

* `Función` Muestras y suscripciones de sensores para Bun y Workers de Node.js, con cancelación y liberación automática de escuchas

# v2.25.0

###### 2026/10/19

* `Función` API database/sqlite del anfitrión para Bun y Workers de Node.js, con consultas parametrizadas, transacciones y persistencia

# v2.24.0

###### 2026/10/19

* `Función` API de archivos y almacenamiento persistente de Bun, con permisos independientes y almacenamiento compartido con Node.js

# v2.23.0

###### 2026/10/19

* `Función` API de accesibilidad, aplicaciones y portapapeles de Bun alineadas con Node.js, con permisos independientes y aplicaciones empaquetadas

# v2.22.0

###### 2026/10/18

* `Función` Adaptador para compartir pantalla WebView, captura de audio mediante servicio en primer plano y grabacion de camara nativa en segundo plano para Node.js/Bun y Node Worker

# v2.21.0

###### 2026/10/18

* `Función` Audio y video en directo con WebView getUserMedia/MediaRecorder, espera de Promise de pagina, solicitudes explicitas de permisos multimedia Android y ciclo de vida de Worker

# v2.20.0

###### 2026/10/18

* `Función` Node.js/Bun: Captura de vídeo WebView y audio AAC/M4A en primer plano, con opciones multimedia, plazos configurables y limpieza de archivos temporales

# v2.19.0

###### 2026/10/18

* `Función` Node.js/Bun: Captura WebView de fotos completas, selección de archivos y directorios, lectura de bytes y descargas blob/data hacia los destinos elegidos

# v2.18.0

###### 2026/10/18

* `Función` Node.js/Bun: Descargas HTTP(S) de WebView, selección de archivos del sistema y callbacks asíncronos WebViewClient/WebChromeClient con reglas nativas de navegación y recursos

# v2.17.0

###### 2026/10/18

* `Función` Node.js/Bun: Carga WebView y resultados JavaScript, paneles Drawer, navegación y menús Toolbar, páginas ViewPager y eventos nativos asíncronos

# v2.16.0

###### 2026/10/18

* `Función` Node.js/Bun admiten formularios y diseños XML comunes, propiedades View asíncronas, asignaciones ordenadas, recuperación de errores y Workers

# v2.15.0

###### 2026/10/18

* `Función` Node.js/Bun admiten identificadores View de cada ejecución, fábricas AndroidView asíncronas, contenedores XML Compose, limpieza de Workers y aplicaciones empaquetadas

# v2.14.0

###### 2026/10/18

* `Función` Node.js/Bun UI y Compose admiten diseños nativos, componentes de datos, estado reactivo y eventos, con permisos independientes y cierre automático

# v2.13.0

###### 2026/10/17

* `Función` Node.js/Bun images admite filtros avanzados, conversión de color, búsquedas multicolor, círculos, métricas de similitud y carga de URL
* `Función` Node.js/Bun images admite extracción y coincidencia SIFT/ORB con coordenadas de escena, geometría ObjectFrame y handles Mat/características por ejecución
* `Función` Node.js/Bun images admite cuantización PNG y compresión con métricas de calidad/memoria, resultados binarios y salida mediante descriptor de archivo

# v2.12.0

###### 2026/10/17

* `Función` El hilo principal de Node.js y los Workers admiten grabacion H.264 MP4 con audio AAC de microfono, reproduccion o mixto, capturas simultaneas y limpieza de grabaciones Worker sin guardar (API / TypeScript / Ace)

# v2.11.0

###### 2026/10/17

* `Función` Bun screenRecorder genera MP4 H.264 con audio AAC opcional del micrófono, aplicaciones o mezcla y capturas durante la grabación, con permisos de audio independientes y limpieza al cancelar (API / TypeScript / Ace)
* `Corrección` Los detalles de propiedades opcionales muestran el tipo en lugar de solo los modificadores de declaración

# v2.10.0

###### 2026/10/17

* `Función` Los Workers de Node.js ofrecen pinyin, pinyin4j, controles de consola y coordenadas, compartiendo el estado padre y conservando los flujos nativos (API / TypeScript / Ace)
* `Función` Bun screenRecorder graba vídeos de pantalla H.264 MP4 sin audio con permiso independiente, dimensiones fijas, finalización explícita y limpieza al cancelar (API / TypeScript / Ace)

# v2.9.0

###### 2026/10/17

* `Función` Los Workers de Node.js usan OpenCC e imágenes mediante el runtime padre, con CJS, ESM, Workers anidados y transferencia binaria (API / TypeScript / Ace)
* `Función` Bun ofrece captura de pantalla con permiso independiente, consentimiento de Android, limpieza al cancelar o expirar y nueva solicitud (API / TypeScript / Ace)

# v2.8.0

###### 2026/10/17

* `Función` Declaraciones y autocompletado de OpenCC e imágenes para Node.js y Bun, con resultados asíncronos tipados y API separadas por entorno

# v2.7.0

###### 2026/10/17

* `Función` Declaraciones y autocompletado de speech y speech.models para Rhino: sesiones, eventos, modelos y resultados tipados, separados de Node.js y Bun

# v2.6.0

###### 2026/10/17

* `Función` Autocompletado de Node.js y Bun segun el entorno, con declaraciones aisladas sin globales de Rhino ni extensiones de prototipos JSOX
* `Corrección` Las firmas largas se ajustan a la pantalla para mostrar el tipo Promise sin ocultar el código ni la lista

# v2.5.0

###### 2026/10/16

* `Función` Autocompletado e indicaciones para las salidas de carpeta de plugins.tools: ToolOutput.kind, carpetas en la opción de llamada outputs, y kind, files, conflicts y conflictCount en los outputs del resultado de una llamada

# v2.4.0

###### 2026/10/16

* `Función` Autocompletado de los nuevos miembros de files.batchRename (plugin Batch Rename 1.1.0): preview / presets / importPresets y sus formas Async, deleteHistory / clearHistory y las opciones de pinyin, metadatos de fotos y ajustes predefinidos

# v2.3.0

###### 2026/10/16

* `Función` Autocompletado para plugins.tools, que llama a las herramientas que describen los propios plugins de AutoJs6: list / providers / call / callAsync, opciones de llamada, información de herramientas y objetos de resultado

# v2.2.0

###### 2026/10/15

* `Función` Autocompletado de files.batchRename (plugin Batch Rename): plan / apply / undo / history y sus formas Async, opciones, objetos de plan y de resultado

# v2.1.0

###### 2026/10/15

* `Función` Autocompletado del módulo gallery (plugin 3-Maple Image): pick / view / edit / convert y sus formas Async, opciones, objetos de resultado y sesiones del visor

# v2.0.4

###### 2026/10/15

* `Corrección` La documentación de autocompletado que ocultaba sugerencias al abrir la lista por primera vez

# v2.0.3

###### 2026/10/15

* `Función` Sugerencias para las extensiones de Array, Number y Math tras su activación explícita mediante jsox
* `Corrección` Sugerencias ausentes para las API de scripts, miembros anidados y alias, y tipos incompletos de objetos devueltos habituales con los grupos de declaraciones predeterminados

# v2.0.2

###### 2026/10/14

* `Corrección` Problema por el que, si un toque en el editor no mostraba el teclado (por ejemplo, mientras el método de entrada aún se iniciaba), los toques siguientes tampoco lo mostraban

# v2.0.1

###### 2026/10/14

* `Corrección` Problema por el que, en dispositivos más lentos, los diagnósticos de un archivo Java, Lua o Python a veces seguían correspondiendo al texto anterior a una edición rápida y solo se actualizaban en la siguiente edición

# v2.0.0

###### 2026/10/14

* `Aviso` Las nuevas opciones del editor se activan o desactivan en los ajustes del editor de código de AutoJs6; las versiones anteriores de AutoJs6 sin estos ajustes usan los valores predeterminados
* `Función` Los archivos TSX usan su propio resaltado de sintaxis, por lo que las etiquetas y los atributos JSX se colorean correctamente
* `Función` Iconos vectoriales del margen, resaltado de la guía de sangría activa y visualización de espacios en blanco dentro de la selección (activados por defecto)
* `Función` Barras de desplazamiento del editor, para marcar las posiciones de errores y advertencias, que se ocultan automáticamente al detenerse el desplazamiento (activadas por defecto)
* `Función` Resaltado de apariciones del símbolo, para marcar las demás apariciones del símbolo bajo el cursor y distinguir lecturas de escrituras (activado por defecto)
* `Función` Lupa al arrastrar, para ampliar el texto bajo el dedo mientras se arrastra el cursor o un tirador de selección (desactivada por defecto)
* `Función` Vista previa en línea del autocompletado, para mostrar en gris tras el cursor el resto de la primera sugerencia, que se acepta con TAB (desactivada por defecto)
* `Corrección` Problema por el que el autocompletado, los diagnósticos y otras funciones semánticas no estaban disponibles para los archivos Lua editados en AutoJs6
* `Corrección` Problema por el que los diagnósticos de los archivos Java editados en AutoJs6 solo informaban de un fallo del compilador
* `Corrección` Problema por el que los fondos superpuestos del texto seleccionado y del resaltado de la misma palabra eran demasiado claros en los temas oscuros y dificultaban la lectura del texto
* `Corrección` Problema por el que el zoom con dos dedos quitaba la selección del texto y un doble toque justo después del zoom no seleccionaba una palabra
* `Mejora` Los toques algo más lentos también mueven el cursor, y levantar el dedo tras arrastrar y detenerse ya no provoca desplazamiento por inercia
* `Mejora` Tras seleccionar una palabra con doble toque, el cursor queda en el extremo más cercano al dedo
* `Mejora` Tocar el cursor o mantener pulsada una zona vacía muestra una barra de herramientas con Pegar y Seleccionar todo
* `Mejora` Tocar el margen de números de línea ya no mueve el cursor al inicio de esa línea, y las líneas con diagnósticos también permiten establecer puntos de interrupción junto al icono
* `Mejora` Los ratones externos y el modo ratón de los lápices táctiles permiten colocar el cursor con un clic, seleccionar palabras con doble clic y seleccionar texto arrastrando en el editor
* `Mejora` La ventana de autocompletado, su cuadro de documentación, las sugerencias de parámetros y la documentación emergente ya no tapan la línea del cursor
* `Mejora` Las sugerencias de parámetros y la documentación emergente siguen el tamaño de fuente del editor
* `Mejora` La ventana de autocompletado muestra un estado de carga mientras un servicio de lenguaje responde con lentitud, y "Sin sugerencias" cuando el autocompletado se invoca manualmente y no hay candidatos
* `Mejora` El autocompletado de miembros también aparece cuando Gboard y métodos de entrada similares confirman una palabra junto con el punto
* `Mejora` Las sugerencias de autocompletado de Python y Lua siguen el orden del servicio de lenguaje
* `Mejora` Mejor compatibilidad con el panel de edición de texto de Gboard y con el movimiento del cursor deslizando sobre la barra espaciadora
* `Mejora` El botón en el punto de corte de las líneas muy largas ahora se puede tocar para alternar el ajuste de línea, y el modo ligero para líneas muy largas corta con ese botón las líneas de más de 4096 caracteres
* `Dependencia` Se actualizó el editor Ace integrado de `1.4.12` a `1.44.0`

# v1.32.0

###### 2026/10/13

* `Función` El menú Editar > Plegado > Desplegar todo / Plegar todo actúa sobre todos los bloques de código, incluidos los pliegues anidados y los documentos de solo lectura, conservando el texto, la selección y el historial de deshacer

# v1.31.0

###### 2026/10/12

* `Mejora` Declaraciones de tipos y autocompletado: device.getAndroidId acepta el booleano useSystemId para leer el valor del sistema del usuario Android de la aplicación mediante Shizuku/Root en Android 8.0+, lanza una excepción si falla el permiso o la lectura e ignora el parámetro en sistemas anteriores

# v1.30.0

###### 2026/10/08

* `Mejora` Declaraciones TypeScript, autocompletado y comprobación de argumentos para compose.memo

# v1.29.0

###### 2026/10/08

* `Mejora` Declaraciones TypeScript / TSX de propiedades, ranuras y eventos de componentes 3-Block Compose V2

# v1.28.0

###### 2026/10/07

* `Aviso` Requiere el host AutoJs6 6.8.0 / 5321 correspondiente y una compilación de 3-Block Compose con diálogos; TSX requiere TypeScript Engine 0.6.6. Los scripts sin UI necesitan permiso de superposición previo, que esta llamada no solicita
* `Función` autojs6-dts 4.34.0: compose.dialog abre sesiones independientes de diálogo o panel inferior con opciones cancelable/tema tipadas, raíces TSX y contenido AndroidView

# v1.27.0

###### 2026/10/07

* `Mejora` El índice estático y las firmas integradas admiten métodos sobrecargados: se recopilan 146 sobrecargas de las declaraciones incluidas (como app.startActivity), lib.autojs6.d.ts emite todas las sobrecargas y las firmas ECMAScript integradas incorporan splice / replace / JSON.stringify / Array.from / Math.max y más
* `Mejora` Las sugerencias de parámetros de Python / Lua conservan todas las firmas devueltas por el servidor y se pueden recorrer; las sugerencias inteligentes ya no recurren al autocompletado mientras hay una sugerencia de parámetros asíncrona pendiente
* `Mejora` La caja de documentación emergente se puede desplazar y seleccionar en pantallas táctiles

# v1.26.0

###### 2026/10/07

* `Aviso` La integración requiere AutoJs6 6.8.0 / 5320 y un build de 3-Block Compose con la extensión AndroidView; TSX también requiere TypeScript Engine 0.6.5. El renderizado V1 básico mantiene el mínimo 5316
* `Función` Los ajustes "Sugerencias inteligentes" del anfitrión tienen efecto: activación del autocompletado, caracteres mínimos, retraso del autocompletado, activación de las sugerencias de parámetros y cambio de sobrecarga con las flechas se aplican de inmediato; el autocompletado en vivo ahora lo programa el plugin según estos ajustes (requiere un anfitrión AutoJs6 6.8.0)
* `Función` autojs6-dts 4.33.0: Los contenedores XML `<compose>` y compose.attach integran sesiones Compose independientes en páginas UI o ventanas flotantes existentes; compose.AndroidView muestra una View Android existente o devuelta por una fábrica síncrona
* `Mejora` Las sobrecargas se cambian con Alt+Arriba / Alt+Abajo en teclado físico (sin sugerencia de varias sobrecargas se conserva el movimiento de líneas predeterminado de Ace), las teclas Arriba y Abajo de la barra de teclas del anfitrión (se puede desactivar en los ajustes) y los botones arriba / abajo de la esquina superior derecha de la ventana de sugerencias
* `Mejora` Las sugerencias de parámetros reaparecen tras tocar el área de edición (no tras desplazarse), y ESC oculta tanto las sugerencias de parámetros como la documentación del símbolo

# v1.25.0

###### 2026/10/07

* `Función` AutoJs6 declarations 4.32.0: autocompletado de la conversión OKLab/OKLCH, el ajuste de contraste, armonías, escalas tonales, colores derivados, variantes nocturnas, la simulación de deficiencias de la visión del color, los colores dominantes de una imagen y el algoritmo de detección oklab de colors, además del control del color del tema con colors.theme (requiere AutoJs6 6.8.0)
* `Función` AutoJs6 declarations 4.32.0: autocompletado de sesiones de terminal / $terminal, opciones de apertura y ejecución, entorno, estado del plugin y tipos de error (requiere el plugin 3-Shell Terminal)

# v1.24.0

###### 2026/10/07

* `Función` Activador unificado de sugerencias inteligentes: la pulsación larga de TAB en la barra de teclas del anfitrión y los atajos físicos Ctrl+Space / Alt+Space muestran, según el contexto del cursor, el autocompletado de código, las sugerencias de parámetros o la documentación del símbolo, y cambian de sobrecarga cuando las sugerencias de parámetros están visibles; Ctrl+Shift+Space muestra o recorre las sugerencias de parámetros y Ctrl+Q muestra la documentación del símbolo (requiere un anfitrión AutoJs6 6.8.0 con contrato de editor 6; los anfitriones antiguos conservan el comportamiento anterior de la pulsación larga de TAB)
* `Mejora` Las sugerencias de parámetros admiten métodos sobrecargados: se muestra el número de sobrecarga con cambio al tocar, la elección manual se conserva dentro de la misma llamada, los argumentos adicionales resaltan el parámetro rest y se da prioridad a la documentación del parámetro actual

# v1.23.0

###### 2026/10/05

* `Aviso` TSX requiere el host local AutoJs6 6.8.0 / 5319 correspondiente y TypeScript Engine con declaraciones Compose; instalar solo el renderizador no añade soporte TSX
* `Función` autojs6-dts 4.31.0: TSX admite `<compose.Column>`, `<compose:Text>`, referencias a fábricas de nodos, fragmentos, slots y callbacks reactivos; un mismo árbol no puede mezclar Compose y nodos XML existentes
* `Mejora` Los iconos del centro de plugins usan los tamaños, posiciones, imágenes claras y oscuras y fondos circulares ajustados en Icon Studio, conservando fuentes y parámetros reproducibles
* `Mejora` Los iconos de información de la aplicación de Android comparten las imágenes y los fondos claros y oscuros de Icon Studio, conservando las imágenes transparentes del centro de plugins y las opciones del lanzador

# v1.22.0

###### 2026/10/03

* `Función` AutoJs6 declarations 4.30.0: autocompletado de nodos, estado, modificadores, temas, sesiones y ventanas flotantes de 3-Block Compose, con parámetros de eventos y errores tipados (requiere un host local compatible y el plugin 3-Block Compose)

# v1.21.0

###### 2026/10/02

* `Mejora` AutoJs6 declarations 4.29.0: selectores minDepth / maxDepth / minIndexInParent / maxIndexInParent (inclusivos, requiere host 6.8.0+), más las declaraciones faltantes childCount / minChildCount / maxChildCount

# v1.20.0

###### 2026/10/02

* `Mejora` AutoJs6 declarations 4.28.0: Perfiles de Installer por origen/prefijo de paquete, prioridad de opciones explícitas y tres restablecimientos con null, sourceDeleteRequested y conservación de fuentes compartidas del lote; requiere anfitrión 5312+ y plugin compatible

# v1.19.0

###### 2026/10/02

* `Mejora` AutoJs6 declarations 4.27.0: Opciones avanzadas de Installer, observaciones de propiedad y DexOpt, fase optimizing, negociación V3 y límites de las reglas locales de firma/bloqueo

# v1.18.1

###### 2026/10/02

* `Mejora` AutoJs6 declarations 4.26.1: Aclarar los valores persistentes del instalador: Dhizuku API 26-33, identidad Root/system en user 0, autorizaciones automáticas admitidas, registros locales y escrituras sin confirmar

# v1.18.0

###### 2026/10/02

* `Mejora` AutoJs6 declarations 4.26.0: installer P8: autorización Dhizuku, instalación notification, modos predeterminados preferred/persistent y límites de capacidades del plugin

# v1.17.0

###### 2026/10/01

* `Mejora` AutoJs6 declarations 4.25.0: API de scripts installer / $installer, instalación síncrona y asíncrona, eventos de sesión, inspección de fuentes, desinstalación y autorizaciones, con interacción predeterminada y cancelación

# v1.16.1

###### 2026/09/29

* `Mejora` Declaraciones AutoJs6 4.24.1: JSDoc para conexión bajo demanda de 3-Stove Agent, centro de plugins como único interruptor, espera inicial en un hilo de trabajo, status de solo lectura y sin repetición de tareas; firmas sin cambios

# v1.16.0

###### 2026/09/29

* `Mejora` Declaraciones AutoJs6 4.24.0: la opción plan de AgentRunOptions (modo de plan), el tipo plan y el campo steps de AgentInputEvent, y AgentRun.respond aceptando un arreglo de 1 a 8 cadenas para responder a una revisión de plan

# v1.15.0

###### 2026/09/26

* `Mejora` Declaraciones AutoJs6 4.23.0: Herramientas MCP de servidores locales o externos seleccionados, con riesgo por servidor y el grupo mcp desactivado inicialmente

# v1.14.0

###### 2026/09/26

* `Mejora` Incluye declaraciones AutoJs6 4.22.0 con el grupo Agent script_dynamic desactivado inicialmente e indicaciones de confirmación individual del código

# v1.13.1

###### 2026/09/25

* `Corrección` El servicio de lenguaje Lua informa de un tamaño incorrecto del archivo nativo al instalar un APK de 32 bits en un dispositivo de 64 bits
* `Mejora` Incluir las declaraciones AutoJs6 4.21.1 con indicaciones sobre preajustes de Agent, permisos de herramientas, presupuestos y memoria en el editor

# v1.13.0

###### 2026/09/24

* `Mejora` Declaraciones AutoJs6 4.21.0 y autocompletado de tareas ai.agent, con miembros AgentRun, tipos de eventos y opciones

# v1.12.1

###### 2026/09/23

* `Mejora` Declaraciones AutoJs6 integradas 4.20.0 y autocompletado de ai.agent.result/context y los tipos del contexto de ejecución

# v1.12.0

###### 2026/09/21

* `Mejora` Declaraciones integradas de AutoJs6 actualizadas a `4.19.0`: se añaden los globales `epub` / `$epub` y el espacio de nombres `Internal.Epub` del plugin Readium EPUB Reader (apertura de libros y capa de conveniencia en forma síncrona y `Async`, miembros de `Book` para metadatos, índice, orden de lectura, extracción de texto, exportación de portada y recursos y búsqueda, eventos y controles de `ReaderSession`, preferencias de lectura, localizador, documentos de resultado y códigos de error), de modo que el autocompletado y la comprobación de tipos del editor ya cubren la API de EPUB
* `Mejora` Índices de autocompletado del editor `autojs6_indices.js` y declaración agregada `lib.autojs6.d.ts` regenerados por `tools/ace-completion` del host a partir de las declaraciones integradas `4.19.0`: autocompletado y ayuda de firmas para el módulo `epub`; los cuatro scripts de verificación y la prueba del completador pasan
* `Mejora` Declaraciones integradas de AutoJs6 `4.19.0` ampliadas con los resaltados y notas del plugin Readium EPUB Reader 1.1.0 (versión 2 del contrato EPUB): `epub.annotations` / `annotationsAsync`, `Book.annotations` / `annotationsAsync`, `Internal.Epub.Annotation` / `AnnotationStyle` y el evento `highlight` de `ReaderSession` (`HighlightEvent`); los índices de autocompletado `autojs6_indices.js` y la declaración agregada `lib.autojs6.d.ts` regenerados por `tools/ace-completion` del host, los cuatro scripts de verificación y la prueba del completador pasan

# v1.11.0

###### 2026/09/20

* `Mejora` Declaraciones integradas de AutoJs6 actualizadas a `4.18.0`: se añaden los globales `mail` / `$mail` y el espacio de nombres `Internal.Mail` del plugin Angus Mail (métodos del cliente y reenviados en forma síncrona y `Async`, eventos de vigilancia, objetos de mensaje / adjunto / dirección, opciones de cuenta y preajustes de proveedor, consultas de búsqueda, documentos de resultado y códigos de error), de modo que el autocompletado y la comprobación de tipos del editor ya cubren la API de correo
* `Mejora` Índices de autocompletado del editor `autojs6_indices.js` y declaración agregada `lib.autojs6.d.ts` regenerados por `tools/ace-completion` del host a partir de las declaraciones integradas `4.18.0`: autocompletado y ayuda de firmas para los módulos `mail`, `ai`, `tts`, `flow`, `pangu`, `settings`, `yolo`, `powerManager` y `workManager`, y el índice de declaraciones `index.d.ts` y `BUNDLED_DECLARATIONS.md` restaurados a la forma que genera el script de importación; los cuatro scripts de verificación y la prueba del completador pasan

# v1.10.0

###### 2026/09/19

* `Corrección` Advertencias de lectura de SDK XML v4 con AGP 9.1 y comprobaciones de alineación nativa de APK activadas por error al ensamblar pruebas unitarias JVM, mediante los plugins de compilación compartidos 1.8.3
* `Mejora` Declaraciones integradas de AutoJs6 actualizadas a `4.17.0`: los proxies Level / LogConfigurator / LogManager apuntan ahora a las clases integradas `org.autojs.autojs.core.console.log`, y las declaraciones de bibliotecas ya no incluyen las bibliotecas eliminadas del host (log4j, Flexmark, JavaMail, JUnit, github-api, Jackson, commons-io / lang3, kotlin-reflect, SpongyCastle, media3, Guava)

# v1.9.0

###### 2026/09/16

* `Función` Declaraciones de las API de clic por coordenadas y las pilas de tareas Flow, con autocompletado e índices LSP sincronizados

# v1.8.0

###### 2026/09/16

* `Función` Declaraciones de tipos y autocompletado LSP para pasos opcionales, bucles limitados e instantáneas de estabilidad de Flow

# v1.7.2

###### 2026/09/16

* `Mejora` Tras compileSdk, targetSdk sube a 37 (Android 17); el comportamiento del plugin no depende del nuevo objetivo

# v1.7.1

###### 2026/09/15

* `Mejora` compileSdk sube a 37 (Android 17); targetSdk se mantiene en 36 hasta verificar el comportamiento que depende del objetivo

# v1.7.0

###### 2026/09/15

* `Mejora` Sincronizar las declaraciones AutoJs6 4.16.0 de los argumentos de imagen y las opciones RANSAC de images.matchFeatures, la geometría y las estadísticas de coincidencia de ObjectFrame, y count y method de ImageFeatures, regenerar las declaraciones de recursos y dependencias y los grupos LSP

# v1.6.0

###### 2026/09/14

* `Mejora` Sincronizar las declaraciones AutoJs6 4.15.0 de la opción scales de images.matchTemplate, los campos geométricos de las coincidencias de plantilla y los métodos auxiliares de MatchingResult, regenerar las declaraciones de recursos y dependencias y los grupos LSP

# v1.5.0

###### 2026/09/14

* `Mejora` Sincronizar las declaraciones AutoJs6 4.14.0 de images.countPointsByColor, images.getMeanColor, images.readPixels y la familia colors.distance / invert / blend / contrast, regenerar las declaraciones de recursos y dependencias y los grupos LSP

# v1.4.0

###### 2026/09/14

* `Mejora` Sincronizar las declaraciones AutoJs6 4.13.0 de LaunchConfig.requiresSharedStorage, regenerar las declaraciones de recursos y dependencias y los grupos LSP

# v1.3.0

###### 2026/09/13

* `Función` Declaraciones y autocompletado de `pangu` para `spaceText`, `hasProperSpacing` e importaciones de módulos tipadas; sincronización de las declaraciones AutoJs6 4.12.0 y regeneración de grupos LSP

# v1.2.0

###### 2026/09/13

* `Corrección` Corregida la compatibilidad con Android 7 de las rutas Lua, las instantáneas de dependencias TypeScript y la finalización de pruebas del servidor de lenguaje
* `Corrección` Eliminar los archivos temporales de fuentes fallidas y liberar sus bloqueos antes de notificar a los suscriptores
* `Mejora` Comprobación de la firma completa, los APK esperados y la documentación reproducible de cada versión
* `Mejora` Elige el APK para la ABI del dispositivo o el APK universal. El análisis semántico de Lua está disponible en arm64-v8a, armeabi-v7a y x86_64; x86 conserva el editor y el autocompletado estático.

# v1.1.28

###### 2026/09/13

* `Corrección` Las declaraciones de `runtime.requestPermissions` aceptan permisos genéricos y los ejemplos usan arreglos, incluido `access_local_network`; sincronización de declaraciones AutoJs6 4.11.1 y grupos LSP

# v1.1.27

###### 2026/09/13

* `Mejora` Declaración numérica de solo lectura y autocompletado de `device.pageSize`; sincronizar las declaraciones AutoJs6 4.11.0 y regenerar los grupos LSP

# v1.1.26

###### 2026/09/12

* `Mejora` Las declaraciones y el autocompletado de OCR admiten la selección automática del motor, la lectura del modo efectivo, el restablecimiento con tap y las opciones de modo por llamada; sincronización de las declaraciones AutoJs6 4.10.0 y regeneración de los grupos LSP

# v1.1.25

###### 2026/09/11

* `Mejora` Verificación de compilación de la alineación de páginas de 16 KB en bibliotecas nativas de 64 bits, con controles del contrato manifest e informes JSON

# v1.1.24

###### 2026/09/10

* `Mejora` Las declaraciones y el autocompletado MediaInfo cubren streamNumber, countGet, infoKind y las capacidades de consulta

# v1.1.23

###### 2026/09/08

* `Función` Incluye la actualización de declaraciones de la consola de AutoJs6 `4.8.1`: `console.rawInput` / `console.input` restaurados, nuevos métodos `setTimeVisible` / `setTimeFormat` / `setColorful` / `setAvoidStatusBar` / `setInputVisible` con las opciones correspondientes de `console.build`, y nuevos elementos JSX `<console>` / `<globalconsole>` con sus atributos; las declaraciones de la aplicación principal se regeneran desde AutoJs6 6.8.0 (5279)

# v1.1.22

###### 2026/09/07

* `Función` Incluye las declaraciones de automatización de accesibilidad de AutoJs6 `4.8.0` y los grupos LSP regenerados: la cadena `Flow` y el espacio de nombres `flow`, el kit de herramientas (`smartClick`, `scrollUntil`, `typeInto`, `dismissPopups`, `collectList`, `launchAndWait`, `backUntil`, `toggle`, etc.), las esperas dirigidas por eventos, `auto.explain` / `auto.dump` / `auto.stats`, el selector de cadena `select(syntax)` y `findIterator`; las declaraciones de la aplicación principal se regeneran desde AutoJs6 6.8.0 (5278)

# v1.1.21

###### 2026/09/01

* `Función` Incluye las declaraciones Pinyin de AutoJs6 `4.7.0` y los grupos LSP regenerados: `customDictionary` ofrece sustituciones de lectura por llamada, `compare` devuelve un orden numérico, `compact` devuelve el producto cartesiano de la matriz de candidatos y se sincronizan los tipos de la API compartida del plugin

# v1.1.20

###### 2026/09/01

* `Mejora` Sincronizar la denominación Previewer en las declaraciones integradas de la aplicación principal y los grupos LSP generados

# v1.1.19

###### 2026/09/01

* `Corrección` La WebView de Ace podía mostrar brevemente una página totalmente blanca antes de aplicar el tema del host y el documento inicial, lo que producía un destello evidente con temas oscuros; la primera presentación ahora espera señales explícitas de tema aplicado, documento enviado y renderizado estable en lugar de un retraso fijo
* `Mejora` Mueve el índice completo de autocompletado de AutoJs6 de aproximadamente 1.3 MiB fuera de la ruta síncrona de la primera presentación, lo carga durante el tiempo de inactividad posterior al primer fotograma de código visible y sustituye sin interrupciones el índice inicial; los cinco entornos Android 9-15 restauraron 400 elementos globales y 80 módulos
* `Mejora` Unificar el diseño del README y la gestión de versiones de la plataforma Gradle
* `Mejora` Simplificar la descripción del complemento y normalizar la puntuación de los recursos multilingües

# v1.1.18

###### 2026/08/31

* `Función` Incluye las declaraciones de cuantizacion PNG segura en recursos de AutoJs6 `4.6.0` y el grupo LSP main-app regenerado: los presupuestos configurables `maxPixels` y `maxMemoryBytes` fallan con detalles tipados, los resultados exponen `peakWorkingMemoryBytes` y las API de cancelacion cubren solicitudes explicitas y el cierre del script
* `Función` Añade compatibilidad P1 sin conexión para Python, Lua, Java y Kotlin: las extensiones se enrutan a modos Ace dedicados con resaltado, palabras clave, fragmentos y completado de palabras del documento; Lua también activa diagnósticos de sintaxis mediante worker y los cuatro lenguajes quedan aislados de candidatos AutoJs6/TypeScript
* `Función` Añade autocompletado P2 sin conexión para Python, Lua, Java y Kotlin: índices versionados de bibliotecas estándar cargados bajo demanda se combinan con la extracción de imports, funciones, clases, métodos, parámetros y variables del documento actual, manteniendo el aislamiento entre lenguajes y el comportamiento JavaScript/TypeScript existente
* `Función` Añade un Provider semántico conectable de ocho capacidades, un núcleo JSON-RPC/LSP general y transportes WebWorker/stdio en el dispositivo; TypeScript migra sin regresiones, los fallos vuelven a P2 y los interruptores semánticos de los cuatro nuevos lenguajes están apagados por defecto
* `Función` Integra semántica de Python 3.12 totalmente sin conexión con un Worker Pyright 1.1.413 fijado y un subconjunto de 271 archivos de typeshed: autocompletado con tipos, información al pasar el cursor, ayuda de firmas, diagnósticos y definiciones se activan por defecto, mientras que WebView antiguos incompatibles y fallos del runtime vuelven silenciosamente a P2
* `Función` Integra semántica de Lua totalmente sin conexión con un proceso complementario LuaLS 3.18.2 fijado en el dispositivo: autocompletado, hover, ayuda de firmas, diagnósticos y definiciones se activan por defecto en arm64-v8a, armeabi-v7a y x86_64; recursos nativos ausentes o dañados, ABI no compatibles y fallos del proceso vuelven silenciosamente a P2 con recuperación por reintentos acotados
* `Función` Integra diagnósticos Java de un solo archivo totalmente sin conexión con ECJ 3.26.0 fijado y stubs recortados de Android API 36: los errores de sintaxis y símbolos no resueltos reciben rangos exactos por defecto; el autocompletado permanece en P2 porque JDT Code Assist requiere un entorno Eclipse Workspace/OSGi no disponible en ART
* `Función` Añade autocompletado Kotlin P2+ sin conexión con API de instancia de Kotlin 2.2.21, inferencias conservadoras del archivo actual, safe-call e índices Java/Android reutilizados; la puerta del compilador en el dispositivo falló por tamaño, ejecución ART, memoria y compatibilidad con el SDK mínimo, por lo que no se incluye compilador ni runtime semántico de Kotlin
* `Función` Muestra la misma matriz de nueve modos en los ajustes del editor de código de AutoJs6 con interruptores semánticos para TypeScript/JavaScript, Python, Lua y Java; Kotlin permanece visible pero no disponible en P2+, y la personalización de tipos de archivo se explica como una lista de permitidos en vez de una reclasificación del lenguaje

# v1.1.17

###### 2026/08/31

* `Función` Incluye las declaraciones de cuantizacion PNG con color correcto de AutoJs6 `4.5.0` y el grupo LSP main-app regenerado: `images.quantizeToFile` escribe directamente en un archivo y devuelve tamano y metricas de calidad, mientras `preserveAlpha` controla la salida transparente u opaca

# v1.1.16

###### 2026/08/30

* `Función` Incluye las declaraciones de resultado de cuantizacion PNG de AutoJs6 `4.4.0` y el grupo LSP main-app regenerado: `images.quantize` devuelve bytes codificados, tamano, calidad alcanzada y error de cuantizacion; un limite minimo explicito no alcanzable expone `QualityTooLowException` tipada

# v1.1.15

###### 2026/08/30

* `Función` Incluye las declaraciones de opciones de cuantizacion PNG de AutoJs6 `4.3.0` y los grupos LSP main-app/resources regenerados: `Images.PngQuantizationOptions` cubre tamano de paleta, velocidad, limites de calidad, tramado y posterize, manteniendo compatible el `quality` numerico

# v1.1.14

###### 2026/08/29

* `Función` Se añadió el cambio de nombre de símbolos TypeScript en todo el proyecto mediante F2 y la acción móvil `Renombrar`: Ace obtiene ediciones acotadas entre archivos desde la instantánea exacta, solicita autorización contract 5 a AutoJs6 y deja por completo al host la vista previa, los conflictos, la publicación atómica, la reversión y todas las escrituras en disco
* `Función` Se añadieron correcciones rápidas de TypeScript para importación automática y ortografía mediante Ctrl/Command+. y la acción móvil `Corrección rápida`: Ace limita las correcciones a ediciones ordenadas del búfer activo, solicita autorización de contrato 4 a AutoJs6 6.8.0 (5276) y aplica el resultado aprobado como un único cambio que se puede deshacer
* `Función` La inteligencia TypeScript entre archivos cubre ahora completado, hover, ayuda de firmas y navegación a definiciones en fuentes del proyecto y declaraciones de dependencias congeladas; F12, Ctrl/Command-click y la acción móvil `Ir a la definición` emiten destinos de contrato 3 que AutoJs6 6.8.0 (5276) valida de forma independiente antes de abrir y posicionar
* `Función` Se añadieron diagnósticos de proyectos TypeScript respaldados por el host: Ace valida y carga ahora la instantánea de fuentes completa y acotada, resuelve importaciones entre archivos del proyecto y resalta módulos ausentes de forma coherente con la compilación previa a la ejecución; requiere AutoJs6 6.8.0 (5276) o posterior
* `Función` Las capas de tipos de proyectos TypeScript ahora detectan señales de addons nativos y hooks del ciclo de instalación antes de continuar la edición, publicando el mismo error estable de límite de dependencias y la misma orientación hacia JavaScript puro/WASM que el host y el compilador
* `Función` Se alineó la autoridad de tipos de dependencias de Ace con la revisión 3 de la política del resolver y se añadió cobertura para lodash 4.17.21 junto con `@types/lodash` 4.17.25, manteniendo diagnósticos coincidentes entre Rhino y Node cuando los paquetes de ejecución no incluyen declaraciones
* `Función` Añadida una capa congelada de tipos de dependencias compartida con el compilador TypeScript: Ace resuelve ahora `types`/`typings`, `typesVersions` de TypeScript 6, declaraciones anidadas y `@types` instalados, con completado de dayjs, hover y diagnosticos strict iguales para Rhino y Node
* `Función` Incluye las declaraciones R8 de AutoJs6 `4.2.0` y los grupos LSP generados: seis sobrecargas de `ScriptRuntime.loadJarWithR8` añaden la exportación verificada de mapping/seeds/usage/retrace metadata, mientras `retraceR8Stack` restaura la pila vinculada a la procedencia mediante el protocolo 1.1 con selección de proveedor sin fallback

# v1.1.13

###### 2026/08/26

* `Función` Incluye las declaraciones de AI finales de AutoJs6 `4.1.0`, exclusivamente mediante plugin: al omitir el selector se usa el objetivo predeterminado del plugin oficial 3-Stone AI, cada solicitud solo acepta el enrutamiento `target` del plugin y el `timeout` canónico, y se eliminan los tipos de conexión directa, credenciales y eventos transitorios del anfitrión

# v1.1.12

###### 2026/08/26

* `Función` Incluye las declaraciones unificadas de destinos de IA de AutoJs6: `ai.catalog`, enrutamiento exacto mediante `target`, destinos locales y en línea, metadatos completos de respuestas y sesiones, salida de razonamiento y errores estables sin retroceso; elimina todas las API y alias antiguos del catálogo de IA que no se publicaron

# v1.1.11

###### 2026/08/25

* `Función` Incluir las tres sobrecargas explícitas de `ScriptRuntime.loadJarWithR8` en las declaraciones de AutoJs6 y los grupos LSP generados, abarcando keep rules, classpath ordenado y enlaces ordinales de consumer rules

# v1.1.10

###### 2026/08/24

* `Función` Alinea los diagnósticos TypeScript de Ace con los perfiles Rhino/Node revisión 2 de TypeScript 6.0.3 del complemento compilador (ES2018, strict, CommonJS/Node10 o NodeNext), incluido el enrutamiento de proyectos Node y la compatibilidad predeterminada con declaraciones .mts/.cts, conservando el modo alternativo estático

# v1.1.9

###### 2026/08/21

* `Función` Declarar perfiles backend explícitos para `ai.ask`/`ai.chat`/`ai.stream` y `ai.session` persistente, incluidos `cpu`/`gpu`/`npu`, disponibilidad por dispositivo en `ai.catalog`, razones estables de no disponibilidad y ausencia de fallback a CPU

# v1.1.8

###### 2026/08/21

* `Función` Declara JSON estructurado nativo para `ai.ask`/`ai.chat`/`ai.stream` y la sesión persistente `ai.session`, con `structuredJson`, el objeto JSON `responseSchema` y un schema fijo por sesión

# v1.1.7

###### 2026/08/21

* `Función` Añade las declaraciones de conversación persistente en el dispositivo de `ai.session`, con opciones fijas de sesión, métodos `ask`/`chat`/`stream` de un prompt nuevo por turno, estado del ciclo de vida y cierre explícito

# v1.1.6

###### 2026/08/21

* `Función` Completa las declaraciones del plugin de IA local de AutoJs6 con historial de mensajes multirrol, selectores oficiales y de terceros, controles de generación, cargas útiles exactas de uso y streaming, y el descubrimiento de modelos mediante `ai.catalog`

# v1.1.5

###### 2026/08/21

* `Función` Sincronización de las declaraciones de tipos de detección de objetos del plugin YOLO independiente de AutoJs6, incluidos el componente Provider explícito, las opciones de sesión y detección, los resultados y los códigos de error estables

# v1.1.4

###### 2026/08/20

* `Función` Sincronización de las declaraciones de tipos `Ask`, `Chat` y `Stream` del plugin de IA de AutoJs6, incluidas la selección de plugins oficiales y de terceros, los controles de generación local, las respuestas de ruta y los tipos de eventos de streaming

# v1.1.1

###### 2026/07/28

* `Corrección` Se corrigió el autocompletado de miembros estáticos de los grupos de declaraciones opcionales, incluidos `App.CHROME` y los grandes conjuntos de recursos `R.string.text_*`; las listas de candidatos truncadas de Ace ahora se actualizan con antirrebote cuando cambia el prefijo
* `Corrección` Se corrigió que los documentos grandes normales se confundieran con líneas muy largas y pasaran al modo de texto sin formato, lo que deshabilitaba el resaltado de JavaScript, el autocompletado y los servicios semánticos; las líneas individuales realmente muy largas siguen usando el modo seguro
* `Corrección` Se corrigió que la burbuja de ayuda de firmas/parámetros de Ace usara siempre un fondo claro; ahora adopta dinámicamente los colores de fondo y primer plano del tema del editor, mientras que una ventana emergente de candidatos de autocompletado ya abierta se actualiza por separado al cambiar el tema
* `Corrección` Se corrigió que el ActionMode de selección de texto del sistema no siguiera los colores de Ace sustituyéndolo por una barra de herramientas de selección propia del editor y sensible a la paleta; las acciones de selección, los estados pulsados y el panel de desbordamiento ahora siguen los colores actuales de Ace en todas las versiones de Android

# v1.1.0

###### 2026/07/27

* `Función` Se conservaron las declaraciones fuente completas y se añadieron grupos seleccionables de declaraciones LSP de AutoJs6: `core` permanece siempre habilitado, mientras que `android`, `libraries`, `resources` y `main-app` están deshabilitados de forma predeterminada; seleccionar `libraries` también habilita `android`, y seleccionar `main-app` también habilita `android`, `libraries` y `resources`
* `Función` Se añadió la tarea de Gradle `:app:generateAutoJs6LspDeclarations` para validar las declaraciones y generar los cinco grupos LSP y su manifest; la combinación normal de recursos la ejecuta automáticamente y los scripts externos pueden invocarla directamente
* `Dependencia` Se actualizaron el servicio de lenguaje TypeScript integrado y las declaraciones de la biblioteca estándar de `4.2.4` a `6.0.3`

# v1.0.0

###### 2026/07/21

* `Función` Se añadió el complemento independiente del editor Ace con ID de complemento `ace-editor`, motor `editor` y variante `ace`
* `Función` Se añadió el descubrimiento mediante los componentes `org.autojs.plugin.INFO` y `org.autojs.plugin.EDITOR` protegidos por `org.autojs.permission.PLUGIN`, con el contrato Editor API 1 y el build mínimo del anfitrión `5234`
* `Función` Se añadieron las funciones de edición de Ace `1.4.12`, que incluyen deshacer y rehacer, búsqueda y reemplazo, búsqueda por expresiones regulares y palabras completas, navegación del cursor y la selección, operaciones con líneas, puntos de interrupción, activación y desactivación de comentarios y formato de código
* `Función` Se añadieron servicios de lenguaje JavaScript/TypeScript integrados y declaraciones de tipos de AutoJs6 con autocompletado, información al pasar el cursor, diagnósticos y ayuda de firmas, mientras que el servicio JSON solo proporciona diagnósticos de sintaxis
* `Función` Se añadieron sincronización incremental de texto, conservación de CRLF, carga por bloques de textos grandes, un modo ligero para líneas muy largas y adaptación de IME
* `Función` Se añadieron temas y ajustes de visualización, además de descarga, almacenamiento en caché, instalación y eliminación de fuentes con verificación del catálogo firmado y de la integridad de los archivos
* `Función` Se añadieron supervisión del estado del runtime de WebView, detección de latidos y notificaciones de retorno al editor nativo del anfitrión
* `Función` Se añadieron los metadatos del complemento y el contenido del README y el CHANGELOG localizados en español, francés, ruso, árabe, japonés, coreano, inglés, chino simplificado, chino tradicional de Hong Kong y chino tradicional de Taiwán
