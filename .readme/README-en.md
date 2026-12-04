<!--suppress HtmlDeprecatedAttribute, HttpUrlsUsage -->

<div align="center">
  <p>
    <picture>
      <source srcset="https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/app/src/main/res/mipmap-night/ic_launcher.png?raw=true" media="(prefers-color-scheme: dark)" />
      <img src="https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/app/src/main/res/mipmap/ic_launcher.png?raw=true" alt="autojs6-plugin-ace-editor-ic-launcher" border="0" width="128" />
    </picture>
  </p>

  <p>Embedded Ace code editor with language services</p>

  <p>
    <a href="https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/releases"><img alt="GitHub release (latest by date)" src="https://img.shields.io/github/v/release/SuperMonster003/AutoJs6-Plugin-Ace-Editor?label=Release"/></a>
    <a href="https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/issues"><img alt="GitHub closed issues" src="https://img.shields.io/github/issues/SuperMonster003/AutoJs6-Plugin-Ace-Editor?color=A24232&label=Issues"/></a>
    <a href="https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/LICENSE"><img alt="GitHub License" src="https://img.shields.io/github/license/SuperMonster003/AutoJs6-Plugin-Ace-Editor?color=534BAE&label=License"/></a>
  </p>
</div>

******

### Languages

******

The current README.md supports the following languages:

- [简体中文 [zh-Hans]](https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/.readme/README-zh-Hans.md)
- [繁體中文 (香港) [zh-Hant-HK]](https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/.readme/README-zh-Hant-HK.md)
- [繁體中文 (台灣) [zh-Hant-TW]](https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/.readme/README-zh-Hant-TW.md)
- English [en] # current
- [Français [fr]](https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/.readme/README-fr.md)
- [Español [es]](https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/.readme/README-es.md)
- [日本語 [ja]](https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/.readme/README-ja.md)
- [한국어 [ko]](https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/.readme/README-ko.md)
- [Русский [ru]](https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/.readme/README-ru.md)
- [العربية [ar]](https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/.readme/README-ar.md)

******

### Introduction

******

The AutoJs6 Ace Editor Plugin separates the Ace WebView runtime, JavaScript bridge, input method adaptation, built-in language services, and editor assets from the host APK. It is installed as a regular Android APK and runs inside the AutoJs6 process through the typed Editor API.

******

### Features

******

- Provides plugin ID `ace-editor`, engine `editor`, and variant `ace`, with discovery through `org.autojs.plugin.INFO` and `org.autojs.plugin.EDITOR`.
- Uses Editor API contract 7 and requires AutoJs6 build 5352 or later and Android API 24 or later.
- Supports text editing, undo/redo, search and replace, regex and whole-word search, cursor and selection navigation, line operations, breakpoints, comment toggling, and code formatting (JavaScript, TypeScript, JSON, HTML, XML, SVG and CSS).
- The editor supports Edit > Folding > Unfold all / Fold all for every code block, including nested folds and read-only documents, while preserving text, selection and undo history.
- A long press on a line number (with a mouse, a right-click) opens the breakpoint menu of AutoJs6 to add a breakpoint, a conditional breakpoint or a logpoint, or to edit, enable/disable or remove an existing one; requires AutoJs6 6.8.1, on earlier versions a long press on a line number does nothing.
- Built on Ace 1.44.0; touch gestures such as tapping, selecting words by double tap or long press, dragging the cursor and selection handles, fling scrolling, pinch zoom and the drag magnifier come from the plugin's own mobile overlay.
- The host's code editor settings can toggle vector gutter icons, active indent guide highlighting, the editor scrollbars and their auto hide, whitespace in selection, the drag magnifier, symbol occurrence highlighting and the inline completion preview; the magnifier and the inline preview are off by default, and hosts without these settings use the defaults.
- Includes JavaScript/TypeScript language services and AutoJs6 type declarations with completion, hover, diagnostics, and signature help; JSON files receive syntax diagnostics.
- Adds bundled Python 3.12 semantic analysis through a lazy Pyright 1.1.413 WebWorker: type-aware completion, hover, signature help, diagnostics, and definition; unsupported older WebViews silently retain P2.
- Adds fully offline Lua semantics through an on-device LuaLS 3.18.2 companion process: completion, hover, signature help, diagnostics, and definition default on for arm64-v8a, armeabi-v7a, and x86_64; unsupported ABIs and runtime failures silently retain P2.
- Supports CRLF preservation, incremental text synchronization, chunked loading for large text, a lightweight mode for very long lines, IME adaptation, runtime health monitoring, and host native editor fallback notifications.
- Provides themes and display settings plus font management with signed catalog verification, SHA-256/WOFF2 validation, download, caching, installation, and removal.
- Localizes plugin metadata, README, and changelog content for Spanish, French, Russian, Arabic, Japanese, Korean, English, Simplified Chinese, Hong Kong Traditional Chinese, and Taiwan Traditional Chinese.
- Choose the APK for your device ABI, or use the universal APK. Lua semantic analysis is available on arm64-v8a, armeabi-v7a and x86_64; x86 retains the editor and static completion.

