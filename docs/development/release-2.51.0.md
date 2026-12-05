# Ace Editor 2.51.0

Validated on 2026-12-05. Final versionCode: 451. The release commit is `19419c6` (the `released_date` 2026/12/05 of
the ten changelogs and `VERSION_BUILD` 451); the final APKs below were built there, and the tag `v2.51.0` points to
it. This file was updated after that commit. This is the last version of the plugin: AutoJs6 and its official plugins
are no longer maintained after AutoJs6 6.8.1.

Earlier candidates were prepared on 2026-11-17, rebuilt on 2026-11-18 at `2d0619a` (Q199, below) and again on
2026-11-19 at `6da6497` (the stop line of dark themes, AutoJs6 3-Probe Debugger Q226 A, and breakpoint requests past the
end of the document, Q227 A, below; versionCode 437); none of them was published. The "Beautify code" changes of
2026-11-27 and 11-28 (AutoJs6 feedback-680 P36, P38 and P39) and the completion declarations committed after `6da6497`
came after them, so the candidate was rebuilt at `19419c6` and checked again ("Final candidate" under Validation). This
version is published with the release gate of AutoJs6 3-Probe Debugger P7 (AutoJs6 feedback-680 Q213), not on its own;
the 3-Paper declarations stay in 2.51.0 (there is no 2.52.0).

It brings together the changes after 2.50.0 (`docs/development/release-2.50.0.md`). It requires AutoJs6 build 5352 or
later, as 2.50.0 does; the editor contract stays 7.

## Changes

The ten-language entries of `v2.51.0` are in `.changelog/lang_*.json`.

- A long press on a line number opens the breakpoint menu of AutoJs6 (add a breakpoint, a conditional breakpoint or a
  logpoint, or edit, enable, disable and remove the breakpoints of the line); with a mouse, a right-click on a line
  number does the same (AutoJs6 3-Probe Debugger P8.6). `libs/editor-api.aar` is the release AAR of AutoJs6
  `:plugin-api:editor-api:assembleRelease` at `d1a141ab0` with the optional callback
  `EditorPluginCallback.onGutterLongPress(line, state)`. The plugin reports it only when the host lists
  `"gutterLongPress"` under `EditorPluginContract.EXTRA_HOST_CALLBACKS` in the session extras, so earlier hosts load the
  plugin as before and a long press on a line number does nothing there. The host side (the Ace engine of AutoJs6
  listing the callback and opening its breakpoint menu) comes with the 3-Probe Debugger editor panel (P8); the changelog
  names AutoJs6 6.8.1, and the published 6.8.1 (tag `v6.8.1`, `a78049fa3`, build 7732) contains it (`gutterLongPress`
  in `AceScriptEditorEngine`, `CodeEditor` and the editor API), as it contains the "Failed to format: %s" message of
  refused "Beautify code" runs.
- A touch held on a line number whose events reach the page only with the lift, keeping their times, is a long press
  too and goes to the host once on the lift (`2d0619a`, AutoJs6 3-Probe Debugger Q199 A): ColorOS under gesture
  navigation holds touches that start within about 24 dp of a side edge until they end, so on a OnePlus OPD2413 the left
  part of the gutter did nothing when held. A late quick touch stays a tap, and a touch canceled on the way offers
  nothing. The changelog entry stays as it is (the long press now works there as described).
- In dark themes (`.ace_dark`) the line the debugger stopped at mixes 15% of the amber `#FFD600` into the background
  instead of 28% (`autojs6.css`, AutoJs6 3-Probe Debugger Q226 A, with the native editor of AutoJs6 changed the same
  way): the syntax colors of dark themes are light, and the brighter line left them about half of their contrast
  (Monokai keywords 3.93:1 -> 1.87:1, Idle Fingers functions 2.17:1 -> 1.07:1, Visual Studio Dark keywords 5.65:1 ->
  2.65:1); at 15% they keep about 70% (2.69:1, 1.49:1, 3.87:1; One Dark variables 4.38:1 -> 3.00:1). Light themes keep
  28%, which takes about a tenth of the contrast of their dark syntax colors. Listed under fix in the changelog.
