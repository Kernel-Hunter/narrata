[English](README.md) | [简体中文](README.zh-CN.md) | [日本語](README.ja.md) | [한국어](README.ko.md) | [Español](README.es.md) | [Português (Brasil)](README.pt-BR.md) | [Русский](README.ru.md) | **Deutsch** | [Français](README.fr.md) | [العربية](README.ar.md)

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
  <a href="#chrome-erweiterung">Chrome-Erweiterung</a> ·
  <a href="#stimmen-und-lizenzen">Stimmen</a> ·
  <a href="#datenschutz">Datenschutz</a>
</p>

> Gekürzte Übersetzung. Die vollständige und maßgebliche Fassung ist die englische [README.md](README.md). Dort stehen auch die hier nicht übersetzten Abschnitte „How it works“, „Development“ und „Credits“.

**Narrata** liest PDFs, EPUBs, Webseiten und eigene Texte laut vor und hebt jedes Wort hervor, während es gesprochen wird. Es liest nur Englisch: Die Stimmen sind amerikanisches und britisches Englisch. Die Stimme läuft auf deinem Computer, im Browser: Nichts, was du liest, wird hochgeladen, du brauchst kein Konto, und nach einem einmaligen Download funktioniert es offline. Es ist eine kostenlose Open-Source-Alternative (MIT) zu Speechify, mit einer Web-App und einer Chrome-Erweiterung, die die Seite vorliest, auf der du gerade bist.

![Narrata reading a PDF aloud, with the spoken word highlighted on the page](docs/demo.gif)

<p align="center"><sub>Ein PDF, vorgelesen mit der natürlichen Stimme. Die Hervorhebung folgt der Stimme Wort für Wort.</sub></p>

## Erste Schritte