******

### Programming Language Support

******

The table below describes the currently bundled language capabilities. Semantic support includes type-aware completion, type diagnostics, hover, and signature help:

| Language | Syntax highlighting | Keyword completion | Snippets | Local completion | Semantic support |
|---|---:|---:|---:|---:|---:|
| JavaScript | Yes | Yes | Yes | Yes | Yes |
| JSX | Yes | No | No | Yes | Yes |
| TypeScript | Yes | Yes | Yes | Yes | Yes |
| TSX | Yes | Yes | Yes | Yes | Yes |
| JSON | Yes | No | No | No | Syntax diagnostics only |
| Python | Yes | Yes | Yes | Yes | Yes |
| Lua | Yes | Yes | Yes | Yes | Yes |
| Java | Yes | Yes | Yes | Yes | Single-file diagnostics |
| Kotlin | Yes | Yes | Yes | P2+ | No |
| HTML | Yes | Yes | Yes | No | No |
| XML / SVG | Yes | No | No | No | No |
| CSS | Yes | Yes | Yes | No | No |

Python defaults to an offline Pyright 1.1.413 Worker with Python 3.12 standard-library stubs and falls back silently to P2 on an incompatible old WebView or runtime failure. Lua defaults to an offline LuaLS 3.18.2 companion process on arm64-v8a, armeabi-v7a, and x86_64 and falls back silently to P2 when its native runtime is unavailable or fails. Java combines isolated P2 standard-library and current-document completion with ECJ single-file diagnostics. Kotlin provides P2+ completion without a semantic provider. The `class` syntax of Rhino scripts, including classes that extend Java classes, needs AutoJs6 6.8.0 or later to run. Async functions, async generators and `for await` have the same requirement. HTML, XML (including SVG) and CSS get syntax highlighting and the completions of the Ace modes themselves (tag and attribute names in HTML, property names in CSS) and the Ace snippets of HTML and CSS; scripts inside HTML are colored as JavaScript but get no JavaScript completion or diagnostics.

AutoJs6 Code editor settings expose this same nine-mode matrix. The global LSP switch gates every semantic service, with per-language switches for TypeScript/JavaScript, Python, Lua, and Java; Kotlin remains visible but unavailable. The file-type list is evaluated first: removing a recognized suffix disables semantics for it, while adding a custom suffix only admits the file to the LSP path and does not classify it as another language or create a semantic provider.

******

### Build

******

Use the included Gradle Wrapper with JDK 17 or later and Android SDK 37:

```powershell
.\gradlew.bat :app:testDebugUnitTest :app:assembleDebug
```

Release build:

```powershell
.\gradlew.bat :app:assembleRelease
```

After changing the Ace assets, the mobile overlay or the bridge scripts, run these checks:

```powershell
.\gradlew.bat :app:verifyAutoJs6AceAssets :app:verifyAutoJs6AceMobileOverlay :app:verifyAutoJs6AceBridge :app:typecheckAutoJs6AceBridge
```

They compare the bundled Ace 1.44.0 files with the lock manifest (official files must stay unmodified), replay recorded touch scenarios against the mobile overlay, run the editor page and bridge tests in a pinned jsdom, and type check the bridge scripts against Ace's declarations. All of them are part of `check` and need Node.js.

Build parameters and the version come from `version.properties`; the current minimum SDK is 24 and target SDK is 37.

After updating or adding `autojs6/types/**/*.d.ts`, run this task directly:

```powershell
.\gradlew.bat :app:generateAutoJs6LspDeclarations
```

The task validates declaration references and TypeScript 6 syntax, then generates the `core`, `android`, `libraries`, `resources`, and `main-app` LSP assets and their manifest. `assemble` and `mergeAssets` already depend on it, so normal builds require no extra step; external scripts can also invoke it directly. Generated files are written only to `app/build/generated/aceLspAssets` and never overwrite or delete the complete source declarations under `src/main/assets`. If Node is not in `PATH`, pass `-Pautojs6.nodeExecutable=<node-path>`.

After changing the curated Python, Lua, Java, or Kotlin static-index source in `tools/ace-lsp/generate-language-indices.mjs`, regenerate the committed assets with this task:

```powershell
.\gradlew.bat :app:generateAutoJs6LanguageIndices
```

The generator pins each language baseline and emits deterministic per-language assets under `autojs6/indices`; the editor loads only the active language on first use. `verifyAutoJs6LanguageIndices` detects stale generated files and is part of the normal verification chain.

After changing the pinned Pyright Worker source, regenerate the committed Python semantic assets explicitly with this task:

```powershell
.\gradlew.bat :app:generateAutoJs6PythonWorker
```

Verify the committed Worker version, typeshed and license hashes, size budget, semantic behavior, fallback, and lifecycle with:

```powershell
.\gradlew.bat :app:verifyAutoJs6PythonWorker
```

Normal APK assembly packages the committed, verified Worker and does not download or regenerate it. The semantic asset set is 4.822 MiB, below the 8 MiB optional-delivery threshold; old WebViews that cannot parse its ES2022 syntax continue with P2 without an error dialog.

After changing the pinned LuaLS source or build lock, rebuild the committed Android runtime explicitly with:

```powershell
.\tools\ace-lsp\build-luals-android.ps1 `
  -NdkRoot <android-sdk>\ndk\29.0.14206865 `
  -OutputRoot build\luals-android\dist
```

Verify the committed LuaLS version, runtime and ELF hashes, license inventory, semantic behavior, ABI fallback, and lifecycle with:

```powershell
.\gradlew.bat :app:verifyAutoJs6LuaLanguageServer
```

Normal APK assembly packages the committed, verified LuaLS distribution and does not download or rebuild it. Its 7.900 MiB payload is below the 8 MiB per-language delivery threshold and supports arm64-v8a, armeabi-v7a, and x86_64; unsupported ABIs continue with P2 without an error dialog.

******

### Installation

******

Install the generated APK after building:

```powershell
adb install -r .\app\build\outputs\apk\debug\autojs6-plugin-ace-editor-v2.51.0-universal.apk
```

Then enable `ace-editor` in the AutoJs6 plugin center, fully exit AutoJs6, and restart it. Restart the host after installing, updating, or rolling back the plugin.

Production installations should use a signature trusted by AutoJs6. In-process plugin code inherits the host process permissions, so do not install APKs from unknown or unaudited sources.

******

### Release History

******

# v2.51.0

###### 2026/12/05