- A breakpoint request past the end of the document puts no mark, and taking a mark away touches only the row asked for
  (`6da6497`, AutoJs6 3-Probe Debugger Q227 A). The page script used to clamp the row to the last line, so when the host
  asked to put or take away a mark past the end (the page already shorter than the text the host knew) the mark of the
  last line changed, and the host added or removed the breakpoint of the last line on its echo; with a host gutter
  before AutoJs6 `ae92d970e` / `c8556d011` (3-Probe T295 / T297, which ask for no row past the end) the two kept undoing
  each other. Rows are now floored, a negative or not numeric row does nothing (`AceCodeEditor` ignores a negative
  line instead of using the first line), and a mark the page kept past the end of a shorter text can still be taken
  away; rows within the text behave as before. AutoJs6 6.8.0 only toggles the cursor line and is not affected. Listed
  under fix in the changelog.
- "Beautify code" no longer breaks code (AutoJs6 feedback-680 F48, P36; design in `docs/development/ace-beautify.md`).
  2.50.0 ran ext/beautify of ace-builds 1.44.0 straight on the editor's session: `x ??= 5` became `x ?? = 5` (a syntax
  error; Ace's tokenizer gives `??=`, `||=`, `&&=` and ` |=` as two tokens), the lines inside multi-line template
  literals lost their leading spaces (the string changed), and Python, Lua and plain text were re-indented like
  JavaScript. The new runtime script `autojs6/autojs6_beautify.js` joins the split operators before ext/beautify, sets
  template literals aside and puts them back verbatim, runs ext/beautify on a scratch session, and replaces the text
  only when a token check (the same non-blank characters, no space added inside a word or an operator, none taken
  away between two operators) and a syntax check (the WebView's `Function`, TypeScript's parser when the language
  service has loaded it, `JSON.parse`) pass. When the original itself does not parse with that parser (code being
  typed, E4X, module syntax, syntax newer than an old WebView) the syntax check is skipped and the reason recorded, so
  an old WebView refuses nothing because of its age. A refused result keeps the text, the cursor and the undo history
  and calls `notifyError("Beautify failed: ...")`; `AceBeautifyFailures` puts the reason first in the eleven languages
  of the plugin. AutoJs6 6.8.1 shows it in its "Failed to format: ..." toast; 6.8.0 ignores editor errors, so there the
  code only stays as it is (AutoJs6 feedback-680 Q208 A, confirmed on 2026-11-27). JavaScript (with JSX), TypeScript
  (with TSX), JSON, HTML, XML and CSS are formatted; other languages are refused with "formatting is not available for
  .py files" and the like (Q207: P36 began with JavaScript, TypeScript and JSON, the maintainer then chose to add
  HTML, XML and CSS once their output was checked, P38). Every run sends a `beautifyReport` event, kept in the runtime
  event history. `ext-beautify.js` stays byte-identical with the npm package (X-2). Two entries under fix in the
  changelog; the README and the instructions say which languages are formatted.
- "Beautify code" for HTML, XML and CSS (AutoJs6 feedback-680 P38, Q207; design in `docs/development/ace-beautify.md`,
  "HTML, XML and CSS"). The plugin had no mode for them, so 2.50.0 formatted these files with the rules of whatever
  mode the editor showed (plain text: every indentation removed). `mode-html.js`, `mode-xml.js` and `mode-css.js` of
  ace-builds 1.44.0 are added unchanged (95,976 bytes before compression; the lock lists 78 files, 74 of them
  upstream) and loaded only to tokenize for formatting; formatting does not change the mode the editor shows (these
  files showed as plain text until P39, below). What
  ext/beautify must not re-indent (`<pre>`, `<textarea>`, non-JavaScript scripts, multi-line attribute values and comments, XML text,
  CDATA) is kept as written; a self-closed void element no longer shifts the following lines; XML uses no HTML lists.
  Whitespace may only change where it means nothing, and the result is compared with the original through DOMParser
  (HTML, XML), `Function` (scripts) and the CSSOM (CSS, styles); a result that would change the page, the text or the
  CSS is refused like the others. The changelog entry about the languages, the README and the instructions name the
  six languages.
