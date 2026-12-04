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

# v2.48.0

###### 2026/11/01

* `Feature` Node.js and Bun script completion follows Node.js Runtime 2.1.0 and Bun Runtime 0.22.0: members and returned objects of app, shell, system information, device, sensors, media, colors, files, zip, ui, floaty, web, terminal, compose, automator, auto, ocr, threads, timers, events and other modules match AutoJs6 scripts
* `Feature` Python, Lua, Java and Kotlin scripts can complete the AutoJs6 language runtime APIs; Python hovers show the literal values of 54 constants
* `Feature` Java parameters, fields and local variables receive member completion based on their declared types, or the type of a new expression or cast used as their initializer
* `Feature` Completion for await() and sync(timeout) on Flow objects in Node.js and Bun
* `Feature` plugins.tools.call / callAsync complete the names of 15 tools from official plugins; other tool names remain supported
* `Fix` Missing member completion on results of ocr.detect and barcode / qrcode detect
* `Fix` Some parameter and return types differed from AutoJs6 script modules (engines.stopAllAndToast, util.deprecate, Flow selector conditions, nullable parameters and task options)
* `Improvement` Bundled declarations upgraded to @sm003/autojs6-dts 4.86.0
* `Improvement` OCR declarations describe extras, useCls, PP-OCRv3 variant / profile and mergeLine; the static index includes 55 compose component factories and util.versionCodes
* `Improvement` Node.js and Bun scripts can complete updateAvailable and latestVersionCode in speech.models.list results (requires 3-Macaw Speech 1.4.0 or later)

# v2.47.0

###### 2026/10/29

* `Feature` speech declarations add diarize, detectLanguage and tag with their Async forms: speaker diarization (who spoke when, optionally named after enrolled voiceprints), language identification and audio tagging (the 527 AudioSet labels); the options take an onProgress callback, with result types such as Speech.Diarization, Speech.LanguageDetection and Speech.Tagging (AutoJs6 6.8.0 or later, needs 3-Macaw Speech 1.3.0)
* `Feature` speech declarations add speech.speaker for speaker recognition: enroll, verify and identify with their Async forms, list and remove, and the SPEAKER_NOT_FOUND and AUDIO_TOO_SHORT error codes (AutoJs6 6.8.0 or later, needs 3-Macaw Speech 1.3.0)
* `Improvement` Speech.Feature gains 'speaker', 'diarization', 'languageId' and 'audioTagging'; Speech.Kind gains the model kinds 'speaker', 'segment', 'langid' and 'tagger', which models.list, setDefault and getDefault accept

# v2.46.0

###### 2026/10/29

* `Feature` Selector declarations for normalize and prefer: global functions, chained methods and object selector keys, with the Selector.NormalizeOptions and Selector.PreferKey types (AutoJs6 6.8.0 or later)
* `Feature` auto declarations add the clearFlags method, the ! prefix of setFlags and the noFastPath / noRefreshOnHit flags; explain takes a compass and a result type, and its result declares target / trail / result and more; stats declares fastPath and queries.refinds (AutoJs6 6.8.0 or later)
* `Improvement` The result types of pickup / detect (Detect.ResultTypeFuncWithoutParams / ResultTypeFuncWithParams) are generated from the node method registry of AutoJs6: all 206 callable method names and their overloads with parameters, plus the ## / $$ / .. result types and the array forms

# v2.45.0

###### 2026/10/24

* `Feature` sqlite declarations add the onDowngrade callback: called when the requested version is lower than the version of the existing database (AutoJs6 6.8.0 or later); without it, the downgrade does nothing and keeps the tables and data

# v2.44.0

###### 2026/10/23

* `Feature` memory declarations for bridge sessions: Snapshot.bridgeSessions gives the finished but unreclaimed bridge sessions of each plugin engine (Node.js, Bun, QuickJS, Lua and Python), and RetainedRuntime.engine tells rhino from node, with the Memory.BridgeSessions and Memory.RetainedEngine types
* `Improvement` speech declarations complete the punctuation option: the model's own punctuation (SenseVoice) is kept, results of streaming models get punctuation from an installed punctuation model (3-Macaw Speech 1.2.0 or later, Chinese and English), and false removes all punctuation

# v2.43.0

###### 2026/10/22

* `Feature` settings.export and settings.categories declarations: export AutoJs6 settings by category to a settings archive (without credentials) and list the categories with their entry counts, with the Settings.CategoryId, Settings.ExportResult and Settings.Category types

# v2.42.0

###### 2026/10/22

* `Feature` Typed ai.agent declarations and completion for Node.js, Bun and Workers, including task controls, events, registered-script channels and asynchronous results

# v2.41.1

###### 2026/10/22

* `Improvement` speech declarations cover audio files beyond WAV: with a plugin that declares the audioDecode feature (3-Macaw Speech 1.2.0 or later), recognize, recognizeAsync and detectVoice take MP3, AAC, Ogg, FLAC and other formats the device decodes, and the audio track of video files; Speech.Feature gains 'audioDecode'

# v2.41.0

###### 2026/10/22

* `Feature` AI text generation, streaming, model catalog and persistent sessions for Node.js, Bun and Workers, with cancellation and per-app consent in 3-Stone AI for packaged apps

# v2.40.0

###### 2026/10/21

* `Feature` Flow within/scope with inherited search roots, compass navigation and typed result projections, plus press/swipe/gesture/gestures overloads for Node.js, Bun and Workers

# v2.39.0

###### 2026/10/21

* `Feature` Declarations of the memory module for reading the memory diagnostics of the AutoJs6 process: memory snapshots, forced garbage collection, finished but unreclaimed script runtimes, hprof heap dumps and LeakCanary watching (TypeScript / Ace)

# v2.38.0

###### 2026/10/21