* `Feature` A long press on a line number of the gutter opens the breakpoint menu of AutoJs6, to add a breakpoint, a conditional breakpoint or a logpoint, or to edit, enable/disable or remove an existing one; with a mouse, right-click the line number (requires AutoJs6 6.8.1; on earlier versions a long press on a line number does nothing)
* `Feature` HTML, XML, SVG and CSS files are highlighted as their languages (they were shown as plain text), with code folding, comment toggling and indentation on Enter; scripts and styles inside HTML are colored as JavaScript and CSS; while typing, HTML suggests tag and attribute names and CSS suggests property names, and both offer code snippets (for example table in HTML, bg in CSS); these files get no JavaScript completion or error checking
* `Feature` Declarations and completion of the 3-Paper PDF 1.1.0 methods of pdf (AutoJs6 6.8.1): typing pdf. suggests the methods for reading and filling forms, watermarks, page numbers, headers, footers and stamps, text layers, compression, document information and outlines, and searchable PDFs (forms, fillForm, watermark, stamp, addTextLayer, compress, setInfo, setOutline, makeSearchable) with their Async forms, and the option fields and result types such as PdfFormField; PdfDocument has these methods too; with plugin 1.0.x these methods fail with UNSUPPORTED; the result of outline has the read-only truncated property, true when the outline is larger than one answer of the plugin and only its first entries came back; the results of writing files have warningCodes next to warnings (English notes), a fixed code (Pdf.WarningCode) per note so that scripts can show their own text by code (null with plugin 1.0.x); the Node.js / Bun pdf declarations are synced
* `Feature` Declarations and completion of the 3-Tally Sheet 1.1.0 features of xlsx (AutoJs6 6.8.1): typing xlsx. suggests template filling (fill) and rendering sheets as images (renderImage) with their Async forms, a sheet (Sheet) suggests renderImage and the chart methods (addChart, charts, updateChart, removeChart), Writer suggests addChart, and the option fields and types such as FillOptions, ChartSpec and ChartInfo; the file format Format gains ods; with plugin 1.0.x these calls fail with UNSUPPORTED; dateSystem of SheetFileInfo is now the number 1900 or 1904; the Node.js / Bun xlsx declarations are synced
* `Feature` Declarations and completion of xlsx: the maxScale property of XlsxError (the largest scale that fits when rendering a sheet as an image fails with LIMIT_EXCEEDED beyond the limits of one image) and the format option of fill (the output format, ahead of the extension of the output path); the Node.js / Bun xlsx declarations are synced, their XlsxError also carries cause, sheet and ref (AutoJs6 6.8.1, 3-Tally Sheet 1.1.0)
* `Feature` Declarations and completion of speech: the timestamps option of recognition and listen with the timed words of segments and final events, the autoYield option of wake (yield the microphone while another app records), pause and resume of wake sessions, typing speech.resident. suggests pause, resume and paused, the autoYield of speech.resident.set, the reasons script and app of the paused / resumed events and the error code MICROPHONE_BUSY; the Node.js / Bun speech declarations are synced, without pausing and resuming (Rhino only) (AutoJs6 6.8.1, 3-Macaw Speech 1.7.0)
* `Fix` Issue where the background of the line the debugger stopped at was too bright in dark themes, making the text hard to read
* `Fix` Issue where a breakpoint on the last line could be wrongly added or removed after deleting lines at the end of the document
* `Fix` Issue where the example in the app.intentToShell declaration could not open the AutoJs6 settings page (outdated package and class names) and the type of app.fileProviderAuthority used the old package name
* `Fix` Issue where Beautify code split operators such as ??= and |= (into ?? = and | =) so that the code no longer ran, and changed the indentation of the lines inside template literals (backtick strings); when the result would change the code or have a syntax error, the code now stays as it is and the reason is shown (showing it needs AutoJs6 6.8.1)
* `Fix` Issue where Beautify code removed the indentation of Python, Lua and other files: Beautify code now handles only JavaScript, TypeScript, JSON, HTML, XML, SVG and CSS files and leaves other files unchanged, saying that they cannot be formatted (showing it needs AutoJs6 6.8.1)
* `Fix` Issue where Beautify code indented HTML that leaves out end tags (for example list items written as `<li>` without `</li>`, which HTML allows) deeper and deeper on every following line: the indentation now follows where HTML's rules end these elements, and no end tags are added; when the rules cannot tell (for example an end tag that matches no open element), the indentation stays as before
* `Fix` Issue where plain text files such as .txt (and file types the editor does not know) were sometimes highlighted as JavaScript with JavaScript completions (or, when switching files quickly, as the language of the file opened just before), and a file with a very long line could miss the switch to plain text

