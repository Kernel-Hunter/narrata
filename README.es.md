[English](README.md) | [简体中文](README.zh-CN.md) | [日本語](README.ja.md) | [한국어](README.ko.md) | **Español** | [Português (Brasil)](README.pt-BR.md) | [Русский](README.ru.md) | [Deutsch](README.de.md) | [Français](README.fr.md) | [العربية](README.ar.md)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/readme/narrata-banner-dark.png">
  <img alt="Narrata: a free, open-source read-aloud app. The voice runs in your browser and highlights each word as it reads." src="docs/readme/narrata-banner-light.png">
</picture>

<p align="center">
  <a href="https://kernel-hunter.github.io/narrata/">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="docs/readme/open-narrata-dark.png">
      <img alt="Open Narrata" src="docs/readme/open-narrata-light.png" width="239">
    </picture>
  </a>
</p>

<p align="center">
  <a href="#extensión-de-chrome">Extensión de Chrome</a> ·
  <a href="#voces-y-licencias">Voces</a> ·
  <a href="#privacidad">Privacidad</a>
</p>

> Traducción resumida. La versión completa y de referencia es el [README.md](README.md) en inglés, que además incluye las secciones «How it works», «Development» y «Credits», que no se traducen aquí.

**Narrata** lee en voz alta PDF, EPUB, páginas web y tus propios textos, y resalta cada palabra a medida que se pronuncia. Solo lee en inglés: las voces son de inglés americano y británico. La voz funciona en tu ordenador, dentro del navegador: nada de lo que lees se sube a ningún sitio, no hace falta cuenta y, tras una descarga única, funciona sin conexión. Es una alternativa gratuita y de código abierto (MIT) a Speechify, con una aplicación web y una extensión de Chrome que lee la página en la que estás.

![Narrata reading a PDF aloud, with the spoken word highlighted on the page](docs/demo.gif)

<p align="center"><sub>Un PDF leído en voz alta con la voz natural. El resaltado sigue a la voz palabra por palabra.</sub></p>

## Primeros pasos