* `Feature` Flow advanced clicks, scrolling, text entry, list collection and real event waits for Node.js, Bun and Workers, with subscription readiness, snapshot validation and cancellation (TypeScript / Ace)

# v2.37.0

###### 2026/10/21

* `Feature` Flow asynchronous chains and condition/stability waits for Node.js, Bun and Workers, with branch cancellation, step retries and host UI snapshots

# v2.36.0

###### 2026/10/21

* `Fix` Missing tts.control, speech.control and epub.control values in the Bun capability type
* `Improvement` Code completion: Mail account connections, message operations, attachments and mailbox watches, with cancellation and Worker cleanup

# v2.35.0

###### 2026/10/21

* `Fix` Semantic completion could fall back to basic hints when switching Node.js/Bun/Rhino runtime directives
* `Improvement` Completion - Node.js/Bun/Worker: EPUB book reading, resource export, search and reader sessions with events

# v2.34.0

###### 2026/10/20

* `Feature` Speech recognition and model management APIs for Node.js, Bun and Workers, with WAV/PCM, dictation and wake sessions, model installation/import, synthesis and cancellation cleanup

# v2.33.0

###### 2026/10/20

* `Feature` Text-to-speech APIs for Node.js, Bun and Workers, with engine and voice queries, speech, silence, audio file synthesis and task events

# v2.32.0

###### 2026/10/20

* `Feature` Java callbacks, generated subclasses and JAR/DEX loading for Node.js, Bun and Workers, with Promise results, superclass calls and execution cleanup

# v2.31.1

###### 2026/10/20

* `Fix` speech recognition results missing the language property, session end reasons missing overflow, and detectVoice results wrongly listing modelId and warnings
* `Improvement` speech and speech.models declarations document every method, option, event and result with defaults and ranges; error codes and feature names complete as literals

# v2.31.0

###### 2026/10/20

* `Feature` Java/Android object interop for Node.js, Bun and Workers, including public constructors and members, arrays, exact long values, explicit overloads and application Context handles

# v2.30.1

###### 2026/10/19

* `Fix` Type comments of global compatibility functions such as Tap, Swipe and KeyCode not mentioning that they run through Shizuku after setDefaultOptions({ adb: true })

# v2.30.0

###### 2026/10/19

* `Feature` Android object helpers for Node.js, Bun and Workers, including Paint, ColorStateList, theme colors and FileProvider URIs
* `Feature` Persistent calendar and IntentTask APIs for Node.js and Bun, with daily, weekly, monthly, yearly, one-shot, countdown and broadcast tasks

# v2.29.0

###### 2026/10/19

* `Feature` Device controls and dialogs for Bun and Node.js Workers, including brightness, volume and independent window cleanup

# v2.28.0

###### 2026/10/19

* `Feature` Host event observers and notifications for Bun and Node.js Workers, with independent subscription and notification cleanup

# v2.27.0

###### 2026/10/19

* `Feature` Host Shell streaming, Shizuku authorization and process cleanup for Bun, Node.js and Workers

# v2.26.1

###### 2026/10/19

* `Fix` Missing shell/shizuku process declarations and completions, including event parameters and pipe-based Shell constructors

# v2.26.0

###### 2026/10/19

* `Feature` Sensor sampling and subscriptions for Bun and Node.js Workers with cancellation and automatic listener cleanup

# v2.25.0

###### 2026/10/19

* `Feature` Host database/sqlite APIs for Bun and Node.js Workers with parameterized queries, transactions and persistence

# v2.24.0

###### 2026/10/19

* `Feature` Bun file and persistent storage APIs with separate host-file grants and shared Node.js storage

# v2.23.0

###### 2026/10/19

* `Feature` Bun accessibility, app operations and clipboard APIs aligned with the Node.js interfaces, with independent grants and packaged-app support

# v2.22.0

###### 2026/10/18

* `Feature` WebView screen sharing adapter, foreground-service audio capture and native background camera recording in Node.js/Bun, including Node Workers

# v2.21.0

###### 2026/10/18

* `Feature` WebView getUserMedia/MediaRecorder streaming audio and video, awaited page Promises, explicit Android media permission requests and Worker lifecycle support

# v2.20.0

###### 2026/10/18

* `Feature` Node.js/Bun: WebView video capture and foreground AAC/M4A audio recording, with media options, configurable chooser deadlines and temporary-file cleanup

# v2.19.0

###### 2026/10/18

* `Feature` Node.js/Bun: WebView full-size camera capture, save and directory selection, document byte reads, and streamed blob/data downloads with selected output locations

# v2.18.0

###### 2026/10/18

* `Feature` Node.js/Bun: WebView HTTP(S) downloads, system file selection and asynchronous WebViewClient/WebChromeClient callbacks with native navigation and resource rules

# v2.17.0

###### 2026/10/18

* `Feature` Node.js/Bun: WebView page loading and JavaScript results, Drawer panels, Toolbar navigation and menus, and ViewPager pages with asynchronous native events

# v2.16.0

###### 2026/10/18

* `Feature` Node.js/Bun support common XML form and layout widgets and asynchronous native View property access, including ordered assignments, error recovery and Worker use

# v2.15.0

###### 2026/10/18

* `Feature` Node.js/Bun support execution-owned View handles, asynchronous AndroidView factories and XML Compose container attachments, with Worker cleanup and packaged application support

# v2.14.0

###### 2026/10/18

* `Feature` Node.js/Bun UI and Compose support native layouts, data components, reactive state and window events, with independent grants and automatic window cleanup

# v2.13.0

###### 2026/10/17

* `Feature` Node.js/Bun images supports advanced filters, color conversion, multi-color searches, circles, similarity metrics and URL loading
* `Feature` Node.js/Bun images supports SIFT/ORB extraction and matching with scene coordinates, ObjectFrame geometry and execution-owned Mat/feature handles
* `Feature` Node.js/Bun images supports PNG quantization and compression with quality/memory metrics, binary results and descriptor-backed file output