- Display modes, SVG and omitted end tags (AutoJs6 feedback-680 P39; design in `docs/development/ace-beautify.md`,
  "Display modes" and "Omitted end tags"):
  - Plain text files no longer show as another language (Q222). `session.setMode` loads a mode asynchronously and
    keeps the mode in effect (plain text at first) until it arrives; the bridge compared the target with that mode, so
    a `.txt` file (or any file without a display mode) whose path arrived while the page's first mode (JavaScript) or
    the previous document's mode was still loading got no mode change and ended in the loading mode. On an API 33
    emulator such a file showed as JavaScript with AutoJs6 completions and JavaScript keywords, but without the
    language service (no worker, no diagnostics or hover), and the long line safety mode stayed in JavaScript the same
    way. The bridge now compares with the pending mode (`$modeId`). The other languages keep their modes.
  - `.html` / `.htm`, `.xml`, `.svg` and `.css` files show the HTML, XML and CSS modes of ace-builds 1.44.0 (Q219,
    Q223; until now plain text). Highlighting only: no worker (none is shipped for them), no language service, no
    AutoJs6 completion, signature help, hover or semantic highlighting; the modes' own folding, comment toggling,
    matching tags, indentation, the colors of `<script>` and `<style>`, and the tag, attribute and property names they
    complete stay. P38 added the three modes.
  - HTML and CSS get the snippets of Ace (Q224 second option, P39.8): `snippets/html.js` (19,634 bytes) and
    `snippets/css.js` (20,124 bytes) of ace-builds 1.44.0 are added unchanged (the lock lists 80 files, 76 of them
    upstream), so the snippet completer offers abbreviations such as `table` in HTML or `bg` in CSS and Tab expands
    them. XML has no snippet file in Ace.
  - SVG is formatted as XML (Q220), with whole `<text>` elements (their whitespace is rendered) and text-only
    `<style>` elements (ext/beautify adds a line break before `</style>`) kept as written.
  - HTML that leaves out optional end tags (`<li>`, `<p>`, table cells and rows, `<option>` and the others the HTML
    standard allows) is indented as if they were written (Q221: indentation only, no end tag is added). The plugin
    infers where those elements end, puts end tags with names of its own into the copy that ext/beautify formats and
    takes them out of the result; a document the rules do not cover is formatted as before, and HTML with all its end
    tags gives the result of P38.
  - The changelog gets a feature entry (highlighting) and two fix entries (omitted end tags, the display mode), and
    the languages entry names SVG; the README (feature list, language table, instructions) names HTML, XML / SVG and
    CSS.
- Script completion (declarations synced from AutoJs6-TypeScript-Declarations, four feature entries and one fix entry in
  the changelog): the 3-Paper PDF 1.1.0 methods of `pdf` (`7cbf1df`), `Pdf.Outline` with the read-only `truncated`
  (`b6e142b`), `warningCodes` next to `warnings` (`427bd08`) and the ranges in the pdf comments (`8365b62`); the
  3-Tally Sheet 1.1.0 features of `xlsx` (`5e93c43`) and `XlsxError.maxScale` with the `format` option of `fill`
  (`d82fde9`); the corrected `app.intentToShell` example and `app.fileProviderAuthority` (`33b8ce3`); the 3-Macaw
  Speech 1.7.0 additions to `speech`, with the bundled declarations replaced by the declarations repository at
  `7266601` (`d531814`). On 2026-12-05 every bundled declaration file (`autojs6/`, `autojs6-node/`, `autojs6-bun/`,
  `android/`, `android.d.ts`, `libraries.d.ts`, `runtime-declarations.json`, `package.json` and `LICENSE`) was
  compared with the published npm package `@sm003/autojs6-dts` 4.88.0 (tarball SHA-1 `80846439...`, `gitHead`
  `09a7a25`): identical apart from line endings, so no further sync was needed (`09a7a25` changes only the README and
  the changelog of that repository).
- No link to autojs6.com is left in the repository (the finale domain migration tool lists no change and
  `git grep autojs6.com` finds nothing), so the move of those links needed no change here.

## Validation

### Final candidate (2026-12-05, `19419c6`)

- Pre-push check (`prepush_check.py`): 6 / 6 (clean worktree, build number 451 / 451, generated documentation, icon
  resources, `.python/tests`, `:app:testDebugUnitTest` with 204 tests in 41 classes and 0 failures).