**Web-App:** Öffne [kernel-hunter.github.io/narrata](https://kernel-hunter.github.io/narrata/). Wähle eine Stimme und probiere dann das Beispiel aus, öffne eine Datei oder füge Text ein. Es muss nichts installiert werden, der Browser kann die App aber als App installieren.

**Chrome-Erweiterung:** Noch nicht im Chrome Web Store. [Lade sie aus den Releases herunter und lade sie in Chrome](#chrome-erweiterung), das sind nur ein paar Schritte.

<details>
<summary>Aus dem Quellcode starten</summary>

Erfordert Node.js 22 oder neuer und pnpm.

```sh
pnpm install
pnpm dev
```

Öffne dann http://localhost:5330. Die übrigen Befehle stehen unter [Development](README.md#development) in der englischen README.

</details>

## Funktionen

- **Wörter hervorheben.** Das gerade gelesene Wort wird hervorgehoben, und die Seite scrollt mit. Ein Klick auf ein beliebiges Wort startet das Vorlesen ab dort.
- **PDFs, EPUBs und Webseiten.** PDFs (auf der Originalseite oder als umgebrochener Text), EPUB-Bücher, gespeicherte Webseiten, Markdown- und Textdateien oder eingefügter Text.
- **Stimmen, die auf deinem Gerät laufen.** 28 natürliche Stimmen (amerikanisches und britisches Englisch) und 3 schnelle Stimmen für ältere Computer.
- **Aussprache.** Bring ihm bei, wie ein Name oder ein Begriff klingt, indem du ihn so schreibst, wie er gesprochen wird („Siobhan“ als „shiv awn“). Die Liste gilt in der Web-App für alle Dokumente, Stimmen und Audio-Exporte.
- **Tempo von 0,5x bis 3x.** Die Tonhöhe bleibt natürlich.
- **Leseeinstellungen.** Lesefont, Größe und Zeilenabstand, einschließlich der Schrift OpenDyslexic. Helles und dunkles Design.
- **Merkt sich deine Stelle.** Jedes Dokument öffnet sich dort, wo du aufgehört hast.
- **Audio-Export.** Speichert ein Dokument als Audiodatei (.m4a, oder .wav, wenn der Browser kein AAC kodieren kann).
- **Tastatur und Medientasten.** Tastenkürzel, Medientasten und Steuerung auf dem Sperrbildschirm. Lässt sich als App installieren.

## Vergleich

Die Spalte zu Speechify stammt von dessen [Preisseite](https://speechify.com/pricing/), geprüft am 30. Oktober 2026. Die Spalte zu NaturalReader stammt aus dessen [Hilfecenter](https://help.naturalreaders.com/en/articles/8854700-plans-pricing-personal-version), geprüft am 30. November 2026; die Preise weichen zwischen seinen eigenen Seiten voneinander ab, prüfe sie also, bevor du dich entscheidest.

| | Narrata | Speechify | NaturalReader |
| --- | --- | --- | --- |
| Preis | Kostenlos | Kostenloser Tarif; Premium $139 im Jahr oder $29 im Monat | Kostenloser Tarif mit Tageslimits für die besseren Stimmen; kostenpflichtige Tarife |
| Stimmen | 28 natürliche und 3 schnelle, nur Englisch | Kostenlos: 10 „robotic sounding“-Stimmen. Premium: über 1000 natürliche Stimmen, über 60 Sprachen | Kostenlose Stimmen, Premium-Stimmen in den kostenpflichtigen Tarifen |
| Tempo | Bis 3x | Bis 1,5x kostenlos, 5x mit Premium | Nicht geprüft |
| Funktioniert offline | Ja, nach einem einmaligen Download der Stimme | Nicht geprüft | Nicht geprüft |
| Dein Text verlässt das Gerät | Nein | Nicht geprüft | Nicht geprüft |
| Wo es läuft | Web-App, Chrome-Erweiterung (vorerst als entpackte Erweiterung) | iPhone, iPad, Android, Mac, Windows, Web, Chrome- und Edge-Erweiterungen | Web, Mobil-Apps, Chrome-Erweiterung |
| KI-Zusammenfassungen und Chat | Nein | Premium | Nicht geprüft |
| Quellcode | Offen, MIT | Geschlossen | Geschlossen |

Speechify deckt weit mehr Sprachen und Geräte ab. Narrata liest nur Englisch und läuft auf einem Computer, ist dafür aber kostenlos, und deine Dokumente bleiben auf diesem Computer.

## Stimmen und Lizenzen

Bevor etwas heruntergeladen wird, fragt Narrata, welche Stimme du möchtest:

![The first-run voice choice: natural voice, 178 MB, or fast voice, 64 MB, with a speed test recommendation](docs/readme/voice-choice.png)

| | Natürliche Stimme | Schnelle Stimme |
| --- | --- | --- |
| Modell | [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M) | [Piper](https://github.com/rhasspy/piper) (Kristin, John, Cori) |
| Download | 178 MB (326 MB, um sie auf dem Grafikchip auszuführen) | 64 MB |
| Klang | Nah an einem menschlichen Sprecher | Klar, aber synthetischer |
| Voraussetzung | Ein Computer der letzten Jahre | Läuft auf fast jedem Computer |

Narrata schlägt anhand eines kurzen Blicks auf deinen Computer eine Stimme vor: Anzahl der Kerne, der vom Browser gemeldete Arbeitsspeicher, ob WebGPU verfügbar ist, und ein WebAssembly-Geschwindigkeitstest von 0,2 Sekunden. Der Geschwindigkeitstest ist anhand von Messungen der natürlichen Stimme kalibriert, auf einem Apple-M5-Laptop und auf demselben Laptop, vom Betriebssystem auf etwa das Zwei-, Vier- und Siebenfache gebremst (`scripts/bench/device-check.mjs`). Das ist eine Schätzung, und du kannst die Stimme jederzeit im Stimmenmenü wechseln. Wählst du die schnelle Stimme, wird nur sie heruntergeladen; die natürliche Stimme wird erst geladen, wenn du sie später benutzt.

Falls die natürliche Stimme beim Lesen zu langsam ist, bietet Narrata einmalig an, zur schnellen Stimme zu wechseln.

| Stimme | Lizenz | Hinweise |
| --- | --- | --- |
| Kokoro-82M, 28 englische Stimmen | Apache-2.0 | Läuft mit dem [ONNX-Export mit Wort-Zeitstempeln](https://huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX-timestamped), der zur Laufzeit heruntergeladen wird. |
| Piper Kristin und Cori | MIT | Von Bryce Beattie von Grund auf trainiert, auf gemeinfreien Aufnahmen von [LibriVox](https://librivox.org/). |
| Piper John | MIT | Aus Kristin feinabgestimmt, ebenfalls mit gemeinfreien LibriVox-Aufnahmen. |

Die meisten anderen Piper-Stimmen sind aus der Stimme „lessac“ feinabgestimmt, deren Aufnahmen nur für nichtkommerzielle Forschung lizenziert sind, deshalb werden sie nicht angeboten. Piper braucht normalerweise eSpeak NG (GPL), um Text in Phoneme umzuwandeln; Narrata verwendet einen eigenen Phonemisierer (eine TypeScript-Portierung von misaki), daher ist kein eSpeak-Code und sind keine eSpeak-Daten enthalten. Narrata selbst steht unter der MIT-Lizenz; alles, was enthalten ist, steht in [NOTICE](NOTICE).

## Datenschutz

Alles läuft in deinem Browser. Die App lädt die Stimme, die du wählst, beim ersten Mal von Hugging Face herunter (die andere Stimme nur, wenn du sie später wählst). Solange sie geöffnet ist, prüft sie außerdem auf der Seite, von der sie geladen wurde, ob es eine neuere Version gibt (eine kleine Datei `version.json`), und bietet ein Neuladen an, wenn ja. Darüber hinaus stellt sie keine eigenen Netzwerkanfragen: keine Analyse, kein Server, kein Konto. Deine Dokumente, Leseposition, Einstellungen und Aussprachelisten bleiben im Speicher des Browsers (IndexedDB, Local Storage und Origin Private File System) und werden nie hochgeladen. Wenn du die Websitedaten im Browser löschst oder unter More, About and storage **Remove voice data** wählst, werden sie gelöscht.

## Chrome-Erweiterung

Die Erweiterung liest Webseiten dort, wo sie sind, hebt das gesprochene Wort auf der Seite hervor und färbt den Satz ein. Sie nutzt dieselben Stimmen wie die Web-App und führt sie in der Erweiterung aus.

![Reading an article with the extension: the current word and sentence are highlighted on the page, with the floating player in the corner](docs/screenshots/ext-reading.png)

Sie ist noch nicht im Chrome Web Store. So installierst du sie:

1. Lade `narrata-extension-<version>.zip` vom [neuesten Release](https://github.com/Kernel-Hunter/narrata/releases/latest) herunter und entpacke es in einen Ordner, den du behalten wirst.
2. Öffne `chrome://extensions`, schalte **Developer mode** ein, klicke auf **Load unpacked** und wähle diesen Ordner.
3. Klicke auf einem Artikel auf die Narrata-Schaltfläche und wähle **Read this page**, oder drücke Alt+Shift+R. Beim ersten Mal fragt der Player, welche Stimme heruntergeladen werden soll.

Wenn du sie lieber selbst baust, installiere [Node.js](https://nodejs.org/) 22 oder neuer und [pnpm](https://pnpm.io/installation), führe in diesem Ordner `pnpm install` und dann `pnpm build:ext` aus und lade den Ordner `dist-ext`.

**Aktualisieren.** Chrome aktualisiert auf diese Weise geladene Erweiterungen nicht. Wenn es eine neue Version gibt, weist das Narrata-Popup darauf hin. So aktualisierst du:

1. Lade das neue zip von der Release-Seite herunter.
2. Entpacke es und kopiere die Dateien über deinen Narrata-Ordner.
3. Klicke in `chrome://extensions` bei Narrata auf die Schaltfläche zum Neuladen.

Behalte denselben Ordner. Chrome bindet eine entpackte Erweiterung an ihren Ordner. Lädst du einen anderen oder entfernst du die Erweiterung, beginnst du ohne deine Einstellungen und die heruntergeladene Stimme von vorn.

Was sie kann:

- **Read this page** findet den Artikel (mit Readability, auf einer Kopie der Seite) und liest ihn vor. Die Seite selbst wird nicht verändert: Die Hervorhebung wird mit der CSS Custom Highlight API gezeichnet.
- **Read selection** (Alt+Shift+S oder Rechtsklick) liest nur den markierten Text. **Start reading from here** (Rechtsklick) beginnt bei diesem Absatz.
- Klicke auf ein Wort auf der Seite, um dorthin zu springen. Die Seite scrollt der Stimme nach; scrollst du selbst, folgt sie nicht mehr, bis du **Back to current** drückst.
- Der schwebende Player hat Wiedergabe und Pause, vorigen und nächsten Satz, Tempo und Stimme. Alt+Shift+P startet oder pausiert von überall. Die Tastenkürzel lassen sich unter `chrome://extensions/shortcuts` ändern.
- Chrome erlaubt Erweiterungen nicht, seine eigenen Seiten, den Web Store oder PDFs im eingebauten PDF-Viewer zu lesen. Für PDFs und EPUBs nimmst du die Web-App.

| Berechtigung | Wofür |
| --- | --- |
| `activeTab` | Die Seite lesen, auf der du bist, und zwar nur, nachdem du auf die Schaltfläche geklickt, ein Tastenkürzel benutzt oder das Rechtsklickmenü geöffnet hast. |
| `scripting` | Den Player und die Hervorhebung auf dieser Seite hinzufügen. |
| `offscreen` | Das Stimmmodell ausführen und das Audio auf einer versteckten Seite der Erweiterung abspielen. |
| `storage` | Dein Tempo, deine Stimme und deine Modellwahl merken. |
| `contextMenus` | Die Einträge im Rechtsklickmenü. |

Es gibt keine Host-Berechtigungen. Die Content Security Policy der Erweiterung erlaubt Netzwerkverbindungen nur zu Hugging Face, für den Download der Stimme, und zu `api.github.com`, wo das Popup höchstens einmal am Tag nach einem neueren Release sucht. Die Anfrage sendet nichts darüber, was du liest.

## Browser-Unterstützung

Was für dieses Release geprüft wurde (30. Oktober 2026, macOS 27 auf einem Apple-M5-Laptop) und wie:

| Browser | Ergebnis |
| --- | --- |
| Chrome for Testing 156 (Playwright) | Funktioniert. In der Erweiterung lief die natürliche Stimme auf dem Grafikchip mit 6,1-facher Echtzeit. |
| Chromium 152 (ein eingebetteter Browser auf Electron-Basis) | Funktioniert. Der Service Worker hat die Seite Cross-Origin-isoliert (4 Threads); WebGPU wurde erkannt. |
| Safari 27 | Unbekannt. Nicht getestet: Zum Automatisieren muss eine Safari-Einstellung geändert werden. |
| Firefox, Edge, Chrome unter Windows, Linux oder Android | Unbekannt. Für dieses Release nicht getestet. Edge verwendet dieselbe Engine wie Chrome. |

Wenn du einen der ungetesteten Browser ausprobierst, hilft ein Issue, in dem steht, ob es funktioniert hat (und welche Stimme und welches Gerät der Dialog About anzeigt).

Narrata braucht WebAssembly mit SIMD. Mehrere Prozessor-Threads erfordern Cross-Origin-Isolation, die der Service Worker der App auf jedem statischen Hosting bereitstellt, du musst also nichts einrichten.

## Langsamere Computer

Wie schnell die natürliche Stimme läuft, hängt vom Computer ab. Auf einem Apple-M5-Laptop erzeugt sie auf dem Grafikchip etwa 7 Sekunden Sprache pro Sekunde und auf dem Prozessor mit 4 Threads 2 bis 2,5 Sekunden pro Sekunde. Unterhalb von etwa 1x Echtzeit kommt die natürliche Stimme der Wiedergabe nicht hinterher, egal wie viel Audio gepuffert ist, und genau dann hilft die schnelle Stimme. Die Tabelle mit den Messungen auf emulierten langsameren Computern steht in der englischen [README.md](README.md#slower-computers).

Was der Player auf einem langsamen Computer tut:

- Ist die Erzeugung etwas schneller als die Wiedergabe, bleiben die ersten Abschnitte kurz, um einen Vorsprung aufzubauen.
- Ist sie langsamer, wartet der Player, bis genug Audio vorhanden ist, um ohne Unterbrechung bis zum Ende der nächsten Minute zu spielen (höchstens 10 Sekunden), und zeigt „Preparing audio“ mit einer Schätzung an.
- Chrome bremst versteckte Tabs. Wartet die Wiedergabe in einem versteckten Tab auf Audio oder wird exportiert, spielt der Player einen Ton weit unterhalb der Hörschwelle (20 Hz bei -60 dB), damit die Erzeugung ihre volle Geschwindigkeit behält.

## Mitmachen

Fehlerberichte, Korrekturen und kleine Verbesserungen sind willkommen. Wie du eine Änderung einreichst, steht in [CONTRIBUTING.md](CONTRIBUTING.md), und ein Sicherheitsproblem meldest du gemäß [SECURITY.md](SECURITY.md). Übersetzungen dieser README sind willkommen, ebenso Korrekturen von Muttersprachlern; schicke sie als Pull Request. Die englische README ist die maßgebliche Quelle.

## Lizenz

MIT. Siehe [LICENSE](LICENSE) und, für enthaltene Arbeiten Dritter, [NOTICE](NOTICE).