# v2.12.0

###### 2026/10/17

* `Feature` Node.js main thread and Workers support H.264 MP4 recording with microphone, playback or mixed AAC audio, concurrent screenshots and cleanup of unsaved Worker recordings (API / TypeScript / Ace)

# v2.11.0

###### 2026/10/17

* `Feature` Bun screenRecorder writes H.264 MP4 with optional microphone, app-playback or mixed AAC audio and screenshots during recording, with independent audio grants and cancellation cleanup (API / TypeScript / Ace)
* `Fix` Completion popups for optional properties display their types instead of only declaration modifiers

# v2.10.0

###### 2026/10/17

* `Feature` Node.js Workers support pinyin, pinyin4j, console controls and coordinate conversion, sharing the parent execution while retaining native output streams (API / TypeScript / Ace)
* `Feature` Bun screenRecorder records silent H.264 MP4 files with a separate opt-in grant, fixed output dimensions, explicit finalization and cancellation cleanup (API / TypeScript / Ace)

# v2.9.0

###### 2026/10/17

* `Feature` Node.js Workers support OpenCC and image modules through the parent runtime, including CJS, ESM, nested Workers and binary image data (API / TypeScript / Ace)
* `Feature` Bun supports screen capture with a separate opt-in grant, Android consent, timeout/cancellation cleanup and repeated authorization (API / TypeScript / Ace)

# v2.8.0

###### 2026/10/17

* `Feature` Node.js and Bun OpenCC and image declarations and completion, with typed asynchronous results and separate runtime API surfaces

# v2.7.0

###### 2026/10/17

* `Feature` Rhino speech and speech.models declarations and completion, including sessions, events, model management and typed results; kept separate from Node.js and Bun

# v2.6.0

###### 2026/10/17

* `Feature` Runtime-aware Node.js and Bun completion, with isolated declarations and no Rhino global or JSOX prototype leakage
* `Fix` Long completion signatures wrap within the screen so Promise return types remain readable without covering code or the completion list

# v2.5.0

###### 2026/10/16

* `Feature` Completion and hints for the directory outputs of plugins.tools: ToolOutput.kind, folders in the outputs call option, and kind, files, conflicts and conflictCount in the outputs of a call result

# v2.4.0

###### 2026/10/16

* `Feature` Completion for the new members of files.batchRename (Batch Rename plugin 1.1.0): preview / presets / importPresets and their Async forms, deleteHistory / clearHistory, and the pinyin, photo metadata and preset options

# v2.3.0

###### 2026/10/16

* `Feature` Completion for plugins.tools, which calls the tools AutoJs6 plugins describe themselves: list / providers / call / callAsync, call options, tool information and result objects

# v2.2.0

###### 2026/10/15

* `Feature` Completion for files.batchRename (Batch Rename plugin): plan / apply / undo / history and their Async forms, options, plan and result objects

# v2.1.0

###### 2026/10/15

* `Feature` Completion for the gallery module (3-Maple Image plugin): pick / view / edit / convert and their Async forms, options, result objects and viewer sessions

# v2.0.4

###### 2026/10/15

* `Fix` Completion documentation covering candidates when the popup first opens

# v2.0.3

###### 2026/10/15

* `Feature` Completion for Array, Number and Math extensions after explicit activation through jsox
* `Fix` Missing script API completions, nested members and aliases, and incomplete types for common returned objects with the default declaration groups

# v2.0.2

###### 2026/10/14

* `Fix` Issue where, after a tap on the editor did not bring up the keyboard (for example while the input method was still starting), later taps did not bring it up either

# v2.0.1

###### 2026/10/14

* `Fix` Issue where, on slower devices, the diagnostics of a Java, Lua or Python file sometimes still matched the text before a quick edit and only updated at the next edit

# v2.0.0

###### 2026/10/14

* `Hint` The new editor options can be turned on or off in the AutoJs6 code editor settings; older AutoJs6 versions without these settings use the default values
* `Feature` TSX files use their own syntax highlighting, so JSX tags and attributes are colored correctly
* `Feature` Vector gutter icons, active indent guide highlighting and whitespace display inside the selection (on by default)
* `Feature` Editor scrollbars, for marking error and warning positions, hidden automatically after scrolling stops (on by default)
* `Feature` Symbol occurrence highlighting, for marking other occurrences of the symbol at the cursor and telling reads from writes (on by default)
* `Feature` Drag magnifier, for enlarging the text under the finger while dragging the cursor or selection handles (off by default)
* `Feature` Inline completion preview, for showing the rest of the first suggestion in gray after the cursor, accepted with TAB (off by default)
* `Fix` Issue where completion, diagnostics and other semantic features were unavailable for Lua files edited in AutoJs6
* `Fix` Issue where diagnostics for Java files edited in AutoJs6 only reported a compiler failure
* `Fix` Issue where the overlapping backgrounds of selected text and same-word highlights were too bright in dark themes, making the text hard to read
* `Fix` Issue where a two-finger zoom cleared the selected text and a double tap right after zooming did not select a word
* `Improvement` Slightly slower taps also move the cursor, and lifting the finger after dragging and then holding still no longer causes fling scrolling
* `Improvement` After a double tap selects a word, the cursor lands on the end closer to the finger
* `Improvement` Tapping on the cursor or long-pressing an empty area shows a toolbar with Paste and Select all
* `Improvement` Tapping the gutter no longer moves the cursor to the start of that line, and breakpoints can also be set next to the diagnostic icon on lines with diagnostics
* `Improvement` External mice and the mouse mode of styluses can place the cursor, select words by double click and select text by dragging in the editor
* `Improvement` The completion popup, its documentation box, parameter hints and hover documentation no longer cover the cursor line
* `Improvement` Parameter hints and hover documentation scale with the editor font size
* `Improvement` The completion popup shows a loading state while a language service responds slowly, and "No suggestions" when completion is triggered manually and nothing matches
* `Improvement` Member completion also appears when Gboard and similar input methods commit a word together with the dot
* `Improvement` Python and Lua completion suggestions follow the order given by the language service
* `Improvement` Improved support for the Gboard text editing panel and moving the cursor by sliding on the space bar
* `Improvement` The button at the truncation point of very long lines can now be tapped to toggle word wrap, and the lightweight mode for very long lines now truncates lines longer than 4096 characters with that button
* `Dependency` Upgraded the bundled Ace editor from `1.4.12` to `1.44.0`