**Aplicación web:** abre [kernel-hunter.github.io/narrata](https://kernel-hunter.github.io/narrata/). Elige una voz y prueba el ejemplo, abre un archivo o pega un texto. No hay nada que instalar, aunque el navegador puede instalarla como aplicación.

**Extensión de Chrome:** todavía no está en Chrome Web Store. [Descárgala desde las versiones publicadas y cárgala](#extensión-de-chrome) en unos pocos pasos.

<details>
<summary>Ejecutarla desde el código fuente</summary>

Requiere Node.js 22 o posterior y pnpm.

```sh
pnpm install
pnpm dev
```

Después abre http://localhost:5330. Los demás comandos están en [Development](README.md#development), en el README en inglés.

</details>

## Funciones

- **Resaltado de palabras.** La palabra que se está leyendo aparece resaltada y la página la sigue. Haz clic en cualquier palabra para empezar desde ahí.
- **PDF, EPUB y páginas web.** PDF (sobre la página original o como texto reajustado), libros EPUB, páginas web guardadas, archivos Markdown y de texto, o texto que pegues.
- **Voces que funcionan en tu dispositivo.** 28 voces naturales (inglés americano y británico) y 3 voces rápidas para ordenadores antiguos.
- **Pronunciaciones.** Enséñale cómo decir un nombre o un término escribiéndolo como suena («Siobhan» como «shiv awn»). La lista se aplica a todos los documentos, voces y exportaciones de audio de la aplicación web.
- **Velocidad de 0,5x a 3x.** El tono se mantiene natural.
- **Ajustes de lectura.** Fuente, tamaño e interlineado de lectura, incluida la fuente OpenDyslexic. Temas claro y oscuro.
- **Recuerda dónde te quedaste.** Cada documento se abre por donde lo dejaste.
- **Exportación de audio.** Guarda un documento como archivo de audio (.m4a, o .wav cuando el navegador no puede codificar AAC).
- **Teclado y teclas multimedia.** Atajos de teclado, teclas multimedia y controles en la pantalla de bloqueo. Se puede instalar como aplicación.

## Comparación

La columna de Speechify sale de su [página de precios](https://speechify.com/pricing/), consultada el 30 de octubre de 2026. La de NaturalReader sale de su [centro de ayuda](https://help.naturalreaders.com/en/articles/8854700-plans-pricing-personal-version), consultado el 30 de noviembre de 2026; sus precios difieren entre sus propias páginas, así que compruébalos antes de decidir.

| | Narrata | Speechify | NaturalReader |
| --- | --- | --- | --- |
| Precio | Gratis | Plan gratuito; Premium $139 al año o $29 al mes | Plan gratuito con límites diarios en sus mejores voces; planes de pago |
| Voces | 28 naturales y 3 rápidas, solo en inglés | Gratis: 10 voces «robotic sounding». Premium: más de 1000 voces naturales, más de 60 idiomas | Voces gratuitas, con voces premium en los planes de pago |
| Velocidad | Hasta 3x | Hasta 1,5x gratis, 5x con Premium | No comprobado |
| Funciona sin conexión | Sí, tras una descarga única de la voz | No comprobado | No comprobado |
| Tu texto sale del dispositivo | No | No comprobado | No comprobado |
| Dónde funciona | Aplicación web, extensión de Chrome (por ahora se carga sin empaquetar) | iPhone, iPad, Android, Mac, Windows, web, extensiones de Chrome y Edge | Web, aplicaciones móviles, extensión de Chrome |
| Resúmenes y chat con IA | No | Premium | No comprobado |
| Código fuente | Abierto, MIT | Cerrado | Cerrado |

Speechify cubre muchos más idiomas y dispositivos. Narrata solo lee en inglés y funciona en un ordenador, pero es gratis y tus documentos se quedan en ese ordenador.

## Voces y licencias

Antes de descargar nada, Narrata te pregunta qué voz quieres:

![The first-run voice choice: natural voice, 178 MB, or fast voice, 64 MB, with a speed test recommendation](docs/readme/voice-choice.png)

| | Voz natural | Voz rápida |
| --- | --- | --- |
| Modelo | [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M) | [Piper](https://github.com/rhasspy/piper) (Kristin, John, Cori) |
| Descarga | 178 MB (326 MB para ejecutarla en la tarjeta gráfica) | 64 MB |
| Sonido | Cercano al de un lector humano | Claro, pero más sintético |
| Requisitos | Un ordenador de los últimos años | Funciona en casi cualquier ordenador |

Te sugiere una según un vistazo rápido a tu ordenador: el número de núcleos, la memoria que informa el navegador, si WebGPU está disponible y una prueba de velocidad de WebAssembly de 0,2 segundos. La prueba de velocidad está calibrada con mediciones de la voz natural en un portátil Apple M5 y en el mismo portátil ralentizado por el sistema operativo a unas 2, 4 y 7 veces menos de velocidad (`scripts/bench/device-check.mjs`). Es una estimación, y puedes cambiar de voz en cualquier momento desde el menú de voces. Si eliges la voz rápida, solo se descarga esa voz; la voz natural se descarga únicamente si la usas más adelante.

Si la voz natural resulta demasiado lenta mientras lees, Narrata te ofrece una sola vez cambiar a la voz rápida.

| Voz | Licencia | Notas |
| --- | --- | --- |
| Kokoro-82M, 28 voces en inglés | Apache-2.0 | Se usa la [exportación ONNX con marcas de tiempo por palabra](https://huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX-timestamped), descargada en tiempo de ejecución. |
| Piper Kristin y Cori | MIT | Entrenadas desde cero por Bryce Beattie con grabaciones de [LibriVox](https://librivox.org/) de dominio público. |
| Piper John | MIT | Ajustada a partir de Kristin, también con grabaciones de LibriVox de dominio público. |

La mayoría de las demás voces de Piper están ajustadas a partir de la voz «lessac», cuyas grabaciones tienen una licencia solo para investigación no comercial, así que no se ofrecen. Piper normalmente necesita eSpeak NG (GPL) para convertir el texto en fonemas; Narrata usa su propio fonemizador (un port a TypeScript de misaki), así que no incluye código ni datos de eSpeak. Narrata en sí es MIT; consulta [NOTICE](NOTICE) para ver todo lo que incluye.

## Privacidad

Todo funciona en tu navegador. La aplicación descarga de Hugging Face la voz que elijas la primera vez (y la otra voz solo si la eliges más adelante). Mientras está abierta, también consulta en el sitio desde el que se cargó si hay una versión más reciente (un pequeño archivo `version.json`) y te ofrece recargar cuando la hay. Aparte de eso, no hace peticiones de red por su cuenta: sin analítica, sin servidor, sin cuenta. Tus documentos, posiciones de lectura, ajustes y lista de pronunciaciones se quedan en el almacenamiento del navegador (IndexedDB, local storage y Origin Private File System) y nunca se suben. Borrar los datos del sitio en tu navegador, o usar **Remove voice data** en More, About and storage, los elimina.

## Extensión de Chrome

La extensión lee las páginas web donde están, resalta en la página la palabra que se pronuncia y sombrea la frase. Usa las mismas voces que la aplicación web, ejecutadas dentro de la extensión.

![Reading an article with the extension: the current word and sentence are highlighted on the page, with the floating player in the corner](docs/screenshots/ext-reading.png)

Todavía no está en Chrome Web Store. Para instalarla:

1. Descarga `narrata-extension-<version>.zip` de la [última versión publicada](https://github.com/Kernel-Hunter/narrata/releases/latest) y descomprímelo en una carpeta que vayas a conservar.
2. Abre `chrome://extensions`, activa **Developer mode**, haz clic en **Load unpacked** y elige esa carpeta.
3. En un artículo, haz clic en el botón de Narrata y elige **Read this page**, o pulsa Alt+Shift+R. La primera vez, el reproductor te pregunta qué voz descargar.

Si prefieres compilarla tú, instala [Node.js](https://nodejs.org/) 22 o posterior y [pnpm](https://pnpm.io/installation), ejecuta `pnpm install` y después `pnpm build:ext` en esta carpeta, y carga la carpeta `dist-ext`.

**Actualización.** Chrome no actualiza las extensiones cargadas de esta forma. Cuando hay una versión nueva, la ventana emergente de Narrata te lo indica. Para actualizar:

1. Descarga el zip nuevo desde la página de la versión.
2. Descomprímelo y copia sus archivos sobre tu carpeta de Narrata.
3. En `chrome://extensions`, haz clic en el botón de recargar de Narrata.

Usa siempre la misma carpeta. Chrome asocia una extensión sin empaquetar a su carpeta, así que cargar otra distinta, o quitar la extensión, empieza de cero y pierdes tus ajustes y la voz descargada.

Qué hace:

- **Read this page** encuentra el artículo (con Readability, sobre una copia de la página) y lo lee. La página en sí no se modifica: el resaltado se dibuja con la CSS Custom Highlight API.
- **Read selection** (Alt+Shift+S, o clic derecho) lee solo el texto seleccionado. **Start reading from here** (clic derecho) empieza en ese párrafo.
- Haz clic en una palabra de la página para saltar a ella. La página se desplaza siguiendo la voz; si te desplazas tú, deja de seguirla hasta que pulses **Back to current**.
- El reproductor flotante tiene reproducir y pausar, frase anterior y siguiente, velocidad y voz. Alt+Shift+P reproduce o pausa desde cualquier sitio. Los atajos se pueden cambiar en `chrome://extensions/shortcuts`.
- Chrome no permite que las extensiones lean sus propias páginas, Chrome Web Store ni los PDF abiertos en su visor de PDF integrado. Para PDF y EPUB, usa la aplicación web.

| Permiso | Para qué |
| --- | --- |
| `activeTab` | Leer la página en la que estás, solo después de que pulses el botón, uses un atajo o el menú de clic derecho. |
| `scripting` | Añadir el reproductor y el resaltado a esa página. |
| `offscreen` | Ejecutar el modelo de voz y reproducir el audio en una página oculta de la extensión. |
| `storage` | Recordar tu velocidad, voz y modelo elegidos. |
| `contextMenus` | Las entradas del menú de clic derecho. |

No hay permisos de host. La política de seguridad de contenido de la extensión solo permite conexiones de red a Hugging Face, para descargar la voz, y a `api.github.com`, donde la ventana emergente comprueba como máximo una vez al día si hay una versión nueva. La petición no envía nada sobre lo que lees.

## Compatibilidad con navegadores

Lo que se comprobó para esta versión (30 de octubre de 2026, macOS 27 en un portátil Apple M5) y cómo:

| Navegador | Resultado |
| --- | --- |
| Chrome for Testing 156 (Playwright) | Funciona. En la extensión, la voz natural se ejecutó en la tarjeta gráfica a 6,1x tiempo real. |
| Chromium 152 (un navegador integrado basado en Electron) | Funciona. El service worker hizo que la página tuviera aislamiento de origen cruzado (4 hilos); se detectó WebGPU. |
| Safari 27 | Desconocido. No se probó: automatizarlo requiere cambiar un ajuste de Safari. |
| Firefox, Edge, Chrome en Windows, Linux o Android | Desconocido. No se probaron para esta versión. Edge usa el mismo motor que Chrome. |

Si pruebas alguno de los navegadores sin probar, una incidencia en la que cuentes si funcionó (y qué voz y dispositivo muestra el cuadro About) ayuda.

Narrata necesita WebAssembly con SIMD. Usar varios hilos del procesador requiere aislamiento de origen cruzado, que el service worker de la aplicación proporciona en cualquier alojamiento estático, así que no tienes que configurarlo.

## Ordenadores lentos

La velocidad de la voz natural depende del ordenador. En un portátil Apple M5 genera unos 7 segundos de voz por segundo en la tarjeta gráfica, y de 2 a 2,5 segundos por segundo en el procesador con 4 hilos. Por debajo de aproximadamente 1x tiempo real, la voz natural no puede seguir el ritmo de la reproducción por mucho audio que se almacene en el búfer, y ahí es donde ayuda la voz rápida. La tabla con las mediciones en ordenadores lentos emulados está en el [README.md](README.md#slower-computers) en inglés.

Qué hace el reproductor en un ordenador lento:

- Si la generación es algo más rápida que la reproducción, los primeros fragmentos se mantienen cortos para ganar ventaja.
- Si es más lenta, el reproductor espera hasta tener audio suficiente para reproducir sin parar hasta el final del siguiente minuto (10 segundos como máximo) y muestra «Preparing audio» con una estimación.
- Chrome ralentiza las pestañas ocultas. Cuando la reproducción está esperando audio en una pestaña oculta, o mientras se exporta, el reproductor emite un tono muy por debajo del umbral auditivo (20 Hz a -60 dB) para que la generación mantenga toda su velocidad.

## Contribuir

Los informes de errores, las correcciones y las pequeñas mejoras son bienvenidos. Consulta [CONTRIBUTING.md](CONTRIBUTING.md) para enviar un cambio y [SECURITY.md](SECURITY.md) para informar de un problema de seguridad. Las traducciones de este README son bienvenidas, y también las correcciones de hablantes nativos; envíalas como pull request. El README en inglés es el texto de referencia.

## Licencia

MIT. Consulta [LICENSE](LICENSE) y, para el trabajo de terceros incluido, [NOTICE](NOTICE).
