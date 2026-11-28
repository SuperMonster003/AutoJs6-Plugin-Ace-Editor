Ace Editor ofrece a AutoJs6 un editor de código basado en Ace, con servicios de lenguaje como el autocompletado y los diagnósticos y operaciones pensadas para pantallas táctiles. El plugin no tiene icono ni interfaz propia; una vez activado, abra un script en AutoJs6 para usarlo.

### Primeros pasos

1. Compruebe que este plugin está activado en el Centro de plugins de AutoJs6.
2. Cierre AutoJs6 por completo y vuelva a iniciarlo; hágalo tras instalar, actualizar o revertir el plugin.
3. Abra un script en AutoJs6 y el editor será Ace. Si antes eligió JsDroidEditor, cambie "Motor de editor" a "Ace" en "Ajustes del editor de código".

### Funciones principales

- **Edición**: deshacer y rehacer, buscar y reemplazar (con expresiones regulares y palabras completas), operaciones de línea, alternar comentarios, formato de código (JavaScript, TypeScript, JSON, HTML, XML, SVG y CSS) y plegado de código.
- **Gestos táctiles**: tocar, tocar dos veces o mantener pulsado para seleccionar una palabra, arrastrar el cursor y los tiradores de selección, desplazamiento inercial y zoom con dos dedos; la lupa de arrastre está desactivada por defecto y se activa en los ajustes.
- **Ayuda al código**: los servicios de lenguaje JavaScript / TypeScript integrados y las declaraciones de tipos de AutoJs6 ofrecen autocompletado, información emergente, diagnósticos y ayuda de firmas; los archivos JSON tienen diagnóstico de sintaxis.
- **Otros lenguajes**: Python y Lua ofrecen autocompletado, diagnósticos e ir a la definición sin conexión; Java y Kotlin ofrecen autocompletado, y Java además diagnóstico por archivo; HTML, XML, SVG y CSS tienen resaltado de sintaxis.
- **Puntos de interrupción**: mantener pulsado un número de línea (clic derecho con un ratón) abre el menú de puntos de interrupción de AutoJs6, lo que requiere AutoJs6 6.8.1 o posterior.
- **Apariencia y fuentes**: el tema, el tamaño del texto y la fuente del editor se ajustan en "Ajustes del editor de código" de AutoJs6, y las fuentes se pueden descargar y eliminar.
- **Archivos grandes**: los textos grandes se cargan por bloques y las líneas muy largas usan un modo ligero; si Ace no puede funcionar, AutoJs6 cambia a JsDroidEditor y lo avisa.

### Requisitos

- Android 7.0 o posterior, AutoJs6 6.8.0 o posterior.
- El análisis semántico de Python necesita un WebView reciente; el de Lua admite dispositivos arm64-v8a, armeabi-v7a y x86_64. En otro caso, estos dos lenguajes solo tienen autocompletado básico.
- El plugin se ejecuta dentro del proceso de AutoJs6 y hereda sus permisos; instale plugins solo desde fuentes de confianza como el Centro de plugins.

### Preguntas frecuentes

**Motivos por los que el editor sigue siendo JsDroidEditor**

Después de instalar, actualizar o activar el plugin, cierre AutoJs6 por completo y vuelva a iniciarlo. Si se eligió JsDroidEditor en "Motor de editor", AutoJs6 mantiene esa elección; cámbiela a "Ace" manualmente.

**Casos en que Ace falla y el editor cambia a JsDroidEditor**

Cuando Ace falla o el plugin no está disponible, AutoJs6 usa JsDroidEditor para no interrumpir la edición. Elija "Copiar diagnóstico de Ace" en "Más" del menú del editor y adjúntelo a su informe.

**Motivos por los que Python o Lua no tienen información de tipos**

Con un WebView antiguo, una arquitectura de dispositivo no admitida o un servicio de lenguaje que falla, estos dos lenguajes solo tienen autocompletado de palabras clave, fragmentos y símbolos locales, sin mensajes de error. Compruebe también en "Ajustes del editor de código" que el servicio de lenguaje correspondiente está activado.

**Motivos por los que no hay icono en el escritorio**

El plugin no tiene interfaz propia y solo se ejecuta en el editor de AutoJs6.

Consulte la [página del proyecto](https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor) para más información.