# v1.32.0

###### 2026/10/13

* `Feature` The editor supports Edit > Folding > Unfold all / Fold all for every code block, including nested folds and read-only documents, while preserving text, selection and undo history

# v1.31.0

###### 2026/10/12

* `Improvement` Type declarations and completion: device.getAndroidId accepts a useSystemId boolean to read the system value for the app's Android user through Shizuku/Root on Android 8.0+, throws on permission or read failure, and ignores the flag on older systems

# v1.30.0

###### 2026/10/08

* `Improvement` TypeScript declarations, completion and argument checks for compose.memo

# v1.29.0

###### 2026/10/08

* `Improvement` TypeScript / TSX properties, slots and event declarations for 3-Block Compose V2 components

# v1.28.0

###### 2026/10/07

* `Hint` Requires the matching AutoJs6 6.8.0 / 5321 host and a 3-Block Compose build with dialog support; TSX requires TypeScript Engine 0.6.6. Non-UI scripts need existing overlay permission, which this call does not request
* `Feature` autojs6-dts 4.34.0: compose.dialog opens independent alert or bottom-sheet sessions with typed cancelable/theme options, TSX roots and AndroidView content

# v1.27.0

###### 2026/10/07

* `Improvement` The static index and built-in signatures support overloaded methods: 146 overloads are collected from the bundled declarations (such as app.startActivity), lib.autojs6.d.ts emits every overload and the built-in ECMAScript signatures gain splice / replace / JSON.stringify / Array.from / Math.max and more
* `Improvement` Python / Lua parameter hints keep every signature returned by the server and can be cycled; smart hints no longer fall back to completion while an asynchronous parameter hint is pending
* `Improvement` The hover documentation box can be scrolled and selected on touch screens

# v1.26.0

###### 2026/10/07