- Page checks on the development machine: `verify-ace-bridge.mjs` 72 / 72, `verify-overlay.mjs` 590 checks (36 touch
  scenarios identical, 9 expected differences, 5 action mode scenarios), the TypeScript check of the 8 scripts
  (TypeScript 6.0.3).
- Signed release build (`:app:appendDigestToReleasedFiles` on the build worker): `verifyReleaseNativePageAlignment`
  (16384 bytes), `verifySignedReleaseArtifacts` and the CRC32 names passed; each of the five APKs reports
  `io.github.supermonster003.autojs6.plugin.ace.editor` 451 / 2.51.0, is not debuggable, passes `apksigner verify` and
  is signed with the certificate `31a681fcfffb3e428420cae280ded89292b12a3b0f59e19b7a73e32a8ae4c213`.
- Debug build of the same tree (universal APK and its instrumentation APK) on read-only emulators of the build worker:
  AVD_API_33 (WebView 109) 15 / 15 (`AceBeautifyDeviceTest` 6, `AceDocumentModeDeviceTest` 6,
  `AceGutterLongPressDeviceTest` 2, `AceTouchInteractionDeviceTest` 1); AVD_API_29 (WebView 74) 14 / 15 with the
  failure of `AceTouchInteractionDeviceTest` (B9 fling: the scroll had already stopped at 3219 when it was first read
  60 ms after the lift), which passed when run again on its own (1 / 1). The first runs right after the cold boots
  failed for the busy emulators, not for the plugin: on API 33 a "System UI isn't responding" dialog held the window
  focus (15 cases "did not get window focus"; error dialogs were then turned off with `hide_error_dialogs`, nothing was
  tapped), and the first one or two cases of each class waited more than 15 s for the page ("ACE editor did not become
  ready").
- The published AutoJs6 6.8.1 (x86_64 release APK `5b193179`, build 7732) with the final x86_64 APK (`1c18d1db`) on
  AVD_API_33, `AutoJs6/tools/feedback-680/p36_ace_format_check.py` (menu "Edit" > "Beautify code"): the refused sample
  showed "Failed to format: the result would have a syntax error at line 7 (SyntaxError: Unexpected token '{')" and
  Python "Failed to format: formatting is not available for .py files", both with the code and the disabled Undo button
  unchanged; the operator, HTML, XML and SVG samples were formatted (Undo enabled; `??=`, `||=`, `&&=`, `**=`, `>>>=`
  and `|=` whole).
- Sony G8441 (Android 9) with the published AutoJs6 6.8.1 (7732): the final arm64-v8a APK (`a994d481`) installed over
  Ace Editor 2.0.4 (same signature). The device used JsDroidEditor, so the editor engine was set to Ace for the check
  and back to JsDroidEditor afterwards. "Beautify code" from the menu formatted JavaScript (the operator sample, with
  `??=`, `||=`, `&&=`, `**=`, `>>>=` and `|=` whole), TypeScript, JSON, HTML (the list sample with omitted end tags,
  indented as if they were written), XML, CSS and SVG, each with Undo enabled and no failure message; a `.txt` file
  with code in it showed as plain text; typing `table` in HTML and `bg` in CSS offered the Ace snippets, and picking
  them expanded `<table border="0">` and `background: ;`; a long press on the number of line 3 opened the AutoJs6
  breakpoint menu of that line, "Add breakpoint" put the marker, and a second long press offered Edit, Disable and
  Remove. Screenshots were judged by the release session and kept in the AutoJs6 3-Probe board notes
  (`release-chain/ace-g8441/`). The device keeps Ace Editor 2.51.0.

### Earlier candidates

- JVM tests of `:app:testDebugUnitTest`: 198 tests in 40 classes, 0 failures (with the 5 new `AceHostCallbacksTest`
  cases; the same at `2d0619a` and at `6da6497`); `lintDebug`, `assembleDebug` and `assembleDebugAndroidTest` passed on
  the first tree and at `6da6497`.
- Page checks: `tools/ace-mobile/verify-overlay.mjs` (590 assertions at `2d0619a`, with the long press on line numbers:
  reported once, no tap, scroll or selection toolbar after it, quick taps and drags unchanged, a declined long press and
  a host without support unchanged, text long press, two fingers; touches delivered late with their own times: a held
  one offered once on the lift, a quick one a tap, a canceled one nothing) and `tools/ace-lsp/verify-ace-bridge.mjs`
  (53 tests, with rows, secondary click, the context menu after a touch, hidden markers and hosts without support)
  passed, as did the TypeScript check of the 7 scripts. In one full run of the first tree the unrelated timing case
  "long line safety mode switches to plain text" failed once and passed when run again.
- Redmi 22120RN86C (API 33, MIUI), debug build of the first tree (`tools/device/gutter_long_press_check.py`, which saves
  and restores the installed plugin): `AceGutterLongPressDeviceTest` 2 / 2 and `AceTouchInteractionDeviceTest` passed.
  A host listing the callback got row 3 for a held touch on that line number, with no breakpoint toggled and the cursor
  unchanged; a tap still toggled a breakpoint and a long press in the text still selected a word. A host listing nothing
  got no report and the held touch toggled nothing.
- Earlier host: an AutoJs6 debug host built at `bb277db48` (before the editor API had the callback; no
  `onGutterLongPress` or `HOST_CALLBACKS` in its dex) on a read-only API 33 emulator with the x86_64 APK of the first
  candidate (`a3fefb8d`; `2d0619a` changes only the page script), using `tools/device/host_loading_check.py`: the 8 host
  loading tests of `AceEditorPluginHostDeviceTest` passed, with no `NoSuchMethodError` or `NoClassDefFoundError` in the
  log. In that host's Ace editor, a 1.5 s touch on a line number
  opened nothing and toggled nothing, and a tap on the next line number toggled its breakpoint as before. In the release
  APK the only call of `EditorPluginCallback.onGutterLongPress` sits in one small method that catches `LinkageError`.
- Host side: AutoJs6 `d4e941ccf` lists the callback in the Ace engine and opens its breakpoint menu (with the 3-Probe
  Debugger editor panel, host changelog v6.8.1); `bdf7c2cc6` keeps a finger resting at the left edge of the code from
  the drawer of the editor, whose peek canceled long presses on line numbers (Q198); `3686d4c40` gives the native
  editor the same late long press as the page (Q199). On 2026-11-17 a Redmi 22120RN86C passed
  `EditorGutterLongPressDeviceTest` 3 / 3 with the first arm64-v8a APK and 3 / 3 with Ace Editor 2.0.2. On 2026-11-18
  a OnePlus OPD2413 (API 35, ColorOS, landscape) failed the long presses on the left part of the gutter (held by the
  system, see above); with the Q199 debug host 6642 and the final arm64-v8a APK (`ca58268f`)
  `EditorGutterLongPressDeviceTest` passed 4 / 4 on both devices (the Ace long press on the left quarter of line 3
  opened the menu of line 3 and toggled nothing, on the OnePlus after the lift; a down and an up 1.5 s apart given
  together did the same; taps still toggled; "Edit breakpoint..." opened the menu of the cursor line), and 4 / 4 again
  with Ace Editor 2.0.2 (Redmi) and 2.0.4 (OnePlus), whose held touches do nothing as before (AutoJs6
  `docs/dev/evidence/probe-ace-gutter-20261117.md`).
- Breakpoint requests past the end (Q227 A, `6da6497`): `verify-ace-bridge.mjs` 55 tests with 2 new ones. The first asks
  the real page for rows within the text (unchanged), past the end (no mark, no echo, also for a toggle), negative and
  not numeric rows (nothing), and takes away a mark left past the end after `removeFullLines` without touching the last
  line. The second runs the page against an emulation of the host gutter before T295 / T297 with a breakpoint past the
  end in the store: a wrapper that clamps like the earlier page changes the store more than 100 times and never settles,
  the page settles with no store change in either order of the two sides. Both tests fail on the page of `510f1a9`. The
  3-Probe simulation `notes/3-probe/e4-gutter-loop-sim.py --fixed-page` agrees (earlier page: 666 - 1000 store changes in
  2000 steps; fixed page: none in 33 runs). An earlier host on a device was not checked (no build of the gutter before
  T295 with the device tests). `verify-overlay.mjs` 590 checks and the TypeScript check of the 7 scripts passed.
- Signed release build: `verifySignedReleaseArtifacts`, the 16 KB native page alignment gate (all variants and release)
  and `appendDigestToReleasedFiles` passed for all five APKs. Each APK reports versionCode 437 and is signed with the
  certificate `31a681fcfffb3e428420cae280ded89292b12a3b0f59e19b7a73e32a8ae4c213`.
- Stop line in dark themes (Q226 A, 2026-11-19): the arm64-v8a debug build of the change (`10ce8f14`) on the Xiaomi Pad
  23046RP50C (968e9f18, Android 15) with an AutoJs6 debug host 6641 of 3-Probe batch 16: the host test
  `EditorE4FixesDeviceTest.aceLookFollowsTheEditor` stopped at line 4 in the four light / dark looks of the app and the
  editor; the dark editor shows the 15% line with readable text (AutoJs6
  `docs/dev/evidence/probe-e4-q226-968e9f18-6641-20261119-ace-panel.png` and `...-stop-line-before-after.png`). The
  tablet got Ace Editor 2.0.4 back afterwards.
- Rebuilt candidate on a device (2026-11-19): Sony XQ-AT72 (Android 12) with an AutoJs6 debug host 6642 built at
  `afff731f2` (with 3-Probe T295 / T297) and the arm64-v8a APK `63cc4288`: `tools/debug/editor_debug_panel_check.py
  --tests e4,panel,ui` passed 26 / 26 with none skipped, among them `EditorE4FixesDeviceTest.aceLinesPastTheEndStayStill`
  and `aceUndoNearTheEnd`. In the dark editor (Gruvbox) the stop line on the cursor line is `#585033`, which is 15% amber
  over the active line `#3C3836` (28% would give `#736427`); the light editor (Katzenmilch) gives `#EDEBBC`, close to
  28% over its active line (`#EEEAB7`). The phone got its host 6641 back, without the plugin and the test package.
- "Beautify code" (P36, 2026-11-27, working tree on `d82fde9`): `verify-ace-bridge.mjs` 63 tests with 8 new ones, the
  TypeScript check of the 8 scripts (with `autojs6_beautify.js`), `:app:testDebugUnitTest` 204 tests with the 6
  `AceBeautifyFailuresTest` cases, 0 failures, and `generate_markdown.py --check`. `AceBeautifyDeviceTest` 4 / 4 on
  read-only AVD_API_33 (WebView 109) and AVD_API_29 (WebView 74) emulators: 21 samples (the 19 of AutoJs6
  `tools/feedback-680/p33-samples` and 2 new ones) keep their template literals and still parse when they parsed
  before, the refused sample keeps its text, cursor and history and gets the localized message, Python is refused,
  and the 100 KB timing is in `ace-beautify.md`. On API 33 the refusal case was run again after a fix of the test
  itself (it had taken an unrelated "ACE TypeScript 6 runtime script unavailable" error of the loaded emulator for the
  message); the other three passed in the first run. With AutoJs6 hosts on the API 33 emulator
  (`tools/feedback-680/p36_ace_format_check.py`, menu "Edit" > "Beautify code"): a 6.8.1 debug host 6642 showed
  "Failed to format: the result would have a syntax error at line 7 (SyntaxError: ..." and "Failed to format:
  formatting is not available for .py files" with the code and the Undo button unchanged, and formatted the operator
  sample with `??=`, `||=`, `&&=`, `**=`, `>>>=` and `|=` whole; the 6.8.0 release (6640) kept the code of both refused
  cases without a message and formatted the third. Details: AutoJs6
  `docs/feedback-680/evidence/p36.3-AVD_API_33-AVD_API_29-6642-6640-2026-11-27.md`.
- Display modes, SVG and omitted end tags (P39, 2026-11-28, working tree on `0ea0f93`): `verify-ace-bridge.mjs` 72
  tests (5 new: a document path that arrives while another mode is still loading, which fails on the page of
  `0ea0f93`; HTML, XML, SVG and CSS in their modes without a worker or a language service, with their own folding,
  comments, matching tags, indentation and keyword completions; the long line safety mode for them; the exact output
  for omitted end tags; the documents that get none; the `p39-*` samples are judged on the five points into
  `build/reports/beautify-p39/report.md`). The P38 report is byte for byte the one of `0ea0f93`. TypeScript check of
  the 8 scripts, lock 78 / 74, `:app:testDebugUnitTest` 204 tests with 0 failures, `lintDebug` 0 errors,
  `assembleDebug`, `assembleDebugAndroidTest`, `generate_markdown.py --check` and `.python/tests` passed. The new
  `AceDocumentModeDeviceTest` (6 tests) and `AceBeautifyDeviceTest` (6 tests, all 26 `p38-*` / `p39-*` samples)
  passed 12 / 12 on read-only AVD_API_33 (WebView 109) and 12 / 12 on AVD_API_29 (WebView 74); a build of `0ea0f93`
  with the same test failed the plain text, switching and long line cases on both (plain text files showed as
  JavaScript with AutoJs6 completions, a quick switch from plain text to `.py` and on to `.txt` showed Python, the
  long line safety mode stayed in JavaScript). Light and dark screenshots of HTML, SVG and CSS are in the board notes
  of AutoJs6 feedback-680 (`p39-screens/`). With AutoJs6 hosts on the API 33 emulator
  (`tools/feedback-680/p36_ace_format_check.py`, now with an `svg` case): the 6.8.1 debug host 6642 and the 6.8.0
  release formatted the JavaScript, HTML, XML and SVG samples (6642 showed the reasons of the two refused cases, 6.8.0
  kept their code without a message, as before). Details: AutoJs6 `docs/feedback-680/evidence/p39-AVD_API_33-AVD_API_29-6642-6640-2026-11-28.md`.
- HTML and CSS snippets (P39.8, 2026-11-28, working tree on `ab1f059`): `verify-ace-bridge.mjs` 72 tests (the HTML,
  XML, SVG and CSS test now loads both snippet files without an error, finds `table` and `bg` in the snippet completer,
  expands them with Tab and sees no worker and the language id `text`; the XML mode names no snippet file); the P38 and
  P39 sample reports are byte for byte the ones of `ab1f059`. TypeScript check of the 8 scripts, lock 80 / 76 with the
  npm tarball, `:app:testDebugUnitTest` 204 tests with 0 failures, `lintDebug` 0 errors, `generate_markdown.py --check` and
  `.python/tests` passed. `AceDocumentModeDeviceTest` (its markup test now also checks that `.html` / `.htm` and `.css`
  loaded their snippets, `table` and `bg`, and that `.xml` / `.svg` name no snippet file) and `AceBeautifyDeviceTest`
  passed 12 / 12 on read-only AVD_API_33 (WebView 109) and AVD_API_29 (WebView 74), without page errors. Details:
  AutoJs6 `docs/feedback-680/evidence/p39.8-AVD_API_33-AVD_API_29-2026-11-28.md`.

## Final APKs

| ABI | CRC32 | SHA-256 | Size (bytes) |
| --- | --- | --- | ---: |
| arm64-v8a | a994d481 | 6c3d7faa1c88b952a5b52519078d774973fde7d207fa05ad4350335ea84a0ce0 | 18,792,038 |
| armeabi-v7a | ac6da763 | 9960be90468977957b34e3d2d3a9fc65c53ded00476eb9a30370d96ef13467db | 18,737,740 |
| universal | 4f03557f | 2612733c480f7ba77c0a38a97d18b9371c3e03f19dda8c98fcce10d8cac59cac | 20,352,867 |
| x86 | 424861c2 | 341aaf25b12fc30eccdf878b46d090f1ca7b83218a0bc73edeee208d7f4a32f6 | 18,002,063 |
| x86_64 | 1c18d1db | 9f6cd8bc0ad5374e66f49edc0b46e216ed39faae7f8158cd9a6026549dcedc82 | 18,824,943 |

The file names are `autojs6-plugin-ace-editor-v2.51.0-<abi>-<crc32>.apk`, built at `19419c6` (versionCode 451). They
replace the unpublished candidates of 2026-11-19 (`6da6497`, versionCode 437: arm64-v8a `63cc4288`, armeabi-v7a
`e84fc888`, universal `a4e07af8`, x86 `110d0b33`, x86_64 `03ddde09`), 2026-11-18 (`2d0619a`: arm64-v8a `ca58268f`,
armeabi-v7a `a346ba8c`, universal `83197d9c`, x86 `1adcf8b4`, x86_64 `05ab8140`) and 2026-11-17 (arm64-v8a `1950b2f4`,
x86_64 `a3fefb8d`, ...).