# v2.50.0

###### 2026/11/17

* `Feature` Plugin category declarations of settings.categories and settings.export (AutoJs6 6.8.1): the category list includes the discovered official plugins, with kind `'plugin'`, label, available and reason, export accepts category ids made of `plugin:` and a package name, and skipped gains the reason `'unavailable'`, with the Settings.PluginCategoryId, Settings.PluginUnavailableReason types
* `Feature` Optional property reason of the AgentLinkStatus returned by ai.agent.status (AutoJs6 6.8.1), which tells why the connection could not be made when errorCode is `'PLUGIN_UNAVAILABLE'`; includes the AgentUnavailableReason type
* `Feature` Declarations of the global module camera / $camera (AutoJs6 6.8.1, needs the 3-Prism Camera plugin): module methods, the CameraSession, options, frame metadata and CameraError; the image of a frame callback is valid only while the callback runs, call clone to keep it; isAvailable, capabilities, list and requestPermission declare both the callback form and the Promise form of the UI thread; the Node.js / Bun camera declarations are synced
* `Feature` speech declarations add the new API of 3-Macaw Speech 1.6.0 (AutoJs6 6.8.1): engine preloading with prepare, prepareAsync and release, the keepLoaded option of listen / wake, the background option of wake (the session pauses for other microphone sessions) with the paused / resumed events, the resident wake word speech.resident (get, set, enable, disable, enabled, on, off), and the error codes FEATURE_UNAVAILABLE, RESIDENT_UNAVAILABLE and LEASE_NOT_FOUND
* `Feature` Declarations of the global module alarms / $alarms (AutoJs6 6.8.1, needs the 3-Chime Alarm plugin, Rhino only): adding, querying, changing and removing alarms, alarm snapshots with methods, options and repeat rules, events typed by event name (the listener argument of on / once and currentEvent), bound scripts, alarms.ringtones, alarms.system, which needs no plugin, and AlarmError with its hint
* `Feature` The alarms declarations add the timers (alarms.timers) and the stopwatch (alarms.stopwatch) of 3-Chime Alarm 1.1.0 (AutoJs6 6.8.1): typing alarms.timers. or alarms.stopwatch. suggests the methods to start, pause, resume, add or remove time, reset, cancel and record laps, along with timer snapshots with methods, TimerOptions, the Duration type (milliseconds or a string such as `'25m'`), StopwatchState and Lap, and events of kind `'timer'`
* `Feature` The alarms declarations add the holidays (alarms.holidays) and the decisions before a ring (beforeRing) of 3-Chime Alarm 1.2.0 (AutoJs6 6.8.1): typing alarms.holidays. suggests the methods for the region list, whether a day is a holiday or a workday, the holidays and makeup workdays of a year, and the data info and refresh (refresh, and refreshAsync returning a Promise), along with HolidayRegion, HolidayEntry and HolidayInfo; beforeRing event objects suggest the skip(reason?) and ring(overrides?) methods with the RingOverrides type, and binding options suggest leadSeconds
* `Feature` Declarations and completion of the global modules video / $video and audio / $audio (AutoJs6 6.8.1, Rhino only): typing video. or audio. suggests AutoJs6's own screen and sound recording, the processing methods that need the 3-Slate Studio plugin with their Async forms, and the option fields, recording handles, multi-track timeline, subtitles and MediaStudioError; the Node.js / Bun video / audio declarations are synced
* `Feature` Declarations and completion of the global module pdf / $pdf (AutoJs6 6.8.1, needs the 3-Paper PDF plugin): typing pdf. suggests the methods for document info, text extraction, outlines, search, rendering, images, merging, splitting, extracting, deleting, reordering, rotating, creating, encrypting and decrypting with their Async forms, and the option fields, the PdfDocument object, the PdfViewSession viewer session and PdfError; the Node.js / Bun pdf declarations are synced
* `Feature` Declarations and completion of the global module xlsx / $xlsx (AutoJs6 6.8.1, needs the 3-Tally Sheet plugin): typing xlsx. suggests the methods for info, reading, writing, appending, converting, merging, splitting, deduplicating, recalculating, encrypting, decrypting, format sniffing, opening, creating, streaming writes and viewing with their Async forms, and the option fields (the styles, column widths, row heights, merged cells, frozen panes and auto filter of writing and appending among them), the Workbook, Sheet and Writer objects, the SheetViewSession viewer session and XlsxError
* `Feature` Node.js / Bun declarations of xlsx (AutoJs6 6.8.1, needs the 3-Tally Sheet plugin): reading, writing, converting, merging, splitting, deduplicating, encrypting and viewing spreadsheets, the Workbook and Writer objects; synced from the Node.js / Bun runtime plugins
* `Feature` Declarations and completion of the global module debugging / $debugging (AutoJs6 6.8.1, Rhino only): typing debugging. suggests isAttached, waitForAttach, breakpoint and on / once / off, the event names of on (attach, detach, pause, resume) and their listener arguments (frontend on attach, reason and threadName on pause); synced from AutoJs6-TypeScript-Declarations
* `Feature` ScreenCapturer.Options returned by images.getScreenCaptureOptions gains isShared (also readable as the shared property) and participants (AutoJs6 6.8.1), telling whether several participants share the screen capture session and how many participants it has; stopScreenCapture notes that a shared session is released only after its last participant leaves; the Node.js / Bun getScreenCaptureOptions declarations are synced (the result gains shared and participants)
* `Feature` RequestBuilderOptions of the http module gains the proxy option and ClientBuilderOptions the proxy property (AutoJs6 6.8.1): the top-level proxy applies to the current request only, client.proxy is kept in the shared client of the current script, and null returns to the system proxy; includes the Http.ProxyOption (`'host:port'`, `'http://...'`, `'socks5://...'`, `'direct'`, ProxyObject and java.net.Proxy) and Http.ProxyObject ({ host, port, type }) types
* `Improvement` Bundled declarations upgraded to @sm003/autojs6-dts 4.88.0
* `Improvement` Editor font downloads are retried automatically when interrupted, and retries as well as downloads started again after a cancel continue from where the download stopped (resumable downloads); when one download URL fails, the next one is used without downloading the part already received again

# v2.49.0

###### 2026/11/02

* `Feature` Rhino scripts can complete imgui and $imgui: with AutoJs6 Plugin ImGui 1.18.x, completion and descriptions cover functions, window sessions and members of returned objects
* `Improvement` Bundled declarations upgraded to @sm003/autojs6-dts 4.87.0

##### Complete release history

* [CHANGELOG.md](https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/app/src/main/assets/doc/CHANGELOG-en.md)

******

### Resource Layout

******

```text
.readme/lang_*.json
.changelog/lang_*.json
.python/generate_markdown.py
app/src/main/res/values-*/strings.xml
app/src/main/assets/doc/CHANGELOG*.md
```

`strings.xml` contains localized plugin metadata and editor UI text. README and CHANGELOG files are generated from JSON sources by `.python/generate_markdown.py`, and the latest localized changelog is also written to the APK `assets/doc` directory.

******

### Links

******

- AutoJs6 project: https://github.com/SuperMonster003/AutoJs6
- Ace website: https://ace.c9.io
- Third-party notices: https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/THIRD_PARTY_NOTICES.md
- Project license: https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/LICENSE


[16 KB page alignment and build verification](https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/docs/16kb.md)