* `Hint` Interop requires the matching AutoJs6 6.8.0 / 5320 host and a 3-Block Compose build with the AndroidView extension; TSX also requires TypeScript Engine 0.6.5. Basic V1 rendering keeps the 5316 minimum
* `Feature` Host "Smart hints" settings take effect: automatic completion trigger, minimum characters for completion, completion delay, parameter hints trigger and the arrow-key overload switch apply immediately; live completion is now scheduled by the plugin according to these settings (requires an AutoJs6 6.8.0 host)
* `Feature` autojs6-dts 4.33.0: XML `<compose>` containers and compose.attach embed independent Compose sessions in UI pages or legacy floating windows; compose.AndroidView embeds an existing Android View or one returned by a synchronous factory
* `Improvement` Overloads can be switched with the hardware Alt+Up / Alt+Down (Ace's default line moving is kept while no multi-overload hint is shown), the host keyboard bar's Up and Down keys (can be turned off in settings) and the up / down buttons at the top right of the hint window
* `Improvement` Parameter hints reappear after tapping the editor (not after scrolling), and ESC hides both parameter hints and symbol documentation

# v1.25.0

###### 2026/10/07

* `Feature` AutoJs6 declarations 4.32.0: completion for colors OKLab/OKLCH conversion, contrast adjustment, harmonies, tonal scales, derived colors, night variants, color vision deficiency simulation, dominant image colors and the oklab detection algorithm, plus colors.theme theme color control (requires AutoJs6 6.8.0)
* `Feature` AutoJs6 declarations 4.32.0: completion for terminal / $terminal sessions, open and exec options, environment, plugin state and error types (requires the 3-Shell Terminal plugin)

# v1.24.0

###### 2026/10/07

* `Feature` Unified smart hint trigger: the host keyboard bar's TAB long-press and the hardware Ctrl+Space / Alt+Space show code completion, parameter hints or symbol documentation based on the cursor context and cycle overloads while parameter hints are visible; Ctrl+Shift+Space shows or cycles parameter hints and Ctrl+Q shows symbol documentation (requires an AutoJs6 6.8.0 host with editor contract 6; older hosts keep the previous TAB long-press behavior)
* `Improvement` Parameter hints support overloaded methods: the overload index is shown with tappable switching, a manual choice is kept within the same call, extra arguments highlight the rest parameter and the current parameter's documentation is preferred

# v1.23.0

###### 2026/10/05

* `Hint` TSX requires the matching AutoJs6 6.8.0 / 5319 local host and companion TypeScript Engine build with Compose declarations; installing the renderer alone does not add TSX support
* `Feature` autojs6-dts 4.31.0: TSX supports `<compose.Column>`, `<compose:Text>`, references to node factories, fragments, slots and reactive callbacks; a single tree cannot mix Compose and legacy XML nodes
* `Improvement` Plugin Center icons use the sizes, positions, light and dark artwork, and circular backgrounds adjusted in Icon Studio, retaining reproducible sources and parameters
* `Improvement` Android App info icons share Icon Studio artwork and light/dark backgrounds while preserving transparent Plugin Center artwork and existing launcher choices

# v1.22.0

###### 2026/10/03

* `Feature` AutoJs6 declarations 4.30.0: completion for 3-Block Compose nodes, state, modifiers, themes, sessions and floating windows, with component event parameters and typed errors (requires a matching local host and the 3-Block Compose plugin)

# v1.21.0

###### 2026/10/02

* `Improvement` AutoJs6 declarations 4.29.0: selector minDepth / maxDepth / minIndexInParent / maxIndexInParent (inclusive, host 6.8.0+ required), plus the missing childCount / minChildCount / maxChildCount declarations

# v1.20.0

###### 2026/10/02

* `Improvement` AutoJs6 declarations 4.28.0: Installer source/package-prefix profiles, explicit-option precedence and three nullable resets, sourceDeleteRequested and shared batch-source retention; requires host 5312+ and matching plugin support

# v1.19.0

###### 2026/10/02

* `Improvement` AutoJs6 declarations 4.27.0: Installer advanced options, ownership and DexOpt observations, optimizing stage, V3 negotiation and local signature/blacklist policy boundaries

# v1.18.1

###### 2026/10/02

* `Improvement` AutoJs6 declarations 4.26.1: Clarify persistent installer defaults: Dhizuku API 26-33, Root/system identity in user 0, eligible automatic authorizers, local configuration receipts and unconfirmed writes

# v1.18.0

###### 2026/10/02

* `Improvement` AutoJs6 declarations 4.26.0: installer P8: Dhizuku authorization, notification installation, preferred/persistent default modes and plugin capability limits

# v1.17.0

###### 2026/10/01

* `Improvement` AutoJs6 declarations 4.25.0: installer / $installer script API, synchronous and asynchronous installation, session events, source inspection, uninstall and authorizers, including default interaction and cancellation behavior

# v1.16.1

###### 2026/09/29

* `Improvement` AutoJs6 declarations 4.24.1: JSDoc for 3-Stove Agent on-demand connections, Plugin Center as the sole enable switch, worker-thread waits for the initial connection, read-only status and no task replay; no type signature changes

# v1.16.0

###### 2026/09/29

* `Improvement` AutoJs6 declarations 4.24.0: the plan option of AgentRunOptions (plan mode), the plan kind and steps field of AgentInputEvent, and AgentRun.respond accepting an array of 1 to 8 strings to answer a plan review

# v1.15.0

###### 2026/09/26

* `Improvement` AutoJs6 declarations 4.23.0: MCP tools from selected local or external servers, with per-server risk settings and the mcp group disabled by default

# v1.14.0

###### 2026/09/26

* `Improvement` Bundle AutoJs6 declarations 4.22.0 with the default-off script_dynamic Agent group and individual source confirmation guidance

# v1.13.1

###### 2026/09/25

* `Fix` Lua language service reports a native file size mismatch when a 32-bit APK is installed on a 64-bit device
* `Improvement` Bundle AutoJs6 declarations 4.21.1 with Agent preset, tool permission, budget and memory guidance in editor hints

# v1.13.0

###### 2026/09/24

* `Improvement` AutoJs6 declarations 4.21.0 and ai.agent task API completion, including AgentRun members, event types and task options

# v1.12.1

###### 2026/09/23

* `Improvement` Bundled AutoJs6 declarations 4.20.0 and editor completion for ai.agent.result/context and execution context types

# v1.12.0

###### 2026/09/21

* `Improvement` Bundled AutoJs6 declarations updated to `4.19.0`: the `epub` / `$epub` globals and the `Internal.Epub` namespace of the Readium EPUB Reader plugin (book opening and the convenience layer in synchronous and `Async` forms, `Book` members for metadata, table of contents, reading order, text extraction, cover and resource export and search, `ReaderSession` events and controls, reading preferences, locator, result documents and error codes), so editor completion and type checking now cover the EPUB API
* `Improvement` Editor completion indices `autojs6_indices.js` and the aggregated declaration `lib.autojs6.d.ts` regenerated by the host `tools/ace-completion` from the bundled declarations `4.19.0`: completion and signature help for the `epub` module; all four verify scripts and the completer test pass
* `Improvement` Bundled AutoJs6 declarations `4.19.0` refreshed with the highlights and notes of the Readium EPUB Reader plugin 1.1.0 (EPUB contract version 2): `epub.annotations` / `annotationsAsync`, `Book.annotations` / `annotationsAsync`, `Internal.Epub.Annotation` / `AnnotationStyle` and the `ReaderSession` `highlight` event (`HighlightEvent`); the completion indices `autojs6_indices.js` and the aggregated declaration `lib.autojs6.d.ts` regenerated by the host `tools/ace-completion`, all four verify scripts and the completer test pass

# v1.11.0

###### 2026/09/20

* `Improvement` Bundled AutoJs6 declarations updated to `4.18.0`: the `mail` / `$mail` globals and the `Internal.Mail` namespace of the Angus Mail plugin (client and forwarded methods in synchronous and `Async` forms, watch events, message / attachment / address objects, account options and provider presets, search queries, result documents and error codes), so editor completion and type checking now cover the mail API
* `Improvement` Editor completion indices `autojs6_indices.js` and the aggregated declaration `lib.autojs6.d.ts` regenerated by the host `tools/ace-completion` from the bundled declarations `4.18.0`: completion and signature help for the `mail`, `ai`, `tts`, `flow`, `pangu`, `settings`, `yolo`, `powerManager` and `workManager` modules, the declaration index `index.d.ts` and `BUNDLED_DECLARATIONS.md` restored to the form the import script generates; all four verify scripts and the completer test pass

# v1.10.0

###### 2026/09/19

* `Fix` SDK XML v4 parsing warnings with AGP 9.1 and APK native alignment checks incorrectly triggered by JVM unit-test assembly tasks, using shared build plugins 1.8.3
* `Improvement` Bundled AutoJs6 declarations updated to `4.17.0`: the Level / LogConfigurator / LogManager proxies now point to the built-in `org.autojs.autojs.core.console.log` classes, and the library declarations no longer include the libraries removed from the host (log4j, Flexmark, JavaMail, JUnit, github-api, Jackson, commons-io / lang3, kotlin-reflect, SpongyCastle, media3, Guava)

# v1.9.0

###### 2026/09/16

* `Feature` Coordinate-click API and Flow task-stack declarations with synchronized LSP completion and indexes

# v1.8.0

###### 2026/09/16

* `Feature` Flow declarations and LSP completion for optional steps, bounded loops and stability snapshots

# v1.7.2

###### 2026/09/16

* `Improvement` Raise targetSdk to 37 (Android 17) after compileSdk; the plugin's behavior does not depend on the new target

# v1.7.1

###### 2026/09/15

* `Improvement` Raise compileSdk to 37 (Android 17); targetSdk stays at 36 until the behavior that depends on the target is verified

# v1.7.0

###### 2026/09/15

* `Improvement` Synchronize AutoJs6 4.16.0 declarations for the images.matchFeatures image arguments and RANSAC options, ObjectFrame geometry and match statistics, and ImageFeatures count and method, regenerate resource and dependency declarations and LSP groups

# v1.6.0

###### 2026/09/14

* `Improvement` Synchronize AutoJs6 4.15.0 declarations for the images.matchTemplate scales option, template match geometry fields and MatchingResult helpers, regenerate resource and dependency declarations and LSP groups

# v1.5.0

###### 2026/09/14

* `Improvement` Synchronize AutoJs6 4.14.0 declarations for images.countPointsByColor, images.getMeanColor, images.readPixels and the colors.distance / invert / blend / contrast family, regenerate resource and dependency declarations and LSP groups

# v1.4.0

###### 2026/09/14

* `Improvement` Synchronize AutoJs6 4.13.0 declarations for LaunchConfig.requiresSharedStorage, regenerate resource and dependency declarations and LSP groups

# v1.3.0

###### 2026/09/13

* `Feature` `pangu` text spacing declarations and completion, including `spaceText`, `hasProperSpacing` and typed module imports; synchronize AutoJs6 declarations 4.12.0 and regenerate LSP groups

# v1.2.0

###### 2026/09/13

* `Fix` Preserve Android 7 compatibility for Lua workspace paths, TypeScript dependency snapshots and language-server test shutdown
* `Fix` Remove failed font downloads and release their temporary-file leases before notifying subscribers
* `Improvement` Release packages are checked for a complete signing configuration, exact APK contents and reproducible documentation
* `Improvement` Choose the APK for your device ABI, or use the universal APK. Lua semantic analysis is available on arm64-v8a, armeabi-v7a and x86_64; x86 retains the editor and static completion.

# v1.1.28

###### 2026/09/13

* `Fix` `runtime.requestPermissions` declarations accept generic permission names and use array examples, including `access_local_network`; synchronize AutoJs6 declarations 4.11.1 and regenerate LSP groups

# v1.1.27

###### 2026/09/13

* `Improvement` `device.pageSize` read-only number declaration and completion; synchronize AutoJs6 declarations 4.11.0 and regenerate LSP groups

# v1.1.26

###### 2026/09/12

* `Improvement` OCR declarations and completion support automatic engine selection, resolved mode reads, tap resets and per-call mode options; synchronize AutoJs6 declarations 4.10.0 and regenerate LSP groups

# v1.1.25

###### 2026/09/11

* `Improvement` Build verification of 16 KB page alignment for 64-bit native libraries, including manifest contract checks and JSON reports

# v1.1.24

###### 2026/09/10

* `Improvement` MediaInfo query declarations and completion cover streamNumber, countGet, infoKind and query capabilities

# v1.1.23

###### 2026/09/08

* `Feature` Bundle the AutoJs6 `4.8.1` console declaration update: `console.rawInput` / `console.input` restored, new `setTimeVisible` / `setTimeFormat` / `setColorful` / `setAvoidStatusBar` / `setInputVisible` methods with the matching `console.build` options, and new JSX `<console>` / `<globalconsole>` elements with their attributes; the main-app declarations are regenerated from AutoJs6 6.8.0 (5279)

# v1.1.22

###### 2026/09/07

* `Feature` Bundle the AutoJs6 `4.8.0` accessibility automation declarations and regenerated LSP groups: the `Flow` chain and `flow` namespace, the toolkit (`smartClick`, `scrollUntil`, `typeInto`, `dismissPopups`, `collectList`, `launchAndWait`, `backUntil`, `toggle` and more), event-driven waits, `auto.explain` / `auto.dump` / `auto.stats`, the `select(syntax)` string selector and `findIterator`, with the main-app declarations regenerated from AutoJs6 6.8.0 (5278)

# v1.1.21

###### 2026/09/01

* `Feature` Bundle the AutoJs6 `4.7.0` Pinyin declarations and regenerated LSP groups: `customDictionary` provides per-call reading overrides, `compare` returns a numeric ordering result, `compact` returns the candidate matrix Cartesian product, and shared plugin API types are synchronized

# v1.1.20

###### 2026/09/01

* `Improvement` Synchronize the Previewer naming in bundled main-app declarations and generated LSP groups

# v1.1.19

###### 2026/09/01

* `Fix` Ace WebView could briefly expose a pure-white page before the host theme and initial document took effect, producing a conspicuous flash with dark editor themes; first presentation now waits for explicit theme-applied, document-committed, and stable-paint signals instead of a fixed delay
* `Improvement` Move the approximately 1.3 MiB full AutoJs6 completion index out of the synchronous first-presentation path, loading it during idle time after the first visible code frame and seamlessly replacing the bootstrap index; all five Android 9-15 environments restored 400 globals and 80 modules
* `Improvement` Standardize the README layout and Gradle platform version management
* `Improvement` Refine the plugin description and normalize punctuation in multilingual resources

# v1.1.18

###### 2026/08/31

* `Feature` Bundle the AutoJs6 `4.6.0` resource-safe PNG quantization declarations and regenerated main-app LSP group: configurable `maxPixels` and `maxMemoryBytes` budgets fail with typed details, results expose `peakWorkingMemoryBytes`, and cancellation APIs cover explicit requests and script shutdown
* `Feature` Add offline P1 language support for Python, Lua, Java, and Kotlin: file extensions route to dedicated Ace modes with syntax highlighting, language keywords, snippets, and document-word completion; Lua also enables worker-based syntax diagnostics, and all four languages stay isolated from AutoJs6/TypeScript candidates
* `Feature` Add offline P2 completion for Python, Lua, Java, and Kotlin: lazily loaded version-pinned standard-library indexes combine with current-document import, function, class, method, parameter, and variable extraction while preserving strict cross-language isolation and existing JavaScript/TypeScript behavior
* `Feature` Add a pluggable eight-capability semantic Provider, a general JSON-RPC/LSP core, and WebWorker/on-device stdio transports; TypeScript migrates with zero regression, provider failures fall back to P2, and semantic switches for the four new languages default to off
* `Feature` Bundle fully offline Python 3.12 semantics with a pinned Pyright 1.1.413 Worker and a 271-file typeshed subset: type-aware completion, hover, signature help, diagnostics, and definition now default on, while incompatible old WebViews and runtime failures fall back silently to P2
* `Feature` Bundle fully offline Lua semantics with a pinned on-device LuaLS 3.18.2 companion process: completion, hover, signature help, diagnostics, and definition default on for arm64-v8a, armeabi-v7a, and x86_64, while missing or damaged native assets, unsupported ABIs, and process crashes fall back silently to P2 with bounded restart recovery
* `Feature` Bundle fully offline Java single-file diagnostics with pinned ECJ 3.26.0 and trimmed Android API 36 stubs: syntax errors and unresolved symbols now receive exact-range annotations by default, while completion stays on P2 because JDT Code Assist requires an Eclipse Workspace/OSGi runtime unavailable on ART
* `Feature` Add offline Kotlin P2+ completion with Kotlin 2.2.21 instance APIs, conservative current-file type hints, safe-call support, and reused Java/Android indexes; the on-device compiler gate failed on size, ART execution, memory, and min-SDK compatibility, so no Kotlin compiler or semantic runtime is bundled
* `Feature` Expose the same nine-mode language support matrix in AutoJs6 code editor settings with per-language semantic switches for TypeScript/JavaScript, Python, Lua, and Java; Kotlin remains visibly unavailable at P2+, and file-type customization is documented as an allowlist rather than language reclassification

# v1.1.17

###### 2026/08/31

* `Feature` Bundle the AutoJs6 `4.5.0` color-correct PNG quantization declarations and regenerated main-app LSP group: `images.quantizeToFile` streams directly to a file with size and quality metrics, while `preserveAlpha` controls transparent or opaque output

# v1.1.16

###### 2026/08/30

* `Feature` Bundle the AutoJs6 `4.4.0` PNG quantization result declarations and regenerated main-app LSP group: `images.quantize` returns encoded bytes, size, achieved quality, and quantization error; an unmet explicit quality floor exposes the typed `QualityTooLowException`

# v1.1.15

###### 2026/08/30

* `Feature` Bundle the AutoJs6 `4.3.0` PNG quantization option declarations and regenerated main-app/resource LSP groups: `Images.PngQuantizationOptions` covers palette size, speed, quality bounds, dithering, and posterize while numeric `quality` remains compatible

# v1.1.14

###### 2026/08/29

* `Feature` Added project-wide TypeScript symbol rename through F2 and the mobile `Rename` action: Ace derives bounded cross-file edits from the exact project snapshot, requests AutoJs6 contract-5 authorization, and leaves preview, conflict checks, atomic publication, rollback, and all disk writes entirely to the host
* `Feature` Added TypeScript quick fixes for auto-import and spelling corrections through Ctrl/Command+. and the mobile `Quick fix` action: Ace limits fixes to ordered edits in the active buffer, asks AutoJs6 6.8.0 (5276) for contract-4 authorization, and applies an approved result as one undoable change
* `Feature` TypeScript cross-file intelligence now covers completion, hover, signature help, and definition navigation across project sources and frozen dependency declarations; F12, Ctrl/Command-click, and the mobile `Go to definition` action emit contract-3 targets that AutoJs6 6.8.0 (5276) independently validates before opening and positioning
* `Feature` Added host-backed TypeScript project diagnostics: Ace now validates and loads the complete bounded source snapshot, resolves imports across project files, and highlights missing modules consistently with pre-run compilation; requires AutoJs6 6.8.0 (5276) or later
* `Feature` TypeScript project type layers now detect native addon signals and install lifecycle hooks before editing continues, publishing the same stable dependency-boundary error and pure JavaScript/WASM guidance as the host and compiler
* `Feature` Aligned Ace dependency type authority with resolver policy revision 3 and added lodash 4.17.21 plus `@types/lodash` 4.17.25 coverage, preserving matching Rhino and Node diagnostics when runtime packages do not bundle declarations
* `Feature` Added a frozen project dependency type layer shared with the TypeScript compiler: Ace now resolves package `types`/`typings`, TypeScript 6 `typesVersions`, nested declarations, and installed `@types`, with matching dayjs completion, hover, and strict diagnostics in Rhino and Node profiles
* `Feature` Bundle the AutoJs6 `4.2.0` R8 declarations and generated LSP groups: six `ScriptRuntime.loadJarWithR8` overloads add verified mapping/seeds/usage/retrace-metadata export, while `retraceR8Stack` performs protocol 1.1 provenance-bound stack retrace with fail-closed provider selection

# v1.1.13

###### 2026/08/26

* `Feature` Bundle the final plugin-only AutoJs6 `4.1.0` AI declarations: omitted selectors use the official 3-Stone AI default target, every request accepts only plugin `target` routing and canonical `timeout`, and host-side direct-connection, credential, and transitional event types are removed

# v1.1.12

###### 2026/08/26

* `Feature` Bundle the unified AutoJs6 AI target declarations: `ai.catalog`, exact `target` routing, local and online targets, complete response and session metadata, reasoning output, and stable no-fallback failures; remove all unpublished legacy AI catalog APIs and aliases

# v1.1.11

###### 2026/08/25

* `Feature` Bundle the three explicit `ScriptRuntime.loadJarWithR8` overloads in AutoJs6 declarations and generated LSP groups, covering keep rules, ordered classpath, and consumer-rule ordinal bindings

# v1.1.10

###### 2026/08/24

* `Feature` Align Ace TypeScript diagnostics with the compiler plugin's TypeScript 6.0.3 revision-2 Rhino/Node profiles (ES2018, strict, CommonJS/Node10 or NodeNext), including Node-project routing and default .mts/.cts declaration support while preserving static fallback

# v1.1.9

###### 2026/08/21

* `Feature` Declare explicit backend profiles for `ai.ask`/`ai.chat`/`ai.stream` and persistent `ai.session`, covering `cpu`/`gpu`/`npu`, `ai.catalog` device availability, stable unavailable reasons, and no CPU fallback

# v1.1.8

###### 2026/08/21

* `Feature` Declare native structured JSON for `ai.ask`/`ai.chat`/`ai.stream` and persistent `ai.session`, covering `structuredJson`, JSON-object `responseSchema`, and fixed per-session schemas

# v1.1.7

###### 2026/08/21

* `Feature` Add `ai.session` persistent on-device Conversation declarations, including fixed session options, one-prompt-per-turn `ask`/`chat`/`stream` methods, lifecycle state, and explicit close semantics

# v1.1.6

###### 2026/08/21

* `Feature` Complete the AutoJs6 local AI plugin declarations with multi-role message history, official and third-party selectors, generation controls, exact usage and streaming payloads, and `ai.catalog` model discovery

# v1.1.5

###### 2026/08/21

* `Feature` Mirror the AutoJs6 standalone YOLO plugin object-detection type declarations, including the explicit provider component, session and detection options, detection results, and stable error codes

# v1.1.4

###### 2026/08/20

* `Feature` Mirror the AutoJs6 AI plugin `Ask`, `Chat`, and `Stream` type declarations, including official and third-party plugin selection, local generation controls, route responses, and streaming event types

# v1.1.1

###### 2026/07/28

* `Fix` Fixed static-member completion for optional declaration groups, including `App.CHROME` and large `R.string.text_*` resource sets; truncated Ace completion lists are now refreshed with a debounce as the prefix changes
* `Fix` Fixed ordinary large documents being mistaken for very long lines, causing them to switch to plain-text mode and lose JavaScript highlighting, completion, and semantic services; genuinely very long individual lines still use safety mode
* `Fix` Fixed the Ace signature/parameter-hint bubble always using a light background; it now follows the editor theme's background and foreground colors dynamically, while an already-open autocomplete candidate popup is refreshed separately when the theme changes
* `Fix` Fixed the system text-selection ActionMode not following Ace colors by replacing it with Ace's own palette-aware selection toolbar; selection actions, pressed states, and the overflow panel now follow the current Ace palette across Android versions

# v1.1.0

###### 2026/07/27

* `Feature` Kept the complete source declarations bundled and added selectable AutoJs6 LSP declaration groups: `core` is always enabled, while `android`, `libraries`, `resources`, and `main-app` are disabled by default; selecting `libraries` also enables `android`, and selecting `main-app` also enables `android`, `libraries`, and `resources`
* `Feature` Added the `:app:generateAutoJs6LspDeclarations` Gradle task to validate declarations and generate the five LSP groups and their manifest; normal asset merging invokes it automatically, and external scripts can call it directly
* `Dependency` Upgraded the bundled TypeScript language service and standard library declarations from `4.2.4` to `6.0.3`

# v1.0.0

###### 2026/07/21

* `Feature` Added the standalone Ace editor plugin with plugin ID `ace-editor`, engine `editor`, and variant `ace`
* `Feature` Added discovery through `org.autojs.plugin.INFO` and `org.autojs.plugin.EDITOR` components protected by `org.autojs.permission.PLUGIN`, with Editor API contract 1 and minimum host build `5234`
* `Feature` Added Ace `1.4.12` editing features including undo/redo, search and replace, regex and whole-word search, cursor and selection navigation, line operations, breakpoints, comment toggling, and code formatting
* `Feature` Added built-in JavaScript/TypeScript language services and AutoJs6 type declarations with completion, hover, diagnostics, and signature help plus syntax diagnostics for JSON files
* `Feature` Added incremental text synchronization, CRLF preservation, chunked loading for large text, a lightweight mode for very long lines, and IME adaptation
* `Feature` Added themes and display settings plus font download, caching, installation, and removal with signed catalog and file integrity verification
* `Feature` Added WebView runtime health monitoring, heartbeat detection, and host native editor fallback notifications
* `Feature` Added localized plugin metadata, README, and changelog content for Spanish, French, Russian, Arabic, Japanese, Korean, English, Simplified Chinese, Hong Kong Traditional Chinese, and Taiwan Traditional Chinese
